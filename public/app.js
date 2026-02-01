const appEl = document.getElementById('app');
const pathname = window.location.pathname;
const isAdminPage = pathname === '/admin';
const isStatsPage = pathname === '/stats';

let me = { sessionId: null, isAdmin: false, username: null, userKey: null };
let questions = [];
let statsByQuestion = {};
let leaderboard = [];
let socket = null;

function nav() {
  const parts = [];
  if (!isStatsPage) parts.push('<a href="/stats">Leaderboard</a>');
  if (!isStatsPage) parts.push('<span class="nav-sep">·</span>');
  if (isStatsPage) parts.push('<a href="/">Voting</a>');
  if (me.username) {
    parts.push('<span class="nav-sep">·</span>');
    parts.push(`<span class="username-display">${escapeHtml(me.username)}</span> <button type="button" class="link-button" data-action="change-username">Change</button>`);
  }
  return `<nav class="top-nav">${parts.join(' ')}</nav>`;
}

function escapeHtml(s) {
  const div = document.createElement('div');
  div.textContent = s;
  return div.innerHTML;
}

function renderUsernameForm() {
  appEl.innerHTML = `
    <h1>Voting</h1>
    <p>Enter your name to join.</p>
    <form id="username-form" class="username-form">
      <input type="text" id="username-input" placeholder="Your name" maxlength="50" required autofocus>
      <button type="submit">Continue</button>
    </form>
    <p class="error" id="username-error"></p>
  `;
  const form = document.getElementById('username-form');
  const input = document.getElementById('username-input');
  const errEl = document.getElementById('username-error');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = (input.value || '').trim();
    if (!name) return;
    errEl.textContent = '';
    try {
      const res = await fetch('/api/me', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ username: name })
      });
      if (!res.ok) throw new Error('Failed to set name');
      const data = await res.json();
      me.username = data.username;
      me.userKey = data.userKey ?? null;
      const [questionsRes, statsRes] = await Promise.all([
        fetch('/api/questions'),
        fetch('/api/stats', { credentials: 'include' })
      ]);
      if (!questionsRes.ok || !statsRes.ok) throw new Error('Failed to load');
      questions = await questionsRes.json();
      const statsList = await statsRes.json();
      statsByQuestion = {};
      statsList.forEach(s => { if (s) statsByQuestion[s.questionId] = s; });
      initRest();
    } catch (err) {
      errEl.textContent = 'Something went wrong. Try again.';
    }
  });
}

function renderVoting() {
  if (!questions.length) {
    appEl.innerHTML = '<p class="loading">Loading…</p>';
    return;
  }

  const adminControls = (q) => {
    if (!me.isAdmin) return '';
    const correctOptionId = q.correctOptionId;
    return `
      <div class="admin-controls">
        ${!q.locked ? `<button type="button" data-action="lock" data-question-id="${q.id}">Lock question</button>` : ''}
        ${q.locked && q.options.length ? `
          <label>Correct answer:</label>
          ${q.options.map(opt => `
            <button type="button" data-action="correct" data-question-id="${q.id}" data-option-id="${opt.id}" ${correctOptionId === opt.id ? 'disabled' : ''}>
              ${correctOptionId === opt.id ? '✓ ' : ''}${escapeHtml(opt.label)}
            </button>
          `).join('')}
        ` : ''}
      </div>
    `;
  };

  appEl.innerHTML = `
    ${nav()}
    <h1>${isAdminPage ? 'Admin – Voting' : 'Voting'}</h1>
    ${questions.map(q => {
      const st = statsByQuestion[q.id] || { totals: {}, myVote: null };
      const locked = q.locked;
      const correctOptionId = q.correctOptionId || null;
      return `
        <div class="question ${locked ? 'locked' : ''}" data-question-id="${q.id}">
          ${locked ? '<span class="locked-badge">Locked</span>' : ''}
          <h2>${escapeHtml(q.text)} <span class="question-points">– ${q.points ?? 5} points</span></h2>
          <ul class="options">
            ${q.options.map(opt => {
              const count = st.totals[opt.id] || 0;
              const isCorrect = correctOptionId === opt.id;
              const isMyVote = st.myVote === opt.id;
              return `
                <li class="option ${isCorrect ? 'correct' : ''} ${isMyVote ? 'your-vote' : ''}">
                  <input type="radio" name="q-${q.id}" id="opt-${opt.id}" value="${opt.id}"
                    ${locked ? 'disabled' : ''} ${isMyVote ? 'checked' : ''}>
                  <label for="opt-${opt.id}">${escapeHtml(opt.label)}</label>
                  <span class="count">${count}</span>
                </li>
              `;
            }).join('')}
          </ul>
          ${adminControls(q)}
        </div>
      `;
    }).join('')}
  `;

  if (!me.isAdmin) {
    appEl.querySelectorAll('.option input[type="radio"]').forEach(radio => {
      radio.addEventListener('change', (e) => {
        const optionId = e.target.value;
        const questionEl = e.target.closest('.question');
        const questionId = questionEl.dataset.questionId;
        if (socket && questionId && optionId) socket.emit('vote', { questionId, optionId });
      });
    });
  }

  appEl.querySelectorAll('[data-action="lock"]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (socket) socket.emit('lockQuestion', { questionId: btn.dataset.questionId });
    });
  });

  appEl.querySelectorAll('[data-action="correct"]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (socket) socket.emit('setCorrectAnswer', {
        questionId: btn.dataset.questionId,
        optionId: btn.dataset.optionId
      });
    });
  });

  appEl.querySelectorAll('[data-action="change-username"]').forEach(btn => {
    btn.addEventListener('click', changeUsername);
  });
}

