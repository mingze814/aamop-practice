// stdin: JSON [{id, tex}] ; stdout: JSON [{id, tex, error}]
const katex = require('../vendor/katex/katex.min.js');
const macros = {
  "\\ket": "|#1\\rangle", "\\bra": "\\langle #1|", "\\braket": "\\langle #1|#2\\rangle",
  "\\mel": "\\langle #1|#2|#3\\rangle", "\\ev": "\\langle #1\\rangle", "\\abs": "\\lvert #1\\rvert",
  "\\norm": "\\lVert #1\\rVert", "\\comm": "[#1,#2]", "\\dd": "\\mathrm{d}", "\\ii": "\\mathrm{i}",
  "\\ee": "\\mathrm{e}", "\\vb": "\\mathbf{#1}", "\\op": "\\hat{#1}", "\\Ry": "\\mathrm{Ry}",
  "\\order": "\\mathcal{O}(#1)", "\\tr": "\\operatorname{tr}", "\\sgn": "\\operatorname{sgn}"
};  // keep identical to MACROS in app.js
let s = '';
process.stdin.on('data', d => s += d).on('end', () => {
  const items = JSON.parse(s), bad = [];
  for (const it of items) {
    try { katex.renderToString(it.tex, { throwOnError: true, macros: Object.assign({}, macros) }); }
    catch (e) { bad.push({ id: it.id, tex: it.tex, error: String(e.message || e) }); }
  }
  process.stdout.write(JSON.stringify(bad));
});
