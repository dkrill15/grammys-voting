const appEl = document.getElementById('app');
const pathname = window.location.pathname;
const isAdminPage = pathname === '/admin';
const isStatsPage = pathname === '/stats';
const isGuestAwardsPage = pathname === '/guest-awards';

let me = { sessionId: null, isAdmin: false, username: null, userKey: null };
let questions = [];
let statsByQuestion = {};
let leaderboard = [];
let guestAwardsLive = false;
let guestAwardsQuestions = [];
let guestAwardsStatsByQuestion = {};
let socket = null;

function nav() {
  const parts = [];
  if (!isStatsPage) parts.push('<a href="/stats">Leaderboard</a>');
  parts.push('<a href="https://tinyurl.com/2zub4txn" target="_blank" rel="noopener noreferrer">Drink Menu</a>');
  if (isStatsPage || isGuestAwardsPage) parts.push('<a href="/">Voting</a>');
  if (!isStatsPage && !isGuestAwardsPage) parts.push('<a href="/guest-awards">Guest Awards</a>');
  if (me.username) parts.push(`<span class="username-display">${escapeHtml(me.username)}</span>`);
  return `<nav class="top-nav">${parts.join('<span class="nav-sep">·</span>')}</nav>`;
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
          <h2>${escapeHtml(q.text)} <span class="question-points">– ${q.points ?? 1} points</span></h2>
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

  appEl.querySelectorAll('.option input[type="radio"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
      const optionId = e.target.value;
      const questionEl = e.target.closest('.question');
      const questionId = questionEl.dataset.questionId;
      if (socket && questionId && optionId) socket.emit('vote', { questionId, optionId });
    });
  });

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
}

function renderGuestAwards() {
  const adminEnable = me.isAdmin && !guestAwardsLive
    ? `<p class="admin-enable"><button type="button" data-action="enable-guest-awards">Enable Guest Awards</button></p>`
    : '';
  if (!guestAwardsLive) {
    appEl.innerHTML = `
      ${nav()}
      <h1>Guest Awards</h1>
      <p class="loading">Not available yet. The host will enable this when ready.</p>
      ${adminEnable}
    `;
    appEl.querySelectorAll('[data-action="enable-guest-awards"]').forEach(btn => {
      btn.addEventListener('click', enableGuestAwards);
    });
    return;
  }
  const adminLock = (q) => {
    if (!me.isAdmin) return '';
    return `
      <div class="admin-controls">
        ${!q.locked ? `<button type="button" data-action="lock" data-question-id="${q.id}">Lock results</button>` : ''}
      </div>
    `;
  };
  const questionsList = guestAwardsQuestions.length === 0
    ? '<p class="loading">No categories yet. Players must be registered when Guest Awards are enabled.</p>'
    : guestAwardsQuestions.map(q => {
      const st = guestAwardsStatsByQuestion[q.id] || { totals: {}, myVote: null };
      const locked = q.locked;
      return `
        <div class="question ${locked ? 'locked' : ''}" data-question-id="${q.id}">
          ${locked ? '<span class="locked-badge">Locked</span>' : ''}
          <h2>${escapeHtml(q.text || '(No category name)')}</h2>
          <ul class="options">
            ${(q.options || []).map(opt => {
              const count = st.totals[opt.id] || 0;
              const isMyVote = st.myVote === opt.id;
              return `
                <li class="option ${isMyVote ? 'your-vote' : ''}">
                  <input type="radio" name="gq-${q.id}" id="gopt-${q.id}-${opt.id}" value="${escapeHtml(opt.id)}"
                    ${locked ? 'disabled' : ''} ${isMyVote ? 'checked' : ''}>
                  <label for="gopt-${q.id}-${opt.id}">${escapeHtml(opt.label)}</label>
                  ${me.isAdmin ? `<span class="count">${count}</span>` : ''}
                </li>
              `;
            }).join('')}
          </ul>
          ${adminLock(q)}
        </div>
      `;
    }).join('');
  appEl.innerHTML = `
    ${nav()}
    <h1>Guest Awards</h1>
    <p class="leaderboard-desc">Vote for a player in each category. Qualifications are ✨ up for interpretation ✨</p>
    ${questionsList}
  `;
  appEl.querySelectorAll('.question .option input[type="radio"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
      const optionId = e.target.value;
      const questionEl = e.target.closest('.question');
      const questionId = questionEl.dataset.questionId;
      if (socket && questionId && optionId) socket.emit('vote', { questionId, optionId });
    });
  });
  appEl.querySelectorAll('[data-action="lock"]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (socket) socket.emit('lockQuestion', { questionId: btn.dataset.questionId });
    });
  });
}

