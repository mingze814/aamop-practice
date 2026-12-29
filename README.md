# AAMOP Drill

Offline phone quiz (static PWA) for an advanced AMO physics course: 407 selected single-choice questions (168 with a figure to read) in the style of the in-class quizzes (5 options A–E, <1 min each), exam 09.02.2027.
Questions may carry figures (tap to enlarge; mode "Figure questions / 只做读图题"). No frameworks, no network calls; KaTeX is vendored in `vendor/katex/`. Mode "Lecturer's quiz questions / 只刷老师原题" runs all 27 published quiz questions in her own wording (`tools/originals.yaml`), timed (target 15 s).
Progress lives in `localStorage` (Leitner boxes), keyed by `SRC`.

## Refresh the question bank
Only bank stages marked `KEEP` in `tools/selection.tsv` enter the app (high-value quiz-style questions; converted calculation steps and
duplicates are `DROP`). Add a line there for every new stage; the importer lists stages that have not been judged.
Questions are **generated** from the notes project's self-test bank (`../selftest/bank/*.yaml`); do not edit `questions/*.md` by hand.

    python3 tools/import_bank.py [bank_dir]   # bank -> questions/L01.md … L20.md + figures/ (needs PyYAML)
    python3 build.py                          # validates (node + KaTeX), writes data/questions.js, bumps sw.js cache version

Commit everything and serve the folder (GitHub Pages sub-path works; all URLs are relative).
Local test: `python3 -m http.server 8765` and open http://localhost:8765/.
Icons: `python3 tools/make_icons.py`. Format: `FORMAT.md`.
