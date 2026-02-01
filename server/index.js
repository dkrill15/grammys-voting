require('dotenv').config();
const express = require('express');
const session = require('express-session');
const path = require('path');
const { createServer } = require('http');
const { Server } = require('socket.io');

const app = express();
const PORT = process.env.PORT || 3000;
const SESSION_SECRET = process.env.SESSION_SECRET || 'dev-secret';
const ADMIN_SECRET = process.env.ADMIN_SECRET || 'admin';

const sessionStore = new session.MemoryStore();
app.use(session({
  secret: SESSION_SECRET,
  resave: false,
  saveUninitialized: true,
  store: sessionStore,
  cookie: { httpOnly: true, sameSite: 'lax' }
}));

app.use(express.static(path.join(__dirname, '..', 'public')));

app.get('/admin', (req, res) => {
  const key = req.query.key;
  if (key === ADMIN_SECRET) {
    req.session.isAdmin = true;
  }
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

app.get('/api/me', (req, res) => {
  res.json({
    sessionId: req.sessionID,
    isAdmin: !!req.session.isAdmin
  });
});

const store = require('./store');
app.get('/api/questions', (req, res) => {
  res.json(store.getQuestions());
});
app.get('/api/stats', (req, res) => {
  res.json(store.getAllStats(req.sessionID));
});

const httpServer = createServer(app);
const io = new Server(httpServer);

const socketHandlers = require('./socketHandlers');
socketHandlers.attach(io, sessionStore, SESSION_SECRET);

httpServer.listen(PORT, '0.0.0.0', () => {
  console.log(`Voting app at http://localhost:${PORT}`);
});
