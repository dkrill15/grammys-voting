const appEl = document.getElementById('app');
const isAdminPage = window.location.pathname === '/admin';

let me = { sessionId: null, isAdmin: false };
let questions = [];
let statsByQuestion = {};
let socket = null;

function render() {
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
              ${correctOptionId === opt.id ? '✓ ' : ''}${opt.label}
            </button>
          `).join('')}
        ` : ''}
      </div>
    `;
  };

  appEl.innerHTML = `
    <h1>${isAdminPage ? 'Admin – Voting' : 'Voting'}</h1>
    ${questions.map(q => {
      const st = statsByQuestion[q.id] || { totals: {}, myVote: null };
      const locked = q.locked;
      const correctOptionId = q.correctOptionId || null;
      return `
        <div class="question ${locked ? 'locked' : ''}" data-question-id="${q.id}">
          ${locked ? '<span class="locked-badge">Locked</span>' : ''}
          <h2>${q.text}</h2>
          <ul class="options">
            ${q.options.map(opt => {
              const count = st.totals[opt.id] || 0;
              const isCorrect = correctOptionId === opt.id;
              const isMyVote = st.myVote === opt.id;
              return `
                <li class="option ${isCorrect ? 'correct' : ''} ${isMyVote ? 'your-vote' : ''}">
                  <input type="radio" name="q-${q.id}" id="opt-${opt.id}" value="${opt.id}"
                    ${locked ? 'disabled' : ''} ${isMyVote ? 'checked' : ''}>
                  <label for="opt-${opt.id}">${opt.label}</label>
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
}

async function load() {
  try {
    const [meRes, questionsRes, statsRes] = await Promise.all([
      fetch('/api/me', { credentials: 'include' }),
      fetch('/api/questions'),
      fetch('/api/stats', { credentials: 'include' })
    ]);
    if (!meRes.ok || !questionsRes.ok || !statsRes.ok) throw new Error('Failed to load');
    me = await meRes.json();
    questions = await questionsRes.json();
    const statsList = await statsRes.json();
    statsByQuestion = {};
    statsList.forEach(s => { if (s) statsByQuestion[s.questionId] = s; });
  } catch (e) {
    appEl.innerHTML = '<p class="error">Failed to load. Refresh the page.</p>';
    return;
  }

  if (isAdminPage && !me.isAdmin) {
    appEl.innerHTML = '<p class="error">Open /admin?key=YOUR_ADMIN_SECRET to access admin.</p>';
    return;
  }

  render();

  socket = io({ withCredentials: true });
  socket.on('connect', () => {});
  socket.on('connect_error', () => {});
  socket.on('questionLocked', ({ questionId }) => {
    const q = questions.find(qq => qq.id === questionId);
    if (q) q.locked = true;
    render();
  });
  socket.on('correctAnswer', ({ questionId, optionId }) => {
    const q = questions.find(qq => qq.id === questionId);
    if (q) q.correctOptionId = optionId;
    render();
  });
  socket.on('stats', (st) => {
    if (st && st.questionId) statsByQuestion[st.questionId] = st;
    render();
  });
}

load();
