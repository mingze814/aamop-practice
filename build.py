#!/usr/bin/env python3
"""Parse questions/*.md, validate (see FORMAT.md), write data/questions.js, bump sw.js cache version."""
import glob, hashlib, json, os, re, struct, subprocess, sys

ROOT = os.path.dirname(os.path.abspath(__file__))
TITLES = {
 "L01": "Matter waves in potentials", "L02": "Wave packets, bound states, harmonic oscillator",
 "L03": "Matrix QM and angular momentum", "L04": "Spin and addition of angular momenta",
 "L05": "Two-level systems and hydrogen", "L06": "Approximation methods",
 "L07": "Dirac equation, relativistic corrections", "L08": "Fine structure of hydrogen",
 "L09": "Hyperfine structure", "L10": "Zeeman effect", "L11": "Stark effect, DC and AC",
 "L12": "Semi-classical atom-light, optical Bloch eqs", "L13": "Light forces, quantum atom-light",
 "L14": "Spontaneous emission, Lamb shift, selection rules", "L15": "Laser cooling and trapping",
 "L16": "Many-electron atoms I: central field, alkalis", "L17": "Many-electron atoms II: two electrons",
 "L18": "Molecules 1: Born-Oppenheimer", "L19": "Molecules 2: many electrons, H2, MO diagrams",
 "L20": "Nuclear motion: vibration and rotation",
}
TYPES = ("quiz", "concept", "calc", "estimate", "debug", "lab", "exam")
LET = "ABCDE"
HDR = re.compile(r"^###\s+(\S+)\s*\|\s*(\w+)\s*\|\s*(\d+)\s*$")
errors, warnings = [], []
FIG_DIR = os.path.join(ROOT, "figures")
FIG_EXT = (".svg", ".png", ".webp")
FIG_WARN, FIG_MAX = 120 * 1024, 250 * 1024
UNIT_PX = {"": 1, "px": 1, "pt": 4 / 3, "pc": 16, "in": 96, "cm": 96 / 2.54, "mm": 96 / 25.4}
_figs = {}   # name -> {"f", "w", "h"} or an error string

def err(f, ln, msg): errors.append(f"{os.path.relpath(f, ROOT)}:{ln}: {msg}")
def warn(f, ln, msg): warnings.append(f"{os.path.relpath(f, ROOT)}:{ln}: {msg}")

def sort_key(stem):
    return (0 if stem[0] == "L" else 1, int(re.sub(r"\D", "", stem) or 0))