function renderStats() {
  appEl.innerHTML = `
    ${nav()}
    <h1>Leaderboard</h1>
    <p class="leaderboard-desc">Most correct answers</p>
    ${leaderboard.length === 0
      ? '<p class="loading">No results yet. Correct answers are revealed by the host.</p>'
      : `
      <ol class="leaderboard">
        ${leaderboard.map((entry, i) => `
          <li class="leaderboard-entry ${entry.userKey && entry.userKey === me.userKey ? 'you' : ''}">
            <span class="rank">${i + 1}</span>
            <span class="name">${escapeHtml(entry.username)}</span>
            <span class="score">${entry.points}</span>
          </li>
        `).join('')}
      </ol>
    `}
    <p class="nav-bottom"><a href="/">Back to Voting</a></p>
  `;

  appEl.querySelectorAll('[data-action="change-username"]').forEach(btn => {
    btn.addEventListener('click', changeUsername);
  });
}

async function changeUsername() {
  const name = window.prompt('New name', me.username || '');
  if (name == null) return;
  const trimmed = String(name).trim();
  if (!trimmed) return;
  try {
    const res = await fetch('/api/me', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ username: trimmed })
    });
    if (!res.ok) throw new Error();
    const data = await res.json();
    me.username = data.username;
    me.userKey = data.userKey ?? null;
    if (isStatsPage) {
      await fetchLeaderboard();
      renderStats();
    } else {
      renderVoting();
    }
  } catch (err) {
    window.alert('Failed to update name.');
  }
}

async function fetchLeaderboard() {
  try {
    const res = await fetch('/api/leaderboard', { credentials: 'include' });
    if (res.ok) leaderboard = await res.json();
  } catch (err) {
    leaderboard = [];
  }
}

function route() {
  if (isStatsPage) {
    fetchLeaderboard().then(() => renderStats());
    return;
  }
  renderVoting();
}

function initRest() {
  socket = io({ withCredentials: true });
  socket.on('questionLocked', ({ questionId }) => {
    const q = questions.find(qq => qq.id === questionId);
    if (q) q.locked = true;
    if (!isStatsPage) renderVoting();
  });
  socket.on('correctAnswer', ({ questionId, optionId }) => {
    const q = questions.find(qq => qq.id === questionId);
    if (q) q.correctOptionId = optionId;
    if (!isStatsPage) renderVoting();
    if (isStatsPage) {
      fetchLeaderboard().then(() => renderStats());
    }
  });
  socket.on('stats', (st) => {
    if (st && st.questionId) statsByQuestion[st.questionId] = st;
    if (!isStatsPage) renderVoting();
  });
  socket.on('leaderboard', (list) => {
    leaderboard = list || [];
    if (isStatsPage) renderStats();
  });
  route();
}

async function load() {
  try {
    const meRes = await fetch('/api/me', { credentials: 'include' });
    if (!meRes.ok) throw new Error('Failed to load');
    me = await meRes.json();
  } catch (e) {
    appEl.innerHTML = '<p class="error">Failed to load. Refresh the page.</p>';
    return;
  }

  if (isAdminPage && !me.isAdmin) {
    appEl.innerHTML = '<p class="error">Open /admin?key=YOUR_ADMIN_SECRET to access admin.</p>';
    return;
  }

  if (!me.username && !isAdminPage) {
    renderUsernameForm();
    return;
  }

  try {
    const [questionsRes, statsRes] = await Promise.all([
      fetch('/api/questions'),
      fetch('/api/stats', { credentials: 'include' })
    ]);
    if (!questionsRes.ok || !statsRes.ok) throw new Error('Failed to load');
    questions = await questionsRes.json();
    const statsList = await statsRes.json();
    statsByQuestion = {};
    statsList.forEach(s => { if (s) statsByQuestion[s.questionId] = s; });
  } catch (e) {
    appEl.innerHTML = '<p class="error">Failed to load. Refresh the page.</p>';
    return;
  }

  initRest();
}

load();
