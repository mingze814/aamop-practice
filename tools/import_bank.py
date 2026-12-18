#!/usr/bin/env python3
"""Convert the notes' self-test bank (selftest/bank/*.yaml) into questions/L01.md … L20.md.

Usage: python3 tools/import_bank.py [bank_dir]     (default ../selftest/bank)
One block per STAGE of every bank item (see FORMAT.md). Do not edit questions/*.md by hand.
"""
import glob, os, re, sys
import yaml

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BANK = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, "..", "selftest", "bank")
KEYWORD = re.compile(r"^\s*(###|[TSQ]:|ANS:|WHY:|SRC:|ZH:|[A-E]\))")
KIND = {"concept": "concept", "drill": "calc", "derive": "calc", "estimate": "estimate",
        "debug": "debug", "lab": "lab", "exam": "exam"}
LETTERS = "ABCDE"
transforms = {}

def note(k):
    transforms[k] = transforms.get(k, 0) + 1

def clean(s, multiline=False):
    s = str(s).strip()
    if "$$" in s:                       # app/build handle only single $…$
        s = re.sub(r"\$\$(.+?)\$\$", lambda m: "$" + m.group(1).strip() + "$", s, flags=re.S)
        note("$$x$$ -> $x$")
    if "[[" in s:
        note("[[param]] left in text")
    if multiline:
        lines = [l.rstrip() for l in s.split("\n")]
    else:
        lines = [" ".join(l.strip() for l in s.split("\n"))]
    out = []
    for l in lines:
        if KEYWORD.match(l):            # continuation line must not look like a block keyword
            l = "\u2060" + l            # word joiner: invisible, defeats the keyword match
            note("keyword-like continuation line escaped")
        out.append(l)
    return "\n".join(out)

def main():
    items = []                           # (chapter, file, item)
    for f in sorted(glob.glob(os.path.join(BANK, "*.yaml"))):
        d = yaml.safe_load(open(f, encoding="utf-8"))
        for it in d["items"]:
            items.append((it.get("chapter") or d.get("chapter"), os.path.basename(f), it))
    out_dir = os.path.join(ROOT, "questions")
    os.makedirs(out_dir, exist_ok=True)
    for p in glob.glob(os.path.join(out_dir, "*.md")):
        os.remove(p)
    per = {}
    for ch, fn, it in items:
        m = re.fullmatch(r"ch(\d\d)", str(ch))
        if not m or not 1 <= int(m.group(1)) <= 20:
            print("skip (chapter %r): %s" % (ch, it["id"])); continue
        typ = "quiz" if fn == "80-quiz-drill.yaml" else KIND[it["kind"]]
        stem = clean(it.get("stem") or "", True)
        for si, st in enumerate(it["stages"]):
            assert len(st["options"]) == 5, it["id"]
            per.setdefault("L" + m.group(1), []).append((typ, it, stem, si, st))
    for lec, rows in sorted(per.items()):
        buf = []
        for n, (typ, it, stem, si, st) in enumerate(rows, 1):
            b = ["### %s-%03d | %s | %s" % (lec, n, typ, it.get("level", 1))]
            b.append("T: " + clean("%s · %s" % (it["title"], st["label"])))
            if stem: b.append("S: " + stem)
            b.append("Q: " + clean(st["prompt"], True))
            for i, o in enumerate(st["options"]):
                b.append("%s) %s" % (LETTERS[i], clean(o)))
            b.append("ANS: " + LETTERS[int(st["answer"])])
            b.append("WHY: " + clean(st["why"], True))
            b.append("SRC: %s#%d" % (it["id"], si))
            buf.append("\n".join(b))
        open(os.path.join(out_dir, lec + ".md"), "w", encoding="utf-8").write("\n\n".join(buf) + "\n")
        print(lec, len(rows))
    print("total", sum(len(r) for r in per.values()), "transforms:", transforms)

if __name__ == "__main__":
    main()
