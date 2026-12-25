// 新概念英语 1–4 册数据清单与按需注册中心
window.NCE_DATA_VERSION = "261225m1";

window.NCE_BOOKS = [
  {
    book: 1,
    name: "第一册 · 英语初阶",
    shortName: "第 1 册",
    lessonCount: 72,
    sentenceCount: 1354,
    vocabCount: 760,
    desc: "72 课经典情景对话 + 760 词（美/英双音标）",
    lessonScript: "data/book1-lessons.js",
    notesScript: "",
    vocabScript: "data/book1-vocab.js"
  },
  {
    book: 2,
    name: "第二册 · 实践与进步",
    shortName: "第 2 册",
    lessonCount: 96,
    sentenceCount: 1043,
    vocabCount: 738,
    desc: "96 课课文 + 吴应时逐句精讲 + 738 核心词",
    lessonScript: "data/book2-lessons.js",
    notesScript: "data/book2-notes.js",
    vocabScript: "data/book2-vocab.js"
  },
  {
    book: 3,
    name: "第三册 · 培养技能",
    shortName: "第 3 册",
    lessonCount: 60,
    sentenceCount: 1376,
    vocabCount: 1018,
    desc: "60 课课文 + 吴应时逐句精讲 + 1,018 进阶词",
    lessonScript: "data/book3-lessons.js",
    notesScript: "data/book3-notes.js",
    vocabScript: "data/book3-vocab.js"
  },
  {
    book: 4,
    name: "第四册 · 流利英语",
    shortName: "第 4 册",
    lessonCount: 48,
    sentenceCount: 866,
    vocabCount: 770,
    desc: "48 课课文 + 吴应时逐句精讲 + 770 高阶词",
    lessonScript: "data/book4-lessons.js",
    notesScript: "data/book4-notes.js",
    vocabScript: "data/book4-vocab.js"
  }
];

window.NCE = {
  lessons: { 1: [], 2: [], 3: [], 4: [] },
  lessonNotes: { 1: {}, 2: {}, 3: {}, 4: {} },
  vocab: [],
  grammar: [],
  loadedScripts: new Set(),
  _vocabIds: new Set(),
  _grammarIds: new Set(),

  makeLessonId(book, lessonNum) {
    return `B${book}:L${String(lessonNum).padStart(3, "0")}`;
  },

  makeVocabId(book, word) {
    return `B${book}:W:${String(word).trim().toLowerCase()}`;
  },

  registerLessons(book, rows) {
    this.lessons[book] = rows.map(([num, sents]) => {
      const id = this.makeLessonId(book, num);
      const previewEn = sents[0]?.[0] || "";
      const previewCn = sents[0]?.[1] || "";
      return {
        id,
        book,
        num,
        label: `Lesson ${String(num).padStart(3, "0")}`,
        sents,
        previewEn,
        previewCn,
        _search: `lesson ${num} ${String(num).padStart(3, "0")} ${sents.map((s) => `${s[0]} ${s[1]}`).join(" ")}`.toLowerCase()
      };
    });
  },

  registerLessonNotes(book, notesMap) {
    this.lessonNotes[book] = notesMap || {};
    // 若对应课文已加载，立即合并中英文标题并更新检索索引
    const list = this.lessons[book] || [];
    list.forEach((l) => {
      const note = this.lessonNotes[book][String(l.num)];
      if (note && note.t) {
        l.title = note.t;
        l._search = `${l._search} ${note.t.toLowerCase()}`;
      }
    });
  },

  registerVocab(book, rows) {
    rows.forEach(([word, phonetic, meaning]) => {
      const id = this.makeVocabId(book, word);
      if (this._vocabIds.has(id)) return;
      this._vocabIds.add(id);
      this.vocab.push({
        id,
        book,
        word,
        phonetic: phonetic || "",
        meaning: meaning || "",
        _search: `b${book} ${word} ${phonetic} ${meaning}`.toLowerCase()
      });
    });
  },

  registerGrammarCourse(lessons) {
    (lessons || []).forEach((item) => {
      const id = `GC:${item.id}`;
      if (this._grammarIds.has(id)) return;
      this._grammarIds.add(id);
      const secText = (item.sections || [])
        .map((s) => {
          const tbl = s.table
            ? `${(s.table.headers || []).join(" ")} ${(s.table.rows || []).map((r) => r.join(" ")).join(" ")}`
            : "";
          return `${s.heading || ""} ${s.text || ""} ${tbl}`;
        })
        .join(" ");
      const misText = (item.mistakes || []).map((m) => `${m.wrong} ${m.right} ${m.why}`).join(" ");
      const exText = (item.examples || []).map((e) => `${e[0]} ${e[1]}`).join(" ");
      const quizText = (item.quiz || []).map((q) => `${q.q} ${q.explain}`).join(" ");
      this.grammar.push({
        ...item,
        code: item.id,
        id,
        _search: `${item.id} ${item.chapter} ${item.bookRef} ${item.title} ${item.intro} ${secText} ${misText} ${exText} ${quizText}`.toLowerCase()
      });
    });
  }
};
