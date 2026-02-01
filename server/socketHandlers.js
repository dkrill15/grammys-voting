const cookie = require('cookie');
const signature = require('cookie-signature');
const store = require('./store');

function getSessionIdFromHandshake(handshake, secret) {
  const cookieHeader = handshake.headers.cookie;
  if (!cookieHeader) return null;
  const parsed = cookie.parse(cookieHeader);
  const sid = parsed['connect.sid'];
  if (!sid) return null;
  const unsigned = signature.unsign(sid.slice(2), secret);
  return unsigned || null;
}

function attach(io, sessionStore, sessionSecret) {
  io.use((socket, next) => {
    const sessionId = getSessionIdFromHandshake(socket.handshake, sessionSecret);
    if (!sessionId) {
      return next(new Error('No session'));
    }
    sessionStore.get(sessionId, (err, session) => {
      if (err) return next(err);
      if (!session) return next(new Error('Session not found'));
      socket.sessionId = sessionId;
      socket.isAdmin = !!session.isAdmin;
      next();
    });
  });

  io.on('connection', (socket) => {
    const sessionId = socket.sessionId;

    socket.on('vote', ({ questionId, optionId }) => {
      if (!questionId || !optionId) return;
      const ok = store.setVote(questionId, sessionId, optionId);
      if (!ok) return;
      broadcastStats(io, questionId);
    });

    socket.on('lockQuestion', ({ questionId }) => {
      if (!socket.isAdmin || !questionId) return;
      const ok = store.lockQuestion(questionId);
      if (!ok) return;
      io.emit('questionLocked', { questionId });
      broadcastStatsForQuestion(io, questionId);
    });

    socket.on('setCorrectAnswer', ({ questionId, optionId }) => {
      if (!socket.isAdmin || !questionId || !optionId) return;
      const ok = store.setCorrectAnswer(questionId, optionId);
      if (!ok) return;
      io.emit('correctAnswer', { questionId, optionId });
      broadcastStatsForQuestion(io, questionId);
      io.emit('leaderboard', store.getLeaderboard());
    });
  });
}

function broadcastStats(io, questionId) {
  io.fetchSockets().then(sockets => {
    sockets.forEach(sock => {
      const stats = store.getStats(questionId, sock.sessionId);
      if (stats) sock.emit('stats', stats);
    });
  });
}

function broadcastStatsForQuestion(io, questionId) {
  broadcastStats(io, questionId);
}

module.exports = { attach };
