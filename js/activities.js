/**
 * A PLUS MATHS CLASS - Interactive Activities Engine
 * Mode 1: Curriculum Practice Quiz (All 4 Tracks & Grade Levels)
 * Mode 2: 60-Second Mental Speed Maths Sprint + Local High Score Leaderboard
 * Mode 3: Formula & Concept Pair Matching Activity
 */

(function () {
  if (!window.APlusQuizzes) return;

  const STATS_KEY = 'aplus_student_stats';
  const SPEED_BEST_KEY = 'aplus_speed_best';

  function getStats() {
    try {
      return JSON.parse(localStorage.getItem(STATS_KEY) || '{"answered":0,"correct":0,"completedActivities":0}');
    } catch (_) {
      return { answered: 0, correct: 0, completedActivities: 0 };
    }
  }

  function saveStats(st) {
    try {
      localStorage.setItem(STATS_KEY, JSON.stringify(st));
    } catch (_) {}
    renderStatsBanner();
  }

  function renderStatsBanner() {
    const st = getStats();
    const ansEl = document.getElementById('statAnswered');
    const accEl = document.getElementById('statAccuracy');
    const rankEl = document.getElementById('statRank');
    const bestEl = document.getElementById('statSpeedBest');
    if (!ansEl) return;

    const acc = st.answered > 0 ? Math.round((st.correct / st.answered) * 100) : 0;
    let rank = 'Starter (ආරම්භක)';
    if (st.correct >= 30) rank = 'A+ Grandmaster 🏆';
    else if (st.correct >= 15) rank = 'A+ Champion ★';
    else if (st.correct >= 5) rank = 'Rising Scholar ✓';

    let best = 0;
    try { best = parseInt(localStorage.getItem(SPEED_BEST_KEY) || '0', 10); } catch (_) {}

    ansEl.textContent = st.answered;
    accEl.textContent = `${acc}%`;
    rankEl.textContent = rank;
    if (bestEl) bestEl.textContent = `${best} pts`;
  }

  // ==================== MODE 1: CURRICULUM QUIZ ====================
  function initQuizArena() {
    const trackSelect = document.getElementById('quizTrackSelect');
    const gradeSelect = document.getElementById('quizGradeSelect');
    const startBtn = document.getElementById('startQuizBtn');
    const stage = document.getElementById('quizStage');
    if (!trackSelect || !gradeSelect || !startBtn || !stage) return;

    const params = new URLSearchParams(window.location.search);
    const pTrack = params.get('track');
    const pGrade = params.get('grade');

    if (pTrack && [...trackSelect.options].some((o) => o.value === pTrack)) {
      trackSelect.value = pTrack;
    }
    if (pGrade) {
      if (pGrade === '6' || pGrade === '7') gradeSelect.value = '6-7';
      else if (pGrade === '8' || pGrade === '9') gradeSelect.value = '8-9';
      else if (pGrade === '10' || pGrade === '11') gradeSelect.value = '10-11';
      else if ([...gradeSelect.options].some((o) => o.value === pGrade)) gradeSelect.value = pGrade;
    }

    let currentSet = [];
    let qIndex = 0;
    let score = 0;

    function buildQuestionSet() {
      const t = trackSelect.value;
      const g = gradeSelect.value;

      let pool = window.APlusQuizzes.QUESTIONS.filter((item) => {
        const trackMatch = t === 'all' || item.track === t;
        const gradeMatch = g === 'all' || item.grade === g;
        return trackMatch && gradeMatch;
      });

      // Fallback gracefully if exact combo is small so student always gets questions
      if (pool.length === 0) {
        pool = window.APlusQuizzes.QUESTIONS.filter((item) => t === 'all' || item.track === t);
      }

      // Shuffle a copy
      currentSet = [...pool].sort(() => Math.random() - 0.5).slice(0, 8);
      qIndex = 0;
      score = 0;
      renderQuestion();
    }

    function renderQuestion() {
      if (qIndex >= currentSet.length) {
        const pct = Math.round((score / currentSet.length) * 100);
        const st = getStats();
        st.completedActivities += 1;
        saveStats(st);

        stage.innerHTML = `
          <div style="text-align: center; padding: 12px 0;">
            <span class="badge badge-gold-solid mb-2">QUIZ COMPLETE!</span>
            <h3 style="font-size: 1.8rem; margin: 8px 0;">ඔබේ ලකුණු: ${score} / ${currentSet.length} (${pct}%)</h3>
            <p class="text-muted" style="max-width: 520px; margin: 0 auto 22px;">
              ${pct >= 75 ? 'විශිෂ්ටයි! ඔබ A සාමාර්ථ මට්ටමේ දක්ෂතාවක් පෙන්නුම් කරයි!' : 'හොඳ උත්සාහයක්! ඉගෙනුම් මධ්‍යස්ථානයේ සටහන් බලා නැවත උත්සාහ කරන්න.'}
            </p>
            <div style="display: flex; justify-content: center; gap: 12px; flex-wrap: wrap;">
              <button type="button" id="retryQuizBtn" class="btn btn-gold">නැවත උත්සාහ කරන්න (Retry)</button>
              <a href="learn.html" class="btn btn-navy">සූත්‍ර හා පාඩම් බලන්න</a>
            </div>
          </div>
        `;
        document.getElementById('retryQuizBtn').addEventListener('click', buildQuestionSet);
        return;
      }

      const item = currentSet[qIndex];
      const letters = ['A', 'B', 'C', 'D'];
      const pctBar = Math.round(((qIndex) / currentSet.length) * 100);

      stage.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 12px; flex-wrap: wrap;">
          <span class="badge badge-navy">Question ${qIndex + 1} of ${currentSet.length}</span>
          <span class="badge badge-gold">Track: ${item.track.toUpperCase()} • Grade ${item.grade}</span>
        </div>
        <div class="progress-track mb-3"><div class="progress-fill" style="width: ${pctBar}%"></div></div>
        <h3 style="margin: 0 0 18px; font-size: 1.3rem;">${item.q}</h3>
        <div id="quizOptionsWrap">
          ${item.opts.map((o, idx) => `
            <button type="button" class="quiz-option" data-opt="${idx}">
              <span class="quiz-option-letter">${letters[idx]}</span>
              <span>${o}</span>
            </button>
          `).join('')}
        </div>
        <div id="quizFeedbackArea" class="solution-callout" style="display: none;"></div>
        <div id="quizNextRow" style="display: none; margin-top: 16px; justify-content: flex-end;">
          <button type="button" id="quizNextBtn" class="btn btn-navy">ඊළඟ ගැටලුව (Next) →</button>
        </div>
      `;

      const optsWrap = document.getElementById('quizOptionsWrap');
      const fbArea = document.getElementById('quizFeedbackArea');
      const nextRow = document.getElementById('quizNextRow');

      optsWrap.querySelectorAll('.quiz-option').forEach((btn) => {
        btn.addEventListener('click', () => {
          const picked = parseInt(btn.dataset.opt, 10);
          const isCorrect = picked === item.ans;

          optsWrap.querySelectorAll('.quiz-option').forEach((b, idx) => {
            b.disabled = true;
            if (idx === item.ans) b.classList.add('correct');
            else if (idx === picked) b.classList.add('wrong');
          });

          if (isCorrect) score++;
          const st = getStats();
          st.answered += 1;
          if (isCorrect) st.correct += 1;
          saveStats(st);

          fbArea.style.display = 'block';
          fbArea.innerHTML = `
            <strong style="color: ${isCorrect ? 'var(--emerald-600)' : 'var(--red-600)'};">
              ${isCorrect ? '✓ නිවැරදියි! (+1 Point)' : '✕ වැරදියි — නිවැරදි පියවර බලන්න:'}
            </strong>
            <div class="mt-1">${item.exp}</div>
          `;
          nextRow.style.display = 'flex';
        });
      });

      document.getElementById('quizNextBtn').addEventListener('click', () => {
        qIndex++;
        renderQuestion();
      });
    }

    startBtn.addEventListener('click', buildQuestionSet);
    buildQuestionSet();
  }

  // ==================== MODE 2: 60s SPEED MATHS SPRINT ====================
  function initSpeedMaths() {
    const levelSelect = document.getElementById('speedLevelSelect');
    const startBtn = document.getElementById('speedStartBtn');
    const timerEl = document.getElementById('speedTimer');
    const scoreEl = document.getElementById('speedScore');
    const streakEl = document.getElementById('speedStreak');
    const qEl = document.getElementById('speedQuestion');
    const form = document.getElementById('speedForm');
    const input = document.getElementById('speedInput');
    const msgEl = document.getElementById('speedFeedback');
    if (!startBtn) return;

    let timeLeft = 60;
    let timerId = null;
    let currentAns = 0;
    let pts = 0;
    let streak = 0;
    let active = false;

    function rand(min, max) {
      return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    function nextProblem() {
      const lvl = levelSelect.value;
      if (lvl === 'primary') {
        const a = rand(12, 65), b = rand(5, 35);
        if (Math.random() > 0.4) {
          currentAns = a + b;
          qEl.textContent = `${a} + ${b} = ?`;
        } else {
          const x = rand(3, 12), y = rand(3, 12);
          currentAns = x * y;
          qEl.textContent = `${x} × ${y} = ?`;
        }
      } else if (lvl === 'junior') {
        const type = rand(1, 3);
        if (type === 1) {
          const a = rand(-15, 25), b = rand(-12, 20);
          currentAns = a + b;
          qEl.textContent = `(${a}) + (${b}) = ?`;
        } else if (type === 2) {
          const pct = [10, 20, 25, 50][rand(0, 3)];
          const base = rand(2, 12) * 20;
          currentAns = (pct / 100) * base;
          qEl.textContent = `${pct}% of ${base} = ?`;
        } else {
          const x = rand(2, 14), a = rand(2, 6), b = rand(1, 10);
          const rhs = a * x + b;
          currentAns = x;
          qEl.textContent = `Solve: ${a}x + ${b} = ${rhs}`;
        }
      } else {
        const type = rand(1, 3);
        if (type === 1) {
          const n = rand(11, 22);
          currentAns = n * n;
          qEl.textContent = `${n}² = ?`;
        } else if (type === 2) {
          const m = rand(2, 9), x = rand(2, 8), c = rand(-6, 9);
          currentAns = m * x + c;
          const sign = c >= 0 ? `+ ${c}` : `− ${Math.abs(c)}`;
          qEl.textContent = `If y = ${m}x ${sign}, find y when x = ${x}`;
        } else {
          const ang = rand(30, 140);
          currentAns = 180 - ang;
          qEl.textContent = `Supplement of ${ang}° = ?`;
        }
      }
      input.value = '';
      input.focus();
    }

    function stopSprint() {
      active = false;
      clearInterval(timerId);
      input.disabled = true;
      startBtn.disabled = false;
      startBtn.textContent = 'Start New 60s Sprint';

      let best = 0;
      try { best = parseInt(localStorage.getItem(SPEED_BEST_KEY) || '0', 10); } catch (_) {}
      if (pts > best) {
        try { localStorage.setItem(SPEED_BEST_KEY, String(pts)); } catch (_) {}
        msgEl.innerHTML = `<span style="color: var(--emerald-600); font-weight: 800;">🎉 New Personal Best: ${pts} points!</span>`;
      } else {
        msgEl.innerHTML = `<span style="color: var(--navy-900); font-weight: 800;">Time's Up! Final Score: ${pts} pts (Personal Best: ${best} pts)</span>`;
      }
      renderStatsBanner();
    }

    startBtn.addEventListener('click', () => {
      pts = 0;
      streak = 0;
      timeLeft = 60;
      active = true;
      scoreEl.textContent = '0';
      streakEl.textContent = '0';
      timerEl.textContent = '60s';
      msgEl.textContent = '';
      input.disabled = false;
      startBtn.disabled = true;
      startBtn.textContent = 'Running...';
      nextProblem();

      clearInterval(timerId);
      timerId = setInterval(() => {
        timeLeft--;
        timerEl.textContent = `${timeLeft}s`;
        if (timeLeft <= 0) stopSprint();
      }, 1000);
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!active) return;
      const val = parseFloat(input.value.trim());
      if (Number.isNaN(val)) return;

      if (Math.abs(val - currentAns) < 0.01) {
        streak++;
        const bonus = streak >= 5 ? 2 : 1;
        pts += bonus;
        msgEl.innerHTML = `<span style="color: var(--emerald-600); font-weight: 700;">✓ Correct! +${bonus} pt${bonus > 1 ? 's (Combo!)' : ''}</span>`;
      } else {
        streak = 0;
        msgEl.innerHTML = `<span style="color: var(--red-600); font-weight: 700;">✕ Answer was ${currentAns}</span>`;
      }
      scoreEl.textContent = String(pts);
      streakEl.textContent = String(streak);
      nextProblem();
    });
  }

  // ==================== MODE 3: MATCH FORMULA PAIRS ====================
  function initMatchGame() {
    const roundTitle = document.getElementById('matchRoundTitle');
    const leftCol = document.getElementById('matchLeftCol');
    const rightCol = document.getElementById('matchRightCol');
    const statusEl = document.getElementById('matchStatus');
    const nextRoundBtn = document.getElementById('matchNextRoundBtn');
    if (!leftCol || !rightCol) return;

    let roundIdx = 0;
    let selectedLeft = null;
    let matchedCount = 0;

    function loadRound() {
      const round = window.APlusQuizzes.MATCH_ROUNDS[roundIdx];
      roundTitle.textContent = round.title;
      selectedLeft = null;
      matchedCount = 0;
      statusEl.textContent = `Match all ${round.pairs.length} pairs by clicking a concept on the left, then its matching expression on the right.`;

      const leftItems = [...round.pairs].sort(() => Math.random() - 0.5);
      const rightItems = [...round.pairs].sort(() => Math.random() - 0.5);

      leftCol.innerHTML = leftItems.map((p) => `<button type="button" class="match-card" data-id="${p.id}">${p.left}</button>`).join('');
      rightCol.innerHTML = rightItems.map((p) => `<button type="button" class="match-card mono" data-id="${p.id}">${p.right}</button>`).join('');

      leftCol.querySelectorAll('.match-card').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (btn.classList.contains('matched')) return;
          leftCol.querySelectorAll('.match-card').forEach((b) => b.classList.remove('selected'));
          btn.classList.add('selected');
          selectedLeft = btn;
        });
      });

      rightCol.querySelectorAll('.match-card').forEach((rBtn) => {
        rBtn.addEventListener('click', () => {
          if (!selectedLeft || rBtn.classList.contains('matched')) return;
          if (selectedLeft.dataset.id === rBtn.dataset.id) {
            selectedLeft.classList.remove('selected');
            selectedLeft.classList.add('matched');
            rBtn.classList.add('matched');
            selectedLeft = null;
            matchedCount++;
            if (matchedCount === round.pairs.length) {
              statusEl.innerHTML = `<strong style="color: var(--emerald-600);">★ All ${round.pairs.length} pairs matched! Great memory!</strong>`;
            } else {
              statusEl.textContent = `Matched ${matchedCount} of ${round.pairs.length}...`;
            }
          } else {
            statusEl.innerHTML = `<span style="color: var(--red-600); font-weight: 700;">Not a match — try another pair!</span>`;
            selectedLeft.classList.remove('selected');
            selectedLeft = null;
          }
        });
      });
    }

    nextRoundBtn.addEventListener('click', () => {
      roundIdx = (roundIdx + 1) % window.APlusQuizzes.MATCH_ROUNDS.length;
      loadRound();
    });
    loadRound();
  }

  // ==================== TAB SWITCHING ====================
  function initArenaTabs() {
    const btns = document.querySelectorAll('[data-arena-tab]');
    const panels = document.querySelectorAll('[data-arena-panel]');
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.arenaTab;
        btns.forEach((b) => b.classList.toggle('active', b === btn));
        panels.forEach((p) => {
          p.style.display = p.dataset.arenaPanel === target ? 'block' : 'none';
        });
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderStatsBanner();
    initArenaTabs();
    initQuizArena();
    initSpeedMaths();
    initMatchGame();
  });
})();
