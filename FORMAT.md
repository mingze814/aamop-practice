# Question source format (`questions/*.md`)

**Generated** from the notes project's self-test bank (`../selftest/bank/*.yaml`) by `python3 tools/import_bank.py`.
Do not edit `questions/L01.md … L20.md` by hand; fix the bank (or the importer) and regenerate, then run `python3 build.py`.
File `LNN.md` holds chapter `chNN`. One block per **stage** (single-choice question) of a bank item; the stages of one
item stay consecutive and share the same `S:` context.

```
### L05-001 | concept | 2
T: <item title> · <stage label>      small grey heading
S: <item stem>                       shared context (optional, may be multi-line; collapsible when long)
Q: <stage prompt>
A) … B) … C) … D) … E) …             exactly five choices, one per line
ANS: C
WHY: <explanation>
SRC: <bank item id>#<stage index>    (optional) where it came from; stages with the same item id form a chain
ZH: <optional Chinese note>
```

Rules (`build.py` validates):

* Header `### <ID> | <type> | <level>`; ID = `<file stem>-<3-digit running number>`, unique, running per file.
  type ∈ `quiz` (in-class quiz question + variants, from `80-quiz-drill.yaml`), `concept`, `calc` (bank kinds drill/derive),
  `estimate`, `debug`, `lab`, `exam`; level ∈ 1, 2, 3.
* Five choices A–E, `ANS:` one letter A–E; options are shown in this fixed order (WHY texts cite option letters).
* Fields `Q`, `WHY` continue over following lines (joined by spaces); `S` keeps its line breaks. Continuation lines must not
  start with a block keyword (`T: S: Q: A) … ANS: WHY: SRC: ZH:`); the importer escapes such lines.
* Math: KaTeX in single `$...$` (no `$$`; the importer converts `$$x$$` to `$x$`). The notes' macros (`\ket \bra \braket \mel
  \ev \abs \norm \comm \dd \ii \ee \vb \op \Ry \order \tr \sgn`) are defined in `app.js` (MACROS) and `tools/check_katex.js`
  with identical definitions.
* Warnings only: `Q` > 300 characters, letter balance (> 35 % of one letter per file). `S` has no length limit.
* Progress is stored in `localStorage` under a versioned key (`KEY` in `app.js`); bump it when ids change meaning.
