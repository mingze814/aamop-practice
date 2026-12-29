# Question source format (`questions/*.md`)

**Generated** from the notes project's self-test bank (`../selftest/bank/*.yaml`) by `python3 tools/import_bank.py`.
Do not edit `questions/L01.md … L20.md` by hand; fix the bank (or the importer) and regenerate, then run `python3 build.py`.
File `LNN.md` holds chapter `chNN`. One block per **selected stage** (`KEEP` in `tools/selection.tsv`) of a bank item; the stages of one
item stay consecutive and share the same `S:` context.

```
### L05-001 | concept | 2
T: <item title> · <stage label>      small grey heading
S: <item stem>                       shared context (optional, may be multi-line; always shown in full)
FIG: quiz_a.svg, quiz_b.svg          (optional) files in figures/, shown between S and Q; item figures first
Q: <stage prompt>
A) … B) … C) … D) … E) …             exactly five choices, one per line
ANS: C
WHY: <explanation>
SRC: <bank item id>#<stage index>    (required) where it came from, key of the stored progress; stages with the same item id form a chain
ORIG: yes                            (optional) lecturer's published quiz question in her own wording (tools/originals.yaml)
ZH: <optional Chinese note>
```

Rules (`build.py` validates):

* Header `### <ID> | <type> | <level>`; ID = `<file stem>-<3-digit running number>`, unique, running per file.
  type ∈ `quiz` (in-class quiz question + variants, from `80-quiz-drill.yaml`), `concept`, `calc` (bank kinds drill/derive),
  `estimate`, `debug`, `lab`, `exam`; level ∈ 1, 2, 3.
* Five choices A–E (questions with `ORIG:` may have up to nine, A–I), `ANS:` one letter; options are shown in this fixed order (WHY texts cite option letters).
* Fields `Q`, `WHY` continue over following lines (joined by spaces); `S` keeps its line breaks. Continuation lines must not
  start with a block keyword (`T: S: FIG: Q: A) … ANS: WHY: SRC: ZH:`); the importer escapes such lines.
* Math: KaTeX in single `$...$` (no `$$`; the importer converts `$$x$$` to `$x$`). The notes' macros (`\ket \bra \braket \mel
  \ev \abs \norm \comm \dd \ii \ee \vb \op \Ry \order \tr \sgn`) are defined in `app.js` (MACROS) and `tools/check_katex.js`
  with identical definitions.
* Figures: the bank's `figure:` (item and/or stage) becomes `FIG:`; the importer copies the files from
  `../figures/generated/` to `figures/` and deletes unused ones. `build.py` requires svg / png / webp, at most 250 KB
  (warns above 120 KB), stores the pixel size in the data and precaches the files for offline use.
* The running number is display only; progress is stored by `SRC`, so questions can be added or removed freely. Never rename a bank item id or
  reorder its stages. `data/migrate-v3.js` converts progress of the first 426-question version.
* Warnings only: `Q` > 300 characters, letter balance (> 35 % of one letter per file). `S` has no length limit.
* Progress is stored in `localStorage` under a versioned key (`KEY` in `app.js`).
