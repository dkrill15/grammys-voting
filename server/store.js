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
  getAllStats
};
