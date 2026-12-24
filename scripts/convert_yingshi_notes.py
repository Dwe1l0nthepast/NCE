"""
从吴应时《应时新概念英语 2/3/4》PDF 中按坐标提取每课中英文标题、语法符号划分版课文及逐句精讲笔记，
输出为按需加载分包：data/book2-notes.js、data/book3-notes.js、data/book4-notes.js。
来源：吴应时《应时新概念英语 2/3/4》（https://github.com/wish1776/nce，作者免费公开授权传播）
用法：python scripts/convert_yingshi_notes.py
"""

import json
import os
import re
import fitz

PDFS = [
    (2, r"E:\NCE\应时新概念英语2(1).pdf", 96, 10),
    (3, r"E:\NCE\应时新概念英语3（第3版）.pdf", 60, 8),
    (4, r"E:\NCE\应时新概念英语4（第2版）.pdf", 48, 8),
]

LESSON_HEAD_RE = re.compile(r"^Lesson\s+(\d+)\s+(.+)$")
STOP_SECTION_RE = re.compile(
    r"^(Unit\s+(One|Two|Three|Four|\d+)|Level\s+(One|Two|Three|\d+)|第[1-4一二三四]\s*(单元|级)|附录|参考书目|后记|致谢|欢迎语|级首语|Granny Forbes)"
)
NOTE_START_RE = re.compile(r"^(\d+\.\s|\[\d+\]|\[学习提示\]|\[语法符号讲解\]|注释[：:]|选自|关键句型|参考译文)")


def join_cjk_lines(lines):
    """智能拼接 PDF 折行：中文之间无缝拼接，英文词之间保留空格，处理连字符断词。"""
    out = ""
    for raw in lines:
        s = raw.strip()
        if not s:
            continue
        if not out:
            out = s
            continue
        if out.endswith("-") and s and s[0].isalpha():
            out = out[:-1] + s
        elif out[-1].isascii() and s[0].isascii():
            out += " " + s
        elif out[-1].isascii() and not s[0].isascii():
            out += " " + s
        else:
            out += s
    return re.sub(r"\s{2,}", " ", out).strip()


def clean_syntax_text(raw: str) -> str:
    lines = [ln.strip() for ln in raw.splitlines() if ln.strip()]
    out = ""
    for s in lines:
        if not out:
            out = s
        elif out.endswith("-") and s[0].isalpha():
            out = out[:-1] + s
        else:
            out += " " + s
    out = re.sub(r"\s{2,}", " ", out).strip()
    return out


