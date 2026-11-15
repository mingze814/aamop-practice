# Question bank format (`questions/*.md`)

Phone drill app for the Heidelberg course "Advanced Atomic, Molecular and Optical Physics" (AAMOP, WS 2026/27).
Every question trains one **translation / judgement**, never a bare fact. Six types:

| type | what is trained | examples |
|------|-----------------|----------|
| `term` | name of a law / phenomenon / experiment / quantum number ⇄ symbol or formula; reading notation (term symbols $^{2S+1}L_J$, $\ket{F,m_F}$, Clebsch–Gordan notation) | "Which expression is the *Landé g-factor* $g_J$?"; "$^2P_{3/2}$ means which $(S,L,J)$?"; "The shift $\propto\alpha^4 m_ec^2\,\delta_{\ell0}$ is called the …" |
| `calc` | symbol / formula ⇄ a concrete computation doable in the head or on a napkin (2×2 matrices, counting states, one commutator, one expectation value, one first-order shift) | "How many states are in the $n=2$, $j=3/2$ level of H?"; "For $H=\frac\hbar2\begin{pmatrix}\Delta&\Omega\\\Omega&-\Delta\end{pmatrix}$ with $\Delta=\Omega$, the splitting is …"; "$\ev{\vb L\cdot\vb S}$ in $^2P_{1/2}$ is …" |
| `pic` | symbol / formula ⇄ physical picture: what a plot looks like, what happens in a limit, classical analogy, which arrow on the Bloch sphere, which level moves up | "On resonance the Bloch vector starting at the south pole does what?"; "In the Breit–Rabi diagram, which states stay linear at all $B$?"; "Number of radial nodes of $R_{31}$?" |
| `approx` | **judging approximations and doing the first orders of a series.** (a) which approximation is legitimate in a stated regime, what small parameter controls it, and which neglected term would change the *prediction of the target phenomenon*; (b) the first 1–3 terms of the standard expansions ($\sqrt{1+x}$, $(1+x)^{-1}$, $e^x$, $\sin$, $\cos$, $\ln(1+x)$, binomial, expanding a potential around its minimum, $\sqrt{\Delta^2+\Omega^2}$ for $\Omega\ll\Delta$, relativistic $\sqrt{p^2c^2+m^2c^4}$, low/high-field limits) | "For $\abs\Omega\ll\abs\Delta$, $\Omega_{\rm eff}-\abs\Delta\approx$ …"; "Dropping the counter-rotating term (RWA) is justified when …"; "Which effect is *lost* if the Zeeman term is treated to first order only in the intermediate-field regime?"; "Non-degenerate PT fails for the $n=2$ Stark effect because …" |
| `lab` | phenomenon / experiment name ⇄ apparatus and procedure: **which quantity the experimenter sets directly** (laser frequency/detuning, intensity, pulse duration, $B$ field, gradient, oven temperature), **which quantity changes only indirectly** (Rabi frequency via intensity, level shift via field, population), **which knobs are separable / decoupled and which are not**, and **which observable is read out and how it is analysed** (deflection on a screen, fluorescence vs detuning, population vs pulse time, fringe contrast, line splitting) | "In a Stern–Gerlach apparatus the deflection is set by which directly tunable quantity?"; "In Rabi spectroscopy, scanning the pulse time at fixed detuning yields which observable?"; "Changing laser power alone changes $\Omega$ but also, unintentionally, the …"; "ESR at fixed microwave frequency: which quantity is swept and what is recorded?" |
| `unit` | AMO units and orders of magnitude: converting one energy between eV, Hz ($E/h$), rad/s ($E/\hbar$), K ($E/k_B$), cm$^{-1}$, nm (wavelength), Hartree/Rydberg; $\mu_B B$ in MHz/G; atomic units; typical scales (optical transition, fine/hyperfine splitting, linewidth, Rabi frequency, recoil, thermal energy at 300 K / 1 µK, Bohr radius, laboratory fields) and their ratios | "1 eV corresponds to roughly how many THz?"; "Room temperature $k_BT$ is about … meV"; "$\mu_B\times1$ G $/h\approx$ …"; "Rank: H ground-state hyperfine splitting, $2p$ fine structure, Lyman-α"; "$\Omega=2\pi\times1$ MHz: a $\pi$-pulse lasts …" |

Lectures **L12–L24 are not yet covered in detail**: questions there are restricted to *understanding names* —
phenomenon names, experiment names and the terminology of physical laws (what the name refers to, which
statement/formula/picture it denotes, what distinguishes it from its neighbours). Use type `term` (name ⇄
statement/formula) and `lab` (experiment/technique name ⇄ what it does / what is measured). No multi-step calculations there.

## Block syntax

One file per lecture/appendix: `questions/L04.md`, `questions/A2.md`. Blocks separated by a blank line:

```
### L04-007 | calc | 2
Q: Question text. Inline math in $...$ only. May continue
over several lines.
A) first choice
B) second choice
C) third choice
D) fourth choice
ANS: B
WHY: Short explanation (1–3 sentences): the key step, and why the most tempting wrong choice is wrong.
ZH: 一句中文要点：术语的中文对应 + 这道题转换的关键（公式也必须放在 $...$ 里）。
```

Rules (`python3 build.py` validates them):

