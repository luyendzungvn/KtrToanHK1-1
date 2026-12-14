(() => {
  const STORAGE_PREFIX = 'tdn_math_exam_v1_';
  const CURRENT_SET_KEY = 'tdn_math_exam_current_set';

  const SET_LABELS = {
    set1: 'Đề 1 (Đề gốc)',
    set2: 'Đề 2',
    set3: 'Đề 3',
    set4: 'Đề 4',
    set5: 'Đề 5',
    set6: 'Đề 6',
  };

  function getStorageKey() {
    return STORAGE_PREFIX + state.currentSet;
  }

  const state = {
    mode: 'practice', // 'practice' | 'exam'
    submitted: false,
    soundEnabled: true,
    activeTab: 'part1',
    elapsedSeconds: 0,
    studentName: '',
    studentClass: '',
    currentSet: 'set1',
    answers: {
      mcq: {},         // { p1_q1: 'D', p3_geo2: 'B' }
      inputs: {},      // { key: '5' }
      matches: {},     // { matchId: { L1: 'R3', ... } }
      geo1: {},        // { g1_circle: ['A', 'C'], ... }
      ex12: [
        { a: '', b: '', c: '' },
        { a: '', b: '', c: '' },
        { a: '', b: '', c: '' },
        { a: '', b: '', c: '' },
      ],
      picProblems: {}, // { pic1: { a: '', op: '+', b: '', c: '' } }
    },
    checkedExercises: {}, // For inline check in practice mode
  };

  let timerId = null;
  let audioCtx = null;

  // --- Sound Helper ---
  function playTone(type) {
    if (!state.soundEnabled) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      if (!audioCtx) audioCtx = new AudioContext();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      if (type === 'ok') {
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.08);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        osc.start(now);
        osc.stop(now + 0.25);
      } else if (type === 'err') {
        osc.frequency.setValueAtTime(260, now);
        osc.frequency.setValueAtTime(210, now + 0.1);
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.start(now);
        osc.stop(now + 0.23);
      } else {
        osc.frequency.setValueAtTime(587.33, now);
        osc.frequency.setValueAtTime(783.99, now + 0.1);
        osc.frequency.setValueAtTime(1046.5, now + 0.2);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
        osc.start(now);
        osc.stop(now + 0.42);
      }
    } catch (_) {
      // Ignore audio errors
    }
  }

  // --- Persistence ---
  function saveState() {
    try {
      localStorage.setItem(CURRENT_SET_KEY, state.currentSet);
      localStorage.setItem(getStorageKey(), JSON.stringify(state));
    } catch (_) {}
  }

  function loadState() {
    try {
      const rawSet = localStorage.getItem(CURRENT_SET_KEY);
      if (rawSet && SET_LABELS[rawSet]) {
        state.currentSet = rawSet;
      }
      const raw = localStorage.getItem(getStorageKey());
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        Object.assign(state, parsed);
        state.answers = Object.assign(
          {
            mcq: {},
            inputs: {},
            matches: {},
            geo1: {},
            ex12: [
              { a: '', b: '', c: '' },
              { a: '', b: '', c: '' },
              { a: '', b: '', c: '' },
              { a: '', b: '', c: '' },
            ],
            picProblems: {},
          },
          parsed.answers || {}
        );
      }
    } catch (_) {}
  }

  function resetAnswersForCurrentSet() {
    state.answers = {
      mcq: {},
      inputs: {},
      matches: {},
      geo1: {},
      ex12: [
        { a: '', b: '', c: '' },
        { a: '', b: '', c: '' },
        { a: '', b: '', c: '' },
        { a: '', b: '', c: '' },
      ],
      picProblems: {},
    };
    state.checkedExercises = {};
    state.submitted = false;
    state.elapsedSeconds = 0;
  }

  // --- Timer ---
  function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function startTimer() {
    if (timerId) clearInterval(timerId);
    const disp = document.getElementById('timerDisplay');
    disp.textContent = formatTime(state.elapsedSeconds);
    timerId = setInterval(() => {
      if (!state.submitted) {
        state.elapsedSeconds += 1;
        disp.textContent = formatTime(state.elapsedSeconds);
        if (state.elapsedSeconds % 5 === 0) saveState();
      }
    }, 1000);
  }

  // --- Helpers ---
  function normVal(v) {
    return String(v ?? '')
      .trim()
      .replace('-', '–');
  }

  function numEq(userVal, expected) {
    const s = String(userVal ?? '').trim();
    if (s === '') return false;
    const n = Number(s);
    return Number.isFinite(n) && n === Number(expected);
  }

  function el(tag, className, html) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (html !== undefined) node.innerHTML = html;
    return node;
  }

  function createInput(key, expected, wide = false) {
    const inp = document.createElement('input');
    inp.type = 'text';
    inp.inputMode = 'numeric';
    inp.className = `math-input${wide ? ' wide' : ''}`;
    inp.dataset.key = key;
    inp.dataset.expected = String(expected);
    inp.value = state.answers.inputs[key] ?? '';
    inp.setAttribute('aria-label', 'Ô điền đáp án');
    inp.addEventListener('input', () => {
      state.answers.inputs[key] = inp.value;
      saveState();
      updateProgress();
    });
    return inp;
  }

  function createSelect(key, expected, choices) {
    const sel = document.createElement('select');
    sel.className = 'math-select';
    sel.dataset.key = key;
    sel.dataset.expected = String(expected);
    const empty = document.createElement('option');
    empty.value = '';
    empty.textContent = '...';
    sel.appendChild(empty);
    choices.forEach((c) => {
      const opt = document.createElement('option');
      opt.value = c;
      opt.textContent = c;
      sel.appendChild(opt);
    });
    sel.value = state.answers.inputs[key] ?? '';
    sel.addEventListener('change', () => {
      state.answers.inputs[key] = sel.value;
      saveState();
      updateProgress();
    });
    return sel;
  }

  // --- Render Part 1 (MCQ) ---
  function renderPart1() {
    const container = document.getElementById('part1Container');
    container.innerHTML = '';

    const part1 = EXAM_SETS[state.currentSet].part1;
    part1.forEach((q) => {
      const card = el('article', 'q-card');
      card.id = `card_${q.id}`;

      const header = el('div', 'q-header');
      header.appendChild(el('span', 'q-badge', q.num));
      const promptDiv = el('div', 'q-prompt');
      if (q.promptHtml) promptDiv.innerHTML = q.promptHtml;
      else promptDiv.textContent = q.prompt;
      header.appendChild(promptDiv);
      card.appendChild(header);

      if (q.svgKey && SVG_ART[q.svgKey]) {
        card.appendChild(el('div', 'q-illustration', SVG_ART[q.svgKey]()));
      } else if (q.svgCall && SVG_ART[q.svgCall.fn]) {
        card.appendChild(el('div', 'q-illustration', SVG_ART[q.svgCall.fn](...q.svgCall.args)));
      }

      const optsWrap = el('div', `options-list${q.cols ? ` cols-${q.cols}` : ''}`);
      q.options.forEach((opt) => {
        const btn = el('button', 'option-btn');
        btn.type = 'button';
        btn.dataset.qid = q.id;
        btn.dataset.opt = opt.key;

        const letter = el('span', 'opt-letter', opt.key);
        btn.appendChild(letter);

        if (opt.svgFn && SVG_ART[opt.svgFn]) {
          const vis = el('span', 'opt-visual');
          vis.innerHTML = `${SVG_ART[opt.svgFn](40)} <span>${opt.label}</span>`;
          btn.appendChild(vis);
        } else {
          btn.appendChild(el('span', '', opt.label));
        }

        btn.addEventListener('click', () => {
          state.answers.mcq[q.id] = opt.key;
          saveState();
          refreshMcqCard(q);
          updateProgress();
          if (state.mode === 'practice') {
            playTone(opt.key === q.answer ? 'ok' : 'err');
          }
        });
        optsWrap.appendChild(btn);
      });

      card.appendChild(optsWrap);
      card.appendChild(el('div', 'feedback-slot'));
      container.appendChild(card);
      refreshMcqCard(q);
    });
  }

  function refreshMcqCard(q) {
    const card = document.getElementById(`card_${q.id}`);
    if (!card) return;
    const chosen = state.answers.mcq[q.id];
    const isAfterSubmit = state.submitted;

    card.classList.remove('state-correct', 'state-wrong');
    const buttons = card.querySelectorAll('.option-btn');
    buttons.forEach((btn) => {
      const k = btn.dataset.opt;
      btn.classList.remove('selected', 'correct', 'wrong');
      if (chosen === k) btn.classList.add('selected');
      if (isAfterSubmit) {
        // Chỉ sau khi nộp bài mới tô màu đáp án đúng/sai
        if (k === q.answer) btn.classList.add('correct');
        else if (chosen === k && chosen !== q.answer) btn.classList.add('wrong');
      }
    });

    const fbSlot = card.querySelector('.feedback-slot');
    fbSlot.innerHTML = '';
    if (!isAfterSubmit && chosen) {
      // Trước khi nộp: chỉ báo đúng/sai bằng lời, không tô màu, được chọn lại
      const isOk = chosen === q.answer;
      card.classList.add(isOk ? 'state-correct' : 'state-wrong');
      const msg = el(
        'div',
        `feedback-msg ${isOk ? 'ok' : 'err'}`,
        isOk
          ? '✓ Chính xác! (bấm đáp án khác để chọn lại)'
          : '✗ Chưa đúng. Hãy bấm đáp án khác để chọn lại nhé!'
      );
      fbSlot.appendChild(msg);
    } else if (isAfterSubmit && !chosen) {
      card.classList.add('state-wrong');
    }
  }

  // --- Interactive Matching Widget ---
  const activeLeftPick = {}; // { matchId: 'L1' }
  const matchColors = ['#2563eb', '#16a34a', '#d97706', '#9333ea'];

  function renderMatchWidget(config, containerEl) {
    if (!state.answers.matches[config.id]) state.answers.matches[config.id] = {};
    const wrap = el('div');
    if (config.subtitle) {
      wrap.appendChild(el('p', 'match-helper', config.subtitle));
    }

    const board = el('div', 'match-container');
    board.id = `board_${config.id}`;
    const svgEl = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svgEl.setAttribute('class', 'match-lines-svg');
    svgEl.id = `svg_${config.id}`;
    const rightCol = el('div', 'match-col');

    const leftCol = el('div', 'match-col');
    config.left.forEach((item, idx) => {
      const btn = el('button', 'match-node');
      btn.type = 'button';
      btn.dataset.side = 'left';
      btn.dataset.id = item.id;
      btn.dataset.idx = String(idx);
      if (item.svgFn && SVG_ART[item.svgFn]) {
        btn.innerHTML = SVG_ART[item.svgFn](item.arg);
      } else if (item.htmlFn && SVG_ART[item.htmlFn]) {
        btn.innerHTML = SVG_ART[item.htmlFn](item.arg);
      } else {
        btn.textContent = item.text;
      }

      btn.addEventListener('click', () => {
        if (activeLeftPick[config.id] === item.id) {
          delete activeLeftPick[config.id];
        } else {
          activeLeftPick[config.id] = item.id;
        }
        updateMatchUI(config);
      });
      leftCol.appendChild(btn);
    });

    config.right.forEach((item) => {
      const btn = el('button', 'match-node');
      btn.type = 'button';
      btn.dataset.side = 'right';
      btn.dataset.id = item.id;
      if (item.svgFn && SVG_ART[item.svgFn]) {
        btn.innerHTML = SVG_ART[item.svgFn](item.arg);
      } else if (item.badgeColor) {
        btn.innerHTML = `<span style="display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;background:${item.badgeColor};color:#fff;font-weight:900;font-size:1.15rem;">${item.text}</span>`;
      } else {
        btn.textContent = item.text;
      }

      btn.addEventListener('click', () => {
        const pickedLeft = activeLeftPick[config.id];
        if (!pickedLeft) return;
        const map = state.answers.matches[config.id];
        Object.keys(map).forEach((lKey) => {
          if (map[lKey] === item.id) delete map[lKey];
        });
        map[pickedLeft] = item.id;
        delete activeLeftPick[config.id];
        saveState();
        updateMatchUI(config);
        updateProgress();
      });
      rightCol.appendChild(btn);
    });

    board.appendChild(leftCol);
    board.appendChild(svgEl);
    board.appendChild(rightCol);
    wrap.appendChild(board);

    const clearBtn = el('button', 'btn-secondary', 'Xoá đường nối phần này');
    clearBtn.type = 'button';
    clearBtn.style.marginTop = '8px';
    clearBtn.style.fontSize = '0.82rem';
    clearBtn.style.padding = '5px 10px';
    clearBtn.addEventListener('click', () => {
      state.answers.matches[config.id] = {};
      delete activeLeftPick[config.id];
      saveState();
      updateMatchUI(config);
      updateProgress();
    });
    wrap.appendChild(clearBtn);

    containerEl.appendChild(wrap);
    requestAnimationFrame(() => updateMatchUI(config));
  }

  function updateMatchUI(config) {
    const board = document.getElementById(`board_${config.id}`);
    const svg = document.getElementById(`svg_${config.id}`);
    if (!board || !svg) return;

    const map = state.answers.matches[config.id] || {};
    const showCheck = state.submitted;

    board.querySelectorAll('.match-node').forEach((btn) => {
      btn.classList.remove('active-pick', 'paired', 'match-ok', 'match-err');
      const side = btn.dataset.side;
      const id = btn.dataset.id;
      if (side === 'left') {
        if (activeLeftPick[config.id] === id) btn.classList.add('active-pick');
        if (map[id]) btn.classList.add('paired');
        if (showCheck) {
          const item = config.left.find((x) => x.id === id);
          if (map[id] === item.answer) btn.classList.add('match-ok');
          else btn.classList.add('match-err');
        }
      } else {
        const pairedLeft = Object.keys(map).find((k) => map[k] === id);
        if (pairedLeft) btn.classList.add('paired');
        if (showCheck && pairedLeft) {
          const item = config.left.find((x) => x.id === pairedLeft);
          btn.classList.add(item.answer === id ? 'match-ok' : 'match-err');
        }
      }
    });

    const svgRect = svg.getBoundingClientRect();
    svg.innerHTML = '';
    if (svgRect.width === 0 || svgRect.height === 0) return;

    config.left.forEach((item, idx) => {
      const targetId = map[item.id];
      if (!targetId) return;
      const lBtn = board.querySelector(`.match-node[data-side="left"][data-id="${item.id}"]`);
      const rBtn = board.querySelector(`.match-node[data-side="right"][data-id="${targetId}"]`);
      if (!lBtn || !rBtn) return;

      const lr = lBtn.getBoundingClientRect();
      const rr = rBtn.getBoundingClientRect();
      const y1 = lr.top + lr.height / 2 - svgRect.top;
      const y2 = rr.top + rr.height / 2 - svgRect.top;

      let stroke = matchColors[idx % matchColors.length];
      if (showCheck) {
        stroke = targetId === item.answer ? '#16a34a' : '#dc2626';
      }

      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', '0');
      line.setAttribute('y1', String(y1));
      line.setAttribute('x2', String(svgRect.width));
      line.setAttribute('y2', String(y2));
      line.setAttribute('stroke', stroke);
      line.setAttribute('stroke-width', '4');
      line.setAttribute('stroke-linecap', 'round');
      svg.appendChild(line);
    });
  }

  function redrawAllMatchLines() {
    [
      EXAM_SETS[state.currentSet].part2.ex5.matchA,
      EXAM_SETS[state.currentSet].part2.ex5.matchB,
      EXAM_SETS[state.currentSet].part2.ex10.matchRabbits,
      EXAM_SETS[state.currentSet].part2.ex10.matchClouds,
      EXAM_SETS[state.currentSet].part3.geo3.matchShapes,
    ].forEach((cfg) => updateMatchUI(cfg));
  }

  // --- Helper: Exercise Card Wrapper with inline Check button ---
  function createExerciseCard(exId, title) {
    const card = el('article', 'exercise-card');
    card.id = `card_${exId}`;
    card.appendChild(el('h3', 'ex-title', title));
    const body = el('div', 'ex-body');
    card.appendChild(body);

    const actionRow = el('div', 'check-inline-row');
    const checkBtn = el('button', 'btn-check-item', 'Kiểm tra bài này');
    checkBtn.type = 'button';
    checkBtn.addEventListener('click', () => {
      state.checkedExercises[exId] = true;
      const res = evaluateExercise(exId);
      playTone(res.ok ? 'ok' : 'err');
      redrawAllMatchLines();
      updateProgress();
    });
    // Cho phép sửa lại: khi người dùng đổi input trong bài này, bỏ trạng thái đã kiểm tra
    card.addEventListener('input', () => {
      if (state.checkedExercises[exId] && !state.submitted) {
        delete state.checkedExercises[exId];
        clearExerciseVisualState(exId, card);
      }
    });
    const fbSpan = el('div', 'ex-feedback-slot');
    actionRow.appendChild(checkBtn);
    actionRow.appendChild(fbSpan);
    card.appendChild(actionRow);

    return { card, body };
  }

  // Xóa các trạng thái đúng/sai của bài để người dùng chọn lại
  function clearExerciseVisualState(exId, card) {
    card.classList.remove('state-correct', 'state-wrong');
    card.querySelectorAll('.input-ok, .input-err').forEach((n) => n.classList.remove('input-ok', 'input-err'));
    card.querySelectorAll('.match-ok, .match-err').forEach((n) => n.classList.remove('match-ok', 'match-err'));
    card.querySelectorAll('.correct, .wrong').forEach((n) => n.classList.remove('correct', 'wrong'));
    const fb = card.querySelector('.ex-feedback-slot');
    if (fb) fb.innerHTML = '';
    card.querySelectorAll('.pic-hint').forEach((h) => (h.innerHTML = ''));
    card.querySelectorAll('.ans-hint').forEach((n) => n.remove());
    const cfgs = EXAM_SETS[state.currentSet];
    redrawAllMatchLines();
  }

  // --- Render Part 2 (Số học) ---
  function renderPart2() {
    const container = document.getElementById('part2Container');
    container.innerHTML = '';
    const d = EXAM_SETS[state.currentSet].part2;

    // Bài 1: Veggies
    {
      const { card, body } = createExerciseCard(d.ex1.id, d.ex1.title);
      const grid = el('div', 'sub-grid-3');
      d.ex1.items.forEach((item) => {
        const box = el('div', 'item-box');
        box.innerHTML = SVG_ART.veggiesGroup(item.svgArg);
        const row = el('div', '', `<span>${item.label}: </span>`);
        row.appendChild(createInput(`${d.ex1.id}_${item.id}`, item.answer));
        box.appendChild(row);
        grid.appendChild(box);
      });
      body.appendChild(grid);
      container.appendChild(card);
    }

    // Bài 2: Dots + Trains
    {
      const { card, body } = createExerciseCard(d.ex2.id, d.ex2.title);
      body.appendChild(el('p', 'match-helper', '2a. Đếm số chấm tròn và điền số tương ứng:'));
      const strip = el('div', 'dots-strip');
      d.ex2.dots.forEach((dot) => {
        const cell = el('div', 'dot-cell');
        cell.innerHTML = SVG_ART.dotCard(dot.count);
        if (dot.fixed) {
          cell.appendChild(el('span', 'fixed-num', String(dot.answer)));
        } else {
          cell.appendChild(createInput(`${d.ex2.id}_dot_${dot.count}`, dot.answer));
        }
        strip.appendChild(cell);
      });
      body.appendChild(strip);

      body.appendChild(el('p', 'match-helper', '2b. Điền số còn thiếu theo thứ tự trên các đoàn tàu:'));
      const trainGrid = el('div', 'sub-grid-2');
      d.ex2.trains.forEach((tr) => {
        const box = el('div', 'item-box');
        box.innerHTML = SVG_ART.trainThreeCars(tr.a, tr.b, tr.c);
        const row = el('div', '', `<span>Toa giữa (?): </span>`);
        row.appendChild(createInput(`${d.ex2.id}_${tr.id}`, tr.answer));
        box.appendChild(row);
        trainGrid.appendChild(box);
      });
      body.appendChild(trainGrid);
      container.appendChild(card);
    }

    // Bài 3: Number Sequences
    {
      const { card, body } = createExerciseCard(d.ex3.id, d.ex3.title);
      d.ex3.rows.forEach((rowArr, rIdx) => {
        const row = el('div', 'seq-row');
        rowArr.forEach((cell, cIdx) => {
          if (cell.fixed) {
            row.appendChild(el('span', 'fixed-num', String(cell.val)));
          } else {
            row.appendChild(createInput(`${d.ex3.id}_r${rIdx}_c${cIdx}`, cell.answer));
          }
        });
        body.appendChild(row);
      });
      container.appendChild(card);
    }

    // Bài 4: Dice Bonds
    {
      const { card, body } = createExerciseCard(d.ex4.id, d.ex4.title);
      const grid = el('div', 'sub-grid-2');
      d.ex4.bonds.forEach((b) => {
        const bondCard = el('div', 'bond-card');
        const left = el('div', 'bond-left');

        const p1 = el('div', 'bond-pair');
        p1.innerHTML = SVG_ART.yellowDie(b.d1);
        if (b.example) p1.appendChild(el('span', 'fixed-num', String(b.a1)));
        else p1.appendChild(createInput(`${d.ex4.id}_${b.id}_1`, b.a1));

        const p2 = el('div', 'bond-pair');
        p2.innerHTML = SVG_ART.yellowDie(b.d2);
        if (b.example) p2.appendChild(el('span', 'fixed-num', String(b.a2)));
        else p2.appendChild(createInput(`${d.ex4.id}_${b.id}_2`, b.a2));

        left.appendChild(p1);
        left.appendChild(p2);

        const arrow = el('span', '', '➜');
        arrow.style.fontWeight = '900';
        arrow.style.fontSize = '1.3rem';

        bondCard.appendChild(left);
        bondCard.appendChild(arrow);
        if (b.example) {
          bondCard.appendChild(el('span', 'fixed-num', `${b.sum} (Mẫu)`));
        } else {
          bondCard.appendChild(createInput(`${d.ex4.id}_${b.id}_sum`, b.sum));
        }
        grid.appendChild(bondCard);
      });
      body.appendChild(grid);
      container.appendChild(card);
    }

    // Bài 5: Matching
    {
      const { card, body } = createExerciseCard(d.ex5.id, d.ex5.title);
      d.ex5.matchA.parentExId = d.ex5.id;
      d.ex5.matchB.parentExId = d.ex5.id;
      renderMatchWidget(d.ex5.matchA, body);
      body.appendChild(el('hr', '', ''));
      renderMatchWidget(d.ex5.matchB, body);
      container.appendChild(card);
    }

    // Bài 6: Mental math
    {
      const { card, body } = createExerciseCard(d.ex6.id, d.ex6.title);
      const grid = el('div', 'sub-grid-3');
      d.ex6.items.forEach((it, idx) => {
        const row = el('div', 'eq-row', `<span>${it.expr}</span>`);
        row.appendChild(createInput(`${d.ex6.id}_${idx}`, it.answer));
        grid.appendChild(row);
      });
      body.appendChild(grid);
      container.appendChild(card);
    }

    // Bài 7: 2-step operations
    {
      const { card, body } = createExerciseCard(d.ex7.id, d.ex7.title);
      const grid = el('div', 'sub-grid-2');
      d.ex7.items.forEach((it, idx) => {
        const row = el('div', `eq-row${it.example ? ' example' : ''}`, `<span>${it.expr}</span>`);
        if (it.example) {
          row.appendChild(el('span', 'fixed-num', `${it.answer} (Mẫu)`));
        } else {
          row.appendChild(createInput(`${d.ex7.id}_${idx}`, it.answer));
        }
        grid.appendChild(row);
      });
      body.appendChild(grid);
      container.appendChild(card);
    }

    // Bài 8: Comparisons > < =
    {
      const { card, body } = createExerciseCard(d.ex8.id, d.ex8.title);
      const grid = el('div', 'sub-grid-3');
      d.ex8.items.forEach((it, idx) => {
        const row = el('div', 'eq-row');
        row.appendChild(el('span', '', it.left));
        row.appendChild(createSelect(`${d.ex8.id}_${idx}`, it.answer, ['>', '<', '=']));
        row.appendChild(el('span', '', it.right));
        grid.appendChild(row);
      });
      body.appendChild(grid);
      container.appendChild(card);
    }

    // Bài 9: Missing operand
    {
      const { card, body } = createExerciseCard(d.ex9.id, d.ex9.title);
      const grid = el('div', 'sub-grid-3');
      d.ex9.items.forEach((it, idx) => {
        const row = el('div', 'eq-row');
        if (it.before) row.appendChild(el('span', '', it.before));
        row.appendChild(createInput(`${d.ex9.id}_${idx}`, it.answer));
        if (it.after) row.appendChild(el('span', '', it.after));
        grid.appendChild(row);
      });
      body.appendChild(grid);
      container.appendChild(card);
    }

    // Bài 10: Matching rabbits & clouds
    {
      const { card, body } = createExerciseCard(d.ex10.id, d.ex10.title);
      d.ex10.matchRabbits.parentExId = d.ex10.id;
      d.ex10.matchClouds.parentExId = d.ex10.id;
      renderMatchWidget(d.ex10.matchRabbits, body);
      body.appendChild(el('hr', '', ''));
      renderMatchWidget(d.ex10.matchClouds, body);
      container.appendChild(card);
    }

    // Bài 11: Arrow chains
    {
      const { card, body } = createExerciseCard(d.ex11.id, d.ex11.title);
      d.ex11.chains.forEach((ch, idx) => {
        const row = el('div', 'chain-row');
        if (ch.example) row.style.background = '#fefce8';
        row.appendChild(el('span', 'fixed-num', String(ch.start)));
        row.appendChild(el('span', 'chain-arrow', `<span>${ch.op1}</span><span>━━▶</span>`));
        if (ch.example) {
          row.appendChild(el('span', 'fixed-num', String(ch.midExample)));
        } else {
          row.appendChild(createInput(`${d.ex11.id}_c${idx}_mid`, ch.midAns));
        }
        row.appendChild(el('span', 'chain-arrow', `<span>${ch.op2}</span><span>━━▶</span>`));
        if (ch.example) {
          row.appendChild(el('span', 'fixed-num', `${ch.endExample} (Mẫu)`));
        } else {
          row.appendChild(createInput(`${d.ex11.id}_c${idx}_end`, ch.endAns));
        }
        body.appendChild(row);
      });
      container.appendChild(card);
    }

    // Bài 12: Build 4 equations from numbers
    {
      const { card, body } = createExerciseCard(d.ex12.id, d.ex12.title);
      body.appendChild(el('p', 'match-helper', d.ex12.note));
      const grid = el('div', 'sub-grid-2');
      const ops = ['+', '+', '–', '–'];
      ops.forEach((op, rIdx) => {
        const row = el('div', 'eq-row');
        row.dataset.ex12Row = String(rIdx);
        ['a', 'b', 'c'].forEach((field, fIdx) => {
          const inp = document.createElement('input');
          inp.type = 'text';
          inp.inputMode = 'numeric';
          inp.className = 'math-input';
          inp.dataset.ex12 = `${rIdx}_${field}`;
          inp.value = state.answers.ex12[rIdx]?.[field] ?? '';
          inp.addEventListener('input', () => {
            state.answers.ex12[rIdx][field] = inp.value;
            saveState();
            updateProgress();
          });
          row.appendChild(inp);
          if (fIdx === 0) row.appendChild(el('span', '', op));
          if (fIdx === 1) row.appendChild(el('span', '', '='));
        });
        grid.appendChild(row);
      });
      body.appendChild(grid);
      container.appendChild(card);
    }

    // Bài 13: Making N
    {
      const { card, body } = createExerciseCard(d.ex13.id, d.ex13.title);
      const grid = el('div', 'sub-grid-4');
      d.ex13.items.forEach((it, idx) => {
        const row = el('div', 'eq-row');
        row.appendChild(el('span', '', it.before));
        row.appendChild(createInput(`${d.ex13.id}_${idx}`, it.answer));
        row.appendChild(el('span', '', it.after));
        grid.appendChild(row);
      });
      body.appendChild(grid);
      container.appendChild(card);
    }

    // Bài 14: + or -
    {
      const { card, body } = createExerciseCard(d.ex14.id, d.ex14.title);
      const grid = el('div', 'sub-grid-4');
      d.ex14.items.forEach((it, idx) => {
        const row = el('div', 'eq-row');
        row.appendChild(el('span', '', String(it.a)));
        row.appendChild(createSelect(`${d.ex14.id}_${idx}`, it.answer, ['+', '–']));
        row.appendChild(el('span', '', `${it.b} = ${it.res}`));
        grid.appendChild(row);
      });
      body.appendChild(grid);
      container.appendChild(card);
    }
  }

  // --- Render Part 3 (Hình học & Giải toán) ---
  function renderPart3() {
    const container = document.getElementById('part3Container');
    container.innerHTML = '';
    const d = EXAM_SETS[state.currentSet].part3;

    // Geo 1: Shape multi-select
    {
      const { card, body } = createExerciseCard(d.geo1.id, d.geo1.title);
      d.geo1.subQuestions.forEach((sub) => {
        const subBox = el('div', 'item-box');
        subBox.style.alignItems = 'stretch';
        subBox.style.marginBottom = '12px';
        subBox.appendChild(el('strong', '', sub.prompt));
        const opts = el('div', 'options-list cols-4');
        sub.options.forEach((o) => {
          const btn = el('button', 'option-btn');
          btn.type = 'button';
          btn.dataset.geoSub = sub.id;
          btn.dataset.opt = o.key;
          btn.style.justifyContent = 'center';
          btn.style.flexDirection = 'column';
          btn.innerHTML = `${SVG_ART.shapeOptionSvg(o.shape, o.key)}<span class="opt-letter">${o.key}</span>`;
          btn.addEventListener('click', () => {
            const cur = state.answers.geo1[sub.id] || [];
            if (sub.multi) {
              const i = cur.indexOf(o.key);
              if (i >= 0) cur.splice(i, 1);
              else cur.push(o.key);
              state.answers.geo1[sub.id] = cur;
            } else {
              state.answers.geo1[sub.id] = [o.key];
            }
            saveState();
            refreshGeo1Buttons();
            updateProgress();
          });
          opts.appendChild(btn);
        });
        subBox.appendChild(opts);
        body.appendChild(subBox);
      });
      container.appendChild(card);
      refreshGeo1Buttons();
    }

    // Geo 2: Cube
    {
      const { card, body } = createExerciseCard(d.geo2.id, d.geo2.title);
      body.appendChild(el('div', 'q-illustration', SVG_ART[d.geo2.svgKey]()));
      const opts = el('div', 'options-list cols-3');
      d.geo2.options.forEach((letter) => {
        const btn = el('button', 'option-btn');
        btn.type = 'button';
        btn.dataset.geo2 = letter;
        btn.innerHTML = `<span class="opt-letter">${letter}</span><span>Hình ${letter}</span>`;
        btn.addEventListener('click', () => {
          state.answers.mcq[d.geo2.id] = letter;
          saveState();
          refreshGeo2Buttons();
          updateProgress();
        });
        opts.appendChild(btn);
      });
      body.appendChild(opts);
      container.appendChild(card);
      refreshGeo2Buttons();
    }

    // Geo 3: Match objects to shape names
    {
      const { card, body } = createExerciseCard(d.geo3.id, d.geo3.title);
      d.geo3.matchShapes.parentExId = d.geo3.id;
      renderMatchWidget(d.geo3.matchShapes, body);
      container.appendChild(card);
    }

    // Geo 4, 5, 6, 7, 8: Count shapes
    [d.geo4, d.geo5, d.geo6, d.geo7, d.geo8].forEach((geo) => {
      const { card, body } = createExerciseCard(geo.id, geo.title);
      const wrap = el('div', 'sub-grid-2');
      wrap.appendChild(el('div', 'q-illustration', SVG_ART[geo.svgKey]()));
      const fieldsCol = el('div', 'item-box');
      fieldsCol.style.justifyContent = 'center';
      geo.fields.forEach((f) => {
        const row = el('div', 'eq-row', `<span>${f.label}</span>`);
        row.style.width = '100%';
        row.style.justifyContent = 'space-between';
        row.appendChild(createInput(`${geo.id}_${f.id}`, f.answer));
        fieldsCol.appendChild(row);
      });
      wrap.appendChild(fieldsCol);
      body.appendChild(wrap);
      container.appendChild(card);
    });

    // Picture Word Problems (6 pictures)
    {
      const { card, body } = createExerciseCard(d.wordPictures.id, d.wordPictures.title);
      const grid = el('div', 'pic-problem-grid');
      d.wordPictures.items.forEach((pic) => {
        const pCard = el('div', 'pic-card');
        pCard.dataset.picId = pic.id;
        pCard.appendChild(el('div', 'q-illustration', SVG_ART.pictureProblemSvg(pic.id, pic.n1, pic.n2)));
        pCard.appendChild(el('div', '', `<small style="color:#475569;font-weight:700;">${pic.caption}</small>`));

        if (!state.answers.picProblems[pic.id]) {
          state.answers.picProblems[pic.id] = { a: '', op: '', b: '', c: '' };
        }
        const cur = state.answers.picProblems[pic.id];
        const eq = el('div', 'pic-eq-inputs');

        const mkNum = (field) => {
          const inp = document.createElement('input');
          inp.type = 'text';
          inp.inputMode = 'numeric';
          inp.className = 'math-input';
          inp.dataset.pic = `${pic.id}_${field}`;
          inp.value = cur[field] ?? '';
          inp.addEventListener('input', () => {
            state.answers.picProblems[pic.id][field] = inp.value;
            saveState();
            updateProgress();
          });
          return inp;
        };

        const opSel = document.createElement('select');
        opSel.className = 'math-select';
        opSel.dataset.pic = `${pic.id}_op`;
        ['', '+', '–'].forEach((v) => {
          const opt = document.createElement('option');
          opt.value = v;
          opt.textContent = v === '' ? '?' : v;
          opSel.appendChild(opt);
        });
        opSel.value = cur.op ?? '';
        opSel.addEventListener('change', () => {
          state.answers.picProblems[pic.id].op = opSel.value;
          saveState();
          updateProgress();
        });

        eq.appendChild(mkNum('a'));
        eq.appendChild(opSel);
        eq.appendChild(mkNum('b'));
        eq.appendChild(el('span', '', '='));
        eq.appendChild(mkNum('c'));
        pCard.appendChild(eq);
        pCard.appendChild(el('div', 'pic-hint'));
        grid.appendChild(pCard);
      });
      body.appendChild(grid);
      container.appendChild(card);
    }

    // True / False (Đ / S)
    {
      const { card, body } = createExerciseCard(d.trueFalse.id, d.trueFalse.title);
      const grid = el('div', 'sub-grid-2');
      d.trueFalse.items.forEach((it) => {
        const row = el('div', 'eq-row', `<span>${it.key}. ${it.expr}</span>`);
        row.appendChild(createSelect(`${d.trueFalse.id}_${it.key}`, it.answer, ['Đ', 'S']));
        grid.appendChild(row);
      });
      body.appendChild(grid);
      container.appendChild(card);
    }

    // Final Sequence (10)
    {
      const { card, body } = createExerciseCard(d.seqEnd.id, d.seqEnd.title);
      d.seqEnd.rows.forEach((rowArr, rIdx) => {
        const row = el('div', 'seq-row');
        rowArr.forEach((cell, cIdx) => {
          if (cell.fixed) {
            row.appendChild(el('span', 'fixed-num', String(cell.val)));
          } else {
            row.appendChild(createInput(`${d.seqEnd.id}_r${rIdx}_c${cIdx}`, cell.answer));
          }
        });
        body.appendChild(row);
      });
      container.appendChild(card);
    }
  }

  function refreshGeo1Buttons() {
    const subs = EXAM_SETS[state.currentSet].part3.geo1.subQuestions;
    const showCheck = state.submitted;
    subs.forEach((sub) => {
      const chosen = state.answers.geo1[sub.id] || [];
      document.querySelectorAll(`[data-geo-sub="${sub.id}"]`).forEach((btn) => {
        const k = btn.dataset.opt;
        btn.classList.remove('selected', 'correct', 'wrong');
        if (chosen.includes(k)) btn.classList.add('selected');
        if (showCheck) {
          if (sub.answers.includes(k)) btn.classList.add('correct');
          else if (chosen.includes(k)) btn.classList.add('wrong');
        }
      });
    });
  }

  function refreshGeo2Buttons() {
    const q = EXAM_SETS[state.currentSet].part3.geo2;
    const chosen = state.answers.mcq[q.id];
    const showCheck = state.submitted;
    document.querySelectorAll('[data-geo2]').forEach((btn) => {
      const k = btn.dataset.geo2;
      btn.classList.remove('selected', 'correct', 'wrong');
      if (chosen === k) btn.classList.add('selected');
      if (showCheck) {
        if (k === q.answer) btn.classList.add('correct');
        else if (chosen === k) btn.classList.add('wrong');
      }
    });
  }

  // --- Evaluation ---
  function evaluateInputsInCard(card) {
    let total = 0;
    let correct = 0;
    let answered = 0;

    card.querySelectorAll('.ans-hint').forEach((n) => n.remove());

    card.querySelectorAll('input.math-input[data-key], select.math-select[data-key]').forEach((elItem) => {
      const expected = elItem.dataset.expected;
      const val = elItem.value;
      const isSelect = elItem.tagName === 'SELECT';
      total += 1;
      if (val.trim() !== '') answered += 1;

      const isOk = isSelect ? normVal(val) === normVal(expected) : numEq(val, expected);
      elItem.classList.remove('input-ok', 'input-err');
      // Chỉ tô màu sau khi nộp bài; trước đó chỉ đếm đúng/sai bằng lời
      if (state.submitted) {
        elItem.classList.add(isOk ? 'input-ok' : 'input-err');
      }
      if (isOk) correct += 1;
    });

    return { total, correct, answered };
  }

  function evaluateMatch(config, parentExId) {
    const map = state.answers.matches[config.id] || {};
    let total = config.left.length;
    let correct = 0;
    let answered = 0;
    config.left.forEach((item) => {
      if (map[item.id]) answered += 1;
      if (map[item.id] === item.answer) correct += 1;
    });
    config.parentExId = parentExId;
    updateMatchUI(config);
    return { total, correct, answered };
  }

  function evaluateExercise(exId) {
    const card = document.getElementById(`card_${exId}`);
    if (!card) return { total: 0, correct: 0, answered: 0, ok: false };
    const show = state.submitted || Boolean(state.checkedExercises[exId]);

    let stats = { total: 0, correct: 0, answered: 0 };

    const currentSet = state.currentSet;

    if (exId === 'p2_ex5') {
      const a = evaluateMatch(EXAM_SETS[currentSet].part2.ex5.matchA, exId);
      const b = evaluateMatch(EXAM_SETS[currentSet].part2.ex5.matchB, exId);
      stats = { total: a.total + b.total, correct: a.correct + b.correct, answered: a.answered + b.answered };
    } else if (exId === 'p2_ex10') {
      const a = evaluateMatch(EXAM_SETS[currentSet].part2.ex10.matchRabbits, exId);
      const b = evaluateMatch(EXAM_SETS[currentSet].part2.ex10.matchClouds, exId);
      stats = { total: a.total + b.total, correct: a.correct + b.correct, answered: a.answered + b.answered };
    } else if (exId === 'p2_ex12') {
      const rows = state.answers.ex12;
      const addSeen = new Set();
      const subSeen = new Set();
      const validAdd = ['4+2=6', '2+4=6'];
      const validSub = ['6-4=2', '6-2=4'];
      stats.total = 4;

      rows.forEach((r, idx) => {
        const rowEl = card.querySelector(`[data-ex12-row="${idx}"]`);
        const isAdd = idx < 2;
        const op = isAdd ? '+' : '-';
        const filled = r.a.trim() !== '' && r.b.trim() !== '' && r.c.trim() !== '';
        if (filled) stats.answered += 1;
        const expr = `${Number(r.a)}${op}${Number(r.b)}=${Number(r.c)}`;
        let ok = false;
        if (filled) {
          if (isAdd && validAdd.includes(expr) && !addSeen.has(expr)) {
            addSeen.add(expr);
            ok = true;
          } else if (!isAdd && validSub.includes(expr) && !subSeen.has(expr)) {
            subSeen.add(expr);
            ok = true;
          }
        }
        if (ok) stats.correct += 1;
        if (state.submitted && rowEl) {
          rowEl.querySelectorAll('input').forEach((inp) => {
            inp.classList.remove('input-ok', 'input-err');
            inp.classList.add(ok ? 'input-ok' : 'input-err');
          });
        }
      });
    } else if (exId === 'p3_geo1') {
      refreshGeo1Buttons();
      const subs = EXAM_SETS[currentSet].part3.geo1.subQuestions;
      stats.total = subs.length;
      subs.forEach((s) => {
        const chosen = (state.answers.geo1[s.id] || []).slice().sort();
        if (chosen.length > 0) stats.answered += 1;
        const exp = s.answers.slice().sort();
        if (chosen.length === exp.length && chosen.every((v, i) => v === exp[i])) stats.correct += 1;
      });
    } else if (exId === 'p3_geo2') {
      refreshGeo2Buttons();
      stats.total = 1;
      const chosen = state.answers.mcq[exId];
      if (chosen) stats.answered = 1;
      if (chosen === EXAM_SETS[currentSet].part3.geo2.answer) stats.correct = 1;
    } else if (exId === 'p3_geo3') {
      stats = evaluateMatch(EXAM_SETS[currentSet].part3.geo3.matchShapes, exId);
    } else if (exId === 'p3_word') {
      const items = EXAM_SETS[currentSet].part3.wordPictures.items;
      stats.total = items.length;
      items.forEach((pic) => {
        const cur = state.answers.picProblems[pic.id] || {};
        const pCard = card.querySelector(`[data-pic-id="${pic.id}"]`);
        const hintEl = pCard.querySelector('.pic-hint');
        hintEl.innerHTML = '';
        const filled = cur.a !== '' && cur.op !== '' && cur.b !== '' && cur.c !== '';
        if (filled) stats.answered += 1;
        const expr = `${Number(cur.a)}${cur.op === '–' ? '-' : cur.op}${Number(cur.b)}=${Number(cur.c)}`;
        const ok = filled && pic.accepted.includes(expr);
        if (ok) stats.correct += 1;
        if (state.submitted) {
          pCard.querySelectorAll('input, select').forEach((elItem) => {
            elItem.classList.remove('input-ok', 'input-err');
            elItem.classList.add(ok ? 'input-ok' : 'input-err');
          });
          if (!ok) {
            hintEl.innerHTML = `<span class="ans-hint">Hãy xem lại câu này.</span>`;
          }
        }
      });
    } else {
      stats = evaluateInputsInCard(card);
    }

    const ok = stats.total > 0 && stats.correct === stats.total;
    const fbSlot = card.querySelector('.ex-feedback-slot');
    card.classList.remove('state-correct', 'state-wrong');
    if (show) {
      card.classList.add(ok ? 'state-correct' : 'state-wrong');
      fbSlot.innerHTML = `<span class="feedback-msg ${ok ? 'ok' : 'err'}" style="margin-top:0;">${
        ok
          ? '✓ Đúng hết rồi! Giỏi quá!'
          : `Chưa đúng hết (${stats.correct}/${stats.total} ý). Hãy sửa lại và bấm kiểm tra lần nữa nhé!`
      }</span>`;
    } else {
      fbSlot.innerHTML = '';
    }

    return { ...stats, ok };
  }

  // --- Progress & Summary ---
  function computeAllStats() {
    const currentSet = state.currentSet;
    const part1 = EXAM_SETS[currentSet].part1;
    const part2 = EXAM_SETS[currentSet].part2;
    const part3 = EXAM_SETS[currentSet].part3;

    let p1Done = 0;
    let p1Correct = 0;
    part1.forEach((q) => {
      if (state.answers.mcq[q.id]) p1Done += 1;
      if (state.answers.mcq[q.id] === q.answer) p1Correct += 1;
    });

    const p2Ids = [
      'p2_ex1', 'p2_ex2', 'p2_ex3', 'p2_ex4', 'p2_ex5', 'p2_ex6', 'p2_ex7',
      'p2_ex8', 'p2_ex9', 'p2_ex10', 'p2_ex11', 'p2_ex12', 'p2_ex13', 'p2_ex14',
    ];
    const p3Ids = [
      'p3_geo1', 'p3_geo2', 'p3_geo3', 'p3_geo4', 'p3_geo5',
      'p3_geo6', 'p3_geo7', 'p3_geo8', 'p3_word', 'p3_tf', 'p3_seq10',
    ];

    let p2ExDone = 0;
    let p2SubTotal = 0;
    let p2SubCorrect = 0;
    let p2SubAnswered = 0;
    p2Ids.forEach((id) => {
      const r = evaluateExercise(id);
      p2SubTotal += r.total;
      p2SubCorrect += r.correct;
      p2SubAnswered += r.answered;
      if (r.answered === r.total && r.total > 0) p2ExDone += 1;
    });

    let p3ExDone = 0;
    let p3SubTotal = 0;
    let p3SubCorrect = 0;
    let p3SubAnswered = 0;
    p3Ids.forEach((id) => {
      const r = evaluateExercise(id);
      p3SubTotal += r.total;
      p3SubCorrect += r.correct;
      p3SubAnswered += r.answered;
      if (r.answered === r.total && r.total > 0) p3ExDone += 1;
    });

    const totalSub = part1.length + p2SubTotal + p3SubTotal;
    const answeredSub = p1Done + p2SubAnswered + p3SubAnswered;
    const correctSub = p1Correct + p2SubCorrect + p3SubCorrect;

    return {
      p1Done,
      p1Total: part1.length,
      p2ExDone,
      p2ExTotal: p2Ids.length,
      p3ExDone,
      p3ExTotal: p3Ids.length,
      totalSub,
      answeredSub,
      correctSub,
    };
  }

  function updateProgress() {
    const s = computeAllStats();
    document.getElementById('countPart1').textContent = `${s.p1Done}/${s.p1Total}`;
    document.getElementById('countPart2').textContent = `${s.p2ExDone}/${s.p2ExTotal}`;
    document.getElementById('countPart3').textContent = `${s.p3ExDone}/${s.p3ExTotal}`;

    const pct = s.totalSub ? Math.round((s.answeredSub / s.totalSub) * 100) : 0;
    document.getElementById('progressText').textContent = `${s.answeredSub} / ${s.totalSub} ý`;
    document.getElementById('progressPercent').textContent = `${pct}%`;
    document.getElementById('progressFill').style.width = `${pct}%`;
  }

  function switchSet(setId) {
    if (!EXAM_SETS[setId]) return;
    state.currentSet = setId;
    resetAnswersForCurrentSet();
    saveState();

    // Update UI buttons
    document.querySelectorAll('.set-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.set === setId);
    });
    const label = document.getElementById('currentSetLabel');
    if (label) {
      label.innerHTML = `Đề đang làm: <strong>${SET_LABELS[setId]}</strong>`;
    }

    renderPart1();
    renderPart2();
    renderPart3();
    updateProgress();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function submitExam() {
    state.submitted = true;
    saveState();
    EXAM_SETS[state.currentSet].part1.forEach((q) => refreshMcqCard(q));
    const s = computeAllStats();
    const score10 = s.totalSub ? ((s.correctSub / s.totalSub) * 10).toFixed(1) : '0.0';
    const numScore = Number(score10);

    let headline = 'Cố gắng thêm nhé!';
    let stars = '⭐⭐';
    if (numScore >= 9) {
      headline = 'Xuất sắc! Con làm bài rất giỏi!';
      stars = '⭐⭐⭐⭐⭐';
    } else if (numScore >= 7.5) {
      headline = 'Giỏi lắm! Con đã nắm vững kiến thức!';
      stars = '⭐⭐⭐⭐';
    } else if (numScore >= 5) {
      headline = 'Khá tốt! Hãy xem lại các câu chưa đúng nhé!';
      stars = '⭐⭐⭐';
    }

    const name = state.studentName.trim() || 'Học sinh';
    const cls = state.studentClass.trim() || '1';
    document.getElementById('scoreTen').textContent = score10;
    document.getElementById('resultHeadline').textContent = headline;
    document.getElementById('resultStudentInfo').textContent = `Học sinh: ${name} • Lớp: ${cls} • Đề: ${SET_LABELS[state.currentSet]} • Thời gian: ${formatTime(state.elapsedSeconds)}`;
    document.getElementById('resultSummary').textContent = `Trả lời đúng ${s.correctSub} / ${s.totalSub} ý (${Math.round((s.correctSub / s.totalSub) * 100)}%).`;
    document.getElementById('resultStars').textContent = stars;

    const banner = document.getElementById('resultBanner');
    banner.classList.remove('hidden');
    banner.scrollIntoView({ behavior: 'smooth', block: 'center' });
    playTone('submit');
  }

  function resetExam() {
    resetAnswersForCurrentSet();
    saveState();
    document.getElementById('resultBanner').classList.add('hidden');
    renderPart1();
    renderPart2();
    renderPart3();
    updateProgress();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function switchTab(targetId) {
    state.activeTab = targetId;
    document.querySelectorAll('.tab-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.target === targetId);
    });
    document.querySelectorAll('.exam-section').forEach((sec) => {
      sec.classList.toggle('active', sec.id === targetId);
    });
    saveState();
    requestAnimationFrame(() => redrawAllMatchLines());
  }

  // --- Init ---
  function init() {
    loadState();

    const nameInp = document.getElementById('studentName');
    const classInp = document.getElementById('studentClass');
    nameInp.value = state.studentName;
    classInp.value = state.studentClass;

    nameInp.addEventListener('input', () => {
      state.studentName = nameInp.value;
      saveState();
    });
    classInp.addEventListener('input', () => {
      state.studentClass = classInp.value;
      saveState();
    });

    const pBtn = document.getElementById('modePracticeBtn');
    const eBtn = document.getElementById('modeExamBtn');
    const syncMode = () => {
      pBtn.classList.toggle('active', state.mode === 'practice');
      eBtn.classList.toggle('active', state.mode === 'exam');
      EXAM_SETS[state.currentSet].part1.forEach((q) => refreshMcqCard(q));
    };
    pBtn.addEventListener('click', () => {
      state.mode = 'practice';
      saveState();
      syncMode();
    });
    eBtn.addEventListener('click', () => {
      state.mode = 'exam';
      saveState();
      syncMode();
    });

    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.target));
    });

    document.querySelectorAll('.next-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        switchTab(btn.dataset.next);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    // Set selector buttons
    document.querySelectorAll('.set-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        switchSet(btn.dataset.set);
      });
    });

    const soundBtn = document.getElementById('soundToggleBtn');
    soundBtn.textContent = state.soundEnabled ? '🔊' : '🔇';
    soundBtn.addEventListener('click', () => {
      state.soundEnabled = !state.soundEnabled;
      soundBtn.textContent = state.soundEnabled ? '🔊' : '🔇';
      saveState();
    });

    document.getElementById('submitBtn').addEventListener('click', submitExam);
    document.getElementById('bottomSubmitBtn').addEventListener('click', submitExam);
    document.getElementById('resetBtn').addEventListener('click', resetExam);
    document.getElementById('retryAfterResultBtn').addEventListener('click', resetExam);

    document.getElementById('reviewWrongBtn').addEventListener('click', () => {
      const wrongEl = document.querySelector('.state-wrong');
      if (!wrongEl) return;
      const parentSec = wrongEl.closest('.exam-section');
      if (parentSec) switchTab(parentSec.id);
      setTimeout(() => {
        wrongEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
    });

    renderPart1();
    renderPart2();
    renderPart3();
    syncMode();
    switchTab(state.activeTab || 'part1');
    updateProgress();
    startTimer();

    // Initialize set selector UI
    document.querySelectorAll('.set-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.set === state.currentSet);
    });
    const label = document.getElementById('currentSetLabel');
    if (label) {
      label.innerHTML = `Đề đang làm: <strong>${SET_LABELS[state.currentSet]}</strong>`;
    }

    if (state.submitted) {
      submitExam();
    }

    window.addEventListener('resize', redrawAllMatchLines);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
