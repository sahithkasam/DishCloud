const express = require('express');
const http = require('http');
const cors = require('cors');
const { Server } = require('socket.io');

require('./db/seed');

const dishesRouter = require('./routes/dishes');

const app = express();
const httpServer = http.createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PATCH'],
  },
});

app.set('io', io);

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

app.use('/api/dishes', dishesRouter);

io.on('connection', (socket) => {
  console.log(`Client connected: ${socket.id}`);
  socket.on('disconnect', () => {
    console.log(`Client disconnected: ${socket.id}`);
  });
});

const PORT = process.env.PORT || 4000;
httpServer.listen(PORT, () => {
  console.log(`DishCloud server running on http://localhost:${PORT}`);
});