* Header `### <ID> | <type> | <level>`; ID = `<file stem>-<3-digit running number>` starting at 001, unique;
  type ∈ `term calc pic approx lab unit`; level ∈ 1 (recognise), 2 (one-step reasoning), 3 (two steps / trap).
* Exactly four choices, exactly one correct; `ANS:` one letter. Spread correct letters evenly over A–D
  (no letter > 35 % per file). No "all/none of the above", no "A and B", no "both".
* Math: KaTeX-compatible LaTeX in single `$...$` only (no `$$`, no `align`; `pmatrix` ≤ 3×3 is fine).
  **Custom macros of the notes are NOT available here**: write `|a\rangle`, `\langle a|`, `\langle a|b\rangle`,
  `\mathbf{L}`, `\hat H`, `\mathrm{d}`, `i`, `e`, `\mathrm{Ry}`, `\lvert x\rvert` — never `\ket \bra \braket \mel \ev \vb \op \dd \ii \ee \Ry \abs`.
  Units upright: `$5\ \mathrm{MHz}$`, `$\mu\mathrm{K}$`. No Markdown tables/images/HTML. `**bold**`, `*italic*` allowed.
  A literal dollar sign is not allowed. Every formula in the ZH line must also be inside `$...$`.
* **Phone screen (375 px):** Q ≤ 300 characters; each choice ≤ 90 characters and no formula wider than ~28 rendered
  symbols; WHY ≤ 350; ZH ≤ 80.
* Language: Q, choices, WHY in English with the exact terms of the notes/sheets. ZH in Chinese (give the Chinese term).
* Distractors = confusions students really make: factor 2 / $2\pi$ ($\nu$ vs $\omega$, $h$ vs $\hbar$), sign,
  $\Delta$ vs $\Omega$, $g_J$ vs $g_F$, $m_j$ vs $m_\ell+m_s$ as good quantum number, weak- vs strong-field regime,
  linear vs quadratic dependence, $n^2$ vs $2n^2$ degeneracy, which knob vs which consequence, powers of ten,
  wrong order of $\alpha$. All four choices similar in length and form; never a silly filler.
* Unambiguous and checkable from the notes; compute every number twice (numeric choices must differ by clearly more
  than rounding — for `unit` order-of-magnitude questions, choices at least a factor ~3–10 apart, and state "about"/"closest to").
  Self-contained: define every non-standard symbol in the question. No trivia (dates, slide numbers, who-published-what;
  but the *name ⇄ content* of famous experiments — Stern–Gerlach, Lamb–Retherford, Rabi, Ramsey, 21 cm line — is fair game).
* `approx` questions must name the regime (e.g. "$\mu_BB\ll A$") and ask for a judgement or an expansion term, with
  distractors such as wrong sign of the second-order term, wrong power, missing $1/2$, or an approximation that is
  valid but irrelevant / invalid in that regime.
* `lab` questions must be answerable by physics reasoning about the setup described in the question, not by memory of
  one particular lab. Use the distinction *set directly* / *changes as a consequence* / *read out* explicitly.
* Do not copy problem-sheet or self-test questions; imitate the sheets' style (concrete atoms: H, $^6$Li, $^{87}$Rb, Cs,
  Rydberg atoms, NV centres; real numbers; "which quantum numbers are good", "sketch → which curve", "estimate").

## Course conventions (decide right/wrong; if the lecture note file deviates, the note wins)

* Two-level Hamiltonian $H=\frac{\hbar}{2}\begin{pmatrix}\Delta&\Omega\\\Omega^*&-\Delta\end{pmatrix}$,
  generalised Rabi frequency $\Omega_{\rm eff}=\sqrt{\Delta^2+|\Omega|^2}$, mixing angle $\cos\theta=\Delta/\Omega_{\rm eff}$;
  eigenenergies $\pm\hbar\Omega_{\rm eff}/2$; resonant flopping $P_e(t)=\sin^2(\Omega t/2)$, so a $\pi$-pulse is $\Omega t=\pi$.
  Sheets/books differ by factors of 2 and signs: **state the Hamiltonian or definition in the question whenever it matters.**
* Hydrogen: $n=n'+\ell+1$, $n'$ = number of radial nodes; $E_n=-\mathrm{Ry}/n^2$, $\mathrm{Ry}=13.6$ eV; degeneracy $n^2$ without spin, $2n^2$ with spin.
* SI units in the main text; atomic units ($\hbar=m_e=e=4\pi\epsilon_0=1$, $c=1/\alpha$) only when the question says so.
* $g_s=2$, $\mu_B/h\approx1.40$ MHz/G $=14.0$ GHz/T; $k_B/h\approx20.8$ GHz/K; $1\ \mathrm{eV}/h\approx241.8$ THz; $1\ \mathrm{cm^{-1}}\approx30.0$ GHz;
  $k_B\times300\ \mathrm{K}\approx25.9$ meV; $hc\approx1240$ eV nm; $\alpha\approx1/137$; $a_0\approx0.529$ Å; $E_h=27.2$ eV.
* Fine structure $\propto\alpha^2\times$ gross structure; H 1s hyperfine splitting 1420 MHz (21 cm); Lamb shift $2s_{1/2}$–$2p_{1/2}\approx1057$ MHz.
* Angular momentum: $\mathbf J=\mathbf L+\mathbf S$, $\mathbf F=\mathbf J+\mathbf I$; $\hbar$ written explicitly in eigenvalues.
