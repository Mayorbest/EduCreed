require('dotenv').config();
const express = require('express');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');

// 1. Initialize the App
const app = express();
const server = http.createServer(app);

// 2. Set up Middleware
app.use(cors());
app.use(express.json()); // Allows us to read JSON data sent from the frontend

// 3. Set up Real-Time WebSockets (Socket.io)
const io = new Server(server, {
  cors: {
    origin: "*", // We will restrict this to your frontend URL later for security
    methods: ["GET", "POST"]
  }
});

io.on('connection', (socket) => {
  console.log(`User connected to EduCreed Real-Time Network: ${socket.id}`);
  
  socket.on('disconnect', () => {
    console.log('User disconnected');
  });
});

// 4. Basic Test Route
app.get('/api/status', (req, res) => {
  res.json({ message: "EduCreed API is running securely." });
});

// 5. Start the Server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🛡️ EduCreed Backend Server is running on port ${PORT}`);
});