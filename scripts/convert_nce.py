"""
将下载的新概念英语 Anki 牌组转换为纯静态网站分册数据 data/。
输入文件（位于项目根目录）：
  - blank.apkg          -> data/book1-vocab.js (第一册词汇)
  - 2word.apkg          -> data/book2-vocab.js (第二册词汇)
  - 3word.apkg          -> data/book3-vocab.js (第三册词汇)
  - 4word.apkg          -> data/book4-vocab.js (第四册词汇)
  - NCE1_Article__.apkg -> data/book1-lessons.js (第一册 72 课)
  - NCE2.apkg           -> data/book2-lessons.js (第二册 96 课)
  - nce3.apkg           -> data/book3-lessons.js (第三册 60 课)
  - nce4.apkg           -> data/book4-lessons.js (第四册 48 课)
用法：python scripts/convert_nce.py
"""

import json
import os
import re
import sqlite3
import tempfile
import zipfile
from collections import defaultdict

TAG_RE = re.compile(r"<[^>]+>")


def clean_html(s: str) -> str:
    if not s:
        return ""
    s = re.sub(r"<br\s*/?>", " ", s, flags=re.IGNORECASE)
    s = TAG_RE.sub("", s)
    s = (
        s.replace("&nbsp;", " ")
        .replace("&lt;", "<")
        .replace("&gt;", ">")
        .replace("&amp;", "&")
        .replace("&quot;", '"')
        .replace("&#39;", "'")
    )
    return re.sub(r"\s+", " ", s).strip()


def read_apkg_notes(apkg_path: str):
    with zipfile.ZipFile(apkg_path) as z:
        db = "collection.anki21" if "collection.anki21" in z.namelist() else "collection.anki2"
        with tempfile.TemporaryDirectory() as td:
            z.extract(db, td)
            conn = sqlite3.connect(os.path.join(td, db))
            try:
                cur = conn.cursor()
                rows = cur.execute("SELECT id, flds, tags FROM notes ORDER BY id").fetchall()
                return [(nid, flds.split("\x1f"), tags) for nid, flds, tags in rows]
            finally:
                conn.close()


def convert_lessons(base_dir: str, book_num: int, apkg_name: str):
    apkg_path = os.path.join(base_dir, apkg_name)
    if not os.path.exists(apkg_path):
        print(f"Skip missing {apkg_name}")
        return
    notes = read_apkg_notes(apkg_path)
    grouped = defaultdict(list)
    for nid, p, _tags in notes:
        if len(p) < 4:
            continue
        cn = clean_html(p[0])
        en = clean_html(p[1])
        audio = p[2].strip()
        lesson_str = p[3].strip()
        if not en or not lesson_str:
            continue
        try:
            lesson_num = int(lesson_str)
        except ValueError:
            continue
        # 按音频编号精确还原课文原句顺序
        grouped[lesson_num].append((audio, nid, en, cn))

    lessons_out = []
    total_sents = 0
    for lnum in sorted(grouped.keys()):
        sents_sorted = sorted(grouped[lnum], key=lambda x: (x[0], x[1]))
        sents = [[en, cn] for _audio, _nid, en, cn in sents_sorted]
        total_sents += len(sents)
        lessons_out.append([lnum, sents])

    out_dir = os.path.join(base_dir, "data")
    os.makedirs(out_dir, exist_ok=True)
    out_path = os.path.join(out_dir, f"book{book_num}-lessons.js")
    with open(out_path, "w", encoding="utf-8", newline="\n") as f:
        f.write(f"// 新概念英语第 {book_num} 册完整课文（{len(lessons_out)} 课，共 {total_sents} 句）\n")
        f.write(f"// 格式：[lessonNumber, [[en, cn], ...]]\n")
        f.write(f"window.NCE.registerLessons({book_num}, [\n")
        for i, item in enumerate(lessons_out):
            comma = "," if i < len(lessons_out) - 1 else ""
            f.write(json.dumps(item, ensure_ascii=False, separators=(",", ":")) + comma + "\n")
        f.write("]);\n")
    print(f"Generated data/book{book_num}-lessons.js: {len(lessons_out)} lessons, {total_sents} sentences ({os.path.getsize(out_path)/1024:.1f} KB)")


def convert_vocab_book1(base_dir: str, apkg_name: str):
    apkg_path = os.path.join(base_dir, apkg_name)
    if not os.path.exists(apkg_path):
        print(f"Skip missing {apkg_name}")
        return
    notes = read_apkg_notes(apkg_path)
    seen = set()
    rows = []
    for _nid, p, _tags in notes:
        if len(p) < 3:
            continue
        word = clean_html(p[0])
        phonetic = clean_html(p[1])
        meaning = clean_html(p[2])
        if not word:
            continue
        key = word.lower()
        if key in seen:
            continue
        seen.add(key)
        rows.append([word, phonetic, meaning])

    out_dir = os.path.join(base_dir, "data")
    os.makedirs(out_dir, exist_ok=True)
    out_path = os.path.join(out_dir, "book1-vocab.js")
    with open(out_path, "w", encoding="utf-8", newline="\n") as f:
        f.write(f"// 新概念英语第 1 册完整词汇（共 {len(rows)} 词）\n")
        f.write("// 格式：[word, phonetic, meaning]\n")
        f.write("window.NCE.registerVocab(1, [\n")
        for i, row in enumerate(rows):
            comma = "," if i < len(rows) - 1 else ""
            f.write(json.dumps(row, ensure_ascii=False, separators=(",", ":")) + comma + "\n")
        f.write("]);\n")
    print(f"Generated data/book1-vocab.js: {len(rows)} words ({os.path.getsize(out_path)/1024:.1f} KB)")


