const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const bcrypt = require('bcrypt');

const dbPath = path.resolve(__dirname, 'shina.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Could not connect to database', err);
  } else {
    console.log('Connected to shina SQLite database');
  }
});

// Initialize Tables
db.serialize(() => {
  // Users Table
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    password_hash TEXT,
    xp INTEGER DEFAULT 0,
    coins INTEGER DEFAULT 100,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    company_id INTEGER,
    role TEXT DEFAULT 'hacker'
  )`);

  // Friends Table
  db.run(`CREATE TABLE IF NOT EXISTS friends (
    user_id INTEGER,
    friend_id INTEGER,
    status TEXT DEFAULT 'pending', -- pending, accepted
    PRIMARY KEY (user_id, friend_id)
  )`);

  // Companies Table
  db.run(`CREATE TABLE IF NOT EXISTS companies (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    owner_id INTEGER,
    name TEXT UNIQUE,
    valuation INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Inventory Table
  db.run(`CREATE TABLE IF NOT EXISTS inventory (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    item_id TEXT,
    quantity INTEGER DEFAULT 1,
    acquired_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);
});

const Database = {
  createUser: (username, password) => {
    return new Promise(async (resolve, reject) => {
      try {
        const hash = await bcrypt.hash(password, 10);
        const stmt = db.prepare('INSERT INTO users (username, password_hash) VALUES (?, ?)');
        stmt.run(username, hash, function(err) {
          if (err) return reject(err);
          resolve({ id: this.lastID, username });
        });
        stmt.finalize();
      } catch (e) {
        reject(e);
      }
    });
  },

  verifyUser: (username, password) => {
    return new Promise((resolve, reject) => {
      db.get('SELECT * FROM users WHERE username = ?', [username], async (err, row) => {
        if (err) return reject(err);
        if (!row) return resolve(null);
        
        const match = await bcrypt.compare(password, row.password_hash);
        if (match) {
          const { password_hash, ...user } = row;
          resolve(user);
        } else {
          resolve(null);
        }
      });
    });
  },

  getUser: (id) => {
    return new Promise((resolve, reject) => {
      db.get('SELECT id, username, xp, coins, role, company_id FROM users WHERE id = ?', [id], (err, row) => {
        if (err) return reject(err);
        resolve(row);
      });
    });
  },

  getUserByUsername: (username) => {
    return new Promise((resolve, reject) => {
      db.get('SELECT id, username, xp, coins, role, company_id FROM users WHERE username = ?', [username], (err, row) => {
        if (err) return reject(err);
        resolve(row);
      });
    });
  },

  getAllUsers: () => {
    return new Promise((resolve, reject) => {
      db.all('SELECT id, username, xp, coins, role FROM users ORDER BY xp DESC LIMIT 50', [], (err, rows) => {
        if (err) return reject(err);
        resolve(rows);
      });
    });
  },

  // Friends System
  addFriend: (userId, friendId) => {
    return new Promise((resolve, reject) => {
      // Check if already friends or pending
      db.get('SELECT * FROM friends WHERE (user_id = ? AND friend_id = ?) OR (user_id = ? AND friend_id = ?)', 
        [userId, friendId, friendId, userId], (err, row) => {
          if (err) return reject(err);
          if (row) return reject(new Error('Friend request already exists'));

          const stmt = db.prepare('INSERT INTO friends (user_id, friend_id, status) VALUES (?, ?, ?)');
          stmt.run(userId, friendId, 'pending', function(err) {
            if (err) return reject(err);
            resolve({ success: true });
          });
          stmt.finalize();
        }
      );
    });
  },

  acceptFriend: (userId, friendId) => {
    return new Promise((resolve, reject) => {
      // Assuming userId is the one accepting, so friendId sent the request
      // But usually accept means updating status where friend_id = userId (receiver)
      // My schema is simple, let's assume direction matters for pending, but bi-directional for query
      
      const stmt = db.prepare('UPDATE friends SET status = ? WHERE user_id = ? AND friend_id = ?');
      stmt.run('accepted', friendId, userId, function(err) {
        if (err) return reject(err);
        if (this.changes === 0) return reject(new Error('Request not found'));
        resolve({ success: true });
      });
      stmt.finalize();
    });
  },

  getFriends: (userId) => {
    return new Promise((resolve, reject) => {
      const query = `
        SELECT u.id, u.username, u.xp, f.status, f.user_id as requester_id
        FROM friends f
        JOIN users u ON (u.id = f.friend_id OR u.id = f.user_id)
        WHERE (f.user_id = ? OR f.friend_id = ?) AND u.id != ?
      `;
      db.all(query, [userId, userId, userId], (err, rows) => {
        if (err) return reject(err);
        resolve(rows);
      });
    });
  },

  // Economy System
  updateBalance: (userId, coinsChange, xpChange) => {
    return new Promise((resolve, reject) => {
      const stmt = db.prepare('UPDATE users SET coins = coins + ?, xp = xp + ? WHERE id = ?');
      stmt.run(coinsChange, xpChange, userId, function(err) {
        if (err) return reject(err);
        resolve({ changes: this.changes });
      });
      stmt.finalize();
    });
  },

  getInventory: (userId) => {
    return new Promise((resolve, reject) => {
      db.all('SELECT * FROM inventory WHERE user_id = ?', [userId], (err, rows) => {
        if (err) return reject(err);
        resolve(rows);
      });
    });
  },

  addItem: (userId, itemId, quantity = 1) => {
    return new Promise((resolve, reject) => {
      // Check if item exists
      db.get('SELECT id, quantity FROM inventory WHERE user_id = ? AND item_id = ?', [userId, itemId], (err, row) => {
        if (err) return reject(err);
        
        if (row) {
          const stmt = db.prepare('UPDATE inventory SET quantity = quantity + ? WHERE id = ?');
          stmt.run(quantity, row.id, function(err) {
            if (err) return reject(err);
            resolve({ success: true, action: 'updated' });
          });
        } else {
          const stmt = db.prepare('INSERT INTO inventory (user_id, item_id, quantity) VALUES (?, ?, ?)');
          stmt.run(userId, itemId, quantity, function(err) {
            if (err) return reject(err);
            resolve({ success: true, action: 'created' });
          });
        }
      });
    });
  }
};

module.exports = Database;
