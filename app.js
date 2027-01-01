(function () {
  "use strict";

  const STORAGE_KEY = "kifayat21_state_v1";
  const SUBJECTS = window.SUBJECTS || {};
  const SUBJECT_KEYS = Object.keys(SUBJECTS);

  let CHAPTERS = [];
  let QUESTIONS = [];
  let AUTO = [];

  const TYPE_LABELS = {
    tf: "صح وخطأ",
    mcq: "اختيار من متعدد",
    match: "مزاوجة (قرن)",
    calc: "مسألة حسابية",
    essay: "علل / سؤال مقالي"
  };

  const OPTION_LETTERS = ["A", "B", "C", "D", "E", "F", "G", "H", "I"];

  const defaultState = {
    theme: "light",
    simQuality: "high",
    activeSubject: SUBJECT_KEYS[0] || "kifayat",
    studiedChapters: [],
    answeredPractice: {},
    bookmarks: [],
    examHistory: []
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const p = JSON.parse(raw);
      return {
        ...defaultState,
        ...p,
        simQuality: ["high", "medium", "low"].includes(p.simQuality) ? p.simQuality : "high",
        studiedChapters: Array.isArray(p.studiedChapters) ? p.studiedChapters : [],
        answeredPractice: p.answeredPractice && typeof p.answeredPractice === "object" ? p.answeredPractice : {},
        bookmarks: Array.isArray(p.bookmarks) ? p.bookmarks : [],
        examHistory: Array.isArray(p.examHistory) ? p.examHistory : []
      };
    } catch {
      return { ...defaultState };
    }
  }

  let state = loadState();
  function syncSubject() {
    const subj = SUBJECTS[state.activeSubject] || SUBJECTS[SUBJECT_KEYS[0]];
    if (!subj) return;
    state.activeSubject = subj.id;
    CHAPTERS = subj.chapters || [];
    QUESTIONS = subj.questions || [];
    AUTO = QUESTIONS.filter((q) => q.type !== "essay");
    document.title = "مراجعة الدروس للاختبارات النهائية";
    const sbName = document.getElementById("sidebarBrandName");
    const sbSub = document.getElementById("sidebarBrandSub");
    const mobName = document.getElementById("mobileSubjectName");
    const sel = document.getElementById("subjectSelect");
    if (sbName) sbName.textContent = subj.name;
    if (sbSub) sbSub.textContent = subj.subtitle || "ثاني ثانوي · أوراق العمل";
    if (mobName) mobName.textContent = subj.name;
    if (sel && sel.value !== subj.id) sel.value = subj.id;
  }
  syncSubject();

  function qKey(id) {
    return state.activeSubject + ":" + id;
  }
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { /* ignore */ }
  }

  // Runtime UI state
  let currentView = "overview";
  let studyChapterId = 1;
  let studyLessonIndex = 0;
  let studyMobileSection = "explain"; // "explain" | "laws" | "quiz"
  let practiceFiltersOpen = false;
  let lessonQuizCache = {}; // { "subj:ch:idx": { questions, answers, optionOrders } }
  let lessonQuizSession = null;
  let sourceTool = "scroll"; // "scroll" | "pen" | "highlight" | "eraser"
  let sourceColor = "#dc2626";
  let sourceWidth = 3;
  let activeSourceItemIdx = 0;
  let practiceOrderCache = {}; // { filterKey: [qId, ...] }
  let lessonQuizSeen = {}; // { "subj:ch:idx": Set(ids) }
  let activeSimId = "vsepr";
  let simParams = { molecule: "CH4", level: 3, strike: 0, temp: 300, volume: 1.0, freq: 2.0, angle: 45, speed: 18 };
  let flashcardChapterId = 1;
  let flashcardIndex = 0;
  let flashcardFlipped = false;

  let practiceChapterFilter = "all";
  let practiceWorksheetFilter = "all";
  let practiceTypeFilter = "all";
  let practiceIndex = 0;
  const essayRevealed = new Set();

  let unitExamChapter = "1";
  let finalExamSelectedCount = 40;
  let finalExamInstantFeedback = false;
  let examSession = null;
  let lastExamKeys = new Set();

  const appRoot = document.getElementById("appRoot");
  const sidebar = document.getElementById("sidebar");
  const sidebarBackdrop = document.getElementById("sidebarBackdrop");

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme === "dark" ? "dark" : "light");
  }
  function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyTheme();
    if (currentView === "sim3d") render();
  }

  function formatTime(totalSeconds) {
    const t = Math.max(0, totalSeconds);
    const h = Math.floor(t / 3600);
    const m = Math.floor((t % 3600) / 60);
    const s = t % 60;
    const mm = String(m).padStart(2, "0");
    const ss = String(s).padStart(2, "0");
    return h > 0 ? h + ":" + mm + ":" + ss : mm + ":" + ss;
  }

  function getChapterById(id) {
    return CHAPTERS.find((c) => c.id === Number(id)) || CHAPTERS[0];
  }

  function ratio(a, b) {
    return '<bdi dir="ltr" class="mono-num">' + a + " / " + b + "</bdi>";
  }

  const mobileSheet = document.getElementById("mobileSheet");
  const mobileSheetBackdrop = document.getElementById("mobileSheetBackdrop");

  function closeMobileSheet() {
    if (!mobileSheet || !mobileSheetBackdrop) return;
    mobileSheet.classList.remove("is-open");
    mobileSheet.setAttribute("aria-hidden", "true");
    mobileSheetBackdrop.classList.remove("is-open");
  }

  function openMobileSheet(mode) {
    if (!mobileSheet || !mobileSheetBackdrop) return;
    let html = "";

    if (mode === "subjects") {
      const rows = SUBJECT_KEYS.map((k) => {
        const s = SUBJECTS[k];
        const isActive = s.id === state.activeSubject;
        const meta = s.questions.length ? s.questions.length + " سؤالاً" : "محاكاة 3D";
        return `
          <button type="button" class="sheet-row ${isActive ? "is-active" : ""}" data-sheet-subject="${s.id}">
            <div class="sheet-row-start">
              <span class="brand-mark" aria-hidden="true" style="width: 6px; height: 22px; border-radius: 3px; opacity: ${isActive ? "1" : "0.25"};"></span>
              <div class="sheet-row-text">
                <span class="sheet-row-title">${s.name}</span>
                <span class="sheet-row-sub">${s.subtitle || "ثاني ثانوي"}</span>
              </div>
            </div>
            <span class="sheet-row-meta mono-num">${meta}</span>
          </button>
        `;
      }).join("");
      html = `
        <div class="sheet-handle" aria-hidden="true"></div>
        <div class="sheet-header">
          <h2 class="sheet-title">اختيار المادة الدراسية</h2>
          <button type="button" class="icon-btn" id="closeSheetBtn" aria-label="إغلاق">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>
        <div class="sheet-list">${rows}</div>
      `;
    } else if (mode === "more") {
      const hasSim = state.activeSubject === "chemistry" || state.activeSubject === "physics";
      const simRow = hasSim ? `
        <button type="button" class="sheet-row ${currentView === "sim3d" ? "is-active" : ""}" data-sheet-view="sim3d">
          <div class="sheet-row-start">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path>
            </svg>
            <div class="sheet-row-text">
              <span class="sheet-row-title">مختبر المحاكاة 3D</span>
              <span class="sheet-row-sub">تجارب بصرية تفاعلية للمادة</span>
            </div>
          </div>
        </button>` : "";
      html = `
        <div class="sheet-handle" aria-hidden="true"></div>
        <div class="sheet-header">
          <h2 class="sheet-title">أدوات الدراسة</h2>
          <button type="button" class="icon-btn" id="closeSheetBtn" aria-label="إغلاق">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>
        <div class="sheet-list">
          <button type="button" class="sheet-row ${currentView === "flashcards" ? "is-active" : ""}" data-sheet-view="flashcards">
            <div class="sheet-row-start">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="2" y="5" width="20" height="14" rx="2"></rect><path d="M2 10h20"></path>
              </svg>
              <div class="sheet-row-text">
                <span class="sheet-row-title">بطاقات المصطلحات</span>
                <span class="sheet-row-sub">مراجعة سريعة بالتمرير والقلب</span>
              </div>
            </div>
          </button>
          <button type="button" class="sheet-row ${currentView === "source" ? "is-active" : ""}" data-sheet-view="source">
            <div class="sheet-row-start">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path><polyline points="14 2 14 8 20 8"></polyline>
              </svg>
              <div class="sheet-row-text">
                <span class="sheet-row-title">المصدر الأصلي</span>
                <span class="sheet-row-sub">تصفح ملفات PDF والصور مع القلم</span>
              </div>
            </div>
          </button>
          <button type="button" class="sheet-row ${currentView === "bookmarks" ? "is-active" : ""}" data-sheet-view="bookmarks">
            <div class="sheet-row-start">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"></path>
              </svg>
              <div class="sheet-row-text">
                <span class="sheet-row-title">أسئلة للمراجعة</span>
                <span class="sheet-row-sub">الأسئلة المحفوظة مع التعليل</span>
              </div>
            </div>
            <span class="sheet-row-meta mono-num">${state.bookmarks.length}</span>
          </button>
          ${simRow}
        </div>
      `;
    } else if (mode === "examNav" && examSession && examSession.phase === "active") {
      const answeredTotal = Object.keys(examSession.answers).length;
      const dots = examSession.questions.map((item, i) => {
        let cls = "nav-dot";
        if (i === examSession.currentIndex) cls += " is-current";
        if (examSession.answers[item.id] !== undefined) cls += " is-answered";
        if (examSession.flagged[item.id]) cls += " is-flagged";
        return `<button type="button" class="${cls}" data-sheet-jump="${i}">${i + 1}</button>`;
      }).join("");
      html = `
        <div class="sheet-handle" aria-hidden="true"></div>
        <div class="sheet-header">
          <h2 class="sheet-title">الأسئلة (${ratio(answeredTotal, examSession.questions.length)})</h2>
          <button type="button" class="icon-btn" id="closeSheetBtn" aria-label="إغلاق">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>
        <div class="navigator-grid" style="max-height: 55vh;">${dots}</div>
      `;
    }

    mobileSheet.innerHTML = html;
    mobileSheet.classList.add("is-open");
    mobileSheet.setAttribute("aria-hidden", "false");
    mobileSheetBackdrop.classList.add("is-open");

    const closeBtn = document.getElementById("closeSheetBtn");
    if (closeBtn) closeBtn.addEventListener("click", closeMobileSheet);
    mobileSheet.querySelectorAll("[data-sheet-subject]").forEach((btn) => btn.addEventListener("click", () => {
      closeMobileSheet();
      switchSubject(btn.dataset.sheetSubject);
    }));
    mobileSheet.querySelectorAll("[data-sheet-view]").forEach((btn) => btn.addEventListener("click", () => {
      closeMobileSheet();
      setView(btn.dataset.sheetView);
    }));
    mobileSheet.querySelectorAll("[data-sheet-jump]").forEach((btn) => btn.addEventListener("click", () => {
      if (examSession) {
        examSession.currentIndex = Number(btn.dataset.sheetJump);
        closeMobileSheet();
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }));
  }

  function updateSidebarMetrics() {
    const badge = document.getElementById("bookmarksCountBadge");
    if (badge) badge.textContent = String(state.bookmarks.length);

    const studiedRatio = CHAPTERS.length ? state.studiedChapters.length / CHAPTERS.length : 0;
    const answeredCount = Object.keys(state.answeredPractice).length;
    const practiceRatio = QUESTIONS.length ? Math.min(1, answeredCount / QUESTIONS.length) : 0;
    const readiness = Math.round((studiedRatio * 0.3 + practiceRatio * 0.7) * 100);

    const textEl = document.getElementById("overallReadinessText");
    const barEl = document.getElementById("overallReadinessBar");
    const mobTextEl = document.getElementById("mobileReadinessText");
    if (textEl) textEl.textContent = readiness + "%";
    if (mobTextEl) mobTextEl.textContent = readiness + "%";
    if (barEl) barEl.style.width = readiness + "%";

    document.querySelectorAll(".nav-item[data-view]").forEach((btn) => {
      if (btn.dataset.view === "sim3d") {
        const hasSim = state.activeSubject === "chemistry" || state.activeSubject === "physics";
        btn.style.display = hasSim ? "" : "none";
      }
      btn.classList.toggle("is-active", btn.dataset.view === currentView);
    });

    const isMoreView = ["flashcards", "source", "bookmarks", "sim3d"].includes(currentView);
    document.querySelectorAll(".mobile-tab-btn[data-mobile-nav]").forEach((btn) => {
      const nav = btn.dataset.mobileNav;
      btn.classList.toggle("is-active", nav === "more" ? isMoreView : nav === currentView);
    });

    const mobBadge = document.getElementById("mobileMoreBadge");
    if (mobBadge) {
      if (state.bookmarks.length > 0) {
        mobBadge.textContent = String(state.bookmarks.length);
        mobBadge.hidden = false;
      } else {
        mobBadge.hidden = true;
      }
    }
  }

  function switchSubject(subjId) {
    if (!subjId || subjId === state.activeSubject) return;
    if (examSession && examSession.phase === "active") {
      if (!window.confirm("لديك اختبار قيد التقدم. هل تريد الخروج وتبديل المادة؟")) {
        const sel = document.getElementById("subjectSelect");
        if (sel) sel.value = state.activeSubject;
        return;
      }
      clearExamTimer();
    }
    state.activeSubject = subjId;
    saveState();
    syncSubject();
    studyChapterId = CHAPTERS[0] ? CHAPTERS[0].id : 1;
    studyLessonIndex = 0;
    studyMobileSection = "explain";
    flashcardChapterId = studyChapterId;
    flashcardIndex = 0;
    flashcardFlipped = false;
    practiceChapterFilter = "all";
    practiceWorksheetFilter = "all";
    practiceTypeFilter = "all";
    practiceFiltersOpen = false;
    practiceIndex = 0;
    activeSourceItemIdx = 0;
    practiceOrderCache = {};
    unitExamChapter = String(studyChapterId);
    examSession = null;
    closeLessonQuizModal();
    applyTheme();
    render();
    window.scrollTo(0, 0);
  }

  function setView(viewName) {
    if (examSession && examSession.phase === "active" && viewName !== "exam") {
      if (!window.confirm("لديك اختبار قيد التقدم. هل تريد الخروج وإلغاء الاختبار الحالي؟")) return;
      clearExamTimer();
      examSession = null;
    }
    currentView = viewName;
    closeMobileSidebar();
    closeMobileSheet();
    closeLessonQuizModal();
    applyTheme();
  render();
    window.scrollTo(0, 0);
  }

  function openMobileSidebar() {
    sidebar.classList.add("is-open");
    sidebarBackdrop.classList.add("is-open");
  }
  function closeMobileSidebar() {
    sidebar.classList.remove("is-open");
    sidebarBackdrop.classList.remove("is-open");
  }

  function toggleBookmark(qId) {
    const idx = state.bookmarks.indexOf(qId);
    if (idx === -1) state.bookmarks.push(qId);
    else state.bookmarks.splice(idx, 1);
    saveState();
    updateSidebarMetrics();
  }

  function worksheetsForChapter(ch) {
    const set = new Map();
    QUESTIONS.forEach((q) => {
      if (ch === "all" || q.chapter === Number(ch)) set.set(q.ws, q.worksheet);
    });
    return Array.from(set.entries()).sort((a, b) => a[0] - b[0]);
  }

  function getPracticeFilterKey() {
    return state.activeSubject + "|" + practiceChapterFilter + "|" + practiceWorksheetFilter + "|" + practiceTypeFilter;
  }

  function getPracticeQuestions() {
    const filtered = QUESTIONS.filter((q) => {
      const c = practiceChapterFilter === "all" || q.chapter === Number(practiceChapterFilter);
      const w = practiceWorksheetFilter === "all" || q.ws === Number(practiceWorksheetFilter);
      const t = practiceTypeFilter === "all" || q.type === practiceTypeFilter;
      return c && w && t;
    });
    const key = getPracticeFilterKey();
    if (!practiceOrderCache[key]) {
      practiceOrderCache[key] = shuffleArray(filtered.map((q) => q.id));
    }
    const byId = new Map(filtered.map((q) => [q.id, q]));
    const ordered = [];
    const seen = new Set();
    practiceOrderCache[key].forEach((id) => {
      if (byId.has(id)) { ordered.push(byId.get(id)); seen.add(id); }
    });
    filtered.forEach((q) => {
      if (!seen.has(q.id)) ordered.push(q);
    });
    return ordered;
  }

  function clearExamTimer() {
    if (examSession && examSession.timerId) {
      clearInterval(examSession.timerId);
      examSession.timerId = null;
    }
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // ترتيب عشوائي لمواقع الخيارات في التدريب والاختبار (باستثناء صح/خطأ)
  const practiceOptionOrders = new Map();
  function getOptionOrder(q, sessionOrders) {
    const n = q.options ? q.options.length : 0;
    const base = Array.from({ length: n }, (_, i) => i);
    if (q.type === "tf" || n <= 1) return base;
    if (sessionOrders) {
      if (!sessionOrders[q.id]) sessionOrders[q.id] = shuffleArray(base);
      return sessionOrders[q.id];
    }
    const key = qKey(q.id);
    if (!practiceOptionOrders.has(key)) practiceOptionOrders.set(key, shuffleArray(base));
    return practiceOptionOrders.get(key);
  }

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function makeNumOptions(correctVal, wrongVals, fmt) {
    const format = fmt || ((v) => '<bdi dir="ltr">' + v + "</bdi>");
    const used = new Set([String(correctVal)]);
    const opts = [format(correctVal)];
    for (let i = 0; i < wrongVals.length && opts.length < 4; i++) {
      const k = String(wrongVals[i]);
      if (!used.has(k)) {
        used.add(k);
        opts.push(format(wrongVals[i]));
      }
    }
    let step = 1;
    while (opts.length < 4) {
      const cand = Number(correctVal) + step;
      if (!used.has(String(cand))) {
        used.add(String(cand));
        opts.push(format(cand));
      }
      step += 1;
    }
    return opts;
  }

  // توليد مسائل حسابية عشوائية لتطبيق القوانين فقط في (الرياضيات، الفيزياء، ومسائل الكيمياء الحسابية فقط)
  // الكفايات والأحياء والإنجليزي والأسئلة النظرية في الكيمياء تعتمد حصراً على المصدر دون أي توليد
  function buildLawMathPractice(chapterFilterId, lessonIdxFilter) {
    const subj = state.activeSubject;
    if (subj !== "math" && subj !== "chemistry" && subj !== "physics") return [];

    const out = [];
    const wantCh = chapterFilterId !== null && chapterFilterId !== undefined ? Number(chapterFilterId) : null;
    const wantLesson = lessonIdxFilter !== null && lessonIdxFilter !== undefined ? Number(lessonIdxFilter) : null;
    let seq = 1;

    function pushCalc(chapter, lessonIdx, label, question, opts, explanation) {
      if (wantCh !== null && chapter !== wantCh) return;
      if (wantLesson !== null && lessonIdx !== wantLesson) return;
      out.push({
        id: "law_" + subj + "_" + chapter + "_" + lessonIdx + "_" + (seq++) + "_" + randInt(100, 999),
        chapter,
        ws: chapter,
        type: "calc",
        worksheet: label + " · تمرين تطبيقي عشوائي",
        instruction: "طبّق القانون لحل المسألة التالية:",
        question,
        options: opts,
        correct: 0,
        explanation
      });
    }

    if (subj === "math") {
      // Ch1 L0: النظير الجمعي والضربي
      for (let i = 0; i < 2; i++) {
        const a = randInt(3, 19);
        const sign = i === 0 ? -1 : 1;
        const val = a * sign;
        pushCalc(1, 0, "1-1 خصائص الأعداد الحقيقية",
          "ما النظير الجمعي للعدد <bdi dir=\"ltr\">" + val + "</bdi>؟",
          makeNumOptions(-val, [val, val === 0 ? 1 : -val + 2, -val - 1]),
          "النظير الجمعي يغير الإشارة بحيث يكون المجموع صفراً: <bdi dir=\"ltr\">" + val + " + (" + (-val) + ") = 0</bdi>.");
      }
      {
        const p = randInt(2, 7);
        const q = randInt(p + 1, 11);
        pushCalc(1, 0, "1-1 خصائص الأعداد الحقيقية",
          "ما النظير الضربي للكسر <bdi dir=\"ltr\">" + p + "/" + q + "</bdi>؟",
          [
            "<bdi dir=\"ltr\">" + q + "/" + p + "</bdi>",
            "<bdi dir=\"ltr\">-" + p + "/" + q + "</bdi>",
            "<bdi dir=\"ltr\">-" + q + "/" + p + "</bdi>",
            "<bdi dir=\"ltr\">" + p + "/" + (q + 1) + "</bdi>"
          ],
          "النظير الضربي للكسر هو مقلوبه مع بقاء الإشارة كما هي: <bdi dir=\"ltr\">" + q + "/" + p + "</bdi>.");
      }
      // Ch1 L1: قيمة دالة
      for (let i = 0; i < 2; i++) {
        const a = randInt(2, 6);
        const b = randInt(1, 9);
        const x = randInt(-3, 5);
        const ans = a * x + b;
        pushCalc(1, 1, "1-2 العلاقات والدوال",
          "إذا كانت <bdi dir=\"ltr\">f(x) = " + a + "x + " + b + "</bdi>، فما قيمة <bdi dir=\"ltr\">f(" + x + ")</bdi>؟",
          makeNumOptions(ans, [a * x - b, ans + a, ans - b]),
          "بالتعويض المباشر: <bdi dir=\"ltr\">f(" + x + ") = " + a + "(" + x + ") + " + b + " = " + ans + "</bdi>.");
      }
      // Ch1 L2: دالة القيمة المطلقة وأكبر عدد صحيح
      {
        const a = randInt(2, 5);
        const b = randInt(6, 15);
        const x = randInt(1, 4);
        const inside = a * x - b;
        const ans = Math.abs(inside);
        pushCalc(1, 2, "1-3 دوال خاصة",
          "ما قيمة <bdi dir=\"ltr\">f(" + x + ")</bdi> للدالة <bdi dir=\"ltr\">f(x) = |" + a + "x - " + b + "|</bdi>؟",
          makeNumOptions(ans, [inside < 0 ? inside : -ans, ans + 2, Math.abs(a * x + b)]),
          "نحسب ما داخل القيمة المطلقة <bdi dir=\"ltr\">" + inside + "</bdi> ثم نأخذ قيمته الموجبة ← <bdi dir=\"ltr\">" + ans + "</bdi>.");
      }
      {
        const n = randInt(-6, -1);
        const dec = randInt(1, 9);
        const valStr = n + "." + dec;
        const ans = n - 1;
        pushCalc(1, 2, "1-3 دوال خاصة",
          "ما قيمة دالة أكبر عدد صحيح <bdi dir=\"ltr\">⟦" + valStr + "⟧</bdi>؟",
          makeNumOptions(ans, [n, n + 1, ans - 1]),
          "دالة أكبر عدد صحيح تعيد أكبر عدد صحيح أقل من أو يساوي العدد؛ وبما أن العدد سالب فإن <bdi dir=\"ltr\">⟦" + valStr + "⟧ = " + ans + "</bdi>.");
      }
      // Ch2 L0: تحديد موقع عنصر في مصفوفة (مثل m₂₃) + رتبة المصفوفة
      for (let i = 0; i < 2; i++) {
        const rows = 3;
        const cols = i === 0 ? 3 : 4;
        const poolVals = shuffleArray([-9, -7, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 14]);
        const grid = [];
        let pIdx = 0;
        for (let r = 0; r < rows; r++) {
          const rowArr = [];
          for (let c = 0; c < cols; c++) rowArr.push(poolVals[pIdx++]);
          grid.push(rowArr);
        }
        const pairs = [];
        for (let r = 1; r <= rows; r++) {
          for (let c = 1; c <= cols; c++) {
            if (r !== c) pairs.push([r, c]);
          }
        }
        const [ri, ci] = pairs[randInt(0, pairs.length - 1)];
        const ans = grid[ri - 1][ci - 1];
        const wrongs = [];
        if (ci <= rows && ri <= cols) wrongs.push(grid[ci - 1][ri - 1]);
        wrongs.push(grid[ri - 1][(ci % cols)]);
        wrongs.push(grid[(ri % rows)][ci - 1]);
        const matStr = grid.map((row) => row.join("  ")).join(" ; ");
        const sym = i === 0 ? "M" : "A";
        const lowSym = sym.toLowerCase();
        pushCalc(2, 0, "2-1 مقدمة في المصفوفات",
          "في المصفوفة <bdi dir=\"ltr\">" + sym + " = [" + matStr + "]</bdi>، ما قيمة العنصر <bdi dir=\"ltr\">" + lowSym + "_" + ri + ci + "</bdi>؟",
          makeNumOptions(ans, wrongs),
          "العنصر <bdi dir=\"ltr\">" + lowSym + "_" + ri + ci + "</bdi> يقع في الصف " + ri + " والعمود " + ci + "، وقيمته تساوي <bdi dir=\"ltr\">" + ans + "</bdi>.");
      }
      {
        const shapes = [[2, 3], [3, 2], [2, 4], [3, 4], [4, 2]];
        const [rows, cols] = shapes[randInt(0, shapes.length - 1)];
        const grid = [];
        for (let r = 0; r < rows; r++) {
          const rowArr = [];
          for (let c = 0; c < cols; c++) rowArr.push(randInt(-6, 9));
          grid.push(rowArr);
        }
        const matStr = grid.map((row) => row.join("  ")).join(" ; ");
        pushCalc(2, 0, "2-1 مقدمة في المصفوفات",
          "ما رتبة المصفوفة <bdi dir=\"ltr\">[" + matStr + "]</bdi>؟",
          [
            "<bdi dir=\"ltr\">" + rows + " × " + cols + "</bdi>",
            "<bdi dir=\"ltr\">" + cols + " × " + rows + "</bdi>",
            "<bdi dir=\"ltr\">" + rows + " × " + rows + "</bdi>",
            "<bdi dir=\"ltr\">" + (rows * cols) + " × 1</bdi>"
          ],
          "تتكون المصفوفة من " + rows + " صفوف و " + cols + " أعمدة، لذا رتبتها هي <bdi dir=\"ltr\">" + rows + " × " + cols + "</bdi>.");
      }
      // Ch2 L2: رتبة حاصل ضرب مصفوفتين
      {
        const dims = shuffleArray([2, 3, 4, 5, 6]);
        const m = dims[0];
        const r = dims[1];
        const n = dims[2];
        pushCalc(2, 2, "2-3 ضرب المصفوفات",
          "إذا كانت رتبة المصفوفة <bdi dir=\"ltr\">A</bdi> هي <bdi dir=\"ltr\">" + m + " × " + r + "</bdi> ورتبة <bdi dir=\"ltr\">B</bdi> هي <bdi dir=\"ltr\">" + r + " × " + n + "</bdi>، فما رتبة <bdi dir=\"ltr\">A · B</bdi>؟",
          [
            "<bdi dir=\"ltr\">" + m + " × " + n + "</bdi>",
            "<bdi dir=\"ltr\">" + n + " × " + m + "</bdi>",
            "<bdi dir=\"ltr\">" + r + " × " + r + "</bdi>",
            "<bdi dir=\"ltr\">" + m + " × " + r + "</bdi>"
          ],
          "بما أن عدد أعمدة الأولى يساوي عدد صفوف الثانية (<bdi dir=\"ltr\">" + r + "</bdi>)، فإن رتبة الناتج هي <bdi dir=\"ltr\">" + m + " × " + n + "</bdi>.");
      }
      // Ch2 L3: محددة مصفوفة 2×2
      for (let i = 0; i < 2; i++) {
        const a = randInt(2, 7);
        const b = randInt(1, 6);
        const c = randInt(1, 6);
        const d = randInt(2, 7);
        const det = a * d - b * c;
        pushCalc(2, 3, "2-4 المحددات وقاعدة كرامر",
          "ما قيمة المحددة <bdi dir=\"ltr\">|" + a + "  " + b + " ; " + c + "  " + d + "|</bdi>؟",
          makeNumOptions(det, [a * d + b * c, b * c - a * d, a * c - b * d]),
          "قانون المحددة <bdi dir=\"ltr\">2×2</bdi> هو <bdi dir=\"ltr\">ad - bc = (" + a + ")(" + d + ") - (" + b + ")(" + c + ") = " + det + "</bdi>.");
      }
      // Ch3 L0: قوى العدد التخيلي i
      {
        const exp = randInt(14, 45);
        const rem = exp % 4;
        const map = ["1", "i", "-1", "-i"];
        const ans = map[rem];
        const wrongs = map.filter((x) => x !== ans);
        pushCalc(3, 0, "3-1 الأعداد المركبة",
          "ما قيمة <bdi dir=\"ltr\">i^" + exp + "</bdi>؟",
          [ans, wrongs[0], wrongs[1], wrongs[2]].map((x) => "<bdi dir=\"ltr\">" + x + "</bdi>"),
          "نقسم الأس <bdi dir=\"ltr\">" + exp + "</bdi> على 4 فيكون الباقي <bdi dir=\"ltr\">" + rem + "</bdi>، إذن <bdi dir=\"ltr\">i^" + exp + " = i^" + rem + " = " + ans + "</bdi>.");
      }
      // Ch3 L1: المميز b^2 - 4ac
      for (let i = 0; i < 2; i++) {
        const a = randInt(1, 3);
        const b = randInt(2, 8);
        const c = randInt(-3, 5);
        const disc = b * b - 4 * a * c;
        const cSign = c >= 0 ? " + " + c : " - " + Math.abs(c);
        pushCalc(3, 1, "3-2 القانون العام والمميز",
          "ما قيمة المميز للمعادلة <bdi dir=\"ltr\">" + a + "x² + " + b + "x" + cSign + " = 0</bdi>؟",
          makeNumOptions(disc, [b * b + 4 * a * c, b * b - 2 * a * c, disc + 4]),
          "المميز هو <bdi dir=\"ltr\">b² - 4ac = (" + b + ")² - 4(" + a + ")(" + c + ") = " + disc + "</bdi>.");
      }
      // Ch3 L4: نظرية الباقي
      {
        const b = randInt(1, 5);
        const c = randInt(-4, 6);
        const k = randInt(1, 4);
        const rem = k * k + b * k + c;
        const cSign = c >= 0 ? " + " + c : " - " + Math.abs(c);
        pushCalc(3, 4, "3-7 نظريتا الباقي والعوامل",
          "باستخدام نظرية الباقي، ما باقي قسمة <bdi dir=\"ltr\">P(x) = x² + " + b + "x" + cSign + "</bdi> على <bdi dir=\"ltr\">(x - " + k + ")</bdi>؟",
          makeNumOptions(rem, [rem + k, rem - b, k * k - b * k + c]),
          "بحسب نظرية الباقي فإن الباقي يساوي <bdi dir=\"ltr\">P(" + k + ") = " + k + "² + " + b + "(" + k + ")" + cSign + " = " + rem + "</bdi>.");
      }
      // Ch4 L0: تركيب دالتين (f o g)(k)
      for (let i = 0; i < 2; i++) {
        const a = randInt(2, 4);
        const b = randInt(1, 5);
        const c = randInt(1, 3);
        const d = randInt(1, 5);
        const k = randInt(1, 4);
        const gk = c * k + d;
        const ans = a * gk + b;
        pushCalc(4, 0, "4-1 العمليات على الدوال وتركيبها",
          "إذا كانت <bdi dir=\"ltr\">f(x) = " + a + "x + " + b + "</bdi> و <bdi dir=\"ltr\">g(x) = " + c + "x + " + d + "</bdi>، فما قيمة <bdi dir=\"ltr\">(f ∘ g)(" + k + ")</bdi>؟",
          makeNumOptions(ans, [c * (a * k + b) + d, ans + a, gk]),
          "نحسب أولاً <bdi dir=\"ltr\">g(" + k + ") = " + gk + "</bdi> ثم نعوضها في <bdi dir=\"ltr\">f</bdi>: <bdi dir=\"ltr\">f(" + gk + ") = " + a + "(" + gk + ") + " + b + " = " + ans + "</bdi>.");
      }
      // Ch4 L1: الدالة العكسية
      {
        const a = randInt(2, 5);
        const b = randInt(1, 7);
        const y = randInt(2, 6);
        const xVal = a * y + b;
        pushCalc(4, 1, "4-2 العلاقات والدوال العكسية",
          "إذا كانت <bdi dir=\"ltr\">f(x) = " + a + "x + " + b + "</bdi>، فما قيمة <bdi dir=\"ltr\">f⁻¹(" + xVal + ")</bdi>؟",
          makeNumOptions(y, [y + 1, a * xVal + b, Math.max(1, y - 2)]),
          "الدالة العكسية هي <bdi dir=\"ltr\">f⁻¹(x) = (x - " + b + ")/" + a + "</bdi>، وبالتعويض عن <bdi dir=\"ltr\">" + xVal + "</bdi> نحصل على <bdi dir=\"ltr\">" + y + "</bdi>.");
      }
      // Ch4 L3: الأسس النسبية
      {
        const cases = [
          { base: 8, num: 2, den: 3, ans: 4, root: 2 },
          { base: 16, num: 3, den: 4, ans: 8, root: 2 },
          { base: 27, num: 2, den: 3, ans: 9, root: 3 },
          { base: 81, num: 3, den: 4, ans: 27, root: 3 },
          { base: 25, num: 3, den: 2, ans: 125, root: 5 }
        ];
        const pick = cases[randInt(0, cases.length - 1)];
        pushCalc(4, 3, "4-6 الأسس النسبية",
          "ما قيمة العبارة <bdi dir=\"ltr\">" + pick.base + "^(" + pick.num + "/" + pick.den + ")</bdi>؟",
          makeNumOptions(pick.ans, [pick.root, pick.ans * 2, pick.root + pick.num]),
          "نأخذ الجذر من الدرجة <bdi dir=\"ltr\">" + pick.den + "</bdi> للعدد <bdi dir=\"ltr\">" + pick.base + "</bdi> وهو <bdi dir=\"ltr\">" + pick.root + "</bdi>، ثم نرفعه للأس <bdi dir=\"ltr\">" + pick.num + "</bdi> ← <bdi dir=\"ltr\">" + pick.ans + "</bdi>.");
      }
    } else if (subj === "chemistry") {
      // مسائل كيميائية حسابية فقط (القوانين الرياضية في الفصول 1 و 5 و 7)
      // Ch1 L0: c = λ ν
      {
        const freqMult = [1.5, 2, 3, 5, 6][randInt(0, 4)];
        const lam = +(3 / freqMult).toFixed(2);
        pushCalc(1, 0, "قانون سرعة الموجة الكهرومغناطيسية",
          "موجة كهرومغناطيسية ترددها <bdi dir=\"ltr\">" + freqMult + " × 10⁸ Hz</bdi> وسرعة الضوء <bdi dir=\"ltr\">c = 3.00 × 10⁸ m/s</bdi>. احسب طولها الموجي <bdi dir=\"ltr\">λ</bdi>:",
          makeNumOptions(lam, [+(lam * 2).toFixed(2), +(freqMult * 3).toFixed(2), +(lam / 2).toFixed(2)], (v) => '<bdi dir="ltr">' + v + " m</bdi>"),
          "من القانون <bdi dir=\"ltr\">λ = c / ν = (3.00 × 10⁸) / (" + freqMult + " × 10⁸) = " + lam + " m</bdi>.");
      }
      {
        const lamMult = [2, 3, 4, 5, 6][randInt(0, 4)];
        const freq = +(30 / lamMult).toFixed(2);
        pushCalc(1, 0, "قانون سرعة الموجة الكهرومغناطيسية",
          "إذا كان الطول الموجي لموجة <bdi dir=\"ltr\">λ = " + lamMult + " × 10⁻⁷ m</bdi> وسرعة الضوء <bdi dir=\"ltr\">c = 3.0 × 10⁸ m/s</bdi>، فما ترددها <bdi dir=\"ltr\">ν</bdi>؟",
          makeNumOptions(freq, [+(freq / 2).toFixed(2), +(lamMult * 3).toFixed(2), +(freq * 2).toFixed(2)], (v) => '<bdi dir="ltr">' + v + " × 10¹⁴ Hz</bdi>"),
          "من القانون <bdi dir=\"ltr\">ν = c / λ = (3.0 × 10⁸) / (" + lamMult + " × 10⁻⁷) = " + freq + " × 10¹⁴ Hz</bdi>.");
      }
      // Ch5 L0: التركيب النسبي المئوي
      {
        const pairs = [[10, 50, 20], [15, 60, 25], [24, 80, 30], [36, 90, 40], [22, 44, 50], [18, 120, 15]];
        const p = pairs[randInt(0, pairs.length - 1)];
        pushCalc(5, 0, "التركيب النسبي المئوي",
          "عينة مركب كتلتها <bdi dir=\"ltr\">" + p[1] + " g</bdi> تحتوي على <bdi dir=\"ltr\">" + p[0] + " g</bdi> من عنصر ما. ما النسبة المئوية بالكتلة لهذا العنصر؟",
          makeNumOptions(p[2], [100 - p[2], p[2] + 10, Math.max(5, p[2] - 5)], (v) => '<bdi dir="ltr">' + v + "%</bdi>"),
          "النسبة المئوية بالكتلة = <bdi dir=\"ltr\">(" + p[0] + " / " + p[1] + ") × 100 = " + p[2] + "%</bdi>.");
      }
      // Ch5 L1: نسبة المردود المئوي
      {
        const pairs = [[16, 20, 80], [27, 30, 90], [15, 20, 75], [34, 40, 85], [42, 60, 70], [38, 40, 95]];
        const p = pairs[randInt(0, pairs.length - 1)];
        pushCalc(5, 1, "نسبة المردود المئوي",
          "إذا كان الناتج النظري لتفاعل كيميائي <bdi dir=\"ltr\">" + p[1] + " g</bdi> والناتج الفعلي <bdi dir=\"ltr\">" + p[0] + " g</bdi>، فما نسبة المردود المئوي؟",
          makeNumOptions(p[2], [100 - p[2], Math.min(99, p[2] + 5), p[2] - 10], (v) => '<bdi dir="ltr">' + v + "%</bdi>"),
          "نسبة المردود المئوي = <bdi dir=\"ltr\">(الناتج الفعلي / الناتج النظري) × 100 = (" + p[0] + " / " + p[1] + ") × 100 = " + p[2] + "%</bdi>.");
      }
      // Ch7 L0: قانون بويل وقانون شارل
      {
        const p1 = randInt(2, 6);
        const v1 = randInt(2, 6) * 2;
        const p2 = [1, 2, 4][randInt(0, 2)];
        const v2 = +((p1 * v1) / p2).toFixed(1);
        pushCalc(7, 0, "قانون بويل للغازات",
          "غاز حجمه <bdi dir=\"ltr\">" + v1 + " L</bdi> عند ضغط <bdi dir=\"ltr\">" + p1 + " atm</bdi>. ما حجمه الجديد عند ضغط <bdi dir=\"ltr\">" + p2 + " atm</bdi> بثبات درجة الحرارة؟",
          makeNumOptions(v2, [+(v2 / 2).toFixed(1), +(v2 * 2).toFixed(1), +(v1 + p1).toFixed(1)], (v) => '<bdi dir="ltr">' + v + " L</bdi>"),
          "بتطبيق قانون بويل <bdi dir=\"ltr\">P₁V₁ = P₂V₂</bdi> نجد <bdi dir=\"ltr\">V₂ = (" + p1 + " × " + v1 + ") / " + p2 + " = " + v2 + " L</bdi>.");
      }
      {
        const t1 = [200, 250, 300][randInt(0, 2)];
        const mult = [1.5, 2, 3][randInt(0, 2)];
        const t2 = t1 * mult;
        const v1 = randInt(2, 8);
        const v2 = +(v1 * mult).toFixed(1);
        pushCalc(7, 0, "قانون شارل للغازات",
          "غاز حجمه <bdi dir=\"ltr\">" + v1 + " L</bdi> عند درجة حرارة <bdi dir=\"ltr\">" + t1 + " K</bdi>. ما حجمه عند رفع الحرارة إلى <bdi dir=\"ltr\">" + t2 + " K</bdi> بثبات الضغط؟",
          makeNumOptions(v2, [+(v1 / mult).toFixed(1), +(v2 + v1).toFixed(1), +(v2 - 1).toFixed(1)], (v) => '<bdi dir="ltr">' + v + " L</bdi>"),
          "بتطبيق قانون شارل <bdi dir=\"ltr\">V₁/T₁ = V₂/T₂</bdi> نجد <bdi dir=\"ltr\">V₂ = " + v1 + " × (" + t2 + "/" + t1 + ") = " + v2 + " L</bdi>.");
      }
      // Ch7 L1: الحجم المولي عند الظروف المعيارية STP
      {
        const n = [0.5, 1.5, 2, 2.5, 3, 4, 5][randInt(0, 6)];
        const vol = +(n * 22.4).toFixed(1);
        pushCalc(7, 1, "الحجم المولي للغازات عند STP",
          "احسب حجم <bdi dir=\"ltr\">" + n + " mol</bdi> من غاز مثالي عند الظروف المعيارية <bdi dir=\"ltr\">STP</bdi> (الحجم المولي = <bdi dir=\"ltr\">22.4 L/mol</bdi>):",
          makeNumOptions(vol, [+(22.4 / n).toFixed(1), +(vol + 22.4).toFixed(1), +(vol / 2).toFixed(1)], (v) => '<bdi dir="ltr">' + v + " L</bdi>"),
          "الحجم عند الظروف المعيارية: <bdi dir=\"ltr\">V = n × 22.4 = " + n + " × 22.4 = " + vol + " L</bdi>.");
      }
    } else if (subj === "physics") {
      // Ch1 L0: حركة المقذوفات (المركبة الأفقية، المدى الأقصى عند 45°، أقصى ارتفاع عند 30°)
      for (let i = 0; i < 2; i++) {
        const v0 = randInt(2, 12) * 4;
        const vx = v0 / 2;
        pushCalc(1, 0, "حركة المقذوفات",
          "أُطلق مقذوف بسرعة ابتدائية <bdi dir=\"ltr\">v₀ = " + v0 + " m/s</bdi> وبزاوية <bdi dir=\"ltr\">60°</bdi> مع الأفقي (<bdi dir=\"ltr\">cos 60° = 0.5</bdi>). ما مقدار المركبة الأفقية للسرعة <bdi dir=\"ltr\">vₓ</bdi>؟",
          makeNumOptions(vx, [v0, vx * 1.5, vx / 2], (v) => '<bdi dir="ltr">' + v + " m/s</bdi>"),
          "المركبة الأفقية ثابتة وتُحسب من <bdi dir=\"ltr\">vₓ = v₀ cos θ = " + v0 + " × 0.5 = " + vx + " m/s</bdi>.");
      }
      for (let i = 0; i < 2; i++) {
        const v0 = [10, 20, 30, 40][randInt(0, 3)];
        const R = (v0 * v0) / 10;
        pushCalc(1, 0, "المدى الأفقي للمقذوف",
          "أُطلق جسم بسرعة <bdi dir=\"ltr\">v₀ = " + v0 + " m/s</bdi> وبزاوية <bdi dir=\"ltr\">45°</bdi> (بفرض <bdi dir=\"ltr\">g = 10 m/s²</bdi>). ما أقصى مدى أفقي <bdi dir=\"ltr\">R</bdi> يصل إليه؟",
          makeNumOptions(R, [R / 2, R * 2, v0 * 2], (v) => '<bdi dir="ltr">' + v + " m</bdi>"),
          "عند الزاوية <bdi dir=\"ltr\">45°</bdi> يكون <bdi dir=\"ltr\">sin 90° = 1</bdi>، إذن <bdi dir=\"ltr\">R = v₀² / g = " + v0 + "² / 10 = " + R + " m</bdi>.");
      }
      {
        const v0 = [20, 40, 60][randInt(0, 2)];
        const H = (v0 * v0) / 80;
        pushCalc(1, 0, "أقصى ارتفاع للمقذوف",
          "قُذف جسم بسرعة <bdi dir=\"ltr\">v₀ = " + v0 + " m/s</bdi> وبزاوية <bdi dir=\"ltr\">30°</bdi> (<bdi dir=\"ltr\">sin 30° = 0.5</bdi>, <bdi dir=\"ltr\">g = 10 m/s²</bdi>). احسب أقصى ارتفاع <bdi dir=\"ltr\">H</bdi>:",
          makeNumOptions(H, [H * 2, H * 4, H / 2], (v) => '<bdi dir="ltr">' + v + " m</bdi>"),
          "من القانون <bdi dir=\"ltr\">H = (v₀² sin²θ) / (2g) = (" + v0 + "² × 0.25) / 20 = " + H + " m</bdi>.");
      }
      // Ch1 L1: الموجات الكهرومغناطيسية c = λ f
      for (let i = 0; i < 3; i++) {
        const fMult = [1, 1.5, 2, 3, 5, 6][randInt(0, 5)];
        const lam = +(3 / fMult).toFixed(2);
        pushCalc(1, 1, "الموجات الكهرومغناطيسية",
          "موجة كهرومغناطيسية ترددها <bdi dir=\"ltr\">f = " + fMult + " × 10⁸ Hz</bdi> وسرعتها في الفراغ <bdi dir=\"ltr\">c = 3.00 × 10⁸ m/s</bdi>. احسب طولها الموجي <bdi dir=\"ltr\">λ</bdi>:",
          makeNumOptions(lam, [+(lam * 2).toFixed(2), +(fMult * 3).toFixed(2), +(lam / 2).toFixed(2)], (v) => '<bdi dir="ltr">' + v + " m</bdi>"),
          "بتطبيق معادلة الموجة <bdi dir=\"ltr\">λ = c / f = (3.00 × 10⁸) / (" + fMult + " × 10⁸) = " + lam + " m</bdi>.");
      }
      for (let i = 0; i < 2; i++) {
        const lam = [0.5, 1.5, 2, 3, 6][randInt(0, 4)];
        const f = +(3 / lam).toFixed(2);
        pushCalc(1, 1, "الموجات الكهرومغناطيسية",
          "موجة راديو طولها الموجي <bdi dir=\"ltr\">λ = " + lam + " m</bdi> تنتشر بسرعة <bdi dir=\"ltr\">c = 3.00 × 10⁸ m/s</bdi>. ما ترددها <bdi dir=\"ltr\">f</bdi>؟",
          makeNumOptions(f, [+(f * 2).toFixed(2), +(lam * 3).toFixed(2), +(f / 2).toFixed(2)], (v) => '<bdi dir="ltr">' + v + " × 10⁸ Hz</bdi>"),
          "من القانون <bdi dir=\"ltr\">f = c / λ = (3.00 × 10⁸) / " + lam + " = " + f + " × 10⁸ Hz</bdi>.");
      }
    }

    return out;
  }

  function pickFreshQuestions(pool, count) {
    const fresh = shuffleArray(pool.filter((q) => !lastExamKeys.has(String(q.id))));
    const seen = shuffleArray(pool.filter((q) => lastExamKeys.has(String(q.id))));
    const chosen = fresh.concat(seen).slice(0, Math.min(count, pool.length));
    lastExamKeys = new Set(chosen.map((q) => String(q.id)));
    return shuffleArray(chosen);
  }

  // عينة الاختبار النهائي الشامل: توزيع متوازن على جميع فصول المادة
  // (المصدر فقط للكفايات والأحياء والإنجليزي، مع مسائل قوانين عشوائية للرياضيات والفيزياء ومسائل الكيمياء الحسابية فقط)
  function balancedSample(count) {
    const fullPool = AUTO.concat(buildLawMathPractice(null, null));
    const target = Math.min(count, fullPool.length);
    if (target <= 0) return [];
    if (target >= fullPool.length) {
      lastExamKeys = new Set(fullPool.map((q) => String(q.id)));
      return shuffleArray(fullPool);
    }

    const byChapter = new Map();
    fullPool.forEach((q) => {
      if (!byChapter.has(q.chapter)) byChapter.set(q.chapter, []);
      byChapter.get(q.chapter).push(q);
    });
    const chapterIds = Array.from(byChapter.keys());
    const chosen = [];
    const chosenIds = new Set();

    // أولاً: ضمان تمثيل كل فصل بنسبته من بنك المادة (بحد أدنى سؤال واحد لكل فصل متاح)
    chapterIds.forEach((chId) => {
      const chPool = byChapter.get(chId);
      const quota = Math.max(1, Math.round((target * chPool.length) / fullPool.length));
      const fresh = shuffleArray(chPool.filter((q) => !lastExamKeys.has(String(q.id))));
      const seen = shuffleArray(chPool.filter((q) => lastExamKeys.has(String(q.id))));
      const picked = fresh.concat(seen).slice(0, Math.min(quota, chPool.length));
      picked.forEach((q) => {
        if (!chosenIds.has(String(q.id))) {
          chosenIds.add(String(q.id));
          chosen.push(q);
        }
      });
    });

    // ضبط العدد النهائي بدقة إذا زاد أو نقص بسبب التقريب
    if (chosen.length > target) {
      const trimmed = shuffleArray(chosen).slice(0, target);
      lastExamKeys = new Set(trimmed.map((q) => String(q.id)));
      return trimmed;
    }
    if (chosen.length < target) {
      const remaining = shuffleArray(fullPool.filter((q) => !chosenIds.has(String(q.id))));
      remaining.slice(0, target - chosen.length).forEach((q) => chosen.push(q));
    }
    lastExamKeys = new Set(chosen.map((q) => String(q.id)));
    return shuffleArray(chosen);
  }

  function startExam(questions, minutes, title, options) {
    clearExamTimer();
    const opts = options || {};
    examSession = {
      phase: "active",
      title,
      questions,
      answers: {},
      flagged: {},
      optionOrders: {},
      currentIndex: 0,
      totalSeconds: minutes * 60,
      remainingSeconds: minutes * 60,
      timerId: null,
      reviewFilter: "wrong",
      instantFeedback: !!opts.instantFeedback
    };
    examSession.timerId = setInterval(() => {
      if (!examSession || examSession.phase !== "active") { clearExamTimer(); return; }
      examSession.remainingSeconds -= 1;
      const formatted = formatTime(examSession.remainingSeconds);
      const isUrgent = examSession.remainingSeconds <= 180;
      document.querySelectorAll(".js-exam-timer").forEach((el) => {
        el.textContent = formatted;
        el.classList.toggle("is-urgent", isUrgent);
      });
      if (examSession.remainingSeconds <= 0) finishExam();
    }, 1000);
    applyTheme();
  render();
    window.scrollTo(0, 0);
  }

  function finishExam() {
    if (!examSession) return;
    clearExamTimer();

    let correctCount = 0;
    const chapterStats = {};
    CHAPTERS.forEach((c) => { chapterStats[c.id] = { total: 0, correct: 0, title: c.title, numberLabel: c.numberLabel }; });
    const typeStats = {};

    examSession.questions.forEach((q) => {
      const isRight = examSession.answers[q.id] === q.correct;
      if (isRight) correctCount += 1;
      chapterStats[q.chapter].total += 1;
      if (isRight) chapterStats[q.chapter].correct += 1;
      typeStats[q.type] = typeStats[q.type] || { total: 0, correct: 0 };
      typeStats[q.type].total += 1;
      if (isRight) typeStats[q.type].correct += 1;
    });

    const total = examSession.questions.length;
    const percentage = total ? Math.round((correctCount / total) * 100) : 0;
    const durationUsed = examSession.totalSeconds - Math.max(0, examSession.remainingSeconds);

    state.examHistory.unshift({
      title: examSession.title,
      date: new Date().toLocaleDateString("ar-SA-u-nu-latn"),
      score: correctCount,
      total,
      percentage,
      durationSeconds: durationUsed
    });
    if (state.examHistory.length > 15) state.examHistory.length = 15;
    saveState();

    examSession.phase = "results";
    examSession.resultSummary = { correctCount, total, percentage, durationUsed, chapterStats, typeStats };
    applyTheme();
  render();
    window.scrollTo(0, 0);
  }

  // ==================== Renderers ====================

  function renderOverview() {
    const subj = SUBJECTS[state.activeSubject] || SUBJECTS[SUBJECT_KEYS[0]];
    const answeredEntries = Object.values(state.answeredPractice);
    const totalSolved = answeredEntries.length;
    const correctSolved = answeredEntries.filter((x) => x.isCorrect).length;
    const accuracy = totalSolved ? Math.round((correctSolved / totalSolved) * 100) : 0;
    const bestExam = state.examHistory.length ? Math.max(...state.examHistory.map((e) => e.percentage)) + "%" : "—";
    const studiedRatio = CHAPTERS.length ? state.studiedChapters.length / CHAPTERS.length : 0;
    const practiceRatio = QUESTIONS.length ? Math.min(1, totalSolved / QUESTIONS.length) : 0;
    const readiness = Math.round((studiedRatio * 0.3 + practiceRatio * 0.7) * 100);

    const chaptersHtml = CHAPTERS.map((ch) => {
      const chQ = QUESTIONS.filter((q) => q.chapter === ch.id);
      const chSolved = chQ.filter((q) => state.answeredPractice[q.id]).length;
      return `
        <div class="chapter-row">
          <div class="chapter-row-main">
            <span class="chapter-num">${ch.numberLabel} · ${ch.worksheets}</span>
            <span class="chapter-title">${ch.title}</span>
            <span class="chapter-meta">${chQ.length} سؤالاً · تم حل ${ratio(chSolved, chQ.length)}</span>
          </div>
          <div class="chapter-actions">
            <button type="button" class="btn btn-ghost" data-study-chapter="${ch.id}">الدرس</button>
            <button type="button" class="btn btn-secondary" data-practice-chapter="${ch.id}">تدرب</button>
            <button type="button" class="btn btn-primary" data-unit-exam="${ch.id}">اختبار الوحدة</button>
          </div>
        </div>
      `;
    }).join("");

    const historyHtml = state.examHistory.length
      ? state.examHistory.slice(0, 5).map((item) => `
          <div class="law-card">
            <div class="law-name">${item.title || "اختبار"}</div>
            <p class="law-note">الدرجة ${ratio(item.score, item.total)} (${item.percentage}%) · ${item.date} · المدة <span class="mono-num">${formatTime(item.durationSeconds)}</span></p>
          </div>
        `).join("")
      : `<p class="page-desc">لم تُجرِ أي اختبار بعد. ابدأ باختبار وحدة لقياس مستواك في كل فصل.</p>`;

    appRoot.innerHTML = `
      <section class="mobile-only mobile-overview-hero" aria-label="ملخص المادة">
        <div class="mobile-hero-top">
          <div>
            <h1 class="mobile-hero-title">${subj ? subj.name : "المنصة الدراسية"}</h1>
            <p class="mobile-hero-sub">${CHAPTERS.length} فصول · ${QUESTIONS.length} سؤالاً مع التعليل</p>
          </div>
          <span class="mobile-hero-pct mono-num">${readiness}%</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width: ${readiness}%"></div>
        </div>
        <div class="mobile-hero-metrics">
          <div>
            <div class="mobile-metric-val">${ratio(totalSolved, QUESTIONS.length)}</div>
            <div class="mobile-metric-label">المحلول</div>
          </div>
          <div>
            <div class="mobile-metric-val mono-num">${accuracy}%</div>
            <div class="mobile-metric-label">الدقة</div>
          </div>
          <div>
            <div class="mobile-metric-val mono-num">${bestExam}</div>
            <div class="mobile-metric-label">أعلى اختبار</div>
          </div>
        </div>
        <div class="mobile-hero-actions">
          <button type="button" class="btn btn-primary" id="mobileStartPracticeBtn">ابدأ التدريب</button>
          <button type="button" class="btn btn-secondary" id="mobileQuickExamBtn">الاختبار النهائي</button>
        </div>
      </section>

      <header class="page-header desktop-only">
        <div class="page-title-wrap">
          <span class="page-eyebrow">${(subj && subj.name) || "المنصة الدراسية"} · الصف الثاني الثانوي</span>
          <h1 class="page-title">لوحة الدراسة والاختبارات</h1>
          <p class="page-desc">${QUESTIONS.length} سؤالاً مع التعليل العلمي لكل إجابة، ودروس تفاعلية واختبار لكل وحدة واختبار نهائي شامل.</p>
        </div>
        <div class="chapter-actions">
          <button type="button" class="btn btn-secondary" id="quickSourceBtn">تصفح المصدر الأصلي</button>
          <button type="button" class="btn btn-primary" id="quickStartExamBtn">اختبار نهائي شامل</button>
        </div>
      </header>

      <section class="stats-grid desktop-only" aria-label="إحصائيات التقدم">
        <div class="stat-card">
          <div class="stat-label">الأسئلة المحلولة</div>
          <div class="stat-value">${ratio(totalSolved, QUESTIONS.length)}</div>
          <div class="stat-meta">من بنك أوراق العمل</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">دقة التدريب</div>
          <div class="stat-value mono-num">${accuracy}%</div>
          <div class="stat-meta">${correctSolved} إجابة صحيحة</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">الفصول المراجعة</div>
          <div class="stat-value">${ratio(state.studiedChapters.length, CHAPTERS.length)}</div>
          <div class="stat-meta">فصول المنهج</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">أعلى نتيجة اختبار</div>
          <div class="stat-value mono-num">${bestExam}</div>
          <div class="stat-meta">${state.examHistory.length} محاولات مسجلة</div>
        </div>
      </section>

      <div class="overview-split">
        <section>
          <h2 class="section-heading">فصول ووحدات المادة (${CHAPTERS.length})</h2>
          <div class="chapters-list">${chaptersHtml}</div>
        </section>
        <aside class="card">
          <h2 class="section-heading">سجل الاختبارات</h2>
          ${historyHtml}
          <div style="margin-top: 16px;">
            <button type="button" class="btn btn-secondary" style="width: 100%;" id="goToFlashcardsBtn">مراجعة بطاقات المصطلحات</button>
          </div>
        </aside>
      </div>
    `;

    const mobPractice = document.getElementById("mobileStartPracticeBtn");
    if (mobPractice) mobPractice.addEventListener("click", () => setView("practice"));
    const mobQuickExam = document.getElementById("mobileQuickExamBtn");
    if (mobQuickExam) mobQuickExam.addEventListener("click", () => {
      examSession = { phase: "setup" };
      setView("exam");
    });
    const quickSrc = document.getElementById("quickSourceBtn");
    if (quickSrc) quickSrc.addEventListener("click", () => setView("source"));
    const quickExam = document.getElementById("quickStartExamBtn");
    if (quickExam) quickExam.addEventListener("click", () => {
      examSession = { phase: "setup" };
      setView("exam");
    });
    document.getElementById("goToFlashcardsBtn").addEventListener("click", () => setView("flashcards"));
    appRoot.querySelectorAll("[data-study-chapter]").forEach((btn) => btn.addEventListener("click", () => {
      studyChapterId = Number(btn.dataset.studyChapter);
      studyLessonIndex = 0;
      studyMobileSection = "explain";
      setView("study");
    }));
    appRoot.querySelectorAll("[data-practice-chapter]").forEach((btn) => btn.addEventListener("click", () => {
      practiceChapterFilter = String(btn.dataset.practiceChapter);
      practiceWorksheetFilter = "all";
      practiceIndex = 0;
      setView("practice");
    }));
    appRoot.querySelectorAll("[data-unit-exam]").forEach((btn) => btn.addEventListener("click", () => {
      currentView = "exam";
      startUnitExam(Number(btn.dataset.unitExam));
    }));
  }

  function startUnitExam(chId) {
    const ch = getChapterById(chId);
    const basePool = AUTO.filter((q) => q.chapter === ch.id);
    const lawPool = buildLawMathPractice(ch.id, null);
    const combined = basePool.concat(lawPool);
    if (!combined.length) return;
    const UNIT_EXAM_MAX = 20;
    const examSize = Math.min(UNIT_EXAM_MAX, combined.length);
    const pool = pickFreshQuestions(combined, examSize).slice(0, UNIT_EXAM_MAX);
    startExam(pool, Math.max(10, pool.length), "اختبار الوحدة — " + ch.numberLabel + ": " + ch.title);
  }

  const CHEM_LESSON_WS = {
    "1:0": [1, 2, 3], "1:1": [5, 6], "1:2": [7, 8],
    "2:0": [9, 10, 11], "2:1": [12, 13],
    "3:0": [14, 15, 17, 18], "3:1": [19],
    "4:0": [20, 22, 23], "4:1": [24, 25, 26, 27, 28, 29],
    "5:0": [31, 32, 33], "5:1": [34, 35, 36, 38],
    "6:0": [39, 40], "6:1": [41, 42, 44, 45],
    "7:0": [46, 47], "7:1": [48, 49, 50]
  };

  const BIO_T1_REGEX = {
    1: /السهيم|الكيسيات|الحبلية|الحبليات|الحبل العصبي|الحبل الظهري|الذيل الخلف|جيوب بلعومية|بخاخات الماء|السيفون/,
    2: /برمائ|الضفدع|أبو ذنيبة|العلاجيم|العلجوم|السمندل|اليوريا|المجمع|المذرق|الغشاء الرامش|غشاء الطبلة|عديمة الأرجل|الذيليات/,
    3: /الطيور|الطائر|الريش|الحوصلة|القانصة|الغدة الزيتية|عظام مجوفة|الحضانة|41|مثانة بولية.*الطيور|المنقار/,
    4: /الأولية|الكيسية|المشيمية|منقار البط|آكل النمل|الكنغر|الكوالا|الأبوسوم|المشيمة|الجراب|رتبة|الخفاش|الدلفين|الحوت|الفيل|آكلات الحشرات|آكلات اللحوم|القوارض|الأرنبيات|الرئيسيات|الحافريات|الخيلانيات|الدرداوات/,
    5: /البذرية|معراة|مغطاة|المخاريط|السيكاد|النيتوفايت|الجنكية|المخروطيات|السنوية|ثنائية الحول|المعمرة|فلقة|فلقتين|الجزر|الشمندر|أشجار الفواكه/,
    6: /هرمون|الأكسين|الجبريلين|الإثيلين|السايتوكاينين|انتحاء|الانتحاء|استجاب|سيادة القمة|نضج الثمار|آكل الحشرات|تباع الشمس/,
    7: /إخصاب|الإخصاب|إندوسبيرم|الإندوسبيرم|3n|ثمرة|الثمار|بذرة|البذور|الجذير|الكمون|الإنبات|إنبات|الفترة الضوئية|النهار القصير|النهار الطويل|المحايدة/,
    8: /كربوهيدرات|الدهون|أحماض دهنية|جليسرول|بروتين|أحماض أمينية|ببتيدية|أحماض نووية|الحمض النووي|نيوكليوتيد|النيوكليوتيد|DNA|RNA|إنزيم|الإنزيم|طاقة التنشيط|ATP|الجلوكوز|الجلايكوجين|النشا/,
    9: /التنفس|التحلل السكري|البيروفيت|كربس|تخمر|التخمر|اللاكتيك|هوائي|لاهوائي|36|38|الميتوكندريا/
  };

  const KIF_TOPIC_REGEX = {
    1: [
      /النداء|المنادى|يا |استثناء|المستثنى|إلا |غير |سوى |عدا |خلا /,
      /التعجب|أفعل|ما أجمل|ما أعظم|ما أحسن|العدد|الأعداد|معدود|تمييز العدد|عشر|مئة|ألف|ثلاث|أربع|خمس|ست|سبع|ثمان|تسع|أحد عشر|اثنا عشر/
    ],
    2: [
      /حذف|تزاد|زيادة|الألف الفارقة|عمرو|ابن |بن |اسم |الرحمن|أولئك|ذلك|لكن|المنقوص|للسان|للغة/,
      /فصل|وصل|الوصل|الفصل|تُوصل|كأنما|مِمَّ|ممّ|عمَّ|عمّ|عمن|فيمَ|فيم|علامَ|إلامَ|حينئذ|يومئذ|إن شاء|كلما|كل ما|من ما|عن ما|\(ما\) الاستفهامية/
    ],
    3: [/مستويات|الحرفي|التحليلي|النقدي|الإبداعي|ما بين السطور|ما وراء السطور|حقيقة|رأي|الحقائق|الآراء|مصداقية|التحيز/],
    4: [/البرهنة|برهان|الاستدلال|استدلال|الاستقراء|الاستنتاج|القياس|مقدمتين|الحجة|الدليل الشرعي/],
    5: [/النمط|الأنماط|الإدراكي|البصري|السمعي|الحسي|تفنيد|الحجج المضادة|مغالطات/]
  };

  function getLessonPool(ch, lessonIdx) {
    const topic = (ch && ch.topics && ch.topics[lessonIdx]) || null;
    if (!topic) return [];
    const subjId = state.activeSubject;
    const chAuto = AUTO.filter((q) => q.chapter === ch.id);

    if (subjId === "chemistry") {
      const wsList = CHEM_LESSON_WS[ch.id + ":" + lessonIdx] || [];
      return chAuto.filter((q) => wsList.includes(q.ws));
    }
    if (subjId === "math") {
      const codes = topic.title.match(/\d+-\d+/g) || [];
      return chAuto.filter((q) => q.lesson && codes.some((c) => q.lesson.startsWith(c)));
    }
    if (subjId === "english") {
      const prefix = topic.title.split(" ")[0];
      return chAuto.filter((q) => q.lesson && q.lesson.startsWith(prefix));
    }
    if (subjId === "biology") {
      const re = BIO_T1_REGEX[ch.id];
      if (!re) return [];
      return chAuto.filter((q) => {
        const text = (q.question || "") + " " + (q.explanation || "");
        return lessonIdx === 1 ? re.test(text) : !re.test(text);
      });
    }
    if (subjId === "kifayat") {
      if (chAuto.some((q) => typeof q.topicIdx === "number")) {
        return chAuto.filter((q) => q.topicIdx === lessonIdx);
      }
      const rules = KIF_TOPIC_REGEX[ch.id];
      if (!rules) return [];
      const r1 = rules[0];
      return chAuto.filter((q) => {
        const text = (q.question || "") + " " + (q.explanation || "");
        return lessonIdx === 1 ? r1.test(text) : !r1.test(text);
      });
    }

    const prefix = topic.title.split(" ")[0];
    return chAuto.filter((q) => q.lesson && (q.lesson === topic.title || (prefix && q.lesson.startsWith(prefix))));
  }

  function closeLessonQuizModal() {
    const modal = document.getElementById("lessonQuizModal");
    const backdrop = document.getElementById("lessonQuizBackdrop");
    if (modal) {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
    }
    if (backdrop) backdrop.classList.remove("is-open");
    document.body.classList.remove("is-modal-open");
    lessonQuizSession = null;
  }

  function openLessonQuizModal(ch, lessonIdx, mode, customQuestions) {
    const topic = (ch && ch.topics && ch.topics[lessonIdx]) || null;
    if (!topic) return;
    const sourcePool = getLessonPool(ch, lessonIdx);
    const lawPool = buildLawMathPractice(ch.id, lessonIdx);
    const useLawOnly = mode === "lawmath" || (sourcePool.length === 0 && lawPool.length > 0);
    const pool = useLawOnly ? lawPool : sourcePool;
    if (!pool.length) return;

    const key = state.activeSubject + ":" + ch.id + ":" + lessonIdx;
    let picked = [];
    if (Array.isArray(customQuestions) && customQuestions.length) {
      picked = shuffleArray(customQuestions);
    } else if (useLawOnly) {
      picked = shuffleArray(lawPool);
    } else if (mode === "all") {
      picked = shuffleArray(pool);
    } else {
      if (!lessonQuizSeen[key]) lessonQuizSeen[key] = new Set();
      const seen = lessonQuizSeen[key];
      const targetSize = Math.min(7, pool.length);
      const unseen = shuffleArray(pool.filter((q) => !seen.has(String(q.id))));
      const already = shuffleArray(pool.filter((q) => seen.has(String(q.id))));
      picked = unseen.concat(already).slice(0, targetSize);
      if (unseen.length < targetSize) seen.clear();
      picked.forEach((q) => seen.add(String(q.id)));
      picked = shuffleArray(picked);
    }

    lessonQuizSession = {
      chapterId: ch.id,
      chapterLabel: ch.numberLabel,
      lessonIndex: lessonIdx,
      lessonTitle: topic.title,
      mode: useLawOnly ? "lawmath" : (mode || "batch"),
      fullPoolCount: pool.length,
      questions: picked,
      currentIndex: 0,
      answers: {},
      optionOrders: {},
      phase: "active"
    };

    const modal = document.getElementById("lessonQuizModal");
    const backdrop = document.getElementById("lessonQuizBackdrop");
    if (modal && backdrop) {
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      backdrop.classList.add("is-open");
      document.body.classList.add("is-modal-open");
    }
    renderLessonQuizModal();
  }

  function renderLessonQuizModal() {
    const modal = document.getElementById("lessonQuizModal");
    if (!modal || !lessonQuizSession) return;
    const s = lessonQuizSession;
    const total = s.questions.length;
    let correctCount = 0;
    let wrongCount = 0;
    s.questions.forEach((item) => {
      if (s.answers[item.id] !== undefined) {
        if (s.answers[item.id] === item.correct) correctCount += 1;
        else wrongCount += 1;
      }
    });

    const closeBtnHtml = `
      <button type="button" class="icon-btn" id="closeLessonQuizBtn" aria-label="إغلاق اختبار الدرس">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
      </button>
    `;

    if (s.phase === "summary") {
      const pct = total ? Math.round((correctCount / total) * 100) : 0;
      const passed = pct >= 60;
      modal.innerHTML = `
        <div class="quiz-modal-header">
          <div class="quiz-modal-head-text">
            <span class="quiz-modal-eyebrow">${s.chapterLabel} · نتيجة اختبار الدرس</span>
            <h2 class="quiz-modal-title" id="lessonQuizModalTitle">${s.lessonTitle}</h2>
          </div>
          ${closeBtnHtml}
        </div>
        <div class="quiz-modal-body">
          <div class="quiz-summary-card">
            <div class="quiz-summary-pct mono-num">${pct}%</div>
            <h3 class="quiz-summary-title">${passed ? "أتقنت هذا الدرس" : "تحتاج مراجعة إضافية للدرس"}</h3>
            <p class="quiz-summary-desc">جميع الأسئلة في هذه الجولة كانت مخصصة لهذا الدرس فقط (${ratio(correctCount, total)} إجابة صحيحة).</p>
            <div class="quiz-summary-stats">
              <div class="quiz-summary-stat">
                <div class="quiz-summary-stat-val mono-num" style="color: var(--positive);">${correctCount}</div>
                <div class="quiz-summary-stat-label">صحيحة</div>
              </div>
              <div class="quiz-summary-stat">
                <div class="quiz-summary-stat-val mono-num" style="color: var(--negative);">${wrongCount}</div>
                <div class="quiz-summary-stat-label">خاطئة</div>
              </div>
              <div class="quiz-summary-stat">
                <div class="quiz-summary-stat-val mono-num">${total}</div>
                <div class="quiz-summary-stat-label">إجمالي الجولة</div>
              </div>
            </div>
            <div class="quiz-summary-actions">
              <button type="button" class="btn btn-primary" id="lqRetryBatchBtn">جولة جديدة للدرس</button>
              ${wrongCount > 0 ? `<button type="button" class="btn btn-secondary" id="lqRetryWrongBtn">إعادة الأخطاء فقط (${wrongCount})</button>` : ""}
              ${s.fullPoolCount > total ? `<button type="button" class="btn btn-secondary" id="lqAllQuestionsBtn">اختبار بكل أسئلة الدرس (${s.fullPoolCount})</button>` : ""}
              <button type="button" class="btn btn-ghost" id="lqDoneCloseBtn">إغلاق والعودة للدرس</button>
            </div>
          </div>
        </div>
      `;

      document.getElementById("closeLessonQuizBtn").addEventListener("click", closeLessonQuizModal);
      document.getElementById("lqDoneCloseBtn").addEventListener("click", closeLessonQuizModal);
      document.getElementById("lqRetryBatchBtn").addEventListener("click", () => {
        openLessonQuizModal(getChapterById(s.chapterId), s.lessonIndex, s.mode === "lawmath" ? "lawmath" : "batch");
      });
      const retryWrongBtn = document.getElementById("lqRetryWrongBtn");
      if (retryWrongBtn) retryWrongBtn.addEventListener("click", () => {
        const missed = s.questions.filter((item) => s.answers[item.id] !== item.correct);
        openLessonQuizModal(getChapterById(s.chapterId), s.lessonIndex, "custom", missed);
      });
      const allBtn = document.getElementById("lqAllQuestionsBtn");
      if (allBtn) allBtn.addEventListener("click", () => {
        openLessonQuizModal(getChapterById(s.chapterId), s.lessonIndex, "all");
      });
      enhanceMathInDOM(modal);
      return;
    }

    const q = s.questions[s.currentIndex];
    const order = getOptionOrder(q, s.optionOrders);
    const pickedIdx = s.answers[q.id];
    const answered = pickedIdx !== undefined;
    const isRight = answered && pickedIdx === q.correct;
    const correctDispIdx = order.indexOf(q.correct);
    const progressPct = Math.round(((s.currentIndex + 1) / total) * 100);
    const isLast = s.currentIndex === total - 1;

    const optsHtml = order.map((origIdx, dispIdx) => {
      let cls = "option-btn";
      if (answered) {
        if (origIdx === q.correct) cls += " is-correct";
        else if (origIdx === pickedIdx) cls += " is-wrong";
      }
      return `
        <button type="button" class="${cls}" data-lq-opt="${origIdx}" ${answered ? "disabled" : ""}>
          <span class="option-letter">${OPTION_LETTERS[dispIdx]}</span>
          <span>${q.options[origIdx]}</span>
        </button>
      `;
    }).join("");

    modal.innerHTML = `
      <div class="quiz-modal-header">
        <div class="quiz-modal-head-text">
          <span class="quiz-modal-eyebrow">${s.chapterLabel} · اختبار الدرس</span>
          <h2 class="quiz-modal-title" id="lessonQuizModalTitle">${s.lessonTitle}</h2>
        </div>
        ${closeBtnHtml}
      </div>
      <div class="quiz-modal-progress">
        <div class="quiz-modal-meta-row">
          <span class="quiz-modal-counter">سؤال ${ratio(s.currentIndex + 1, total)} · ${TYPE_LABELS[q.type]}</span>
          <div class="quiz-score-chips">
            <span class="quiz-score-pill is-pos">صحيحة: <span class="mono-num">${correctCount}</span></span>
            <span class="quiz-score-pill is-neg">خاطئة: <span class="mono-num">${wrongCount}</span></span>
          </div>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width: ${progressPct}%"></div></div>
      </div>
      <div class="quiz-modal-body">
        ${q.instruction ? `<p class="question-instruction">${q.instruction}</p>` : ""}
        <h3 class="question-stem">${q.question}</h3>
        ${renderQuestionVisual(q)}
        <div class="options-list">${optsHtml}</div>
        ${answered ? `
          <div class="explanation-box ${isRight ? "is-correct" : "is-wrong"}">
            <div class="explanation-title">${isRight ? "إجابة صحيحة — التعليل:" : "إجابة غير صحيحة — الإجابة الصحيحة: (" + OPTION_LETTERS[correctDispIdx] + ") " + q.options[q.correct]}</div>
            <p class="explanation-body">${q.explanation}</p>
          </div>` : ""}
      </div>
      <div class="quiz-modal-footer">
        <button type="button" class="btn btn-secondary" id="prevLessonQuizBtn" ${s.currentIndex === 0 ? "disabled" : ""}>السابق</button>
        ${!answered ? `<span class="quiz-modal-footer-hint">اختر إجابة لعرض التصحيح الفوري</span>` : ""}
        <button type="button" class="btn btn-primary" id="nextLessonQuizBtn" ${answered ? "" : "disabled"}>${isLast ? "عرض نتيجة الدرس" : "السؤال التالي"}</button>
      </div>
    `;

    document.getElementById("closeLessonQuizBtn").addEventListener("click", closeLessonQuizModal);
    modal.querySelectorAll("[data-lq-opt]").forEach((btn) => btn.addEventListener("click", () => {
      const origOpt = Number(btn.dataset.lqOpt);
      s.answers[q.id] = origOpt;
      state.answeredPractice[q.id] = { chosen: origOpt, isCorrect: origOpt === q.correct };
      saveState();
      updateSidebarMetrics();
      renderLessonQuizModal();
    }));
    document.getElementById("prevLessonQuizBtn").addEventListener("click", () => {
      if (s.currentIndex > 0) {
        s.currentIndex -= 1;
        renderLessonQuizModal();
      }
    });
    document.getElementById("nextLessonQuizBtn").addEventListener("click", () => {
      if (s.currentIndex < total - 1) {
        s.currentIndex += 1;
        renderLessonQuizModal();
      } else {
        s.phase = "summary";
        renderLessonQuizModal();
      }
    });
    enhanceMathInDOM(modal);
  }

  function renderStudy() {
    const ch = getChapterById(studyChapterId);
    const isStudied = state.studiedChapters.includes(ch.id);
    const topics = ch.topics || [];
    if (studyLessonIndex >= topics.length) studyLessonIndex = 0;
    const activeTopic = topics[studyLessonIndex];
    const lessonPool = activeTopic ? getLessonPool(ch, studyLessonIndex) : [];
    const lessonLawPool = activeTopic ? buildLawMathPractice(ch.id, studyLessonIndex) : [];
    const totalLessonLaunchCount = lessonPool.length > 0 ? lessonPool.length : lessonLawPool.length;

    const tabsHtml = CHAPTERS.map((item) => `
      <button type="button" class="tab-pill ${item.id === ch.id ? "is-active" : ""}" data-chapter-tab="${item.id}">${item.numberLabel}</button>
    `).join("");

    const lessonPillsHtml = topics.map((t, idx) => `
      <button type="button" class="lesson-pill ${idx === studyLessonIndex ? "is-active" : ""}" data-lesson-idx="${idx}">${t.title}</button>
    `).join("");

    let lessonContentHtml = "";
    if (activeTopic) {
      const batchSize = Math.min(7, lessonPool.length);
      const launcherHtml = lessonPool.length > 0 ? `
        <div class="lesson-quiz-launcher">
          <div class="lesson-quiz-launcher-main">
            <h3 class="lesson-quiz-launcher-title">اختبار مخصص لهذا الدرس: ${activeTopic.title}</h3>
            <p class="lesson-quiz-launcher-meta">بنك الدرس يحتوي على <span class="mono-num">${lessonPool.length}</span> سؤالاً من المصدر لهذا الدرس فقط (دون خلط مع بقية دروس الفصل)، يُعرض في نافذة اختبار منبثقة مع التصحيح والتعليل الفوري بعد كل سؤال.</p>
          </div>
          <div class="lesson-quiz-launcher-actions">
            <button type="button" class="btn btn-primary" data-open-lesson-quiz="batch">ابدأ اختبار الدرس (${batchSize})</button>
            ${lessonPool.length > 7 ? `<button type="button" class="btn btn-secondary" data-open-lesson-quiz="all">كل أسئلة الدرس (${lessonPool.length})</button>` : ""}
            ${lessonLawPool.length > 0 ? `<button type="button" class="btn btn-secondary" data-open-lesson-quiz="lawmath">مسائل قوانين عشوائية</button>` : ""}
          </div>
        </div>
      ` : (lessonLawPool.length > 0 ? `
        <div class="lesson-quiz-launcher">
          <div class="lesson-quiz-launcher-main">
            <h3 class="lesson-quiz-launcher-title">مسائل تطبيقية عشوائية للدرس: ${activeTopic.title}</h3>
            <p class="lesson-quiz-launcher-meta">تدرب على تطبيق قوانين الدرس بأرقام عشوائية متجددة في نافذة اختبار منبثقة مع التصحيح والخطوات بعد كل سؤال.</p>
          </div>
          <div class="lesson-quiz-launcher-actions">
            <button type="button" class="btn btn-primary" data-open-lesson-quiz="lawmath">ابدأ مسائل القوانين (${lessonLawPool.length})</button>
            <button type="button" class="btn btn-secondary" id="openSimFromLessonBtn">مختبر المحاكاة 3D</button>
          </div>
        </div>
      ` : `
        <div class="lesson-quiz-launcher">
          <div class="lesson-quiz-launcher-main">
            <h3 class="lesson-quiz-launcher-title">تطبيق تفاعلي للدرس</h3>
            <p class="lesson-quiz-launcher-meta">لا توجد أسئلة اختبار مضافة لهذا الدرس حالياً.</p>
          </div>
        </div>
      `);

      lessonContentHtml = `
        <div class="topic-block ${studyMobileSection !== "explain" ? "is-mobile-tab-hidden" : ""}">
          <h3 class="topic-title">${activeTopic.title}</h3>
          <ul class="topic-list">${activeTopic.points.map((p) => `<li>${p}</li>`).join("")}</ul>
          ${activeTopic.example ? `
            <div class="lesson-example-box">
              <div class="lesson-example-label">مثال محلول</div>
              <p class="explanation-body" style="margin: 0;">${activeTopic.example}</p>
            </div>` : ""}
        </div>

        <div class="mini-quiz-section ${studyMobileSection !== "quiz" ? "is-mobile-tab-hidden" : ""}">
          ${launcherHtml}
        </div>
      `;
    }

    const activeLaws = (activeTopic && Array.isArray(activeTopic.laws) && activeTopic.laws.length)
      ? activeTopic.laws
      : (ch.laws || []);
    const lawsHeading = (activeTopic && Array.isArray(activeTopic.laws) && activeTopic.laws.length)
      ? "قوانين وعلاقات الدرس"
      : "القوانين والعلاقات";

    const lawsHtml = activeLaws.map((law) => `
      <div class="law-card">
        <div class="law-name">${law.name}</div>
        <div class="law-formula">${law.formula}</div>
        <p class="law-note">${law.note}</p>
      </div>
    `).join("");

    appRoot.innerHTML = `
      <header class="page-header study-page-header">
        <div class="page-title-wrap">
          <span class="page-eyebrow">${ch.numberLabel} · ${ch.worksheets}</span>
          <h1 class="page-title">${ch.title}</h1>
          <p class="page-desc">${ch.summary}</p>
        </div>
        <div class="chapter-actions">
          ${totalLessonLaunchCount > 0 ? `<button type="button" class="btn btn-primary" data-open-lesson-quiz="${lessonPool.length > 0 ? "batch" : "lawmath"}">اختبار الدرس (${totalLessonLaunchCount})</button>` : ""}
          <button type="button" class="btn btn-secondary" id="openSourceFromStudyBtn">المصدر الأصلي</button>
          <button type="button" class="btn btn-secondary" id="toggleStudiedBtn">${isStudied ? "تمت المراجعة" : "تحديد كمُراجع"}</button>
          <button type="button" class="btn btn-secondary" id="unitExamThisChapterBtn">اختبار الوحدة</button>
        </div>
      </header>
      <div class="chapter-tabs" role="tablist" aria-label="اختيار الفصل">${tabsHtml}</div>
      ${topics.length ? `<div class="lesson-bar" aria-label="دروس الفصل">${lessonPillsHtml}</div>` : ""}
      <div class="mobile-only mobile-study-segments" role="tablist" aria-label="أقسام الدرس">
        <button type="button" class="mobile-seg-btn ${studyMobileSection === "explain" ? "is-active" : ""}" data-study-seg="explain">الشرح والمثال</button>
        <button type="button" class="mobile-seg-btn ${studyMobileSection === "laws" ? "is-active" : ""}" data-study-seg="laws">القوانين (${activeLaws.length})</button>
        <button type="button" class="mobile-seg-btn ${studyMobileSection === "quiz" ? "is-active" : ""}" data-study-seg="quiz">اختبار الدرس (${totalLessonLaunchCount})</button>
      </div>
      <div class="study-grid">
        <section class="card ${studyMobileSection === "laws" ? "is-mobile-tab-hidden" : ""}">
          <h2 class="section-heading desktop-only">شرح الدرس</h2>
          ${lessonContentHtml}
        </section>
        <aside class="card ${studyMobileSection !== "laws" ? "is-mobile-tab-hidden" : ""}"><h2 class="section-heading">${lawsHeading}</h2>${lawsHtml}</aside>
      </div>
    `;

    appRoot.querySelectorAll("[data-study-seg]").forEach((btn) => btn.addEventListener("click", () => {
      studyMobileSection = btn.dataset.studySeg;
      render();
    }));
    appRoot.querySelectorAll("[data-chapter-tab]").forEach((btn) => btn.addEventListener("click", () => {
      studyChapterId = Number(btn.dataset.chapterTab);
      studyLessonIndex = 0;
      render();
    }));
    appRoot.querySelectorAll("[data-lesson-idx]").forEach((btn) => btn.addEventListener("click", () => {
      studyLessonIndex = Number(btn.dataset.lessonIdx);
      render();
    }));
    requestAnimationFrame(() => {
      [".chapter-tabs .tab-pill.is-active", ".lesson-bar .lesson-pill.is-active"].forEach((sel) => {
        const el = appRoot.querySelector(sel);
        if (el && el.parentElement && el.parentElement.scrollWidth > el.parentElement.clientWidth) {
          el.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        }
      });
    });
    appRoot.querySelectorAll("[data-open-lesson-quiz]").forEach((btn) => btn.addEventListener("click", () => {
      openLessonQuizModal(ch, studyLessonIndex, btn.dataset.openLessonQuiz);
    }));
    const openSimBtn = document.getElementById("openSimFromLessonBtn");
    if (openSimBtn) openSimBtn.addEventListener("click", () => setView("sim3d"));
    document.getElementById("openSourceFromStudyBtn").addEventListener("click", () => setView("source"));
    document.getElementById("toggleStudiedBtn").addEventListener("click", () => {
      const idx = state.studiedChapters.indexOf(ch.id);
      if (idx === -1) state.studiedChapters.push(ch.id);
      else state.studiedChapters.splice(idx, 1);
      saveState();
      render();
    });
    document.getElementById("unitExamThisChapterBtn").addEventListener("click", () => {
      currentView = "exam";
      startUnitExam(ch.id);
    });
  }

  function renderSourceViewer() {
    const subj = SUBJECTS[state.activeSubject] || SUBJECTS[SUBJECT_KEYS[0]];
    const rawSrc = subj && subj.source;
    const items = rawSrc && Array.isArray(rawSrc.items) && rawSrc.items.length
      ? rawSrc.items
      : (rawSrc && rawSrc.files && rawSrc.files.length ? [rawSrc] : []);
    if (!items.length) {
      appRoot.innerHTML = `
        <header class="page-header">
          <div class="page-title-wrap">
            <span class="page-eyebrow">${subj ? subj.name : ""}</span>
            <h1 class="page-title">المصدر الأصلي</h1>
          </div>
        </header>
        <div class="card"><p class="page-desc">لا يوجد ملف مصدر مضاف لهذه المادة حالياً.</p></div>
      `;
      return;
    }

    if (activeSourceItemIdx >= items.length) activeSourceItemIdx = 0;
    const src = items[activeSourceItemIdx];
    const firstUrl = encodeURI(src.files[0]);
    const colors = ["#dc2626", "#111827", "#0f766e", "#2563eb", "#eab308"];
    const colorBtns = colors.map((c) => `
      <button type="button" class="color-dot ${sourceColor === c ? "is-active" : ""}" style="background-color: ${c};" data-pen-color="${c}" aria-label="لون القلم"></button>
    `).join("");

    const itemSelectHtml = items.length > 1
      ? `<select class="select-control" id="sourceItemSelect" aria-label="اختيار ملف المصدر" style="max-width: 340px;">
          ${items.map((it, i) => `<option value="${i}" ${i === activeSourceItemIdx ? "selected" : ""}>${it.label}</option>`).join("")}
        </select>`
      : "";

    const docHtml = src.type === "images"
      ? `<div class="source-images-doc">${src.files.map((f, i) => `<img src="${encodeURI(f)}" alt="صفحة ${i + 1}" />`).join("")}</div>`
      : `<iframe class="source-pdf-frame" src="${firstUrl}#toolbar=1&navpanes=0" title="${src.label}"></iframe>`;

    appRoot.innerHTML = `
      <header class="page-header">
        <div class="page-title-wrap">
          <span class="page-eyebrow">${subj.name} · ${src.label}</span>
          <h1 class="page-title">تصفح المصدر الأصلي</h1>
          <p class="page-desc">تصفح الملف كما في المتصفح، أو فعّل وضع القلم للكتابة والتحديد مباشرة فوق الصفحات.</p>
        </div>
        <div class="chapter-actions">
          ${itemSelectHtml}
          <a class="btn btn-secondary" href="${firstUrl}" target="_blank" rel="noopener" style="text-decoration: none;">فتح في تبويب جديد</a>
        </div>
      </header>

      <div class="source-toolbar">
        <button type="button" class="btn ${sourceTool === "scroll" ? "btn-primary" : "btn-secondary"}" data-src-tool="scroll">تصفح (تمرير)</button>
        <button type="button" class="btn ${sourceTool === "pen" ? "btn-primary" : "btn-secondary"}" data-src-tool="pen">قلم الكتابة</button>
        <button type="button" class="btn ${sourceTool === "highlight" ? "btn-primary" : "btn-secondary"}" data-src-tool="highlight">تحديد (Highlighter)</button>
        <button type="button" class="btn ${sourceTool === "eraser" ? "btn-primary" : "btn-secondary"}" data-src-tool="eraser">ممحاة</button>
        <span style="width: 1px; height: 24px; background: var(--border-hairline); margin-inline: 4px;"></span>
        ${colorBtns}
        <select class="select-control" id="penSizeSelect" aria-label="سمك القلم" style="height: 32px;">
          <option value="2" ${sourceWidth === 2 ? "selected" : ""}>رفيع</option>
          <option value="3" ${sourceWidth === 3 ? "selected" : ""}>متوسط</option>
          <option value="6" ${sourceWidth === 6 ? "selected" : ""}>عريض</option>
        </select>
        <button type="button" class="btn btn-ghost" id="clearCanvasBtn" style="margin-inline-start: auto;">مسح الكتابة</button>
      </div>

      <div class="source-stage" id="sourceStage">
        ${docHtml}
        <canvas id="sourcePenCanvas" class="annotation-canvas ${sourceTool === "scroll" ? "is-passthrough" : "is-drawing"}"></canvas>
      </div>
    `;

    const itemSelect = document.getElementById("sourceItemSelect");
    if (itemSelect) {
      itemSelect.addEventListener("change", (e) => {
        activeSourceItemIdx = Number(e.target.value);
        render();
      });
    }

    appRoot.querySelectorAll("[data-src-tool]").forEach((btn) => btn.addEventListener("click", () => {
      sourceTool = btn.dataset.srcTool;
      const canvas = document.getElementById("sourcePenCanvas");
      if (canvas) {
        canvas.className = "annotation-canvas " + (sourceTool === "scroll" ? "is-passthrough" : "is-drawing");
      }
      appRoot.querySelectorAll("[data-src-tool]").forEach((b) => {
        b.className = "btn " + (b.dataset.srcTool === sourceTool ? "btn-primary" : "btn-secondary");
      });
    }));

    appRoot.querySelectorAll("[data-pen-color]").forEach((btn) => btn.addEventListener("click", () => {
      sourceColor = btn.dataset.penColor;
      appRoot.querySelectorAll("[data-pen-color]").forEach((b) => b.classList.toggle("is-active", b.dataset.penColor === sourceColor));
    }));

    document.getElementById("penSizeSelect").addEventListener("change", (e) => {
      sourceWidth = Number(e.target.value);
    });

    const canvas = document.getElementById("sourcePenCanvas");
    const stage = document.getElementById("sourceStage");
    if (canvas && stage) {
      const ctx = canvas.getContext("2d");
      const syncCanvasSize = () => {
        const w = Math.max(1, Math.floor(stage.clientWidth));
        const h = Math.max(1, Math.floor(stage.scrollHeight));
        if (canvas.width === w && canvas.height === h) return;
        const snapshot = canvas.width > 1 && canvas.height > 1 ? ctx.getImageData(0, 0, canvas.width, canvas.height) : null;
        canvas.width = w;
        canvas.height = h;
        if (snapshot) ctx.putImageData(snapshot, 0, 0);
      };
      syncCanvasSize();
      stage.querySelectorAll("img").forEach((img) => {
        if (!img.complete) img.addEventListener("load", syncCanvasSize);
      });
      let drawing = false;

      function getPos(e) {
        const r = canvas.getBoundingClientRect();
        return { x: e.clientX - r.left, y: e.clientY - r.top };
      }

      canvas.addEventListener("pointerdown", (e) => {
        if (sourceTool === "scroll") return;
        drawing = true;
        canvas.setPointerCapture(e.pointerId);
        const pos = getPos(e);
        ctx.beginPath();
        ctx.moveTo(pos.x, pos.y);
      });

      canvas.addEventListener("pointermove", (e) => {
        if (!drawing || sourceTool === "scroll") return;
        const pos = getPos(e);
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        if (sourceTool === "eraser") {
          ctx.globalCompositeOperation = "destination-out";
          ctx.lineWidth = sourceWidth * 5;
          ctx.globalAlpha = 1;
        } else if (sourceTool === "highlight") {
          ctx.globalCompositeOperation = "source-over";
          ctx.strokeStyle = sourceColor;
          ctx.lineWidth = sourceWidth * 4;
          ctx.globalAlpha = 0.25;
        } else {
          ctx.globalCompositeOperation = "source-over";
          ctx.strokeStyle = sourceColor;
          ctx.lineWidth = sourceWidth;
          ctx.globalAlpha = 1;
        }
        ctx.lineTo(pos.x, pos.y);
        ctx.stroke();
      });

      const stopDraw = () => { drawing = false; };
      canvas.addEventListener("pointerup", stopDraw);
      canvas.addEventListener("pointercancel", stopDraw);

      document.getElementById("clearCanvasBtn").addEventListener("click", () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      });
    }
  }

  function renderFlashcards() {
    const ch = getChapterById(flashcardChapterId);
    const cards = ch.flashcards || [];
    if (flashcardIndex >= cards.length) flashcardIndex = 0;
    const card = cards[flashcardIndex];
    const tabsHtml = CHAPTERS.map((item) => `
      <button type="button" class="tab-pill ${item.id === ch.id ? "is-active" : ""}" data-fc-tab="${item.id}">${item.numberLabel}</button>
    `).join("");

    appRoot.innerHTML = `
      <header class="page-header">
        <div class="page-title-wrap">
          <span class="page-eyebrow">المصطلحات العلمية · ${ch.numberLabel}</span>
          <h1 class="page-title">بطاقات المراجعة</h1>
          <p class="page-desc">انقر على البطاقة لعرض التعريف العلمي للمصطلح أو للعودة إلى المصطلح.</p>
        </div>
      </header>
      <div class="chapter-tabs">${tabsHtml}</div>
      <div class="flashcard-wrap">
        <div class="flashcard" id="flashcardBox" role="button" tabindex="0" aria-label="انقر لقلب البطاقة">
          <span class="flashcard-badge">${flashcardFlipped ? "التعريف العلمي" : "المصطلح"} · ${ratio(flashcardIndex + 1, cards.length)}</span>
          <div class="flashcard-text">${flashcardFlipped ? card.def : card.term}</div>
          <span class="flashcard-hint">انقر للقلب</span>
        </div>
        <div class="flashcard-controls">
          <button type="button" class="btn btn-secondary" id="prevCardBtn">السابق</button>
          <button type="button" class="btn btn-ghost" id="flipCardBtn">قلب البطاقة</button>
          <button type="button" class="btn btn-primary" id="nextCardBtn">التالي</button>
        </div>
      </div>
    `;

    appRoot.querySelectorAll("[data-fc-tab]").forEach((btn) => btn.addEventListener("click", () => {
      flashcardChapterId = Number(btn.dataset.fcTab);
      flashcardIndex = 0;
      flashcardFlipped = false;
      applyTheme();
  render();
    }));
    function flip() { flashcardFlipped = !flashcardFlipped; render(); }
    const box = document.getElementById("flashcardBox");
    box.addEventListener("click", flip);
    box.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); }
    });
    let touchStartX = 0;
    let touchStartY = 0;
    box.addEventListener("touchstart", (e) => {
      const t = e.changedTouches[0];
      if (!t) return;
      touchStartX = t.clientX;
      touchStartY = t.clientY;
    }, { passive: true });
    box.addEventListener("touchend", (e) => {
      const t = e.changedTouches[0];
      if (!t || cards.length < 2) return;
      const dx = t.clientX - touchStartX;
      const dy = t.clientY - touchStartY;
      if (Math.abs(dx) >= 56 && Math.abs(dx) > Math.abs(dy) * 1.8) {
        if (dx > 0) flashcardIndex = (flashcardIndex + 1) % cards.length;
        else flashcardIndex = (flashcardIndex - 1 + cards.length) % cards.length;
        flashcardFlipped = false;
        render();
      }
    }, { passive: true });
    document.getElementById("flipCardBtn").addEventListener("click", flip);
    document.getElementById("prevCardBtn").addEventListener("click", () => {
      flashcardIndex = (flashcardIndex - 1 + cards.length) % cards.length;
      flashcardFlipped = false;
      applyTheme();
  render();
    });
    document.getElementById("nextCardBtn").addEventListener("click", () => {
      flashcardIndex = (flashcardIndex + 1) % cards.length;
      flashcardFlipped = false;
      applyTheme();
  render();
    });
  }

  function questionMetaHtml(q, labelHtml) {
    const ch = getChapterById(q.chapter);
    return `
      <div class="question-meta">
        <span class="question-num-tag">${labelHtml}</span>
        <span>${ch.numberLabel}</span>
        <span>${q.worksheet}</span>
        <span>${TYPE_LABELS[q.type]}</span>
      </div>
    `;
  }

  function renderPractice() {
    if (practiceTypeFilter !== "all" && !QUESTIONS.some((q) => q.type === practiceTypeFilter)) {
      practiceTypeFilter = "all";
    }
    const list = getPracticeQuestions();
    if (practiceIndex >= list.length) practiceIndex = 0;
    const q = list[practiceIndex];

    const availableTypes = ["tf", "mcq", "match", "calc", "essay"].filter((t) => QUESTIONS.some((x) => x.type === t));
    const TYPE_FILTER_LABELS = {
      tf: "صح وخطأ",
      mcq: "اختيار من متعدد",
      match: "مزاوجة (قرن)",
      calc: "مسائل حسابية",
      essay: "علل / مقالي"
    };
    const typeFilterOptions = `<option value="all" ${practiceTypeFilter === "all" ? "selected" : ""}>جميع أنواع الأسئلة</option>` +
      availableTypes.map((t) => `<option value="${t}" ${practiceTypeFilter === t ? "selected" : ""}>${TYPE_FILTER_LABELS[t]}</option>`).join("");

    const chapterOptions = `<option value="all">جميع الفصول (${QUESTIONS.length})</option>` +
      CHAPTERS.map((c) => {
        const n = QUESTIONS.filter((x) => x.chapter === c.id).length;
        return `<option value="${c.id}" ${practiceChapterFilter === String(c.id) ? "selected" : ""}>${c.numberLabel}: ${c.title} (${n})</option>`;
      }).join("");

    const wsOptions = `<option value="all">جميع أوراق العمل</option>` +
      worksheetsForChapter(practiceChapterFilter).map(([ws, label]) =>
        `<option value="${ws}" ${practiceWorksheetFilter === String(ws) ? "selected" : ""}>${label}</option>`).join("");

    let bodyHtml = "";
    if (!q) {
      bodyHtml = `<div class="card"><p class="page-desc">لا توجد أسئلة مطابقة للتصفية الحالية.</p></div>`;
    } else {
      const saved = state.answeredPractice[q.id];
      const isBookmarked = state.bookmarks.includes(q.id);
      let answerArea = "";

      if (q.type === "essay") {
        const revealed = essayRevealed.has(q.id) || !!saved;
        answerArea = revealed ? `
          <div class="explanation-box ${saved ? (saved.isCorrect ? "is-correct" : "is-wrong") : ""}">
            <div class="explanation-title">الإجابة النموذجية</div>
            <p class="explanation-body">${q.explanation}</p>
          </div>
          ${saved ? "" : `
          <div class="self-grade">
            <span class="page-desc">قارن إجابتك بالإجابة النموذجية:</span>
            <button type="button" class="btn btn-secondary" data-self-grade="1">إجابتي صحيحة</button>
            <button type="button" class="btn btn-secondary" data-self-grade="0">إجابتي تحتاج مراجعة</button>
          </div>`}
        ` : `
          <textarea class="essay-input" placeholder="اكتب إجابتك هنا ثم اعرض الإجابة النموذجية للمقارنة" aria-label="إجابتك"></textarea>
          <button type="button" class="btn btn-primary" id="revealEssayBtn" style="margin-top: 12px;">عرض الإجابة النموذجية</button>
        `;
      } else {
        const order = getOptionOrder(q, null);
        const optionsHtml = order.map((origIdx, dispIdx) => {
          let cls = "option-btn";
          if (saved) {
            if (origIdx === q.correct) cls += " is-correct";
            else if (origIdx === saved.selected) cls += " is-wrong";
          }
          return `
            <button type="button" class="${cls}" data-option-idx="${origIdx}" ${saved ? "disabled" : ""}>
              <span class="option-letter">${OPTION_LETTERS[dispIdx]}</span>
              <span>${q.options[origIdx]}</span>
            </button>
          `;
        }).join("");
        const correctDispIdx = order.indexOf(q.correct);
        answerArea = `
          <div class="options-list">${optionsHtml}</div>
          ${saved ? `
            <div class="explanation-box ${saved.isCorrect ? "is-correct" : "is-wrong"}">
              <div class="explanation-title">${saved.isCorrect ? "إجابة صحيحة — لماذا؟" : "إجابة غير صحيحة — الإجابة الصحيحة (" + OPTION_LETTERS[correctDispIdx] + ") والتعليل:"}</div>
              <p class="explanation-body">${q.explanation}</p>
            </div>` : ""}
        `;
      }

      bodyHtml = `
        <div class="question-card">
          <div class="question-top">
            ${questionMetaHtml(q, "سؤال " + ratio(practiceIndex + 1, list.length))}
            <button type="button" class="btn btn-secondary" id="bookmarkPracticeBtn">${isBookmarked ? "محفوظ للمراجعة" : "حفظ السؤال"}</button>
          </div>
          <p class="question-instruction">${q.instruction}</p>
          <h2 class="question-stem">${q.question}</h2>
          ${renderQuestionVisual(q)}
          ${answerArea}
          <div class="question-footer">
            <button type="button" class="btn btn-secondary" id="prevPracticeBtn" ${practiceIndex === 0 ? "disabled" : ""}>السابق</button>
            <button type="button" class="btn btn-ghost" id="retryQuestionBtn" ${!saved && !essayRevealed.has(q.id) ? "disabled" : ""}>إعادة المحاولة</button>
            <button type="button" class="btn btn-primary" id="nextPracticeBtn" ${practiceIndex >= list.length - 1 ? "disabled" : ""}>السؤال التالي</button>
          </div>
        </div>
      `;
    }

    appRoot.innerHTML = `
      <header class="page-header desktop-only">
        <div class="page-title-wrap">
          <span class="page-eyebrow">تدريب تفاعلي فوري</span>
          <h1 class="page-title">التدريب مع التعليل العلمي</h1>
          <p class="page-desc">الأسئلة منقولة نصاً من أوراق العمل. اختر الإجابة ليظهر لك سبب صحتها مباشرة، ويمكنك التصفية حسب الفصل أو ورقة العمل أو نوع السؤال.</p>
        </div>
        <button type="button" class="btn btn-secondary" id="resetPracticeBtn">تصفير سجل التدريب</button>
      </header>

      <div class="mobile-only mobile-practice-bar">
        <span class="mobile-practice-summary">${list.length} سؤالاً</span>
        <div class="mobile-practice-bar-actions">
          <button type="button" class="btn ${practiceFiltersOpen ? "btn-primary" : "btn-secondary"}" id="mobileToggleFiltersBtn">تصفية</button>
          <button type="button" class="btn btn-secondary" id="mobileShufflePracticeBtn">خلط</button>
          <button type="button" class="btn btn-ghost" id="mobileResetPracticeBtn">تصفير</button>
        </div>
      </div>

      <div class="filter-bar practice-filter-bar ${practiceFiltersOpen ? "is-mobile-open" : ""}">
        <select class="select-control" id="chapterFilterSelect" aria-label="تصفية حسب الفصل">${chapterOptions}</select>
        <select class="select-control" id="wsFilterSelect" aria-label="تصفية حسب ورقة العمل">${wsOptions}</select>
        <select class="select-control" id="typeFilterSelect" aria-label="تصفية حسب نوع السؤال">${typeFilterOptions}</select>
        <button type="button" class="btn btn-secondary desktop-only" id="shufflePracticeBtn">خلط عشوائي جديد</button>
        <span class="page-desc desktop-only">${list.length} سؤالاً</span>
      </div>

      ${bodyHtml}
    `;

    document.getElementById("chapterFilterSelect").addEventListener("change", (e) => {
      practiceChapterFilter = e.target.value;
      practiceWorksheetFilter = "all";
      practiceIndex = 0;
      applyTheme();
  render();
    });
    document.getElementById("wsFilterSelect").addEventListener("change", (e) => {
      practiceWorksheetFilter = e.target.value;
      practiceIndex = 0;
      applyTheme();
  render();
    });
    document.getElementById("typeFilterSelect").addEventListener("change", (e) => {
      practiceTypeFilter = e.target.value;
      practiceIndex = 0;
      applyTheme();
  render();
    });
    const doShufflePractice = () => {
      const key = getPracticeFilterKey();
      delete practiceOrderCache[key];
      const prefix = state.activeSubject + ":";
      Array.from(practiceOptionOrders.keys()).forEach((k) => {
        if (k.startsWith(prefix)) practiceOptionOrders.delete(k);
      });
      practiceIndex = 0;
      render();
    };
    const doResetPractice = () => {
      if (window.confirm("هل تريد مسح جميع إجابات التدريب والبدء من جديد؟")) {
        state.answeredPractice = {};
        practiceOrderCache = {};
        practiceOptionOrders.clear();
        essayRevealed.clear();
        saveState();
        applyTheme();
        render();
      }
    };
    const shuffleBtn = document.getElementById("shufflePracticeBtn");
    if (shuffleBtn) shuffleBtn.addEventListener("click", doShufflePractice);
    const mobShuffleBtn = document.getElementById("mobileShufflePracticeBtn");
    if (mobShuffleBtn) mobShuffleBtn.addEventListener("click", doShufflePractice);
    const resetBtn = document.getElementById("resetPracticeBtn");
    if (resetBtn) resetBtn.addEventListener("click", doResetPractice);
    const mobResetBtn = document.getElementById("mobileResetPracticeBtn");
    if (mobResetBtn) mobResetBtn.addEventListener("click", doResetPractice);
    const mobFilterToggle = document.getElementById("mobileToggleFiltersBtn");
    if (mobFilterToggle) mobFilterToggle.addEventListener("click", () => {
      practiceFiltersOpen = !practiceFiltersOpen;
      render();
    });

    if (!q) return;

    appRoot.querySelectorAll("[data-option-idx]").forEach((btn) => btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.optionIdx);
      state.answeredPractice[q.id] = { selected: idx, isCorrect: idx === q.correct };
      saveState();
      applyTheme();
  render();
    }));
    const revealBtn = document.getElementById("revealEssayBtn");
    if (revealBtn) revealBtn.addEventListener("click", () => { essayRevealed.add(q.id); render(); });
    appRoot.querySelectorAll("[data-self-grade]").forEach((btn) => btn.addEventListener("click", () => {
      state.answeredPractice[q.id] = { selected: -1, isCorrect: btn.dataset.selfGrade === "1" };
      saveState();
      applyTheme();
  render();
    }));
    document.getElementById("bookmarkPracticeBtn").addEventListener("click", () => { toggleBookmark(q.id); render(); });
    document.getElementById("prevPracticeBtn").addEventListener("click", () => {
      if (practiceIndex > 0) {
        practiceIndex -= 1;
        render();
        if (window.innerWidth <= 768) window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
    document.getElementById("nextPracticeBtn").addEventListener("click", () => {
      if (practiceIndex < list.length - 1) {
        practiceIndex += 1;
        render();
        if (window.innerWidth <= 768) window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
    document.getElementById("retryQuestionBtn").addEventListener("click", () => {
      delete state.answeredPractice[q.id];
      essayRevealed.delete(q.id);
      saveState();
      applyTheme();
  render();
    });
  }

  function renderExamSetup() {
    const subj = SUBJECTS[state.activeSubject] || SUBJECTS[SUBJECT_KEYS[0]];
    const examCountForChapter = (chId) => {
      const baseN = AUTO.filter((q) => q.chapter === chId).length;
      const lawN = buildLawMathPractice(chId, null).length;
      return Math.min(20, baseN + lawN);
    };
    const unitOptions = CHAPTERS.map((c) => {
      const n = examCountForChapter(c.id);
      return `<option value="${c.id}" ${unitExamChapter === String(c.id) ? "selected" : ""}>${c.numberLabel}: ${c.title} — ${n} سؤالاً</option>`;
    }).join("");
    const selN = examCountForChapter(Number(unitExamChapter));

    const unitCards = CHAPTERS.map((c) => {
      const n = examCountForChapter(c.id);
      return `
        <div class="unit-card">
          <div>
            <div class="chapter-num">${c.numberLabel}</div>
            <div class="chapter-title">${c.title}</div>
            <div class="chapter-meta">${n} سؤالاً · ${Math.max(10, n)} دقيقة</div>
          </div>
          <button type="button" class="btn btn-secondary" data-unit-exam="${c.id}">ابدأ</button>
        </div>
      `;
    }).join("");

    const lawBonus = buildLawMathPractice(null, null).length;
    const totalExamPool = AUTO.length > 0 ? AUTO.length + lawBonus : lawBonus;

    // خيارات واضحة ومرتبة تصاعدياً للاختبار النهائي الشامل
    const presets = [];
    const pushPreset = (count, label) => {
      if (count > 0 && count <= totalExamPool && !presets.some((p) => p.count === count)) {
        presets.push({ count, label });
      }
    };
    if (totalExamPool > 25) pushPreset(25, "سريع (25 سؤالاً)");
    if (totalExamPool > 40) pushPreset(40, "نهائي قياسي (40 سؤالاً)");
    if (totalExamPool > 60) pushPreset(60, "مكثف (60 سؤالاً)");
    pushPreset(totalExamPool, "شامل كامل (" + totalExamPool + " سؤالاً)");

    if (!presets.some((p) => p.count === finalExamSelectedCount)) {
      const preferred = presets.find((p) => p.count === 40) || presets[presets.length - 1];
      finalExamSelectedCount = preferred ? preferred.count : totalExamPool;
    }

    const presetPillsHtml = presets.map((p) => `
      <button type="button" class="final-exam-pill ${p.count === finalExamSelectedCount ? "is-active" : ""}" data-final-preset="${p.count}">${p.label}</button>
    `).join("");

    const sourceRuleNote = (state.activeSubject === "kifayat" || state.activeSubject === "biology" || state.activeSubject === "english")
      ? "جميع الأسئلة مأخوذة نصاً من المصدر المعتمد للمادة فقط دون أي توليد."
      : "يجمع الأسئلة من مصدر المادة مع مسائل تطبيقية عشوائية على القوانين الرياضية.";

    appRoot.innerHTML = `
      <header class="page-header">
        <div class="page-title-wrap">
          <span class="page-eyebrow">${subj ? subj.name : ""} · محاكاة الاختبار النهائي</span>
          <h1 class="page-title">الاختبار النهائي الشامل واختبارات الوحدات</h1>
          <p class="page-desc">ابدأ اختباراً نهائياً شاملاً يغطي جميع فصول المادة بضغطة واحدة، أو اختر اختبار وحدة محددة أدناه.</p>
        </div>
      </header>

      <section class="final-exam-hero" aria-label="الاختبار النهائي الشامل للمادة">
        <div class="final-exam-hero-head">
          <div>
            <span class="page-eyebrow">الاختبار النهائي الشامل للمادة كاملة</span>
            <h2 class="final-exam-hero-title">اختبار نهائي شامل — ${subj ? subj.name : ""}</h2>
            <p class="final-exam-hero-desc">يوزّع الأسئلة تلقائياً وبشكل متوازن على جميع الفصول (${CHAPTERS.length} فصول) بترتيب عشوائي للأسئلة والخيارات، مع تقرير تفصيلي حسب كل فصل وتعليل لكل سؤال.</p>
          </div>
          <span class="final-exam-badge">يشمل جميع الفصول (${CHAPTERS.length})</span>
        </div>

        <div class="final-exam-controls">
          <div class="final-exam-control-group">
            <span class="final-exam-control-label">1. اختر عدد أسئلة الاختبار النهائي</span>
            <div class="final-exam-pills">${presetPillsHtml}</div>
          </div>
          <div class="final-exam-control-group">
            <span class="final-exam-control-label">2. طريقة التصحيح</span>
            <div class="final-exam-pills">
              <button type="button" class="final-exam-pill ${!finalExamInstantFeedback ? "is-active" : ""}" data-final-mode="real">اختبار فعلي (التصحيح بعد التسليم)</button>
              <button type="button" class="final-exam-pill ${finalExamInstantFeedback ? "is-active" : ""}" data-final-mode="instant">تصحيح فوري بعد كل سؤال</button>
            </div>
          </div>
        </div>

        <div class="final-exam-cta-row">
          <button type="button" class="btn btn-primary" id="startFullFinalExamBtn">ابدأ الاختبار النهائي الشامل (${finalExamSelectedCount} سؤالاً · ${Math.max(10, finalExamSelectedCount)} دقيقة)</button>
          <span class="final-exam-meta-note">${sourceRuleNote}</span>
        </div>
      </section>

      <section class="card">
        <h2 class="section-heading">اختبار وحدة محددة</h2>
        <div class="filter-bar" style="margin-bottom: 16px;">
          <select class="select-control" id="unitExamSelect" aria-label="اختيار الوحدة">${unitOptions}</select>
          <button type="button" class="btn btn-secondary" id="startUnitExamBtn">بدء اختبار الوحدة (${selN} سؤالاً)</button>
        </div>
        <div class="unit-grid">${unitCards}</div>
      </section>
    `;

    appRoot.querySelectorAll("[data-final-preset]").forEach((btn) => btn.addEventListener("click", () => {
      finalExamSelectedCount = Number(btn.dataset.finalPreset);
      render();
    }));
    appRoot.querySelectorAll("[data-final-mode]").forEach((btn) => btn.addEventListener("click", () => {
      finalExamInstantFeedback = btn.dataset.finalMode === "instant";
      render();
    }));
    document.getElementById("startFullFinalExamBtn").addEventListener("click", () => {
      const count = finalExamSelectedCount;
      const mins = Math.max(10, count);
      const title = count >= totalExamPool
        ? "الاختبار النهائي الشامل الكامل — " + (subj ? subj.name : "")
        : "الاختبار النهائي الشامل (" + count + " سؤالاً) — " + (subj ? subj.name : "");
      startExam(balancedSample(count), mins, title, { instantFeedback: finalExamInstantFeedback });
    });
    document.getElementById("unitExamSelect").addEventListener("change", (e) => {
      unitExamChapter = e.target.value;
      applyTheme();
      render();
    });
    document.getElementById("startUnitExamBtn").addEventListener("click", () => startUnitExam(Number(unitExamChapter)));
    appRoot.querySelectorAll("[data-unit-exam]").forEach((btn) => btn.addEventListener("click", () => startUnitExam(Number(btn.dataset.unitExam))));
  }

  function renderExamActive() {
    const q = examSession.questions[examSession.currentIndex];
    const currentAns = examSession.answers[q.id];
    const answered = currentAns !== undefined;
    const instant = !!examSession.instantFeedback;
    const isRight = answered && currentAns === q.correct;
    const isFlagged = !!examSession.flagged[q.id];
    const answeredTotal = Object.keys(examSession.answers).length;

    const order = getOptionOrder(q, examSession.optionOrders);
    const correctDispIdx = order.indexOf(q.correct);
    const optionsHtml = order.map((origIdx, dispIdx) => {
      let cls = "option-btn";
      if (instant && answered) {
        if (origIdx === q.correct) cls += " is-correct";
        else if (origIdx === currentAns) cls += " is-wrong";
      } else if (currentAns === origIdx) {
        cls += " is-selected";
      }
      return `
        <button type="button" class="${cls}" data-exam-opt="${origIdx}" ${instant && answered ? "disabled" : ""}>
          <span class="option-letter">${OPTION_LETTERS[dispIdx]}</span>
          <span>${q.options[origIdx]}</span>
        </button>
      `;
    }).join("");

    const navDotsHtml = examSession.questions.map((item, i) => {
      let cls = "nav-dot";
      if (i === examSession.currentIndex) cls += " is-current";
      if (examSession.answers[item.id] !== undefined) cls += " is-answered";
      if (examSession.flagged[item.id]) cls += " is-flagged";
      return `<button type="button" class="${cls}" data-jump-idx="${i}">${i + 1}</button>`;
    }).join("");

    appRoot.innerHTML = `
      <div class="mobile-only mobile-exam-hud">
        <div class="mobile-exam-hud-start">
          <span class="mobile-exam-hud-count">${ratio(examSession.currentIndex + 1, examSession.questions.length)}</span>
          <span class="timer-value js-exam-timer ${examSession.remainingSeconds <= 180 ? "is-urgent" : ""}">${formatTime(examSession.remainingSeconds)}</span>
        </div>
        <div class="mobile-exam-hud-actions">
          <button type="button" class="btn btn-secondary" id="openExamNavSheetBtn">الأسئلة</button>
          <button type="button" class="btn btn-primary" id="submitExamMobileBtn">تسليم</button>
        </div>
      </div>

      <header class="page-header exam-active-header">
        <div class="page-title-wrap">
          <span class="page-eyebrow">اختبار قيد التنفيذ</span>
          <h1 class="page-title">${examSession.title}</h1>
        </div>
        <button type="button" class="btn btn-primary" id="submitExamBtn">تسليم الاختبار</button>
      </header>

      <div class="exam-layout">
        <div class="question-card">
          <div class="question-top">
            ${questionMetaHtml(q, "سؤال " + ratio(examSession.currentIndex + 1, examSession.questions.length))}
            <button type="button" class="btn btn-secondary" id="flagExamQuestionBtn">${isFlagged ? "معلّم للمراجعة" : "تعليم للمراجعة"}</button>
          </div>
          <p class="question-instruction">${q.instruction}</p>
          <h2 class="question-stem">${q.question}</h2>
          ${renderQuestionVisual(q)}
          <div class="options-list">${optionsHtml}</div>
          ${instant && answered ? `
            <div class="explanation-box ${isRight ? "is-correct" : "is-wrong"}" style="margin-top: 16px;">
              <div class="explanation-title">${isRight ? "إجابة صحيحة — التعليل:" : "إجابة غير صحيحة — الإجابة الصحيحة: (" + OPTION_LETTERS[correctDispIdx] + ") " + q.options[q.correct]}</div>
              <p class="explanation-body">${q.explanation}</p>
            </div>` : ""}
          <div class="question-footer">
            <button type="button" class="btn btn-secondary" id="prevExamBtn" ${examSession.currentIndex === 0 ? "disabled" : ""}>السابق</button>
            <button type="button" class="btn btn-primary" id="nextExamBtn" ${examSession.currentIndex >= examSession.questions.length - 1 ? "disabled" : ""}>التالي</button>
          </div>
        </div>

        <aside>
          <div class="exam-timer-card">
            <span>الوقت المتبقي</span>
            <span class="timer-value js-exam-timer ${examSession.remainingSeconds <= 180 ? "is-urgent" : ""}" id="examTimerValue">${formatTime(examSession.remainingSeconds)}</span>
          </div>
          <div class="card">
            <div class="progress-mini-header">
              <span>تمت الإجابة</span>
              ${ratio(answeredTotal, examSession.questions.length)}
            </div>
            <div class="navigator-grid">${navDotsHtml}</div>
          </div>
        </aside>
      </div>
    `;

    appRoot.querySelectorAll("[data-exam-opt]").forEach((btn) => btn.addEventListener("click", () => {
      examSession.answers[q.id] = Number(btn.dataset.examOpt);
      applyTheme();
  render();
    }));
    document.getElementById("flagExamQuestionBtn").addEventListener("click", () => {
      examSession.flagged[q.id] = !examSession.flagged[q.id];
      applyTheme();
  render();
    });
    document.getElementById("prevExamBtn").addEventListener("click", () => {
      if (examSession.currentIndex > 0) {
        examSession.currentIndex -= 1;
        render();
        if (window.innerWidth <= 768) window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
    document.getElementById("nextExamBtn").addEventListener("click", () => {
      if (examSession.currentIndex < examSession.questions.length - 1) {
        examSession.currentIndex += 1;
        render();
        if (window.innerWidth <= 768) window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
    appRoot.querySelectorAll("[data-jump-idx]").forEach((btn) => btn.addEventListener("click", () => {
      examSession.currentIndex = Number(btn.dataset.jumpIdx);
      applyTheme();
  render();
    }));
    const openNavSheetBtn = document.getElementById("openExamNavSheetBtn");
    if (openNavSheetBtn) openNavSheetBtn.addEventListener("click", () => openMobileSheet("examNav"));
    const handleSubmitExam = () => {
      const unanswered = examSession.questions.length - Object.keys(examSession.answers).length;
      const msg = unanswered > 0
        ? "تبقى لديك " + unanswered + " سؤالاً دون إجابة. هل تريد تسليم الاختبار الآن؟"
        : "هل أنت متأكد من تسليم الاختبار وعرض النتيجة؟";
      if (window.confirm(msg)) finishExam();
    };
    document.getElementById("submitExamBtn").addEventListener("click", handleSubmitExam);
    const submitMobBtn = document.getElementById("submitExamMobileBtn");
    if (submitMobBtn) submitMobBtn.addEventListener("click", handleSubmitExam);
  }

  function renderExamResults() {
    const s = examSession.resultSummary;
    const passed = s.percentage >= 60;

    const breakdownHtml = Object.values(s.chapterStats).filter((x) => x.total > 0).map((x) => {
      const pct = Math.round((x.correct / x.total) * 100);
      return `
        <div class="breakdown-row">
          <div class="breakdown-top"><span>${x.numberLabel}: ${x.title}</span><span>${ratio(x.correct, x.total)} (${pct}%)</span></div>
          <div class="progress-track"><div class="progress-fill" style="width: ${pct}%"></div></div>
        </div>
      `;
    }).join("");

    const typeHtml = Object.entries(s.typeStats).map(([t, x]) => {
      const pct = Math.round((x.correct / x.total) * 100);
      return `
        <div class="breakdown-row">
          <div class="breakdown-top"><span>${TYPE_LABELS[t]}</span><span>${ratio(x.correct, x.total)} (${pct}%)</span></div>
          <div class="progress-track"><div class="progress-fill" style="width: ${pct}%"></div></div>
        </div>
      `;
    }).join("");

    const filtered = examSession.questions.filter((q) => {
      const isRight = examSession.answers[q.id] === q.correct;
      if (examSession.reviewFilter === "wrong") return !isRight;
      if (examSession.reviewFilter === "correct") return isRight;
      return true;
    });

    const reviewHtml = filtered.map((q) => {
      const userAns = examSession.answers[q.id];
      const isRight = userAns === q.correct;
      const num = examSession.questions.indexOf(q) + 1;
      const order = getOptionOrder(q, examSession.optionOrders);
      const userDispIdx = userAns !== undefined ? order.indexOf(userAns) : -1;
      const correctDispIdx = order.indexOf(q.correct);
      const userText = userAns !== undefined && userDispIdx !== -1 ? "(" + OPTION_LETTERS[userDispIdx] + ") " + q.options[userAns] : "لم تتم الإجابة";
      return `
        <div class="question-card">
          <div class="question-top">
            ${questionMetaHtml(q, "سؤال " + num)}
            <span class="result-tag ${isRight ? "is-correct" : "is-wrong"}">${isRight ? "صحيحة" : "خاطئة"}</span>
          </div>
          <p class="question-instruction">${q.instruction}</p>
          <h3 class="question-stem">${q.question}</h3>
          ${renderQuestionVisual(q)}
          <p class="page-desc" style="margin-bottom: 6px;">إجابتك: <strong>${userText}</strong></p>
          ${!isRight ? `<p class="page-desc answer-right">الإجابة الصحيحة: <strong>(${OPTION_LETTERS[correctDispIdx]}) ${q.options[q.correct]}</strong></p>` : ""}
          <div class="explanation-box ${isRight ? "is-correct" : "is-wrong"}">
            <div class="explanation-title">التعليل العلمي (لماذا هذه الإجابة صحيحة؟)</div>
            <p class="explanation-body">${q.explanation}</p>
          </div>
        </div>
      `;
    }).join("");

    const wrongCount = s.total - s.correctCount;

    appRoot.innerHTML = `
      <header class="page-header">
        <div class="page-title-wrap">
          <span class="page-eyebrow">${examSession.title}</span>
          <h1 class="page-title">${passed ? "اجتزت الاختبار" : "تحتاج إلى مزيد من المراجعة"}</h1>
          <p class="page-desc">راجع أداءك حسب الفصل ونوع السؤال، واطّلع على التعليل العلمي لكل سؤال.</p>
        </div>
        <div class="chapter-actions">
          <button type="button" class="btn btn-secondary" id="retryWrongBtn" ${wrongCount === 0 ? "disabled" : ""}>اختبار في الأخطاء فقط</button>
          <button type="button" class="btn btn-primary" id="newExamBtn">اختبار جديد</button>
        </div>
      </header>

      <section class="three-col-grid" style="margin-bottom: 24px;">
        <div class="stat-card">
          <div class="stat-label">النتيجة النهائية</div>
          <div class="stat-value mono-num">${s.percentage}%</div>
          <div class="stat-meta">${passed ? "ناجح" : "أقل من حد النجاح (60%)"}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">الإجابات الصحيحة</div>
          <div class="stat-value">${ratio(s.correctCount, s.total)}</div>
          <div class="stat-meta">${wrongCount} إجابة خاطئة أو متروكة</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">الزمن المستغرق</div>
          <div class="stat-value mono-num">${formatTime(s.durationUsed)}</div>
          <div class="stat-meta">من أصل <span class="mono-num">${formatTime(examSession.totalSeconds)}</span></div>
        </div>
      </section>

      <div class="study-grid" style="margin-bottom: 24px;">
        <section class="card">
          <h2 class="section-heading">الأداء حسب الفصول</h2>
          <div class="breakdown-list">${breakdownHtml}</div>
        </section>
        <section class="card">
          <h2 class="section-heading">الأداء حسب نوع السؤال</h2>
          <div class="breakdown-list">${typeHtml}</div>
        </section>
      </div>

      <div class="filter-bar">
        <button type="button" class="tab-pill ${examSession.reviewFilter === "wrong" ? "is-active" : ""}" data-rev-filter="wrong">الأخطاء فقط (${wrongCount})</button>
        <button type="button" class="tab-pill ${examSession.reviewFilter === "correct" ? "is-active" : ""}" data-rev-filter="correct">الصحيحة فقط (${s.correctCount})</button>
        <button type="button" class="tab-pill ${examSession.reviewFilter === "all" ? "is-active" : ""}" data-rev-filter="all">جميع الأسئلة (${s.total})</button>
      </div>

      <div class="review-list">
        ${reviewHtml || `<div class="card"><p class="page-desc">لا توجد أسئلة في هذا التصنيف.</p></div>`}
      </div>
    `;

    document.getElementById("newExamBtn").addEventListener("click", () => { examSession = { phase: "setup" }; render(); });
    document.getElementById("retryWrongBtn").addEventListener("click", () => {
      const wrong = examSession.questions.filter((q) => examSession.answers[q.id] !== q.correct);
      startExam(shuffleArray(wrong), Math.max(5, wrong.length), "إعادة الأخطاء — " + examSession.title);
    });
    appRoot.querySelectorAll("[data-rev-filter]").forEach((btn) => btn.addEventListener("click", () => {
      examSession.reviewFilter = btn.dataset.revFilter;
      applyTheme();
  render();
    }));
  }

  function renderExam() {
    if (!examSession) examSession = { phase: "setup" };
    if (examSession.phase === "setup") renderExamSetup();
    else if (examSession.phase === "active") renderExamActive();
    else renderExamResults();
  }

  function renderBookmarks() {
    const saved = QUESTIONS.filter((q) => state.bookmarks.includes(q.id));
    const listHtml = saved.length
      ? saved.map((q) => `
          <div class="question-card">
            <div class="question-top">
              ${questionMetaHtml(q, getChapterById(q.chapter).numberLabel)}
              <button type="button" class="btn btn-secondary" data-remove-bm="${q.id}">إزالة</button>
            </div>
            <p class="question-instruction">${q.instruction}</p>
            <h3 class="question-stem">${q.question}</h3>
            ${renderQuestionVisual(q)}
            ${q.type !== "essay" ? `<p class="page-desc answer-right">الإجابة الصحيحة: <strong>(${OPTION_LETTERS[q.correct]}) ${q.options[q.correct]}</strong></p>` : ""}
            <div class="explanation-box is-correct">
              <div class="explanation-title">${q.type === "essay" ? "الإجابة النموذجية" : "التعليل العلمي"}</div>
              <p class="explanation-body">${q.explanation}</p>
            </div>
          </div>
        `).join("")
      : `<div class="card"><p class="page-desc">لا توجد أسئلة محفوظة. يمكنك حفظ أي سؤال صعب أثناء التدريب للرجوع إليه هنا.</p></div>`;

    appRoot.innerHTML = `
      <header class="page-header">
        <div class="page-title-wrap">
          <span class="page-eyebrow">مراجعة سريعة</span>
          <h1 class="page-title">الأسئلة المحفوظة للمراجعة</h1>
          <p class="page-desc">الأسئلة التي حفظتها مع إجاباتها الصحيحة والتعليل العلمي.</p>
        </div>
      </header>
      <div class="review-list" style="margin-top: 0;">${listHtml}</div>
    `;
    appRoot.querySelectorAll("[data-remove-bm]").forEach((btn) => btn.addEventListener("click", () => {
      toggleBookmark(Number(btn.dataset.removeBm));
      applyTheme();
  render();
    }));
  }

  function renderCoordSvg(cfg) {
    const W = cfg.width || 290;
    const H = cfg.height || 236;
    const pad = 26;
    const xMin = cfg.xMin ?? -5;
    const xMax = cfg.xMax ?? 5;
    const yMin = cfg.yMin ?? -5;
    const yMax = cfg.yMax ?? 5;
    const sx = (x) => pad + ((x - xMin) / (xMax - xMin)) * (W - 2 * pad);
    const sy = (y) => H - pad - ((y - yMin) / (yMax - yMin)) * (H - 2 * pad);
    const clipId = "clip_" + Math.random().toString(36).slice(2, 9);
    const parts = [];

    // Grid lines
    for (let x = Math.ceil(xMin); x <= Math.floor(xMax); x++) {
      const px = sx(x).toFixed(1);
      parts.push(`<line x1="${px}" y1="${pad}" x2="${px}" y2="${H - pad}" class="qv-grid" />`);
    }
    for (let y = Math.ceil(yMin); y <= Math.floor(yMax); y++) {
      const py = sy(y).toFixed(1);
      parts.push(`<line x1="${pad}" y1="${py}" x2="${W - pad}" y2="${py}" class="qv-grid" />`);
    }

    // Shaded polygons (inside plot clip)
    const clipped = [];
    (cfg.polygons || []).forEach((poly) => {
      const pts = poly.points.map(([x, y]) => `${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join(" ");
      clipped.push(`<polygon points="${pts}" class="qv-shade ${poly.cls || ""}" />`);
    });

    // Lines
    (cfg.lines || []).forEach((ln) => {
      const [x1, y1] = ln.from;
      const [x2, y2] = ln.to;
      const dash = ln.dashed ? ' stroke-dasharray="6 4"' : "";
      clipped.push(`<line x1="${sx(x1).toFixed(1)}" y1="${sy(y1).toFixed(1)}" x2="${sx(x2).toFixed(1)}" y2="${sy(y2).toFixed(1)}" class="qv-line ${ln.cls || ""}"${dash} />`);
    });

    // Smooth mathematical curves
    (cfg.curves || []).forEach((cv) => {
      const pts = [];
      if (cv.preset === "w_even_2zeros") {
        for (let x = -3.6; x <= 3.601; x += 0.08) {
          const y = 0.14 * Math.pow(x * x - 4.2, 2) - 3.5;
          pts.push(`${sx(x).toFixed(1)},${sy(y).toFixed(1)}`);
        }
      } else if (cv.preset === "odd_5zeros") {
        for (let x = -3.65; x <= 3.651; x += 0.06) {
          const y = 0.075 * x * (x * x - 2.6) * (x * x - 9.6);
          pts.push(`${sx(x).toFixed(1)},${sy(y).toFixed(1)}`);
        }
      } else if (cv.points) {
        cv.points.forEach(([x, y]) => pts.push(`${sx(x).toFixed(1)},${sy(y).toFixed(1)}`));
      }
      if (pts.length) {
        clipped.push(`<polyline points="${pts.join(" ")}" fill="none" class="qv-curve" />`);
      }
    });

    // Points
    (cfg.points || []).forEach((pt) => {
      const px = sx(pt.x);
      const py = sy(pt.y);
      clipped.push(`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4.5" class="qv-dot" />`);
      if (pt.label) {
        const dx = pt.dx ?? 8;
        const dy = pt.dy ?? -8;
        clipped.push(`<text x="${(px + dx).toFixed(1)}" y="${(py + dy).toFixed(1)}" class="qv-pt-label">${pt.label}</text>`);
      }
    });

    // Axes
    const x0 = sx(0);
    const y0 = sy(0);
    const axes = [];
    if (yMin <= 0 && yMax >= 0) {
      axes.push(`<line x1="${pad - 4}" y1="${y0.toFixed(1)}" x2="${W - pad + 6}" y2="${y0.toFixed(1)}" class="qv-axis" />`);
      axes.push(`<polygon points="${W - pad + 8},${y0.toFixed(1)} ${W - pad + 1},${(y0 - 3.5).toFixed(1)} ${W - pad + 1},${(y0 + 3.5).toFixed(1)}" class="qv-axis-arrow" />`);
      axes.push(`<text x="${W - pad + 10}" y="${(y0 + 4).toFixed(1)}" class="qv-axis-label">x</text>`);
    }
    if (xMin <= 0 && xMax >= 0) {
      axes.push(`<line x1="${x0.toFixed(1)}" y1="${H - pad + 4}" x2="${x0.toFixed(1)}" y2="${pad - 6}" class="qv-axis" />`);
      axes.push(`<polygon points="${x0.toFixed(1)},${pad - 8} ${(x0 - 3.5).toFixed(1)},${pad - 1} ${(x0 + 3.5).toFixed(1)},${pad - 1}" class="qv-axis-arrow" />`);
      axes.push(`<text x="${(x0 + 6).toFixed(1)}" y="${pad - 7}" class="qv-axis-label">y</text>`);
    }
    if (xMin <= 0 && xMax >= 0 && yMin <= 0 && yMax >= 0) {
      axes.push(`<text x="${(x0 - 11).toFixed(1)}" y="${(y0 + 13).toFixed(1)}" class="qv-origin">O</text>`);
    }

    // Tick labels (every 2 units)
    const ticks = [];
    const step = cfg.tickStep || 2;
    for (let x = Math.ceil(xMin); x <= Math.floor(xMax); x++) {
      if (x !== 0 && x % step === 0 && yMin <= 0 && yMax >= 0) {
        ticks.push(`<text x="${sx(x).toFixed(1)}" y="${(y0 + 13).toFixed(1)}" text-anchor="middle" class="qv-tick">${x}</text>`);
      }
    }
    for (let y = Math.ceil(yMin); y <= Math.floor(yMax); y++) {
      if (y !== 0 && y % step === 0 && xMin <= 0 && xMax >= 0) {
        ticks.push(`<text x="${(x0 - 7).toFixed(1)}" y="${(sy(y) + 3.5).toFixed(1)}" text-anchor="end" class="qv-tick">${y}</text>`);
      }
    }

    // Region / annotation badges
    const badges = [];
    (cfg.badges || []).forEach((b) => {
      const bx = sx(b.x);
      const by = sy(b.y);
      const bw = Math.max(24, b.text.length * 8.5 + 12);
      const bh = 22;
      badges.push(
        `<g class="qv-badge">` +
          `<rect x="${(bx - bw / 2).toFixed(1)}" y="${(by - bh / 2).toFixed(1)}" width="${bw.toFixed(1)}" height="${bh}" rx="6" class="qv-badge-bg" />` +
          `<text x="${bx.toFixed(1)}" y="${(by + 4.5).toFixed(1)}" text-anchor="middle" class="qv-badge-text">${b.text}</text>` +
        `</g>`
      );
    });

    const titleHtml = cfg.title ? `<div class="qv-panel-title">${cfg.title}</div>` : "";
    return `
      <div class="qv-panel">
        ${titleHtml}
        <svg class="qv-svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${cfg.aria || "تمثيل بياني"}">
          <defs>
            <clipPath id="${clipId}">
              <rect x="${pad}" y="${pad}" width="${W - 2 * pad}" height="${H - 2 * pad}" />
            </clipPath>
          </defs>
          <rect x="${pad}" y="${pad}" width="${W - 2 * pad}" height="${H - 2 * pad}" class="qv-plot-bg" />
          ${parts.join("")}
          <g clip-path="url(#${clipId})">${clipped.join("")}</g>
          ${axes.join("")}
          ${ticks.join("")}
          ${badges.join("")}
        </svg>
      </div>
    `;
  }

  function renderQuestionVisual(q) {
    if (!q || !q.visual) return "";
    const v = q.visual;

    if (v.type === "mapping") {
      const left = v.left || [];
      const right = v.right || [];
      const rows = Math.max(left.length, right.length, 2);
      const W = 290;
      const boxTop = 28;
      const rowH = 38;
      const boxH = rows * rowH + 16;
      const H = boxTop + boxH + 14;
      const lx = 26;
      const rx = 184;
      const bw = 80;
      const midId = "arr_" + Math.random().toString(36).slice(2, 9);
      const posY = (i, len) => {
        const usable = boxH - 24;
        if (len === 1) return boxTop + boxH / 2;
        return boxTop + 20 + (i / (len - 1)) * (usable - 16);
      };
      const leftItems = left.map((val, i) => `<text x="${lx + bw / 2}" y="${(posY(i, left.length) + 5).toFixed(1)}" text-anchor="middle" class="qv-map-val">${val}</text>`).join("");
      const rightItems = right.map((val, i) => `<text x="${rx + bw / 2}" y="${(posY(i, right.length) + 5).toFixed(1)}" text-anchor="middle" class="qv-map-val">${val}</text>`).join("");
      const arrows = (v.arrows || []).map(([li, ri]) => {
        const y1 = posY(li, left.length);
        const y2 = posY(ri, right.length);
        return `<line x1="${lx + bw - 6}" y1="${y1.toFixed(1)}" x2="${rx + 4}" y2="${y2.toFixed(1)}" class="qv-map-arrow" marker-end="url(#${midId})" />`;
      }).join("");

      return `
        <div class="question-visual" dir="ltr">
          <svg class="qv-svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="مخطط سهمي للعلاقة">
            <defs>
              <marker id="${midId}" markerWidth="8" markerHeight="8" refX="6" refY="3.5" orient="auto">
                <polygon points="0 0, 7 3.5, 0 7" class="qv-map-head" />
              </marker>
            </defs>
            <text x="${lx + bw / 2}" y="18" text-anchor="middle" class="qv-map-title">${v.leftLabel || "المجال"}</text>
            <text x="${rx + bw / 2}" y="18" text-anchor="middle" class="qv-map-title">${v.rightLabel || "المدى"}</text>
            <rect x="${lx}" y="${boxTop}" width="${bw}" height="${boxH}" rx="12" class="qv-map-box" />
            <rect x="${rx}" y="${boxTop}" width="${bw}" height="${boxH}" rx="12" class="qv-map-box" />
            ${arrows}
            ${leftItems}
            ${rightItems}
          </svg>
        </div>
      `;
    }

    if (v.type === "table") {
      const headers = (v.headers || ["x", "y"]).map((h) => `<th>${h}</th>`).join("");
      const rowsHtml = (v.rows || []).map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("");
      return `
        <div class="question-visual">
          <table class="qv-table" dir="ltr">
            <thead><tr>${headers}</tr></thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      `;
    }

    if (v.type === "coord") {
      return `<div class="question-visual" dir="ltr">${renderCoordSvg(v)}</div>`;
    }

    if (v.type === "coord-pair") {
      const panels = (v.panels || []).map((p) => renderCoordSvg(p)).join("");
      return `<div class="question-visual qv-pair" dir="rtl">${panels}</div>`;
    }

    if (v.type === "fish-fin") {
      return `
        <div class="question-visual" dir="ltr">
          <svg class="qv-svg" viewBox="0 0 340 165" width="340" height="165" role="img" aria-label="رسم توضيحي لزعانف السمكة">
            <!-- Dorsal fin -->
            <path d="M 122 44 C 142 16, 186 16, 206 42 Z" class="qv-bio-fin" />
            <!-- Tail (caudal) fin -->
            <path d="M 74 78 L 28 42 C 42 68, 42 92, 28 118 L 74 86 Z" class="qv-bio-fin" />
            <!-- Anal fin -->
            <path d="M 102 108 C 112 132, 134 134, 144 114 Z" class="qv-bio-fin" />
            <!-- Pelvic fin -->
            <path d="M 164 116 C 170 138, 188 140, 194 116 Z" class="qv-bio-fin" />
            <!-- Body -->
            <path d="M 72 82 C 95 36, 232 26, 298 76 C 304 80, 304 86, 296 90 C 236 130, 102 126, 72 82 Z" class="qv-bio-body" />
            <!-- Gill cover -->
            <path d="M 244 50 C 234 68, 234 94, 244 110" fill="none" class="qv-bio-gill" />
            <!-- Eye -->
            <circle cx="272" cy="70" r="5" class="qv-bio-eye" />
            <!-- Highlighted Pectoral fin (front lower near gill) -->
            <path d="M 232 95 C 218 114, 202 120, 194 112 C 204 100, 214 90, 232 95 Z" class="qv-bio-target" />
            <!-- Callout pointer -->
            <line x1="214" y1="112" x2="244" y2="142" class="qv-bio-pointer" />
            <circle cx="254" cy="146" r="13" class="qv-badge-bg" />
            <text x="254" y="151" text-anchor="middle" class="qv-badge-text">؟</text>
          </svg>
        </div>
      `;
    }

    return "";
  }

  function formatMathText(text) {
    if (!text) return text;
    const tokens = [];
    const PH_START = "\uE000";
    const PH_END = "\uE001";
    const store = (html) => {
      const idx = tokens.length;
      tokens.push(html);
      return PH_START + idx + PH_END;
    };
    const expand = (s) => {
      let res = s;
      let guard = 0;
      while (res.includes(PH_START) && guard < 16) {
        res = res.replace(/\uE000(\d+)\uE001/g, (_, i) => tokens[Number(i)]);
        guard += 1;
      }
      return res;
    };

    const idxMap = { "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "ⁿ": "n" };

    function buildMatrixHtml(body, isDet) {
      const rows = body.split(";").map((r) => r.trim()).filter(Boolean);
      if (!rows.length) return null;
      const parsedRows = rows.map((row) => {
        if (row.includes(",")) {
          return row.split(",").map((c) => c.trim()).filter((c) => c !== "");
        }
        if (/\s{2,}/.test(row)) {
          return row.split(/\s{2,}/).map((c) => c.trim()).filter((c) => c !== "");
        }
        const glued = row.replace(/(\S)\s*\/\s*(\S)/g, "$1/$2");
        return glued.split(/\s+/).map((c) => c.trim()).filter((c) => c !== "");
      });
      const colCount = Math.max(...parsedRows.map((r) => r.length));
      if (colCount < 1) return null;
      const cellsHtml = parsedRows
        .map((r) => {
          const padded = r.slice();
          while (padded.length < colCount) padded.push("");
          return padded.map((cell) => `<span class="math-mat-cell">${renderInner(cell)}</span>`).join("");
        })
        .join("");
      const cls = isDet ? "math-matrix math-det" : "math-matrix";
      return store(
        `<span class="${cls}" role="math"><span class="math-mat-grid" style="grid-template-columns: repeat(${colCount}, minmax(1.4ch, auto));">${cellsHtml}</span></span>`
      );
    }

    function buildPiecewiseHtml(body) {
      const rows = body.split(";").map((r) => r.trim()).filter(Boolean);
      if (rows.length < 2) return null;
      const rowsHtml = rows.map((row) => {
        const commaIdx = row.indexOf(",");
        if (commaIdx !== -1) {
          const expr = renderInner(row.slice(0, commaIdx).trim());
          const cond = renderInner(row.slice(commaIdx + 1).trim());
          return `<span class="math-pw-expr">${expr}</span><span class="math-pw-cond">, ${cond}</span>`;
        }
        return `<span class="math-pw-expr">${renderInner(row)}</span><span class="math-pw-cond"></span>`;
      }).join("");
      return store(
        `<span class="math-piecewise" role="math"><span class="math-pw-brace" aria-hidden="true">{</span><span class="math-pw-grid">${rowsHtml}</span></span>`
      );
    }

    function renderInner(str) {
      let out = str;

      // 0) حماية كيانات HTML ووحدات القياس الفيزيائية والكيميائية
      out = out.replace(/&(?:lt|gt|amp|nbsp);/g, (ent) => store(ent));
      out = out.replace(/L·atm\/\(mol·K\)|\b(?:kJ|J|g|kg|mg|L|mL|mol)\/(?:mol|mL|L|s|min|h|K)(?!\w)|\b(?:m|km|cm)\/s²?(?!\w)|\bN\/m²?(?!\w)/g, (unit) => store(unit));

      // 0b) الدالة متعددة التعريف: { x - 2 , x < -1 ; x + 3 , x ≥ -1 }
      out = out.replace(/\{([^{}]+;[^{}]+)\}/g, (m, body) => buildPiecewiseHtml(body) || m);

      // 0c) المصفوفات متعددة الصفوف [ ... ; ... ]
      out = out.replace(/(?<!\[)\[([^\[\]]+;[^\[\]]+)\](?!\])/g, (m, body) => buildMatrixHtml(body, false) || m);

      // 0d) المحددات متعددة الصفوف | ... ; ... |
      out = out.replace(/\|([^|]+;[^|]+)\|/g, (m, body) => buildMatrixHtml(body, true) || m);

      // 0e) مصفوفة الصف الواحد المفصولة بمسافتين أو أكثر مثل [4  0  2]
      out = out.replace(/(?<!\[)\[\s*([^\[\];]+?\s{2,}[^\[\];]+?)\s*\](?!\])/g, (m, body) => buildMatrixHtml(body, false) || m);

      // 0f) مصفوفة 1×1 مثل [2] عندما تكون هي كامل التعبير
      out = out.replace(/^\[\s*(-?\d+(?:\.\d+)?)\s*\]$/, (m, body) => buildMatrixHtml(body, false) || m);

      // 1) الجذور مع أقواس (بما فيها الأقواس المتداخلة مثل ⁴√((x - 3)⁸) أو √(b² - 4ac))
      let radGuard = 0;
      while (radGuard < 16) {
        const m = /([³⁴⁵⁶⁷⁸⁹ⁿ]?)√\(/.exec(out);
        if (!m) break;
        const startPos = m.index;
        const idx = m[1];
        const openPos = startPos + m[0].length - 1;
        let depth = 0;
        let closePos = -1;
        for (let i = openPos; i < out.length; i++) {
          if (out[i] === "(") depth += 1;
          else if (out[i] === ")") {
            depth -= 1;
            if (depth === 0) { closePos = i; break; }
          }
        }
        if (closePos === -1) break;
        const body = out.slice(openPos + 1, closePos);
        const idxHtml = idx ? `<span class="math-rad-index">${idxMap[idx] || idx}</span>` : "";
        const innerBody = renderInner(body);
        const ph = store(`<span class="math-rad">${idxHtml}<span class="math-rad-sign">√</span><span class="math-rad-body">${innerBody}</span></span>`);
        out = out.slice(0, startPos) + ph + out.slice(closePos + 1);
        radGuard += 1;
      }

      // 2) الجذور البسيطة: √7 أو ³√27 أو ⁶√81 أو √a
      out = out.replace(/([³⁴⁵⁶⁷⁸⁹ⁿ]?)√([A-Za-z0-9π²³⁴⁵⁶⁷⁸⁹⁰¹⁺⁻ⁿᵐ]+)/g, (_, idx, body) => {
        const idxHtml = idx ? `<span class="math-rad-index">${idxMap[idx] || idx}</span>` : "";
        return store(`<span class="math-rad">${idxHtml}<span class="math-rad-sign">√</span><span class="math-rad-body">${body}</span></span>`);
      });

      // 3) الأسس باستخدام ^ مثل 27^(2/3) أو x^(4/5) أو 16^(-1/2) أو i^25
      out = out.replace(/\^\(([^()]+)\)/g, (_, exp) => {
        const innerExp = renderInner(exp.trim());
        return store(`<sup class="math-sup">${innerExp}</sup>`);
      });
      out = out.replace(/\^(-?[0-9]+|[A-Za-z])/g, (_, exp) =>
        store(`<sup class="math-sup">${exp}</sup>`)
      );

      // 4) الرموز السفلية مثل P_(1×9) و A_(4×3) و C_x و m_23
      out = out.replace(/_\(([^()]+)\)/g, (_, sub) =>
        store(`<sub class="math-sub">${sub}</sub>`)
      );
      out = out.replace(/_([A-Za-z0-9]+)/g, (_, sub) =>
        store(`<sub class="math-sub">${sub}</sub>`)
      );

      // 5) الكسور الاعتيادية (مع دعم القوى والجذور والأقواس والكسور العشرية و π λ ν θ و |A| والرموز السفلية)
      const ATOM = "(?:[A-Za-z0-9.πλνθΔ₀₁₂₃₄₅₆₇₈₉²³⁴⁵⁶⁷⁸⁹⁰¹⁺⁻ⁿᵐ|]|\\uE000\\d+\\uE001)+";
      const makeFrac = (num, den) =>
        store(`<span class="math-frac"><span class="math-frac-num">${num.trim()}</span><span class="math-frac-den">${den.trim()}</span></span>`);

      // 5a) حاصل ضرب قوسين أو أكثر على قوس: (x - 3)(x + 3) / (x - 3)
      out = out.replace(/((?:\([^()]+\)){2,})\s*\/\s*\(([^()]+)\)/g, (_, num, den) => makeFrac(num, den));

      // 5b) (بسط) / (مقام)
      let fracGuard = 0;
      while (out.includes("/") && fracGuard < 10) {
        const before = out;
        out = out.replace(/\(([^()]+)\)\s*\/\s*\(([^()]+)\)/g, (_, num, den) => makeFrac(num, den));
        // 5c) (بسط) / مقام
        out = out.replace(new RegExp("\\(([^()]+)\\)\\s*\\/\\s*(" + ATOM + ")", "g"), (_, num, den) => makeFrac(num, den));
        // 5d) بسط / (مقام)
        out = out.replace(new RegExp("(" + ATOM + ")\\s*\\/\\s*\\(([^()]+)\\)", "g"), (_, num, den) => makeFrac(num, den));
        // 5e) نسب كيميائية أو لفظية متعددة الكلمات داخل أقواس مثل (2 mol CS₂ / 1 mol S₈) أو (الناتج الفعلي / الناتج النظري)
        out = out.replace(/\(([^()/=<>]+?\s+\S+)\s+\/\s+(\S+\s+[^()/=<>]+?)\)/g, (_, num, den) => "(" + makeFrac(num, den) + ")");
        // 5f) بسط / مقام (مع التعامل السليم مع الإشارة السالبة الأحادية مثل -3/5 أو (-1/2))
        out = out.replace(new RegExp("(^|[=(\\[,\\s·×→±])(-?)(" + ATOM + ")\\s*\\/\\s*(" + ATOM + ")", "g"), (_, lead, neg, num, den) => {
          const sign = neg ? "−" : "";
          return lead + sign + makeFrac(num, den);
        });
        if (out === before) break;
        fracGuard += 1;
      }

      return out;
    }

    return expand(renderInner(text));
  }

  const MATH_FORMAT_SUBJECTS = new Set(["math", "chemistry", "physics"]);
  function enhanceMathInDOM(root) {
    if (!root || !MATH_FORMAT_SUBJECTS.has(state.activeSubject)) return;
    root.querySelectorAll('bdi[dir="ltr"]:not(.mono-num), .law-formula').forEach((el) => {
      if (el.querySelector(".math-frac, .math-rad, .math-sup, .math-matrix, .math-piecewise")) return;
      const raw = el.innerHTML;
      if (
        raw.includes("/") ||
        raw.includes("√") ||
        raw.includes("^") ||
        /_[A-Za-z0-9(]/.test(raw) ||
        raw.includes(";") ||
        /\[\s*[^\]]+\s{2,}[^\]]+\s*\]/.test(raw) ||
        /^\[\s*-?\d+(?:\.\d+)?\s*\]$/.test(raw.trim())
      ) {
        el.innerHTML = formatMathText(raw);
      }
    });
  }

  function renderSim3D() {
    const allSims = (window.SIM3D && window.SIM3D.SIMS) || [];
    const sims = allSims.filter((s) => s.subject === state.activeSubject);
    if (!sims.length) {
      currentView = "overview";
      renderOverview();
      return;
    }
    const current = sims.find((s) => s.id === activeSimId) || sims[0];
    activeSimId = current.id;

    const tabsHtml = sims.map((s) => `
      <button type="button" class="tab-pill ${s.id === current.id ? "is-active" : ""}" data-sim-tab="${s.id}">${s.title}</button>
    `).join("");

    let controlsHtml = "";
    if (current.id === "vsepr") {
      controlsHtml = `
        <div class="sim3d-control-item">
          <label for="simMolSelect">اختر الجزيء</label>
          <select class="select-control" id="simMolSelect">
            <option value="BeCl2" ${simParams.molecule === "BeCl2" ? "selected" : ""}>BeCl₂ — خطي (180°)</option>
            <option value="BF3" ${simParams.molecule === "BF3" ? "selected" : ""}>BF₃ — مثلث مستوٍ (120°)</option>
            <option value="CH4" ${simParams.molecule === "CH4" ? "selected" : ""}>CH₄ — رباعي الأوجه (109.5°)</option>
            <option value="NH3" ${simParams.molecule === "NH3" ? "selected" : ""}>NH₃ — هرم ثلاثي (107°)</option>
            <option value="H2O" ${simParams.molecule === "H2O" ? "selected" : ""}>H₂O — منحني (104.5°)</option>
          </select>
        </div>
      `;
    } else if (current.id === "bohr") {
      controlsHtml = `
        <div class="sim3d-control-item">
          <label for="simLevelRange">مستوى الطاقة: <bdi dir="ltr" id="simLevelVal">n = ${Math.round(simParams.level)}</bdi></label>
          <input type="range" id="simLevelRange" min="1" max="4" step="0.01" value="${simParams.level}" />
        </div>
      `;
    } else if (current.id === "lattice") {
      controlsHtml = `
        <button type="button" class="btn ${simParams.strike ? "btn-primary" : "btn-secondary"}" id="simStrikeBtn">
          ${simParams.strike ? "إعادة البلورة سليمة" : "تطبيق قوة خارجية (طرق البلورة)"}
        </button>
      `;
    } else if (current.id === "gas") {
      controlsHtml = `
        <div class="sim3d-control-item">
          <label for="simTempRange">درجة الحرارة: <bdi dir="ltr" id="simTempVal">${Math.round(simParams.temp)} K</bdi></label>
          <input type="range" id="simTempRange" min="150" max="600" step="1" value="${simParams.temp}" />
        </div>
        <div class="sim3d-control-item">
          <label for="simVolRange">الحجم النسبي: <bdi dir="ltr" id="simVolVal">${simParams.volume.toFixed(2)}x</bdi></label>
          <input type="range" id="simVolRange" min="0.4" max="1.0" step="0.01" value="${simParams.volume}" />
        </div>
      `;
    } else if (current.id === "emwave") {
      controlsHtml = `
        <div class="sim3d-control-item">
          <label for="simFreqRange">التردد: <bdi dir="ltr" id="simFreqVal">${simParams.freq.toFixed(2)}</bdi></label>
          <input type="range" id="simFreqRange" min="0.8" max="4.0" step="0.02" value="${simParams.freq}" />
        </div>
      `;
    } else if (current.id === "projectile") {
      controlsHtml = `
        <div class="sim3d-control-item">
          <label for="simAngleRange">زاوية الإطلاق: <bdi dir="ltr" id="simAngleVal">${simParams.angle}°</bdi></label>
          <input type="range" id="simAngleRange" min="15" max="80" step="0.5" value="${simParams.angle}" />
        </div>
        <div class="sim3d-control-item">
          <label for="simSpeedRange">السرعة الابتدائية: <bdi dir="ltr" id="simSpeedVal">${Number(simParams.speed).toFixed(1)} m/s</bdi></label>
          <input type="range" id="simSpeedRange" min="10" max="24" step="0.1" value="${simParams.speed}" />
        </div>
      `;
    }

    appRoot.innerHTML = `
      <header class="page-header">
        <div class="page-title-wrap">
          <span class="page-eyebrow">${current.subjectLabel}</span>
          <h1 class="page-title">مختبر المحاكاة ثلاثية الأبعاد</h1>
          <p class="page-desc">${current.desc} (اسحب بالماوس لتدوير المشهد ثلاثي الأبعاد، واستخدم العجلة للتكبير والتصغير).</p>
        </div>
        <div class="chapter-actions">
          <label for="simQualitySelect" class="page-eyebrow">جودة الرسوميات</label>
          <select class="select-control" id="simQualitySelect" aria-label="جودة الرسوميات">
            <option value="high" ${state.simQuality === "high" ? "selected" : ""}>عالية (واقعية)</option>
            <option value="medium" ${state.simQuality === "medium" ? "selected" : ""}>متوسطة (متوازنة)</option>
            <option value="low" ${state.simQuality === "low" ? "selected" : ""}>منخفضة (أداء سريع)</option>
          </select>
        </div>
      </header>

      <div class="chapter-tabs" aria-label="اختيار المحاكاة">${tabsHtml}</div>

      <div class="sim3d-stage" id="sim3dContainer"></div>
      <div class="sim3d-readout" id="sim3dReadout">جاري تحميل المشهد ثلاثي الأبعاد...</div>
      <div class="sim3d-controls">${controlsHtml}</div>
    `;

    const container = document.getElementById("sim3dContainer");
    const readout = document.getElementById("sim3dReadout");
    const mountCurrent = () => {
      if (window.SIM3D) {
        window.SIM3D.mount(container, current.id, simParams, (html) => {
          if (readout) {
            readout.innerHTML = html;
            enhanceMathInDOM(readout);
          }
        }, state.simQuality);
      }
    };
    mountCurrent();

    const qualitySelect = document.getElementById("simQualitySelect");
    if (qualitySelect) {
      qualitySelect.addEventListener("change", (e) => {
        state.simQuality = e.target.value;
        saveState();
        mountCurrent();
      });
    }

    appRoot.querySelectorAll("[data-sim-tab]").forEach((btn) => btn.addEventListener("click", () => {
      activeSimId = btn.dataset.simTab;
      render();
    }));

    const molSelect = document.getElementById("simMolSelect");
    if (molSelect) {
      molSelect.addEventListener("change", (e) => {
        simParams.molecule = e.target.value;
        if (window.SIM3D) window.SIM3D.updateParams(simParams);
      });
    }

    const levelRange = document.getElementById("simLevelRange");
    if (levelRange) {
      const levelVal = document.getElementById("simLevelVal");
      levelRange.addEventListener("input", (e) => {
        simParams.level = Number(e.target.value);
        if (levelVal) levelVal.textContent = "n = " + Math.round(simParams.level);
        if (window.SIM3D) window.SIM3D.updateParams(simParams);
      });
      levelRange.addEventListener("change", (e) => {
        simParams.level = Math.round(Number(e.target.value));
        e.target.value = String(simParams.level);
        if (levelVal) levelVal.textContent = "n = " + simParams.level;
        if (window.SIM3D) window.SIM3D.updateParams(simParams);
      });
    }

    const bindRange = (id, key, valId, fmt) => {
      const el = document.getElementById(id);
      if (!el) return;
      const valEl = document.getElementById(valId);
      el.addEventListener("input", (e) => {
        simParams[key] = Number(e.target.value);
        if (valEl) valEl.textContent = fmt(simParams[key]);
        if (window.SIM3D) window.SIM3D.updateParams(simParams);
      });
    };

    bindRange("simTempRange", "temp", "simTempVal", (v) => Math.round(v) + " K");
    bindRange("simVolRange", "volume", "simVolVal", (v) => v.toFixed(2) + "x");
    bindRange("simFreqRange", "freq", "simFreqVal", (v) => v.toFixed(2));
    bindRange("simAngleRange", "angle", "simAngleVal", (v) => v + "°");
    bindRange("simSpeedRange", "speed", "simSpeedVal", (v) => v.toFixed(1) + " m/s");

    const strikeBtn = document.getElementById("simStrikeBtn");
    if (strikeBtn) strikeBtn.addEventListener("click", () => {
      simParams.strike = simParams.strike ? 0 : 1;
      strikeBtn.textContent = simParams.strike ? "إعادة البلورة سليمة" : "تطبيق قوة خارجية (طرق البلورة)";
      strikeBtn.className = "btn " + (simParams.strike ? "btn-primary" : "btn-secondary");
      if (window.SIM3D) window.SIM3D.updateParams(simParams);
    });
  }

  function render() {
    if (window.SIM3D && currentView !== "sim3d") window.SIM3D.stopCurrent();
    updateSidebarMetrics();
    if (currentView === "overview") renderOverview();
    else if (currentView === "study") renderStudy();
    else if (currentView === "flashcards") renderFlashcards();
    else if (currentView === "source") renderSourceViewer();
    else if (currentView === "sim3d") renderSim3D();
    else if (currentView === "practice") renderPractice();
    else if (currentView === "exam") renderExam();
    else if (currentView === "bookmarks") renderBookmarks();
    enhanceMathInDOM(appRoot);
  }

  document.querySelectorAll(".nav-item[data-view]").forEach((btn) => btn.addEventListener("click", () => setView(btn.dataset.view)));
  document.querySelectorAll(".mobile-tab-btn[data-mobile-nav]").forEach((btn) => btn.addEventListener("click", () => {
    const nav = btn.dataset.mobileNav;
    if (nav === "more") {
      openMobileSheet("more");
    } else {
      closeMobileSheet();
      setView(nav);
    }
  }));
  const mobileSubjectBtn = document.getElementById("mobileSubjectBtn");
  if (mobileSubjectBtn) mobileSubjectBtn.addEventListener("click", () => openMobileSheet("subjects"));
  if (mobileSheetBackdrop) mobileSheetBackdrop.addEventListener("click", closeMobileSheet);
  const lessonQuizBackdrop = document.getElementById("lessonQuizBackdrop");
  if (lessonQuizBackdrop) lessonQuizBackdrop.addEventListener("click", closeLessonQuizModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeMobileSheet();
      closeLessonQuizModal();
    }
  });
  document.getElementById("themeToggleBtn").addEventListener("click", toggleTheme);
  document.getElementById("themeToggleMobile").addEventListener("click", toggleTheme);
  const menuBtn = document.getElementById("menuToggleBtn");
  if (menuBtn) menuBtn.addEventListener("click", openMobileSidebar);
  if (sidebarBackdrop) sidebarBackdrop.addEventListener("click", closeMobileSidebar);

  const subjectSelect = document.getElementById("subjectSelect");
  if (subjectSelect) {
    subjectSelect.innerHTML = SUBJECT_KEYS.map((k) => {
      const s = SUBJECTS[k];
      return `<option value="${s.id}" ${s.id === state.activeSubject ? "selected" : ""}>${s.name} (${s.questions.length})</option>`;
    }).join("");
    subjectSelect.addEventListener("change", (e) => {
      switchSubject(e.target.value);
    });
  }
  syncSubject();
  applyTheme();
  render();

  // ==================== Offline PWA Support (Service Worker) ====================
  function setOfflineUi(stateName) {
    const btn = document.getElementById("offlineStatusBtn");
    const txt = document.getElementById("offlineStatusText");
    if (!btn || !txt) return;
    btn.classList.toggle("is-ready", stateName === "ready");
    if (stateName === "ready") {
      txt.textContent = "جاهز بدون إنترنت (الأسئلة والدروس)";
    } else if (stateName === "saving") {
      txt.textContent = "جاري الحفظ بدون إنترنت...";
    } else if (stateName === "unsupported") {
      txt.textContent = "الحفظ أوفلاين متاح عبر رابط HTTPS";
    } else {
      txt.textContent = "تحديث نسخة العمل بدون إنترنت";
    }
  }

  if ("serviceWorker" in navigator) {
    const hadController = !!navigator.serviceWorker.controller;
    let refreshing = false;

    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (hadController && !refreshing) {
        refreshing = true;
        window.location.reload();
      }
    });

    window.addEventListener("load", () => {
      navigator.serviceWorker
        .register("./sw.js?v=7", { scope: "./", updateViaCache: "none" })
        .then((reg) => {
          if (typeof reg.update === "function") reg.update().catch(() => {});
          if (reg.active) setOfflineUi("ready");
          else setOfflineUi("saving");
          navigator.serviceWorker.ready.then(() => setOfflineUi("ready"));
        })
        .catch(() => setOfflineUi("unsupported"));
    });

    navigator.serviceWorker.addEventListener("message", (event) => {
      if (event.data && event.data.type === "CACHE_READY") {
        setOfflineUi("ready");
      }
    });

    const offlineBtn = document.getElementById("offlineStatusBtn");
    if (offlineBtn) {
      offlineBtn.addEventListener("click", () => {
        setOfflineUi("saving");
        navigator.serviceWorker.ready
          .then((reg) => {
            if (reg.active) {
              reg.active.postMessage({ type: "CACHE_CORE" });
            } else {
              setOfflineUi("ready");
            }
          })
          .catch(() => setOfflineUi("unsupported"));
      });
    }
  } else {
    setOfflineUi("unsupported");
  }
})();