def extract_book(book: int, pdf_path: str, expected_lessons: int, start_page: int):
    doc = fitz.open(pdf_path)
    lessons = {}
    current_num = None
    in_ignored_section = False

    # 临时累积每个课的原始段落
    raw_store = {}

    for pno in range(start_page, len(doc)):
        page = doc[pno]
        blocks = sorted(page.get_text("blocks"), key=lambda b: (round(b[1], 1), round(b[0], 1)))

        # 筛选正文块（剔除页眉 y0<38、页码 y0>546）
        body_blocks = []
        for x0, y0, x1, y1, txt, _bno, btype in blocks:
            if btype != 0:
                continue
            t = txt.strip()
            if not t:
                continue
            if y0 < 38 or y0 > 546:
                continue
            body_blocks.append((x0, y0, x1, y1, t))

        # 判断本页哪些 y 区间存在右栏中文译文（x0 >= 265）
        right_ranges = [(y0 - 4, y1 + 4) for x0, y0, x1, y1, t in body_blocks if x0 >= 265 and "To be continued" not in t]

        def has_right_col_neighbor(y0, y1):
            for ry0, ry1 in right_ranges:
                if not (y1 < ry0 or y0 > ry1):
                    return True
            return False

        for x0, y0, x1, y1, t in body_blocks:
            first_line = t.splitlines()[0].strip()

            # 检测新课标题（正文顶部的 Lesson X Title）
            m = LESSON_HEAD_RE.match(first_line)
            if m and x0 < 55 and "....." not in first_line:
                lnum = int(m.group(1))
                title = m.group(2).strip()
                if 1 <= lnum <= expected_lessons:
                    current_num = lnum
                    in_ignored_section = False
                    if lnum not in raw_store:
                        raw_store[lnum] = {"title": title, "syntax": [], "note_blocks": []}
                    continue
                else:
                    # 超过正课范围（如附录附加课）
                    in_ignored_section = True
                    continue

            # 检测单元欢迎语 / Special Lesson / 附录等非课文区域
            if x0 < 65 and STOP_SECTION_RE.match(first_line) and not first_line.startswith("选自"):
                in_ignored_section = True
                continue

            if current_num is None or in_ignored_section:
                continue

            # 跳过右栏中文译文与“未完待续”
            if x0 >= 260 or "To be continued" in t or "未完待续" in t:
                continue

            # 跳过“成长足迹”空白行（但保留第 4 册同一块里紧跟的“选自……”）
            if first_line.startswith("成长足迹"):
                rest_lines = [ln.strip() for ln in t.splitlines()[1:] if ln.strip()]
                # 第 3 册有鼓励语、第 4 册有“选自……”
                keep = [ln for ln in rest_lines if not ln.startswith("填上你的成长足迹") and "20  年" not in ln]
                if keep:
                    raw_store[current_num]["note_blocks"].append((60.0, join_cjk_lines(keep)))
                continue

            # 左栏语法符号划分版英文课文：左侧排版且以英文为主（或以 [1]/[2] 开头）
            ascii_alpha = sum(1 for c in t if "a" <= c.lower() <= "z")
            cjk_chars = sum(1 for c in t if "\u4e00" <= c <= "\u9fff")
            is_mostly_en = ascii_alpha > 20 and ascii_alpha > cjk_chars * 3
            if x0 < 55 and x1 < 295 and is_mostly_en and (has_right_col_neighbor(y0, y1) or re.match(r"^\[\d+\]", first_line)):
                cleaned = clean_syntax_text(t)
                if cleaned:
                    raw_store[current_num]["syntax"].append(cleaned)
                continue

            # 其余块全部归为本课精讲注释，记录 x0 以便精确合并跨行段落
            for li, ln in enumerate(t.splitlines()):
                ls = ln.strip()
                if not ls:
                    continue
                line_x0 = x0 if li == 0 else 42.6
                raw_store[current_num]["note_blocks"].append((line_x0, ls))

    doc.close()

    # 将零散行智能合并为干净的段落列表
    out_map = {}
    for lnum in sorted(raw_store.keys()):
        item = raw_store[lnum]
        paragraphs = []
        buf = []

        def flush():
            if buf:
                text = join_cjk_lines(buf)
                if text and text not in ("◇", "一"):
                    paragraphs.append(text)
                buf.clear()

        for lx0, ls in item["note_blocks"]:
            # 新段落信号：首行缩进 (lx0 >= 55) 或 匹配新条目开头 (1. / [学习提示] / 注释：等)
            if lx0 >= 55 or NOTE_START_RE.match(ls):
                flush()
            buf.append(ls)
        flush()

        # 过滤掉纯装饰符或极短孤立残片
        clean_notes = [p for p in paragraphs if len(p) >= 4 and not re.match(r"^[一◇\-\s]+$", p)]

        out_map[lnum] = {
            "t": item["title"],
            "s": item["syntax"],
            "n": clean_notes,
        }

    return out_map


def main():
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    out_dir = os.path.join(base_dir, "data")
    os.makedirs(out_dir, exist_ok=True)

    for book, pdf_path, expected, start_page in PDFS:
        if not os.path.exists(pdf_path):
            print(f"Missing PDF: {pdf_path}")
            continue
        notes_map = extract_book(book, pdf_path, expected, start_page)
        out_path = os.path.join(out_dir, f"book{book}-notes.js")
        with open(out_path, "w", encoding="utf-8", newline="\n") as f:
            f.write(f"// 《应时新概念英语 {book}》每课中英文标题、语法符号划分与逐句精讲笔记（共 {len(notes_map)} 课）\n")
            f.write("// 来源：吴应时（https://github.com/wish1776/nce），作者授权免费公开传播\n")
            f.write(f"window.NCE.registerLessonNotes({book}, {{\n")
            keys = sorted(notes_map.keys())
            for i, k in enumerate(keys):
                comma = "," if i < len(keys) - 1 else ""
                f.write(f'"{k}":' + json.dumps(notes_map[k], ensure_ascii=False, separators=(",", ":")) + comma + "\n")
            f.write("});\n")

        avg_notes = sum(len(v["n"]) for v in notes_map.values()) / max(1, len(notes_map))
        has_syntax = sum(1 for v in notes_map.values() if v["s"])
        print(
            f"Generated data/book{book}-notes.js: {len(notes_map)}/{expected} lessons, "
            f"syntax={has_syntax}, avg_note_paras={avg_notes:.1f}, size={os.path.getsize(out_path)/1024:.1f} KB"
        )


if __name__ == "__main__":
    main()
