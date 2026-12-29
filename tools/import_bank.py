#!/usr/bin/env python3
"""Convert the notes' self-test bank (selftest/bank/*.yaml) into questions/L01.md … L20.md.

Usage: python3 tools/import_bank.py [bank_dir]     (default ../selftest/bank)
One block per STAGE of every bank item (see FORMAT.md). Do not edit questions/*.md by hand.
Figures named in `figure:` are copied from <bank_dir>/../../figures/generated to figures/ (stale ones are deleted).

Phones store progress by SRC (<item id>#<stage>), so questions can be added or removed freely; never rename an item id
or reorder its stages. tools/originals.yaml replaces the text of the lecturer's published questions by her own wording (ORIG: yes).

Only stages marked KEEP in tools/selection.tsv (<item id>#<stage> TAB KEEP|DROP TAB reason) enter the app: the bank also
holds converted calculation steps that are not worth phone time. Stages missing from the file are reported and left out.
"""
import glob, os, re, shutil, sys
import yaml

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ARGS = sys.argv[1:]
BANK = ARGS[0] if ARGS else os.path.join(ROOT, "..", "selftest", "bank")
FIGSRC = os.path.join(BANK, "..", "..", "figures", "generated")
KEYWORD = re.compile(r"^\s*(###|[TSQ]:|FIG:|ANS:|WHY:|SRC:|ORIG:|ZH:|[A-I]\))")
SELECTION = os.path.join(ROOT, "tools", "selection.tsv")
KIND = {"concept": "concept", "drill": "calc", "derive": "calc", "estimate": "estimate",
        "debug": "debug", "lab": "lab", "exam": "exam"}
LETTERS = "ABCDEFGHI"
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

def figure_names(obj):
    f = obj.get("figure")
    if not f:
        return []
    return list(f) if isinstance(f, list) else [f]

def load_selection():
    sel = {}
    for n, line in enumerate(open(SELECTION, encoding="utf-8"), 1):
        if not line.strip() or line.startswith("#"):
            continue
        f = line.rstrip("\n").split("\t")
        if len(f) < 2 or f[1] not in ("KEEP", "DROP") or f[0] in sel:
            sys.exit("abort: %s line %d: bad or duplicate entry" % (SELECTION, n))
        sel[f[0]] = f[1]
    return sel

def main():
    sel, unreviewed, seen = load_selection(), [], set()
    originals = yaml.safe_load(open(os.path.join(ROOT, "tools", "originals.yaml"), encoding="utf-8"))
    items = []                           # (chapter, file, item)
    for f in sorted(glob.glob(os.path.join(BANK, "*.yaml"))):
        d = yaml.safe_load(open(f, encoding="utf-8"))
        for it in d["items"]:
            items.append((it.get("chapter") or d.get("chapter"), os.path.basename(f), it))
    out_dir = os.path.join(ROOT, "questions")
    per = {}
    for ch, fn, it in items:
        m = re.fullmatch(r"ch(\d\d)", str(ch))
        if not m or not 1 <= int(m.group(1)) <= 20:
            print("skip (chapter %r): %s" % (ch, it["id"])); continue
        typ = "quiz" if fn == "80-quiz-drill.yaml" else KIND[it["kind"]]
        stem = clean(it.get("stem") or "", True)
        for si, st in enumerate(it["stages"]):
            assert len(st["options"]) == 5, it["id"]
            src = "%s#%d" % (it["id"], si)
            seen.add(src)
            if src not in sel: unreviewed.append(src)
            if sel.get(src) != "KEEP": continue
            o = originals.pop(src, None)
            if o:                        # lecturer's wording; the slide has no extra context text
                why = st["why"].strip() + (" " + o["why_add"] if o.get("why_add") else "")
                st = dict(st, prompt=o["prompt"], options=o["options"], answer=o["answer"], why=why, original=o["title"])
            per.setdefault("L" + m.group(1), []).append((typ, it, "" if o else stem, si, st))
    if originals:
        sys.exit("abort: originals.yaml names stages that are not selected: " + ", ".join(originals))
    stale = sorted(set(sel) - seen)
    if stale:
        sys.exit("abort: selection.tsv names stages that are not in the bank: " + ", ".join(stale[:10]))
    outputs, used, summary = {}, [], []
    for lec, rows in sorted(per.items()):
        buf = []
        for n, (typ, it, stem, si, st) in enumerate(rows, 1):
            b = ["### %s-%03d | %s | %s" % (lec, n, typ, it.get("level", 1))]
            b.append("T: " + clean(st.get("original") or "%s · %s" % (it["title"], st["label"])))
            if stem: b.append("S: " + stem)
            figs = figure_names(it) + figure_names(st)
            if figs:
                b.append("FIG: " + ", ".join(figs))
                used += figs
            b.append("Q: " + clean(st["prompt"], True))
            for i, o in enumerate(st["options"]):
                b.append("%s) %s" % (LETTERS[i], clean(o)))
            b.append("ANS: " + LETTERS[int(st["answer"])])
            b.append("WHY: " + clean(st["why"], True))
            b.append("SRC: %s#%d" % (it["id"], si))
            if st.get("original"): b.append("ORIG: yes")
            buf.append("\n".join(b))
        outputs[lec + ".md"] = "\n\n".join(buf) + "\n"
        summary.append("%s %d" % (lec, len(rows)))

    # all checks before anything is written or deleted
    used = sorted(set(used))
    missing = [n for n in used if os.path.basename(n) != n or not os.path.isfile(os.path.join(FIGSRC, n))]
    if missing:
        sys.exit("abort: figure(s) not found in %s: %s" % (os.path.normpath(FIGSRC), ", ".join(missing)))
    os.makedirs(out_dir, exist_ok=True)
    for p in glob.glob(os.path.join(out_dir, "*.md")):
        os.remove(p)
    for name, text in outputs.items():
        open(os.path.join(out_dir, name), "w", encoding="utf-8").write(text)
    fig_dir = os.path.join(ROOT, "figures")
    if used:
        os.makedirs(fig_dir, exist_ok=True)
    for p in glob.glob(os.path.join(fig_dir, "*")):
        if os.path.basename(p) not in used:
            os.remove(p)
    for n in used:
        shutil.copyfile(os.path.join(FIGSRC, n), os.path.join(fig_dir, n))
    for line in summary:
        print(line)
    print("figures copied:", len(used))
    if unreviewed:
        print("NOT IMPORTED, not yet judged in tools/selection.tsv (%d): %s" % (len(unreviewed), ", ".join(unreviewed)))
    print("total", sum(len(r) for r in per.values()), "transforms:", transforms)

if __name__ == "__main__":
    main()
