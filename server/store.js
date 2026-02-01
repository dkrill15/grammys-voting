const fs = require('fs');
const path = require('path');

const STATE_FILE = process.env.STATE_FILE || path.join(__dirname, '..', 'data', 'state.json');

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
const displayNames = new Map();
const sessionToUser = new Map();

function normalizeUsername(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/\s/g, '')
    .replace(/[^a-z]/g, '');
}

function setUsername(sessionId, username) {
  const name = String(username || '').trim().slice(0, 50);
  const normalized = normalizeUsername(name);
  if (!normalized) return getUsername(sessionId);
  if (displayNames.has(normalized)) {
    sessionToUser.set(sessionId, normalized);
  } else {
    displayNames.set(normalized, name);
    sessionToUser.set(sessionId, normalized);
  }
  saveState();
  return getUsername(sessionId);
}

function getUsername(sessionId) {
  const norm = sessionToUser.get(sessionId);
  return displayNames.get(norm) || norm || null;
}

function getUserKey(sessionId) {
  return sessionToUser.get(sessionId) || null;
}

function getQuestionPoints(questionId) {
  return ['q1', 'q2', 'q3', 'q4'].includes(questionId) ? 10 : 5;
}

function getLeaderboard() {
  const pointsByUser = new Map();
  for (const norm of displayNames.keys()) {
    pointsByUser.set(norm, 0);
  }
  for (const q of questions) {
    if (!q.correctOptionId) continue;
    const questionVotes = votes.get(q.id);
    if (!questionVotes) continue;
    const pts = getQuestionPoints(q.id);
    for (const [norm, optionId] of questionVotes) {
      if (optionId === q.correctOptionId) {
        pointsByUser.set(norm, (pointsByUser.get(norm) || 0) + pts);
      }
    }
  }
  const list = Array.from(pointsByUser.entries())
    .map(([norm, points]) => ({
      userKey: norm,
      username: displayNames.get(norm) || norm || 'Anonymous',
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

function saveState() {
  try {
    const dir = path.dirname(STATE_FILE);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    const state = {
      questions: questions.map(q => ({ id: q.id, locked: q.locked, correctOptionId: q.correctOptionId })),
      votes: Object.fromEntries(
        [...votes.entries()].map(([qid, m]) => [qid, Object.fromEntries(m)])
      ),
      displayNames: Object.fromEntries(displayNames)
    };
    fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2), 'utf8');
  } catch (err) {
    console.error('Failed to save state:', err.message);
  }
}

function loadState() {
  try {
    if (!fs.existsSync(STATE_FILE)) return false;
    const data = JSON.parse(fs.readFileSync(STATE_FILE, 'utf8'));
    if (data.questions) {
      for (const qs of data.questions) {
        const q = questions.find(qq => qq.id === qs.id);
        if (q) {
          q.locked = !!qs.locked;
          q.correctOptionId = qs.correctOptionId ?? null;
        }
      }
    }
    if (data.displayNames && typeof data.displayNames === 'object') {
      displayNames.clear();
      for (const [norm, name] of Object.entries(data.displayNames)) {
        displayNames.set(norm, name);
      }
      votes.clear();
      if (data.votes && typeof data.votes === 'object') {
        for (const [qid, obj] of Object.entries(data.votes)) {
          if (obj && typeof obj === 'object') {
            votes.set(qid, new Map(Object.entries(obj)));
          }
        }
      }
    } else if (data.usernames && typeof data.usernames === 'object' && data.votes && typeof data.votes === 'object') {
      displayNames.clear();
      sessionToUser.clear();
      const oldUsernames = data.usernames;
      const sidToNorm = new Map();
      for (const [sid, name] of Object.entries(oldUsernames)) {
        const norm = normalizeUsername(name);
        if (!norm) continue;
        if (!displayNames.has(norm)) displayNames.set(norm, (name || '').trim() || norm);
        sidToNorm.set(sid, norm);
      }
      votes.clear();
      for (const [qid, obj] of Object.entries(data.votes)) {
        if (!obj || typeof obj !== 'object') continue;
        const newMap = new Map();
        for (const [sid, optionId] of Object.entries(obj)) {
          const norm = sidToNorm.get(sid);
          if (norm) newMap.set(norm, optionId);
        }
        votes.set(qid, newMap);
      }
      saveState();
    }
    console.log('Loaded state from', STATE_FILE);
    return true;
  } catch (err) {
    console.error('Failed to load state:', err.message);
    return false;
  }
}

function setVote(questionId, sessionId, optionId) {
  const norm = sessionToUser.get(sessionId);
  if (!norm) return false;
  const q = getQuestion(questionId);
  if (!q || q.locked) return false;
  const validOption = q.options.some(o => o.id === optionId);
  if (!validOption) return false;
  if (!votes.has(questionId)) votes.set(questionId, new Map());
  votes.get(questionId).set(norm, optionId);
  saveState();
  return true;
}

function lockQuestion(questionId) {
  const q = getQuestion(questionId);
  if (!q) return false;
  q.locked = true;
  saveState();
  return true;
}

function setCorrectAnswer(questionId, optionId) {
  const q = getQuestion(questionId);
  if (!q) return false;
  const validOption = q.options.some(o => o.id === optionId);
  if (!validOption) return false;
  q.correctOptionId = optionId;
  saveState();
  return true;
}

function getStats(questionId, sessionId) {
  const norm = sessionToUser.get(sessionId);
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
  const myVote = norm && questionVotes ? questionVotes.get(norm) : null;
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
  getUserKey,
  getLeaderboard,
  saveState,
  loadState
};
