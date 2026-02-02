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
const SESSION_MAX_AGE_MS = process.env.SESSION_MAX_AGE_MS
  ? parseInt(process.env.SESSION_MAX_AGE_MS, 10)
  : 7 * 24 * 60 * 60 * 1000;

const sessionStore = new session.MemoryStore();
app.use(session({
  secret: SESSION_SECRET,
  resave: false,
  saveUninitialized: true,
  store: sessionStore,
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    maxAge: SESSION_MAX_AGE_MS
  }
}));

app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

app.get('/admin', (req, res) => {
  const key = req.query.key;
  if (key === ADMIN_SECRET) {
    req.session.isAdmin = true;
  }
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

app.get('/stats', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

app.get('/guest-awards', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

const store = require('./store');
const shouldLoadState = process.env.LOAD_STATE === '1' || process.argv.includes('--load-state');
if (shouldLoadState) {
  store.loadState();
}
app.get('/api/me', (req, res) => {
  res.json({
    sessionId: req.sessionID,
    isAdmin: !!req.session.isAdmin,
    username: store.getUsername(req.sessionID),
    userKey: store.getUserKey(req.sessionID)
  });
});

app.put('/api/me', (req, res) => {
  const username = req.body && req.body.username;
  store.setUsername(req.sessionID, username);
  res.json({
    username: store.getUsername(req.sessionID),
    userKey: store.getUserKey(req.sessionID)
  });
});

app.get('/api/questions', (req, res) => {
  res.json(store.getQuestions());
});
app.get('/api/stats', (req, res) => {
  res.json(store.getAllStats(req.sessionID));
});
app.get('/api/leaderboard', (req, res) => {
  res.json(store.getLeaderboard());
});

app.get('/api/guest-awards', (req, res) => {
  res.json(store.getGuestAwardsQuestions());
});

app.get('/api/guest-awards/stats', (req, res) => {
  res.json(store.getAllGuestAwardsStats(req.sessionID));
});

app.put('/api/guest-awards/live', (req, res) => {
  if (!req.session.isAdmin) return res.status(403).json({ error: 'Admin only' });
  const live = !!(req.body && req.body.live);
  store.setGuestAwardsLive(live);
  const io = app.get('io');
  if (io) io.emit('guestAwardsLive', live);
  res.json({ live: store.getGuestAwardsQuestions().live });
});

app.put('/api/guest-awards/categories', (req, res) => {
  if (!req.session.isAdmin) return res.status(403).json({ error: 'Admin only' });
  const categories = req.body && req.body.categories;
  store.setGuestAwardsCategories(categories);
  res.json({ ok: true });
});

const httpServer = createServer(app);
const io = new Server(httpServer);
app.set('io', io);

const socketHandlers = require('./socketHandlers');
socketHandlers.attach(io, sessionStore, SESSION_SECRET);

httpServer.listen(PORT, '0.0.0.0', () => {
  console.log(`Voting app at http://localhost:${PORT}`);
});