def fig_size(path):
    """(width, height) in CSS px from the svg root tag or the png / webp header."""
    with open(path, "rb") as fh:
        data = fh.read()
    if path.endswith(".svg"):
        m = re.search(r"<svg\b[^>]*>", data.decode("utf-8", "replace"))
        if not m: return None
        tag, size = m.group(0), []
        for a in ("width", "height"):
            v = re.search(r'\s%s\s*=\s*["\']\s*([\d.]+)\s*([a-z]*)\s*["\']' % a, tag)
            if v and v.group(2) in UNIT_PX: size.append(float(v.group(1)) * UNIT_PX[v.group(2)])
        if len(size) != 2:
            vb = re.search(r'\sviewBox\s*=\s*["\']([^"\']+)["\']', tag)
            if not vb: return None
            size = [float(x) for x in re.split(r"[\s,]+", vb.group(1).strip())[2:4]]
    elif data[:8] == b"\x89PNG\r\n\x1a\n":
        size = struct.unpack(">II", data[16:24])
    elif data[:4] == b"RIFF" and data[8:12] == b"WEBP" and data[12:16] == b"VP8X":
        size = [int.from_bytes(data[24:27], "little") + 1, int.from_bytes(data[27:30], "little") + 1]
    elif data[:4] == b"RIFF" and data[8:12] == b"WEBP" and data[12:16] == b"VP8 ":
        size = [x & 0x3fff for x in struct.unpack("<HH", data[26:30])]
    elif data[:4] == b"RIFF" and data[8:12] == b"WEBP" and data[12:16] == b"VP8L":
        bits = int.from_bytes(data[21:25], "little")
        size = [(bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1]
    else:
        return None
    w, h = round(size[0]), round(size[1])
    return (w, h) if w > 0 and h > 0 else None

def figure(name):
    if name not in _figs:
        p = os.path.join(FIG_DIR, name)
        if os.path.basename(name) != name or not re.fullmatch(r"[\w][\w.-]*", name): _figs[name] = "not a bare file name"
        elif not name.endswith(FIG_EXT): _figs[name] = f"extension must be one of {FIG_EXT}"
        elif not os.path.isfile(p): _figs[name] = "file not found in figures/"
        elif os.path.getsize(p) > FIG_MAX: _figs[name] = f"larger than {FIG_MAX // 1024} KB"
        else:
            size = fig_size(p)
            _figs[name] = {"f": name, "w": size[0], "h": size[1]} if size else "cannot read the picture size"
            if os.path.getsize(p) > FIG_WARN: warn(p, 1, f"figure is {os.path.getsize(p) // 1024} KB (>{FIG_WARN // 1024})")
    return _figs[name]

def math_segments(text):
    parts = text.split("$")
    return [p for i, p in enumerate(parts) if i % 2 == 1]

def parse_file(path, stem):
    out = []
    lines = open(path, encoding="utf-8").read().split("\n")
    blocks, cur = [], None
    for i, line in enumerate(lines, 1):
        if line.startswith("###"):
            cur = {"ln": i, "lines": []}; blocks.append(cur); cur["hdr"] = line
        elif cur is None:
            if line.strip() and not line.startswith("#"): err(path, i, "text before first question header")
        else:
            cur["lines"].append((i, line))
    for b in blocks:
        ln = b["ln"]
        m = HDR.match(b["hdr"].rstrip())
        if not m: err(path, ln, "bad header, expected '### <ID> | <type> | <level>'"); continue
        qid, typ, lvl = m.group(1), m.group(2), m.group(3)
        if typ not in TYPES: err(path, ln, f"{qid}: type must be one of {TYPES}, got '{typ}'")
        if lvl not in ("1", "2", "3"): err(path, ln, f"{qid}: level must be 1, 2 or 3")
        if not re.fullmatch(re.escape(stem) + r"-\d{3}", qid): err(path, ln, f"id '{qid}' must be {stem}-NNN (3 digits)")
        f = {"Q": [], "T": [], "S": [], "SRC": [], "ORIG": [], "FIG": [], **{k: None for k in "ABCDEFGHI"}, "ANS": None, "WHY": [], "ZH": []}
        field = None
        for i, line in b["lines"]:
            mm = re.match(r"^(Q|T|S|SRC|ORIG|FIG|WHY|ZH|ANS):\s?(.*)$", line)
            mc = re.match(r"^([A-I])\)\s?(.*)$", line)
            if not line.strip():
                if field in ("S", "WHY", "Q"): f[field].append("")
                continue
            if mm:
                k = mm.group(1)
                if k == "ANS":
                    if f["ANS"] is not None: err(path, i, f"{qid}: duplicate ANS")
                    f["ANS"] = (i, mm.group(2).strip()); field = None
                else:
                    if f[k]: err(path, i, f"{qid}: duplicate {k}:")
                    f[k].append(mm.group(2)); field = k
            elif mc:
                k = mc.group(1)
                if f[k] is not None: err(path, i, f"{qid}: duplicate choice {k})")
                f[k] = (i, mc.group(2).strip()); field = None
            elif field in ("Q", "T", "S", "SRC", "WHY", "ZH"):
                f[field].append(line)
            else:
                err(path, i, f"{qid}: unexpected line '{line[:40]}'")
        def j(k): return " ".join(s.strip() for s in f[k]).strip()
        q, why, zh, t, src = j("Q"), j("WHY"), j("ZH"), j("T"), j("SRC")
        ctx = "\n".join(s.rstrip() for s in f["S"]).strip()
        ctx = re.sub(r"\n{3,}", "\n\n", ctx)
        if not q: err(path, ln, f"{qid}: missing/empty Q:")
        if not why: err(path, ln, f"{qid}: missing/empty WHY:")
        ch = []
        LET = "ABCDEFGHI"[:max(5, sum(f[k] is not None for k in "ABCDEFGHI"))]   # 5 choices; lecturer's originals may have more
        if len(LET) > 5 and not f["ORIG"]: err(path, ln, f"{qid}: more than 5 choices")
        for k in LET:
            if f[k] is None or not f[k][1]: err(path, ln, f"{qid}: missing/empty choice {k})"); ch.append("")
            else: ch.append(f[k][1])
        figs = []
        for name in (n.strip() for n in j("FIG").split(",")):
            if not name: continue
            info = figure(name)
            if isinstance(info, str): err(path, ln, f"{qid}: figure '{name}': {info}")
            else: figs.append(info)
        ans = None
        if f["ANS"] is None: err(path, ln, f"{qid}: missing ANS:")
        elif f["ANS"][1] not in list(LET): err(path, f["ANS"][0], f"{qid}: ANS must be a single letter of a choice, got '{f['ANS'][1]}'")
        else: ans = LET.index(f["ANS"][1])
        for label, tx in (("Q", q), ("A-E", " ".join(ch)), ("WHY", why), ("ZH", zh), ("T", t), ("S", ctx)):
            if "$$" in tx: err(path, ln, f"{qid}: '$$' not allowed in {label}")
            if "\\$" in tx: err(path, ln, f"{qid}: literal dollar not allowed in {label}")
        for label, tx in [("Q", q), ("WHY", why), ("ZH", zh), ("T", t), ("S", ctx)] + [(k, c) for k, c in zip(LET, ch)]:
            if tx.count("$") % 2: err(path, ln, f"{qid}: unbalanced $ in {label}")
        if len(q) > 300: warn(path, ln, f"{qid}: Q is {len(q)} chars (>300)")
        if len(set(ch)) < len(ch) and all(ch): err(path, ln, f"{qid}: duplicate choices")
        for c in ch:
            if re.search(r"\b(all|none) of the above\b|\bA and B\b", c, re.I): err(path, ln, f"{qid}: forbidden 'all/none of the above' style choice")
        out.append({"id": qid, "lec": stem, "type": typ, "level": int(lvl) if lvl.isdigit() else 0,
                    "q": q, "choices": ch, "answer": ans if ans is not None else 0, "why": why, "_ln": ln, "_path": path}
                   | ({"t": t} if t else {}) | ({"s": ctx} if ctx else {}) | ({"src": src} if src else {}) | ({"orig": 1} if f["ORIG"] else {}) | ({"fig": figs} if figs else {}) | ({"zh": zh} if zh else {}))
    for x in out:
        if not x.get("src"): err(path, x["_ln"], f"{x['id']}: missing SRC (progress is stored by it)")
    # numbering
    nums = [int(x["id"].rsplit("-", 1)[1]) for x in out if re.search(r"-\d{3}$", x["id"])]
    if nums and nums != list(range(1, len(nums) + 1)): warn(path, 1, "ids are not a running sequence 001..N")
    return out

def main():
    files = sorted(glob.glob(os.path.join(ROOT, "questions", "*.md")), key=lambda p: sort_key(os.path.basename(p)[:-3]))
    files = [p for p in files if not os.path.basename(p).startswith("_")]
    allq, seen, rows = [], {}, []
    for p in files:
        stem = os.path.basename(p)[:-3]
        if stem not in TITLES: warn(p, 1, f"unknown lecture stem '{stem}'")
        qs = parse_file(p, stem)
        for x in qs:
            if x["id"] in seen: err(p, x["_ln"], f"duplicate id {x['id']} (also {seen[x['id']]})")
            seen[x["id"]] = os.path.relpath(p, ROOT)
        if qs:
            cnt = {a: sum(1 for x in qs if x["answer"] == a) for a in range(9)}
            for a, n in cnt.items():
                if n / len(qs) > 0.35 and len(qs) >= 5: warn(p, 1, f"answer letter {'ABCDEFGHI'[a]} is {n}/{len(qs)} (>35%)")
        rows.append((stem, qs)); allq += qs
    # katex
    segs = []
    for x in allq:
        for label, t in [("Q", x["q"]), ("WHY", x["why"]), ("ZH", x.get("zh", "")), ("T", x.get("t", "")), ("S", x.get("s", ""))] + list(zip("ABCDEFGHI", x["choices"])):
            if t and t.count("$") % 2 == 0:
                for s in math_segments(t):
                    segs.append({"id": f"{x['id']}.{label}", "tex": s})
    if segs:
        try:
            r = subprocess.run(["node", os.path.join(ROOT, "tools", "check_katex.js")], input=json.dumps(segs),
                               capture_output=True, text=True, timeout=300)
            if r.returncode != 0: errors.append("katex check failed to run: " + r.stderr.strip()[:300])
            else:
                lnmap = {x["id"]: x for x in allq}
                for bad in json.loads(r.stdout or "[]"):
                    x = lnmap[bad["id"].split(".")[0]]
                    err(x["_path"], x["_ln"], f"{bad['id']}: KaTeX error in '{bad['tex']}': {bad['error'][:120]}")
        except FileNotFoundError:
            errors.append("node not found; cannot validate KaTeX")
    # table
    print(f"{'file':<6}{'total':>6}" + "".join(f"{t:>7}" for t in TYPES))
    tot = {t: 0 for t in TYPES}
    for stem, qs in rows:
        c = {t: sum(1 for x in qs if x["type"] == t) for t in TYPES}
        for t in TYPES: tot[t] += c[t]
        print(f"{stem:<6}{len(qs):>6}" + "".join(f"{c[t]:>7}" for t in TYPES))
    print(f"{'TOTAL':<6}{len(allq):>6}" + "".join(f"{tot[t]:>7}" for t in TYPES))
    for w in warnings: print("warning:", w)
    kinds = {}
    for w in warnings:
        k = "Q>300" if "Q is" in w else "letter balance" if "answer letter" in w else "other"
        kinds[k] = kinds.get(k, 0) + 1
    print("warnings by kind:", kinds or "none")
    if errors:
        for e in errors: print("error:", e, file=sys.stderr)
        print(f"\n{len(errors)} error(s); data not written.", file=sys.stderr)
        sys.exit(1)
    for x in allq: x.pop("_ln"); x.pop("_path")
    stems = {x["lec"] for x in allq}
    lectures = [{"id": k, "title": v} for k, v in sorted(TITLES.items(), key=lambda kv: sort_key(kv[0]))]
    for s in sorted(stems - set(TITLES), key=sort_key): lectures.append({"id": s, "title": s})
    data = ("window.QUESTIONS = " + json.dumps(allq, ensure_ascii=False, indent=0) + ";\n"
            "window.LECTURES = " + json.dumps(lectures, ensure_ascii=False) + ";\n")
    os.makedirs(os.path.join(ROOT, "data"), exist_ok=True)
    open(os.path.join(ROOT, "data", "questions.js"), "w", encoding="utf-8").write(data)
    h = hashlib.sha256(data.encode())
    for fn in ("index.html", "style.css", "app.js", "manifest.webmanifest"):
        with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), fn), "rb") as fh:
            h.update(fh.read())
    used = sorted({g["f"] for x in allq for g in x.get("fig", [])})
    for n in used:
        with open(os.path.join(FIG_DIR, n), "rb") as fh:
            h.update(n.encode() + fh.read())
    ver = h.hexdigest()[:12]
    # sw.js: version + precache list
    fonts = sorted(os.path.relpath(p, ROOT) for p in glob.glob(os.path.join(ROOT, "vendor/katex/fonts/*.woff2")))
    pre = ["./", "index.html", "style.css", "app.js", "manifest.webmanifest", "apple-touch-icon.png", "icon-512.png",
           "data/questions.js", "data/migrate-v3.js", "vendor/katex/katex.min.js", "vendor/katex/katex.min.css"] + fonts + ["figures/" + n for n in used]
    swp = os.path.join(ROOT, "sw.js")
    sw = open(swp, encoding="utf-8").read()
    sw = re.sub(r'const CACHE_VERSION = "[^"]*";', f'const CACHE_VERSION = "{ver}";', sw)
    sw = re.sub(r"const PRECACHE = \[.*?\];", "const PRECACHE = " + json.dumps(pre) + ";", sw, flags=re.S)
    open(swp, "w", encoding="utf-8").write(sw)
    size = sum(os.path.getsize(os.path.join(FIG_DIR, n)) for n in used)
    print(f"\nfigures: {sum(1 for x in allq if x.get('fig'))} questions with figures, {len(used)} files, {size / 1024:.0f} KB")
    print(f"wrote data/questions.js ({len(allq)} questions, {len(warnings)} warnings), CACHE_VERSION={ver}")

if __name__ == "__main__":
    main()
