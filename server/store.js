const questions = [
  {
    id: 'q1',
    text: 'Record of the Year',
    options: [
      { id: 'q1-a', label: '"DTMF" – Bad Bunny' },
      { id: 'q1-b', label: '"Manchild" – Sabrina Carpenter' },
      { id: 'q1-c', label: '"Anxiety" – Doechii' },
      { id: 'q1-d', label: '"Wildflower" – Billie Eilish' },
      { id: 'q1-e', label: '"Abracadabra" – Lady Gaga' },
      { id: 'q1-f', label: '"Luther" – Kendrick Lamar & SZA' },
      { id: 'q1-g', label: '"The Subway" – Chappell Roan' },
      { id: 'q1-h', label: '"APT." – Rosé & Bruno Mars' }
    ],
    locked: false,
    correctOptionId: null
  },
  {
    id: 'q2',
    text: 'Album of the Year',
    options: [
      { id: 'q2-a', label: 'Debí Tirar Más Fotos – Bad Bunny' },
      { id: 'q2-b', label: 'Swag – Justin Bieber' },
      { id: 'q2-c', label: "Man's Best Friend – Sabrina Carpenter" },
      { id: 'q2-d', label: 'Let God Sort Em Out – Clipse' },
      { id: 'q2-e', label: 'Mayhem – Lady Gaga' },
      { id: 'q2-f', label: 'GNX – Kendrick Lamar' },
      { id: 'q2-g', label: 'Mutt – Leon Thomas' },
      { id: 'q2-h', label: 'Chromakopia – Tyler, the Creator' }
    ],
    locked: false,
    correctOptionId: null
  },
  {
    id: 'q3',
    text: 'Song of the Year',
    options: [
      { id: 'q3-a', label: '"Abracadabra" – Lady Gaga' },
      { id: 'q3-b', label: '"Anxiety" – Doechii' },
      { id: 'q3-c', label: '"APT." – Rosé & Bruno Mars' },
      { id: 'q3-d', label: '"DTMF" – Bad Bunny' },
      { id: 'q3-e', label: '"Golden" (from KPop Demon Hunters) – Huntrix: Ejae, Audrey Nuna & Rei Ami' },
      { id: 'q3-f', label: '"Luther" – Kendrick Lamar and SZA' },
      { id: 'q3-g', label: '"Manchild" – Sabrina Carpenter' },
      { id: 'q3-h', label: '"Wildflower" – Billie Eilish' }
    ],
    locked: false,
    correctOptionId: null
  },
  {
    id: 'q4',
    text: 'Best New Artist',
    options: [
      { id: 'q4-a', label: 'Olivia Dean' },
      { id: 'q4-b', label: 'Katseye' },
      { id: 'q4-c', label: 'The Marías' },
      { id: 'q4-d', label: 'Addison Rae' },
      { id: 'q4-e', label: 'Sombr' },
      { id: 'q4-f', label: 'Leon Thomas' },
      { id: 'q4-g', label: 'Alex Warren' },
      { id: 'q4-h', label: 'Lola Young' }
    ],
    locked: false,
    correctOptionId: null
  },
  {
    id: 'q5',
    text: 'Best Pop Solo Performance',
    options: [
      { id: 'q5-a', label: '"Daisies" – Justin Bieber' },
      { id: 'q5-b', label: '"Manchild" – Sabrina Carpenter' },
      { id: 'q5-c', label: '"Disease" – Lady Gaga' },
      { id: 'q5-d', label: '"The Subway" – Chappell Roan' },
      { id: 'q5-e', label: '"Messy" – Lola Young' }
    ],
    locked: false,
    correctOptionId: null
  },
  {
    id: 'q6',
    text: 'Best Pop Duo/Group Performance',
    options: [
      { id: 'q6-a', label: '"Defying Gravity" – Cynthia Erivo & Ariana Grande' },
      { id: 'q6-b', label: '"Golden" (from KPop Demon Hunters) – Huntrix: Ejae, Audrey Nuna & Rei Ami' },
      { id: 'q6-c', label: '"Gabriela" – Katseye' },
      { id: 'q6-d', label: '"APT." – Rosé & Bruno Mars' },
      { id: 'q6-e', label: '"30 for 30" – SZA featuring Kendrick Lamar' }
    ],
    locked: false,
    correctOptionId: null
  },
  {
    id: 'q7',
    text: 'Best Pop Vocal Album',
    options: [
      { id: 'q7-a', label: 'Swag – Justin Bieber' },
      { id: 'q7-b', label: "Man's Best Friend – Sabrina Carpenter" },
      { id: 'q7-c', label: 'Something Beautiful – Miley Cyrus' },
      { id: 'q7-d', label: 'Mayhem – Lady Gaga' },
      { id: 'q7-e', label: "I've Tried Everything but Therapy (Part 2) – Teddy Swims" }
    ],
    locked: false,
    correctOptionId: null
  },
  {
    id: 'q8',
    text: 'Best Dance/Electronic Album',
    options: [
      { id: 'q8-a', label: 'Eusexua – FKA Twigs' },
      { id: 'q8-b', label: 'Ten Days – Fred Again..' },
      { id: 'q8-c', label: 'Fancy That – PinkPantheress' },
      { id: 'q8-d', label: 'Inhale / Exhale – Rüfüs Du Sol' },
      { id: 'q8-e', label: 'Fuck U Skrillex You Think Ur Andy Warhol But Ur Not!! <3 – Skrillex' }
    ],
    locked: false,
    correctOptionId: null
  },
  {
    id: 'q9',
    text: 'Best Rap Album',
    options: [
      { id: 'q9-a', label: 'Let God Sort Em Out – Clipse' },
      { id: 'q9-b', label: 'Glorious – GloRilla' },
      { id: 'q9-c', label: 'God Does Like Ugly – JID' },
      { id: 'q9-d', label: 'GNX – Kendrick Lamar' },
      { id: 'q9-e', label: 'Chromakopia – Tyler, the Creator' }
    ],
    locked: false,
    correctOptionId: null
  },
  {
    id: 'q10',
    text: 'Best Rap Song',
    options: [
      { id: 'q10-a', label: '"Anxiety" – Doechii' },
      { id: 'q10-b', label: '"The Birds Don\'t Sing" – Clipse, Pusha T & Malice featuring John Legend & Voices of Fire' },
      { id: 'q10-c', label: '"Sticky" – Tyler, the Creator featuring GloRilla, Sexyy Red & Lil Wayne' },
      { id: 'q10-d', label: '"TGIF" – GloRilla' },
      { id: 'q10-e', label: '"TV Off" – Kendrick Lamar featuring Lefty Gunplay' }
    ],
    locked: false,
    correctOptionId: null
  },
  {
    id: 'q11',
    text: 'Best R&B Song',
    options: [
      { id: 'q11-a', label: '"Folded" – Kehlani' },
      { id: 'q11-b', label: '"Heart of a Woman" – Summer Walker' },
      { id: 'q11-c', label: '"It Depends" – Chris Brown featuring Bryson Tiller' },
      { id: 'q11-d', label: '"Overqualified" – Durand Bernarr' },
      { id: 'q11-e', label: '"Yes It Is" – Leon Thomas' }
    ],
    locked: false,
    correctOptionId: null
  },
  {
    id: 'q12',
    text: 'Best Latin Pop Album',
    options: [
      { id: 'q13-a', label: 'Cosa Nuestra – Rauw Alejandro' },
      { id: 'q13-b', label: 'Bogotá Deluxe – Andrés Cepeda' },
      { id: 'q13-c', label: 'Tropicoqueta – Karol G' },
      { id: 'q13-d', label: 'Cancionera – Natalia Lafourcade' },
      { id: 'q13-e', label: '¿Y Ahora Qué? – Alejandro Sanz' }
    ],
    locked: false,
    correctOptionId: null
  },
  {
    id: 'q13',
    text: 'Best Música Urbana Album',
    options: [
      { id: 'q14-a', label: 'Debí Tirar Más Fotos – Bad Bunny' },
      { id: 'q14-b', label: 'Mixteip – J Balvin' },
      { id: 'q14-c', label: 'Ferxxo Vol X: Sagrado – Feid' },
      { id: 'q14-d', label: 'Naiki – Nicki Nicole' },
      { id: 'q14-e', label: 'EUB Deluxe – Trueno' },
      { id: 'q14-f', label: 'Sinfónico — En Vivo – Yandel' }
    ],
    locked: false,
    correctOptionId: null
  },
  {
    id: 'q14',
    text: 'Best Music Video',
    options: [
      { id: 'q12-a', label: '"Manchild" – Sabrina Carpenter' },
      { id: 'q12-b', label: '"So Be It" – Clipse' },
      { id: 'q12-c', label: '"Anxiety" – Doechii' },
      { id: 'q12-d', label: '"Love" – OK Go' },
      { id: 'q12-e', label: '"Young Lion" – Sade' }
    ],
    locked: false,
    correctOptionId: null
  },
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

function getQuestionPoints(questionId) {
  return ['q1', 'q2', 'q3', 'q4'].includes(questionId) ? 10 : 5;
}

function getLeaderboard() {
  const pointsBySession = new Map();
  for (const sessionId of usernames.keys()) {
    pointsBySession.set(sessionId, 0);
  }
  for (const q of questions) {
    if (!q.correctOptionId) continue;
    const questionVotes = votes.get(q.id);
    if (!questionVotes) continue;
    const pts = getQuestionPoints(q.id);
    for (const [sessionId, optionId] of questionVotes) {
      if (optionId === q.correctOptionId) {
        pointsBySession.set(sessionId, (pointsBySession.get(sessionId) || 0) + pts);
      }
    }
  }
  const list = Array.from(pointsBySession.entries())
    .map(([sessionId, points]) => ({
      sessionId,
      username: getUsername(sessionId) || 'Anonymous',
      points
    }))
    .sort((a, b) => b.points - a.points);
  return list;
}

function getQuestions() {
  return questions.map(q => ({
    id: q.id,
    text: q.text,
    options: q.options.map(o => ({ id: o.id, label: o.label })),
    locked: q.locked,
    correctOptionId: q.correctOptionId,
    points: getQuestionPoints(q.id)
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
