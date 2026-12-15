(function () {
  const DATA = window.KET_SPEAKING_DATA;
  const STORAGE_KEY = "ket_speaking_state_v1";

  const state = {
    bookId: "ket1",
    testId: "t1",
    mode: "practice", // practice | guide | allpages
    partId: "part1",  // part1 | task1 | task2 | frames
    activePageIdx: 0,
    role: "B",        // A (Answer) | B (Ask)
    drawTool: "select", // select | underline | highlight | pen | eraser
    timerSeconds: 600,
    timerRunning: false,
    timerFinished: false,
    notes: {},
    completedParts: {},
    drawings: {} // key -> dataURL
  };

  let timerInterval = null;
  let mediaRecorder = null;
  let audioChunks = [];
  let isRecording = false;
  let lastRecordingUrl = null;

  function loadPersisted() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (saved.bookId) state.bookId = saved.bookId;
      if (saved.testId) state.testId = saved.testId;
      if (saved.notes) state.notes = saved.notes;
      if (saved.completedParts) state.completedParts = saved.completedParts;
      if (saved.drawings) state.drawings = saved.drawings;
    } catch (e) {
      // ignore storage errors
    }
  }

  function savePersisted() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        bookId: state.bookId,
        testId: state.testId,
        notes: state.notes,
        completedParts: state.completedParts,
        drawings: state.drawings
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

  function getPartPages() {
    const book = getCurrentBook();
    const test = getCurrentTest();
    if (state.partId === "part1") {
      const pages = [{ ...test.p3Page, tag: "Đề Paper 3" }];
      if (book.hasFrames && test.framePages && test.framePages[0]) {
        pages.push({ ...test.framePages[0], tag: "Khung giám khảo Part 1" });
      }
      return pages;
    }
    if (state.partId === "task1" || state.partId === "task2") {
      const task = test.tasks[state.partId === "task1" ? 0 : 1];
      const pages = [
        { img: task.cardA.img, bookPage: task.cardA.bookPage, label: `Thẻ ${task.cardA.code} · ${task.cardA.title} (Trang ${task.cardA.bookPage})`, tag: `Thẻ ${task.cardA.code} (Trả lời)` },
        { img: task.cardB.img, bookPage: task.cardB.bookPage, label: `Thẻ ${task.cardB.code} · ${task.cardB.title} (Trang ${task.cardB.bookPage})`, tag: `Thẻ ${task.cardB.code} (Đặt câu hỏi)` }
      ];
      if (book.hasFrames && test.framePages) {
        const fIdx = state.partId === "task1" ? 1 : 2;
        if (test.framePages[fIdx]) {
          pages.push({ ...test.framePages[fIdx], tag: `Khung giám khảo` });
        }
      }
      return pages;
    }
    if (state.partId === "frames" && book.hasFrames && test.framePages) {
      return test.framePages.map((fp, i) => ({ ...fp, tag: `Frame ${i + 1}` }));
    }
    return [{ ...test.p3Page, tag: "Đề Paper 3" }];
  }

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

    clock.textContent = formatTime(state.timerSeconds);
    if (state.timerFinished) {
      meta.textContent = "Đã hoàn thành lượt luyện tập";
      btnToggle.textContent = "Luyện lại";
      btnFinish.textContent = "Đã hoàn thành";
    } else if (state.timerRunning) {
      meta.textContent = "Đang đếm ngược · 10 phút Speaking";
      btnToggle.textContent = "Tạm dừng";
      btnFinish.textContent = "Hoàn thành bài";
    } else {
      meta.textContent = state.timerSeconds === 600
        ? "Chưa bắt đầu · 10 phút (Part 1: 5–6 phút, Part 2: 3–4 phút)"
        : "Đang tạm dừng";
      btnToggle.textContent = state.timerSeconds === 600 ? "Bắt đầu luyện" : "Tiếp tục";
      btnFinish.textContent = "Hoàn thành bài";
    }
  }

  function toggleTimer() {
    if (state.timerFinished) {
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
    state.timerSeconds = 600;
    state.timerRunning = false;
    state.timerFinished = false;
    updateTimerUI();
  }

  function speakText(text) {
    if (!("speechSynthesis" in window)) {
      alert("Trình duyệt không hỗ trợ đọc giọng nói (TTS).");
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-GB";
    utter.rate = 0.92;
    const voices = window.speechSynthesis.getVoices();
    const gb = voices.find(v => v.lang.startsWith("en-GB")) || voices.find(v => v.lang.startsWith("en"));
    if (gb) utter.voice = gb;
    window.speechSynthesis.speak(utter);
  }

  function renderBooks() {
    const grid = document.getElementById("bookGrid");
    grid.innerHTML = DATA.books.map(b => `
      <button class="book-card ${b.id === state.bookId ? "active" : ""}" data-book="${b.id}">
        <div class="book-card-title">${b.title}</div>
        <div class="book-card-sub">${b.subtitle}</div>
      </button>
    `).join("");

    grid.querySelectorAll(".book-card").forEach(btn => {
      btn.addEventListener("click", () => {
        state.bookId = btn.dataset.book;
        state.partId = "part1";
        state.activePageIdx = 0;
        savePersisted();
        renderAll();
      });
    });
  }

  function renderTests() {
    const book = getCurrentBook();
    document.getElementById("currentBookHeading").textContent = book.title;
    document.getElementById("footerBook").textContent = `${book.title} · ${book.bookName}`;

    const grid = document.getElementById("testGrid");
    grid.innerHTML = book.tests.map(t => `
      <button class="test-card ${t.id === state.testId ? "active" : ""}" data-test="${t.id}">
        <div class="test-card-title">${t.title}</div>
        <div class="test-card-sub">${book.title} · Speaking · Part 1 &amp; Part 2</div>
      </button>
    `).join("");

    grid.querySelectorAll(".test-card").forEach(btn => {
      btn.addEventListener("click", () => {
        state.testId = btn.dataset.test;
        state.partId = "part1";
        state.activePageIdx = 0;
        savePersisted();
        renderAll();
      });
    });
  }

  function renderModePills() {
    document.querySelectorAll("#modePills .mode-pill").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.mode === state.mode);
    });
  }

  function getPartsMenu() {
    const book = getCurrentBook();
    const test = getCurrentTest();
    const menu = [
      { id: "part1", title: "Part 1 · Phỏng vấn", sub: "5–6 phút · Hỏi đáp cá nhân" },
      { id: "task1", title: `Part 2 · Tình huống 1`, sub: `${test.tasks[0].cardA.code} & ${test.tasks[0].cardB.code} · ${test.tasks[0].topic}` },
      { id: "task2", title: `Part 2 · Tình huống 2`, sub: `${test.tasks[1].cardA.code} & ${test.tasks[1].cardB.code} · ${test.tasks[1].topic}` }
    ];
    if (book.hasFrames) {
      menu.push({ id: "frames", title: "Khung đề giám khảo", sub: "Paper 3 frames (Trang gốc)" });
    }
    return menu;
  }

  function renderGuideMode() {
    const book = getCurrentBook();
    const test = getCurrentTest();
    const main = document.getElementById("mainContent");
    main.innerHTML = `
      <div class="guide-card">
        <h3 style="margin:0 0 6px; font-family: 'Newsreader', serif; font-size: 22px;">
          ${book.title} · ${test.title} — Gợi ý &amp; Đáp án mẫu Speaking
        </h3>
        <p style="margin:0 0 16px; color: var(--text-muted); font-size: 13px;">
          Tổng hợp toàn bộ câu hỏi gợi ý và câu trả lời mẫu trình độ A2 cho ${test.title}. Bấm <strong>Nghe</strong> để luyện phát âm chuẩn Anh-Anh.
        </p>

        <h4 style="margin: 16px 0 8px; color: var(--primary);">Part 1 · Phỏng vấn cá nhân (5–6 phút)</h4>
        <table class="guide-table">
          <thead>
            <tr>
              <th style="width: 38%;">Câu hỏi giám khảo</th>
              <th>Gợi ý trả lời mẫu (A2)</th>
              <th style="width: 80px;">Âm thanh</th>
            </tr>
          </thead>
          <tbody>
            ${DATA.part1Bank.flatMap(g => g.questions).map(item => `
              <tr>
                <td><strong>${item.q}</strong></td>
                <td>${item.a}</td>
                <td><button class="btn-tts" data-tts="${escapeAttr(item.q)}">Nghe</button></td>
              </tr>
            `).join("")}
          </tbody>
        </table>

        ${test.tasks.map((task, idx) => `
          <h4 style="margin: 24px 0 8px; color: var(--primary);">
            Part 2 · Tình huống ${idx + 1}: ${task.topic} (Thẻ ${task.cardA.code} &amp; ${task.cardB.code})
          </h4>
          <table class="guide-table">
            <thead>
              <tr>
                <th style="width: 22%;">Từ gợi ý (${task.cardB.code})</th>
                <th style="width: 36%;">Câu hỏi mẫu (Thí sinh B)</th>
                <th>Câu trả lời mẫu từ thẻ ${task.cardA.code} (Thí sinh A)</th>
                <th style="width: 80px;">Nghe</th>
              </tr>
            </thead>
            <tbody>
              ${task.cardB.prompts.map(pr => `
                <tr>
                  <td><code>${pr.p}</code></td>
                  <td><strong>${pr.q}</strong></td>
                  <td>${pr.a}</td>
                  <td><button class="btn-tts" data-tts="${escapeAttr(pr.q + " " + pr.a)}">Nghe</button></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        `).join("")}
      </div>
    `;
    bindTtsButtons(main);
  }

  function renderAllPagesMode() {
    const book = getCurrentBook();
    const test = getCurrentTest();
    const pages = [
      test.p3Page,
      { img: test.tasks[0].cardA.img, bookPage: test.tasks[0].cardA.bookPage, label: `Visual ${test.tasks[0].cardA.code} (${test.tasks[0].cardA.title}) · Trang ${test.tasks[0].cardA.bookPage}` },
      { img: test.tasks[0].cardB.img, bookPage: test.tasks[0].cardB.bookPage, label: `Visual ${test.tasks[0].cardB.code} (${test.tasks[0].cardB.title}) · Trang ${test.tasks[0].cardB.bookPage}` },
      { img: test.tasks[1].cardA.img, bookPage: test.tasks[1].cardA.bookPage, label: `Visual ${test.tasks[1].cardA.code} (${test.tasks[1].cardA.title}) · Trang ${test.tasks[1].cardA.bookPage}` },
      { img: test.tasks[1].cardB.img, bookPage: test.tasks[1].cardB.bookPage, label: `Visual ${test.tasks[1].cardB.code} (${test.tasks[1].cardB.title}) · Trang ${test.tasks[1].cardB.bookPage}` }
    ];
    if (book.hasFrames && test.framePages) {
      pages.push(...test.framePages);
    }

    const main = document.getElementById("mainContent");
    main.innerHTML = `
      <div class="guide-card">
        <h3 style="margin:0 0 6px; font-family: 'Newsreader', serif; font-size: 22px;">
          ${book.title} · ${test.title} — Tất cả trang gốc từ PDF
        </h3>
        <p style="margin:0 0 18px; color: var(--text-muted); font-size: 13px;">
          Toàn bộ trang đề Paper 3 Speaking và Visual Materials gốc của ${test.title}. Bấm vào ảnh để phóng to.
        </p>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 16px;">
          ${pages.map(p => `
            <div style="border: 1px solid var(--border); border-radius: 10px; overflow: hidden; background: #fff;">
              <div style="padding: 8px 12px; background: var(--surface-soft); font-size: 12px; font-weight: 600; border-bottom: 1px solid var(--border);">
                ${p.label}
              </div>
              <img src="${p.img}" alt="${escapeAttr(p.label)}" data-zoom="${p.img}" data-zoom-title="${escapeAttr(p.label)}"
                   style="width:100%; display:block; cursor: zoom-in;" loading="lazy" />
            </div>
          `).join("")}
        </div>
      </div>
    `;
    main.querySelectorAll("img[data-zoom]").forEach(img => {
      img.addEventListener("click", () => openZoom(img.dataset.zoom, img.dataset.zoomTitle));
    });
  }

  function renderPracticeWorkspace() {
    const book = getCurrentBook();
    const test = getCurrentTest();
    const parts = getPartsMenu();
    const pages = getPartPages();
    if (state.activePageIdx >= pages.length) state.activePageIdx = 0;
    const currentPage = pages[state.activePageIdx];

    const noteKey = `${book.id}_${test.id}_${state.partId}`;
    const savedNote = state.notes[noteKey] || "";
    const isDone = !!state.completedParts[noteKey];

    const main = document.getElementById("mainContent");
    main.innerHTML = `
      <div class="workspace">
        <!-- Left Sidebar -->
        <aside class="sidebar-card">
          <div class="sidebar-heading">CHỌN PHẦN</div>
          <div class="part-list">
            ${parts.map(p => `
              <button class="part-item ${p.id === state.partId ? "active" : ""}" data-part="${p.id}">
                <span>${p.title}</span>
                <span class="part-item-sub">${p.sub}</span>
              </button>
            `).join("")}
          </div>
          <div class="sidebar-note">
            Đề gốc bên cạnh hiển thị nguyên bản trang sách PDF. Dùng công cụ phía trên để highlight hoặc ghi chú trực tiếp.
          </div>
        </aside>

        <!-- Center Viewer -->
        <section class="viewer-card">
          <div class="viewer-header">
            <span class="viewer-title">${book.title} · ${test.title} · ${parts.find(p => p.id === state.partId)?.title || ""}</span>
            <button class="btn-outline" id="btnZoomPage" style="padding: 5px 11px; font-size: 12px;">Phóng to trang</button>
          </div>

          <div class="viewer-toolbar">
            <div class="tool-group">
              <button class="tool-btn ${state.drawTool === "select" ? "active" : ""}" data-tool="select">Chọn</button>
              <button class="tool-btn ${state.drawTool === "underline" ? "active" : ""}" data-tool="underline">Gạch chân</button>
              <button class="tool-btn tool-highlight ${state.drawTool === "highlight" ? "active" : ""}" data-tool="highlight">Highlight vàng</button>
              <button class="tool-btn ${state.drawTool === "pen" ? "active" : ""}" data-tool="pen">Vẽ tự do</button>
              <button class="tool-btn ${state.drawTool === "eraser" ? "active" : ""}" data-tool="eraser">Tẩy</button>
              <button class="tool-btn" id="btnClearDraw">Xóa tất cả</button>
            </div>
          </div>

          <div class="tool-hint" id="toolHint">
            ${getToolHintText()}
          </div>

          ${pages.length > 1 ? `
            <div class="page-tabs">
              ${pages.map((pg, idx) => `
                <button class="page-tab ${idx === state.activePageIdx ? "active" : ""}" data-page-idx="${idx}">
                  ${pg.tag || `Trang ${pg.bookPage}`}
                </button>
              `).join("")}
            </div>
          ` : ""}

          <div class="canvas-stage">
            <div class="page-frame" id="pageFrame">
              <img id="pageImg" src="${currentPage.img}" alt="${escapeAttr(currentPage.label)}" />
              <canvas class="draw-canvas" id="drawCanvas"></canvas>
            </div>
          </div>

          <div class="viewer-footer">
            <span class="viewer-page-info">${book.title} · ${test.title} · ${currentPage.label}</span>
            <div class="viewer-nav">
              <button class="btn-outline" id="btnPrevPart">‹ Phần trước</button>
              <button class="btn-outline" id="btnNextPart">Phần tiếp ›</button>
            </div>
          </div>
        </section>

        <!-- Right Practice Panel -->
        <aside class="practice-card">
          ${renderRightPanel(test, noteKey, savedNote, isDone)}
        </aside>
      </div>
    `;

    bindWorkspaceEvents(parts, pages, currentPage, noteKey);
  }

  function getToolHintText() {
    switch (state.drawTool) {
      case "underline": return "Chế độ gạch chân: Kéo ngang trên ảnh đề để gạch chân từ khóa.";
      case "highlight": return "Chế độ highlight: Tô vàng thông tin quan trọng trên thẻ đề.";
      case "pen": return "Chế độ vẽ tự do: Khoanh tròn hoặc ghi chú nhanh lên đề.";
      case "eraser": return "Chế độ tẩy: Kéo qua nét vẽ để xóa.";
      default: return "Chế độ chọn: đọc đề bình thường.";
    }
  }

  function renderRightPanel(test, noteKey, savedNote, isDone) {
    if (state.partId === "part1" || state.partId === "frames") {
      return `
        <div class="practice-header">
          <h3 class="practice-title">Luyện Part 1</h3>
          <span class="practice-badge">${isDone ? "Đã luyện" : "5–6 phút"}</span>
        </div>
        <div class="prompt-list">
          ${DATA.part1Bank.map(group => `
            <div style="font-size: 11px; font-weight: 700; color: var(--primary); text-transform: uppercase; letter-spacing: 0.05em; margin-top: 4px;">
              ${group.phase}
            </div>
            ${group.questions.map(item => `
              <div class="prompt-item">
                <div class="prompt-item-top">
                  <span class="prompt-q">${item.q}</span>
                  <button class="btn-tts" data-tts="${escapeAttr(item.q)}">Nghe</button>
                </div>
                <button class="sample-toggle" data-toggle-sample>Xem gợi ý trả lời</button>
                <div class="prompt-sample">${item.a}</div>
              </div>
            `).join("")}
          `).join("")}
        </div>
        ${renderRecorderAndNotes(savedNote, isDone)}
      `;
    }

    const task = test.tasks[state.partId === "task1" ? 0 : 1];
    return `
      <div class="practice-header">
        <h3 class="practice-title">Luyện Part 2</h3>
        <span class="practice-badge">${task.topic}</span>
      </div>

      <div class="role-tabs">
        <button class="role-tab ${state.role === "B" ? "active" : ""}" data-role="B">Vai B · Hỏi (${task.cardB.code})</button>
        <button class="role-tab ${state.role === "A" ? "active" : ""}" data-role="A">Vai A · Trả lời (${task.cardA.code})</button>
      </div>

      ${state.role === "B" ? `
        <div class="prompt-list">
          ${task.cardB.prompts.map((pr, idx) => `
            <div class="prompt-item">
              <div class="prompt-item-top">
                <span class="prompt-q">${idx + 1}. ${pr.p}</span>
                <button class="btn-tts" data-tts="${escapeAttr(pr.q)}">Nghe</button>
              </div>
              <button class="sample-toggle" data-toggle-sample>Xem câu hỏi mẫu</button>
              <div class="prompt-sample"><strong>Hỏi:</strong> ${pr.q}<br/><strong>Đáp:</strong> ${pr.a}</div>
            </div>
          `).join("")}
        </div>
      ` : `
        <div class="prompt-list">
          <div class="prompt-item" style="background: var(--surface-green); border-color: rgba(27,77,62,0.18);">
            <div class="prompt-q" style="margin-bottom: 6px;">Thông tin trên thẻ ${task.cardA.code}:</div>
            <ul style="margin: 0; padding-left: 16px; font-size: 12.5px; color: var(--text);">
              ${task.cardA.info.map(line => `<li style="margin-bottom: 3px;">${line}</li>`).join("")}
            </ul>
          </div>
          ${task.cardB.prompts.map((pr, idx) => `
            <div class="prompt-item">
              <div class="prompt-item-top">
                <span class="prompt-q">${idx + 1}. ${pr.q}</span>
                <button class="btn-tts" data-tts="${escapeAttr(pr.q)}">Nghe hỏi</button>
              </div>
              <button class="sample-toggle" data-toggle-sample>Xem gợi ý trả lời</button>
              <div class="prompt-sample">${pr.a}</div>
            </div>
          `).join("")}
        </div>
      `}

      ${renderRecorderAndNotes(savedNote, isDone)}
    `;
  }

  function renderRecorderAndNotes(savedNote, isDone) {
    return `
      <div class="recorder-box">
        <div class="recorder-title">
          <span>Ghi âm tự luyện nói</span>
          <span id="recStatus" style="font-weight: 500; color: var(--text-muted);">${isRecording ? "Đang thu..." : "Sẵn sàng"}</span>
        </div>
        <div class="recorder-controls">
          <button class="btn-rec ${isRecording ? "recording" : ""}" id="btnRecord">
            ${isRecording ? "Dừng ghi âm" : "Bắt đầu ghi âm"}
          </button>
        </div>
        ${lastRecordingUrl ? `<audio class="rec-audio" controls src="${lastRecordingUrl}"></audio>` : `<div id="recAudioSlot"></div>`}
      </div>

      <label class="notes-label" for="notesArea">Ghi chú ý chính / Từ vựng của bạn</label>
      <textarea class="notes-area" id="notesArea" placeholder="Ghi nhanh câu trả lời hoặc từ khóa...">${escapeHtml(savedNote)}</textarea>

      <div class="practice-check-row">
        <button class="btn-primary" id="btnMarkPartDone" style="width:100%; opacity: ${isDone ? "0.78" : "1"};">
          ${isDone ? "Đã đánh dấu hoàn thành phần này ✓" : "Đánh dấu đã luyện xong phần này"}
        </button>
        <p class="practice-hint">
          Ghi chú và tiến độ luyện tập được tự động lưu trên trình duyệt của bạn.
        </p>
      </div>
    `;
  }

  function bindWorkspaceEvents(parts, pages, currentPage, noteKey) {
    const main = document.getElementById("mainContent");

    // Part menu
    main.querySelectorAll(".part-item").forEach(btn => {
      btn.addEventListener("click", () => {
        state.partId = btn.dataset.part;
        state.activePageIdx = 0;
        renderPracticeWorkspace();
      });
    });

    // Page tabs
    main.querySelectorAll(".page-tab").forEach(btn => {
      btn.addEventListener("click", () => {
        state.activePageIdx = parseInt(btn.dataset.pageIdx, 10);
        renderPracticeWorkspace();
      });
    });

    // Prev / Next part
    const curIdx = parts.findIndex(p => p.id === state.partId);
    const btnPrev = document.getElementById("btnPrevPart");
    const btnNext = document.getElementById("btnNextPart");
    btnPrev.disabled = curIdx <= 0;
    btnNext.disabled = curIdx >= parts.length - 1;
    btnPrev.addEventListener("click", () => {
      if (curIdx > 0) {
        state.partId = parts[curIdx - 1].id;
        state.activePageIdx = 0;
        renderPracticeWorkspace();
      }
    });
    btnNext.addEventListener("click", () => {
      if (curIdx < parts.length - 1) {
        state.partId = parts[curIdx + 1].id;
        state.activePageIdx = 0;
        renderPracticeWorkspace();
      }
    });

    // Zoom
    document.getElementById("btnZoomPage").addEventListener("click", () => {
      openZoom(currentPage.img, currentPage.label);
    });

    // Annotation tools
    main.querySelectorAll(".tool-btn[data-tool]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.drawTool = btn.dataset.tool;
        main.querySelectorAll(".tool-btn[data-tool]").forEach(b => b.classList.toggle("active", b === btn));
        document.getElementById("toolHint").textContent = getToolHintText();
        setupCanvasCursor();
      });
    });

    // Role switcher
    main.querySelectorAll(".role-tab").forEach(btn => {
      btn.addEventListener("click", () => {
        state.role = btn.dataset.role;
        // Auto-switch page tab to match role (A -> 0, B -> 1)
        if (pages.length >= 2) {
          state.activePageIdx = state.role === "A" ? 0 : 1;
        }
        renderPracticeWorkspace();
      });
    });

    // Sample toggles
    main.querySelectorAll("[data-toggle-sample]").forEach(btn => {
      btn.addEventListener("click", () => {
        const sample = btn.nextElementSibling;
        const open = sample.classList.toggle("visible");
        btn.textContent = open ? "Ẩn gợi ý" : (state.partId === "part1" ? "Xem gợi ý trả lời" : "Xem câu hỏi mẫu");
      });
    });

    bindTtsButtons(main);

    // Notes
    const notesEl = document.getElementById("notesArea");
    if (notesEl) {
      notesEl.addEventListener("input", () => {
        state.notes[noteKey] = notesEl.value;
        savePersisted();
      });
    }

    // Mark part done
    const btnDone = document.getElementById("btnMarkPartDone");
    if (btnDone) {
      btnDone.addEventListener("click", () => {
        state.completedParts[noteKey] = !state.completedParts[noteKey];
        savePersisted();
        renderPracticeWorkspace();
      });
    }

    // Recorder
    const btnRec = document.getElementById("btnRecord");
    if (btnRec) {
      btnRec.addEventListener("click", toggleRecording);
    }

    // Canvas drawing setup
    initCanvas(currentPage.img);
  }

  function setupCanvasCursor() {
    const canvas = document.getElementById("drawCanvas");
    if (!canvas) return;
    if (state.drawTool === "select") {
      canvas.style.pointerEvents = "none";
      canvas.style.cursor = "default";
    } else {
      canvas.style.pointerEvents = "auto";
      canvas.style.cursor = state.drawTool === "eraser" ? "cell" : "crosshair";
    }
  }

  function initCanvas(drawKey) {
    const img = document.getElementById("pageImg");
    const canvas = document.getElementById("drawCanvas");
    if (!img || !canvas) return;

    const syncSize = () => {
      const rect = img.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      canvas.width = rect.width;
      canvas.height = rect.height;
      const ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (state.drawings[drawKey]) {
        const savedImg = new Image();
        savedImg.onload = () => ctx.drawImage(savedImg, 0, 0, canvas.width, canvas.height);
        savedImg.src = state.drawings[drawKey];
      }
    };

    if (img.complete) syncSize();
    else img.onload = syncSize;

    setupCanvasCursor();

    let drawing = false;
    let startX = 0;
    let startY = 0;
    let snapshot = null;

    const getPos = (e) => {
      const r = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return { x: clientX - r.left, y: clientY - r.top };
    };

    const startDraw = (e) => {
      if (state.drawTool === "select") return;
      e.preventDefault();
      drawing = true;
      const pos = getPos(e);
      startX = pos.x;
      startY = pos.y;
      const ctx = canvas.getContext("2d");
      if (state.drawTool === "underline") {
        snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
      } else {
        ctx.beginPath();
        ctx.moveTo(pos.x, pos.y);
      }
    };

    const moveDraw = (e) => {
      if (!drawing) return;
      e.preventDefault();
      const pos = getPos(e);
      const ctx = canvas.getContext("2d");
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      if (state.drawTool === "underline") {
        if (snapshot) ctx.putImageData(snapshot, 0, 0);
        ctx.globalCompositeOperation = "source-over";
        ctx.strokeStyle = "rgba(27, 77, 62, 0.85)";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(pos.x, startY);
        ctx.stroke();
      } else if (state.drawTool === "highlight") {
        ctx.globalCompositeOperation = "source-over";
        ctx.strokeStyle = "rgba(250, 219, 67, 0.38)";
        ctx.lineWidth = 16;
        ctx.lineTo(pos.x, pos.y);
        ctx.stroke();
      } else if (state.drawTool === "pen") {
        ctx.globalCompositeOperation = "source-over";
        ctx.strokeStyle = "#c53030";
        ctx.lineWidth = 2.5;
        ctx.lineTo(pos.x, pos.y);
        ctx.stroke();
      } else if (state.drawTool === "eraser") {
        ctx.globalCompositeOperation = "destination-out";
        ctx.lineWidth = 18;
        ctx.lineTo(pos.x, pos.y);
        ctx.stroke();
      }
    };

    const endDraw = () => {
      if (!drawing) return;
      drawing = false;
      const ctx = canvas.getContext("2d");
      ctx.globalCompositeOperation = "source-over";
      state.drawings[drawKey] = canvas.toDataURL("image/png");
      savePersisted();
    };

    canvas.addEventListener("mousedown", startDraw);
    canvas.addEventListener("mousemove", moveDraw);
    window.addEventListener("mouseup", endDraw);
    canvas.addEventListener("touchstart", startDraw, { passive: false });
    canvas.addEventListener("touchmove", moveDraw, { passive: false });
    window.addEventListener("touchend", endDraw);

    const btnClear = document.getElementById("btnClearDraw");
    if (btnClear) {
      btnClear.addEventListener("click", () => {
        const ctx = canvas.getContext("2d");
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        delete state.drawings[drawKey];
        savePersisted();
      });
    }
  }

  async function toggleRecording() {
    const statusEl = document.getElementById("recStatus");
    const btnRec = document.getElementById("btnRecord");
    if (isRecording && mediaRecorder) {
      mediaRecorder.stop();
      isRecording = false;
      if (btnRec) {
        btnRec.classList.remove("recording");
        btnRec.textContent = "Bắt đầu ghi âm";
      }
      if (statusEl) statusEl.textContent = "Đã ghi âm";
      return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      alert("Trình duyệt không hỗ trợ ghi âm microphone.");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioChunks = [];
      mediaRecorder = new MediaRecorder(stream);
      mediaRecorder.ondataavailable = e => {
        if (e.data.size > 0) audioChunks.push(e.data);
      };
      mediaRecorder.onstop = () => {
        const blob = new Blob(audioChunks, { type: "audio/webm" });
        if (lastRecordingUrl) URL.revokeObjectURL(lastRecordingUrl);
        lastRecordingUrl = URL.createObjectURL(blob);
        stream.getTracks().forEach(t => t.stop());
        const slot = document.getElementById("recAudioSlot");
        if (slot) {
          slot.innerHTML = `<audio class="rec-audio" controls src="${lastRecordingUrl}"></audio>`;
        } else {
          const existing = document.querySelector(".rec-audio");
          if (existing) existing.src = lastRecordingUrl;
        }
      };
      mediaRecorder.start();
      isRecording = true;
      if (btnRec) {
        btnRec.classList.add("recording");
        btnRec.textContent = "Dừng ghi âm";
      }
      if (statusEl) statusEl.textContent = "Đang thu âm...";
    } catch (err) {
      alert("Không thể truy cập microphone. Vui lòng cấp quyền micro cho trình duyệt.");
    }
  }

  function bindTtsButtons(root) {
    root.querySelectorAll("[data-tts]").forEach(btn => {
      btn.addEventListener("click", () => speakText(btn.dataset.tts));
    });
  }

  function openZoom(src, title) {
    document.getElementById("zoomImg").src = src;
    document.getElementById("zoomTitle").textContent = title || "Trang gốc";
    document.getElementById("zoomModal").classList.add("open");
  }

  function closeZoom() {
    document.getElementById("zoomModal").classList.remove("open");
  }

  function escapeAttr(str) {
    return String(str).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function escapeHtml(str) {
    return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function renderMain() {
    if (state.mode === "guide") renderGuideMode();
    else if (state.mode === "allpages") renderAllPagesMode();
    else renderPracticeWorkspace();
  }

  function renderAll() {
    renderBooks();
    renderTests();
    renderModePills();
    updateTimerUI();
    renderMain();
  }

  function init() {
    loadPersisted();

    document.querySelectorAll("#modePills .mode-pill").forEach(btn => {
      btn.addEventListener("click", () => {
        state.mode = btn.dataset.mode;
        renderModePills();
        renderMain();
      });
    });

    document.getElementById("btnResetTest").addEventListener("click", () => {
      const book = getCurrentBook();
      const test = getCurrentTest();
      ["part1", "task1", "task2", "frames"].forEach(pid => {
        const k = `${book.id}_${test.id}_${pid}`;
        delete state.notes[k];
        delete state.completedParts[k];
      });
      resetTimer();
      savePersisted();
      renderMain();
    });

    document.getElementById("btnTimerToggle").addEventListener("click", toggleTimer);
    document.getElementById("btnFinishTest").addEventListener("click", () => {
      clearInterval(timerInterval);
      state.timerRunning = false;
      state.timerFinished = true;
      updateTimerUI();
    });

    document.getElementById("btnCloseZoom").addEventListener("click", closeZoom);
    document.getElementById("zoomModal").addEventListener("click", (e) => {
      if (e.target.id === "zoomModal") closeZoom();
    });

    renderAll();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
