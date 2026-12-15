(function () {
  const DATA = window.KET_LISTENING_DATA;
  const STORAGE_KEY = "ket_listening_state_v1";
  const DEFAULT_TIMER_SEC = 1800; // 30 minutes

  const PARTS_META = [
    { id: "part1", label: "Part 1", sub: "Questions 1–5 · Tranh", range: [1, 5] },
    { id: "part2", label: "Part 2", sub: "Questions 6–10 · Nối A–H", range: [6, 10] },
    { id: "part3", label: "Part 3", sub: "Questions 11–15 · Trắc nghiệm", range: [11, 15] },
    { id: "part4", label: "Part 4", sub: "Questions 16–20 · Điền từ", range: [16, 20] },
    { id: "part5", label: "Part 5", sub: "Questions 21–25 · Điền từ", range: [21, 25] }
  ];

  const state = {
    bookId: "ket1",
    testId: "t1",
    mode: "practice", // practice | answerkey
    partId: "part1",
    timerSeconds: DEFAULT_TIMER_SEC,
    timerRunning: false,
    timerFinished: false,
    playbackRate: 1,
    answers: {},   // { "ket1_t1": { "1": "B", ... } }
    submitted: {}  // { "ket1_t1": true }
  };

  let timerInterval = null;
  let currentAudioSrc = "";

  function testKey(bookId = state.bookId, testId = state.testId) {
    return `${bookId}_${testId}`;
  }

  function loadPersisted() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (saved.bookId && DATA.books.some(b => b.id === saved.bookId)) state.bookId = saved.bookId;
      if (saved.testId) state.testId = saved.testId;
      if (saved.answers) state.answers = saved.answers;
      if (saved.submitted) state.submitted = saved.submitted;
      if (saved.playbackRate) state.playbackRate = saved.playbackRate;
    } catch (e) {
      // ignore storage errors
    }
  }

  function savePersisted() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        bookId: state.bookId,
        testId: state.testId,
        answers: state.answers,
        submitted: state.submitted,
        playbackRate: state.playbackRate
      }));
      const el = document.getElementById("saveStatusText");
      if (el) {
        el.textContent = "Đã lưu trên thiết bị";
        setTimeout(() => { el.textContent = "Tự lưu trên thiết bị"; }, 1200);
      }
    } catch (e) {
      // ignore quota errors
    }
  }

  function getCurrentBook() {
    return DATA.books.find(b => b.id === state.bookId) || DATA.books[0];
  }

  function getCurrentTest() {
    const book = getCurrentBook();
    return book.tests.find(t => t.id === state.testId) || book.tests[0];
  }

  function getTestAnswers(bookId = state.bookId, testId = state.testId) {
    const k = testKey(bookId, testId);
    if (!state.answers[k]) state.answers[k] = {};
    return state.answers[k];
  }

  function isTestSubmitted(bookId = state.bookId, testId = state.testId) {
    return Boolean(state.submitted[testKey(bookId, testId)]);
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Answer normalization & grading
  function normalizeText(s) {
    return String(s ?? "")
      .trim()
      .toLowerCase()
      .replace(/[’‘]/g, "'")
      .replace(/\s+/g, " ")
      .replace(/^[.,;:!?]+|[.,;:!?]+$/g, "");
  }

  function expandKeyVariants(keyStr) {
    const parts = String(keyStr ?? "").split("/");
    const variants = new Set();
    for (const raw of parts) {
      const p = raw.trim();
      if (!p) continue;
      // Variant 1: strip parentheses markers, keep inner text
      const withInner = p.replace(/\(([^)]+)\)/g, "$1");
      variants.add(normalizeText(withInner));
      // Variant 2: remove parenthesized optional text completely
      const withoutInner = p.replace(/\([^)]+\)/g, "");
      variants.add(normalizeText(withoutInner));
    }
    return Array.from(variants).filter(Boolean);
  }

  function isAnswerCorrect(qNum, userVal, keyVal) {
    const u = normalizeText(userVal);
    if (!u) return false;
    if (Number(qNum) <= 15) {
      return u === normalizeText(keyVal);
    }
    const accepted = expandKeyVariants(keyVal);
    return accepted.includes(u);
  }

  function computeTestScore(book, test) {
    const ans = getTestAnswers(book.id, test.id);
    let answered = 0;
    let correct = 0;
    for (let q = 1; q <= 25; q++) {
      const u = ans[String(q)];
      if (u && String(u).trim() !== "") {
        answered++;
        if (isAnswerCorrect(q, u, test.keys[String(q)])) {
          correct++;
        }
      }
    }
    return { answered, correct, total: 25 };
  }

  // Timer
  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `00:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function updateTimerUI() {
    const clock = document.getElementById("timerClock");
    const meta = document.getElementById("timerMeta");
    const btnToggle = document.getElementById("btnTimerToggle");
    const btnFinish = document.getElementById("btnFinishTest");
    const submitted = isTestSubmitted();

    clock.textContent = formatTime(state.timerSeconds);
    if (state.timerFinished || submitted) {
      meta.textContent = submitted ? "Đã nộp bài & chấm điểm" : "Hết thời gian làm bài";
      btnToggle.textContent = "Đặt lại đồng hồ";
      btnFinish.textContent = submitted ? "Đã chấm điểm" : "Nộp bài & Chấm điểm";
    } else if (state.timerRunning) {
      meta.textContent = "Đang đếm ngược · 30 phút Listening";
      btnToggle.textContent = "Tạm dừng";
      btnFinish.textContent = "Nộp bài & Chấm điểm";
    } else {
      meta.textContent = state.timerSeconds === DEFAULT_TIMER_SEC
        ? "Chưa bắt đầu · 30 phút (bao gồm 8 phút chuyển đáp án)"
        : "Đang tạm dừng";
      btnToggle.textContent = state.timerSeconds === DEFAULT_TIMER_SEC ? "Bắt đầu luyện" : "Tiếp tục";
      btnFinish.textContent = "Nộp bài & Chấm điểm";
    }
  }

  function toggleTimer() {
    if (state.timerFinished || isTestSubmitted()) {
      resetTimer();
      return;
    }
    if (state.timerRunning) {
      clearInterval(timerInterval);
      state.timerRunning = false;
    } else {
      state.timerRunning = true;
      timerInterval = setInterval(() => {
        if (state.timerSeconds > 0) {
          state.timerSeconds--;
          updateTimerUI();
        } else {
          clearInterval(timerInterval);
          state.timerRunning = false;
          state.timerFinished = true;
          updateTimerUI();
        }
      }, 1000);
    }
    updateTimerUI();
  }

  function resetTimer() {
    clearInterval(timerInterval);
    state.timerSeconds = DEFAULT_TIMER_SEC;
    state.timerRunning = false;
    state.timerFinished = false;
    updateTimerUI();
  }

  // Audio Player
  function updateAudioBar() {
    const book = getCurrentBook();
    const test = getCurrentTest();
    const audioEl = document.getElementById("audioPlayer");
    const badge = document.getElementById("audioBadge");
    const title = document.getElementById("audioTitle");
    const sub = document.getElementById("audioSub");
    const speedSelect = document.getElementById("speedSelect");

    let targetSrc = "";
    if (test.audio.mode === "single") {
      targetSrc = test.audio.src;
      badge.textContent = "FULL TEST AUDIO";
      title.textContent = `${book.title} · ${test.title}`;
      sub.textContent = "1 file audio cho cả 5 phần (Part 1 – Part 5)";
    } else {
      targetSrc = test.audio.tracks[state.partId] || test.audio.tracks.part1;
      const partIdx = PARTS_META.findIndex(p => p.id === state.partId) + 1;
      const trackMatch = targetSrc.match(/track(\d+)\.mp3/);
      const trackNum = trackMatch ? trackMatch[1] : String(partIdx).padStart(2, "0");
      badge.textContent = `PART ${partIdx} · TRACK ${trackNum}`;
      title.textContent = `${book.title} · ${test.title} · Part ${partIdx}`;
      sub.textContent = "Audio tự động chuyển theo từng Part";
    }

    if (currentAudioSrc !== targetSrc) {
      currentAudioSrc = targetSrc;
      audioEl.src = targetSrc;
    }
    audioEl.playbackRate = Number(state.playbackRate) || 1;
    speedSelect.value = String(state.playbackRate);
  }

  // Render Books & Tests
  function renderBooks() {
    const grid = document.getElementById("bookGrid");
    grid.innerHTML = DATA.books.map(b => {
      const doneTests = b.tests.filter(t => isTestSubmitted(b.id, t.id)).length;
      const subText = doneTests > 0 ? `${doneTests}/4 đề đã chấm · 25 câu/đề` : b.subtitle;
      return `
        <button class="book-card ${b.id === state.bookId ? "active" : ""}" data-book="${b.id}">
          <div class="book-card-title">${escapeHtml(b.title)}</div>
          <div class="book-card-sub">${escapeHtml(subText)}</div>
        </button>
      `;
    }).join("");

    grid.querySelectorAll(".book-card").forEach(btn => {
      btn.addEventListener("click", () => {
        state.bookId = btn.dataset.book;
        state.testId = "t1";
        state.partId = "part1";
        resetTimer();
        savePersisted();
        renderAll();
      });
    });
  }

  function renderTests() {
    const book = getCurrentBook();
    document.getElementById("currentBookHeading").textContent = book.title;
    document.getElementById("footerBook").textContent = book.title;

    const grid = document.getElementById("testGrid");
    grid.innerHTML = book.tests.map(t => {
      const { answered, correct, total } = computeTestScore(book, t);
      const submitted = isTestSubmitted(book.id, t.id);
      let sub = `Paper 2 · Listening · 25 câu`;
      if (submitted) {
        sub = `Điểm: ${correct}/${total} (${Math.round((correct / total) * 100)}%)`;
      } else if (answered > 0) {
        sub = `Đã trả lời ${answered}/${total} câu`;
      }
      return `
        <button class="test-card ${t.id === state.testId ? "active" : ""}" data-test="${t.id}">
          <div class="test-card-title">${escapeHtml(t.title)}</div>
          <div class="test-card-sub">${escapeHtml(sub)}</div>
        </button>
      `;
    }).join("");

    grid.querySelectorAll(".test-card").forEach(btn => {
      btn.addEventListener("click", () => {
        state.testId = btn.dataset.test;
        state.partId = "part1";
        resetTimer();
        savePersisted();
        renderAll();
      });
    });
  }

  function renderModePills() {
    document.querySelectorAll("#modePills .mode-pill").forEach(pill => {
      pill.classList.toggle("active", pill.dataset.mode === state.mode);
    });
  }

  // Answer handlers
  function setAnswer(qNum, val) {
    const ans = getTestAnswers();
    ans[String(qNum)] = val;
    savePersisted();
    refreshProgressIndicators();
  }

  function refreshProgressIndicators() {
    const book = getCurrentBook();
    const test = getCurrentTest();
    const ans = getTestAnswers();
    const submitted = isTestSubmitted();

    // Update sidebar part counts
    PARTS_META.forEach(pm => {
      let cnt = 0;
      for (let q = pm.range[0]; q <= pm.range[1]; q++) {
        if (ans[String(q)] && String(ans[String(q)]).trim() !== "") cnt++;
      }
      const pill = document.querySelector(`.part-count-pill[data-part-count="${pm.id}"]`);
      if (pill) pill.textContent = `${cnt}/5`;
    });

    // Update 25-question mini grid
    for (let q = 1; q <= 25; q++) {
      const dot = document.querySelector(`.q-nav-dot[data-qnav="${q}"]`);
      if (!dot) continue;
      dot.classList.remove("answered", "correct", "wrong");
      const val = ans[String(q)];
      const hasVal = val && String(val).trim() !== "";
      if (submitted) {
        if (isAnswerCorrect(q, val, test.keys[String(q)])) {
          dot.classList.add("correct");
        } else {
          dot.classList.add("wrong");
        }
      } else if (hasVal) {
        dot.classList.add("answered");
      }
    }

    // Update test card subtitles without full re-render
    const { answered, correct, total } = computeTestScore(book, test);
    const activeCardSub = document.querySelector(`.test-card[data-test="${test.id}"] .test-card-sub`);
    if (activeCardSub) {
      if (submitted) {
        activeCardSub.textContent = `Điểm: ${correct}/${total} (${Math.round((correct / total) * 100)}%)`;
      } else if (answered > 0) {
        activeCardSub.textContent = `Đã trả lời ${answered}/${total} câu`;
      } else {
        activeCardSub.textContent = `Paper 2 · Listening · 25 câu`;
      }
    }

    const totalAnsweredEl = document.getElementById("qNavAnsweredCount");
    if (totalAnsweredEl) totalAnsweredEl.textContent = `${answered}/25`;
  }

  // Render Parts
  function renderPart1(part, ans, keys, submitted) {
    const ex = part.example;
    let html = `<div class="instruction-box">${escapeHtml(part.instruction)}</div>`;

    if (ex) {
      html += `
        <div class="example-box">
          <span class="example-badge">EXAMPLE · ĐÁP ÁN MẪU: ${escapeHtml(ex.answer)}</span>
          <div class="q-title"><span class="q-num">0</span>${escapeHtml(ex.question)}</div>
          ${ex.img ? `<div class="q-img-wrap"><img src="${escapeHtml(ex.img)}" alt="Example" class="zoomable-img" data-title="Example · ${escapeHtml(ex.question)}" /></div>` : ""}
        </div>
      `;
    }

    html += `<div class="q-list">`;
    for (const q of part.questions) {
      const qStr = String(q.num);
      const userVal = ans[qStr] || "";
      const keyVal = keys[qStr] || "";
      const ok = submitted && isAnswerCorrect(q.num, userVal, keyVal);
      const cardCls = submitted ? (ok ? "is-correct" : "is-wrong") : "";

      html += `
        <div class="q-card ${cardCls}" id="question-${q.num}">
          <div class="q-head">
            <div class="q-title"><span class="q-num">${q.num}</span>${escapeHtml(q.question)}</div>
          </div>
          ${q.img ? `<div class="q-img-wrap"><img src="${escapeHtml(q.img)}" alt="Question ${q.num}" class="zoomable-img" data-title="Question ${q.num} · ${escapeHtml(q.question)}" /></div>` : ""}
          <div class="opt-row-abc">
            ${["A", "B", "C"].map(letter => {
              let cls = "";
              if (submitted) {
                if (letter === keyVal) cls = "ans-right";
                else if (letter === userVal && letter !== keyVal) cls = "ans-wrong";
              } else if (userVal === letter) {
                cls = "selected";
              }
              return `<button type="button" class="opt-btn-abc ${cls}" data-q="${q.num}" data-val="${letter}">${letter}</button>`;
            }).join("")}
          </div>
          ${submitted ? `<div class="q-feedback ${ok ? "ok" : "err"}">${ok ? "✓ Chính xác" : `✗ Sai · Đáp án đúng: ${escapeHtml(keyVal)}`}</div>` : ""}
        </div>
      `;
    }
    html += `</div>`;
    return html;
  }

  function renderPart2(part, ans, keys, submitted) {
    const ex = part.example;
    let html = `<div class="instruction-box">${escapeHtml(part.instruction)}</div>`;

    if (ex) {
      html += `
        <div class="example-box">
          <span class="example-badge">EXAMPLE</span>
          <div class="q-title"><span class="q-num">0</span>${escapeHtml(ex.item)} → <strong>${escapeHtml(ex.answer)}</strong></div>
        </div>
      `;
    }

    html += `<div class="part2-grid">`;
    // Left column: items 6-10
    html += `<div class="part2-col"><div class="part2-col-title">${escapeHtml(part.list_title_left || "ITEMS")}</div>`;
    for (const item of part.items) {
      const qStr = String(item.num);
      const userVal = ans[qStr] || "";
      const keyVal = keys[qStr] || "";
      const ok = submitted && isAnswerCorrect(item.num, userVal, keyVal);
      const rowCls = submitted ? (ok ? "is-correct" : "is-wrong") : "";

      html += `
        <div class="match-row ${rowCls}" id="question-${item.num}">
          <div>
            <span class="q-num">${item.num}</span>
            <strong>${escapeHtml(item.label)}</strong>
            ${submitted ? `<div class="q-feedback ${ok ? "ok" : "err"}">${ok ? "✓ Đúng" : `✗ Đáp án: ${escapeHtml(keyVal)}`}</div>` : ""}
          </div>
          <select class="match-select" data-q="${item.num}" ${submitted ? "disabled" : ""}>
            <option value="">-- Chọn A–H --</option>
            ${part.options.map(opt => `<option value="${opt.letter}" ${userVal === opt.letter ? "selected" : ""}>${opt.letter} · ${escapeHtml(opt.label)}</option>`).join("")}
          </select>
        </div>
      `;
    }
    html += `</div>`;

    // Right column: options A-H
    html += `<div class="part2-col"><div class="part2-col-title">${escapeHtml(part.list_title_right || "OPTIONS")}</div>`;
    for (const opt of part.options) {
      html += `
        <div class="part2-opt-item">
          <span class="opt-letter">${escapeHtml(opt.letter)}</span>
          <span>${escapeHtml(opt.label)}</span>
        </div>
      `;
    }
    html += `</div></div>`;
    return html;
  }

  function renderPart3(part, ans, keys, submitted) {
    const ex = part.example;
    let html = `<div class="instruction-box">${escapeHtml(part.instruction)}</div>`;

    if (ex) {
      html += `
        <div class="example-box">
          <span class="example-badge">EXAMPLE · ĐÁP ÁN MẪU: ${escapeHtml(ex.answer)}</span>
          <div class="q-title" style="margin-bottom:8px;"><span class="q-num">0</span>${escapeHtml(ex.question)}</div>
          <div class="opt-col-list">
            ${["A", "B", "C"].map(l => `
              <div class="opt-btn-row ${ex.answer === l ? "ans-right" : ""}" style="cursor:default;">
                <span class="opt-letter">${l}</span>
                <span>${escapeHtml(ex.options[l] || "")}</span>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }

    html += `<div class="q-list">`;
    for (const q of part.questions) {
      const qStr = String(q.num);
      const userVal = ans[qStr] || "";
      const keyVal = keys[qStr] || "";
      const ok = submitted && isAnswerCorrect(q.num, userVal, keyVal);
      const cardCls = submitted ? (ok ? "is-correct" : "is-wrong") : "";

      html += `
        <div class="q-card ${cardCls}" id="question-${q.num}">
          <div class="q-head">
            <div class="q-title"><span class="q-num">${q.num}</span>${escapeHtml(q.question)}</div>
          </div>
          <div class="opt-col-list">
            ${["A", "B", "C"].map(letter => {
              let cls = "";
              if (submitted) {
                if (letter === keyVal) cls = "ans-right";
                else if (letter === userVal && letter !== keyVal) cls = "ans-wrong";
              } else if (userVal === letter) {
                cls = "selected";
              }
              return `
                <button type="button" class="opt-btn-row ${cls}" data-q="${q.num}" data-val="${letter}">
                  <span class="opt-letter">${letter}</span>
                  <span>${escapeHtml(q.options[letter] || "")}</span>
                </button>
              `;
            }).join("")}
          </div>
          ${submitted ? `<div class="q-feedback ${ok ? "ok" : "err"}">${ok ? "✓ Chính xác" : `✗ Sai · Đáp án đúng: ${escapeHtml(keyVal)}`}</div>` : ""}
        </div>
      `;
    }
    html += `</div>`;
    return html;
  }

  function renderPartForm(part, ans, keys, submitted) {
    let html = `<div class="instruction-box">${escapeHtml(part.instruction)}</div>`;
    html += `<div class="form-paper">`;
    if (part.form_title) {
      html += `<h3 class="form-paper-title">${escapeHtml(part.form_title)}</h3>`;
    }

    for (const row of part.form_rows) {
      if (row.num === null || row.num === undefined) {
        html += `
          <div class="form-row">
            <div class="form-row-label">${escapeHtml(row.label)}</div>
            <div class="form-row-value">
              <span class="form-static-val">${escapeHtml(row.value || "")}</span>
            </div>
          </div>
        `;
      } else {
        const qStr = String(row.num);
        const userVal = ans[qStr] || "";
        const keyVal = keys[qStr] || "";
        const ok = submitted && isAnswerCorrect(row.num, userVal, keyVal);
        const inpCls = submitted ? (ok ? "is-correct" : "is-wrong") : "";

        html += `
          <div class="form-row" id="question-${row.num}">
            <div class="form-row-label">
              <span class="q-num">${row.num}</span>${escapeHtml(row.label)}
            </div>
            <div>
              <div class="form-row-value">
                ${row.prefix ? `<span>${escapeHtml(row.prefix)}</span>` : ""}
                <input
                  type="text"
                  class="form-input ${inpCls}"
                  data-q="${row.num}"
                  value="${escapeHtml(userVal)}"
                  placeholder="Nhập câu trả lời..."
                  ${submitted ? "readonly" : ""}
                />
                ${row.suffix ? `<span>${escapeHtml(row.suffix)}</span>` : ""}
              </div>
              ${submitted ? `<div class="q-feedback ${ok ? "ok" : "err"}">${ok ? "✓ Chính xác" : `✗ Đáp án: ${escapeHtml(keyVal)}`}</div>` : ""}
            </div>
          </div>
        `;
      }
    }
    html += `</div>`;
    return html;
  }

  function renderPracticeWorkspace() {
    const book = getCurrentBook();
    const test = getCurrentTest();
    const ans = getTestAnswers();
    const submitted = isTestSubmitted();
    const { answered, correct, total } = computeTestScore(book, test);

    const activePartMeta = PARTS_META.find(p => p.id === state.partId) || PARTS_META[0];
    const partIdx = PARTS_META.findIndex(p => p.id === state.partId);
    const partData = test.paper2[state.partId];

    let partHtml = "";
    if (state.partId === "part1") partHtml = renderPart1(partData, ans, test.keys, submitted);
    else if (state.partId === "part2") partHtml = renderPart2(partData, ans, test.keys, submitted);
    else if (state.partId === "part3") partHtml = renderPart3(partData, ans, test.keys, submitted);
    else partHtml = renderPartForm(partData, ans, test.keys, submitted);

    const scoreBannerHtml = submitted ? `
      <div class="score-banner">
        <div>
          <div class="score-main">Kết quả: ${correct} / ${total} câu đúng (${Math.round((correct / total) * 100)}%)</div>
          <div class="score-sub">Bạn đã hoàn thành ${book.title} · ${test.title}. Xem lại từng câu bên dưới hoặc chuyển sang tab Đáp án &amp; Bảng điểm.</div>
        </div>
        <button class="btn-outline" id="btnViewKeyFromBanner" type="button">Xem bảng đáp án</button>
      </div>
    ` : "";

    const sidebarHtml = `
      <aside class="sidebar-card">
        <div class="sidebar-heading">CÁC PHẦN (PARTS)</div>
        <div class="part-list">
          ${PARTS_META.map(pm => {
            let cnt = 0;
            for (let q = pm.range[0]; q <= pm.range[1]; q++) {
              if (ans[String(q)] && String(ans[String(q)]).trim() !== "") cnt++;
            }
            return `
              <button class="part-item ${pm.id === state.partId ? "active" : ""}" data-part="${pm.id}">
                <div class="part-item-top">
                  <span>${pm.label}</span>
                  <span class="part-count-pill" data-part-count="${pm.id}">${cnt}/5</span>
                </div>
                <span class="part-item-sub">${pm.sub}</span>
              </button>
            `;
          }).join("")}
        </div>

        <div class="q-nav-box">
          <div class="q-nav-title">
            <span>TIẾN ĐỘ 25 CÂU</span>
            <span id="qNavAnsweredCount">${answered}/25</span>
          </div>
          <div class="q-nav-grid">
            ${Array.from({ length: 25 }, (_, i) => {
              const q = i + 1;
              const u = ans[String(q)];
              let cls = "";
              if (submitted) {
                cls = isAnswerCorrect(q, u, test.keys[String(q)]) ? "correct" : "wrong";
              } else if (u && String(u).trim() !== "") {
                cls = "answered";
              }
              return `<button type="button" class="q-nav-dot ${cls}" data-qnav="${q}">${q}</button>`;
            }).join("")}
          </div>
        </div>

        <div class="sidebar-note">
          ${escapeHtml(test.paper2.time || "(approximately 30 minutes)")}<br />
          Bài làm được tự động lưu trên trình duyệt của bạn.
        </div>
      </aside>
    `;

    const viewerHtml = `
      <div class="viewer-card">
        <div class="viewer-header">
          <span class="viewer-title">${escapeHtml(test.paper2.title)} · ${activePartMeta.label.toUpperCase()}</span>
          <span class="viewer-title">${activePartMeta.sub}</span>
        </div>
        <div class="part-body">
          ${scoreBannerHtml}
          ${partHtml}
          <div class="part-footer-nav">
            <button class="btn-outline" id="btnPrevPart" type="button" ${partIdx === 0 ? "disabled" : ""}>← Part trước</button>
            <button class="btn-primary" id="btnNextPart" type="button" ${partIdx === PARTS_META.length - 1 ? "disabled" : ""}>Part tiếp theo →</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById("mainContent").innerHTML = `
      <div class="listening-workspace">
        ${sidebarHtml}
        ${viewerHtml}
      </div>
    `;

    bindWorkspaceEvents();
  }

  function renderAnswerKeyView() {
    const book = getCurrentBook();
    const test = getCurrentTest();
    const ans = getTestAnswers();
    const { answered, correct, total } = computeTestScore(book, test);

    const rowsHtml = Array.from({ length: 25 }, (_, i) => {
      const q = i + 1;
      const qStr = String(q);
      const partIdx = Math.ceil(q / 5);
      const userVal = ans[qStr] || "";
      const keyVal = test.keys[qStr] || "";
      const ok = userVal ? isAnswerCorrect(q, userVal, keyVal) : false;
      const statusText = !userVal ? "Chưa làm" : (ok ? "✓ Đúng" : "✗ Sai");
      const statusColor = !userVal ? "var(--text-muted)" : (ok ? "#1e6b43" : "var(--danger)");

      return `
        <tr>
          <td><strong>Câu ${q}</strong></td>
          <td>Part ${partIdx}</td>
          <td>${userVal ? escapeHtml(userVal) : "<span style='color:var(--text-light)'>—</span>"}</td>
          <td><strong>${escapeHtml(keyVal)}</strong></td>
          <td style="font-weight:700;color:${statusColor}">${statusText}</td>
        </tr>
      `;
    }).join("");

    document.getElementById("mainContent").innerHTML = `
      <div class="guide-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
          <div>
            <h2 class="section-heading" style="margin:0 0 4px;">Đáp án chính thức · ${escapeHtml(book.title)} · ${escapeHtml(test.title)}</h2>
            <div style="font-size:13px;color:var(--text-muted);">
              Đã trả lời: <strong>${answered}/${total}</strong> · Số câu đúng: <strong>${correct}/${total}</strong> (${Math.round((correct / total) * 100)}%)
            </div>
          </div>
          <button class="btn-primary" id="btnBackToPractice" type="button">Quay lại làm bài</button>
        </div>
        <table class="guide-table">
          <thead>
            <tr>
              <th>Câu</th>
              <th>Phần</th>
              <th>Bài làm của bạn</th>
              <th>Đáp án gốc</th>
              <th>Kết quả</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
          </tbody>
        </table>
      </div>
    `;

    document.getElementById("btnBackToPractice").addEventListener("click", () => {
      state.mode = "practice";
      renderAll();
    });
  }

  function bindWorkspaceEvents() {
    const submitted = isTestSubmitted();

    // Part navigation
    document.querySelectorAll(".part-item").forEach(btn => {
      btn.addEventListener("click", () => {
        state.partId = btn.dataset.part;
        updateAudioBar();
        renderPracticeWorkspace();
      });
    });

    // Mini 25-question nav
    document.querySelectorAll(".q-nav-dot").forEach(dot => {
      dot.addEventListener("click", () => {
        const q = Number(dot.dataset.qnav);
        const targetPart = `part${Math.ceil(q / 5)}`;
        if (state.partId !== targetPart) {
          state.partId = targetPart;
          updateAudioBar();
          renderPracticeWorkspace();
        }
        const el = document.getElementById(`question-${q}`);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });

    // Prev/Next Part
    const partIdx = PARTS_META.findIndex(p => p.id === state.partId);
    const prevBtn = document.getElementById("btnPrevPart");
    const nextBtn = document.getElementById("btnNextPart");
    if (prevBtn && partIdx > 0) {
      prevBtn.addEventListener("click", () => {
        state.partId = PARTS_META[partIdx - 1].id;
        updateAudioBar();
        renderPracticeWorkspace();
        window.scrollTo({ top: 320, behavior: "smooth" });
      });
    }
    if (nextBtn && partIdx < PARTS_META.length - 1) {
      nextBtn.addEventListener("click", () => {
        state.partId = PARTS_META[partIdx + 1].id;
        updateAudioBar();
        renderPracticeWorkspace();
        window.scrollTo({ top: 320, behavior: "smooth" });
      });
    }

    // Banner button
    const viewKeyBtn = document.getElementById("btnViewKeyFromBanner");
    if (viewKeyBtn) {
      viewKeyBtn.addEventListener("click", () => {
        state.mode = "answerkey";
        renderAll();
      });
    }

    // Zoomable images
    document.querySelectorAll(".zoomable-img").forEach(img => {
      img.addEventListener("click", () => {
        document.getElementById("zoomTitle").textContent = img.dataset.title || "Hình gốc";
        document.getElementById("zoomImg").src = img.src;
        document.getElementById("zoomModal").classList.add("open");
      });
    });

    if (submitted) return;

    // Part 1 & Part 3 buttons
    document.querySelectorAll(".opt-btn-abc, .opt-btn-row[data-q]").forEach(btn => {
      btn.addEventListener("click", () => {
        const q = btn.dataset.q;
        const val = btn.dataset.val;
        setAnswer(q, val);
        // Update sibling buttons in same question
        const card = btn.closest(".q-card");
        if (card) {
          card.querySelectorAll("[data-q]").forEach(b => {
            b.classList.toggle("selected", b.dataset.val === val);
          });
        }
      });
    });

    // Part 2 select
    document.querySelectorAll(".match-select").forEach(sel => {
      sel.addEventListener("change", () => {
        setAnswer(sel.dataset.q, sel.value);
      });
    });

    // Part 4 & 5 text inputs
    document.querySelectorAll(".form-input[data-q]").forEach(inp => {
      inp.addEventListener("input", () => {
        setAnswer(inp.dataset.q, inp.value);
      });
    });
  }

  function renderMainContent() {
    if (state.mode === "answerkey") {
      renderAnswerKeyView();
    } else {
      renderPracticeWorkspace();
    }
  }

  function renderAll() {
    renderBooks();
    renderTests();
    renderModePills();
    updateTimerUI();
    updateAudioBar();
    renderMainContent();
  }

  // Global bindings
  function initGlobalEvents() {
    document.querySelectorAll("#modePills .mode-pill").forEach(pill => {
      pill.addEventListener("click", () => {
        state.mode = pill.dataset.mode;
        renderModePills();
        renderMainContent();
      });
    });

    document.getElementById("btnResetTest").addEventListener("click", () => {
      const k = testKey();
      delete state.answers[k];
      delete state.submitted[k];
      resetTimer();
      savePersisted();
      renderAll();
    });

    document.getElementById("btnTimerToggle").addEventListener("click", toggleTimer);

    document.getElementById("btnFinishTest").addEventListener("click", () => {
      clearInterval(timerInterval);
      state.timerRunning = false;
      state.submitted[testKey()] = true;
      savePersisted();
      renderAll();
    });

    // Audio controls
    const audioEl = document.getElementById("audioPlayer");
    document.getElementById("btnSeekBack").addEventListener("click", () => {
      if (!isNaN(audioEl.duration)) {
        audioEl.currentTime = Math.max(0, audioEl.currentTime - 10);
      }
    });
    document.getElementById("btnSeekFwd").addEventListener("click", () => {
      if (!isNaN(audioEl.duration)) {
        audioEl.currentTime = Math.min(audioEl.duration, audioEl.currentTime + 10);
      }
    });
    document.getElementById("speedSelect").addEventListener("change", (e) => {
      state.playbackRate = Number(e.target.value) || 1;
      audioEl.playbackRate = state.playbackRate;
      savePersisted();
    });

    // Zoom modal
    document.getElementById("btnCloseZoom").addEventListener("click", () => {
      document.getElementById("zoomModal").classList.remove("open");
    });
    document.getElementById("zoomModal").addEventListener("click", (e) => {
      if (e.target.id === "zoomModal") {
        document.getElementById("zoomModal").classList.remove("open");
      }
    });
  }

  loadPersisted();
  initGlobalEvents();
  renderAll();
})();
