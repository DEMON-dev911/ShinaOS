# Multiplayer Implementation Documentation

## Overview
The multiplayer functionality in shina-OS transforms the single-player simulation into a shared persistent world. It uses a **Node.js** backend with **Socket.io** for real-time communication and **React Context** for state management on the client side.

## Architecture

### Backend (`/server`)
- **Technology**: Node.js, Express, Socket.io
- **Entry Point**: `server.js`
- **Port**: 3010 (default)
- **Features**:
  - **Connection Handling**: Manages active socket connections.
  - **Player Session**: Assigns unique UUIDs and tracks player state (IDLE, HACKING, etc.).
  - **Broadcast Loop**: Efficiently syncs game state to all connected clients.
  - **Anti-Cheat**: Basic validation of user actions and input sanitization.

### Frontend Integration
- **Context**: `MultiplayerContext.tsx` wraps the application to provide global access to the socket instance and player state.
- **UI Components**:
  - `MultiplayerIndicator.tsx`: Visual indicator in the system MenuBar showing connection status (Green/Red) and a tooltip with the active player list.
- **State Sync**:
  - `players`: List of currently online users.
  - `messages`: System-wide notifications and chat events.

## Setup & Running

### Prerequisites
- Node.js (v18+ recommended)
- npm

### 1. Start the Multiplayer Server
Navigate to the `server` directory and install dependencies:
```bash
cd shina-OS.js-main/server
npm install
npm run dev
```
The server will start on `http://localhost:3010`.

### 2. Start the Client
Navigate to the root directory:
```bash
cd shina-OS.js-main
npm install
npm run dev
```
The application will launch on `http://localhost:3000`.

## Testing Procedures

### Basic Connectivity Test
1. Start the server and client as described above.
2. Open the application in a browser.
3. Observe the **WiFi icon** in the top-right MenuBar.
   - **Green**: Connected to the mainframe.
   - **Red**: Disconnected (Server offline).
4. Hover over the icon to see the "Mainframe Connected" status and your generated username.

### Multiplayer Sync Test
1. Open a second browser window (or Incognito mode) to `http://localhost:3000`.
2. A new user should appear in the player list (hover over the WiFi icon in the first window).
3. The player count next to the icon should increment.
4. Close the second window and verify the player is removed from the list after a brief timeout or immediately upon disconnect event.

## Future Roadmap
- **Chat Application**: Dedicated app for P2P messaging.
- **Shared Filesystem**: Public folder for file exchange.
- **Hacking Battles**: Competitive mini-games between players.