async function enableGuestAwards() {
  try {
    const res = await fetch('/api/guest-awards/live', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ live: true })
    });
    if (!res.ok) throw new Error();
    const data = await res.json();
    guestAwardsLive = data.live;
    const gaRes = await fetch('/api/guest-awards');
    const ga = await gaRes.json();
    guestAwardsQuestions = ga.questions || [];
    guestAwardsStatsByQuestion = {};
    const statsRes = await fetch('/api/guest-awards/stats', { credentials: 'include' });
    const statsList = await statsRes.json();
    statsList.forEach(s => { if (s) guestAwardsStatsByQuestion[s.questionId] = s; });
    renderGuestAwards();
  } catch (err) {
    window.alert('Failed to enable Guest Awards.');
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
  if (isGuestAwardsPage) {
    renderGuestAwards();
    return;
  }
  renderVoting();
}

function initRest() {
  socket = io({ withCredentials: true });
  socket.on('correctAnswer', ({ questionId, optionId }) => {
    const q = questions.find(qq => qq.id === questionId);
    if (q) q.correctOptionId = optionId;
    if (!isStatsPage) renderVoting();
    if (isStatsPage) {
      fetchLeaderboard().then(() => renderStats());
    }
  });
  socket.on('stats', (st) => {
    if (!st || !st.questionId) return;
    if (st.questionId.startsWith('gq')) {
      guestAwardsStatsByQuestion[st.questionId] = st;
      if (isGuestAwardsPage) renderGuestAwards();
    } else {
      statsByQuestion[st.questionId] = st;
      if (!isStatsPage) renderVoting();
    }
  });
  socket.on('questionLocked', ({ questionId }) => {
    if (questionId.startsWith('gq')) {
      const q = guestAwardsQuestions.find(qq => qq.id === questionId);
      if (q) q.locked = true;
      if (isGuestAwardsPage) renderGuestAwards();
    } else {
      const q = questions.find(qq => qq.id === questionId);
      if (q) q.locked = true;
      if (!isStatsPage) renderVoting();
    }
  });
  socket.on('guestAwardsLive', (live) => {
    guestAwardsLive = !!live;
    if (isGuestAwardsPage && live) {
      fetch('/api/guest-awards').then(r => r.json()).then(ga => {
        guestAwardsQuestions = ga.questions || [];
        return fetch('/api/guest-awards/stats', { credentials: 'include' });
      }).then(r => r.json()).then(statsList => {
        guestAwardsStatsByQuestion = {};
        statsList.forEach(s => { if (s) guestAwardsStatsByQuestion[s.questionId] = s; });
        renderGuestAwards();
      }).catch(() => {});
    } else if (isGuestAwardsPage) {
      renderGuestAwards();
    }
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

  if (!me.username) {
    renderUsernameForm();
    return;
  }

  try {
    if (isGuestAwardsPage) {
      const [gaRes, gaStatsRes] = await Promise.all([
        fetch('/api/guest-awards'),
        fetch('/api/guest-awards/stats', { credentials: 'include' })
      ]);
      if (!gaRes.ok) throw new Error('Failed to load');
      const ga = await gaRes.json();
      guestAwardsLive = ga.live;
      guestAwardsQuestions = ga.questions || [];
      guestAwardsStatsByQuestion = {};
      if (gaStatsRes.ok) {
        const statsList = await gaStatsRes.json();
        statsList.forEach(s => { if (s) guestAwardsStatsByQuestion[s.questionId] = s; });
      }
    } else {
      const [questionsRes, statsRes, gaRes] = await Promise.all([
        fetch('/api/questions'),
        fetch('/api/stats', { credentials: 'include' }),
        fetch('/api/guest-awards')
      ]);
      if (!questionsRes.ok || !statsRes.ok) throw new Error('Failed to load');
      questions = await questionsRes.json();
      const statsList = await statsRes.json();
      statsByQuestion = {};
      statsList.forEach(s => { if (s) statsByQuestion[s.questionId] = s; });
      const ga = await gaRes.json();
      guestAwardsLive = ga.live;
    }
  } catch (e) {
    appEl.innerHTML = '<p class="error">Failed to load. Refresh the page.</p>';
    return;
  }

  initRest();
}

load();
