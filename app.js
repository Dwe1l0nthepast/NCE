(() => {
  const PROGRESS_KEY = "nce_progress_v1";
  const loadedScripts = new Set();
  const bookPromises = new Map();

  // ==================== 本地进度存储 + 记住上次学习位置 ====================
  function createEmptyProgress() {
    return {
      version: 1,
      updatedAt: Date.now(),
      lastBook: 2,
      lastLesson: 1,
      lessons: {},
      vocab: {},
      grammar: {}
    };
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        return {
          version: 1,
          updatedAt: p.updatedAt || Date.now(),
          lastBook: p.lastBook || 2,
          lastLesson: p.lastLesson || 1,
          lessons: p.lessons || {},
          vocab: p.vocab || {},
          grammar: p.grammar || {}
        };
      }
    } catch {
      // ignore
    }
    return createEmptyProgress();
  }

  const progress = loadProgress();

  function saveProgress() {
    progress.updatedAt = Date.now();
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // ignore
    }
  }

  function isDone(bucket, id) {
    return progress[bucket]?.[id]?.status === "done";
  }

  function setDone(bucket, id, flag) {
    const rec = progress[bucket][id] || { status: "learning", wrongCount: 0, updatedAt: Date.now() };
    rec.status = flag ? "done" : "learning";
    rec.updatedAt = Date.now();
    progress[bucket][id] = rec;
    saveProgress();
  }

  function recordWrong(bucket, id) {
    const rec = progress[bucket][id] || { status: "learning", wrongCount: 0, updatedAt: Date.now() };
    rec.wrongCount = (rec.wrongCount || 0) + 1;
    rec.updatedAt = Date.now();
    progress[bucket][id] = rec;
    saveProgress();
  }

  function getWrongCount(bucket, id) {
    return progress[bucket]?.[id]?.wrongCount || 0;
  }

  // ==================== 应用状态 ====================
  const state = {
    activeTab: "overview",
    speechRate: 1.0,
    currentBook: progress.lastBook || 2,
    currentLessonNum: progress.lastLesson || 1,
    lessonSearch: "",
    lessonStatus: "all",
    readerMode: "both", // both | hide-en | hide-cn
    yingshiTab: "notes", // notes | syntax
    isPlayingLesson: false,
    playToken: 0,

    vocabBook: "all",
    vocabSearch: "",
    vocabStatus: "all",
    vocabPage: 1,
    vocabPageSize: 50,
    maskVocabEn: false,
    maskVocabCn: false,

    grammarModule: "all",
    grammarSearch: "",
    grammarStatus: "all",
    maskGrammarLogic: false,

    quiz: {
      mode: "translate-b2",
      questions: [],
      index: 0,
      score: 0,
      answered: false
    }
  };

  // ==================== 工具函数 ====================
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function debounce(fn, wait = 150) {
    let t = null;
    return (...args) => {
      clearTimeout(t);
      t = setTimeout(() => fn(...args), wait);
    };
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toastBanner");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2500);
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // ==================== 动态按需脚本加载 ====================
  function loadScriptOnce(src) {
    if (!src || loadedScripts.has(src)) return Promise.resolve();
    const ver = window.NCE_DATA_VERSION ? `?v=${encodeURIComponent(window.NCE_DATA_VERSION)}` : "";
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = `${src}${ver}`;
      s.async = false;
      s.onload = () => {
        loadedScripts.add(src);
        resolve();
      };
      s.onerror = () => reject(new Error(`加载失败: ${src}`));
      document.head.appendChild(s);
    });
  }

  async function ensureBookLessonsLoaded(bookNum) {
    const cfg = window.NCE_BOOKS.find((b) => b.book === bookNum);
    if (!cfg || !cfg.lessonScript) return;
    const key = `L:${bookNum}`;
    if (bookPromises.has(key)) return bookPromises.get(key);
    const p = (async () => {
      await loadScriptOnce(cfg.lessonScript);
      if (cfg.notesScript) {
        await loadScriptOnce(cfg.notesScript);
      }
      // 同步合并中英文标题到已加载课文
      const notesMap = window.NCE.lessonNotes[bookNum] || {};
      (window.NCE.lessons[bookNum] || []).forEach((l) => {
        const note = notesMap[String(l.num)];
        if (note && note.t && !l.title) {
          l.title = note.t;
          l._search = `${l._search} ${note.t.toLowerCase()}`;
        }
      });
    })();
    bookPromises.set(key, p);
    try {
      await p;
    } finally {
      bookPromises.delete(key);
    }
  }

  async function ensureVocabLoaded(book = "all") {
    if (book === "all") {
      const scripts = window.NCE_BOOKS.map((b) => b.vocabScript).filter(Boolean);
      await Promise.all(scripts.map((s) => loadScriptOnce(s)));
      return;
    }
    const cfg = window.NCE_BOOKS.find((b) => String(b.book) === String(book));
    if (cfg?.vocabScript) await loadScriptOnce(cfg.vocabScript);
  }

  async function ensureGrammarLoaded() {
    await loadScriptOnce("data/grammar.js");
  }

  // ==================== 纯正英文双语音引擎（兼容国产安卓手机） ====================
  let enVoice = null;
  let currentAudio = null;
  const isAndroid = /Android/i.test(navigator.userAgent || "");

  function pickEnglishVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    const enVoices = voices.filter((v) => v.lang && /^en([-_]|$)/i.test(v.lang));
    if (enVoices.length === 0) {
      enVoice = null;
      return null;
    }
    const preferred = enVoices.find((v) =>
      /Google US|Samantha|Alex|Aria|Guy|Jenny|Zira|David|English/i.test(v.name)
    );
    enVoice = preferred || (isAndroid ? null : enVoices[0]);
    return enVoice;
  }

  if ("speechSynthesis" in window) {
    pickEnglishVoice();
    window.speechSynthesis.onvoiceschanged = pickEnglishVoice;
  }

  function stopAudio() {
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.onended = null;
      currentAudio.onerror = null;
      currentAudio = null;
    }
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  function speakEnglish(text, onEnd) {
    const clean = String(text || "").trim();
    if (!clean) {
      if (onEnd) onEnd();
      return;
    }
    stopAudio();
    if ("speechSynthesis" in window) pickEnglishVoice();

    // 若确认有本地纯正英文语音包，直接走离线合成；否则走国内直连美音在线 TTS
    if (enVoice && "speechSynthesis" in window) {
      const utter = new SpeechSynthesisUtterance(clean);
      utter.lang = "en-US";
      utter.rate = state.speechRate;
      utter.voice = enVoice;
      utter.onend = () => onEnd && onEnd();
      utter.onerror = () => onEnd && onEnd();
      window.speechSynthesis.speak(utter);
      return;
    }

    const isSingleWord = !clean.includes(" ") && clean.length <= 24;
    const spd = state.speechRate < 1.0 ? 2 : 3;
    const enc = encodeURIComponent(clean);
    const primaryUrl = isSingleWord
      ? `https://dict.youdao.com/dictvoice?type=2&audio=${enc}`
      : `https://fanyi.baidu.com/gettts?lan=en&spd=${spd}&source=web&text=${enc}`;
    const fallbackUrl = isSingleWord
      ? `https://fanyi.baidu.com/gettts?lan=en&spd=${spd}&source=web&text=${enc}`
      : `https://dict.youdao.com/dictvoice?type=2&audio=${enc}`;

    const audio = new Audio(primaryUrl);
    currentAudio = audio;
    let triedFallback = false;

    audio.onended = () => onEnd && onEnd();
    audio.onerror = () => {
      if (!triedFallback) {
        triedFallback = true;
        audio.src = fallbackUrl;
        audio.play().catch(() => {
          showToast("在线英文语音加载失败，请检查网络");
          if (onEnd) onEnd();
        });
      } else {
        showToast("在线英文语音加载失败，请检查网络");
        if (onEnd) onEnd();
      }
    };

    audio.play().catch(() => {
      if (!triedFallback) {
        triedFallback = true;
        audio.src = fallbackUrl;
        audio.play().catch(() => {
          showToast("语音播放被拦截，请再点一次喇叭");
          if (onEnd) onEnd();
        });
      }
    });
  }

  // ==================== 整篇连读引擎 ====================
  function stopLessonPlayback() {
    state.isPlayingLesson = false;
    state.playToken += 1;
    stopAudio();
    document.querySelectorAll(".sentence-card.is-playing").forEach((el) => el.classList.remove("is-playing"));
    const btn = document.getElementById("playLessonBtn");
    if (btn) {
      btn.textContent = "▶ 整篇连读";
      btn.classList.remove("playing");
    }
  }

  function startLessonPlayback() {
    const lesson = getCurrentLesson();
    if (!lesson || lesson.sents.length === 0) return;

    if (state.isPlayingLesson) {
      stopLessonPlayback();
      return;
    }

    state.isPlayingLesson = true;
    const token = ++state.playToken;
    const btn = document.getElementById("playLessonBtn");
    btn.textContent = "⏹ 停止连读";
    btn.classList.add("playing");

    const playIdx = (idx) => {
      if (!state.isPlayingLesson || state.playToken !== token) return;
      if (idx >= lesson.sents.length) {
        stopLessonPlayback();
        showToast(`${lesson.label} 整篇朗读完成！`);
        return;
      }
      document.querySelectorAll(".sentence-card.is-playing").forEach((el) => el.classList.remove("is-playing"));
      const card = document.querySelector(`.sentence-card[data-sent-idx="${idx}"]`);
      if (card) {
        card.classList.add("is-playing");
        card.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      speakEnglish(lesson.sents[idx][0], () => {
        if (!state.isPlayingLesson || state.playToken !== token) return;
        setTimeout(() => playIdx(idx + 1), 350);
      });
    };

    playIdx(0);
  }

  // ==================== 备份导出 / 导入 ====================
  function exportBackup() {
    const payload = { app: "NCE-Studio", exportedAt: new Date().toISOString(), progress };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `nce-study-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("已导出新概念学习进度备份！");
  }

  function importBackupFile(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result || "{}"));
        const src = data.progress || data;
        if (!src || (!src.lessons && !src.vocab && !src.grammar)) throw new Error("格式无效");
        ["lessons", "vocab", "grammar"].forEach((bucket) => {
          if (src[bucket] && typeof src[bucket] === "object") {
            Object.entries(src[bucket]).forEach(([id, rec]) => {
              const cur = progress[bucket][id];
              if (!cur || (rec.updatedAt || 0) >= (cur.updatedAt || 0)) {
                progress[bucket][id] = rec;
              }
            });
          }
        });
        saveProgress();
        refreshAllViews();
        showToast("学习进度已恢复并合并！");
      } catch {
        showToast("导入失败：备份文件格式不正确");
      }
    };
    reader.readAsText(file);
  }

  // ==================== 导航与统计 ====================
  async function switchTab(tabId) {
    stopLessonPlayback();
    state.activeTab = tabId;
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === tabId));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === `tab-${tabId}`));

    if (tabId === "lessons") {
      await ensureBookLessonsLoaded(state.currentBook);
      renderLessonBookBar();
      renderLessonSidebar();
      renderLessonReader();
    } else if (tabId === "grammar") {
      await ensureGrammarLoaded();
      renderGrammarModuleBar();
      renderGrammarCards();
    } else if (tabId === "vocab") {
      await ensureVocabLoaded(state.vocabBook);
      renderVocabBookBar();
      renderVocabTable();
    } else if (tabId === "quiz" && state.quiz.questions.length === 0) {
      await startQuiz();
    }
    updateStats();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updateStats() {
    const totalLessons = window.NCE_BOOKS.reduce((s, b) => s + b.lessonCount, 0);
    const doneLessons = Object.values(progress.lessons).filter((r) => r.status === "done").length;

    const totalVocab = window.NCE_BOOKS.reduce((s, b) => s + b.vocabCount, 0);
    const doneVocab = Object.values(progress.vocab).filter((r) => r.status === "done").length;
    const wrongVocab = Object.values(progress.vocab).filter((r) => (r.wrongCount || 0) > 0).length;

    const totalGrammar = window.NCE.grammar.length || 52;
    const doneGrammar = Object.values(progress.grammar).filter((r) => r.status === "done").length;

    document.getElementById("statLessonsTotal").textContent = totalLessons;
    document.getElementById("statLessonsDone").textContent = `已打卡 ${doneLessons} 课`;
    document.getElementById("statGrammarTotal").textContent = totalGrammar;
    document.getElementById("statGrammarDone").textContent = `已掌握 ${doneGrammar} 条`;
    document.getElementById("statVocabTotal").textContent = totalVocab.toLocaleString();
    document.getElementById("statVocabDone").textContent = `已掌握 ${doneVocab} 词`;
    document.getElementById("statWrongCount").textContent = wrongVocab;

    document.getElementById("overviewLessonBarText").textContent = `${doneLessons} / ${totalLessons}`;
    document.getElementById("overviewLessonBar").style.width = `${(doneLessons / Math.max(1, totalLessons)) * 100}%`;

    document.getElementById("overviewVocabBarText").textContent = `${doneVocab} / ${totalVocab.toLocaleString()}`;
    document.getElementById("overviewVocabBar").style.width = `${(doneVocab / Math.max(1, totalVocab)) * 100}%`;

    document.getElementById("vocabProgressPill").textContent = `已掌握 ${doneVocab} / ${totalVocab.toLocaleString()}`;
    document.getElementById("grammarProgressPill").textContent = `已掌握 ${doneGrammar} / ${totalGrammar}`;
    document.getElementById("continueStudyBtn").textContent = `继续学习：第 ${progress.lastBook} 册 Lesson ${String(progress.lastLesson).padStart(3, "0")}`;

    renderOverviewBooks();
  }

  function renderOverviewBooks() {
    const grid = document.getElementById("overviewBooksGrid");
    grid.innerHTML = window.NCE_BOOKS.map((b) => {
      const lPrefix = `B${b.book}:L`;
      const wPrefix = `B${b.book}:W:`;
      const lDone = Object.entries(progress.lessons).filter(([id, r]) => id.startsWith(lPrefix) && r.status === "done").length;
      const wDone = Object.entries(progress.vocab).filter(([id, r]) => id.startsWith(wPrefix) && r.status === "done").length;
      const pct = Math.round((lDone / Math.max(1, b.lessonCount)) * 100);
      const statText = `${b.lessonCount} 课（打卡 ${lDone}）· ${b.vocabCount.toLocaleString()} 词（掌握 ${wDone}）`;
      return `
        <article class="book-card" data-open-book="${b.book}">
          <div class="book-card-top">
            <span class="book-badge book-${b.book}">${b.name}</span>
          </div>
          <div class="book-card-stat">${statText}</div>
          <div class="book-card-desc">${escapeHtml(b.desc)}</div>
          <div class="mini-bar"><div class="mini-fill" style="width:${pct}%"></div></div>
        </article>
      `;
    }).join("");
  }

  // ==================== 课文精读模块 ====================
  function getCurrentLesson() {
    const list = window.NCE.lessons[state.currentBook] || [];
    return list.find((l) => l.num === state.currentLessonNum) || list[0] || null;
  }

  function renderLessonBookBar() {
    const bar = document.getElementById("lessonBookBar");
    const booksWithLessons = window.NCE_BOOKS.filter((b) => b.lessonCount > 0);
    bar.innerHTML = [
      `<span class="book-bar-label">切换册数：</span>`,
      ...booksWithLessons.map(
        (b) => `
        <button class="book-pill ${state.currentBook === b.book ? "active" : ""}" data-lbook="${b.book}">
          ${b.shortName}（${b.lessonCount} 课）
        </button>
      `
      )
    ].join("");
  }

  function renderLessonSidebar() {
    const listEl = document.getElementById("lessonList");
    const all = window.NCE.lessons[state.currentBook] || [];
    const q = state.lessonSearch.trim().toLowerCase();

    const filtered = all.filter((l) => {
      const done = isDone("lessons", l.id);
      if (state.lessonStatus === "done" && !done) return false;
      if (state.lessonStatus === "undone" && done) return false;
      if (!q) return true;
      return l._search.includes(q);
    });

    if (filtered.length === 0) {
      listEl.innerHTML = `<div style="padding:1.5rem;text-align:center;color:#646a72;font-size:0.86rem;">没有匹配的课文</div>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((l) => {
        const done = isDone("lessons", l.id);
        const active = l.num === state.currentLessonNum;
        return `
        <button class="lesson-item ${active ? "active" : ""}" data-select-lesson="${l.num}">
          <div class="lesson-item-top">
            <span>${l.label}</span>
            <span class="lesson-item-done">${done ? "✓ 已打卡" : `${l.sents.length} 句`}</span>
          </div>
          <div class="lesson-item-preview">${escapeHtml(l.title || l.previewEn)}</div>
        </button>
      `;
      })
      .join("");
  }

  function renderLessonReader() {
    const lesson = getCurrentLesson();
    const list = window.NCE.lessons[state.currentBook] || [];
    const cfg = window.NCE_BOOKS.find((b) => b.book === state.currentBook);
    const sentsEl = document.getElementById("sentencesList");

    if (!lesson) {
      sentsEl.innerHTML = `<div class="empty-state">当前册数暂无课文。</div>`;
      return;
    }

    state.currentLessonNum = lesson.num;
    progress.lastBook = state.currentBook;
    progress.lastLesson = lesson.num;
    saveProgress();

    document.getElementById("readerEyebrow").textContent = `${cfg?.name || ""} · 共 ${lesson.sents.length} 句`;
    document.getElementById("readerTitle").textContent = lesson.title ? `${lesson.label} · ${lesson.title}` : lesson.label;

    const done = isDone("lessons", lesson.id);
    const checkBtn = document.getElementById("checkLessonBtn");
    checkBtn.textContent = done ? "✓ 本课已打卡" : "✓ 打卡本课";
    checkBtn.classList.toggle("checked", done);

    const curIdx = list.findIndex((l) => l.num === lesson.num);
    document.getElementById("prevLessonBtn").disabled = curIdx <= 0;
    document.getElementById("nextLessonBtn").disabled = curIdx < 0 || curIdx >= list.length - 1;

    const maskEn = state.readerMode === "hide-en" ? "is-masked" : "";
    const maskCn = state.readerMode === "hide-cn" ? "is-masked" : "";

    sentsEl.innerHTML = lesson.sents
      .map(
        ([en, cn], idx) => `
      <div class="sentence-card" data-sent-idx="${idx}">
        <span class="sentence-num">${String(idx + 1).padStart(2, "0")}</span>
        <div class="sentence-body">
          <div class="${maskEn}" data-reveal-cell>
            <div class="sentence-en maskable">${escapeHtml(en)}</div>
          </div>
          <div class="${maskCn}" data-reveal-cell>
            <div class="sentence-cn maskable">${escapeHtml(cn)}</div>
          </div>
        </div>
        <button class="speak-btn" data-speak="${escapeHtml(en)}" title="朗读本句">🔊</button>
      </div>
    `
      )
      .join("");

    renderYingshiNotes(lesson);
  }

  function highlightSyntaxSymbols(raw) {
    let html = escapeHtml(raw);
    html = html
      .replace(/\(/g, '<span class="syn-b-attr">(</span>')
      .replace(/\)/g, '<span class="syn-b-attr">)</span>')
      .replace(/\[/g, '<span class="syn-b-adv">[</span>')
      .replace(/\]/g, '<span class="syn-b-adv">]</span>')
      .replace(/\{/g, '<span class="syn-b-appo">{</span>')
      .replace(/\}/g, '<span class="syn-b-appo">}</span>')
      .replace(/&lt;/g, '<span class="syn-b-comp">&lt;</span>')
      .replace(/&gt;/g, '<span class="syn-b-comp">&gt;</span>');
    return html;
  }

  function renderYingshiNotes(lesson) {
    const panel = document.getElementById("yingshiNotesPanel");
    const notesBody = document.getElementById("yingshiNotesBody");
    const syntaxBody = document.getElementById("yingshiSyntaxBody");
    const noteObj = window.NCE.lessonNotes[lesson.book]?.[String(lesson.num)];

    if (!noteObj || ((!noteObj.n || noteObj.n.length === 0) && (!noteObj.s || noteObj.s.length === 0))) {
      panel.classList.add("hidden");
      return;
    }

    panel.classList.remove("hidden");
    const hasSyntax = noteObj.s && noteObj.s.length > 0;
    const syntaxBtn = document.querySelector('#yingshiTabs [data-ytab="syntax"]');
    if (syntaxBtn) syntaxBtn.classList.toggle("hidden", !hasSyntax);
    if (!hasSyntax && state.yingshiTab === "syntax") {
      state.yingshiTab = "notes";
    }

    document.querySelectorAll("#yingshiTabs [data-ytab]").forEach((b) => {
      b.classList.toggle("active", b.dataset.ytab === state.yingshiTab);
    });
    notesBody.classList.toggle("hidden", state.yingshiTab !== "notes");
    syntaxBody.classList.toggle("hidden", state.yingshiTab !== "syntax");

    notesBody.innerHTML = (noteObj.n || [])
      .map((p) => {
        let cls = "ynote-para";
        if (/^\d+\.\s/.test(p)) cls += " is-head";
        else if (p.startsWith("[学习提示]") || p.startsWith("注释：") || p.startsWith("注释:")) cls += " is-tip";
        else if (p.startsWith("[语法符号讲解]")) cls += " is-sym";
        return `<p class="${cls}">${escapeHtml(p)}</p>`;
      })
      .join("");

    syntaxBody.innerHTML = (noteObj.s || [])
      .map((sp) => `<div class="syntax-para">${highlightSyntaxSymbols(sp)}</div>`)
      .join("");
  }

  // ==================== 英语核心语法手册模块 ====================
  function renderGrammarModuleBar() {
    const bar = document.getElementById("grammarModuleBar");
    const all = window.NCE.grammar;
    const mods = [];
    const counts = new Map();
    all.forEach((g) => {
      if (!counts.has(g.module)) mods.push(g.module);
      counts.set(g.module, (counts.get(g.module) || 0) + 1);
    });

    bar.innerHTML = [
      `<span class="book-bar-label">语法模块：</span>`,
      `<button class="book-pill ${state.grammarModule === "all" ? "active" : ""}" data-gmod="all">全部（${all.length}）</button>`,
      ...mods.map(
        (m) => `<button class="book-pill ${state.grammarModule === m ? "active" : ""}" data-gmod="${escapeHtml(m)}">${escapeHtml(m)}（${counts.get(m)}）</button>`
      )
    ].join("");
  }

  function renderGrammarCards() {
    const container = document.getElementById("grammarCards");
    const empty = document.getElementById("grammarEmptyState");
    const q = state.grammarSearch.trim().toLowerCase();

    const list = window.NCE.grammar.filter((item) => {
      if (state.grammarModule !== "all" && item.module !== state.grammarModule) return false;
      const done = isDone("grammar", item.id);
      if (state.grammarStatus === "mastered" && !done) return false;
      if (state.grammarStatus === "unmastered" && done) return false;
      if (!q) return true;
      return item._search.includes(q);
    });

    if (list.length === 0) {
      container.innerHTML = "";
      empty.classList.remove("hidden");
      return;
    }

    empty.classList.add("hidden");
    const maskCls = state.maskGrammarLogic ? "is-masked" : "";

    container.innerHTML = list
      .map((item) => {
        const done = isDone("grammar", item.id);
        return `
        <article class="grammar-card ${done ? "row-mastered" : ""}">
          <div class="grammar-card-head">
            <input type="checkbox" class="master-checkbox" data-grammar-id="${escapeHtml(item.id)}" ${done ? "checked" : ""} aria-label="标记 ${escapeHtml(item.title)} 已掌握" />
            <span class="grammar-code">${escapeHtml(item.code)}</span>
            <span class="grammar-mod-tag">${escapeHtml(item.module)}</span>
            <span class="grammar-book-tag">${escapeHtml(item.bookRef)}</span>
            <h3 class="grammar-title">${escapeHtml(item.title)}</h3>
          </div>

          <div class="${maskCls}" data-reveal-cell>
            <div class="maskable">
              <div class="grammar-formula">${escapeHtml(item.formula)}</div>
              <div class="grammar-explain-grid">
                <div class="grammar-box">
                  <span class="grammar-box-label">💡 底层逻辑</span>
                  ${escapeHtml(item.logic)}
                </div>
                <div class="grammar-box pitfall">
                  <span class="grammar-box-label">⚠️ 易错避坑</span>
                  ${escapeHtml(item.pitfall)}
                </div>
              </div>
            </div>
          </div>

          <div class="grammar-ex-list">
            ${item.examples
              .map(
                ([en, cn]) => `
              <div class="grammar-ex-item">
                <div>
                  <div class="grammar-ex-en">${escapeHtml(en)}</div>
                  <div class="grammar-ex-cn">${escapeHtml(cn)}</div>
                </div>
                <button class="speak-btn" data-speak="${escapeHtml(en)}" title="朗读例句">🔊</button>
              </div>
            `
              )
              .join("")}
          </div>
        </article>
      `;
      })
      .join("");
  }

  // ==================== 单词库模块 ====================
  function renderVocabBookBar() {
    const bar = document.getElementById("vocabBookBar");
    const total = window.NCE_BOOKS.reduce((s, b) => s + b.vocabCount, 0);
    bar.innerHTML = [
      `<span class="book-bar-label">选择册数：</span>`,
      `<button class="book-pill ${state.vocabBook === "all" ? "active" : ""}" data-vbook="all">全部（${total.toLocaleString()}）</button>`,
      ...window.NCE_BOOKS.map(
        (b) => `<button class="book-pill ${String(state.vocabBook) === String(b.book) ? "active" : ""}" data-vbook="${b.book}">${b.shortName}（${b.vocabCount.toLocaleString()}）</button>`
      )
    ].join("");
  }

  function renderVocabTable() {
    const tbody = document.getElementById("vocabTableBody");
    const empty = document.getElementById("vocabEmptyState");
    const pager = document.getElementById("vocabPagination");
    const q = state.vocabSearch.trim().toLowerCase();

    const list = window.NCE.vocab.filter((item) => {
      if (state.vocabBook !== "all" && String(item.book) !== String(state.vocabBook)) return false;
      const done = isDone("vocab", item.id);
      if (state.vocabStatus === "mastered" && !done) return false;
      if (state.vocabStatus === "unmastered" && done) return false;
      if (state.vocabStatus === "wrong" && getWrongCount("vocab", item.id) === 0) return false;
      if (!q) return true;
      return item._search.includes(q);
    });

    if (list.length === 0) {
      tbody.innerHTML = "";
      pager.classList.add("hidden");
      empty.classList.remove("hidden");
      empty.textContent =
        state.vocabStatus === "wrong"
          ? "目前还没有错题记录，去「回译自测」里做几轮单词测验，答错的词会自动收录到这里。"
          : "没有找到匹配的单词。";
      return;
    }

    empty.classList.add("hidden");
    const pageSize = state.vocabPageSize === "all" ? list.length : state.vocabPageSize;
    const totalPages = Math.max(1, Math.ceil(list.length / pageSize));
    if (state.vocabPage > totalPages) state.vocabPage = totalPages;
    const startIdx = (state.vocabPage - 1) * pageSize;
    const pageItems = list.slice(startIdx, startIdx + pageSize);

    const maskEn = state.maskVocabEn ? "is-masked" : "";
    const maskCn = state.maskVocabCn ? "is-masked" : "";

    tbody.innerHTML = pageItems
      .map((item) => {
        const done = isDone("vocab", item.id);
        const wrongCount = getWrongCount("vocab", item.id);
        return `
        <tr class="${done ? "row-mastered" : ""}">
          <td class="col-check">
            <input type="checkbox" class="master-checkbox" data-vocab-id="${escapeHtml(item.id)}" ${done ? "checked" : ""} aria-label="标记 ${escapeHtml(item.word)} 已掌握" />
          </td>
          <td class="col-book"><span class="book-badge book-${item.book}">第 ${item.book} 册</span></td>
          <td class="col-word ${maskEn}" data-reveal-cell>
            <div class="word-cell-flex">
              <div class="maskable">
                <span class="word-en">${escapeHtml(item.word)}</span>
                ${wrongCount > 0 ? `<span class="wrong-tag">错 ${wrongCount}</span>` : ""}
              </div>
              <button class="speak-btn" data-speak="${escapeHtml(item.word)}" title="朗读单词">🔊</button>
            </div>
          </td>
          <td class="col-phonetic"><span class="phonetic-text">${escapeHtml(item.phonetic)}</span></td>
          <td class="col-meaning ${maskCn}" data-reveal-cell>
            <span class="meaning-text maskable">${escapeHtml(item.meaning)}</span>
          </td>
        </tr>
      `;
      })
      .join("");

    pager.classList.remove("hidden");
    const endIdx = Math.min(startIdx + pageItems.length, list.length);
    pager.innerHTML = `
      <div>当前显示第 <strong>${startIdx + 1} – ${endIdx}</strong> 条，共 <strong>${list.length}</strong> 个匹配单词</div>
      <div class="pagination-actions">
        <button class="page-btn" data-vpage-act="prev" ${state.vocabPage <= 1 ? "disabled" : ""}>← 上一页</button>
        <span>第 ${state.vocabPage} / ${totalPages} 页</span>
        <button class="page-btn" data-vpage-act="next" ${state.vocabPage >= totalPages ? "disabled" : ""}>下一页 →</button>
        <button class="page-btn ${state.vocabPageSize === 50 ? "active" : ""}" data-vpage-size="50">每页 50</button>
        <button class="page-btn ${state.vocabPageSize === "all" ? "active" : ""}" data-vpage-size="all">显示全部</button>
      </div>
    `;
  }

  // ==================== 回译与单词测验 ====================
  async function startQuiz() {
    stopAudio();
    const mode = document.getElementById("quizMode").value;
    const bookSel = document.getElementById("quizVocabBook");
    const isVocabMode = !mode.startsWith("translate-b");
    bookSel.classList.toggle("hidden", !isVocabMode);

    state.quiz.mode = mode;
    state.quiz.index = 0;
    state.quiz.score = 0;
    state.quiz.answered = false;

    if (!isVocabMode) {
      const bookNum = Number(mode.replace("translate-b", ""));
      await ensureBookLessonsLoaded(bookNum);
      const allSents = [];
      (window.NCE.lessons[bookNum] || []).forEach((l) => {
        l.sents.forEach(([en, cn], i) => {
          if (en && cn) allSents.push({ bookNum, label: l.label, idx: i + 1, en, cn });
        });
      });
      state.quiz.questions = shuffle(allSents)
        .slice(0, 10)
        .map((s) => ({
          type: "translate",
          badge: `新概念第 ${s.bookNum} 册 · ${s.label} 第 ${s.idx} 句`,
          prompt: s.cn,
          sub: "请先在心里或纸上翻译成英文，再点击核对原句",
          en: s.en
        }));
    } else {
      const vBook = bookSel.value;
      await ensureVocabLoaded(vBook);
      const bookPool = vBook === "all" ? window.NCE.vocab : window.NCE.vocab.filter((v) => String(v.book) === String(vBook));
      let pool = bookPool;
      if (mode === "vocab-wrong") {
        pool = bookPool.filter((v) => getWrongCount("vocab", v.id) > 0);
        if (pool.length === 0) {
          showToast("当前范围暂无错题，已自动切换为全词抽查");
          pool = bookPool;
        }
      }
      const chosen = shuffle(pool).slice(0, Math.min(10, pool.length));
      state.quiz.questions = chosen.map((item) => {
        const distractors = shuffle(window.NCE.vocab.filter((d) => d.id !== item.id && d.meaning !== item.meaning)).slice(0, 3);
        const options = shuffle([item, ...distractors]);
        if (mode === "vocab-cn-en") {
          return {
            type: "mcq",
            itemId: item.id,
            badge: `第 ${item.book} 册词汇 · 看中文选英文`,
            prompt: item.meaning,
            sub: "请选择对应的英文单词",
            speak: item.word,
            correctVal: item.word,
            options: options.map((o) => ({ label: o.word, val: o.word })),
            hint: `${item.word} ${item.phonetic} — ${item.meaning}`
          };
        }
        return {
          type: "mcq",
          itemId: item.id,
          badge: `第 ${item.book} 册词汇 · 看英文选中文`,
          prompt: item.word,
          sub: item.phonetic,
          speak: item.word,
          correctVal: item.meaning,
          options: options.map((o) => ({ label: o.meaning, val: o.meaning })),
          hint: `${item.word} ${item.phonetic} — ${item.meaning}`
        };
      });
    }

    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    const qState = state.quiz;
    const total = qState.questions.length;
    const progressEl = document.getElementById("quizProgress");
    const scoreEl = document.getElementById("quizScore");
    const badgeEl = document.getElementById("quizSourceBadge");
    const promptEl = document.getElementById("quizPrompt");
    const subEl = document.getElementById("quizSubprompt");
    const speakBtn = document.getElementById("quizSpeakBtn");
    const optsEl = document.getElementById("quizOptions");
    const transEl = document.getElementById("translateArea");
    const revealBtn = document.getElementById("revealAnswerBtn");
    const ansBox = document.getElementById("translateAnswerBox");
    const fbEl = document.getElementById("quizFeedback");
    const nextBtn = document.getElementById("quizNextBtn");

    scoreEl.textContent = `掌握：${qState.score}`;

    if (qState.index >= total) {
      progressEl.textContent = "本轮完成！";
      badgeEl.textContent = "测试结果";
      promptEl.textContent = `${qState.score} / ${total}`;
      subEl.textContent =
        qState.score === total
          ? "全对！新概念功底很扎实！"
          : "继续保持，每天刷一轮回译进步飞快！";
      speakBtn.classList.add("hidden");
      optsEl.classList.add("hidden");
      transEl.classList.add("hidden");
      fbEl.classList.add("hidden");
      nextBtn.classList.add("hidden");
      updateStats();
      return;
    }

    const q = qState.questions[qState.index];
    qState.answered = false;
    progressEl.textContent = `第 ${qState.index + 1} / ${total} 题`;
    badgeEl.textContent = q.badge;
    promptEl.textContent = q.prompt;
    subEl.textContent = q.sub;
    fbEl.classList.add("hidden");
    nextBtn.classList.add("hidden");

    if (q.type === "translate") {
      speakBtn.classList.add("hidden");
      optsEl.classList.add("hidden");
      transEl.classList.remove("hidden");
      revealBtn.classList.remove("hidden");
      ansBox.classList.add("hidden");
      document.getElementById("translateEnText").textContent = q.en;
      document.getElementById("translateSpeakBtn").dataset.speak = q.en;
    } else {
      transEl.classList.add("hidden");
      optsEl.classList.remove("hidden");
      speakBtn.classList.remove("hidden");
      speakBtn.dataset.speak = q.speak;
      optsEl.innerHTML = q.options
        .map((o) => `<button class="quiz-opt" data-val="${escapeHtml(o.val)}">${escapeHtml(o.label)}</button>`)
        .join("");
    }
  }

  function handleMcqAnswer(btn) {
    const qState = state.quiz;
    if (qState.answered) return;
    qState.answered = true;
    const q = qState.questions[qState.index];
    const ok = btn.dataset.val === q.correctVal;
    if (ok) qState.score += 1;
    else {
      recordWrong("vocab", q.itemId);
      updateStats();
    }

    document.querySelectorAll(".quiz-opt").forEach((b) => {
      b.disabled = true;
      if (b.dataset.val === q.correctVal) b.classList.add("correct");
      else if (b === btn && !ok) b.classList.add("wrong");
    });

    document.getElementById("quizScore").textContent = `掌握：${qState.score}`;
    const fbEl = document.getElementById("quizFeedback");
    fbEl.innerHTML = `${ok ? "✅ <strong>答对了！</strong>" : "❌ <strong>已加入错题本</strong>"}<br/>${escapeHtml(q.hint)}`;
    fbEl.classList.remove("hidden");
    document.getElementById("quizNextBtn").classList.remove("hidden");
  }

  function refreshAllViews() {
    renderLessonBookBar();
    renderLessonSidebar();
    renderLessonReader();
    if (window.NCE.grammar.length > 0) {
      renderGrammarModuleBar();
      renderGrammarCards();
    }
    renderVocabBookBar();
    renderVocabTable();
    updateStats();
  }

  // ==================== 事件绑定 ====================
  function bindEvents() {
    document.querySelectorAll(".nav-btn").forEach((b) => b.addEventListener("click", () => switchTab(b.dataset.tab)));
    document.getElementById("brandHome").addEventListener("click", () => switchTab("overview"));
    document.querySelectorAll("[data-jump]").forEach((b) => b.addEventListener("click", () => switchTab(b.dataset.jump)));

    document.getElementById("continueStudyBtn").addEventListener("click", async () => {
      state.currentBook = progress.lastBook || 2;
      state.currentLessonNum = progress.lastLesson || 1;
      await switchTab("lessons");
    });

    // 夜间模式切换
    const themeBtn = document.getElementById("themeToggle");
    const syncThemeBtn = () => {
      const dark = document.documentElement.dataset.theme === "dark";
      if (themeBtn) {
        themeBtn.textContent = dark ? "☀️" : "🌙";
        themeBtn.title = dark ? "切换日间模式" : "切换夜间模式";
      }
      const meta = document.getElementById("metaThemeColor");
      if (meta) meta.content = dark ? "#15171a" : "#f8f6f0";
    };
    syncThemeBtn();
    themeBtn?.addEventListener("click", () => {
      const nextDark = document.documentElement.dataset.theme !== "dark";
      if (nextDark) document.documentElement.dataset.theme = "dark";
      else delete document.documentElement.dataset.theme;
      try {
        localStorage.setItem("nce_theme", nextDark ? "dark" : "light");
      } catch {}
      syncThemeBtn();
    });

    // 语速 & 备份
    document.getElementById("speedToggle").addEventListener("click", (e) => {
      state.speechRate = state.speechRate === 1.0 ? 0.8 : 1.0;
      e.currentTarget.textContent = state.speechRate === 1.0 ? "🔊 1x" : "🔊 0.8x";
      showToast(state.speechRate === 1.0 ? "已切换为正常语速 (1x)" : "已切换为慢速精听 (0.8x)");
    });
    document.getElementById("exportBackupBtn").addEventListener("click", exportBackup);
    document.getElementById("importBackupBtn").addEventListener("click", () => document.getElementById("importBackupInput").click());
    document.getElementById("importBackupInput").addEventListener("change", (e) => {
      const f = e.target.files?.[0];
      if (f) importBackupFile(f);
      e.target.value = "";
    });

    // 总览四册卡片直达对应课文
    document.getElementById("overviewBooksGrid").addEventListener("click", async (e) => {
      const card = e.target.closest("[data-open-book]");
      if (!card) return;
      state.currentBook = Number(card.dataset.openBook);
      state.currentLessonNum = 1;
      await switchTab("lessons");
    });

    // 课文精读事件
    document.getElementById("lessonBookBar").addEventListener("click", async (e) => {
      const btn = e.target.closest("[data-lbook]");
      if (!btn) return;
      stopLessonPlayback();
      state.currentBook = Number(btn.dataset.lbook);
      state.currentLessonNum = 1;
      state.lessonSearch = "";
      document.getElementById("lessonSearch").value = "";
      showToast(`正在加载新概念第 ${state.currentBook} 册...`);
      await ensureBookLessonsLoaded(state.currentBook);
      renderLessonBookBar();
      renderLessonSidebar();
      renderLessonReader();
    });

    document.getElementById("lessonSearch").addEventListener(
      "input",
      debounce((e) => {
        state.lessonSearch = e.target.value;
        renderLessonSidebar();
      })
    );
    document.getElementById("lessonStatusFilter").addEventListener("change", (e) => {
      state.lessonStatus = e.target.value;
      renderLessonSidebar();
    });

    document.getElementById("lessonList").addEventListener("click", (e) => {
      const item = e.target.closest("[data-select-lesson]");
      if (!item) return;
      stopLessonPlayback();
      state.currentLessonNum = Number(item.dataset.selectLesson);
      renderLessonSidebar();
      renderLessonReader();
      document.getElementById("lessonSidebar").classList.remove("open");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    document.getElementById("mobileLessonDrawerBtn").addEventListener("click", () => {
      document.getElementById("lessonSidebar").classList.toggle("open");
    });

    document.getElementById("playLessonBtn").addEventListener("click", startLessonPlayback);

    document.getElementById("checkLessonBtn").addEventListener("click", () => {
      const lesson = getCurrentLesson();
      if (!lesson) return;
      const nextState = !isDone("lessons", lesson.id);
      setDone("lessons", lesson.id, nextState);
      renderLessonSidebar();
      renderLessonReader();
      updateStats();
      showToast(nextState ? `${lesson.label} 打卡成功！` : `已取消 ${lesson.label} 打卡`);
    });

    document.getElementById("readerModePills").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-rmode]");
      if (!btn) return;
      state.readerMode = btn.dataset.rmode;
      document.querySelectorAll("#readerModePills .mode-pill").forEach((b) => b.classList.toggle("active", b === btn));
      renderLessonReader();
    });

    document.getElementById("yingshiTabs").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-ytab]");
      if (!btn) return;
      state.yingshiTab = btn.dataset.ytab;
      const lesson = getCurrentLesson();
      if (lesson) renderYingshiNotes(lesson);
    });

    document.getElementById("prevLessonBtn").addEventListener("click", () => {
      const list = window.NCE.lessons[state.currentBook] || [];
      const idx = list.findIndex((l) => l.num === state.currentLessonNum);
      if (idx > 0) {
        stopLessonPlayback();
        state.currentLessonNum = list[idx - 1].num;
        renderLessonSidebar();
        renderLessonReader();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });

    document.getElementById("nextLessonBtn").addEventListener("click", () => {
      const list = window.NCE.lessons[state.currentBook] || [];
      const idx = list.findIndex((l) => l.num === state.currentLessonNum);
      if (idx >= 0 && idx < list.length - 1) {
        stopLessonPlayback();
        state.currentLessonNum = list[idx + 1].num;
        renderLessonSidebar();
        renderLessonReader();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });

    // 语法手册事件
    document.getElementById("grammarModuleBar").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-gmod]");
      if (!btn) return;
      state.grammarModule = btn.dataset.gmod;
      renderGrammarModuleBar();
      renderGrammarCards();
    });
    document.getElementById("grammarSearch").addEventListener(
      "input",
      debounce((e) => {
        state.grammarSearch = e.target.value;
        renderGrammarCards();
      })
    );
    document.getElementById("grammarStatusFilter").addEventListener("change", (e) => {
      state.grammarStatus = e.target.value;
      renderGrammarCards();
    });
    document.getElementById("maskGrammarLogic").addEventListener("change", (e) => {
      state.maskGrammarLogic = e.target.checked;
      renderGrammarCards();
    });

    // 单词库事件
    document.getElementById("vocabBookBar").addEventListener("click", async (e) => {
      const btn = e.target.closest("[data-vbook]");
      if (!btn) return;
      state.vocabBook = btn.dataset.vbook;
      state.vocabPage = 1;
      await ensureVocabLoaded(state.vocabBook);
      renderVocabBookBar();
      renderVocabTable();
    });
    document.getElementById("vocabSearch").addEventListener(
      "input",
      debounce((e) => {
        state.vocabSearch = e.target.value;
        state.vocabPage = 1;
        renderVocabTable();
      })
    );
    document.getElementById("vocabStatusFilter").addEventListener("change", (e) => {
      state.vocabStatus = e.target.value;
      state.vocabPage = 1;
      renderVocabTable();
    });
    document.getElementById("maskVocabEn").addEventListener("change", (e) => {
      state.maskVocabEn = e.target.checked;
      renderVocabTable();
    });
    document.getElementById("maskVocabCn").addEventListener("change", (e) => {
      state.maskVocabCn = e.target.checked;
      renderVocabTable();
    });
    document.getElementById("vocabPagination").addEventListener("click", (e) => {
      const act = e.target.closest("[data-vpage-act]");
      if (act) {
        if (act.dataset.vpageAct === "prev" && state.vocabPage > 1) state.vocabPage -= 1;
        if (act.dataset.vpageAct === "next") state.vocabPage += 1;
        renderVocabTable();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const sz = e.target.closest("[data-vpage-size]");
      if (sz) {
        state.vocabPageSize = sz.dataset.vpageSize === "all" ? "all" : Number(sz.dataset.vpageSize);
        state.vocabPage = 1;
        renderVocabTable();
      }
    });

    // 测验事件
    document.getElementById("quizMode").addEventListener("change", startQuiz);
    document.getElementById("quizVocabBook").addEventListener("change", startQuiz);
    document.getElementById("quizRestartBtn").addEventListener("click", startQuiz);
    document.getElementById("quizOptions").addEventListener("click", (e) => {
      const opt = e.target.closest(".quiz-opt");
      if (opt) handleMcqAnswer(opt);
    });
    document.getElementById("revealAnswerBtn").addEventListener("click", () => {
      document.getElementById("revealAnswerBtn").classList.add("hidden");
      document.getElementById("translateAnswerBox").classList.remove("hidden");
      const q = state.quiz.questions[state.quiz.index];
      if (q?.en) speakEnglish(q.en);
    });
    document.getElementById("rateGoodBtn").addEventListener("click", () => {
      state.quiz.score += 1;
      state.quiz.index += 1;
      renderQuizQuestion();
    });
    document.getElementById("rateHardBtn").addEventListener("click", () => {
      state.quiz.index += 1;
      renderQuizQuestion();
    });
    document.getElementById("quizNextBtn").addEventListener("click", () => {
      state.quiz.index += 1;
      renderQuizQuestion();
    });

    // 全局委托：发音、遮挡点开、掌握勾选
    document.body.addEventListener("click", (e) => {
      const speakEl = e.target.closest("[data-speak]");
      if (speakEl) {
        stopLessonPlayback();
        speakEnglish(speakEl.dataset.speak);
        return;
      }
      const revealCell = e.target.closest("[data-reveal-cell]");
      if (revealCell && revealCell.classList.contains("is-masked")) {
        revealCell.classList.toggle("revealed");
      }
    });

    document.body.addEventListener("change", (e) => {
      const cb = e.target;
      if (cb.dataset.vocabId) {
        setDone("vocab", cb.dataset.vocabId, cb.checked);
        cb.closest("tr")?.classList.toggle("row-mastered", cb.checked);
        updateStats();
      } else if (cb.dataset.grammarId) {
        setDone("grammar", cb.dataset.grammarId, cb.checked);
        cb.closest(".grammar-card")?.classList.toggle("row-mastered", cb.checked);
        updateStats();
      }
    });
  }

  // ==================== 初始化 ====================
  async function init() {
    bindEvents();
    try {
      await ensureBookLessonsLoaded(state.currentBook);
    } catch {
      showToast("课文加载失败，请检查文件");
    }
    refreshAllViews();
  }

  init();
})();
