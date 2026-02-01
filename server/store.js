const questions = [
  {
    id: 'q1',
    text: 'Best Picture',
    options: [
      { id: 'q1-a', label: 'Movie A' },
      { id: 'q1-b', label: 'Movie B' },
      { id: 'q1-c', label: 'Movie C' }
    ],
    locked: false,
    correctOptionId: null
  },
  {
    id: 'q2',
    text: 'Best Actor',
    options: [
      { id: 'q2-a', label: 'Actor X' },
      { id: 'q2-b', label: 'Actor Y' },
      { id: 'q2-c', label: 'Actor Z' }
    ],
    locked: false,
    correctOptionId: null
  }
];

const votes = new Map();
const usernames = new Map();

function setUsername(sessionId, username) {
  const name = String(username || '').trim().slice(0, 50);
  usernames.set(sessionId, name || null);
  return getUsername(sessionId);
}

function getUsername(sessionId) {
  return usernames.get(sessionId) || null;
}

function getLeaderboard() {
  const correctCount = new Map();
  for (const q of questions) {
    if (!q.correctOptionId) continue;
    const questionVotes = votes.get(q.id);
    if (!questionVotes) continue;
    for (const [sessionId, optionId] of questionVotes) {
      if (optionId === q.correctOptionId) {
        correctCount.set(sessionId, (correctCount.get(sessionId) || 0) + 1);
      }
    }
  }
  const list = Array.from(correctCount.entries())
    .map(([sessionId, count]) => ({
      sessionId,
      username: getUsername(sessionId) || 'Anonymous',
      correctCount: count
    }))
    .sort((a, b) => b.correctCount - a.correctCount);
  return list;
}

function getQuestions() {
  return questions.map(q => ({
    id: q.id,
    text: q.text,
    options: q.options.map(o => ({ id: o.id, label: o.label })),
    locked: q.locked,
    correctOptionId: q.correctOptionId
  }));
}

function getQuestion(questionId) {
  return questions.find(q => q.id === questionId);
}

function setVote(questionId, sessionId, optionId) {
  const q = getQuestion(questionId);
  if (!q || q.locked) return false;
  const validOption = q.options.some(o => o.id === optionId);
  if (!validOption) return false;
  if (!votes.has(questionId)) votes.set(questionId, new Map());
  votes.get(questionId).set(sessionId, optionId);
  return true;
}

function lockQuestion(questionId) {
  const q = getQuestion(questionId);
  if (!q) return false;
  q.locked = true;
  return true;
}

function setCorrectAnswer(questionId, optionId) {
  const q = getQuestion(questionId);
  if (!q) return false;
  const validOption = q.options.some(o => o.id === optionId);
  if (!validOption) return false;
  q.correctOptionId = optionId;
  return true;
}

function getStats(questionId, sessionId) {
  const q = getQuestion(questionId);
  if (!q) return null;
  const questionVotes = votes.get(questionId);
  const totals = {};
  for (const opt of q.options) totals[opt.id] = 0;
  if (questionVotes) {
    for (const [, optionId] of questionVotes) {
      totals[optionId] = (totals[optionId] || 0) + 1;
    }
  }
  const myVote = questionVotes ? questionVotes.get(sessionId) : null;
  return {
    questionId,
    totals,
    myVote: myVote || null
  };
}

function getAllStats(sessionId) {
  return questions.map(q => getStats(q.id, sessionId)).filter(Boolean);
}

module.exports = {
  getQuestions,
  getQuestion,
  setVote,
  lockQuestion,
  setCorrectAnswer,
  getStats,
  getAllStats,
  setUsername,
  getUsername,
  getLeaderboard
};