def convert_lessons_book1(base_dir: str, apkg_name: str):
    apkg_path = os.path.join(base_dir, apkg_name)
    if not os.path.exists(apkg_path):
        print(f"Skip missing {apkg_name}")
        return
    notes = read_apkg_notes(apkg_path)
    grouped = defaultdict(list)
    for nid, p, _tags in notes:
        if len(p) < 3:
            continue
        lesson_key = p[0].strip()  # e.g. 001-001
        cn = clean_html(p[1])
        en = clean_html(p[2])
        if not en or not lesson_key:
            continue
        m = re.match(r"^(\d+)(?:-(\d+))?", lesson_key)
        if not m:
            continue
        lesson_num = int(m.group(1))
        sent_seq = int(m.group(2)) if m.group(2) else nid
        grouped[lesson_num].append((sent_seq, nid, en, cn))

    lessons_out = []
    total_sents = 0
    for lnum in sorted(grouped.keys()):
        sents_sorted = sorted(grouped[lnum], key=lambda x: (x[0], x[1]))
        sents = [[en, cn] for _seq, _nid, en, cn in sents_sorted]
        total_sents += len(sents)
        lessons_out.append([lnum, sents])

    out_dir = os.path.join(base_dir, "data")
    os.makedirs(out_dir, exist_ok=True)
    out_path = os.path.join(out_dir, "book1-lessons.js")
    with open(out_path, "w", encoding="utf-8", newline="\n") as f:
        f.write(f"// 新概念英语第 1 册完整课文（{len(lessons_out)} 课，共 {total_sents} 句）\n")
        f.write("// 格式：[lessonNumber, [[en, cn], ...]]\n")
        f.write("window.NCE.registerLessons(1, [\n")
        for i, item in enumerate(lessons_out):
            comma = "," if i < len(lessons_out) - 1 else ""
            f.write(json.dumps(item, ensure_ascii=False, separators=(",", ":")) + comma + "\n")
        f.write("]);\n")
    print(f"Generated data/book1-lessons.js: {len(lessons_out)} lessons, {total_sents} sentences ({os.path.getsize(out_path)/1024:.1f} KB)")


def clean_meaning_piece(s: str) -> str:
    s = clean_html(s)
    s = re.sub(r"[；;，,\s]*例句$", "", s).strip()
    return s


def convert_vocab_books234(base_dir: str, book_num: int, apkg_name: str):
    apkg_path = os.path.join(base_dir, apkg_name)
    if not os.path.exists(apkg_path):
        print(f"Skip missing {apkg_name}")
        return
    notes = read_apkg_notes(apkg_path)
    seen = set()
    rows = []
    for _nid, p, _tags in notes:
        if len(p) < 5:
            continue
        word = clean_html(p[0])
        phonetic = clean_html(p[1])
        if not word:
            continue
        key = word.lower()
        if key in seen:
            continue
        seen.add(key)

        parts = []
        # 槽位 1：主词性 + 主释义
        pos1 = clean_html(p[3])
        m1 = clean_meaning_piece(p[4])
        if m1:
            parts.append(f"{pos1} {m1}".strip() if pos1 else m1)

        # 槽位 2 / 3：仅在带有真实词性标签时收录，过滤无词性的网络/品牌杂项
        for pos_idx, m_idx in ((5, 6), (7, 8)):
            if len(p) > m_idx:
                pos_k = clean_html(p[pos_idx])
                m_k = clean_meaning_piece(p[m_idx])
                if pos_k and m_k:
                    parts.append(f"{pos_k} {m_k}")

        # 兜底：若槽位 1 为空则取任意非空释义
        if not parts:
            for m_idx in (6, 8):
                if len(p) > m_idx:
                    mk = clean_meaning_piece(p[m_idx])
                    if mk:
                        parts.append(mk)
                        break

        meaning = " ｜ ".join(parts)
        rows.append([word, phonetic, meaning])

    out_dir = os.path.join(base_dir, "data")
    os.makedirs(out_dir, exist_ok=True)
    out_path = os.path.join(out_dir, f"book{book_num}-vocab.js")
    with open(out_path, "w", encoding="utf-8", newline="\n") as f:
        f.write(f"// 新概念英语第 {book_num} 册完整词汇（共 {len(rows)} 词）\n")
        f.write("// 格式：[word, phonetic, meaning]\n")
        f.write(f"window.NCE.registerVocab({book_num}, [\n")
        for i, row in enumerate(rows):
            comma = "," if i < len(rows) - 1 else ""
            f.write(json.dumps(row, ensure_ascii=False, separators=(",", ":")) + comma + "\n")
        f.write("]);\n")
    print(f"Generated data/book{book_num}-vocab.js: {len(rows)} words ({os.path.getsize(out_path)/1024:.1f} KB)")


def main():
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    convert_vocab_book1(base_dir, "blank.apkg")
    convert_vocab_books234(base_dir, 2, "2word.apkg")
    convert_vocab_books234(base_dir, 3, "3word.apkg")
    convert_vocab_books234(base_dir, 4, "4word.apkg")
    convert_lessons_book1(base_dir, "NCE1_Article__.apkg")
    convert_lessons(base_dir, 2, "NCE2.apkg")
    convert_lessons(base_dir, 3, "nce3.apkg")
    convert_lessons(base_dir, 4, "nce4.apkg")


if __name__ == "__main__":
    main()
