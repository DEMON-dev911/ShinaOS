const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
const Database = require('./database');

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Game State
const connectedPlayers = {}; // socket.id -> player data

// --- API ROUTES ---

// Register
app.post('/api/register', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password required' });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters' });
  }
  try {
    const user = await Database.createUser(username, password);
    res.json({ success: true, user });
  } catch (err) {
    res.status(400).json({ error: 'Username already exists or invalid' });
  }
});

// Login
app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await Database.verifyUser(username, password);
    if (user) {
      res.json({ success: true, user });
    } else {
      res.status(401).json({ error: 'Invalid credentials' });
    }
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/api/users/:username', async (req, res) => {
  try {
    const user = await Database.getUserByUsername(req.params.username);
    if (user) {
      res.json(user);
    } else {
      res.status(404).json({ error: 'User not found' });
    }
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Leaderboard
app.get('/api/leaderboard', async (req, res) => {
  try {
    const users = await Database.getAllUsers();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
});

// Friends
app.get('/api/friends', async (req, res) => {
  const { userId } = req.query;
  if (!userId) return res.status(400).json({ error: 'User ID required' });
  try {
    const friends = await Database.getFriends(userId);
    res.json(friends);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/friends/add', async (req, res) => {
  const { userId, friendId } = req.body;
  try {
    await Database.addFriend(userId, friendId);
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.post('/api/friends/accept', async (req, res) => {
  const { userId, friendId } = req.body;
  try {
    await Database.acceptFriend(userId, friendId);
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Economy Routes
app.get('/api/inventory', async (req, res) => {
  const { userId } = req.query;
  if (!userId) return res.status(400).json({ error: 'User ID required' });
  try {
    const inventory = await Database.getInventory(userId);
    res.json(inventory);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/economy/earn', async (req, res) => {
  const { userId, coins, xp } = req.body;
  // In a real app, validation should happen here to prevent cheating
  try {
    await Database.updateBalance(userId, coins || 0, xp || 0);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.post('/api/economy/buy', async (req, res) => {
  const { userId, itemId, cost, quantity } = req.body;
  try {
    const user = await Database.getUser(userId);
    if (user.coins < cost) {
      return res.status(400).json({ error: 'Insufficient funds' });
    }
    
    await Database.updateBalance(userId, -cost, 0);
    await Database.addItem(userId, itemId, quantity || 1);
    
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Transaction failed' });
  }
});

// --- SOCKET.IO ---

io.on('connection', (socket) => {
  console.log('New client connected:', socket.id);

  // Handle Player Join (Authenticated)
  socket.on('join', async (userData) => {
    // userData should come from the login response
    const username = userData.username || 'Anonymous';
    const userId = userData.id || 0;
    
    // Fetch latest stats if possible
    let finalUser = { ...userData };
    if (userId > 0) {
      try {
        const dbUser = await Database.getUser(userId);
        if (dbUser) finalUser = { ...dbUser };
      } catch (e) {
        console.error('Error fetching user stats:', e);
      }
    }

    // Create player session
    connectedPlayers[socket.id] = {
      socketId: socket.id,
      ...finalUser,
      status: 'ONLINE',
      action: 'IDLE',
      lastSeen: Date.now(),
    };

    // Broadcast
    io.emit('playerListUpdate', Object.values(connectedPlayers));
    
    // System notification
    socket.broadcast.emit('systemNotification', {
      type: 'INFO',
      message: `User ${finalUser.username} has jacked in.`
    });
  });

  // Handle State Updates
  socket.on('updateState', (data) => {
    const player = connectedPlayers[socket.id];
    if (!player) return;

    if (data.action) player.action = data.action;
    player.lastSeen = Date.now();

    // Broadcast specific update
    socket.broadcast.emit('playerUpdate', {
      id: socket.id,
      ...player
    });
  });

  // Handle Company Updates
  socket.on('companyUpdate', (data) => {
    const player = connectedPlayers[socket.id];
    if (!player) return;

    // Update server-side state
    player.companyName = data.name;
    player.companyValuation = data.valuation;
    player.lastSeen = Date.now();

    // Broadcast to everyone
    io.emit('playerUpdate', {
      id: socket.id,
      ...player
    });
    
    // Optional: Send a system notification for big milestones
    if (data.valuation === 100000) {
       socket.broadcast.emit('systemNotification', {
            type: 'INFO',
            message: `${player.username} has founded a new startup: ${data.name}`
        });
    }
  });

  // Chat / DM System
  socket.on('sendChat', (data) => {
    const player = connectedPlayers[socket.id];
    if (!player) return;

    const chatPayload = {
      id: uuidv4(),
      sender: player.username,
      content: data.message,
      timestamp: Date.now(),
      type: data.recipientId ? 'PRIVATE' : 'PUBLIC'
    };

    if (data.recipientId) {
      // Find recipient socket
      const recipientSocketId = Object.keys(connectedPlayers).find(
        sid => connectedPlayers[sid].id === data.recipientId
      );
      if (recipientSocketId) {
        io.to(recipientSocketId).emit('chatMessage', chatPayload);
        socket.emit('chatMessage', chatPayload); // Echo to sender
      } else {
        socket.emit('systemNotification', { type: 'ERROR', message: 'User is offline' });
      }
    } else {
      io.emit('chatMessage', chatPayload);
    }
  });

  socket.on('disconnect', () => {
    const player = connectedPlayers[socket.id];
    if (player) {
      io.emit('systemNotification', {
        type: 'INFO',
        message: `User ${player.username} has disconnected.`
      });
      delete connectedPlayers[socket.id];
      io.emit('playerListUpdate', Object.values(connectedPlayers));
    }
  });
});

// Heartbeat to clean up ghosts
setInterval(() => {
  const now = Date.now();
  let changed = false;
  Object.keys(connectedPlayers).forEach(id => {
    if (now - connectedPlayers[id].lastSeen > 60000) { // 1 min timeout
      delete connectedPlayers[id];
      changed = true;
    }
  });
  if (changed) {
    io.emit('playerListUpdate', Object.values(connectedPlayers));
  }
}, 30000);

const PORT = process.env.PORT || 3010;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
