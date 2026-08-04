import dotenv from 'dotenv';
import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import http from 'http';
import { Server, Socket } from 'socket.io';

// 1. Initialize Environment Variables
dotenv.config();

// 2. Initialize the App
const app: Application = express();
const server = http.createServer(app);

// 3. Set up Middleware
app.use(cors());
app.use(express.json());

// 4. Set up Real-Time WebSockets (Socket.io)
const io = new Server(server, {
  cors: {
    origin: "*", 
    methods: ["GET", "POST"]
  }
});

io.on('connection', (socket: Socket) => {
  console.log(`User connected to EduCreed Real-Time Network: ${socket.id}`);
  
  socket.on('disconnect', () => {
    console.log('User disconnected');
  });
});

// 5. Basic Test Route
app.get('/api/status', (req: Request, res: Response) => {
  res.json({ message: "EduCreed API is running securely on TypeScript." });
});

// 6. Start the Server
const PORT: number | string = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🛡️ EduCreed Backend Server is running on port ${PORT}`);
});