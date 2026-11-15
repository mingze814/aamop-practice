window.QUESTIONS = [
{
"id": "L01-001",
"lec": "L01",
"type": "term",
"level": 1,
"q": "Which expression is the one-dimensional probability current density of a wavefunction $\\psi(x,t)$?",
"choices": [
"$j=\\frac{\\hbar}{m}\\,\\mathrm{Re}\\,(\\psi^*\\partial_x\\psi)$",
"$j=\\frac{\\hbar}{m}\\,\\mathrm{Im}\\,(\\psi^*\\partial_x\\psi)$",
"$j=\\frac{\\hbar}{m}\\,\\lvert\\psi\\rvert^2$",
"$j=\\frac{m}{\\hbar}\\,\\mathrm{Im}\\,(\\psi^*\\partial_x\\psi)$"
],
"answer": 1,
"why": "For $\\psi=Ae^{ikx}$ it gives $\\lvert A\\rvert^2\\hbar k/m$ = density times velocity. The real part is just $\\partial_x\\lvert\\psi\\rvert^2/2$ and carries no flux.",
"zh": "概率流密度：$j=\\frac{\\hbar}{m}\\mathrm{Im}(\\psi^*\\partial_x\\psi)$，平面波给出 密度×速度。"
},
{
"id": "L01-002",
"lec": "L01",
"type": "term",
"level": 1,
"q": "The thermal de Broglie wavelength $\\Lambda_T$ that sets the onset of quantum degeneracy ($n\\Lambda_T^3\\sim1$) is",
"choices": [
"$\\Lambda_T=h/\\sqrt{m k_BT}$",
"$\\Lambda_T=\\hbar/\\sqrt{2\\pi m k_BT}$",
"$\\Lambda_T=h/\\sqrt{3 m k_BT}$",
"$\\Lambda_T=h/\\sqrt{2\\pi m k_BT}$"
],
"answer": 3,
"why": "The note defines $\\Lambda_T=h/\\sqrt{2\\pi mk_BT}$ (with $h$, not $\\hbar$, and the factor $2\\pi$). The version with $\\sqrt{3mk_BT}$ would be $h/p_{\\rm rms}$, a different quantity.",
"zh": "热德布罗意波长 $\\Lambda_T=h/\\sqrt{2\\pi m k_BT}$；$n\\Lambda_T^3\\sim1$ 为简并条件。"
},
{
"id": "L01-003",
"lec": "L01",
"type": "term",
"level": 1,
"q": "A free matter wave obeys $\\omega=\\hbar k^2/2m$. Which expression is its group velocity, the speed of a wave packet's centre?",
"choices": [
"$v_{\\rm group}=\\hbar k/m$",
"$v_{\\rm group}=\\hbar k/2m$",
"$v_{\\rm group}=\\hbar k^2/2m$",
"$v_{\\rm group}=2\\hbar k/m$"
],
"answer": 0,
"why": "$v_{\\rm group}=\\mathrm{d}\\omega/\\mathrm{d}k=\\hbar k/m=p/m$, the classical velocity. $\\omega/k=\\hbar k/2m$ is the phase velocity, half as large.",
"zh": "群速度 $\\mathrm{d}\\omega/\\mathrm{d}k=\\hbar k/m$；相速度 $\\hbar k/2m$ 只有一半。"
},
{
"id": "L01-004",
"lec": "L01",
"type": "term",
"level": 1,
"q": "For a superposition $\\psi=\\psi_1+\\psi_2$, which term of $\\lvert\\psi\\rvert^2$ is the interference term?",
"choices": [
"$\\lvert\\psi_1\\rvert^2+\\lvert\\psi_2\\rvert^2$",
"$2\\lvert\\psi_1\\rvert\\,\\lvert\\psi_2\\rvert$",
"$2\\,\\mathrm{Re}\\,(\\psi_1^*\\psi_2)$",
"$\\mathrm{Re}\\,(\\psi_1\\psi_2)$"
],
"answer": 2,
"why": "The cross term $2\\mathrm{Re}(\\psi_1^*\\psi_2)$ depends on the relative phase, so it needs coherence. $2\\lvert\\psi_1\\rvert\\lvert\\psi_2\\rvert$ is only its maximum, reached for equal phases.",
"zh": "干涉项 $2\\mathrm{Re}(\\psi_1^*\\psi_2)$ 依赖相对相位，需要相干性。"
},
{
"id": "L01-005",
"lec": "L01",
"type": "term",
"level": 2,
"q": "An atomic beam crosses a standing light wave so briefly that the atoms do not move transversally during the interaction ($E_R\\tau/\\hbar\\ll1$). This thin phase-grating diffraction regime is called the",
"choices": [
"Bragg regime",
"Lamb–Dicke regime",
"Raman–Nath regime",
"Landau–Zener regime"
],
"answer": 2,
"why": "Short interaction, no transverse motion: the light imprints a pure phase, giving many orders (Raman–Nath). Bragg diffraction is the opposite, long-interaction limit with a single order.",
"zh": "薄光栅、相互作用时间短 = Raman–Nath 区（相位光栅）。"
},
{
"id": "L01-006",
"lec": "L01",
"type": "term",
"level": 1,
"q": "In optics the decaying solution $e^{-\\kappa x}$ inside a classically forbidden region ($V>E$) corresponds to a(n)",
"choices": [
"evanescent wave (as in total internal reflection)",
"standing wave",
"Gaussian beam focus",
"speckle pattern"
],
"answer": 0,
"why": "For $V>E$ the wave number becomes imaginary, $k=i\\kappa$: the field decays without oscillating, exactly like the evanescent field behind a totally reflecting interface.",
"zh": "$V>E$ 区的指数衰减波 = 倏逝波（全内反射）。"
},
{
"id": "L01-007",
"lec": "L01",
"type": "term",
"level": 2,
"q": "The WKB wavefunction for a slowly varying $k(x)=\\sqrt{2m[E-V(x)]}/\\hbar$ is",
"choices": [
"$\\psi\\approx C\\sqrt{k(x)}\\exp\\left(\\pm i\\int^x k\\,\\mathrm{d}x'\\right)$",
"$\\psi\\approx\\frac{C}{k(x)}\\exp\\left(\\pm i\\int^x k\\,\\mathrm{d}x'\\right)$",
"$\\psi\\approx\\frac{C}{\\sqrt{k(x)}}\\exp\\left(\\pm i\\,k(x)\\,x\\right)$",
"$\\psi\\approx\\frac{C}{\\sqrt{k(x)}}\\exp\\left(\\pm i\\int^x k\\,\\mathrm{d}x'\\right)$"
],
"answer": 3,
"why": "Current conservation $A^2k=\\mathrm{const}$ gives $A\\propto k^{-1/2}$, and the phase is the accumulated $\\int k\\,\\mathrm{d}x$, not $k(x)\\,x$.",
"zh": "WKB 波函数：振幅 $\\propto k^{-1/2}$，相位 $=\\int k\\,\\mathrm{d}x$。"
},
{
"id": "L01-008",
"lec": "L01",
"type": "calc",
"level": 2,
"q": "A matter wave with $E>V_0$ is incident from the left on a potential step and the wave numbers are $k_2=k_1/3$. The reflection probability $R$ is",
"choices": [
"$R=1/2$",
"$R=1/4$",
"$R=1/9$",
"$R=3/4$"
],
"answer": 1,
"why": "$r=(k_1-k_2)/(k_1+k_2)=1/2$ is the amplitude, so $R=r^2=1/4$ and $T=k_2\\lvert t\\rvert^2/k_1=3/4$. $1/2$ confuses amplitude with probability.",
"zh": "$r=\\frac{k_1-k_2}{k_1+k_2}=\\frac12$，反射概率 $R=r^2=\\frac14$。"
},
{
"id": "L01-009",
"lec": "L01",
"type": "calc",
"level": 1,
"q": "A matter wave of energy $E$ enters a region with constant $V=\\tfrac34E$. Its local wavelength relative to the $V=0$ value $\\lambda_0$ is",
"choices": [
"$4\\lambda_0$",
"$2\\lambda_0$",
"$\\lambda_0/2$",
"$\\lambda_0/4$"
],
"answer": 1,
"why": "$n=\\sqrt{1-V/E}=1/2$, so $k$ halves and $\\lambda=\\lambda_0/n=2\\lambda_0$. Forgetting the square root in $n$ gives the wrong factor 4.",
"zh": "折射率 $n=\\sqrt{1-V/E}=\\frac12$，局域波长变为 $2\\lambda_0$。"
},
{
"id": "L01-010",
"lec": "L01",
"type": "calc",
"level": 1,
"q": "Two counter-propagating beams of wavelength $\\lambda_L=780\\ \\mathrm{nm}$ create $V(x)=V_0\\cos^2(k_Lx)$. The spatial period of this light grating is",
"choices": [
"$780\\ \\mathrm{nm}$",
"$195\\ \\mathrm{nm}$",
"$1560\\ \\mathrm{nm}$",
"$390\\ \\mathrm{nm}$"
],
"answer": 3,
"why": "$\\cos^2(k_Lx)=\\frac12[1+\\cos(2k_Lx)]$ has period $\\pi/k_L=\\lambda_L/2$. The field itself has period $\\lambda_L$ but the intensity (the potential) halves it.",
"zh": "势 $\\propto\\cos^2(k_Lx)$，周期 $\\lambda_L/2=390\\ \\mathrm{nm}$。"
},
{
"id": "L01-011",
"lec": "L01",
"type": "calc",
"level": 3,
"q": "Thick-barrier tunnelling, $T\\propto e^{-2\\kappa a}$ (prefactor unchanged), with $\\kappa=2\\ \\mathrm{nm^{-1}}$. The barrier is widened from $a=1\\ \\mathrm{nm}$ to $1.5\\ \\mathrm{nm}$. $T$ changes by a factor of about",
"choices": [
"$0.14$",
"$0.018$",
"$0.37$",
"$0.67$"
],
"answer": 0,
"why": "$T_2/T_1=e^{-2\\kappa\\Delta a}=e^{-2\\cdot2\\cdot0.5}=e^{-2}\\approx0.14$. $0.67=1/1.5$ treats the dependence as power law; $0.018=e^{-4}$ drops the factor $1/2$ in $\\Delta a$.",
"zh": "透射 $T\\propto e^{-2\\kappa a}$，$\\Delta a=0.5\\ \\mathrm{nm}$ 使 $T$ 乘以 $e^{-2}$。"
},
{
"id": "L01-012",
"lec": "L01",
"type": "calc",
"level": 2,
"q": "$^{87}$Rb ($\\lambda_{\\rm dB}=0.46\\ \\mathrm{nm}$, from a 2D-MOT) is diffracted by a standing wave of $\\lambda_L=785\\ \\mathrm{nm}$. The first-order angle $\\theta_1=2\\lambda_{\\rm dB}/\\lambda_L$ is about",
"choices": [
"$0.6\\ \\mathrm{mrad}$",
"$40\\ \\mu\\mathrm{rad}$",
"$1.2\\ \\mathrm{mrad}$",
"$5\\ \\mathrm{mrad}$"
],
"answer": 2,
"why": "$\\theta_1=2\\cdot0.46/785=1.2\\times10^{-3}$ rad. Omitting the 2 (grating period is $\\lambda_L/2$) gives $0.6$ mrad; $40\\ \\mu$rad is the oven-beam value.",
"zh": "$\\theta_n=2n\\lambda_{\\rm dB}/\\lambda_L$；光栅周期是 $\\lambda_L/2$，故有因子2。"
},
{
"id": "L01-013",
"lec": "L01",
"type": "calc",
"level": 2,
"q": "A velocity-selected beam has $\\sigma_v/\\bar v=0.25$. The ratio $\\ell_c/\\lambda_{\\rm dB}$ of coherence length to de Broglie wavelength is",
"choices": [
"$0.25$",
"$16$",
"$4$",
"$25$"
],
"answer": 2,
"why": "$\\ell_c/\\lambda_{\\rm dB}=\\bar v/\\sigma_v=4$: only the velocity spread relative to the mean matters. $25\\approx2\\pi/0.25$ wrongly inserts $2\\pi$.",
"zh": "$\\ell_c/\\lambda_{\\rm dB}=\\bar v/\\sigma_v$，相干长度含多少个波长。"
},
{
"id": "L01-014",
"lec": "L01",
"type": "calc",
"level": 3,
"q": "An equal superposition of two stationary states with $E_2-E_1=h\\times2\\ \\mathrm{kHz}$ has $\\lvert\\psi\\rvert^2$ oscillating with period",
"choices": [
"$0.5\\ \\mathrm{ms}$",
"$1\\ \\mathrm{ms}$",
"$3.1\\ \\mathrm{ms}$",
"$0.16\\ \\mathrm{ms}$"
],
"answer": 0,
"why": "Interference oscillates at the Bohr frequency $(E_2-E_1)/h=2$ kHz, i.e. period 0.5 ms. $3.1$ ms treats 2000 as an angular frequency (in rad/s).",
"zh": "干涉项以玻尔频率 $(E_2-E_1)/h$ 振荡，周期 $0.5\\ \\mathrm{ms}$。"
},
{
"id": "L01-015",
"lec": "L01",
"type": "calc",
"level": 1,
"q": "The $n=3$ diffraction order of atoms from a standing light wave of wave number $k_L$ carries transverse momentum",
"choices": [
"$3\\hbar k_L$",
"$9\\hbar k_L$",
"$18\\hbar k_L$",
"$6\\hbar k_L$"
],
"answer": 3,
"why": "Each order is one absorption plus one stimulated emission into the counter-propagating beam: $2\\hbar k_L$ per order, so $6\\hbar k_L$ for $n=3$.",
"zh": "每个衍射级传递 $2\\hbar k_L$，$n=3$ 为 $6\\hbar k_L$。"
},
{
"id": "L01-016",
"lec": "L01",
"type": "pic",
"level": 1,
"q": "A stationary wave in a region where $V(x)$ rises slowly toward $E$ (but stays below $E$) has",
"choices": [
"longer local wavelength and smaller amplitude",
"longer local wavelength and larger amplitude",
"shorter local wavelength and larger amplitude",
"shorter local wavelength and smaller amplitude"
],
"answer": 1,
"why": "Kinetic energy $E-V$ decreases, so $k$ decreases ($\\lambda$ grows) and $A\\propto k^{-1/2}$ grows (current conservation).",
"zh": "$V$ 升高：动能减小，波长变长，振幅 $\\propto k^{-1/2}$ 变大。"
},
{
"id": "L01-017",
"lec": "L01",
"type": "pic",
"level": 2,
"q": "Deep inside a wide classically forbidden region ($V>E$), a stationary solution looks like",
"choices": [
"an oscillation with decaying amplitude",
"a monotonic exponential tail ($\\psi''$ has the same sign as $\\psi$)",
"an oscillation with longer wavelength than inside the well",
"a straight line with $\\psi''=0$"
],
"answer": 1,
"why": "$\\psi''=\\kappa^2\\psi$ with $\\kappa=\\sqrt{2m(V-E)}/\\hbar$: the curve bends away from the axis, so there is no oscillation.",
"zh": "禁区内 $\\psi''=\\kappa^2\\psi$：单调指数，无振荡。"
},
{
"id": "L01-018",
"lec": "L01",
"type": "pic",
"level": 2,
"q": "In a symmetric 1D potential well a bound state has exactly three nodes. Then it is",
"choices": [
"the third-lowest state, odd, with $\\psi(0)=0$",
"the fourth-lowest state, even, with $\\psi(0)\\neq0$",
"the third-lowest state, even, with $\\psi(0)\\neq0$",
"the fourth-lowest state, odd, with $\\psi(0)=0$"
],
"answer": 3,
"why": "The $n$-th state ($n=0,1,\\dots$) has $n$ nodes and parity $(-1)^n$: three nodes means $n=3$, the fourth level, odd.",
"zh": "第 $n$ 个态有 $n$ 个节点、宇称 $(-1)^n$：3 个节点=第四能级、奇宇称。"
},
{
"id": "L01-019",
"lec": "L01",
"type": "pic",
"level": 3,
"q": "A wave with $E<V_0$ hits a step from the left. For $x<0$ the density $\\lvert\\psi\\rvert^2$ looks like",
"choices": [
"ripples of full contrast with period $\\lambda/2$, joined to a decaying tail at $x>0$",
"flat, as for a single travelling wave",
"ripples of small contrast with period $\\lambda$",
"ripples of full contrast with period $\\lambda$, no tail at $x>0$"
],
"answer": 0,
"why": "Total reflection, $\\lvert r\\rvert=1$: incident and reflected waves form a standing wave $\\propto\\cos^2$ of period $\\lambda/2$, and $\\psi$ leaks over $1/\\kappa$ into $x>0$.",
"zh": "全反射 $\\lvert r\\rvert=1$：驻波，周期 $\\lambda/2$、衬比满，右侧有倏逝尾。"
},
{
"id": "L01-020",
"lec": "L01",
"type": "pic",
"level": 1,
"q": "In a slowly varying potential (WKB regime), the classical time-spent argument says $\\lvert\\psi\\rvert^2$ is largest where the particle",
"choices": [
"moves fastest, at the potential minimum",
"has $V=E/2$",
"moves slowest, e.g. near the classical turning points",
"has the shortest local wavelength"
],
"answer": 2,
"why": "$\\lvert\\psi\\rvert^2\\propto1/k\\propto1/v$: slow regions are more probable. Short wavelength means fast motion, hence low density.",
"zh": "WKB：$\\lvert\\psi\\rvert^2\\propto1/v$，转折点附近最大。"
},
{
"id": "L01-021",
"lec": "L01",
"type": "pic",
"level": 2,
"q": "The dipole potential is $V\\propto(\\Gamma/\\Delta)\\,I(\\mathbf r)$ with $\\Delta=\\omega-\\omega_0$. In a blue-detuned standing wave, atoms accumulate at",
"choices": [
"the intensity antinodes (maxima)",
"positions $\\lambda_L/4$ from every node, where the force is largest",
"the intensity nodes (minima)",
"no preferred position, since the force averages to zero"
],
"answer": 2,
"why": "$\\Delta>0$ gives $V>0\\propto I$: atoms are repelled from intensity maxima and sit at the minima. Red detuning ($\\Delta<0$) would attract them to the antinodes.",
"zh": "蓝失谐 $\\Delta>0$：势 $\\propto+I$，原子聚集在光强节点。"
},
{
"id": "L01-022",
"lec": "L01",
"type": "pic",
"level": 3,
"q": "Atoms cross a standing-wave phase grating with $\\beta_0=V_0\\tau/2\\hbar\\approx2.4$, where $J_0(2.4)\\approx0$. The far-field pattern has",
"choices": [
"an empty zeroth order and symmetric populated side orders at $\\pm2\\hbar k_L,\\pm4\\hbar k_L$",
"a dominant zeroth order with weak $\\pm1$ orders",
"only odd multiples of $\\hbar k_L$ populated",
"a single peak, since $\\beta_0\\approx$ one phase cycle"
],
"answer": 0,
"why": "$P_n=J_n^2(\\beta_0)$ gives $P_0\\approx0$ here, while $P_{\\pm1}\\approx0.27$ each, etc. Peaks always sit at even multiples of $\\hbar k_L$.",
"zh": "$P_n=J_n^2(\\beta_0)$：$J_0$ 的零点处中央级消失，峰在偶数倍 $\\hbar k_L$。"
},
{
"id": "L01-023",
"lec": "L01",
"type": "approx",
"level": 2,
"q": "Which condition justifies treating the standing wave as a pure phase grating (thin, Raman–Nath), with $E_R=\\hbar^2k_L^2/2m$ and interaction time $\\tau$?",
"choices": [
"$E_R\\tau/\\hbar\\gg1$",
"$\\lambda_{\\rm dB}\\gg\\lambda_L$",
"$\\lvert V\\rvert\\gg E$",
"transverse motion during $\\tau$ is negligible: $E_R\\tau/\\hbar\\ll1$"
],
"answer": 3,
"why": "The phase imprint assumes atoms do not drift across the grating during $\\tau$. A large $E_R\\tau/\\hbar$ means that they do (Bragg-like regime). The expansion of $k$ also needs $E\\gg\\lvert V\\rvert$.",
"zh": "薄光栅条件：$E_R\\tau/\\hbar\\ll1$，渡越时间内无横向运动。"
},
{
"id": "L01-024",
"lec": "L01",
"type": "approx",
"level": 1,
"q": "For $\\lvert V\\rvert\\ll E$ let $k_m=\\sqrt{2mE}/\\hbar$. Then $k=\\sqrt{2m(E-V)}/\\hbar\\approx$",
"choices": [
"$k_m\\left(1-\\frac{V}{E}\\right)$",
"$k_m\\left(1-\\frac{V}{2E}\\right)$",
"$k_m\\left(1+\\frac{V}{2E}\\right)$",
"$k_m\\left(1-\\frac{V}{4E}\\right)$"
],
"answer": 1,
"why": "$\\sqrt{1-x}\\approx1-x/2$ with $x=V/E$. The correction $-k_mV/2E=-V/\\hbar v$ gives the phase imprint $\\beta=-V\\tau/\\hbar$.",
"zh": "$\\sqrt{1-x}\\approx1-x/2$，得 $k\\approx k_m-V/\\hbar v$。"
},
{
"id": "L01-025",
"lec": "L01",
"type": "approx",
"level": 3,
"q": "The next term of the expansion in the previous question: for $\\lvert x\\rvert\\ll1$, $\\sqrt{1-x}\\approx$",
"choices": [
"$1-\\frac{x}{2}+\\frac{x^2}{8}$",
"$1-\\frac{x}{2}-\\frac{x^2}{8}$",
"$1-\\frac{x}{2}-\\frac{x^2}{4}$",
"$1-\\frac{x}{2}-\\frac{x^2}{2}$"
],
"answer": 1,
"why": "Binomial series: $\\binom{1/2}{2}x^2=\\frac{(1/2)(-1/2)}{2}x^2=-x^2/8$ (sign $(-x)^2>0$ times negative coefficient).",
"zh": "二项展开：$\\sqrt{1-x}=1-\\frac x2-\\frac{x^2}{8}-\\dots$"
},
{
"id": "L01-026",
"lec": "L01",
"type": "approx",
"level": 2,
"q": "WKB drops $A''/A$ against $k^2$. Near a classical turning point this is not legitimate because",
"choices": [
"$V\\to\\infty$ there",
"$\\psi$ vanishes there, so $A''/A$ is undefined",
"current conservation no longer holds there",
"$k\\to0$, so $\\lvert k'\\rvert/k^2$ is no longer small"
],
"answer": 3,
"why": "The criterion $\\lvert\\mathrm{d}\\lambda/\\mathrm{d}x\\rvert\\ll1$ fails as $\\lambda\\to\\infty$. Current conservation holds throughout; the amplitude $k^{-1/2}$ merely diverges, signalling the breakdown.",
"zh": "转折点 $k\\to0$，$\\lvert k'\\rvert/k^2$ 发散，WKB 失效，需连接公式。"
},
{
"id": "L01-027",
"lec": "L01",
"type": "approx",
"level": 2,
"q": "For a weak phase grating $\\beta_0=0.2$ use $J_1(x)\\approx x/2$ for small $x$. The population of each order $n=\\pm1$ is about",
"choices": [
"$0.01$",
"$0.04$",
"$0.1$",
"$0.0025$"
],
"answer": 0,
"why": "$P_{\\pm1}=J_1^2(\\beta_0)\\approx(\\beta_0/2)^2=0.01$. Dropping the $1/2$ gives $0.04$; $P_0\\approx0.98$ carries almost everything.",
"zh": "小相位：$P_{\\pm1}\\approx(\\beta_0/2)^2=0.01$。"
},
{
"id": "L01-028",
"lec": "L01",
"type": "approx",
"level": 3,
"q": "$T\\approx\\frac{16E(V_0-E)}{V_0^2}e^{-2\\kappa a}$ is derived for $\\kappa a\\gg1$. For $E=V_0/2$ and $\\kappa a=0.1$, evaluating it gives",
"choices": [
"$T\\approx0.82$, a reliable value for a thin barrier",
"$T\\approx0.20$, strongly suppressed tunnelling",
"$T\\approx3.3>1$: unphysical, the formula fails for thin barriers",
"$T\\approx1.0$, valid since the barrier is thin"
],
"answer": 2,
"why": "$16\\cdot\\frac12\\cdot\\frac12=4$ and $e^{-0.2}=0.82$, so $T\\approx3.3$. A probability above 1 shows the thick-barrier approximation is invalid for $\\kappa a\\lesssim1$.",
"zh": "厚势垒公式在 $\\kappa a\\lesssim1$ 失效，给出 $T>1$ 即是信号。"
},
{
"id": "L01-029",
"lec": "L01",
"type": "lab",
"level": 2,
"q": "Atoms (fixed velocity) cross a standing light wave of fixed $\\lambda_L$ and detuning. Doubling the laser power, the far-field pattern shows",
"choices": [
"peak angles $\\theta_n$ doubled, same populations",
"peaks shifted to odd multiples of $\\hbar k_L$",
"redistributed order populations $P_n$ (larger $\\beta_0$), same peak angles $\\theta_n$",
"order spacing halved, same populations"
],
"answer": 2,
"why": "Power sets $V_0\\propto I$, hence $\\beta_0$ and $P_n=J_n^2(\\beta_0)$. Angles $\\theta_n=2n\\lambda_{\\rm dB}/\\lambda_L$ depend only on $\\lambda_{\\rm dB}$ and $\\lambda_L$.",
"zh": "功率只改变 $\\beta_0$ 与各级布居；衍射角由 $\\lambda_{\\rm dB},\\lambda_L$ 决定。"
},
{
"id": "L01-030",
"lec": "L01",
"type": "lab",
"level": 2,
"q": "A velocity selector narrows $\\sigma_v$ of a thermal beam at fixed mean velocity before it hits a diffraction grating. Which is correct?",
"choices": [
"$\\ell_c$ grows, $\\lambda_{\\rm dB}$ unchanged: more orders visible, sharper peaks",
"$\\lambda_{\\rm dB}$ shrinks, so the angles $\\theta_n$ shrink",
"$\\ell_c$ unchanged; only the beam flux drops",
"$\\ell_c$ shrinks since fewer momenta are present"
],
"answer": 0,
"why": "$\\ell_c=h/m\\sigma_v$ grows as $\\sigma_v$ falls, while $\\lambda_{\\rm dB}=h/m\\bar v$ is set by the mean. More path-difference range gives sharper, more orders (C$_{60}$: $\\ell_c/\\lambda$ from 1.7 to 6).",
"zh": "选速器减小 $\\sigma_v$：$\\ell_c$ 增大、$\\lambda_{\\rm dB}$ 不变，条纹更多更锐。"
},
{
"id": "L01-031",
"lec": "L01",
"type": "lab",
"level": 3,
"q": "Diffraction of a Na beam by a standing wave shows weak signal also at odd multiples of $\\hbar k_L$. This indicates",
"choices": [
"a standing-wave period of $\\lambda_L$ instead of $\\lambda_L/2$",
"a longitudinal velocity spread of the beam",
"a thicker grating (larger $E_R\\tau/\\hbar$)",
"spontaneous emission after near-resonant excitation (random single-photon recoil)"
],
"answer": 3,
"why": "Stimulated absorption/emission pairs change momentum by $2\\hbar k_L$ only. Odd multiples need a single-photon recoil, e.g. spontaneous emission, from residual resonant excitation.",
"zh": "奇数倍 $\\hbar k_L$ 需要单光子反冲：近共振激发后的自发辐射。"
},
{
"id": "L01-032",
"lec": "L01",
"type": "lab",
"level": 3,
"q": "Which single change doubles the phase amplitude $\\beta_0=V_0\\tau/2\\hbar$ of an atom-diffraction experiment while leaving the angles $\\theta_n$ unchanged?",
"choices": [
"halve the atomic beam velocity",
"double the laser intensity at fixed detuning",
"double the detuning $\\lvert\\Delta\\rvert$",
"double the laser wavelength $\\lambda_L$"
],
"answer": 1,
"why": "$V_0\\propto I$ at fixed $\\Delta$. Halving $v$ doubles $\\tau$ but also doubles $\\lambda_{\\rm dB}$ and $\\theta_n$; doubling $\\lvert\\Delta\\rvert$ halves $V_0$; changing $\\lambda_L$ changes $\\theta_n$.",
"zh": "改光强只调 $V_0$；改速度或 $\\lambda_L$ 会同时改衍射角。"
},
{
"id": "L01-033",
"lec": "L01",
"type": "lab",
"level": 3,
"q": "In an STM the tip–sample distance $a$ is set directly and the tunnelling current $I\\propto T$ is read out. With barrier height $4\\ \\mathrm{eV}$ (electron), retracting the tip by $0.1\\ \\mathrm{nm}$ changes $I$ by a factor of about",
"choices": [
"$1/2$",
"$1/8$",
"$1/50$",
"$1/1000$"
],
"answer": 1,
"why": "$\\kappa=\\sqrt{2m_eV_0}/\\hbar\\approx10\\ \\mathrm{nm^{-1}}$, so $I\\propto e^{-2\\kappa\\Delta a}=e^{-2}\\approx1/8$: sub-ångström sensitivity.",
"zh": "STM：$\\kappa\\approx10\\ \\mathrm{nm^{-1}}$，退 $0.1\\ \\mathrm{nm}$ 电流约降为 $1/8$。"
},
{
"id": "L01-034",
"lec": "L01",
"type": "unit",
"level": 1,
"q": "The de Broglie wavelength of a $100\\ \\mathrm{eV}$ electron is closest to",
"choices": [
"$0.012\\ \\mathrm{nm}$",
"$1.2\\ \\mathrm{nm}$",
"$12\\ \\mathrm{nm}$",
"$0.12\\ \\mathrm{nm}$"
],
"answer": 3,
"why": "$\\lambda=h/\\sqrt{2m_eE}=1.23\\ \\text{\\AA}\\cdot\\sqrt{100\\ \\mathrm{eV}/E}$, comparable to crystal lattice spacing (Davisson–Germer).",
"zh": "$100\\ \\mathrm{eV}$ 电子 $\\lambda\\approx0.12\\ \\mathrm{nm}$。"
},
{
"id": "L01-035",
"lec": "L01",
"type": "unit",
"level": 2,
"q": "The thermal de Broglie wavelength $\\Lambda_T=h/\\sqrt{2\\pi mk_BT}$ of $^{87}$Rb at $T=1\\ \\mu\\mathrm{K}$ is closest to",
"choices": [
"$0.19\\ \\mu\\mathrm{m}$",
"$19\\ \\mathrm{nm}$",
"$1.9\\ \\mu\\mathrm{m}$",
"$19\\ \\mu\\mathrm{m}$"
],
"answer": 0,
"why": "$m=1.44\\times10^{-25}$ kg gives $\\Lambda_T=1.9\\times10^{-7}$ m. It scales as $T^{-1/2}$, so at 100 nK it is about 0.6 µm.",
"zh": "$1\\ \\mu\\mathrm{K}$ 的 $^{87}$Rb：$\\Lambda_T\\approx0.19\\ \\mu\\mathrm{m}$。"
},
{
"id": "L01-036",
"lec": "L01",
"type": "unit",
"level": 2,
"q": "A lattice depth $V_0=k_B\\times100\\ \\mu\\mathrm{K}$ corresponds to $V_0/h$ of about",
"choices": [
"$0.2\\ \\mathrm{MHz}$",
"$20\\ \\mathrm{MHz}$",
"$2\\ \\mathrm{MHz}$",
"$200\\ \\mathrm{MHz}$"
],
"answer": 2,
"why": "$k_B/h=20.8\\ \\mathrm{GHz/K}$, so $100\\ \\mu\\mathrm{K}\\to2.08$ MHz. The factor 10 errors come from mixing $\\mu$K and mK.",
"zh": "$k_B/h=20.8\\ \\mathrm{GHz/K}$：$100\\ \\mu\\mathrm{K}\\to2\\ \\mathrm{MHz}$。"
},
{
"id": "L02-001",
"lec": "L02",
"type": "term",
"level": 1,
"q": "Which wave packets saturate the Heisenberg relation, $\\Delta x\\,\\Delta p=\\hbar/2$?",
"choices": [
"every harmonic-oscillator eigenstate $\\lvert n\\rangle$",
"every normalised packet, since $\\hbar/2$ is a lower bound",
"Gaussians, e.g. the oscillator ground state and coherent states",
"the ground state of any infinite square well"
],
"answer": 2,
"why": "Equality holds only for Gaussians (flat phase, quadratic exponent). Excited $\\lvert n\\rangle$ have $\\Delta x\\Delta p=\\hbar(n+\\tfrac12)$, and the well ground state is not Gaussian.",
"zh": "只有高斯波包取等号 $\\Delta x\\Delta p=\\hbar/2$（最小不确定态）。"
},
{
"id": "L02-002",
"lec": "L02",
"type": "term",
"level": 1,
"q": "Which expression is the oscillator length of $H=p^2/2m+\\frac12m\\omega^2x^2$?",
"choices": [
"$\\ell_0=\\sqrt{\\hbar\\omega/m}$",
"$\\ell_0=\\sqrt{m\\omega/\\hbar}$",
"$\\ell_0=\\sqrt{\\hbar/(m\\omega)}$",
"$\\ell_0=\\sqrt{\\hbar/(2m\\omega)}$"
],
"answer": 2,
"why": "$\\ell_0=\\sqrt{\\hbar/m\\omega}$ sets $\\tilde x=x/\\ell_0$. The ground-state rms width is $\\ell_0/\\sqrt2=\\sqrt{\\hbar/2m\\omega}$, not $\\ell_0$ itself.",
"zh": "谐振子长度 $\\ell_0=\\sqrt{\\hbar/m\\omega}$；基态宽度是 $\\ell_0/\\sqrt2$。"
},
{
"id": "L02-003",
"lec": "L02",
"type": "term",
"level": 2,
"q": "A coherent (Glauber) state $\\lvert\\alpha\\rangle$ of the oscillator is defined as an eigenstate of",
"choices": [
"the lowering operator, $a\\lvert\\alpha\\rangle=\\alpha\\lvert\\alpha\\rangle$",
"the raising operator, $a^\\dagger\\lvert\\alpha\\rangle=\\alpha\\lvert\\alpha\\rangle$",
"the number operator, $a^\\dagger a\\lvert\\alpha\\rangle=\\alpha\\lvert\\alpha\\rangle$",
"the Hamiltonian, $H\\lvert\\alpha\\rangle=\\hbar\\omega\\alpha\\lvert\\alpha\\rangle$"
],
"answer": 0,
"why": "$a\\lvert\\alpha\\rangle=\\alpha\\lvert\\alpha\\rangle$ with complex $\\alpha$ gives a Poisson superposition of $\\lvert n\\rangle$. $a^\\dagger$ has no normalisable eigenstate; eigenstates of $N$ or $H$ are the stationary $\\lvert n\\rangle$.",
"zh": "相干态是湮灭（降）算符的本征态 $a\\lvert\\alpha\\rangle=\\alpha\\lvert\\alpha\\rangle$。"
},
{
"id": "L02-004",
"lec": "L02",
"type": "term",
"level": 2,
"q": "Which statement is the general virial theorem for a 1D stationary state in $V(x)$?",
"choices": [
"$\\langle T\\rangle=\\langle V\\rangle$ for every potential",
"$\\langle T\\rangle=2\\langle V\\rangle$ for every potential",
"$\\langle T\\rangle=\\langle x\\,V'(x)\\rangle$",
"$2\\langle T\\rangle=\\langle x\\,V'(x)\\rangle$"
],
"answer": 3,
"why": "For $V\\propto x^s$ it gives $2\\langle T\\rangle=s\\langle V\\rangle$; $s=2$ yields $\\langle T\\rangle=\\langle V\\rangle=E_n/2$, a special case for the oscillator only.",
"zh": "位力定理 $2\\langle T\\rangle=\\langle xV'\\rangle$（普遍成立）。"
},
{
"id": "L02-005",
"lec": "L02",
"type": "term",
"level": 1,
"q": "The node theorem for bound states of a smooth 1D potential, ordered by energy $n=0,1,2,\\dots$, states that $\\psi_n$ has",
"choices": [
"exactly $n+1$ nodes",
"exactly $n$ nodes",
"exactly $n-1$ nodes",
"exactly $2n$ nodes"
],
"answer": 1,
"why": "The ground state has no node, the first excited one node, and so on. (For the infinite well labelled from $n=1$, nodes $=n-1$.)",
"zh": "节点定理：按能量排序，第 $n$ 个态恰有 $n$ 个节点（基态 0 个）。"
},
{
"id": "L02-006",
"lec": "L02",
"type": "term",
"level": 1,
"q": "The lowering operator $a$ of the harmonic oscillator acts on a number state as",
"choices": [
"$a\\lvert n\\rangle=\\sqrt{n+1}\\,\\lvert n-1\\rangle$",
"$a\\lvert n\\rangle=\\sqrt{n}\\,\\lvert n-1\\rangle$",
"$a\\lvert n\\rangle=n\\,\\lvert n-1\\rangle$",
"$a\\lvert n\\rangle=\\sqrt{n}\\,\\lvert n+1\\rangle$"
],
"answer": 1,
"why": "Positivity $\\lVert a\\lvert n\\rangle\\rVert^2=n$ fixes the coefficient $\\sqrt n$, and it kills $\\lvert0\\rangle$. The $\\sqrt{n+1}$ belongs to $a^\\dagger$.",
"zh": "降算符 $a\\lvert n\\rangle=\\sqrt n\\lvert n-1\\rangle$，升算符系数 $\\sqrt{n+1}$。"
},
{
"id": "L02-007",
"lec": "L02",
"type": "term",
"level": 1,
"q": "A trap is switched off much faster than $1/\\omega$, so the wavefunction has no time to change. This is called the",
"choices": [
"adiabatic approximation",
"rotating-wave approximation",
"Born–Oppenheimer approximation",
"sudden approximation"
],
"answer": 3,
"why": "If $H$ changes faster than the internal time scale, the state is unchanged and is re-expanded in the eigenstates of the new $H$. Adiabatic is the opposite, slow limit.",
"zh": "哈密顿量变化远快于 $1/\\omega$：突然（sudden）近似；绝热为反极限。"
},
{
"id": "L02-008",
"lec": "L02",
"type": "calc",
"level": 2,
"q": "A free Gaussian packet has $\\sigma_x(t)=\\sigma_0\\sqrt{1+(t/\\tau)^2}$. At $t=\\sqrt3\\,\\tau$ the width is",
"choices": [
"$2\\sigma_0$",
"$\\sqrt3\\,\\sigma_0$",
"$3\\sigma_0$",
"$4\\sigma_0$"
],
"answer": 0,
"why": "$\\sqrt{1+3}=2$. $\\sqrt3\\sigma_0$ drops the 1; $4\\sigma_0$ forgets the square root.",
"zh": "$\\sigma_x(t)=\\sigma_0\\sqrt{1+(t/\\tau)^2}$，$t=\\sqrt3\\tau$ 时为 $2\\sigma_0$。"
},
{
"id": "L02-009",
"lec": "L02",
"type": "calc",
"level": 1,
"q": "The spreading time of a free Gaussian is $\\tau=2m\\sigma_0^2/\\hbar$. If the initial width $\\sigma_0$ is halved, $\\tau$ becomes",
"choices": [
"$\\tau/2$",
"$2\\tau$",
"$\\tau/4$",
"$4\\tau$"
],
"answer": 2,
"why": "$\\tau\\propto\\sigma_0^2$: tighter localisation means faster spreading, and the factor is quadratic.",
"zh": "$\\tau\\propto\\sigma_0^2$：宽度减半，扩散时间变为 $\\tau/4$。"
},
{
"id": "L02-010",
"lec": "L02",
"type": "calc",
"level": 1,
"q": "An infinite square well of width $L$ has ground-state energy $E_1=\\hbar^2\\pi^2/2mL^2$. For width $L/2$ the ground-state energy is",
"choices": [
"$2E_1$",
"$E_1/2$",
"$4E_1$",
"$E_1/4$"
],
"answer": 2,
"why": "$E_n\\propto n^2/L^2$: halving $L$ quadruples every level. Confinement raises the energy, as the uncertainty relation requires.",
"zh": "$E_n\\propto n^2/L^2$：宽度减半，能量变为 $4E_1$。"
},
{
"id": "L02-011",
"lec": "L02",
"type": "calc",
"level": 2,
"q": "For the oscillator, $\\langle n\\rvert x^2\\lvert n\\rangle$ for $n=2$ equals ($\\ell_0=\\sqrt{\\hbar/m\\omega}$)",
"choices": [
"$\\tfrac52\\,\\ell_0^2$",
"$2\\,\\ell_0^2$",
"$3\\,\\ell_0^2$",
"$5\\,\\ell_0^2$"
],
"answer": 0,
"why": "$\\langle x^2\\rangle_n=\\ell_0^2(n+\\tfrac12)$ from $x=\\frac{\\ell_0}{\\sqrt2}(a+a^\\dagger)$: $\\langle aa^\\dagger+a^\\dagger a\\rangle=2n+1$, and the prefactor is $\\ell_0^2/2$.",
"zh": "$\\langle x^2\\rangle_n=\\ell_0^2(n+\\frac12)$，$n=2$ 得 $\\frac52\\ell_0^2$。"
},
{
"id": "L02-012",
"lec": "L02",
"type": "calc",
"level": 1,
"q": "The raising operator acts on $\\lvert3\\rangle$ as $a^\\dagger\\lvert3\\rangle=$",
"choices": [
"$\\sqrt3\\,\\lvert4\\rangle$",
"$\\sqrt3\\,\\lvert2\\rangle$",
"$4\\,\\lvert4\\rangle$",
"$2\\,\\lvert4\\rangle$"
],
"answer": 3,
"why": "$a^\\dagger\\lvert n\\rangle=\\sqrt{n+1}\\lvert n+1\\rangle$ with $n=3$ gives $\\sqrt4=2$. The coefficient uses the larger of the two indices.",
"zh": "$a^\\dagger\\lvert n\\rangle=\\sqrt{n+1}\\lvert n+1\\rangle$，$n=3$ 得系数 2。"
},
{
"id": "L02-013",
"lec": "L02",
"type": "calc",
"level": 2,
"q": "A coherent state has $\\lvert\\alpha\\rvert^2=2$. The probability to find $n=0$ quanta is",
"choices": [
"$e^{-1}\\approx0.37$",
"$e^{-2}\\approx0.14$",
"$e^{-4}\\approx0.02$",
"$e^{-2}/2\\approx0.07$"
],
"answer": 1,
"why": "$P(n)=e^{-\\bar n}\\bar n^n/n!$ with $\\bar n=\\lvert\\alpha\\rvert^2=2$, so $P(0)=e^{-2}$. Confusing $\\bar n$ with $\\lvert\\alpha\\rvert$ or $\\lvert\\alpha\\rvert^4$ gives the other values.",
"zh": "泊松分布 $P(0)=e^{-\\bar n}$，$\\bar n=\\lvert\\alpha\\rvert^2=2$。"
},
{
"id": "L02-014",
"lec": "L02",
"type": "calc",
"level": 3,
"q": "An atom with $\\lvert g_F\\rvert=\\tfrac32$, $m_F=\\pm\\tfrac12$, energy $E=g_Fm_F\\mu_BB$, sits in $B=B'x$ for time $t_1$. The magnitude of the momentum kick is",
"choices": [
"$\\tfrac32\\,\\mu_BB't_1$",
"$\\tfrac34\\,\\mu_BB't_1$",
"$\\tfrac34\\,\\mu_BB't_1^2$",
"$\\tfrac34\\,\\mu_BB'/t_1$"
],
"answer": 1,
"why": "$F=-\\partial_xE=-g_Fm_F\\mu_BB'$ is constant, so $\\Delta p=Ft_1$ with $\\lvert g_Fm_F\\rvert=3/4$. Forgetting $m_F=\\frac12$ gives $3/2$.",
"zh": "力 $F=-g_Fm_F\\mu_BB'$ 恒定，冲量 $\\Delta p=\\frac34\\mu_BB't_1$。"
},
{
"id": "L02-015",
"lec": "L02",
"type": "calc",
"level": 3,
"q": "For the ground state of $H=p^2/2m+\\frac12m\\omega^2x^2$ the virial theorem gives $\\langle p^2\\rangle=$",
"choices": [
"$m\\hbar\\omega$",
"$m\\hbar\\omega/4$",
"$\\hbar\\omega/2$",
"$m\\hbar\\omega/2$"
],
"answer": 3,
"why": "$\\langle T\\rangle=E_0/2=\\hbar\\omega/4$, so $\\langle p^2\\rangle=2m\\cdot\\hbar\\omega/4=m\\hbar\\omega/2$ (also $\\sigma_x\\sigma_p=\\hbar/2$). $\\hbar\\omega/2$ is an energy, not $p^2$.",
"zh": "$\\langle T\\rangle=\\hbar\\omega/4$ ⟹ $\\langle p^2\\rangle=m\\hbar\\omega/2$。"
},
{
"id": "L02-016",
"lec": "L02",
"type": "pic",
"level": 1,
"q": "A free Gaussian wave packet spreads. Its peak height of $\\lvert\\psi\\rvert^2$ and the total area under it behave as",
"choices": [
"peak falls $\\propto1/\\sigma_x(t)$, area stays 1",
"peak stays fixed, area grows $\\propto\\sigma_x(t)$",
"peak rises as the packet is compressed",
"peak falls and the area falls too (probability leaks away)"
],
"answer": 0,
"why": "Probability is conserved, so a broader curve must be lower: height $\\propto1/\\sigma_x(t)$ at fixed area.",
"zh": "概率守恒：变宽则峰高 $\\propto1/\\sigma_x(t)$，面积不变。"
},
{
"id": "L02-017",
"lec": "L02",
"type": "pic",
"level": 1,
"q": "Which harmonic-oscillator eigenfunctions $\\psi_n(x)$ are nonzero at the origin?",
"choices": [
"the odd ones, $n=1,3,5,\\dots$",
"all of them",
"the even ones, $n=0,2,4,\\dots$",
"only the ground state"
],
"answer": 2,
"why": "Parity is $(-1)^n$. Odd functions vanish at $x=0$, while even ones are generally nonzero there (e.g. $H_2(0)=-2$).",
"zh": "宇称 $(-1)^n$：只有偶 $n$ 的 $\\psi_n(0)\\neq0$。"
},
{
"id": "L02-018",
"lec": "L02",
"type": "pic",
"level": 2,
"q": "In the $(x,p)$ phase plane (scaled units) a coherent state with $\\alpha\\neq0$ is drawn as",
"choices": [
"a disc that grows steadily as time passes",
"an ellipse that squeezes and rotates about its centre",
"a disc of constant size moving on a circle around the origin",
"a fixed point at the origin"
],
"answer": 2,
"why": "$\\alpha(t)=\\alpha e^{-i\\omega t}$ moves around a circle, while the shape (ground-state Gaussian, $\\sigma_x=\\sqrt{\\hbar/2m\\omega}$) stays rigid: no spreading.",
"zh": "相干态：相空间中大小不变的圆盘沿圆周运动，宽度不变。"
},
{
"id": "L02-019",
"lec": "L02",
"type": "pic",
"level": 1,
"q": "Beyond the classical turning points of an oscillator eigenstate $\\psi_n$, the probability density",
"choices": [
"is nonzero but decays rapidly (evanescent tail)",
"is exactly zero",
"keeps oscillating with the same amplitude",
"grows exponentially"
],
"answer": 0,
"why": "Where $V>E$ the solution is $\\sim e^{-\\kappa x}$-like: classically forbidden, yet nonzero. (The figure shows leakage beyond the parabola.)",
"zh": "转折点外 $V>E$：概率非零但迅速衰减（量子穿透禁区）。"
},
{
"id": "L02-020",
"lec": "L02",
"type": "pic",
"level": 2,
"q": "Compared with an infinite square well of the same width, the ground-state energy of a finite well is",
"choices": [
"higher, since the particle can escape",
"equal, since the nodes lie at the same place",
"lower only for an asymmetric well",
"lower, since the tails make the well effectively wider"
],
"answer": 3,
"why": "The wavefunction leaks into the walls, i.e. is less confined: smaller curvature and $E<E_1^{\\infty}=\\hbar^2\\pi^2/2mL^2$. Also only finitely many bound states exist.",
"zh": "有限深阱：波函数泄漏，等效更宽，能量低于无限深阱。"
},
{
"id": "L02-021",
"lec": "L02",
"type": "pic",
"level": 2,
"q": "A cloud released from a trap is imaged after a long time of flight $t\\gg\\tau$. The measured density profile is a (scaled) image of the initial",
"choices": [
"position distribution",
"momentum distribution",
"energy-level populations only",
"phase distribution of $\\psi$"
],
"answer": 1,
"why": "For $t\\gg\\tau$, $x\\approx pt/m$: each atom moves ballistically with its own momentum, so $\\sigma_x(t)\\simeq\\sigma_pt/m$ maps $\\lvert\\varphi(p)\\rvert^2$.",
"zh": "飞行时间长：$x\\approx pt/m$，位置分布映射初始动量分布。"
},
{
"id": "L02-022",
"lec": "L02",
"type": "pic",
"level": 3,
"q": "In an asymmetric smooth 1D potential well, a bound state has exactly three nodes. It is",
"choices": [
"the third-lowest state, as for symmetric wells",
"the fourth-lowest state; the node count does not depend on the shape of $V$",
"not possible: nodes can only be counted for symmetric $V$",
"the fourth state only if $V$ is close to harmonic"
],
"answer": 1,
"why": "The node theorem holds for any smooth 1D $V$: $n$ nodes mean level $n$ (counting from 0), here the fourth. Only the node positions and energies depend on $V$.",
"zh": "节点定理对任意光滑一维势成立：3 个节点=第四能级（Q10）。"
},
{
"id": "L02-023",
"lec": "L02",
"type": "approx",
"level": 3,
"q": "Replacing a potential by its parabola $\\frac12V''(x_0)(x-x_0)^2$ around the minimum is legitimate when",
"choices": [
"the energy is far above the minimum, $E\\gg V(x_0)$",
"the linear term $V'(x_0)(x-x_0)$ is large",
"$V''(x_0)<0$ at the stationary point",
"$\\lvert V'''\\rvert\\,\\delta x\\ll V''$ over the width $\\delta x$ of the state"
],
"answer": 3,
"why": "The cubic term must be small compared with the quadratic one over the region the state occupies (a low-lying state). $V'(x_0)=0$ at a minimum and $V''>0$ gives $m\\omega^2=V''$.",
"zh": "谐振近似需：状态所占范围内三次项 $\\ll$ 二次项，且 $V''>0$。"
},
{
"id": "L02-024",
"lec": "L02",
"type": "approx",
"level": 2,
"q": "A pendulum-like potential $V=V_0[1-\\cos(x/a)]$ has small oscillations with $\\omega=$",
"choices": [
"$\\sqrt{V_0/(ma^2)}$",
"$\\sqrt{2V_0/(ma^2)}$",
"$\\sqrt{V_0/(ma)}$",
"$\\sqrt{V_0/(2ma^2)}$"
],
"answer": 0,
"why": "$1-\\cos u\\approx u^2/2$ gives $V\\approx V_0x^2/2a^2$, so $m\\omega^2=V''(0)=V_0/a^2$.",
"zh": "$1-\\cos u\\approx u^2/2$，故 $m\\omega^2=V_0/a^2$。"
},
{
"id": "L02-025",
"lec": "L02",
"type": "approx",
"level": 3,
"q": "Atoms in a light grating $V_0\\cos^2(k_Lx)$ near an intensity minimum ($V_0>0$) oscillate with small-amplitude frequency $\\omega=$",
"choices": [
"$k_L\\sqrt{V_0/m}$",
"$2k_L\\sqrt{V_0/m}$",
"$k_L\\sqrt{2V_0/m}$",
"$k_L\\sqrt{V_0/2m}$"
],
"answer": 2,
"why": "Near a minimum $\\cos^2(k_Lx)\\approx(k_L\\delta)^2$, so $V\\approx V_0k_L^2\\delta^2=\\frac12m\\omega^2\\delta^2$ gives $\\omega=k_L\\sqrt{2V_0/m}$.",
"zh": "光栅极小附近 $V\\approx V_0k_L^2\\delta^2$，$\\omega=k_L\\sqrt{2V_0/m}$。"
},
{
"id": "L02-026",
"lec": "L02",
"type": "approx",
"level": 2,
"q": "Switching off a trap (frequency $\\omega$) may be treated as a sudden approximation if the switch-off time is",
"choices": [
"much longer than $1/\\omega$",
"much shorter than $\\hbar/k_BT$ only",
"much shorter than $1/\\omega$",
"comparable to the time of flight $t$"
],
"answer": 2,
"why": "The state is frozen only if $H$ changes faster than the oscillator period. A slow switch-off is adiabatic: the cloud follows the widening trap and its final momentum spread changes.",
"zh": "突然近似要求关断时间 $\\ll1/\\omega$（振子周期）。"
},
{
"id": "L02-027",
"lec": "L02",
"type": "approx",
"level": 2,
"q": "For a free Gaussian and $t\\ll\\tau$, the width is approximately",
"choices": [
"$\\sigma_0\\left(1+\\frac{t^2}{2\\tau^2}\\right)$",
"$\\sigma_0\\left(1+\\frac{t}{\\tau}\\right)$",
"$\\sigma_0\\left(1+\\frac{t^2}{\\tau^2}\\right)$",
"$\\sigma_0\\left(1+\\frac{t^2}{4\\tau^2}\\right)$"
],
"answer": 0,
"why": "$\\sqrt{1+x}\\approx1+x/2$ with $x=t^2/\\tau^2$: the first correction is quadratic, with the factor $1/2$ from the square root.",
"zh": "$\\sqrt{1+x}\\approx1+\\frac x2$，短时展宽 $\\propto t^2$。"
},
{
"id": "L02-028",
"lec": "L02",
"type": "approx",
"level": 3,
"q": "Time-of-flight imaging uses $\\sigma_x(t)\\approx\\sigma_pt/m$, neglecting $\\sigma_0$. For a trap-released ground state at $t=\\tau=1/\\omega$ this approximation is",
"choices": [
"41% too large",
"50% too small",
"within 5%",
"29% too small"
],
"answer": 3,
"why": "Exact: $\\sigma_x(\\tau)=\\sqrt2\\sigma_0$; approximate: $\\sigma_p\\tau/m=\\sigma_0$ (since $\\tau=m\\sigma_0/\\sigma_p$). Ratio $1/\\sqrt2=0.71$: 29% too small. It needs $t\\gg\\tau$.",
"zh": "$t=\\tau$ 时精确 $\\sqrt2\\sigma_0$，近似 $\\sigma_0$：偏小 29%，需 $t\\gg\\tau$。"
},
{
"id": "L02-029",
"lec": "L02",
"type": "lab",
"level": 2,
"q": "A released cloud is imaged after several times of flight $t\\gg1/\\omega$ (set directly). The slope of $\\sigma_x$ versus $t$ gives",
"choices": [
"the initial cloud size $\\sigma_0$ directly",
"the momentum (velocity) spread $\\sigma_p/m$ of the trapped state",
"the trap frequency $\\omega$ directly",
"the atom number"
],
"answer": 1,
"why": "$\\sigma_x^2=\\sigma_0^2+\\sigma_v^2t^2$: the large-$t$ slope is $\\sigma_v=\\sigma_p/m$. $\\sigma_0$ appears only as a small offset.",
"zh": "$\\sigma_x^2=\\sigma_0^2+\\sigma_v^2t^2$：斜率给出速度（动量）宽度。"
},
{
"id": "L02-030",
"lec": "L02",
"type": "lab",
"level": 2,
"q": "In the Stern–Gerlach-type release experiment, the gradient $B'$ is doubled at fixed pulse length $t_1$ and fixed time of flight. The separation of the two $m_F$ clouds and their widths change as",
"choices": [
"separation unchanged, each width doubles",
"separation doubles, each width unchanged",
"separation quadruples, each width doubles",
"separation doubles, each width halves"
],
"answer": 1,
"why": "$\\Delta p\\propto B't_1$ doubles, so the cloud centres move apart twice as fast; the width $\\sigma_pt/m$ is set by the trap ground state and is independent of $B'$.",
"zh": "$B'$ 加倍：动量踢加倍、间距加倍；云宽由阱基态决定，不变。"
},
{
"id": "L02-031",
"lec": "L02",
"type": "lab",
"level": 3,
"q": "Before a sudden release, the trap frequency is doubled by raising the laser power. After the same time of flight $t\\gg1/\\omega$ the cloud width of the ground state has changed by a factor",
"choices": [
"$2$ larger",
"$1/\\sqrt2$",
"unchanged, since the temperature is zero",
"$\\sqrt2$ larger"
],
"answer": 3,
"why": "$\\sigma_p=\\sqrt{m\\hbar\\omega/2}\\propto\\sqrt\\omega$, so the width $\\sigma_pt/m$ grows by $\\sqrt2$: a tighter trap gives a broader momentum distribution even at $T=0$ (zero-point motion).",
"zh": "$\\sigma_p\\propto\\sqrt\\omega$：阱更紧，零点动量更宽，云宽增大 $\\sqrt2$。"
},
{
"id": "L02-032",
"lec": "L02",
"type": "lab",
"level": 3,
"q": "A ground-state atom sits in a trap whose centre is suddenly shifted by $d$. Releasing the atom after a variable hold time and imaging it, one sees",
"choices": [
"$\\langle x\\rangle$ oscillating at $\\omega$, amplitude $d$, width unchanged",
"$\\langle x\\rangle$ fixed, width oscillating at $2\\omega$ (breathing)",
"$\\langle x\\rangle$ oscillating, width growing steadily",
"no signal, since the ground state is stationary"
],
"answer": 0,
"why": "The old ground state is a displaced Gaussian of the new trap, i.e. a coherent state with $\\alpha=d/\\sqrt2\\ell_0$: it oscillates classically and keeps $\\sigma_x=\\sqrt{\\hbar/2m\\omega}$. A width mismatch would give breathing instead.",
"zh": "阱中心突移：基态变为相干态，$\\langle x\\rangle$ 以 $\\omega$ 振荡、宽度不变。"
},
{
"id": "L02-033",
"lec": "L02",
"type": "lab",
"level": 3,
"q": "Sheet 2 quotes $g_F=-3/2$ for ${}^6$Li while the Landé formula gives $-2/3$. In the Stern–Gerlach separation of the $m_F=\\pm\\frac12$ clouds, the prediction depends on",
"choices": [
"$g_F^2$, so both values give the same separation",
"the ratio $g_F/m_F$",
"only $\\lvert g_Fm_F\\rvert$; the sign merely decides which cloud moves which way",
"the sign of $g_F$, which fixes the size of the separation"
],
"answer": 2,
"why": "The kick is $\\lvert g_Fm_F\\rvert\\mu_BB't_1$: $3/4$ with the sheet value versus $1/3$ with the Landé value, so the two values give different separations. Only the sign is irrelevant for the size.",
"zh": "分离只依赖 $\\lvert g_Fm_F\\rvert$；符号只决定方向（但 $3/2$ 与 $2/3$ 数值不同）。"
},
{
"id": "L02-034",
"lec": "L02",
"type": "unit",
"level": 1,
"q": "The ground-state width $\\sigma_x=\\sqrt{\\hbar/2m\\omega}$ of a $^6$Li atom ($m\\approx1.0\\times10^{-26}$ kg) in a trap with $\\omega/2\\pi=1\\ \\mathrm{kHz}$ is closest to",
"choices": [
"$0.09\\ \\mu\\mathrm{m}$",
"$9\\ \\mu\\mathrm{m}$",
"$0.9\\ \\mu\\mathrm{m}$",
"$90\\ \\mu\\mathrm{m}$"
],
"answer": 2,
"why": "With $\\omega=2\\pi\\times10^3\\ \\mathrm{s^{-1}}$: $\\hbar/(2m\\omega)=8.4\\times10^{-13}\\ \\mathrm{m^2}$, so $\\sigma_x\\approx0.9\\ \\mu$m, resolvable optically.",
"zh": "$^6$Li，$\\omega/2\\pi=1\\ \\mathrm{kHz}$：$\\sigma_x\\approx0.9\\ \\mu\\mathrm{m}$。"
},
{
"id": "L02-035",
"lec": "L02",
"type": "unit",
"level": 2,
"q": "The oscillator quantum $\\hbar\\omega$ for $\\omega/2\\pi=1\\ \\mathrm{kHz}$, expressed as a temperature $\\hbar\\omega/k_B$, is closest to",
"choices": [
"$48\\ \\mathrm{nK}$",
"$7.6\\ \\mathrm{nK}$",
"$0.30\\ \\mu\\mathrm{K}$",
"$4.8\\ \\mu\\mathrm{K}$"
],
"answer": 0,
"why": "$\\hbar\\omega=h\\times1\\ \\mathrm{kHz}$ and $h\\nu/k_B=48\\ \\mathrm{nK}\\times(\\nu/\\mathrm{kHz})$. $7.6$ nK uses $\\hbar\\times1$ kHz; $0.30\\ \\mu$K is $h\\omega/k_B$ (an extra $2\\pi$).",
"zh": "$\\hbar\\omega/k_B=h\\nu/k_B$：$1\\ \\mathrm{kHz}\\to48\\ \\mathrm{nK}$。"
},
{
"id": "L02-036",
"lec": "L02",
"type": "unit",
"level": 2,
"q": "The rms position width of the ground-state wave packet of a child ($m=15$ kg) on a swing with $\\omega/2\\pi=0.4\\ \\mathrm{Hz}$ is closest to",
"choices": [
"$10^{-34}\\ \\mathrm{m}$",
"$10^{-12}\\ \\mathrm{m}$",
"$10^{-6}\\ \\mathrm{m}$",
"$10^{-18}\\ \\mathrm{m}$"
],
"answer": 3,
"why": "$\\sqrt{\\hbar/2m\\omega}=\\sqrt{1.05\\times10^{-34}/(2\\cdot15\\cdot2.5)}\\approx1.2\\times10^{-18}$ m, far below a proton: quantum spreading is irrelevant for macroscopic objects.",
"zh": "$m=15\\ \\mathrm{kg}$：$\\sigma_x\\approx10^{-18}\\ \\mathrm{m}$，宏观物体可忽略量子宽度。"
},
{
"id": "L03-001",
"lec": "L03",
"type": "term",
"level": 1,
"q": "Which condition defines an operator $A$ that represents an observable?",
"choices": [
"$A^\\dagger=A$ (Hermitian: real eigenvalues, orthogonal eigenvectors)",
"$A^\\dagger A=\\mathbb{1}$ (unitary)",
"$A^\\dagger=-A$ (anti-Hermitian)",
"$A^2=A$ (projector)"
],
"answer": 0,
"why": "Observables are Hermitian and so have real eigenvalues and a complete orthonormal eigenbasis (spectral theorem). $A^\\dagger A=1$ defines unitary operators such as $e^{-iHt/\\hbar}$.",
"zh": "可观测量对应厄米算符 $A^\\dagger=A$；$A^\\dagger A=1$ 是幺正。"
},
{
"id": "L03-002",
"lec": "L03",
"type": "term",
"level": 1,
"q": "An operator $U$ with $U^\\dagger U=\\mathbb{1}$, such as $e^{-iHt/\\hbar}$ or a rotation, is called",
"choices": [
"Hermitian",
"a projection operator",
"a ladder operator",
"unitary"
],
"answer": 3,
"why": "Unitary operators preserve scalar products, hence norms and probabilities. They are generally not Hermitian, so their eigenvalues are phases, not real numbers.",
"zh": "$U^\\dagger U=1$：幺正算符，保持内积（时间演化、转动）。"
},
{
"id": "L03-003",
"lec": "L03",
"type": "term",
"level": 2,
"q": "A complete set of commuting observables (CSCO) is",
"choices": [
"a set of operators that each commute with $H$ but not necessarily with each other",
"a set of mutually commuting observables whose joint eigenvalues label a basis uniquely",
"a set of observables with $[A,B]=i\\hbar$ for every pair",
"all observables that commute with the angular momentum $\\mathbf{L}^2$"
],
"answer": 1,
"why": "A CSCO (including $H$ when useful) has a common eigenbasis in which $H$ is block-diagonal; the labels are good quantum numbers. Operators that commute with $H$ but not each other (e.g. $L_x,L_y$) cannot be used simultaneously.",
"zh": "CSCO：相互对易、联合本征值唯一标记基矢的一组算符。"
},
{
"id": "L03-004",
"lec": "L03",
"type": "term",
"level": 2,
"q": "Ehrenfest's theorem for a time-independent observable $A$ reads",
"choices": [
"$\\frac{\\mathrm{d}}{\\mathrm{d}t}\\langle A\\rangle=\\frac{i}{\\hbar}\\langle[A,H]\\rangle$",
"$\\frac{\\mathrm{d}}{\\mathrm{d}t}\\langle A\\rangle=\\frac{i}{\\hbar}\\langle[H,A]\\rangle$",
"$\\frac{\\mathrm{d}}{\\mathrm{d}t}\\langle A\\rangle=\\frac{1}{\\hbar}\\langle[H,A]\\rangle$",
"$\\frac{\\mathrm{d}}{\\mathrm{d}t}\\langle A\\rangle=i\\hbar\\langle[H,A]\\rangle$"
],
"answer": 1,
"why": "From $i\\hbar\\partial_t\\lvert\\psi\\rangle=H\\lvert\\psi\\rangle$: $\\frac{\\mathrm{d}}{\\mathrm{d}t}\\langle A\\rangle=\\frac{i}{\\hbar}\\langle[H,A]\\rangle$. The commutator order fixes the sign. If $[H,A]=0$, $A$ is conserved.",
"zh": "Ehrenfest：$\\frac{d}{dt}\\langle A\\rangle=\\frac{i}{\\hbar}\\langle[H,A]\\rangle$。"
},
{
"id": "L03-005",
"lec": "L03",
"type": "term",
"level": 1,
"q": "Which formula is the action of the raising operator on $\\lvert j,m\\rangle$?",
"choices": [
"$J_+\\lvert j,m\\rangle=\\hbar\\sqrt{j(j+1)-m(m-1)}\\,\\lvert j,m+1\\rangle$",
"$J_+\\lvert j,m\\rangle=\\hbar\\sqrt{j(j+1)+m(m+1)}\\,\\lvert j,m+1\\rangle$",
"$J_+\\lvert j,m\\rangle=\\hbar\\sqrt{j(j+1)-m^2}\\,\\lvert j,m+1\\rangle$",
"$J_+\\lvert j,m\\rangle=\\hbar\\sqrt{j(j+1)-m(m+1)}\\,\\lvert j,m+1\\rangle$"
],
"answer": 3,
"why": "The norm $\\hbar^2[j(j+1)-m(m+1)]$ vanishes at $m=j$, which stops the ladder at the top. The $m(m-1)$ version belongs to $J_-$.",
"zh": "$J_\\pm$ 系数 $\\hbar\\sqrt{j(j+1)-m(m\\pm1)}$，$m=j$ 时 $J_+$ 给零。"
},
{
"id": "L03-006",
"lec": "L03",
"type": "term",
"level": 2,
"q": "The general uncertainty relation for two observables $A,B$ in a state $\\lvert\\psi\\rangle$ is",
"choices": [
"$\\Delta A\\,\\Delta B\\ge\\frac12\\lvert\\langle[A,B]\\rangle\\rvert$",
"$\\Delta A\\,\\Delta B\\ge\\lvert\\langle[A,B]\\rangle\\rvert$",
"$\\Delta A\\,\\Delta B\\ge\\hbar/2$ for every pair",
"$\\Delta A\\,\\Delta B\\ge\\frac12\\langle AB+BA\\rangle$"
],
"answer": 0,
"why": "For $[x,p]=i\\hbar$ this is Heisenberg's $\\hbar/2$; for angular momentum the bound $\\frac\\hbar2\\lvert\\langle L_z\\rangle\\rvert$ depends on the state. The lower bound is state-dependent in general.",
"zh": "广义不确定关系 $\\Delta A\\Delta B\\ge\\frac12\\lvert\\langle[A,B]\\rangle\\rvert$。"
},
{
"id": "L03-007",
"lec": "L03",
"type": "term",
"level": 1,
"q": "Under inversion $\\mathbf{r}\\to-\\mathbf{r}$, the spherical harmonic $Y_{\\ell m}$ transforms with parity",
"choices": [
"$(-1)^m$",
"$(-1)^{\\ell+m}$",
"$(-1)^\\ell$",
"$+1$ for all $\\ell$"
],
"answer": 2,
"why": "$Y_{\\ell m}(-\\hat{\\mathbf r})=(-1)^\\ell Y_{\\ell m}(\\hat{\\mathbf r})$: only $\\ell$ matters, not $m$.",
"zh": "$Y_{\\ell m}$ 的宇称为 $(-1)^\\ell$，与 $m$ 无关。"
},
{
"id": "L03-008",
"lec": "L03",
"type": "calc",
"level": 2,
"q": "For the state $\\lvert1,1\\rangle$ of an $\\ell=1$ angular momentum, $\\langle L_x^2\\rangle$ equals",
"choices": [
"$\\hbar^2$",
"$\\hbar^2/4$",
"$\\hbar^2/2$",
"$0$"
],
"answer": 2,
"why": "$\\langle L_x^2\\rangle=\\frac{\\hbar^2}{2}[\\ell(\\ell+1)-m^2]=\\frac{\\hbar^2}{2}(2-1)$. Zero would confuse $\\langle L_x\\rangle=0$ with $\\langle L_x^2\\rangle$.",
"zh": "$\\langle L_x^2\\rangle=\\frac{\\hbar^2}{2}[\\ell(\\ell+1)-m^2]=\\frac{\\hbar^2}{2}$。"
},
{
"id": "L03-009",
"lec": "L03",
"type": "calc",
"level": 3,
"q": "A state is $\\Psi\\propto(x+z)\\,f(r)$. Using $x=r\\sqrt{2\\pi/3}\\,(Y_{1,-1}-Y_{1,1})$ and $z=r\\sqrt{4\\pi/3}\\,Y_{10}$, the probability of finding $L_z=0$ is",
"choices": [
"$1/2$",
"$1/3$",
"$1/4$",
"$1$"
],
"answer": 0,
"why": "Coefficients of $(Y_{1,-1},Y_{1,0},Y_{1,1})\\propto(1,\\sqrt2,-1)$ have squared moduli $1,2,1$: probabilities $\\frac14,\\frac12,\\frac14$. $1/3$ belongs to the symmetric $x+y+z$ case.",
"zh": "系数 $(1,\\sqrt2,-1)$，$L_z=0$ 概率 $=2/4=1/2$。"
},
{
"id": "L03-010",
"lec": "L03",
"type": "calc",
"level": 3,
"q": "Using $[A,BC]=[A,B]C+B[A,C]$, the commutator $[J_x,\\,J_yJ_z]$ equals",
"choices": [
"$i\\hbar\\,(J_y^2-J_z^2)$",
"$i\\hbar\\,J_x$",
"$0$",
"$i\\hbar\\,(J_z^2-J_y^2)$"
],
"answer": 3,
"why": "$[J_x,J_y]J_z+J_y[J_x,J_z]=i\\hbar J_z^2+J_y(-i\\hbar J_y)=i\\hbar(J_z^2-J_y^2)$. Note $[J_x,J_z]=-i\\hbar J_y$, the sign flip of the cyclic order.",
"zh": "$[J_x,J_yJ_z]=i\\hbar(J_z^2-J_y^2)$；注意 $[J_x,J_z]=-i\\hbar J_y$。"
},
{
"id": "L03-011",
"lec": "L03",
"type": "calc",
"level": 1,
"q": "For total angular momentum $j=\\tfrac52$, the eigenvalue of $\\mathbf{J}^2$ is",
"choices": [
"$\\frac{25}{4}\\hbar^2$",
"$\\frac{35}{4}\\hbar^2$",
"$\\frac{15}{4}\\hbar^2$",
"$\\frac{5}{2}\\hbar^2$"
],
"answer": 1,
"why": "$\\hbar^2j(j+1)=\\hbar^2\\cdot\\frac52\\cdot\\frac72=\\frac{35}{4}\\hbar^2$. $\\frac{25}{4}$ is $j^2$, which would mean the vector is fully aligned (never true).",
"zh": "$\\mathbf J^2=\\hbar^2j(j+1)$，$j=\\frac52$ 得 $\\frac{35}{4}\\hbar^2$。"
},
{
"id": "L03-012",
"lec": "L03",
"type": "calc",
"level": 2,
"q": "The lowering operator acts as $L_-\\lvert2,-1\\rangle=c\\,\\lvert2,-2\\rangle$. The coefficient $c$ is",
"choices": [
"$\\hbar\\sqrt6$",
"$2\\hbar$",
"$\\hbar\\sqrt8$",
"$\\hbar$"
],
"answer": 1,
"why": "$c=\\hbar\\sqrt{\\ell(\\ell+1)-m(m-1)}=\\hbar\\sqrt{6-(-1)(-2)}=\\hbar\\sqrt4$. $\\sqrt8$ comes from using $m(m+1)$ with the wrong sign.",
"zh": "$c=\\hbar\\sqrt{6-m(m-1)}$，$m=-1$ 得 $2\\hbar$。"
},
{
"id": "L03-013",
"lec": "L03",
"type": "calc",
"level": 2,
"q": "A state is $\\lvert\\psi\\rangle=\\frac12\\lvert a,1\\rangle+\\frac12\\lvert a,2\\rangle+\\frac1{\\sqrt2}\\lvert b\\rangle$, with $a$ a doubly degenerate eigenvalue (orthonormal states). The probability of measuring $a$ is",
"choices": [
"$1/4$",
"$1/\\sqrt2$",
"$1$",
"$1/2$"
],
"answer": 3,
"why": "Sum over the eigenspace: $\\frac14+\\frac14=\\frac12$. After the result the state is the normalised projection $(\\lvert a,1\\rangle+\\lvert a,2\\rangle)/\\sqrt2$.",
"zh": "简并本征值：对本征子空间求和 $\\frac14+\\frac14=\\frac12$。"
},
{
"id": "L03-014",
"lec": "L03",
"type": "calc",
"level": 3,
"q": "For the $j=1$ ladder, the matrix element $\\langle1,0\\rvert J_x\\lvert1,1\\rangle$ with $J_x=(J_++J_-)/2$ is",
"choices": [
"$\\hbar/\\sqrt2$",
"$\\hbar\\sqrt2$",
"$\\hbar/2$",
"$\\hbar$"
],
"answer": 0,
"why": "$J_+\\lvert1,1\\rangle=0$ and $J_-\\lvert1,1\\rangle=\\hbar\\sqrt2\\lvert1,0\\rangle$, so the element is $\\hbar\\sqrt2/2=\\hbar/\\sqrt2$. $\\hbar\\sqrt2$ forgets the $\\frac12$ in $J_x$.",
"zh": "$J_-\\lvert1,1\\rangle=\\sqrt2\\hbar\\lvert1,0\\rangle$，再乘 $\\frac12$ 得 $\\hbar/\\sqrt2$。"
},
{
"id": "L03-015",
"lec": "L03",
"type": "calc",
"level": 2,
"q": "Writing $z/r=c\\,Y_{10}(\\theta,\\varphi)$ with $Y_{10}=\\sqrt{3/4\\pi}\\cos\\theta$, the constant $c$ is",
"choices": [
"$\\sqrt{3/4\\pi}$",
"$\\sqrt{2\\pi/3}$",
"$\\sqrt{4\\pi/3}$",
"$4\\pi/3$"
],
"answer": 2,
"why": "$\\cos\\theta=Y_{10}/\\sqrt{3/4\\pi}=\\sqrt{4\\pi/3}\\,Y_{10}$: the inverse of the normalisation. $\\sqrt{2\\pi/3}$ is the factor for $x$ and $y$.",
"zh": "$\\cos\\theta=\\sqrt{4\\pi/3}\\,Y_{10}$，即归一化常数的倒数。"
},
{
"id": "L03-016",
"lec": "L03",
"type": "pic",
"level": 1,
"q": "The polar plot of $\\lvert Y_{10}\\rvert^2$ looks like",
"choices": [
"a sphere",
"a doughnut in the $x$–$y$ plane",
"two lobes along the $z$ axis (dumbbell)",
"four lobes in the $x$–$z$ plane"
],
"answer": 2,
"why": "$Y_{10}\\propto\\cos\\theta$ is largest at the poles and vanishes in the $x$–$y$ plane. The doughnut is $\\lvert Y_{1,\\pm1}\\rvert^2\\propto\\sin^2\\theta$.",
"zh": "$\\lvert Y_{10}\\rvert^2\\propto\\cos^2\\theta$：沿 $z$ 轴两瓣。"
},
{
"id": "L03-017",
"lec": "L03",
"type": "pic",
"level": 2,
"q": "A $\\lvert Y_{\\ell m}\\rvert$ surface is a doughnut about $z$ and the phase colour runs through the wheel twice per turn around $z$. Which $(\\ell,m)$?",
"choices": [
"$(2,\\pm2)$",
"$(1,\\pm1)$",
"$(2,0)$",
"$(2,\\pm1)$"
],
"answer": 0,
"why": "The phase $m\\varphi$ winds $\\lvert m\\rvert=2$ times, and $\\ell-\\lvert m\\rvert=0$ nodal cones leaves a single doughnut. $(1,\\pm1)$ winds once; $(2,\\pm1)$ has two rings.",
"zh": "相位绕 $z$ 转 $\\lvert m\\rvert=2$ 圈、无节点锥：$(2,\\pm2)$。"
},
{
"id": "L03-018",
"lec": "L03",
"type": "pic",
"level": 1,
"q": "How many nodal cones in $\\theta$ does $Y_{3,1}$ have?",
"choices": [
"3",
"1",
"4",
"2"
],
"answer": 3,
"why": "The number of nodal cones is $\\ell-\\lvert m\\rvert=3-1=2$ (the total number of angular nodes is $\\ell=3$, one of which is the $\\varphi$-node plane).",
"zh": "$\\theta$ 方向节点锥数 $=\\ell-\\lvert m\\rvert=2$。"
},
{
"id": "L03-019",
"lec": "L03",
"type": "pic",
"level": 3,
"q": "In the vector model of $\\lvert\\tfrac12,\\tfrac12\\rangle$, $\\mathbf{J}$ lies on a cone about $z$ with $\\cos\\theta=m/\\sqrt{j(j+1)}$. The cone half-angle is about",
"choices": [
"$0^\\circ$",
"$55^\\circ$",
"$35^\\circ$",
"$45^\\circ$"
],
"answer": 1,
"why": "$\\cos\\theta=\\frac{1/2}{\\sqrt3/2}=1/\\sqrt3$, so $\\theta=54.7^\\circ$. Even $m=j$ is never fully aligned because $j(j+1)>j^2$.",
"zh": "$\\cos\\theta=m/\\sqrt{j(j+1)}=1/\\sqrt3$，$\\theta\\approx55^\\circ$。"
},
{
"id": "L03-020",
"lec": "L03",
"type": "pic",
"level": 2,
"q": "Compare the two polar lobes of $Y_{\\ell0}$ on the $+z$ and $-z$ axes. They have",
"choices": [
"equal signs for $\\ell=1$, opposite signs for $\\ell=2$",
"opposite signs for $\\ell=1$, equal signs for $\\ell=2$",
"opposite signs for both",
"equal signs for both"
],
"answer": 1,
"why": "Parity $(-1)^\\ell$: $Y_{10}\\propto\\cos\\theta$ is odd; $Y_{20}\\propto3\\cos^2\\theta-1$ is even and positive at both poles (with a negative ring).",
"zh": "宇称 $(-1)^\\ell$：$\\ell=1$ 两瓣异号，$\\ell=2$ 两极同号。"
},
{
"id": "L03-021",
"lec": "L03",
"type": "pic",
"level": 3,
"q": "A real function with two lobes of opposite sign along the $x$ axis ($\\propto x/r$, no phase winding) is, in terms of $L_z$,",
"choices": [
"a pure $m=0$ state with $\\ell=1$",
"a pure $m=+1$ state with $\\ell=1$",
"an $\\ell=0$ state",
"an equal superposition of $m=+1$ and $m=-1$ with $\\ell=1$"
],
"answer": 3,
"why": "$x\\propto Y_{1,-1}-Y_{1,1}$: equal weights for $m=\\pm1$, so the $L_z$ outcomes $\\pm\\hbar$ are 50/50 and $\\ell=1$ is certain. $m=0$ is $z$.",
"zh": "$x/r\\propto Y_{1,-1}-Y_{1,1}$：$m=\\pm1$ 等权叠加。"
},
{
"id": "L03-022",
"lec": "L03",
"type": "pic",
"level": 2,
"q": "In the vector model of $\\lvert1,1\\rangle$, $\\mathbf{J}$ lies on a cone about $z$. Which statement matches the quantum results?",
"choices": [
"$\\langle J_x\\rangle=\\langle J_y\\rangle=0$ but $\\langle J_x^2+J_y^2\\rangle=\\hbar^2$",
"$J_x=J_y=\\hbar/\\sqrt2$ are sharp, so $\\mathbf{J}$ points in a definite direction",
"$\\mathbf{J}$ points exactly along $z$, so $\\langle J_x^2\\rangle=0$",
"$\\langle J_x\\rangle=\\hbar$ and $\\langle J_y\\rangle=0$"
],
"answer": 0,
"why": "$J_x,J_y$ have no common eigenstate with $J_z$. $\\langle J_x^2+J_y^2\\rangle=\\hbar^2[j(j+1)-m^2]=\\hbar^2$: the azimuth is uniformly spread.",
"zh": "$\\langle J_x\\rangle=\\langle J_y\\rangle=0$，$\\langle J_x^2+J_y^2\\rangle=\\hbar^2$。"
},
{
"id": "L03-023",
"lec": "L03",
"type": "approx",
"level": 2,
"q": "For $\\ell\\gg1$ write $\\sqrt{\\ell(\\ell+1)}=\\ell+c+O(1/\\ell)$. The constant $c$ is",
"choices": [
"$0$",
"$\\tfrac14$",
"$\\tfrac12$",
"$1$"
],
"answer": 2,
"why": "$\\sqrt{\\ell^2+\\ell}=\\ell\\sqrt{1+1/\\ell}\\approx\\ell(1+\\frac1{2\\ell})=\\ell+\\frac12$. The classical limit $\\lvert\\mathbf{L}\\rvert\\to\\ell\\hbar$ holds only to leading order.",
"zh": "$\\sqrt{\\ell(\\ell+1)}\\approx\\ell+\\frac12$：经典极限只在主阶成立。"
},
{
"id": "L03-024",
"lec": "L03",
"type": "approx",
"level": 3,
"q": "In $\\lvert\\ell,\\ell\\rangle$ with $\\ell\\gg1$, the half-angle $\\theta$ of the cone of $\\mathbf{L}$ about $z$ is approximately",
"choices": [
"$1/\\ell$",
"$1/(2\\ell)$",
"$1/\\sqrt\\ell$",
"$\\sqrt{2/\\ell}$"
],
"answer": 2,
"why": "$\\cos\\theta=\\ell/\\sqrt{\\ell(\\ell+1)}$ gives $\\sin^2\\theta=1/(\\ell+1)$, so $\\theta\\approx1/\\sqrt\\ell$: it shrinks slowly. Equivalent to $\\langle L_x^2+L_y^2\\rangle=\\ell\\hbar^2\\ll\\ell^2\\hbar^2$.",
"zh": "$m=\\ell$：$\\sin^2\\theta=1/(\\ell+1)$，故 $\\theta\\approx1/\\sqrt\\ell$。"
},
{
"id": "L03-025",
"lec": "L03",
"type": "approx",
"level": 3,
"q": "For short times, the survival probability $\\lvert\\langle\\psi\\rvert e^{-iHt/\\hbar}\\lvert\\psi\\rangle\\rvert^2$ in a state with energy spread $\\Delta E$ is approximately",
"choices": [
"$1-(\\Delta E\\,t/\\hbar)^2$",
"$1-\\Delta E\\,t/\\hbar$",
"$1-(\\Delta E\\,t/2\\hbar)^2$",
"$1-2(\\Delta E\\,t/\\hbar)^2$"
],
"answer": 0,
"why": "Expand $e^{-iHt/\\hbar}\\approx1-iHt/\\hbar-H^2t^2/2\\hbar^2$: $\\langle U\\rangle\\approx1-i\\langle H\\rangle t/\\hbar-\\langle H^2\\rangle t^2/2\\hbar^2$. Squaring the modulus gives $1-(\\Delta E)^2t^2/\\hbar^2$; no linear term.",
"zh": "$e^{-iHt/\\hbar}$ 展开到二阶：存活概率 $\\approx1-(\\Delta E\\,t/\\hbar)^2$。"
},
{
"id": "L03-026",
"lec": "L03",
"type": "approx",
"level": 3,
"q": "$H=p^2/2m+V(r)$ predicts that $\\ell$ is a good quantum number. Which neglected term would spoil this prediction?",
"choices": [
"a linear Zeeman term $\\propto B\\,L_z$",
"a spin–orbit term $\\propto\\mathbf{L}\\cdot\\mathbf{S}$",
"an additional radial term $\\delta V(r)$",
"a static electric field along $z$, $V_E=eEz$"
],
"answer": 3,
"why": "$[\\mathbf{L}^2,z]\\neq0$, so the Stark term mixes different $\\ell$. $L_z$, $\\mathbf{L}\\cdot\\mathbf{S}$ and $\\delta V(r)$ all commute with $\\mathbf{L}^2$, so $\\ell$ stays good (though $m_\\ell$ may not for $\\mathbf{L}\\cdot\\mathbf{S}$).",
"zh": "外电场破坏球对称，$[\\mathbf L^2,z]\\neq0$，混合不同 $\\ell$。"
},
{
"id": "L03-027",
"lec": "L03",
"type": "approx",
"level": 1,
"q": "Near the $z$ axis ($\\theta\\ll1$) the spherical harmonic $Y_{2,\\pm2}\\propto\\sin^2\\theta\\,e^{\\pm2i\\varphi}$ behaves as",
"choices": [
"$\\theta$",
"$\\theta^2$",
"$\\theta^0$ (constant)",
"$\\theta^4$"
],
"answer": 1,
"why": "$\\sin\\theta\\approx\\theta$, so $\\sin^{\\lvert m\\rvert}\\theta\\to\\theta^{\\lvert m\\rvert}$: states with $\\lvert m\\rvert>0$ vanish on the axis.",
"zh": "$\\sin\\theta\\approx\\theta$：$Y_{\\ell m}\\propto\\theta^{\\lvert m\\rvert}$（轴上为零）。"
},
{
"id": "L03-028",
"lec": "L03",
"type": "approx",
"level": 2,
"q": "Ehrenfest gives $\\mathrm{d}\\langle p\\rangle/\\mathrm{d}t=-\\langle V'(x)\\rangle$. The replacement $\\langle V'(x)\\rangle\\to V'(\\langle x\\rangle)$ is exact if $V$ is",
"choices": [
"any smooth potential, for a Gaussian packet",
"at most quadratic in $x$ (linear force)",
"cubic in $x$",
"periodic in $x$"
],
"answer": 1,
"why": "Only a linear force satisfies $\\langle F(x)\\rangle=F(\\langle x\\rangle)$, which is why the harmonic oscillator's $\\langle x\\rangle$ follows the classical trajectory exactly. Anharmonic terms add corrections.",
"zh": "仅线性力才有 $\\langle F(x)\\rangle=F(\\langle x\\rangle)$（谐振子精确经典）。"
},
{
"id": "L03-029",
"lec": "L03",
"type": "lab",
"level": 1,
"q": "A beam of $j=1$ atoms (all $m$ populated) crosses a Stern–Gerlach magnet with gradient along $z$. The detector shows",
"choices": [
"three spots, all deflected with spacing $\\propto\\sqrt{m}$",
"two spots ($m=\\pm1$) and none at the centre",
"a continuous smear, since $\\mathbf{J}$ is not aligned with $z$",
"three spots ($m=-1,0,+1$); the $m=0$ spot is undeflected"
],
"answer": 3,
"why": "$E\\propto m\\mu_BB$ gives force $\\propto m$: $2j+1=3$ discrete spots at $-1,0,+1$ times the kick, and $m=0$ feels no force.",
"zh": "$2j+1=3$ 个斑点，力 $\\propto m$；$m=0$ 不偏转。"
},
{
"id": "L03-030",
"lec": "L03",
"type": "lab",
"level": 3,
"q": "Stage 1 passes only $S_z=+\\hbar/2$ spin-1/2 atoms, stage 2 (gradient along $x$) passes only $S_x=+\\hbar/2$, stage 3 measures $S_z$. The fraction of stage-1 atoms ending in $S_z=-\\hbar/2$ is",
"choices": [
"$1/4$",
"$0$",
"$1/2$",
"$1/8$"
],
"answer": 0,
"why": "Stage 2 keeps $\\lvert\\langle+x\\vert+z\\rangle\\rvert^2=1/2$; the state $\\lvert+x\\rangle$ then gives $S_z=-$ with probability $1/2$: $1/4$ in total. Classically $S_z$ would stay $+$ and the result would be $0$.",
"zh": "两次 $1/2$ 相乘得 $1/4$；经典会错得 0（$S_x$ 测量擦除 $S_z$）。"
},
{
"id": "L03-031",
"lec": "L03",
"type": "lab",
"level": 2,
"q": "Spin-1/2 atoms prepared in $S_x=+$ evolve in $B_z$ (set directly) for time $t$; then a Stern–Gerlach along $x$ counts them. Doubling $B_z$ makes the $S_x=+$ fraction versus $t$",
"choices": [
"oscillate with doubled amplitude at the same frequency",
"stay constant, since $B_z$ does not change $S_z$",
"oscillate at twice the frequency, with unchanged amplitude",
"decay twice as fast without oscillating"
],
"answer": 2,
"why": "The Larmor frequency $\\omega_L\\propto B_z$ is the indirect consequence; the fraction is $\\cos^2(\\omega_Lt/2)$, so frequency doubles and the contrast stays 100%. $S_z$ stays fixed but $S_x$ precesses.",
"zh": "拉莫尔进动 $\\omega_L\\propto B_z$：$S_x=+$ 比例 $\\cos^2(\\omega_Lt/2)$，频率加倍。"
},
{
"id": "L03-032",
"lec": "L03",
"type": "lab",
"level": 2,
"q": "You apply a static perturbation that is axially symmetric about $z$ (commutes with $L_z$) and record which states $\\lvert\\ell,m\\rangle$ it couples. Matrix elements are nonzero only between",
"choices": [
"states with the same $\\ell$ and different $m$",
"states with $\\Delta m=\\pm1$",
"states with the same $m$",
"states with the same $\\ell$ and $m$ only"
],
"answer": 2,
"why": "$[W,L_z]=0$ implies $\\langle\\ell',m'\\rvert W\\lvert\\ell,m\\rangle(m'-m)=0$: a selection rule $\\Delta m=0$. Different $\\ell$ may still be mixed unless $[W,\\mathbf{L}^2]=0$.",
"zh": "$[W,L_z]=0$ ⟹ 选择定则 $\\Delta m=0$（块对角）。"
},
{
"id": "L03-033",
"lec": "L03",
"type": "lab",
"level": 2,
"q": "The state $\\Psi\\propto(x+y+z)e^{-r^2/a^2}$ is projected by measuring $L_z=0$, and $L_z$ and $\\mathbf{L}^2$ are measured again immediately. One finds",
"choices": [
"$L_z=0$ again for sure, $\\mathbf{L}^2=2\\hbar^2$ for sure, radial profile unchanged",
"$L_z\\in\\{-\\hbar,0,\\hbar\\}$ again with probability $1/3$ each",
"$L_z=0$ and $\\mathbf{L}^2=0$, since the state collapses to a point",
"$L_z=0$ for sure but $\\ell$ random"
],
"answer": 0,
"why": "The projection removes only $m\\neq0$ components: $\\Psi'\\propto z\\,e^{-r^2/a^2}$, a pure $\\ell=1$ state. A repeated measurement of the same observable repeats the result.",
"zh": "投影只去掉 $m\\neq0$：$z\\,e^{-r^2/a^2}$ 仍是 $\\ell=1$，径向部分不变。"
},
{
"id": "L03-034",
"lec": "L03",
"type": "unit",
"level": 1,
"q": "For $g=2$ (free electron spin), the energy splitting between adjacent $m$ levels at $B=1\\ \\mathrm{G}$, in units of $h$, is closest to",
"choices": [
"$0.28\\ \\mathrm{MHz}$",
"$28\\ \\mathrm{MHz}$",
"$280\\ \\mathrm{MHz}$",
"$2.8\\ \\mathrm{MHz}$"
],
"answer": 3,
"why": "$g\\mu_BB/h=2\\times1.40\\ \\mathrm{MHz/G}\\times1\\ \\mathrm{G}=2.8$ MHz. A factor 10 error would come from $1\\ \\mathrm{G}=10^{-4}\\ \\mathrm{T}$ vs mT.",
"zh": "$g\\mu_BB/h=2\\times1.40\\ \\mathrm{MHz/G}=2.8\\ \\mathrm{MHz/G}$。"
},
{
"id": "L03-035",
"lec": "L03",
"type": "unit",
"level": 1,
"q": "The Bohr magneton energy $\\mu_B\\times1\\ \\mathrm{T}$, expressed as a temperature $\\mu_BB/k_B$, is closest to",
"choices": [
"$0.067\\ \\mathrm{K}$",
"$0.67\\ \\mathrm{K}$",
"$6.7\\ \\mathrm{K}$",
"$67\\ \\mathrm{K}$"
],
"answer": 1,
"why": "$\\mu_B/h=14.0\\ \\mathrm{GHz/T}$ and $k_B/h=20.8\\ \\mathrm{GHz/K}$, so the ratio is $0.67$ K per tesla.",
"zh": "$\\mu_B\\times1\\ \\mathrm{T}/k_B=14.0/20.8\\ \\mathrm{K}\\approx0.67\\ \\mathrm{K}$。"
},
{
"id": "L03-036",
"lec": "L03",
"type": "unit",
"level": 2,
"q": "An electron with $\\ell=1$ at radius $a_0$ has rotational energy $\\hbar^2\\ell(\\ell+1)/(2m_ea_0^2)$, closest to",
"choices": [
"$0.27\\ \\mathrm{eV}$",
"$27\\ \\mathrm{eV}$",
"$2.7\\ \\mathrm{eV}$",
"$270\\ \\mathrm{eV}$"
],
"answer": 1,
"why": "$\\hbar^2/(m_ea_0^2)=E_h=27.2$ eV (atomic units), and $\\ell(\\ell+1)/2=1$, so the energy is one Hartree.",
"zh": "$\\hbar^2/(m_ea_0^2)=E_h=27.2\\ \\mathrm{eV}$，$\\ell=1$ 时恰为一个 Hartree。"
},
{
"id": "L04-001",
"lec": "L04",
"type": "term",
"level": 1,
"q": "The splitting of a silver-atom beam into two spots in an inhomogeneous magnetic field (Stern–Gerlach, 1922) was evidence for",
"choices": [
"orbital angular momentum with $\\ell=1$, which gives two spots",
"nuclear spin $I=1/2$ dominating the deflection",
"an intrinsic angular momentum with $s=1/2$, which has two projections",
"spin–orbit coupling in the $5p$ state of silver"
],
"answer": 2,
"why": "Integer $\\ell$ gives $2\\ell+1$ (an odd number of) spots; two spots require $s=1/2$. Nuclear moments are about $10^3$ times smaller than $\\mu_B$.",
"zh": "斯特恩–盖拉赫两个斑点说明存在 $s=1/2$ 的自旋（内禀角动量）。"
},
{
"id": "L04-002",
"lec": "L04",
"type": "term",
"level": 1,
"q": "Which relation is the commutator of the Pauli matrices?",
"choices": [
"$[\\sigma_i,\\sigma_j]=2i\\,\\epsilon_{ijk}\\,\\sigma_k$",
"$[\\sigma_i,\\sigma_j]=i\\,\\epsilon_{ijk}\\,\\sigma_k$",
"$[\\sigma_i,\\sigma_j]=2\\,\\epsilon_{ijk}\\,\\sigma_k$",
"$[\\sigma_i,\\sigma_j]=2i\\,\\delta_{ij}\\,\\mathbb{1}$"
],
"answer": 0,
"why": "With $\\mathbf S=\\hbar\\boldsymbol\\sigma/2$ the algebra $[S_i,S_j]=i\\hbar\\epsilon_{ijk}S_k$ needs the factor 2 and the $i$; $\\delta_{ij}$ belongs to the anticommutator.",
"zh": "泡利对易关系 $[\\sigma_i,\\sigma_j]=2i\\epsilon_{ijk}\\sigma_k$，2 来自 $S=\\hbar\\sigma/2$。"
},
{
"id": "L04-003",
"lec": "L04",
"type": "term",
"level": 2,
"q": "The *coupled basis* $|j_1,j_2;J,M\\rangle$ of two angular momenta is the common eigenbasis of which set of operators?",
"choices": [
"$\\mathbf J_1^2,\\ \\mathbf J_2^2,\\ J_{1z},\\ J_{2z}$",
"$\\mathbf J^2,\\ J_{1z},\\ J_{2z}$",
"$\\mathbf J_1^2,\\ \\mathbf J^2,\\ J_{1z},\\ J_{2z}$",
"$\\mathbf J_1^2,\\ \\mathbf J_2^2,\\ \\mathbf J^2,\\ J_z$"
],
"answer": 3,
"why": "The second set defines the uncoupled (product) basis. $\\mathbf J^2$ does not commute with $J_{1z}$ or $J_{2z}$ (it contains $\\mathbf J_1\\cdot\\mathbf J_2$), so they cannot be diagonalised together.",
"zh": "耦合基的完备对易算符集是 $\\mathbf J_1^2,\\mathbf J_2^2,\\mathbf J^2,J_z$；乘积基用 $J_{1z},J_{2z}$。"
},
{
"id": "L04-004",
"lec": "L04",
"type": "term",
"level": 1,
"q": "Which two-spin-½ state is the *singlet* $|S=0,M=0\\rangle$?",
"choices": [
"$\\frac{1}{\\sqrt2}\\left(|\\uparrow\\downarrow\\rangle+|\\downarrow\\uparrow\\rangle\\right)$",
"$\\frac{1}{\\sqrt2}\\left(|\\uparrow\\downarrow\\rangle-|\\downarrow\\uparrow\\rangle\\right)$",
"$\\frac{1}{\\sqrt2}\\left(|\\uparrow\\uparrow\\rangle-|\\downarrow\\downarrow\\rangle\\right)$",
"$|\\uparrow\\downarrow\\rangle$"
],
"answer": 1,
"why": "The plus combination is the triplet state $|1,0\\rangle$. The singlet is the antisymmetric $M=0$ state orthogonal to it and is annihilated by $S_\\pm$.",
"zh": "单态：反对称组合，$S=0$。"
},
{
"id": "L04-005",
"lec": "L04",
"type": "term",
"level": 2,
"q": "The state $\\cos\\frac\\theta2|\\uparrow\\rangle+e^{i\\varphi}\\sin\\frac\\theta2|\\downarrow\\rangle$ is the eigenstate of which operator with eigenvalue $+\\hbar/2$?",
"choices": [
"$\\mathbf S\\cdot\\hat n$, $\\hat n=(\\cos\\theta\\cos\\varphi,\\cos\\theta\\sin\\varphi,\\sin\\theta)$",
"$\\mathbf S\\cdot\\hat n$ with polar angle $2\\theta$ and azimuth $\\varphi$",
"$\\mathbf S\\cdot\\hat n$, $\\hat n=(\\sin\\theta\\cos\\varphi,\\sin\\theta\\sin\\varphi,\\cos\\theta)$",
"$S_z$, for every $\\theta$ and $\\varphi$"
],
"answer": 2,
"why": "$\\theta$ is the polar angle from $z$, and the half-angle appears in the amplitudes. A tilted state is not a $S_z$ eigenstate unless $\\theta=0$.",
"zh": "沿 $\\hat n(\\theta,\\varphi)$ 自旋向上，振幅含半角 $\\theta/2$。"
},
{
"id": "L04-006",
"lec": "L04",
"type": "term",
"level": 2,
"q": "Under exchange of the two particles, $|ab\\rangle\\to|ba\\rangle$, the spin states of two spin-½ particles behave as",
"choices": [
"all three triplet states are symmetric, the singlet is antisymmetric",
"the triplet states are antisymmetric, the singlet is symmetric",
"$|1,\\pm1\\rangle$ are symmetric, but $|1,0\\rangle$ is antisymmetric",
"all four states are symmetric"
],
"answer": 0,
"why": "Symmetry under exchange does not depend on $M$: $|1,0\\rangle\\propto|\\uparrow\\downarrow\\rangle+|\\downarrow\\uparrow\\rangle$ is symmetric, the singlet minus sign makes it antisymmetric.",
"zh": "三重态对交换对称（所有 $M$），单态反对称；全同费米子要求总态反对称。"
},
{
"id": "L04-007",
"lec": "L04",
"type": "term",
"level": 1,
"q": "On the product space $\\mathcal E_1\\otimes\\mathcal E_2$, an operator $A_1$ of subsystem 1 acts as",
"choices": [
"$A_1\\oplus\\mathbb{1}_2$",
"$A_1\\otimes\\mathbb{1}_2$",
"$A_1\\otimes A_1$",
"$A_1+\\mathbb{1}_2$"
],
"answer": 1,
"why": "It acts on the first factor and leaves the second untouched; operators of different subsystems therefore commute. The dimension is $d_1d_2$.",
"zh": "子系统 1 的算符在直积空间中写作 $A_1\\otimes\\mathbb 1_2$，与子系统 2 的算符对易。"
},
{
"id": "L04-008",
"lec": "L04",
"type": "calc",
"level": 1,
"q": "Using $\\sigma_i\\sigma_j=\\delta_{ij}\\mathbb 1+i\\epsilon_{ijk}\\sigma_k$, the product $\\sigma_x\\sigma_y$ equals",
"choices": [
"$-i\\sigma_z$",
"$\\sigma_z$",
"$i\\sigma_x\\sigma_y\\sigma_z$",
"$i\\sigma_z$"
],
"answer": 3,
"why": "With $(i,j,k)=(x,y,z)$ the Levi-Civita symbol is $+1$, so $\\sigma_x\\sigma_y=i\\sigma_z$; reversing the order gives $\\sigma_y\\sigma_x=-i\\sigma_z$.",
"zh": "$\\sigma_x\\sigma_y=i\\sigma_z$，交换次序变号；$\\delta_{ij}$ 项仅在 $i=j$ 时出现。"
},
{
"id": "L04-009",
"lec": "L04",
"type": "calc",
"level": 1,
"q": "Two angular momenta $j_1=1$ and $j_2=3/2$ are added. The allowed values of the total $J$ are",
"choices": [
"$J=\\frac32,\\frac52$",
"$J=\\frac12,\\frac32,\\frac52$",
"$J=\\frac12,\\frac32,\\frac52,\\frac72$",
"$J=1,2,3$"
],
"answer": 1,
"why": "$J$ runs from $|j_1-j_2|=\\frac12$ to $j_1+j_2=\\frac52$ in integer steps. Check: $2+4+6=12=3\\times4$.",
"zh": "$J$ 从 $|j_1-j_2|$ 到 $j_1+j_2$，用维数 $3\\times4=2+4+6$ 检验。"
},
{
"id": "L04-010",
"lec": "L04",
"type": "calc",
"level": 2,
"q": "For a $d$ electron ($\\ell=2$, $s=\\frac12$) in the level $j=3/2$, the expectation value $\\langle\\mathbf L\\cdot\\mathbf S\\rangle$ is",
"choices": [
"$+\\hbar^2$",
"$-\\hbar^2$",
"$-\\frac32\\hbar^2$",
"$+\\frac32\\hbar^2$"
],
"answer": 2,
"why": "$\\frac{\\hbar^2}{2}[j(j+1)-\\ell(\\ell+1)-\\frac34]=\\frac{\\hbar^2}{2}[\\frac{15}4-6-\\frac34]=-\\frac32\\hbar^2$. The value $+\\hbar^2$ belongs to $j=5/2$.",
"zh": "用 $j(j+1)-\\ell(\\ell+1)-\\tfrac34$ 公式，$j=3/2$ 得 $-\\tfrac32\\hbar^2$。"
},
{
"id": "L04-011",
"lec": "L04",
"type": "calc",
"level": 3,
"q": "Two spin-½ particles are in the product state $|\\uparrow\\downarrow\\rangle$. The expectation value $\\langle\\mathbf S_1\\cdot\\mathbf S_2\\rangle$ is",
"choices": [
"$0$",
"$+\\hbar^2/4$",
"$-3\\hbar^2/4$",
"$-\\hbar^2/4$"
],
"answer": 3,
"why": "The ladder terms of $\\mathbf S_1\\cdot\\mathbf S_2$ flip both spins and give no diagonal part; only $S_{1z}S_{2z}=-\\hbar^2/4$ remains. Check: the state is half singlet, half triplet: $\\frac12(-\\frac34+\\frac14)\\hbar^2$.",
"zh": "$|\\uparrow\\downarrow\\rangle$ 半单态半三重态，得 $-\\hbar^2/4$。"
},
{
"id": "L04-012",
"lec": "L04",
"type": "calc",
"level": 3,
"q": "For $\\ell=1$, $s=\\frac12$, what is the probability to find $m_s=+\\frac12$ in the coupled state $|j=\\frac32,m_j=\\frac12\\rangle$?",
"choices": [
"$2/3$",
"$1/3$",
"$1/2$",
"$3/4$"
],
"answer": 0,
"why": "$|\\frac32,\\frac12\\rangle=\\sqrt{\\frac23}|m_\\ell{=}0,\\uparrow\\rangle+\\sqrt{\\frac13}|m_\\ell{=}1,\\downarrow\\rangle$; the probability is the square of the first coefficient. The $\\ell=1$ coefficients are not equal even though $M=\\tfrac12$.",
"zh": "$|0,\\uparrow\\rangle$ 系数 $\\sqrt{2/3}$，概率 $2/3$。"
},
{
"id": "L04-013",
"lec": "L04",
"type": "calc",
"level": 3,
"q": "Spin-½ atoms in $|+z\\rangle$ enter a magnet analysing along $\\hat n$ at $60^\\circ$ from $z$; only the $+\\hat n$ beam is kept and then analysed along $z$. The fraction of **all initial** atoms that end in $-z$ is",
"choices": [
"$3/16$",
"$1/4$",
"$3/8$",
"$9/16$"
],
"answer": 0,
"why": "$P(+\\hat n\\,|\\,+z)=\\cos^2 30^\\circ=\\frac34$, then $P(-z\\,|\\,+\\hat n)=\\sin^2 30^\\circ=\\frac14$; multiply: $\\frac3{16}$.",
"zh": "两次投影相乘：$\\cos^2\\frac\\theta2\\cdot\\sin^2\\frac\\theta2$，$\\theta=60^\\circ$ 得 $3/16$。"
},
{
"id": "L04-014",
"lec": "L04",
"type": "calc",
"level": 2,
"q": "Write $A=\\begin{pmatrix}2&1\\\\1&0\\end{pmatrix}=a_0\\mathbb 1+a_x\\sigma_x+a_y\\sigma_y+a_z\\sigma_z$. Then $(a_0,a_x,a_y,a_z)=$",
"choices": [
"$(2,\\,1,\\,0,\\,0)$",
"$(1,\\,1,\\,0,\\,1)$",
"$(1,\\,1,\\,1,\\,1)$",
"$(1,\\,2,\\,0,\\,2)$"
],
"answer": 1,
"why": "$a_0=\\frac12\\mathrm{tr}A=1$, $a_i=\\frac12\\mathrm{tr}(A\\sigma_i)$: $a_x=1$, $a_y=0$ (real symmetric), $a_z=\\frac12(2-0)=1$.",
"zh": "用 $a_0=\\tfrac12\\mathrm{tr}A$，$a_i=\\tfrac12\\mathrm{tr}(A\\sigma_i)$ 分解。"
},
{
"id": "L04-015",
"lec": "L04",
"type": "calc",
"level": 2,
"q": "Two spin-1 particles ($j_1=j_2=1$) are coupled. How many product states $|m_1,m_2\\rangle$ contribute to $|J=0,M=0\\rangle$?",
"choices": [
"1",
"2",
"3",
"9"
],
"answer": 2,
"why": "$M=m_1+m_2=0$ allows $(1,-1)$, $(0,0)$, $(-1,1)$, and all three enter the $J=0$ state. The count 2 is the spin-½ case.",
"zh": "$M=0$ 时有 $(1,-1),(0,0),(-1,1)$ 三个乘积态，$J=0$ 态用到全部。"
},
{
"id": "L04-016",
"lec": "L04",
"type": "pic",
"level": 1,
"q": "Atoms in $|+z\\rangle$ pass an $x$-oriented Stern–Gerlach magnet, the $-x$ beam is blocked, and the $+x$ beam enters a $z$-oriented magnet. What is seen on the final screen?",
"choices": [
"one spot, since the atoms were in $|+z\\rangle$ before",
"two spots with $3:1$ intensity ratio",
"no atoms get through",
"two spots of equal intensity"
],
"answer": 3,
"why": "$|\\langle\\pm z|+x\\rangle|^2=\\frac12$. The $x$ measurement erased the $z$ information, because $[S_x,S_z]\\ne0$.",
"zh": "连续 SG：测 $x$ 后 $z$ 信息被抹去，$S_x,S_z$ 不对易，所以 50/50。"
},
{
"id": "L04-017",
"lec": "L04",
"type": "pic",
"level": 2,
"q": "On the Bloch sphere, which direction does $\\frac{1}{\\sqrt2}(|\\uparrow\\rangle+i|\\downarrow\\rangle)$ point to?",
"choices": [
"$+x$",
"$-y$",
"$+y$",
"$+z$"
],
"answer": 2,
"why": "This is $\\theta=\\pi/2$ (equator) and $\\varphi=\\pi/2$, i.e. $\\hat n=(\\sin\\theta\\cos\\varphi,\\sin\\theta\\sin\\varphi,\\cos\\theta)=(0,1,0)$. The phase $+i$ rotates from $+x$ to $+y$.",
"zh": "$\\theta=\\pi/2,\\varphi=\\pi/2$：赤道上方位角 90°，指向 $+y$。"
},
{
"id": "L04-018",
"lec": "L04",
"type": "pic",
"level": 2,
"q": "Two spins ½ interact via $H=A\\,\\mathbf S_1\\cdot\\mathbf S_2$ with $A>0$. Which level diagram is correct?",
"choices": [
"a threefold triplet below a singlet, gap $A\\hbar^2$",
"a singlet below a threefold triplet, gap $A\\hbar^2$",
"a singlet below a threefold triplet, gap $3A\\hbar^2/4$",
"a threefold triplet below a singlet, gap $3A\\hbar^2/4$"
],
"answer": 1,
"why": "$E_{S=0}=-\\frac34A\\hbar^2$ and $E_{S=1}=+\\frac14A\\hbar^2$, so the singlet is lowest and the gap is $A\\hbar^2$. $3A\\hbar^2/4$ is the singlet energy alone.",
"zh": "$A>0$：单态 $-\\tfrac34A\\hbar^2$ 在下，三重态 $+\\tfrac14A\\hbar^2$ 在上，间隔 $A\\hbar^2$。"
},
{
"id": "L04-019",
"lec": "L04",
"type": "pic",
"level": 3,
"q": "The $2p$ electron (4 states with $j=\\frac32$, 2 with $j=\\frac12$) feels $W=\\zeta\\,\\mathbf L\\cdot\\mathbf S$ with $\\zeta>0$. Which picture holds?",
"choices": [
"$j=\\frac32$ up by $\\zeta\\hbar^2$, $j=\\frac12$ down by $\\zeta\\hbar^2/2$",
"$j=\\frac32$ down by $\\zeta\\hbar^2/2$, $j=\\frac12$ up by $\\zeta\\hbar^2$",
"all six levels shift up by $\\zeta\\hbar^2/2$",
"$j=\\frac32$ up by $\\zeta\\hbar^2/2$, $j=\\frac12$ down by $\\zeta\\hbar^2$"
],
"answer": 3,
"why": "$\\langle\\mathbf L\\cdot\\mathbf S\\rangle=+\\hbar^2/2$ and $-\\hbar^2$. The weighted sum $4\\cdot\\frac12+2\\cdot(-1)=0$: the centre of gravity stays put, which excludes the other pictures.",
"zh": "重心不动：$4\\cdot\\tfrac12+2\\cdot(-1)=0$。"
},
{
"id": "L04-020",
"lec": "L04",
"type": "pic",
"level": 3,
"q": "In the vector model, which picture describes the *singlet* of two spins ½?",
"choices": [
"$\\mathbf S_1,\\mathbf S_2$ antiparallel; any common axis gives opposite results",
"$\\mathbf S_1$ and $\\mathbf S_2$ parallel along $z$, total $S=1$, $M=1$",
"both spins precess about $z$ in the $xy$ plane with $S^2=2\\hbar^2$, $S_z=0$",
"both spins along $x$, uncorrelated results along $z$"
],
"answer": 0,
"why": "$S=0$ means $\\mathbf S_1+\\mathbf S_2=0$ in every direction. The precessing-in-plane picture is the triplet $|1,0\\rangle$ ($S_z=0$ but $S^2=2\\hbar^2$).",
"zh": "单态 $\\mathbf S_1=-\\mathbf S_2$，任意轴反关联。"
},
{
"id": "L04-021",
"lec": "L04",
"type": "pic",
"level": 2,
"q": "Start in $|\\uparrow\\downarrow\\rangle$ and let $H=A\\,\\mathbf S_1\\cdot\\mathbf S_2$ act. What happens?",
"choices": [
"stationary, because $M=0$ is conserved",
"full swap $|\\uparrow\\downarrow\\rangle\\leftrightarrow|\\downarrow\\uparrow\\rangle$ only",
"oscillation between $|\\uparrow\\downarrow\\rangle$ and $|\\uparrow\\uparrow\\rangle$",
"partial decay into $|\\uparrow\\uparrow\\rangle$"
],
"answer": 1,
"why": "$|\\uparrow\\downarrow\\rangle=(|1,0\\rangle+|0,0\\rangle)/\\sqrt2$; the two components acquire different phases, so population swaps with $P_{\\downarrow\\uparrow}=\\sin^2(A\\hbar t/2)$. $M$ is conserved, which excludes $|\\uparrow\\uparrow\\rangle$.",
"zh": "态是 $|1,0\\rangle$ 与 $|0,0\\rangle$ 叠加，$M$ 守恒，故 flip-flop。"
},
{
"id": "L04-022",
"lec": "L04",
"type": "pic",
"level": 1,
"q": "A beam of atoms with $J=3/2$ and all $m_J$ equally populated passes through a Stern–Gerlach magnet. How many spots appear?",
"choices": [
"2",
"3",
"5",
"4"
],
"answer": 3,
"why": "$2J+1=4$ projections $m_J=\\pm\\frac32,\\pm\\frac12$. An odd number of spots would signal integer angular momentum.",
"zh": "$2J+1=4$ 个磁子能级，SG 出现 4 个斑点；半整数角动量对应偶数个。"
},
{
"id": "L04-023",
"lec": "L04",
"type": "approx",
"level": 2,
"q": "A spin-½ is tilted by a small angle $\\theta\\ll1$ from $+z$: $|\\psi\\rangle=\\cos\\frac\\theta2|\\uparrow\\rangle+\\sin\\frac\\theta2|\\downarrow\\rangle$. The probability of $|\\downarrow\\rangle$ is about",
"choices": [
"$\\theta^2/4$",
"$\\theta/2$",
"$\\theta^2$",
"$\\theta^2/2$"
],
"answer": 0,
"why": "The amplitude is $\\sin\\frac\\theta2\\approx\\frac\\theta2$; the *probability* is its square, $\\theta^2/4$. The tilt controls the amplitude linearly but the population quadratically.",
"zh": "振幅 $\\sin\\tfrac\\theta2\\approx\\tfrac\\theta2$，概率取平方 $\\theta^2/4$。"
},
{
"id": "L04-024",
"lec": "L04",
"type": "approx",
"level": 2,
"q": "A spin-½ state $\\cos\\frac\\theta2|\\uparrow\\rangle+\\sin\\frac\\theta2|\\downarrow\\rangle$ is tilted by a small angle $\\theta\\ll1$ from $+z$ (azimuth $0$). Then $\\langle S_x\\rangle\\approx$",
"choices": [
"$\\hbar\\theta$",
"$\\hbar\\theta^2/4$",
"$\\hbar\\theta/2$",
"$\\frac\\hbar2\\left(1-\\frac{\\theta^2}{2}\\right)$"
],
"answer": 2,
"why": "$\\langle S_x\\rangle=\\frac\\hbar2\\sin\\theta\\approx\\frac{\\hbar\\theta}2$. The last option is $\\langle S_z\\rangle=\\frac\\hbar2\\cos\\theta$, which changes only at second order.",
"zh": "$\\langle S_x\\rangle=\\tfrac\\hbar2\\sin\\theta\\approx\\hbar\\theta/2$；$S_z$ 仅二阶变。"
},
{
"id": "L04-025",
"lec": "L04",
"type": "approx",
"level": 2,
"q": "For large $\\ell$, the ratio $|\\langle\\mathbf L\\cdot\\mathbf S\\rangle_{j=\\ell-1/2}|\\,/\\,\\langle\\mathbf L\\cdot\\mathbf S\\rangle_{j=\\ell+1/2}$ is approximately",
"choices": [
"$1-1/\\ell$",
"$1+1/\\ell$",
"$1+2/\\ell$",
"$1/2$"
],
"answer": 1,
"why": "Exactly $\\frac{(\\ell+1)/2}{\\ell/2}=\\frac{\\ell+1}{\\ell}=1+\\frac1\\ell$; for $\\ell\\gg1$ the two spin–orbit shifts become equal and opposite in size, as in the classical vector picture.",
"zh": "比值 $(\\ell+1)/\\ell=1+1/\\ell$；$\\ell\\gg1$ 时两个 $j$ 的移动近似等大反号。"
},
{
"id": "L04-026",
"lec": "L04",
"type": "approx",
"level": 3,
"q": "In $\\mathbf S_1\\cdot\\mathbf S_2=S_{1z}S_{2z}+\\frac12(S_{1+}S_{2-}+S_{1-}S_{2+})$ the ladder terms are dropped. Which prediction is then spoiled?",
"choices": [
"the energy of $|\\uparrow\\uparrow\\rangle$ and $|\\downarrow\\downarrow\\rangle$",
"the value of $M$ as a good quantum number",
"the dimension 4 of the two-spin space",
"the singlet–triplet splitting ($M=0$ states stay unmixed)"
],
"answer": 3,
"why": "The ladder terms vanish on $|\\uparrow\\uparrow\\rangle$, $|\\downarrow\\downarrow\\rangle$ and conserve $M$, but they are the only terms that couple $|\\uparrow\\downarrow\\rangle$ to $|\\downarrow\\uparrow\\rangle$ and build singlet and $|1,0\\rangle$.",
"zh": "丢掉升降项，$M=0$ 态不混合，无单–三重劈裂。"
},
{
"id": "L04-027",
"lec": "L04",
"type": "approx",
"level": 2,
"q": "An electron with $W=\\zeta\\,\\mathbf L\\cdot\\mathbf S$ sits in a magnetic field $B$. Using product states $|m_\\ell,m_s\\rangle$ and neglecting $W$ is justified when",
"choices": [
"$\\mu_BB\\gg\\zeta\\hbar^2$ (strong-field regime)",
"$\\mu_BB\\ll\\zeta\\hbar^2$ (weak-field regime)",
"$\\ell\\gg1$, for any $B$",
"$B=0$"
],
"answer": 0,
"why": "If the external field dominates, $\\mathbf L$ and $\\mathbf S$ couple independently to $B$ and $m_\\ell,m_s$ are good; if $W$ dominates, use $|j,m_j\\rangle$.",
"zh": "强场用 $|m_\\ell,m_s\\rangle$，弱场用 $|j,m_j\\rangle$。"
},
{
"id": "L04-028",
"lec": "L04",
"type": "approx",
"level": 2,
"q": "Replacing the quantum value $j(j+1)$ by the classical $j^2$ in the vector model has a relative error of about",
"choices": [
"$1/j^2$",
"$1/\\sqrt j$",
"$1/j$",
"$2/j$"
],
"answer": 2,
"why": "$j(j+1)=j^2(1+\\frac1j)$, so the error is $1/j$: small only for $j\\gg1$. For $j=\\frac12$ it is a factor 3.",
"zh": "$j(j+1)=j^2(1+1/j)$，误差 $1/j$，仅 $j\\gg1$ 可用。"
},
{
"id": "L04-029",
"lec": "L04",
"type": "lab",
"level": 2,
"q": "In a cold-atom Stern–Gerlach experiment, a gradient pulse $B'$ is applied after release and the atoms are imaged after long time of flight. Which change moves the two $m_F$ peaks apart *without* changing either peak's width?",
"choices": [
"a stiffer trap before release (larger $\\omega$)",
"more atoms per shot",
"changing the populations from $50{:}50$ to $70{:}30$",
"a longer gradient pulse $t_1$ at fixed $B'$"
],
"answer": 3,
"why": "The kick $\\Delta p\\propto g_F m_F\\mu_BB't_1$ shifts the peaks, while the width is the initial momentum spread $\\propto\\sqrt{m\\hbar\\omega}$ set by the trap. Populations only change peak heights.",
"zh": "间距由 $B't_1$ 定，宽度由阱频率 $\\omega$ 定，二者解耦。"
},
{
"id": "L04-030",
"lec": "L04",
"type": "lab",
"level": 3,
"q": "A Stern–Gerlach apparatus analyses only $S_z$. To measure $\\langle S_x\\rangle$ of a spin-½ ensemble you should",
"choices": [
"rotate $\\pi/2$ about $y$, then analyse $S_z$; populations give $\\langle S_x\\rangle$",
"rotate $\\pi/2$ about $x$, then analyse $S_z$",
"let the spins precess about $z$ a quarter period, then analyse $S_z$",
"analyse $S_z$ twice and multiply the two results"
],
"answer": 0,
"why": "A rotation about $y$ turns $x$ into $\\pm z$. A rotation about $x$ maps $y\\to z$ instead, and precession about $z$ never changes $S_z$ populations.",
"zh": "先绕 $y$ 转 $\\pi/2$ 把 $x$ 转到 $z$，再测 $S_z$。"
},
{
"id": "L04-031",
"lec": "L04",
"type": "lab",
"level": 3,
"q": "Two atoms are in $M=0$. A $z$-analyser on each atom gives opposite results for both the singlet and the triplet $|1,0\\rangle$. Measuring both atoms along $x$ distinguishes them: the singlet gives",
"choices": [
"always the same result; $|1,0\\rangle$ always opposite",
"always opposite results; $|1,0\\rangle$ always the same",
"random uncorrelated results for both states",
"identical statistics for both along every axis"
],
"answer": 1,
"why": "The singlet is anticorrelated along every axis. In the $x$ basis $|1,0\\rangle=(|{+}{+}\\rangle-|{-}{-}\\rangle)/\\sqrt2$, so the two $x$ results agree.",
"zh": "单态沿任意轴反关联；$|1,0\\rangle$ 沿 $x$ 同号。"
},
{
"id": "L04-032",
"lec": "L04",
"type": "lab",
"level": 2,
"q": "A second Stern–Gerlach magnet is rotated by $120^\\circ$ about the beam axis relative to $z$ (analysis axis $\\hat n$ at $120^\\circ$ from $z$) and receives atoms in $|+z\\rangle$. The ratio $N_{+\\hat n}:N_{-\\hat n}$ read from the two spots is",
"choices": [
"$1:1$",
"$3:1$",
"$1:3$",
"$1:2$"
],
"answer": 2,
"why": "$P(+\\hat n)=\\cos^2 60^\\circ=\\frac14$ and $P(-\\hat n)=\\sin^2 60^\\circ=\\frac34$. The rotation angle is set directly; the ratio is the consequence read from the screen.",
"zh": "角度直接设定，斑点比 $\\cos^2\\tfrac\\theta2:\\sin^2\\tfrac\\theta2=1:3$。"
},
{
"id": "L04-033",
"lec": "L04",
"type": "lab",
"level": 1,
"q": "For a gradient pulse the kick is $\\Delta p=|g_F|m_F\\mu_BB't_1$ (atoms hardly move during $t_1$). If $B'$ is doubled and $t_1$ halved, the separation of the two peaks",
"choices": [
"is unchanged",
"doubles",
"quadruples",
"is halved"
],
"answer": 0,
"why": "Only the product $B't_1$ enters. The setting of $B'$ and $t_1$ individually does not matter in the impulsive limit.",
"zh": "间距只依赖乘积 $B't_1$，所以不变。"
},
{
"id": "L04-034",
"lec": "L04",
"type": "unit",
"level": 2,
"q": "A free electron spin ($g_s=2$) sits in $B=10\\ \\mathrm{G}$. Its Larmor frequency $(E_\\uparrow-E_\\downarrow)/h$ is about",
"choices": [
"$14\\ \\mathrm{MHz}$",
"$2.8\\ \\mathrm{MHz}$",
"$28\\ \\mathrm{MHz}$",
"$280\\ \\mathrm{MHz}$"
],
"answer": 2,
"why": "$g_s\\mu_BB/h=2\\times1.40\\ \\mathrm{MHz/G}\\times10\\ \\mathrm{G}=28\\ \\mathrm{MHz}$. $14\\ \\mathrm{MHz}$ forgets $g_s=2$ (it is $\\mu_BB/h$).",
"zh": "$g_s\\mu_BB/h=2.8\\ \\mathrm{MHz/G}\\times B$，约 28 MHz。"
},
{
"id": "L04-035",
"lec": "L04",
"type": "unit",
"level": 2,
"q": "The Zeeman splitting $g_s\\mu_BB$ of an electron spin in $B=1\\ \\mathrm{T}$, expressed as a temperature $E/k_B$, is closest to",
"choices": [
"$0.13\\ \\mathrm{K}$",
"$13\\ \\mathrm{K}$",
"$130\\ \\mathrm{K}$",
"$1.3\\ \\mathrm{K}$"
],
"answer": 3,
"why": "$\\mu_B/k_B\\approx0.67\\ \\mathrm{K/T}$, and the splitting is $2\\mu_BB$, so $1.3\\ \\mathrm{K}$. Even 1 T is small compared with room temperature.",
"zh": "$\\mu_B/k_B\\approx0.67\\ \\mathrm{K/T}$，$2\\mu_BB/k_B\\approx1.3\\ \\mathrm{K}$。"
},
{
"id": "L04-036",
"lec": "L04",
"type": "unit",
"level": 3,
"q": "A silver atom (mass $108\\ \\mathrm u$, magnetic moment $\\approx\\mu_B$) sits in a gradient $\\partial B/\\partial z=100\\ \\mathrm{T/m}$. Its acceleration $F/m$ is closest to",
"choices": [
"$5\\times10^{2}\\ \\mathrm{m/s^2}$",
"$5\\times10^{3}\\ \\mathrm{m/s^2}$",
"$5\\times10^{4}\\ \\mathrm{m/s^2}$",
"$5\\times10^{5}\\ \\mathrm{m/s^2}$"
],
"answer": 1,
"why": "$F=\\mu_B\\,\\partial_zB=9.3\\times10^{-22}\\ \\mathrm N$ and $m=1.79\\times10^{-25}\\ \\mathrm{kg}$, so $a\\approx5.2\\times10^3\\ \\mathrm{m/s^2}$: a small deflection, hence a tiny splitting on the screen.",
"zh": "$F=\\mu_B\\,\\partial_zB$，除以质量得 $a\\approx5\\times10^3\\ \\mathrm{m/s^2}$。"
},
{
"id": "L05-001",
"lec": "L05",
"type": "term",
"level": 1,
"q": "For $H=\\frac\\hbar2\\begin{pmatrix}\\Delta&\\Omega\\\\\\Omega^*&-\\Delta\\end{pmatrix}$, which expression is the generalised Rabi frequency $\\Omega_{\\rm eff}$?",
"choices": [
"$\\sqrt{\\Delta^2+|\\Omega|^2}$",
"$\\sqrt{\\Delta^2+|\\Omega|^2}/2$",
"$|\\Delta|+|\\Omega|$",
"$|\\Omega|^2/(2\\Delta)$"
],
"answer": 0,
"why": "The eigenvalues are $\\pm\\hbar\\Omega_{\\rm eff}/2$ with $\\Omega_{\\rm eff}=\\sqrt{\\Delta^2+|\\Omega|^2}$ (trace and determinant). The last option is the far-detuned light shift (divided by $\\hbar$).",
"zh": "广义 Rabi 频率，能级 $\\pm\\hbar\\Omega_{\\rm eff}/2$。"
},
{
"id": "L05-002",
"lec": "L05",
"type": "term",
"level": 2,
"q": "Starting in $|0\\rangle$, the *Rabi formula* for the population of $|1\\rangle$ is (lecture convention)",
"choices": [
"$\\sin^2\\frac{\\Omega_{\\rm eff}t}{2}$",
"$\\frac{|\\Omega|^2}{\\Omega_{\\rm eff}^2}\\sin^2\\frac{\\Omega_{\\rm eff}t}{2}$",
"$\\frac{|\\Omega|^2}{\\Omega_{\\rm eff}^2}\\sin^2\\frac{|\\Omega|t}{2}$",
"$\\frac{|\\Omega|^2}{\\Omega_{\\rm eff}^2}\\sin\\frac{\\Omega_{\\rm eff}t}{2}$"
],
"answer": 1,
"why": "Detuning raises the frequency to $\\Omega_{\\rm eff}$ and lowers the amplitude to $|\\Omega|^2/\\Omega_{\\rm eff}^2$. Only this form passes the checks $t=0$, $\\Delta=0$ and $\\Delta\\gg\\Omega$.",
"zh": "Rabi 公式：振幅 $|\\Omega|^2/\\Omega_{\\rm eff}^2$，频率 $\\Omega_{\\rm eff}$。"
},
{
"id": "L05-003",
"lec": "L05",
"type": "term",
"level": 1,
"q": "For $|\\Delta|\\gg|\\Omega|$ the bare levels of the two-level system are pushed apart by $\\hbar|\\Omega|^2/4\\Delta$. This is called the",
"choices": [
"Zeeman shift",
"Lamb shift",
"power broadening",
"light shift (AC Stark shift)"
],
"answer": 3,
"why": "It is second-order perturbation theory in the drive; the shift is quadratic in $\\Omega$, hence proportional to the intensity. Power broadening concerns the *width* of the line.",
"zh": "$\\hbar|\\Omega|^2/4\\Delta$ 称为光频移（交流 Stark 位移），$\\propto$ 光强。"
},
{
"id": "L05-004",
"lec": "L05",
"type": "term",
"level": 2,
"q": "For a linear sweep $\\Delta(t)$ the expression $\\exp\\!\\left(-\\frac{\\pi\\Omega^2}{2|\\dot\\Delta|}\\right)$ is the Landau–Zener probability that the system",
"choices": [
"follows the adiabatic eigenstate to the other bare state",
"is found in $|1\\rangle$ after one Rabi period",
"jumps diabatically, i.e. stays in the bare state across the crossing",
"decays out of the two-level subspace"
],
"answer": 2,
"why": "A fast sweep ($|\\dot\\Delta|\\gg\\Omega^2$) gives the exponent $\\to0$, probability $\\to1$: no time to change state. The adiabatic (transfer) probability is the complement $1-P_{\\rm dia}$.",
"zh": "LZ 指数式是绝热通过失败（跃迁到原裸态）的概率，$P_{\\rm dia}$。"
},
{
"id": "L05-005",
"lec": "L05",
"type": "term",
"level": 2,
"q": "In the Rydberg CZ gate, *blockade* means",
"choices": [
"the target laser is switched off while control is in $|r\\rangle$",
"spontaneous decay of $|r\\rangle$ prevents any target coupling",
"control in $|r\\rangle$ detunes the target's $|r\\rangle$ level, so its $2\\pi$ pulse fails",
"levels $|0\\rangle,|1\\rangle$ cross when both atoms are in $|1\\rangle$"
],
"answer": 2,
"why": "The interaction between two Rydberg atoms detunes the doubly excited state; the pulse that would give a $-1$ sign on the target becomes ineffective, and the phase table of the gate follows.",
"zh": "Rydberg 阻塞：控制原子在 $|r\\rangle$ 使靶原子跃迁失谐。"
},
{
"id": "L05-006",
"lec": "L05",
"type": "term",
"level": 1,
"q": "The reduced mass of the hydrogen atom (electron $m_e$, proton $M$) is",
"choices": [
"$\\mu=\\dfrac{m_e+M}{m_eM}$",
"$\\mu=\\dfrac{m_e+M}{2}$",
"$\\mu=\\dfrac{m_eM}{M-m_e}$",
"$\\mu=\\dfrac{m_eM}{m_e+M}$"
],
"answer": 3,
"why": "Separating centre of mass and relative motion gives a single particle of mass $\\mu=m_e(1-m_e/M+\\dots)$ in the Coulomb potential. $\\mu\\ne m_e$ causes the isotope shift.",
"zh": "约化质量 $\\mu=m_eM/(m_e+M)$，同位素位移的来源。"
},
{
"id": "L05-007",
"lec": "L05",
"type": "term",
"level": 1,
"q": "In non-relativistic hydrogen the principal quantum number is $n=$ (with $n'$ the number of radial nodes)",
"choices": [
"$n'+\\ell$",
"$n'+\\ell+1$",
"$n'+2\\ell+1$",
"$n'+\\ell+m+1$"
],
"answer": 1,
"why": "Terminating the power series requires $\\kappa=1/(n'+\\ell+1)$. Hence $n\\ge\\ell+1$ and $E_n=-\\mathrm{Ry}/n^2$ does not depend on $\\ell$ or $m$.",
"zh": "$n=n'+\\ell+1$，$n'$ 为径向节点数。"
},
{
"id": "L05-008",
"lec": "L05",
"type": "term",
"level": 1,
"q": "Spectral lines $h\\nu=\\mathrm{Ry}\\left(\\frac14-\\frac1{n^2}\\right)$, $n=3,4,\\dots$, form which series?",
"choices": [
"Balmer series (visible, H$\\alpha$ at $656\\ \\mathrm{nm}$)",
"Lyman series (ultraviolet)",
"Paschen series (infrared)",
"Rydberg series of an alkali atom"
],
"answer": 0,
"why": "The lower level $n_1=2$ defines Balmer. Lyman has $n_1=1$ and Paschen $n_1=3$.",
"zh": "下能级 $n_1=2$ 的线系为 Balmer 系，可见光。"
},
{
"id": "L05-009",
"lec": "L05",
"type": "term",
"level": 2,
"q": "For spin ½ in $\\mathbf B=(B_x,0,B_z)$ written as the two-level $H$, the roles of $\\Omega$ and $\\Delta$ are played by",
"choices": [
"$\\Omega\\leftrightarrow B_z$, $\\Delta\\leftrightarrow B_x$",
"$\\Omega\\leftrightarrow B_x$ (transverse), $\\Delta\\leftrightarrow B_z$ (longitudinal)",
"both $\\Omega$ and $\\Delta\\leftrightarrow B_z$",
"$\\Omega\\leftrightarrow B_x^2$, $\\Delta\\leftrightarrow B_z^2$"
],
"answer": 1,
"why": "$H=-\\mu\\cdot\\mathbf B$ contains $\\sigma_x B_x+\\sigma_zB_z$, and in the form $\\frac\\hbar2(\\Omega\\sigma_x+\\Delta\\sigma_z)$ the coupling multiplies $\\sigma_x$, the detuning $\\sigma_z$.",
"zh": "横向场 $B_x$ 对应耦合 $\\Omega$，纵向场 $B_z$ 对应失谐 $\\Delta$。"
},
{
"id": "L05-010",
"lec": "L05",
"type": "term",
"level": 2,
"q": "At fixed $n$ all $\\ell$ of the $1/r$ potential are degenerate. This accidental degeneracy is explained by conservation of the",
"choices": [
"angular momentum $\\mathbf L$ alone",
"parity",
"Runge–Lenz vector (hidden symmetry)",
"electron spin $\\mathbf S$"
],
"answer": 2,
"why": "Rotation invariance only gives the $(2\\ell+1)$-fold $m$-degeneracy. The $\\ell$-degeneracy is special to $1/r$ and is lifted by screening or relativistic corrections.",
"zh": "$\\ell$ 简并来自 Runge–Lenz 矢量守恒（隐对称性）。"
},
{
"id": "L05-011",
"lec": "L05",
"type": "calc",
"level": 3,
"q": "For the drive $\\Delta=\\Omega$ (real), the pulse that takes $|0\\rangle$ to $|+\\rangle=(|0\\rangle+|1\\rangle)/\\sqrt2$ (the Hadamard-type pulse) has duration",
"choices": [
"$t=\\pi/\\Omega$",
"$t=\\pi/(2\\Omega)$",
"$t=\\sqrt2\\,\\pi/\\Omega$",
"$t=\\pi/(\\sqrt2\\,\\Omega)$"
],
"answer": 3,
"why": "The axis is $(\\hat x+\\hat z)/\\sqrt2$ and $\\Omega_{\\rm eff}=\\sqrt2\\,\\Omega$. A $\\pi$ rotation about this axis swaps $\\hat z$ and $\\hat x$: $\\Omega_{\\rm eff}t=\\pi$.",
"zh": "$\\Delta=\\Omega$ 时 $\\Omega_{\\rm eff}=\\sqrt2\\Omega$，$\\Omega_{\\rm eff}t=\\pi$。"
},
{
"id": "L05-012",
"lec": "L05",
"type": "calc",
"level": 2,
"q": "For $H=\\frac\\hbar2\\begin{pmatrix}\\Delta&\\Omega\\\\\\Omega^*&-\\Delta\\end{pmatrix}$ with $\\Delta=\\sqrt3\\,|\\Omega|$, starting in $|0\\rangle$: maximum population of $|1\\rangle$ and angular frequency of the oscillation?",
"choices": [
"$1/4$ and $2|\\Omega|$",
"$3/4$ and $2|\\Omega|$",
"$1/4$ and $\\sqrt3|\\Omega|$",
"$1/2$ and $2|\\Omega|$"
],
"answer": 0,
"why": "$\\Omega_{\\rm eff}=\\sqrt{3+1}\\,|\\Omega|=2|\\Omega|$ and $P_{\\max}=|\\Omega|^2/\\Omega_{\\rm eff}^2=\\frac14$. The value $\\frac34$ is $\\Delta^2/\\Omega_{\\rm eff}^2$.",
"zh": "$\\Omega_{\\rm eff}=2|\\Omega|$，$P_{\\max}=|\\Omega|^2/\\Omega_{\\rm eff}^2=1/4$。"
},
{
"id": "L05-013",
"lec": "L05",
"type": "calc",
"level": 3,
"q": "A qubit has $H=\\hbar\\Omega\\,(|0\\rangle\\langle1|+|1\\rangle\\langle0|)$ (coupling $\\hbar\\Omega$, no factor $\\frac12$). How long does a full transfer $|0\\rangle\\to|1\\rangle$ take?",
"choices": [
"$\\pi/\\Omega$",
"$2\\pi/\\Omega$",
"$\\pi/(4\\Omega)$",
"$\\pi/(2\\Omega)$"
],
"answer": 3,
"why": "Comparing with $\\frac\\hbar2\\Omega_{\\rm lec}\\sigma_x$ gives $\\Omega_{\\rm lec}=2\\Omega$, so the $\\pi$ pulse is $\\Omega_{\\rm lec}t=\\pi$, i.e. $t=\\pi/2\\Omega$. Always match the coefficient of $\\sigma_x$.",
"zh": "对照 $\\tfrac\\hbar2\\Omega_{\\rm lec}$：$\\Omega_{\\rm lec}=2\\Omega$，$t=\\pi/2\\Omega$。"
},
{
"id": "L05-014",
"lec": "L05",
"type": "calc",
"level": 2,
"q": "Ramsey sequence ($\\pi/2$ pulses, short, separated by $T=1\\ \\mathrm{ms}$; $P_1=\\cos^2(\\Delta T/2)$). At which detuning $\\Delta/2\\pi$ is the first dark fringe ($P_1=0$)?",
"choices": [
"$500\\ \\mathrm{Hz}$",
"$1\\ \\mathrm{kHz}$",
"$250\\ \\mathrm{Hz}$",
"$2\\ \\mathrm{kHz}$"
],
"answer": 0,
"why": "$P_1=0$ at $\\Delta T=\\pi$, i.e. $\\Delta/2\\pi=1/(2T)=500\\ \\mathrm{Hz}$. The fringe *period* in frequency is $1/T=1\\ \\mathrm{kHz}$.",
"zh": "暗纹 $\\Delta T=\\pi$，即 $\\Delta/2\\pi=1/2T=500\\ \\mathrm{Hz}$。"
},
{
"id": "L05-015",
"lec": "L05",
"type": "calc",
"level": 2,
"q": "Landau–Zener for $H=\\frac\\hbar2\\begin{pmatrix}\\Delta&\\Omega\\\\\\Omega^*&-\\Delta\\end{pmatrix}$ with $\\Omega$ real and sweep rate $|\\dot\\Delta|=\\pi\\Omega^2$. The diabatic probability $P_{\\rm dia}=e^{-\\pi\\Omega^2/2|\\dot\\Delta|}$ is",
"choices": [
"$e^{-1}\\approx0.37$",
"$e^{-1/2}\\approx0.61$",
"$e^{-\\pi/2}\\approx0.21$",
"$1-e^{-1/2}\\approx0.39$"
],
"answer": 1,
"why": "$\\pi\\Omega^2/(2\\pi\\Omega^2)=\\frac12$. The value $0.39$ is the adiabatic-transfer probability $1-P_{\\rm dia}$, not the diabatic one.",
"zh": "指数 $\\pi\\Omega^2/2|\\dot\\Delta|=1/2$，$P_{\\rm dia}=e^{-1/2}$。"
},
{
"id": "L05-016",
"lec": "L05",
"type": "calc",
"level": 3,
"q": "Rydberg blockade CZ sequence: $\\pi$ (control), $2\\pi$ (target), $\\pi$ (control), all on $|1\\rangle\\leftrightarrow|r\\rangle$. The phases of $|00\\rangle,|01\\rangle,|10\\rangle,|11\\rangle$ are",
"choices": [
"$(1,1,1,-1)$",
"$(1,-1,-1,1)$",
"$(1,-1,-1,-1)$",
"$(-1,1,1,1)$"
],
"answer": 2,
"why": "$|01\\rangle$: target $2\\pi$ gives $-1$; $|10\\rangle$: control $\\pi+\\pi=2\\pi$ gives $-1$; $|11\\rangle$: control gives $-1$, target blocked. This is CZ up to $Z\\otimes Z$.",
"zh": "$(1,-1,-1,-1)=(Z\\otimes Z)\\,{\\rm CZ}$，不是理想 CZ。"
},
{
"id": "L05-017",
"lec": "L05",
"type": "calc",
"level": 1,
"q": "How many states does the $n=3$ level of hydrogen contain when the electron spin is included?",
"choices": [
"9",
"18",
"6",
"3"
],
"answer": 1,
"why": "$\\sum_{\\ell=0}^{2}(2\\ell+1)=9=n^2$ orbital states, doubled by spin: $2n^2=18$.",
"zh": "计入自旋共 $2n^2=18$ 个态。"
},
{
"id": "L05-018",
"lec": "L05",
"type": "calc",
"level": 1,
"q": "The energy of the $n=2$ level of He$^+$ ($Z=2$) is closest to",
"choices": [
"$-13.6\\ \\mathrm{eV}$",
"$-3.4\\ \\mathrm{eV}$",
"$-6.8\\ \\mathrm{eV}$",
"$-54.4\\ \\mathrm{eV}$"
],
"answer": 0,
"why": "$E_n=-Z^2\\mathrm{Ry}/n^2=-4\\times13.6/4=-13.6\\ \\mathrm{eV}$. $-3.4$ eV forgets $Z^2$ (H, $n=2$); $-54.4$ eV is $n=1$.",
"zh": "$E_n=-Z^2\\mathrm{Ry}/n^2$，$Z=n=2$ 得 $-13.6\\ \\mathrm{eV}$。"
},
{
"id": "L05-019",
"lec": "L05",
"type": "calc",
"level": 1,
"q": "By the virial theorem, the expectation value of the potential energy $\\langle V\\rangle$ in the $n=2$ level of H is",
"choices": [
"$-3.4\\ \\mathrm{eV}$",
"$-13.6\\ \\mathrm{eV}$",
"$-6.8\\ \\mathrm{eV}$",
"$+3.4\\ \\mathrm{eV}$"
],
"answer": 2,
"why": "$\\langle V\\rangle=2E_n=2(-3.4)\\ \\mathrm{eV}=-6.8\\ \\mathrm{eV}$ and $\\langle T\\rangle=-E_n=+3.4\\ \\mathrm{eV}$.",
"zh": "位力定理：$\\langle V\\rangle=2E_n$，$\\langle T\\rangle=-E_n$。"
},
{
"id": "L05-020",
"lec": "L05",
"type": "calc",
"level": 3,
"q": "Using $\\langle r\\rangle=\\frac{a_0}{2}[3n^2-\\ell(\\ell+1)]$, the mean radius of the hydrogen $2p$ state is",
"choices": [
"$4a_0$",
"$6a_0$",
"$3a_0$",
"$5a_0$"
],
"answer": 3,
"why": "$\\frac{a_0}2(12-2)=5a_0$. The value $4a_0$ is the *most probable* radius of $2p$; $6a_0$ is $\\langle r\\rangle$ of $2s$.",
"zh": "$\\langle r\\rangle_{2p}=\\tfrac{a_0}2(12-2)=5a_0$；最概然半径是 $4a_0$。"
},
{
"id": "L05-021",
"lec": "L05",
"type": "calc",
"level": 2,
"q": "In atomic units the $1s$ density is $|\\psi|^2=e^{-2r}/\\pi$, so $\\langle r\\rangle=\\int_0^\\infty r\\cdot4r^2e^{-2r}\\,\\mathrm dr$ equals",
"choices": [
"$1$",
"$3$",
"$3/4$",
"$3/2$"
],
"answer": 3,
"why": "With $x=2r$: $4\\cdot\\frac1{2^4}\\int x^3e^{-x}\\mathrm dx=\\frac14\\cdot3!=\\frac32$. This is $\\frac{a_0}2(3n^2-\\ell(\\ell+1))=\\frac32a_0$ for $1s$.",
"zh": "令 $x=2r$，用 $\\int x^ke^{-x}dx=k!$，得 $\\langle r\\rangle=3/2$。"
},
{
"id": "L05-022",
"lec": "L05",
"type": "calc",
"level": 3,
"q": "Positronium (an $e^-$ and an $e^+$) has reduced mass $\\mu=m_e/2$ and the same Coulomb potential. Its ground-state energy is closest to",
"choices": [
"$-13.6\\ \\mathrm{eV}$",
"$-27.2\\ \\mathrm{eV}$",
"$-6.8\\ \\mathrm{eV}$",
"$-3.4\\ \\mathrm{eV}$"
],
"answer": 2,
"why": "$E_n\\propto\\mu$, so $E_1=-\\frac12\\mathrm{Ry}=-6.8\\ \\mathrm{eV}$. Here $\\mu=m_e/2$ is not a small correction.",
"zh": "$E_n\\propto\\mu$，正电子偶素 $E_1=-\\mathrm{Ry}/2$。"
},
{
"id": "L05-023",
"lec": "L05",
"type": "pic",
"level": 1,
"q": "Eigenenergies $E_\\pm=\\pm\\frac\\hbar2\\sqrt{\\Delta^2+|\\Omega|^2}$ plotted against $\\Delta$ at fixed $|\\Omega|\\neq0$ look like",
"choices": [
"two hyperbola branches with minimum gap $\\hbar|\\Omega|$ at $\\Delta=0$ (avoided crossing)",
"two straight lines $\\pm\\hbar\\Delta/2$ crossing at $\\Delta=0$",
"two branches with minimum gap $\\hbar|\\Omega|/2$ at $\\Delta=0$",
"two parabolas touching at $\\Delta=0$"
],
"answer": 0,
"why": "At resonance the splitting is $\\hbar|\\Omega|$ (minimum); far away the branches approach the bare lines $\\pm\\hbar\\Delta/2$, which swap character across the crossing.",
"zh": "避免交叉：$\\Delta=0$ 处最小能隙 $\\hbar|\\Omega|$。"
},
{
"id": "L05-024",
"lec": "L05",
"type": "pic",
"level": 2,
"q": "$H=\\frac\\hbar2\\Omega\\sigma_x$ with $\\Omega>0$ real, $\\Delta=0$; the state starts at the north pole $|0\\rangle$. The Bloch vector",
"choices": [
"moves around the equator in the $x$–$y$ plane",
"moves on the great circle in the $y$–$z$ plane, first towards $-y$",
"moves on the great circle in the $x$–$z$ plane, first towards $+x$",
"stays at the north pole"
],
"answer": 1,
"why": "The rotation axis is $\\hat x$ and $\\dot{\\mathbf u}=\\boldsymbol\\Omega\\times\\mathbf u$ gives $\\dot{\\mathbf u}\\propto\\hat x\\times\\hat z=-\\hat y$. After $\\Omega t=\\pi$ it is at the south pole. (Handedness is convention dependent.)",
"zh": "轴 $\\hat x$，$y$–$z$ 大圆，先向 $-y$，$\\Omega t=\\pi$ 到南极。"
},
{
"id": "L05-025",
"lec": "L05",
"type": "pic",
"level": 1,
"q": "With $\\Omega=0$ and $\\Delta\\neq0$, a state $(|0\\rangle+|1\\rangle)/\\sqrt2$ on the Bloch sphere",
"choices": [
"oscillates between the poles at rate $|\\Delta|$",
"stays at $+x$ for all times",
"circles the equator about $z$ at rate $|\\Delta|$; populations are frozen",
"moves in the $y$–$z$ plane at rate $|\\Omega|$"
],
"answer": 2,
"why": "The rotation axis is $z$, so only the phase $\\varphi$ advances ($\\varphi=\\Delta t$); the populations $\\cos^2\\frac\\theta2$ and $\\sin^2\\frac\\theta2$ are conserved.",
"zh": "$\\Omega=0$：绕 $z$ 轴进动，相位以 $\\Delta$ 转，布居不变。"
},
{
"id": "L05-026",
"lec": "L05",
"type": "pic",
"level": 2,
"q": "A resonant $2\\pi$ pulse on $|1\\rangle\\leftrightarrow|r\\rangle$ acts on $\\frac{1}{\\sqrt2}(|0\\rangle+|1\\rangle)$, with $|0\\rangle$ uncoupled. On the $|0\\rangle,|1\\rangle$ Bloch sphere the vector, initially $+x$, ends along",
"choices": [
"$-x$",
"$+x$",
"$+y$",
"$-z$"
],
"answer": 0,
"why": "The $2\\pi$ pulse multiplies only $|1\\rangle$ by $-1$, giving $(|0\\rangle-|1\\rangle)/\\sqrt2$: a relative phase $\\pi$, i.e. a $Z$ gate. For an isolated qubit the $-1$ would be a global phase and unobservable.",
"zh": "$2\\pi$ 脉冲只给 $|1\\rangle$ 乘 $-1$，相对相位 $\\pi$，$+x\\to-x$。"
},
{
"id": "L05-027",
"lec": "L05",
"type": "pic",
"level": 2,
"q": "$\\Delta\\gg\\Omega$ (axis $\\approx\\hat z$). Which statement about the Bloch-vector motion is right?",
"choices": [
"$|0\\rangle$ circles the equator; $(|0\\rangle+|1\\rangle)/\\sqrt2$ stays put",
"$|0\\rangle$ stays put; $(|0\\rangle+|1\\rangle)/\\sqrt2$ circles the equator at rate $\\Delta$",
"both states oscillate between the poles at rate $\\Omega$",
"both states stay put because the drive is off resonance"
],
"answer": 1,
"why": "A state on the axis does not move; states off the axis precess about it. Stopping at $\\Delta t=\\pi/4$ gives the T gate. The residual tilt $\\Omega/\\Delta$ makes it only approximate.",
"zh": "轴上的态不动，赤道上的态以 $\\Delta$ 绕轴进动（T 门）。"
},
{
"id": "L05-028",
"lec": "L05",
"type": "pic",
"level": 2,
"q": "For $\\ell>0$, the radial function $u=rR$ near $r=0$ behaves as",
"choices": [
"$u\\propto r^{\\ell}$",
"$u\\to$ const",
"$u\\propto r^{\\ell-1}$",
"$u\\propto r^{\\ell+1}$, pushed outwards by the centrifugal barrier"
],
"answer": 3,
"why": "The effective potential $\\hbar^2\\ell(\\ell+1)/2\\mu r^2$ keeps the electron away from the nucleus: $R\\propto r^\\ell$, hence $u=rR\\propto r^{\\ell+1}$ (and $u(0)=0$ always).",
"zh": "离心势垒：$R\\propto r^\\ell$，$u=rR\\propto r^{\\ell+1}$。"
},
{
"id": "L05-029",
"lec": "L05",
"type": "pic",
"level": 3,
"q": "The radial probability $P(r)=r^2R_{3d}^2$ of the hydrogen $3d$ state ($n=3,\\ell=2$) looks like",
"choices": [
"two radial nodes and a main peak near $a_0$",
"a single peak near $9a_0$ with no radial node",
"a single peak near $4a_0$ with no radial node",
"one radial node and a peak near $9a_0$"
],
"answer": 1,
"why": "$n'=n-\\ell-1=0$ nodes. $R\\propto r^2e^{-r/3a_0}$ gives $P\\propto r^6e^{-2r/3a_0}$, maximal at $r=9a_0=n^2a_0$.",
"zh": "$n'=0$ 无径向节点，$P\\propto r^6e^{-2r/3a_0}$，峰在 $n^2a_0=9a_0$。"
},
{
"id": "L05-030",
"lec": "L05",
"type": "pic",
"level": 1,
"q": "Which hydrogen states have a non-zero probability *density per unit volume* $|\\psi(\\mathbf r)|^2$ at the nucleus?",
"choices": [
"only the $1s$ state",
"all $s$ and $p$ states",
"all $s$ states ($\\ell=0$), for every $n$",
"all states with $n\\le2$"
],
"answer": 2,
"why": "$R\\propto r^\\ell$ is finite at $r=0$ only for $\\ell=0$, with $|\\psi_{n00}(0)|^2=Z^3/\\pi n^3a_0^3$. The *radial* density $r^2R^2$ vanishes at $r=0$ for all states.",
"zh": "仅 $\\ell=0$ 的 $s$ 态在核处密度非零，$\\propto1/n^3$。"
},
{
"id": "L05-031",
"lec": "L05",
"type": "pic",
"level": 1,
"q": "How many radial nodes (zeros of $R$ at $0<r<\\infty$) does the hydrogen $4p$ wave function have?",
"choices": [
"2",
"3",
"1",
"0"
],
"answer": 0,
"why": "$n'=n-\\ell-1=4-1-1=2$. The total number of nodes $n-1=3$ also includes the angular node ($\\ell=1$).",
"zh": "径向节点 $n'=n-\\ell-1=2$；总节点 $n-1=3$。"
},
{
"id": "L05-032",
"lec": "L05",
"type": "approx",
"level": 1,
"q": "For $|\\Omega|\\ll|\\Delta|$, the first correction in $\\Omega_{\\rm eff}-|\\Delta|$ is",
"choices": [
"$|\\Omega|^2/|\\Delta|$",
"$|\\Omega|/2$",
"$\\Delta^2/(2|\\Omega|)$",
"$|\\Omega|^2/(2|\\Delta|)$"
],
"answer": 3,
"why": "$\\sqrt{\\Delta^2+|\\Omega|^2}=|\\Delta|\\sqrt{1+|\\Omega|^2/\\Delta^2}\\approx|\\Delta|(1+\\frac{|\\Omega|^2}{2\\Delta^2})$. Half of this is the light shift $|\\Omega|^2/4|\\Delta|$ per level.",
"zh": "$\\sqrt{1+x}\\approx1+x/2$，得 $|\\Omega|^2/2|\\Delta|$。"
},
{
"id": "L05-033",
"lec": "L05",
"type": "approx",
"level": 2,
"q": "A laser with $\\Omega=2\\pi\\times10\\ \\mathrm{MHz}$ is detuned by $\\Delta=2\\pi\\times100\\ \\mathrm{MHz}$. The light shift $|\\Omega|^2/4\\Delta$ of a level, in frequency units $/2\\pi$, is about",
"choices": [
"$250\\ \\mathrm{kHz}$",
"$500\\ \\mathrm{kHz}$",
"$1\\ \\mathrm{MHz}$",
"$25\\ \\mathrm{kHz}$"
],
"answer": 0,
"why": "$\\frac{10^2}{4\\times100}\\ \\mathrm{MHz}=0.25\\ \\mathrm{MHz}$. $500$ kHz forgets the factor 2 in the denominator, $1$ MHz is $\\Omega^2/\\Delta$.",
"zh": "光频移 $\\Omega^2/4\\Delta$：$10^2/(4\\times100)=0.25\\ \\mathrm{MHz}$。"
},
{
"id": "L05-034",
"lec": "L05",
"type": "approx",
"level": 2,
"q": "Dropping the counter-rotating term (rotating-wave approximation) of an atom driven at $\\omega_L$ near resonance $\\omega_0$ is justified when",
"choices": [
"$|\\Omega|\\gg\\omega_L$ (very strong drive)",
"$|\\Delta|\\gg\\omega_L$ (far off resonance)",
"$|\\Omega|\\gg|\\Delta|$ only, for any $\\omega_L$",
"$|\\Delta|,|\\Omega|\\ll\\omega_L$; the dropped term oscillates at $2\\omega_L$"
],
"answer": 3,
"why": "In the rotating frame the neglected term averages out if it oscillates much faster than the dynamics ($2\\omega_L\\gg|\\Delta|,|\\Omega|$). It fails for drive strengths comparable to the optical frequency.",
"zh": "RWA 要求 $|\\Delta|,|\\Omega|\\ll\\omega_L$，丢掉以 $2\\omega_L$ 振荡的项。"
},
{
"id": "L05-035",
"lec": "L05",
"type": "approx",
"level": 2,
"q": "Ammonia in a weak field, $E_\\pm=\\mp\\frac\\hbar2\\sqrt{\\Omega^2+\\Delta^2}$ with $\\Delta=dE/\\hbar\\ll\\Omega$. The shift of each level is approximately",
"choices": [
"$\\hbar\\Delta/2$, linear in the field",
"$\\hbar\\Delta^2/(2\\Omega)$, quadratic in the field",
"$\\hbar\\Delta^2/(4\\Omega)$, quadratic in the field",
"$\\hbar\\Omega^2/(4\\Delta)$, inverse in the field"
],
"answer": 2,
"why": "$\\sqrt{\\Omega^2+\\Delta^2}\\approx\\Omega(1+\\frac{\\Delta^2}{2\\Omega^2})$, so the shift is $\\frac\\hbar2\\cdot\\frac{\\Delta^2}{2\\Omega}$. The linear Stark effect appears only for $|\\Delta|\\gg\\Omega$.",
"zh": "$|\\Delta|\\ll\\Omega$：位移 $\\hbar\\Delta^2/4\\Omega$，二次 Stark 效应。"
},
{
"id": "L05-036",
"lec": "L05",
"type": "approx",
"level": 3,
"q": "For $|\\Omega|\\ll|\\Delta|$ the eigenstate close to $|0\\rangle$ is $|0\\rangle$ plus an admixture of $|1\\rangle$ with amplitude approximately",
"choices": [
"$|\\Omega|/|\\Delta|$",
"$|\\Omega|/(2|\\Delta|)$",
"$|\\Omega|^2/(4\\Delta^2)$",
"$|\\Omega|/2$"
],
"answer": 1,
"why": "$\\tan\\theta\\approx|\\Omega|/\\Delta$ and the eigenstate has $\\sin\\frac\\theta2\\approx\\frac\\theta2\\approx\\frac{|\\Omega|}{2|\\Delta|}$. The admixed *population* is the square, $|\\Omega|^2/4\\Delta^2$.",
"zh": "$\\theta\\approx|\\Omega|/\\Delta$，振幅 $\\sin\\tfrac\\theta2\\approx|\\Omega|/2|\\Delta|$。"
},
{
"id": "L05-037",
"lec": "L05",
"type": "approx",
"level": 3,
"q": "The shift of the Rydberg constant between H and D comes from $\\mu=m_e(1-m_e/M+\\dots)$ with $m_e/M_p=5.4\\times10^{-4}$, $m_e/M_d=2.7\\times10^{-4}$. The relative H–D difference of the line frequencies is about",
"choices": [
"$5\\times10^{-4}$",
"$3\\times10^{-3}$",
"$3\\times10^{-5}$",
"$3\\times10^{-4}$"
],
"answer": 3,
"why": "$E\\propto\\mu$, so the relative difference is $m_e/M_p-m_e/M_d\\approx2.7\\times10^{-4}$ ($0.03\\%$), enough to discover deuterium. $5\\times10^{-4}$ is the H correction alone.",
"zh": "相对差 $m_e/M_p-m_e/M_d\\approx3\\times10^{-4}$（0.03%）。"
},
{
"id": "L05-038",
"lec": "L05",
"type": "approx",
"level": 2,
"q": "The leading relativistic correction to hydrogen-like levels has relative size $(Z\\alpha)^2$. For $Z=10$ it is about",
"choices": [
"$5\\times10^{-5}$",
"$7\\times10^{-2}$",
"$5\\times10^{-3}$",
"$5\\times10^{-4}$"
],
"answer": 2,
"why": "$Z\\alpha=10/137=0.073$, squared $=5.3\\times10^{-3}$. $5\\times10^{-5}$ forgets $Z$ ($\\alpha^2$), and $7\\times10^{-2}$ is $Z\\alpha$ unsquared. Non-relativistic theory fails only for $Z\\alpha\\sim1$.",
"zh": "相对论修正 $\\sim(Z\\alpha)^2=5\\times10^{-3}$。"
},
{
"id": "L05-039",
"lec": "L05",
"type": "approx",
"level": 2,
"q": "Replacing the reduced mass $\\mu$ by $m_e$ in the H$\\alpha$ line at $656.3\\ \\mathrm{nm}$ shifts its wavelength by about (use $m_e/M_p=1/1836$)",
"choices": [
"$0.36\\ \\mathrm{nm}$",
"$0.036\\ \\mathrm{nm}$",
"$3.6\\ \\mathrm{nm}$",
"$0.0036\\ \\mathrm{nm}$"
],
"answer": 0,
"why": "$\\lambda\\propto1/\\mu$, so the relative change is $m_e/M_p\\approx5.4\\times10^{-4}$: $656.3\\times5.4\\times10^{-4}\\ \\mathrm{nm}\\approx0.36\\ \\mathrm{nm}$, easily resolved by spectrometers.",
"zh": "$\\lambda\\propto1/\\mu$，相对变化 $5.4\\times10^{-4}$，约 $0.36\\ \\mathrm{nm}$。"
},
{
"id": "L05-040",
"lec": "L05",
"type": "approx",
"level": 3,
"q": "For $r\\ll a_0$ the probability to find the electron inside a small sphere of radius $r$ around the nucleus scales, for angular momentum $\\ell$, as",
"choices": [
"$r^{2\\ell+1}$",
"$r^{2\\ell+3}$",
"$r^{2\\ell+2}$",
"$r^{2\\ell}$"
],
"answer": 1,
"why": "$|R|^2\\propto r^{2\\ell}$ and the volume element gives $r^2\\,\\mathrm dr$, so $\\int_0^r r'^{2\\ell+2}\\mathrm dr'\\propto r^{2\\ell+3}$. For $s$: $r^3$, for $p$: $r^5$.",
"zh": "$|R|^2\\propto r^{2\\ell}$，体积元 $r^2dr$，故 $\\propto r^{2\\ell+3}$。"
},
{
"id": "L05-041",
"lec": "L05",
"type": "lab",
"level": 1,
"q": "A resonant laser pulse of variable length $t$ drives atoms from $|0\\rangle$; after each pulse the population in $|1\\rangle$ is read out. The oscillation frequency of this signal versus $t$ gives",
"choices": [
"the detuning $\\Delta$, since the laser frequency is fixed",
"$|\\Omega|$ (on resonance); the pulse length $t$ is the scanned knob",
"the excited-state lifetime",
"the light shift of the bare levels"
],
"answer": 1,
"why": "The time is set directly and $\\Omega$ (from laser intensity) is deduced from $P=\\sin^2(\\Omega t/2)$. Off resonance the frequency would be $\\Omega_{\\rm eff}$ instead.",
"zh": "扫脉冲时间 $t$，布居振荡频率给出 $|\\Omega|$（共振时）。"
},
{
"id": "L05-042",
"lec": "L05",
"type": "lab",
"level": 2,
"q": "A resonant $\\pi$ pulse of fixed length is applied. The laser power is doubled. Which statement is right?",
"choices": [
"the area becomes $2\\pi$ and the atom returns to $|0\\rangle$",
"the pulse area is unchanged, only the detuning changes",
"$\\Omega\\propto\\sqrt I$: area $\\sqrt2\\pi$ (over-rotation); other light shifts double",
"the area becomes $\\pi/\\sqrt2$ since $E\\propto\\sqrt I$"
],
"answer": 2,
"why": "Power is set directly, but $\\Omega\\propto E\\propto\\sqrt I$, so area $\\to\\sqrt2\\pi$. Intensity also shifts neighbouring levels (light shift $\\propto I$), a coupled knob.",
"zh": "$\\Omega\\propto\\sqrt I$，面积 $\\sqrt2\\pi$；光频移 $\\propto I$ 同变。"
},
{
"id": "L05-043",
"lec": "L05",
"type": "lab",
"level": 2,
"q": "In a Ramsey experiment (two short $\\pi/2$ pulses, free time $T$) the laser frequency is scanned. Doubling $T$ changes the signal by",
"choices": [
"doubling the fringe period",
"narrowing the envelope while keeping the fringe period",
"halving the fringe amplitude only",
"halving the fringe period; the pulse-limited envelope is unchanged"
],
"answer": 3,
"why": "Fringes are $\\cos^2(\\Delta T/2)$, period $1/T$ in frequency. The envelope is set by the pulse length, not by $T$.",
"zh": "条纹周期 $1/T$，$T$ 加倍周期减半；包络由脉冲长度定。"
},
{
"id": "L05-044",
"lec": "L05",
"type": "lab",
"level": 3,
"q": "Two neutral atoms in tweezers undergo the Rydberg CZ gate. Which condition must be ensured, and by which knob?",
"choices": [
"blockade shift $V\\gg\\hbar\\Omega$, set by the interatomic distance",
"blockade shift $V\\ll\\hbar\\Omega$, set by the laser power",
"$V=0$, by placing the atoms far apart",
"$V\\gg\\hbar\\Omega$, set by the laser detuning"
],
"answer": 0,
"why": "The $|rr\\rangle$ level must be shifted by much more than the Rabi frequency. $V(R)$ falls steeply with the separation, which the experimenter sets via the tweezer positions; the detuning is not the knob.",
"zh": "需 $V\\gg\\hbar\\Omega$，用原子间距调 $V$。"
},
{
"id": "L05-045",
"lec": "L05",
"type": "lab",
"level": 3,
"q": "For rapid adiabatic passage the laser chirp rate $|\\dot\\Delta|$ is fixed, and the failure probability is $e^{-x}$ with $x=\\pi\\Omega^2/2|\\dot\\Delta|$. Doubling the peak Rabi frequency changes the failure probability to",
"choices": [
"$e^{-2x}$",
"$e^{-x}/4$",
"$e^{-4x}$",
"$e^{-x/4}$"
],
"answer": 2,
"why": "$x\\propto\\Omega^2$, so doubling $\\Omega$ gives $4x$. $\\Omega$ is set by intensity, the chirp by the frequency-sweep generator: independent knobs.",
"zh": "$x\\propto\\Omega^2$，$\\Omega$ 加倍则 $x\\to4x$。"
},
{
"id": "L05-046",
"lec": "L05",
"type": "lab",
"level": 2,
"q": "For Doppler-free spectroscopy of the hydrogen $1s\\to2s$ transition (excitation energy $10.2\\ \\mathrm{eV}$) with two photons from one laser, the laser wavelength must be about",
"choices": [
"$121.6\\ \\mathrm{nm}$",
"$486\\ \\mathrm{nm}$",
"$61\\ \\mathrm{nm}$",
"$243\\ \\mathrm{nm}$"
],
"answer": 3,
"why": "Each photon carries $5.1\\ \\mathrm{eV}$: $\\lambda=1240/5.1\\ \\mathrm{nm}=243\\ \\mathrm{nm}$. $121.6$ nm is the one-photon Lyman-$\\alpha$ wavelength.",
"zh": "两光子 $2h\\nu=10.2\\ \\mathrm{eV}$，$\\lambda\\approx243\\ \\mathrm{nm}$。"
},
{
"id": "L05-047",
"lec": "L05",
"type": "lab",
"level": 2,
"q": "Balmer wavelengths $\\lambda_n$ of a hydrogen discharge lamp are measured with a grating. Plotting $1/\\lambda_n$ against $1/n^2$ ($n=3,4,\\dots$) with $R=\\mathrm{Ry}/hc$ gives",
"choices": [
"a straight line with slope $-R$ and intercept $R/4$",
"a straight line with slope $+R$ and intercept $R/4$",
"a straight line with slope $-R$ and intercept $R/9$",
"a straight line with slope $-R/4$ and intercept $R$"
],
"answer": 0,
"why": "$1/\\lambda=R(\\frac14-\\frac1{n^2})$. The grating angle is the knob, the wavelengths the readout, and the slope gives the Rydberg constant.",
"zh": "$1/\\lambda=R(\\tfrac14-1/n^2)$，斜率 $-R$，截距 $R/4$。"
},
{
"id": "L05-048",
"lec": "L05",
"type": "unit",
"level": 2,
"q": "A $\\pi$ pulse with Rabi frequency $\\Omega=2\\pi\\times5\\ \\mathrm{MHz}$ lasts closest to",
"choices": [
"$200\\ \\mathrm{ns}$",
"$100\\ \\mathrm{ns}$",
"$630\\ \\mathrm{ns}$",
"$31\\ \\mathrm{ns}$"
],
"answer": 1,
"why": "$t=\\pi/\\Omega=1/(2\\times5\\ \\mathrm{MHz})=100\\ \\mathrm{ns}$. $630$ ns uses $\\Omega=5\\times10^6\\ \\mathrm s^{-1}$ (mixing $\\nu$ and $\\omega$); $200$ ns is a $2\\pi$ pulse.",
"zh": "$t=\\pi/\\Omega=1/(2\\nu_R)=100\\ \\mathrm{ns}$。"
},
{
"id": "L05-049",
"lec": "L05",
"type": "unit",
"level": 1,
"q": "The energy of a Lyman-$\\alpha$ photon ($n=2\\to1$ in hydrogen) is closest to",
"choices": [
"$13.6\\ \\mathrm{eV}$",
"$10.2\\ \\mathrm{eV}$",
"$3.4\\ \\mathrm{eV}$",
"$1.9\\ \\mathrm{eV}$"
],
"answer": 1,
"why": "$\\mathrm{Ry}(1-\\frac14)=10.2\\ \\mathrm{eV}$ ($\\lambda=121.6\\ \\mathrm{nm}$). $1.9\\ \\mathrm{eV}$ is H$\\alpha$ (Balmer).",
"zh": "$h\\nu=\\mathrm{Ry}(1-\\tfrac14)=10.2\\ \\mathrm{eV}$。"
},
{
"id": "L05-050",
"lec": "L05",
"type": "unit",
"level": 2,
"q": "The speed of the electron in the hydrogen $1s$ state, the atomic unit of velocity $\\alpha c$, is closest to",
"choices": [
"$3\\times10^{7}\\ \\mathrm{m/s}$",
"$2\\times10^{5}\\ \\mathrm{m/s}$",
"$2\\times10^{4}\\ \\mathrm{m/s}$",
"$2\\times10^{6}\\ \\mathrm{m/s}$"
],
"answer": 3,
"why": "$\\alpha c=3\\times10^8/137\\ \\mathrm{m/s}\\approx2.2\\times10^6\\ \\mathrm{m/s}$, so $v/c\\approx1/137$: a non-relativistic problem with relative corrections of order $\\alpha^2$.",
"zh": "原子单位速度 $\\alpha c\\approx2.2\\times10^6\\ \\mathrm{m/s}$。"
},
{
"id": "L05-051",
"lec": "L05",
"type": "unit",
"level": 2,
"q": "A Rydberg atom with $n=50$ has an orbit radius of order",
"choices": [
"$130\\ \\mathrm{nm}$",
"$26\\ \\mathrm{nm}$",
"$1.3\\ \\mu\\mathrm m$",
"$5\\ \\mathrm{nm}$"
],
"answer": 0,
"why": "$\\langle r\\rangle\\sim n^2a_0=2500\\times0.53\\ \\text{Å}=132\\ \\mathrm{nm}$. $26$ nm is $na_0$; the huge size gives huge dipole moments and strong Rydberg interactions.",
"zh": "尺寸 $\\sim n^2a_0=2500a_0\\approx130\\ \\mathrm{nm}$。"
},
{
"id": "L06-001",
"lec": "L06",
"type": "term",
"level": 1,
"q": "Which expression is the second-order energy shift $E_n^{(2)}$ of a non-degenerate level (with $W_{kn}=\\langle k^{(0)}|W|n^{(0)}\\rangle$)?",
"choices": [
"$\\sum_{k\\ne n}\\dfrac{|W_{kn}|^2}{E_k^{(0)}-E_n^{(0)}}$",
"$\\sum_{k\\ne n}\\dfrac{W_{kn}}{E_n^{(0)}-E_k^{(0)}}$",
"$\\sum_{k\\ne n}\\dfrac{|W_{kn}|}{\\left(E_n^{(0)}-E_k^{(0)}\\right)^2}$",
"$\\sum_{k\\ne n}\\dfrac{|W_{kn}|^2}{E_n^{(0)}-E_k^{(0)}}$"
],
"answer": 3,
"why": "The squared matrix element over the energy denominator $E_n-E_k$: levels above push $E_n$ down, levels below push it up. The sign-reversed option is the classic error.",
"zh": "二阶：$\\sum|W_{kn}|^2/(E_n^{(0)}-E_k^{(0)})$，上方能级使其下移。"
},
{
"id": "L06-002",
"lec": "L06",
"type": "term",
"level": 1,
"q": "The *variational principle* states that for every normalised trial state $|\\psi\\rangle$",
"choices": [
"$\\langle\\psi|H|\\psi\\rangle\\le E_0$",
"$\\langle\\psi|H|\\psi\\rangle=E_0$ if $|\\psi\\rangle$ is smooth",
"$\\langle\\psi|H|\\psi\\rangle\\ge E_0$, the ground-state energy",
"$\\langle\\psi|H|\\psi\\rangle\\ge E_n$ for every level $n$"
],
"answer": 2,
"why": "Expanding $\\psi$ in eigenstates, every term has energy $\\ge E_0$. Hence the minimum over a trial family is an upper bound on $E_0$.",
"zh": "变分原理：$\\langle H\\rangle\\ge E_0$，试探态给出基态能量上界。"
},
{
"id": "L06-003",
"lec": "L06",
"type": "term",
"level": 2,
"q": "Fermi's golden rule for the transition rate into a continuum of final states with density $\\rho(E_f)$ reads",
"choices": [
"$\\Gamma=\\dfrac{2\\pi}{\\hbar}\\,|W_{fi}|\\,\\rho(E_f)$",
"$\\Gamma=\\dfrac{2\\pi}{\\hbar}\\,|W_{fi}|^2\\,\\rho(E_f)$",
"$\\Gamma=\\dfrac{1}{\\hbar}\\,|W_{fi}|^2\\,\\rho(E_f)$",
"$\\Gamma=\\dfrac{2\\pi}{\\hbar}\\,|W_{fi}|^2\\,/\\rho(E_f)$"
],
"answer": 1,
"why": "Rate $\\propto$ squared matrix element times the density of final states, with the prefactor $2\\pi/\\hbar$. A larger density gives a larger rate, not a smaller one.",
"zh": "黄金规则：$\\Gamma=\\tfrac{2\\pi}\\hbar|W_{fi}|^2\\rho(E_f)$。"
},
{
"id": "L06-004",
"lec": "L06",
"type": "term",
"level": 1,
"q": "A Hamiltonian is switched in a time much shorter than $\\hbar/\\Delta E$, so the state has no time to change and is then expanded in the new eigenbasis. This is the",
"choices": [
"sudden approximation",
"adiabatic approximation",
"variational method",
"degenerate perturbation theory"
],
"answer": 0,
"why": "Sudden: $|\\psi\\rangle$ is unchanged and the populations are $|\\langle m_{\\rm new}|\\psi\\rangle|^2$ (trap release, $\\beta$ decay). Adiabatic is the opposite limit of slow change.",
"zh": "突然近似：态不变，向新本征基展开。"
},
{
"id": "L06-005",
"lec": "L06",
"type": "term",
"level": 1,
"q": "The energy shift $\\Delta E=-\\frac12\\alpha E^2$ of a non-degenerate state in an electric field $E$ is called the",
"choices": [
"linear Stark effect",
"quadratic Stark effect, with polarisability $\\alpha$",
"Zeeman effect",
"Lamb shift"
],
"answer": 1,
"why": "Second-order shift quadratic in $E$, since $\\langle\\mathbf d\\rangle=0$ at first order by parity. Example: the charged oscillator with $\\alpha=q^2/m\\omega^2$.",
"zh": "$-\\tfrac12\\alpha E^2$：二次 Stark 效应，$\\alpha$ 为极化率。"
},
{
"id": "L06-006",
"lec": "L06",
"type": "term",
"level": 2,
"q": "In degenerate perturbation theory the *good* zeroth-order states are",
"choices": [
"any orthonormal basis of the degenerate subspace",
"eigenvectors of $H_0+W$ on the whole Hilbert space",
"eigenvectors of the $g\\times g$ matrix $W_{ij}$ in the degenerate subspace",
"the states $|k^{(0)}\\rangle$ with $k\\ne n$"
],
"answer": 2,
"why": "$W$ must be diagonal in the chosen basis, otherwise the denominators $E_n-E_k$ vanish. Its eigenvalues are the first-order shifts. A commuting operator ($\\mathbf J^2$) gives them for free.",
"zh": "好态是简并子空间内 $W_{ij}$ 的本征矢，本征值即一阶位移。"
},
{
"id": "L06-007",
"lec": "L06",
"type": "calc",
"level": 1,
"q": "A level $E_1=0$ is coupled with $|V|=1$ to a level $E_2=10$ (arbitrary common units). To second order the shift of $E_1$ is",
"choices": [
"$+0.1$",
"$-1$",
"$-0.01$",
"$-0.1$"
],
"answer": 3,
"why": "$E_1^{(2)}=|V|^2/(E_1-E_2)=1/(0-10)=-0.1$: the lower level is pushed *down*. $-0.01$ would be $|V|^2/(E_2-E_1)^2$.",
"zh": "$E_1^{(2)}=|V|^2/(E_1-E_2)=-0.1$。"
},
{
"id": "L06-008",
"lec": "L06",
"type": "calc",
"level": 2,
"q": "A two-fold degenerate level is perturbed by $W=\\begin{pmatrix}0&w\\\\w^*&0\\end{pmatrix}$ with $|w|=3$. The first-order shifts are",
"choices": [
"$+3$ and $-3$",
"$0$ and $0$",
"$+9$ and $-9$",
"$+3$ and $0$"
],
"answer": 0,
"why": "The eigenvalues of the $2\\times2$ matrix are $\\pm|w|$: linear in the perturbation. Zero (the diagonal elements) is the non-degenerate-PT answer, which is wrong here.",
"zh": "矩阵本征值 $\\pm|w|=\\pm3$，对微扰是线性的。"
},
{
"id": "L06-009",
"lec": "L06",
"type": "calc",
"level": 1,
"q": "A charged oscillator, $H_0=\\frac{p^2}{2m}+\\frac12m\\omega^2x^2$, is perturbed by $W=-qEx$. The first-order shift of level $n$ is",
"choices": [
"$0$",
"$-qE\\,\\ell_0/\\sqrt2$",
"$-q^2E^2/(2m\\omega^2)$",
"$-qE\\,\\ell_0\\sqrt n$"
],
"answer": 0,
"why": "$\\langle n|x|n\\rangle=0$ (parity: $x$ is odd), so the first order vanishes; the second-order shift $-q^2E^2/2m\\omega^2$ is the first non-zero result.",
"zh": "$\\langle n|x|n\\rangle=0$（奇宇称），一阶位移为零。"
},
{
"id": "L06-010",
"lec": "L06",
"type": "calc",
"level": 1,
"q": "The exact shift of the charged oscillator is $-q^2E^2/(2m\\omega^2)$. If the field is doubled, the shift becomes",
"choices": [
"twice as large",
"four times as large",
"unchanged",
"half as large"
],
"answer": 1,
"why": "The shift is quadratic in $E$, $\\Delta E=-\\frac12\\alpha E^2$ with $\\alpha=q^2/m\\omega^2$, so doubling $E$ gives a factor 4.",
"zh": "$\\Delta E\\propto E^2$，场加倍则位移变为 4 倍。"
},
{
"id": "L06-011",
"lec": "L06",
"type": "calc",
"level": 2,
"q": "For the Gaussian trial function of hydrogen (atomic units), the energy at the optimum $\\beta$ has $\\langle V\\rangle/\\langle T\\rangle=$",
"choices": [
"$-1$",
"$-1/2$",
"$-2$",
"$-3/2$"
],
"answer": 2,
"why": "At the minimum $\\langle T\\rangle=\\frac32\\beta=\\frac4{3\\pi}$ and $\\langle V\\rangle=-2\\sqrt{2\\beta/\\pi}=-\\frac8{3\\pi}$; the ratio $-2$ is the virial theorem for $1/r$, which a good variational minimum satisfies.",
"zh": "$\\langle T\\rangle=4/3\\pi$，$\\langle V\\rangle=-8/3\\pi$，比值 $-2$（位力定理）。"
},
{
"id": "L06-012",
"lec": "L06",
"type": "calc",
"level": 2,
"q": "Helium with trial function $e^{-Z_{\\rm eff}(r_1+r_2)}$ gives $Z_{\\rm eff}=27/16$ at the minimum. The screening of the nuclear charge $Z=2$ by the other electron is",
"choices": [
"$27/16$",
"$11/16$",
"$1/2$",
"$5/16$"
],
"answer": 3,
"why": "Screening $=Z-Z_{\\rm eff}=2-\\frac{27}{16}=\\frac5{16}$, so each electron sees a charge reduced by about $0.31$.",
"zh": "屏蔽量 $Z-Z_{\\rm eff}=5/16$。"
},
{
"id": "L06-013",
"lec": "L06",
"type": "calc",
"level": 3,
"q": "A trial energy has the form $E(\\beta)=a\\beta-b\\sqrt\\beta$ with $a,b>0$. Its minimum value is",
"choices": [
"$-b^2/(2a)$",
"$-b^2/a$",
"$-b^2/(8a)$",
"$-b^2/(4a)$"
],
"answer": 3,
"why": "$E'=a-b/(2\\sqrt\\beta)=0$ gives $\\sqrt\\beta=b/2a$, and $E=\\frac{b^2}{4a}-\\frac{b^2}{2a}=-\\frac{b^2}{4a}$. For $a=\\frac32$, $b=2\\sqrt{2/\\pi}$ this is $-4/3\\pi$.",
"zh": "令 $E'=0$：$\\sqrt\\beta=b/2a$，$E_{\\min}=-b^2/4a$。"
},
{
"id": "L06-014",
"lec": "L06",
"type": "pic",
"level": 2,
"q": "Exact eigenenergies of $\\begin{pmatrix}E_1&V\\\\V&E_2\\end{pmatrix}$ plotted against $|V|$ (starting at $0$) look like",
"choices": [
"two levels that approach each other and cross",
"two levels that repel: parabolic bending apart at small $|V|$, matching second-order PT",
"two levels that diverge linearly from the start",
"two levels that stay at $E_1,E_2$ for all $|V|$"
],
"answer": 1,
"why": "The shifts $\\mp|V|^2/(E_2-E_1)$ are quadratic and push the levels apart (level repulsion); perturbation theory fails when $|V|\\sim|E_2-E_1|$.",
"zh": "能级排斥：小 $|V|$ 时二次弯曲，与二阶微扰一致。"
},
{
"id": "L06-015",
"lec": "L06",
"type": "pic",
"level": 2,
"q": "Plot the energy shift versus perturbation strength $\\lambda$ for (i) a degenerate pair coupled by an off-diagonal $W$, (ii) a non-degenerate level with $W_{nn}=0$. The curves are",
"choices": [
"(i) two straight lines splitting linearly; (ii) a parabola bending away",
"(i) a parabola; (ii) two straight lines",
"(i) and (ii) both straight lines",
"(i) and (ii) both parabolas"
],
"answer": 0,
"why": "Degenerate PT diagonalises $W$, giving shifts $\\pm|w|\\lambda$ (linear). A non-degenerate level with $W_{nn}=0$ first shifts at order $\\lambda^2$.",
"zh": "简并对线性劈裂；非简并（$W_{nn}=0$）是抛物线。"
},
{
"id": "L06-016",
"lec": "L06",
"type": "pic",
"level": 1,
"q": "Trial energy $E(\\beta)=\\langle\\psi_\\beta|H|\\psi_\\beta\\rangle$ plotted against $\\beta$, with the exact ground-state energy $E_0$ as a dashed line, looks like",
"choices": [
"a curve with a minimum below the dashed line",
"a curve with a maximum above the dashed line",
"a curve with a minimum above the dashed line",
"a curve that crosses the dashed line"
],
"answer": 2,
"why": "$E(\\beta)\\ge E_0$ for all $\\beta$. The curve touches $E_0$ only if the trial family contains the exact ground state.",
"zh": "$E(\\beta)$ 的极小值位于 $E_0$ 虚线之上。"
},
{
"id": "L06-017",
"lec": "L06",
"type": "pic",
"level": 2,
"q": "The ground state of a system with definite parity is placed in a weak electric field. The energy versus field $E$ looks like",
"choices": [
"a V shape (linear in $|E|$)",
"an upward-opening parabola",
"a downward-opening parabola, $-\\frac12\\alpha E^2$",
"a straight line through the origin"
],
"answer": 2,
"why": "The first-order shift vanishes because $\\langle\\mathbf d\\cdot\\mathbf E\\rangle=0$ for a state of definite parity. At second order the ground state is always pushed down.",
"zh": "宇称确定的基态：一阶为零，二阶向下的抛物线。"
},
{
"id": "L06-018",
"lec": "L06",
"type": "pic",
"level": 2,
"q": "The Hamiltonian is switched suddenly from $H_i$ to $H_f$. Which picture is correct?",
"choices": [
"the state follows the $n$-th instantaneous eigenstate with probability 1",
"the state is unchanged; populations $|\\langle m_f|n_i\\rangle|^2$ in the new eigenstates",
"the state jumps to the ground state of $H_f$",
"the state decays into the lowest eigenstate of $H_f$"
],
"answer": 1,
"why": "Sudden means no time to evolve: project the old state on the new eigenbasis. Following the eigenstate is the adiabatic limit.",
"zh": "突然切换：态不变，按新本征态展开；跟随本征态是绝热。"
},
{
"id": "L06-019",
"lec": "L06",
"type": "approx",
"level": 1,
"q": "Non-degenerate perturbation theory for level $n$ is controlled by which condition?",
"choices": [
"$|W_{kn}|\\ll|E_n^{(0)}-E_k^{(0)}|$ for all levels $k$ coupled to $n$",
"$|W_{nn}|\\ll|E_n^{(0)}|$ for the level $n$ only",
"$W\\ll k_BT$",
"the levels $E_k^{(0)}$ are equally spaced"
],
"answer": 0,
"why": "The expansion parameter is the ratio of coupling to energy gap; a near-degenerate level with $|W_{kn}|\\gtrsim|E_n-E_k|$ breaks it. Absolute size of $W$ alone does not matter.",
"zh": "条件：耦合远小于能隙，$|W_{kn}|\\ll|E_n-E_k|$。"
},
{
"id": "L06-020",
"lec": "L06",
"type": "approx",
"level": 1,
"q": "For $H=\\begin{pmatrix}E_1&V\\\\V^*&E_2\\end{pmatrix}$ with $E_2>E_1$ and $|V|\\ll E_2-E_1$, the lower level to second order is",
"choices": [
"$E_1+\\dfrac{|V|^2}{E_2-E_1}$",
"$E_1-\\dfrac{|V|}{E_2-E_1}$",
"$E_1-\\dfrac{|V|^2}{E_2+E_1}$",
"$E_1-\\dfrac{|V|^2}{E_2-E_1}$"
],
"answer": 3,
"why": "Expanding $\\frac{E_1+E_2}2-\\sqrt{(\\frac{E_2-E_1}2)^2+|V|^2}$ gives a downward shift quadratic in $V$: level repulsion.",
"zh": "下能级 $E_1-|V|^2/(E_2-E_1)$，向下排斥。"
},
{
"id": "L06-021",
"lec": "L06",
"type": "approx",
"level": 3,
"q": "The exact splitting is $2\\sqrt{a^2+V^2}$ with $a=(E_2-E_1)/2$. For $|V|\\ll a$ it is $2a+V^2/a+$ (next term):",
"choices": [
"$-V^4/(8a^3)$",
"$+V^4/(4a^3)$",
"$-V^4/(4a^3)$",
"$-V^4/(2a^3)$"
],
"answer": 2,
"why": "$\\sqrt{1+x}=1+\\frac x2-\\frac{x^2}8$ with $x=V^2/a^2$ gives $2a(1+\\frac{V^2}{2a^2}-\\frac{V^4}{8a^4})$: the next term is $-V^4/4a^3$, so the second-order result slightly overestimates the splitting.",
"zh": "$\\sqrt{1+x}=1+x/2-x^2/8$，下一项 $-V^4/4a^3$。"
},
{
"id": "L06-022",
"lec": "L06",
"type": "approx",
"level": 2,
"q": "Hydrogen $n=2$ is treated in a weak electric field with *non-degenerate* perturbation theory for $W=eEz$. Which prediction is lost?",
"choices": [
"the quadratic Stark shift of the $1s$ ground state",
"the linear Stark splitting from mixing of $2s$ and $2p$",
"the dipole selection rule $\\Delta m=0$",
"the energy $E_n=-\\mathrm{Ry}/n^2$ of the unperturbed levels"
],
"answer": 1,
"why": "$2s$ and $2p$ are degenerate and of opposite parity, so $\\langle2s|z|2p_0\\rangle\\ne0$ and the correct treatment diagonalises $W$ in the subspace, giving shifts $\\propto E$. Non-degenerate PT has vanishing denominators there.",
"zh": "$2s,2p$ 简并且宇称相反，丢掉的是线性 Stark 劈裂。"
},
{
"id": "L06-023",
"lec": "L06",
"type": "approx",
"level": 2,
"q": "For $W\\propto\\mathbf L\\cdot\\mathbf S$ on the hydrogen $n=2$ level, which method is both correct and simplest?",
"choices": [
"non-degenerate PT in the product basis $|\\ell m_\\ell m_s\\rangle$",
"the variational method with a Gaussian trial function",
"the sudden approximation",
"degenerate PT in the basis $|n\\ell jm_j\\rangle$, where $W$ is diagonal"
],
"answer": 3,
"why": "The level is degenerate, so one must diagonalise $W$ inside it. $\\mathbf J^2$ commutes with $H_0$ and $W$ and splits the subspace, so $|j,m_j\\rangle$ is the good basis; $\\mathbf L\\cdot\\mathbf S$ is not diagonal in the product basis.",
"zh": "简并子空间里用 $\\mathbf J^2$ 的本征基 $|n\\ell jm_j\\rangle$，$W$ 已对角。"
},
{
"id": "L06-024",
"lec": "L06",
"type": "approx",
"level": 3,
"q": "A trial wavefunction deviates from the exact ground state by a relative error $\\epsilon\\ll1$. The error of the variational energy scales as",
"choices": [
"$\\epsilon^2$",
"$\\epsilon$",
"$\\sqrt\\epsilon$",
"$\\epsilon^3$"
],
"answer": 0,
"why": "$E(\\psi)-E_0=\\sum_{k\\ne0}|c_k|^2(E_k-E_0)$ with $c_k\\sim\\epsilon$, so the energy error is *second order* in the state error. The state is much less accurate than the energy.",
"zh": "能量误差是波函数误差的二阶：$\\epsilon^2$。"
},
{
"id": "L06-025",
"lec": "L06",
"type": "approx",
"level": 2,
"q": "A harmonic trap of $\\omega=2\\pi\\times1\\ \\mathrm{kHz}$ is switched off in a time $\\tau$. Which description is right?",
"choices": [
"$\\tau=10\\ \\mu\\mathrm s$: adiabatic",
"$\\tau=10\\ \\mathrm{ms}$: sudden",
"$\\tau=1\\ \\mathrm{ms}$: sudden, since $\\tau\\ll1\\ \\mathrm s$",
"$\\tau=10\\ \\mu\\mathrm s$: sudden, since $\\tau\\ll1/\\omega\\approx160\\ \\mu\\mathrm s$"
],
"answer": 3,
"why": "Sudden requires $\\tau\\ll\\hbar/\\Delta E=1/\\omega=160\\ \\mu\\mathrm s$ (the level spacing is $\\hbar\\omega$). $1\\ \\mathrm{ms}$ is already longer than $1/\\omega$.",
"zh": "突然条件 $\\tau\\ll1/\\omega\\approx160\\ \\mu\\mathrm s$。"
},
{
"id": "L06-026",
"lec": "L06",
"type": "approx",
"level": 3,
"q": "A two-level system with constant coupling $\\Omega$ is swept through its avoided crossing, $\\Delta=\\dot\\Delta\\,t$. Where must the adiabatic condition be checked, and what does it give?",
"choices": [
"at large $|\\Delta|$: $|\\dot\\Delta|\\ll2\\Delta^2$",
"at $\\Delta=0$: $|\\dot\\Delta|\\ll\\Omega$",
"at $\\Delta=0$ (minimum gap): $|\\dot\\Delta|\\ll2\\Omega^2$",
"it is equally restrictive at every time"
],
"answer": 2,
"why": "The left side $\\Omega|\\dot\\Delta|/(\\Omega^2+\\Delta^2)$ is largest at $\\Delta=0$ while the gap is smallest. Dimensions: $\\dot\\Delta$ and $\\Omega^2$ both have units $\\mathrm s^{-2}$.",
"zh": "最苛刻处在最小能隙 $\\Delta=0$：$|\\dot\\Delta|\\ll2\\Omega^2$。"
},
{
"id": "L06-027",
"lec": "L06",
"type": "approx",
"level": 2,
"q": "The ground state is coupled by the same matrix element $V$ to two excited levels at $E_0+1$ and $E_0+4$ (units where $V$ and the gaps are dimensionless). The second-order shift is",
"choices": [
"$-5\\,V^2$",
"$-1.25\\,V^2$",
"$-0.8\\,V^2$",
"$+1.25\\,V^2$"
],
"answer": 1,
"why": "$E_0^{(2)}=-V^2(\\frac11+\\frac14)=-1.25V^2$. Adding the gaps (5) is wrong; each level contributes $1/\\text{gap}$, so the nearest level dominates. Levels above push a ground state down.",
"zh": "$-V^2(1/1+1/4)=-1.25V^2$，近的能级贡献大。"
},
{
"id": "L06-028",
"lec": "L06",
"type": "approx",
"level": 3,
"q": "Fermi's golden rule $\\Gamma=2\\pi|W_{fi}|^2\\rho/\\hbar$ is applicable when",
"choices": [
"weak coupling to a quasi-continuum of final states with density $\\rho$",
"two isolated discrete levels are strongly coupled",
"the perturbation is switched on suddenly, whatever its size",
"the final level is discrete and exactly degenerate with the initial one"
],
"answer": 0,
"why": "It comes from first-order time-dependent PT, $|c_f|\\ll1$, summed over a continuum. For two discrete strongly coupled levels the dynamics is Rabi oscillation instead.",
"zh": "黄金规则：弱耦合、末态是准连续谱；离散强耦合则是 Rabi 振荡。"
},
{
"id": "L06-029",
"lec": "L06",
"type": "approx",
"level": 3,
"q": "Second-order PT gives $-q^2E^2/(2m\\omega^2)$ for $H=\\frac{p^2}{2m}+\\frac12m\\omega^2x^2-qEx$. Compared with the exact solution (completing the square),",
"choices": [
"the exact result has an extra term $\\propto E^4$",
"it is accurate only for $n=0$",
"it is accurate only for $qE\\ell_0\\ll\\hbar\\omega$, with $E^4$ terms otherwise",
"it is exact: all higher orders vanish for this quadratic Hamiltonian"
],
"answer": 3,
"why": "Completing the square gives exactly $-q^2E^2/2m\\omega^2$ for every level, independent of $n$ (the two neighbouring-level contributions $n/\\hbar\\omega-(n+1)/\\hbar\\omega$ do not depend on $n$ in the end).",
"zh": "配方得精确解 $-q^2E^2/2m\\omega^2$，高阶全为零，与 $n$ 无关。"
},
{
"id": "L06-030",
"lec": "L06",
"type": "approx",
"level": 3,
"q": "The light shift $\\hbar|\\Omega|^2/4\\Delta$ equals second-order PT, $V^2/(E_2-E_1)$, with",
"choices": [
"$V=\\hbar|\\Omega|$ and $E_2-E_1=\\hbar|\\Delta|$",
"$V=\\hbar|\\Omega|/2$ and $E_2-E_1=\\hbar|\\Delta|/2$",
"$V=\\hbar|\\Omega|/2$ and $E_2-E_1=\\hbar|\\Delta|$",
"$V=\\hbar|\\Omega|$ and $E_2-E_1=2\\hbar|\\Delta|$"
],
"answer": 2,
"why": "In $H=\\frac\\hbar2\\begin{pmatrix}\\Delta&\\Omega\\\\\\Omega^*&-\\Delta\\end{pmatrix}$ the diagonal gap is $\\hbar\\Delta$ and the off-diagonal element $\\hbar\\Omega/2$: $\\frac{\\hbar^2|\\Omega|^2/4}{\\hbar\\Delta}=\\frac{\\hbar|\\Omega|^2}{4\\Delta}$.",
"zh": "$V=\\hbar\\Omega/2$，间隔 $\\hbar\\Delta$，故 $V^2/\\text{gap}=\\hbar\\Omega^2/4\\Delta$。"
},
{
"id": "L06-031",
"lec": "L06",
"type": "lab",
"level": 3,
"q": "An electric field $E$ (set by a voltage) is applied and a spectral line shift is measured. On a log–log plot the slope is 2 for one line and 1 for another. Which interpretation fits?",
"choices": [
"slope 2: degenerate level; slope 1: non-degenerate level",
"slope 2: non-degenerate level; slope 1: degenerate opposite-parity mixing",
"slope 1 for every atomic level, slope 2 only for Rydberg states",
"slope 2: first-order shift; slope 1: second-order shift"
],
"answer": 1,
"why": "A non-degenerate level of definite parity has no first-order shift and shifts as $E^2$. Degenerate $2s/2p$ in hydrogen mix with $\\pm|w|\\propto E$. The voltage is set directly; the line shift is the consequence.",
"zh": "斜率 2：非简并（二次 Stark）；斜率 1：简并混合（线性 Stark）。"
},
{
"id": "L06-032",
"lec": "L06",
"type": "lab",
"level": 3,
"q": "A cold-atom cloud in a harmonic trap is released *suddenly*, then imaged after a long time of flight $t$. Which setting and readout give the initial momentum width $\\sigma_p$?",
"choices": [
"$\\tau\\ll1/\\omega$; cloud width after long expansion, $\\sigma_p=m\\sigma_x/t$",
"$\\tau\\gg1/\\omega$; cloud width after long expansion",
"$\\tau\\ll1/\\omega$; in-trap cloud size at $t=0$",
"$\\tau\\gg1/\\omega$; in-trap cloud size at $t=0$"
],
"answer": 0,
"why": "Sudden release freezes the state, which is expanded in free-space momentum states; after long expansion position maps onto initial momentum, $x=pt/m$. A slow release would convert the trap energy adiabatically instead.",
"zh": "突然释放（$\\tau\\ll1/\\omega$）后飞行时间成像，宽度给出 $\\sigma_p$。"
},
{
"id": "L06-033",
"lec": "L06",
"type": "lab",
"level": 2,
"q": "A far-detuned laser of fixed intensity shifts an atomic transition by $|\\Omega|^2/4\\Delta$ (with $|\\Omega|^2\\propto I$). Doubling the detuning $\\Delta$ at fixed intensity changes the shift by",
"choices": [
"a factor $2$",
"a factor $1/4$",
"a factor $4$",
"a factor $1/2$"
],
"answer": 3,
"why": "The shift is $\\propto I/\\Delta$: the detuning (set directly by the laser frequency) enters linearly in the denominator, while the intensity enters linearly in the numerator.",
"zh": "光频移 $\\propto I/\\Delta$，$\\Delta$ 加倍则减半。"
},
{
"id": "L06-034",
"lec": "L06",
"type": "unit",
"level": 2,
"q": "The Gaussian variational result for hydrogen, $E=-4/(3\\pi)$ Hartree, is closest to",
"choices": [
"$-11.5\\ \\mathrm{eV}$",
"$-5.8\\ \\mathrm{eV}$",
"$-13.6\\ \\mathrm{eV}$",
"$-23.1\\ \\mathrm{eV}$"
],
"answer": 0,
"why": "$0.424\\times27.2\\ \\mathrm{eV}=11.5\\ \\mathrm{eV}$, above (less negative than) the exact $-13.6\\ \\mathrm{eV}$. $-5.8\\ \\mathrm{eV}$ wrongly uses the Rydberg as unit.",
"zh": "$0.424\\,E_h=11.5\\ \\mathrm{eV}$，高于精确值 $-13.6\\ \\mathrm{eV}$。"
},
{
"id": "L06-035",
"lec": "L06",
"type": "unit",
"level": 1,
"q": "For $\\omega=2\\pi\\times1\\ \\mathrm{kHz}$, the time scale $1/\\omega$ below which a release is sudden is closest to",
"choices": [
"$1\\ \\mathrm{ms}$",
"$160\\ \\mu\\mathrm s$",
"$6.3\\ \\mathrm{ms}$",
"$16\\ \\mu\\mathrm s$"
],
"answer": 1,
"why": "$1/\\omega=1/(2\\pi\\times10^3\\ \\mathrm s^{-1})=159\\ \\mu\\mathrm s$. $1$ ms is the oscillation period $T=2\\pi/\\omega$; $6.3$ ms would be $2\\pi T$.",
"zh": "$1/\\omega=1/(2\\pi\\times1\\ \\mathrm{kHz})\\approx160\\ \\mu\\mathrm s$。"
},
{
"id": "L06-036",
"lec": "L06",
"type": "unit",
"level": 3,
"q": "The coupling energy $e\\,a_0E$ for $E=1\\ \\mathrm{V/cm}$ ($=100\\ \\mathrm{V/m}$), expressed as a frequency ($/h$), is about",
"choices": [
"$130\\ \\mathrm{kHz}$",
"$13\\ \\mathrm{MHz}$",
"$1.3\\ \\mathrm{MHz}$",
"$130\\ \\mathrm{MHz}$"
],
"answer": 2,
"why": "$ea_0E=1.6\\times10^{-19}\\times5.3\\times10^{-11}\\times100\\ \\mathrm J=8.5\\times10^{-28}\\ \\mathrm J$, divided by $h$: $1.3\\ \\mathrm{MHz}$. Tiny compared with the $10.2\\ \\mathrm{eV}$ gap between $n=1$ and $2$, so PT is fine for $1s$.",
"zh": "$e a_0E/h\\approx1.3\\ \\mathrm{MHz}$（1 V/cm），远小于 eV 级能隙。"
},
{
"id": "L07-001",
"lec": "L07",
"type": "term",
"level": 1,
"q": "Which equation is first order in time and linear in $\\mathbf p$, namely $i\\hbar\\,\\partial_t\\psi=(c\\,\\boldsymbol{\\alpha}\\cdot\\mathbf p+\\beta mc^2)\\psi$ with $4\\times4$ matrices $\\boldsymbol\\alpha,\\beta$?",
"choices": [
"The Klein–Gordon equation",
"The Pauli equation",
"The Schrödinger equation with spin added by hand",
"The Dirac equation"
],
"answer": 3,
"why": "Linear in $\\mathbf p$ and first order in $t$ with $\\alpha_i,\\beta$ matrices is Dirac's construction. Klein–Gordon is second order in time; Pauli is the non-relativistic reduction of Dirac.",
"zh": "狄拉克方程：对 $t$ 和 $\\mathbf p$ 都是一阶，$\\alpha_i,\\beta$ 为 $4\\times4$ 矩阵。"
},
{
"id": "L07-002",
"lec": "L07",
"type": "term",
"level": 1,
"q": "In the fine-structure Hamiltonian, the correction $\\frac{\\hbar^2}{8m^2c^2}\\nabla^2V$ is called the",
"choices": [
"mass–velocity term",
"spin–orbit term",
"Darwin term",
"Lamb shift"
],
"answer": 2,
"why": "$\\nabla^2V\\propto\\delta^{(3)}(\\mathbf r)$ is a contact term from the smeared electron position (Darwin). Mass–velocity is $-p^4/8m^3c^2$ and spin–orbit contains $\\mathbf L\\cdot\\mathbf S$.",
"zh": "达尔文项（Darwin term）：$\\nabla^2V\\propto\\delta(\\mathbf r)$，接触项。"
},
{
"id": "L07-003",
"lec": "L07",
"type": "term",
"level": 2,
"q": "Which expression is the spin–orbit term $W_{SO}$ of the Dirac reduction (SI, $V(r)$ the potential energy)?",
"choices": [
"$\\frac{1}{2m^2c^2}\\frac1r\\frac{\\mathrm dV}{\\mathrm dr}\\,\\mathbf L\\cdot\\mathbf S$",
"$\\frac{1}{m^2c^2}\\frac1r\\frac{\\mathrm dV}{\\mathrm dr}\\,\\mathbf L\\cdot\\mathbf S$",
"$\\frac{1}{2m^2c^2}\\frac{\\mathrm dV}{\\mathrm dr}\\,\\mathbf L\\cdot\\mathbf S$",
"$\\frac{1}{2m^2c^2}\\frac{1}{r^2}\\frac{\\mathrm dV}{\\mathrm dr}\\,\\mathbf L\\cdot\\mathbf S$"
],
"answer": 0,
"why": "The $1/r$ comes from $\\mathbf E\\propto\\mathrm dV/\\mathrm dr\\,\\hat{\\mathbf r}$ and $\\mathbf L=\\mathbf r\\times\\mathbf p$. The tempting prefactor $1/m^2c^2$ is the naive rest-frame result, twice too large.",
"zh": "自旋–轨道项（spin–orbit）：前因子 $\\frac{1}{2m^2c^2}$，含 Thomas 因子 $\\frac12$。"
},
{
"id": "L07-004",
"lec": "L07",
"type": "term",
"level": 2,
"q": "The naive rest-frame estimate of the spin–orbit coupling is twice too large. The kinematic effect that restores the factor $\\frac12$ is called",
"choices": [
"Zitterbewegung",
"Thomas precession",
"Larmor precession",
"the Lamb shift"
],
"answer": 1,
"why": "The electron's rest frame is accelerated, so transforming back adds a spin rotation (Thomas precession) cancelling half of the naive term; Dirac's equation contains it automatically.",
"zh": "托马斯进动（Thomas precession）：使自旋–轨道耦合减半。"
},
{
"id": "L07-005",
"lec": "L07",
"type": "term",
"level": 1,
"q": "In Dirac's picture, a hole in the filled sea of negative-energy states behaves like a particle that is called",
"choices": [
"a muon: same charge, larger mass",
"a proton: opposite charge, mass $1836\\,m_e$",
"a photon: neutral and massless",
"a positron: same mass as the electron, opposite charge"
],
"answer": 3,
"why": "Removing an electron of charge $-e$ and energy $-E$ leaves a hole of charge $+e$ and energy $+E$, with the electron's mass: the positron (Anderson, 1932).",
"zh": "正电子（positron）：狄拉克海中的空穴，质量相同、电荷相反。"
},
{
"id": "L07-006",
"lec": "L07",
"type": "term",
"level": 2,
"q": "For a particle of charge $q$ in potentials $(\\phi,\\mathbf A)$, minimal coupling in SI units means",
"choices": [
"$\\mathbf p\\to\\mathbf p+q\\mathbf A,\\quad E\\to E-q\\phi$",
"$\\mathbf p\\to\\mathbf p-q\\mathbf A,\\quad E\\to E-q\\phi$",
"$\\mathbf p\\to\\mathbf p-q\\mathbf A,\\quad E\\to E+q\\phi$",
"$\\mathbf p\\to\\mathbf p-q\\mathbf A/c,\\quad E\\to E-q\\phi$"
],
"answer": 1,
"why": "$\\mathbf p\\to\\boldsymbol\\pi=\\mathbf p-q\\mathbf A$ and $E\\to E-q\\phi$ reproduce the Lorentz force. The $1/c$ in D belongs to Gaussian units, not SI.",
"zh": "最小耦合（minimal coupling）：$\\mathbf p\\to\\mathbf p-q\\mathbf A$，$E\\to E-q\\phi$。"
},
{
"id": "L07-007",
"lec": "L07",
"type": "term",
"level": 1,
"q": "The smearing of the electron's position over the Compton wavelength $\\hbar/mc$, which produces the Darwin term, is called",
"choices": [
"Thomas precession",
"Larmor precession",
"Zitterbewegung",
"the Lamb shift"
],
"answer": 2,
"why": "Interference of positive- and negative-energy components makes the electron jitter over $\\sim\\hbar/mc$ (Zitterbewegung), so it samples $V$ averaged over a small region.",
"zh": "颤动（Zitterbewegung）：位置模糊 $\\sim\\hbar/mc$，给出 Darwin 项。"
},
{
"id": "L07-008",
"lec": "L07",
"type": "term",
"level": 1,
"q": "For a positive-energy solution with $E\\approx+mc^2$, written $\\psi=(\\varphi,\\chi)^T$ in the standard representation, the \"small component\" is",
"choices": [
"the lower two-component spinor $\\chi$",
"the upper two-component spinor $\\varphi$",
"the spin-down component of both spinors",
"the part of $\\varphi$ along $\\mathbf p$"
],
"answer": 0,
"why": "$\\chi\\approx\\frac{\\boldsymbol\\sigma\\cdot\\mathbf p}{2mc}\\varphi$ is suppressed by $v/2c$, so the lower spinor is small and $\\varphi$ carries the Schrödinger–Pauli wavefunction.",
"zh": "小分量（small component）：下方两分量旋量 $\\chi$，约 $v/2c$ 倍。"
},
{
"id": "L07-009",
"lec": "L07",
"type": "calc",
"level": 1,
"q": "Dirac required $\\alpha_1,\\alpha_2,\\alpha_3,\\beta$ to square to $\\mathbb 1$ and mutually anticommute. What is the smallest matrix dimension for which this is possible?",
"choices": [
"2",
"3",
"4",
"8"
],
"answer": 2,
"why": "Four mutually anticommuting matrices are needed; $2\\times2$ matrices offer only three (the Pauli matrices). So the minimal size is $4\\times4$, and $\\psi$ has four components.",
"zh": "需要 4 个互相反对易的矩阵，2×2 只有 3 个，故最小为 $4\\times4$。"
},
{
"id": "L07-010",
"lec": "L07",
"type": "calc",
"level": 2,
"q": "At $\\mathbf p=0$ the free Dirac Hamiltonian reduces to $H_D=\\beta mc^2$ with $\\beta=\\mathrm{diag}(1,1,-1,-1)$. Its eigenvalues are",
"choices": [
"$+mc^2$ (once) and $-mc^2$ (three times)",
"$+mc^2$ (twofold) and $-mc^2$ (twofold)",
"$+mc^2$ (fourfold)",
"$\\pm mc^2/2$, each twofold"
],
"answer": 1,
"why": "$\\beta$ is diagonal with two $+1$ and two $-1$ entries: two spin states for the electron branch and two for the negative-energy branch.",
"zh": "$p=0$ 时本征值 $\\pm mc^2$，各二重简并（自旋）。"
},
{
"id": "L07-011",
"lec": "L07",
"type": "calc",
"level": 2,
"q": "A hydrogen $1s$ electron has $|\\mathbf p|\\sim\\alpha mc$. Using $\\chi\\approx\\frac{\\boldsymbol\\sigma\\cdot\\mathbf p}{2mc}\\varphi$, the ratio $|\\chi|/|\\varphi|$ is of order",
"choices": [
"$\\alpha/2\\approx3.7\\times10^{-3}$",
"$\\alpha\\approx7.3\\times10^{-3}$",
"$\\alpha^2/2\\approx2.7\\times10^{-5}$",
"$1/2$"
],
"answer": 0,
"why": "$|\\boldsymbol\\sigma\\cdot\\mathbf p|=p$ for a spinor, so the ratio is $p/2mc=\\alpha/2$. Forgetting the $2mc$ in the denominator gives B; squaring gives C.",
"zh": "小/大分量之比 $=p/2mc=\\alpha/2$。"
},
{
"id": "L07-012",
"lec": "L07",
"type": "calc",
"level": 1,
"q": "A single photon can create an electron–positron pair in the field of a heavy nucleus (which absorbs the recoil). The minimum photon energy is closest to",
"choices": [
"$0.511\\ \\mathrm{MeV}$",
"$2.04\\ \\mathrm{MeV}$",
"$0.255\\ \\mathrm{MeV}$",
"$1.02\\ \\mathrm{MeV}$"
],
"answer": 3,
"why": "Lifting an electron across the gap from $-mc^2$ to $+mc^2$ costs $2mc^2=1.02$ MeV. A is the rest energy of a single electron, not the gap.",
"zh": "正负电子对产生阈值 $2mc^2=1.02\\ \\mathrm{MeV}$（能隙）。"
},
{
"id": "L07-013",
"lec": "L07",
"type": "calc",
"level": 3,
"q": "The Pauli reduction gives $H_{\\rm Pauli}=\\frac{\\pi^2}{2m}+q\\phi-\\frac{q}{m}\\mathbf S\\cdot\\mathbf B$. For an electron ($q=-e$) at rest in $\\mathbf B=B\\hat{\\mathbf z}$, the spin-dependent energy of the state $m_s=+\\frac12$ is",
"choices": [
"$+\\mu_BB$",
"$-\\mu_BB$",
"$+\\mu_BB/2$",
"$+2\\mu_BB$"
],
"answer": 0,
"why": "$-\\frac qm S_zB=+\\frac em\\,\\frac\\hbar2B=+\\mu_BB$ for $m_s=+\\frac12$. Equivalently $g_s=2$ and $\\mu_z=-2\\mu_Bm_s$, so spin up (moment antiparallel to $\\mathbf B$) is the high-energy state.",
"zh": "$-\\frac{q}{m}\\mathbf S\\cdot\\mathbf B$ 给 $E=2\\mu_Bm_sB$，即自旋向上为 $+\\mu_BB$。"
},
{
"id": "L07-014",
"lec": "L07",
"type": "pic",
"level": 1,
"q": "Which picture describes the free Dirac spectrum $E(p)$?",
"choices": [
"A single parabola $E=p^2/2m$ through the origin",
"Two straight lines $E=\\pm pc$ crossing at $p=0$",
"Two branches $E=\\pm\\sqrt{p^2c^2+m^2c^4}$ separated by a gap $2mc^2$ at $p=0$",
"Two parabolas $E=\\pm p^2/2m$ touching at $p=0$"
],
"answer": 2,
"why": "The mass opens a gap $2mc^2$ between the positive and negative branches; each is parabolic near $p=0$ and linear for $p\\gg mc$. Straight lines would be a massless particle.",
"zh": "自由狄拉克谱：两支 $\\pm\\sqrt{p^2c^2+m^2c^4}$，能隙 $2mc^2$。"
},
{
"id": "L07-015",
"lec": "L07",
"type": "pic",
"level": 2,
"q": "Compare the exact positive branch $\\sqrt{p^2c^2+m^2c^4}$ with the parabola $mc^2+p^2/2m$ at larger $p$. The exact curve",
"choices": [
"lies above the parabola and grows faster than $p^2$",
"lies below the parabola and tends to the straight line $E\\to pc$",
"lies below the parabola and saturates at a constant",
"coincides with the parabola for all $p$"
],
"answer": 1,
"why": "The first correction $-p^4/8m^3c^2$ is negative, so the true curve lies below the parabola; the speed is bounded by $c$, so $E$ grows only linearly, $E\\to pc$.",
"zh": "真实色散在抛物线下方，大 $p$ 趋于 $E\\to pc$（修正项 $-p^4/8m^3c^2$）。"
},
{
"id": "L07-016",
"lec": "L07",
"type": "pic",
"level": 2,
"q": "In the Dirac-sea picture the vacuum has all negative-energy states filled. A photon with $\\hbar\\omega>2mc^2$ near a nucleus can",
"choices": [
"fill a hole, annihilating an electron–positron pair",
"lift an electron to $E>mc^2$, leaving a hole of charge $-e$",
"push an electron downwards through the gap into the sea",
"lift an electron from the sea to $E>mc^2$, leaving a hole of charge $+e$"
],
"answer": 3,
"why": "Pair creation is the transition sea $\\to$ positive branch; the missing electron is a hole of charge $+e$. Downward transitions are blocked by the Pauli principle.",
"zh": "狄拉克海：光子把海中电子激发到正能支，留下电荷 $+e$ 的空穴。"
},
{
"id": "L07-017",
"lec": "L07",
"type": "pic",
"level": 2,
"q": "Which physical picture belongs to the Darwin term?",
"choices": [
"Position smeared over $\\sim\\hbar/mc$: the electron samples an average of $V$",
"The electron mass grows with velocity, lowering the kinetic energy",
"In the electron's rest frame the moving nucleus produces a field acting on the spin moment",
"The electron couples to vacuum fluctuations of the radiation field"
],
"answer": 0,
"why": "B is the mass–velocity term, C the spin–orbit term, D the Lamb shift (QED). The smeared position (Zitterbewegung) gives $\\propto\\nabla^2V\\propto\\delta(\\mathbf r)$.",
"zh": "Darwin 项的图像：Zitterbewegung 使电子位置在 $\\hbar/mc$ 内涂抹。"
},
{
"id": "L07-018",
"lec": "L07",
"type": "pic",
"level": 2,
"q": "Consider a hydrogen $2p_{1/2}$ state. Which of the three fine-structure terms give a non-zero first-order shift?",
"choices": [
"All three terms",
"Spin–orbit only",
"Mass–velocity and Darwin, but not spin–orbit",
"Mass–velocity and spin–orbit, but not Darwin"
],
"answer": 3,
"why": "Darwin $\\propto|\\psi(0)|^2$ vanishes for $p$ states ($\\psi\\propto r^{\\ell}$). Spin–orbit needs $\\ell\\ge1$ and mass–velocity acts on all states.",
"zh": "2p 态：质量–速度项与自旋–轨道项非零，Darwin 项（$\\propto|\\psi(0)|^2$）为零。"
},
{
"id": "L07-019",
"lec": "L07",
"type": "approx",
"level": 1,
"q": "The relativistic kinetic energy expanded in $p\\ll mc$, to order $p^4$, is",
"choices": [
"$mc^2+\\frac{p^2}{2m}+\\frac{p^4}{8m^3c^2}$",
"$mc^2+\\frac{p^2}{2m}-\\frac{p^4}{8m^3c^2}$",
"$mc^2+\\frac{p^2}{2m}-\\frac{p^4}{16m^3c^2}$",
"$mc^2+\\frac{p^2}{2m}-\\frac{p^4}{4m^3c^2}$"
],
"answer": 1,
"why": "With $x=p^2/m^2c^2$, $\\sqrt{1+x}\\approx1+\\frac x2-\\frac{x^2}8$, so the $x^2$ term is $-\\frac{p^4}{8m^3c^2}$: always negative (relativistic mass increase).",
"zh": "$\\sqrt{1+x}\\approx1+\\frac x2-\\frac{x^2}{8}$，得 $-p^4/8m^3c^2$。"
},
{
"id": "L07-020",
"lec": "L07",
"type": "approx",
"level": 2,
"q": "The step $\\chi\\approx\\frac{\\boldsymbol\\sigma\\cdot\\boldsymbol\\pi}{2mc}\\varphi$ is obtained from $(E'-q\\phi+2mc^2)\\chi=c\\,\\boldsymbol\\sigma\\cdot\\boldsymbol\\pi\\,\\varphi$. It is legitimate when",
"choices": [
"$p\\gg mc$, i.e. ultra-relativistic motion",
"the scalar potential vanishes, $\\phi=0$",
"$|E'-q\\phi|\\ll2mc^2$, i.e. non-relativistic motion $v\\ll c$",
"$E'\\gg mc^2$"
],
"answer": 2,
"why": "Dropping $E'-q\\phi$ against $2mc^2$ needs binding and kinetic energies far below the gap; for hydrogen they are $\\sim\\alpha^2mc^2$. Ultra-relativistic motion violates this.",
"zh": "条件 $|E'-q\\phi|\\ll2mc^2$（非相对论），可略去分母中的能量。"
},
{
"id": "L07-021",
"lec": "L07",
"type": "approx",
"level": 2,
"q": "Leading-order Pauli reduction yields $g_s=2$ but, for hydrogen, no splitting between $2p_{1/2}$ and $2p_{3/2}$. Which neglected term predicts that splitting?",
"choices": [
"The next order in $(v/c)^2$, containing $W_{SO}\\propto\\mathbf L\\cdot\\mathbf S/r^3$",
"The $g_s=2.002$ anomalous moment of the electron",
"The Coulomb potential, which the Pauli equation ignores",
"The $A^2$ term of the minimal-coupling square"
],
"answer": 0,
"why": "The splitting is spin–orbit, a relative order $\\alpha^2$ effect beyond the Pauli Hamiltonian. $g-2$ is a QED correction of order $\\alpha/2\\pi$, which does not split $2p_j$ levels.",
"zh": "$2p_{3/2}$–$2p_{1/2}$ 劈裂来自下一阶的自旋–轨道项 $W_{SO}$。"
},
{
"id": "L07-022",
"lec": "L07",
"type": "approx",
"level": 2,
"q": "First-order perturbation theory in $W_{\\rm mv}+W_D+W_{SO}$ is controlled by $(Z\\alpha)^2$, the squared electron speed in units of $c$. For $1s$ states, in which ion is it worst?",
"choices": [
"$\\mathrm H$, where $(Z\\alpha)^2\\approx5\\times10^{-5}$",
"$\\mathrm{He}^+$, where $(Z\\alpha)^2\\approx2\\times10^{-4}$",
"$\\mathrm{Ne}^{9+}$, where $(Z\\alpha)^2\\approx5\\times10^{-3}$",
"$\\mathrm U^{91+}$, where $(Z\\alpha)^2\\approx0.45$"
],
"answer": 3,
"why": "The expansion parameter grows as $Z^2$; for $Z=92$, $Z\\alpha\\approx0.67$ is not small, so a perturbative treatment fails and the exact Dirac solution is needed.",
"zh": "小参量 $(Z\\alpha)^2$：重离子（$Z=92$）时不再小，微扰失效。"
},
{
"id": "L07-023",
"lec": "L07",
"type": "approx",
"level": 1,
"q": "With $x=(Z\\alpha/n)^2$, the expansion of $(1+x)^{-1/2}$ to second order, as used for the exact Dirac energy, is",
"choices": [
"$1-\\frac x2+\\frac18x^2$",
"$1-\\frac x2+\\frac38x^2$",
"$1-\\frac x2+\\frac14x^2$",
"$1+\\frac x2+\\frac38x^2$"
],
"answer": 1,
"why": "$(1+x)^{-1/2}=1-\\frac12x+\\frac{(-\\frac12)(-\\frac32)}{2}x^2=1-\\frac x2+\\frac38x^2$. A is the coefficient from the square root $\\sqrt{1+x}$ instead.",
"zh": "$(1+x)^{-1/2}\\approx1-\\frac x2+\\frac38x^2$，注意与 $\\sqrt{1+x}$ 的 $-\\frac18$ 区分。"
},
{
"id": "L07-024",
"lec": "L07",
"type": "approx",
"level": 2,
"q": "Treating the proton as a point charge in the hydrogen fine-structure calculation is justified because",
"choices": [
"the nucleus has no charge distribution at all",
"the electron is far outside the nucleus only for $\\ell\\ge1$",
"$\\psi$ varies over $a_0\\sim5\\times10^4$ fm, far above the nuclear radius $\\sim1$ fm",
"the Darwin term is zero for all states"
],
"answer": 2,
"why": "$|\\psi|^2$ is essentially constant over the nucleus ($R/a_0\\sim2\\times10^{-5}$), so only $\\nabla^2(1/r)=-4\\pi\\delta^{(3)}$ matters; finite size gives a tiny correction to $s$ states.",
"zh": "点核近似：核半径 $\\sim1$ fm $\\ll a_0$，波函数在核内近似为常数。"
},
{
"id": "L07-025",
"lec": "L07",
"type": "approx",
"level": 1,
"q": "With $x=(E'-q\\phi)/2mc^2\\ll1$, the next-order expansion of $\\frac{1}{E'-q\\phi+2mc^2}$ is",
"choices": [
"$\\frac{1}{2mc^2}(1+x)$",
"$\\frac{1}{2mc^2}(1-x)$",
"$\\frac{1}{2mc^2}(1-2x)$",
"$\\frac{1}{2mc^2}(1-x^2)$"
],
"answer": 1,
"why": "$\\frac{1}{1+x}\\approx1-x$. The correction term feeds the relativistic corrections of order $(v/c)^2$ in the large-component equation.",
"zh": "$\\frac{1}{1+x}\\approx1-x$，给出 $(v/c)^2$ 阶修正。"
},
{
"id": "L07-026",
"lec": "L07",
"type": "lab",
"level": 2,
"q": "Anderson's cloud chamber sat in a known field $\\mathbf B$ with a lead plate across it. Which readout fixes the sign of the charge of a track that crosses the plate?",
"choices": [
"The length of the track alone",
"The radius of curvature alone, since $r=p/|q|B$",
"The number of droplets per cm alone",
"Curvature sense plus travel direction (tighter arc after the plate)"
],
"answer": 3,
"why": "Curvature sense depends on sign and direction; the plate slows the particle, so the tighter arc shows direction. $r$ gives $p/|q|$ only, droplet density relates to speed and mass.",
"zh": "云室+铅板：由曲率方向与运动方向（过板后曲率更大）定电荷符号。"
},
{
"id": "L07-027",
"lec": "L07",
"type": "lab",
"level": 2,
"q": "A narrow laser is scanned across the Balmer-$\\alpha$ line of hydrogen gas at 300 K while fluorescence is recorded. The $n=2$–$3$ fine-structure pattern is hidden by Doppler broadening ($\\sim6$ GHz) of order the splitting. Which statement is correct?",
"choices": [
"Frequency set, fluorescence read out; the atom fixes the splitting, $T$ only the widths",
"Laser power sets the splitting between the components",
"The temperature sets the fine-structure splitting directly",
"The fine structure is read out as laser intensity vs time"
],
"answer": 0,
"why": "Frequency is the scanned knob, fluorescence the observable. Fine structure is set by $\\alpha$, $n$, $j$; the Doppler width $\\propto\\sqrt{T/M}$ changes with temperature, so cooling or Doppler-free methods resolve it.",
"zh": "扫频为设定量，荧光为读出；精细劈裂由 $\\alpha,n,j$ 决定，$T$ 只改变多普勒宽度。"
},
{
"id": "L07-028",
"lec": "L07",
"type": "lab",
"level": 3,
"q": "In a magnetic field $B$ an electron's spin precesses at $\\omega_s=g\\,eB/2m$ and its cyclotron motion at $\\omega_c=eB/m$. A measurement of $g$ varies $B$ slowly between runs. Which quantity is independent of $B$?",
"choices": [
"The difference $\\omega_s-\\omega_c$",
"$\\omega_s$ itself",
"The ratio $\\omega_s/\\omega_c=g/2$",
"The ratio $\\omega_c/\\omega_s=g$"
],
"answer": 2,
"why": "Both frequencies scale with $B$, so their ratio is independent of it ($g/2=1.00116$ since $a_e=\\frac{g-2}{2}$). The difference $a_e\\omega_c$ scales with $B$. D is the inverse, $2/g$.",
"zh": "$\\omega_s$ 与 $\\omega_c$ 都 $\\propto B$，故比值 $g/2$ 与 $B$ 无关。"
},
{
"id": "L07-029",
"lec": "L07",
"type": "unit",
"level": 1,
"q": "The speed of the electron in the hydrogen $1s$ state, $\\alpha c$, is closest to",
"choices": [
"$2.2\\times10^4\\ \\mathrm{m/s}$",
"$2.2\\times10^8\\ \\mathrm{m/s}$",
"$6.6\\times10^5\\ \\mathrm{m/s}$",
"$2.2\\times10^6\\ \\mathrm{m/s}$"
],
"answer": 3,
"why": "$\\alpha c=3\\times10^8/137\\approx2.2\\times10^6$ m/s, i.e. $v/c\\approx1/137$ and $(v/c)^2\\approx5\\times10^{-5}$.",
"zh": "$1s$ 电子速度 $\\alpha c\\approx2.2\\times10^6\\ \\mathrm{m/s}$。"
},
{
"id": "L07-030",
"lec": "L07",
"type": "unit",
"level": 2,
"q": "The $n=2$ fine-structure splitting $2p_{3/2}-2p_{1/2}$ of hydrogen is $10.9\\ \\mathrm{GHz}$ as $\\nu=\\Delta E/h$. As an energy it is closest to",
"choices": [
"$45\\ \\mu\\mathrm{eV}$",
"$7.2\\ \\mu\\mathrm{eV}$",
"$280\\ \\mu\\mathrm{eV}$",
"$4.5\\ \\mathrm{meV}$"
],
"answer": 0,
"why": "$h=4.136\\times10^{-15}$ eV s gives $10.9\\times10^9\\times4.136\\times10^{-15}=45\\ \\mu$eV. B uses $\\hbar\\nu$ and C uses $2\\pi h\\nu$, the $h$/$\\hbar$ and $2\\pi$ traps.",
"zh": "$\\Delta E=h\\nu$：10.9 GHz $\\approx45\\ \\mu\\mathrm{eV}$（勿用 $\\hbar\\nu$）。"
},
{
"id": "L07-031",
"lec": "L07",
"type": "unit",
"level": 3,
"q": "The Zitterbewegung scale $\\hbar/mc$ compared with the Bohr radius $a_0\\approx0.53$ Å is",
"choices": [
"$\\alpha^2a_0\\approx3\\times10^{-5}$ Å",
"$\\alpha a_0\\approx4\\times10^{-3}$ Å",
"$a_0/\\alpha\\approx72$ Å",
"$a_0\\approx0.5$ Å"
],
"answer": 1,
"why": "$a_0=\\hbar/(mc\\alpha)$, so $\\hbar/mc=\\alpha a_0=386$ fm $=3.9\\times10^{-3}$ Å. The electron is much larger than its jitter, hence the Darwin term is a small $\\alpha^2$ correction.",
"zh": "$\\hbar/mc=\\alpha a_0\\approx386\\ \\mathrm{fm}$，比 $a_0$ 小 $\\alpha$ 倍。"
},
{
"id": "L08-001",
"lec": "L08",
"type": "term",
"level": 1,
"q": "In the coupled basis $|n\\,\\ell\\,s\\,j\\,m_j\\rangle$ the expectation value of $\\mathbf L\\cdot\\mathbf S$ is",
"choices": [
"$\\frac{\\hbar^2}{2}\\left[j(j+1)+\\ell(\\ell+1)-\\frac34\\right]$",
"$\\frac{\\hbar}{2}\\left[j(j+1)-\\ell(\\ell+1)-\\frac34\\right]$",
"$\\hbar^2\\left[j(j+1)-\\ell(\\ell+1)-\\frac34\\right]$",
"$\\frac{\\hbar^2}{2}\\left[j(j+1)-\\ell(\\ell+1)-\\frac34\\right]$"
],
"answer": 3,
"why": "$\\mathbf L\\cdot\\mathbf S=\\frac12(\\mathbf J^2-\\mathbf L^2-\\mathbf S^2)$ with $s(s+1)=\\frac34$. The sign of $\\ell(\\ell+1)$ is negative, and the units are $\\hbar^2$, not $\\hbar$.",
"zh": "$\\mathbf L\\cdot\\mathbf S=\\frac12(J^2-L^2-S^2)$，单位 $\\hbar^2$。"
},
{
"id": "L08-002",
"lec": "L08",
"type": "term",
"level": 1,
"q": "The one-electron state $4f_{7/2}$ written as a term symbol $n\\,{}^{2S+1}L_J$ is",
"choices": [
"$4\\,{}^2F_{5/2}$",
"$4\\,{}^2D_{7/2}$",
"$4\\,{}^2F_{7/2}$",
"$4\\,{}^3F_{7/2}$"
],
"answer": 2,
"why": "$f$ means $\\ell=3$ so $L=F$; one electron has $S=\\frac12$, hence $2S+1=2$; $J=j=\\frac72$ is the subscript.",
"zh": "光谱项符号 $n\\,{}^{2S+1}L_J$：$f\\to L=F$，单电子 $2S+1=2$。"
},
{
"id": "L08-003",
"lec": "L08",
"type": "term",
"level": 1,
"q": "Which expression is the fine-structure shift of hydrogen-like levels, $\\Delta E_{nj}$ (with $E_n<0$ the Bohr energy)?",
"choices": [
"$E_n\\frac{(Z\\alpha)^2}{n^2}\\left(\\frac{n}{j+\\frac12}-\\frac34\\right)$",
"$E_n\\frac{(Z\\alpha)^2}{n^2}\\left(\\frac{n}{\\ell+\\frac12}-\\frac34\\right)$",
"$E_n\\frac{(Z\\alpha)^2}{n^2}\\left(\\frac{n}{j+\\frac12}+\\frac34\\right)$",
"$E_n\\frac{(Z\\alpha)^2}{n}\\left(\\frac{n}{j+\\frac12}-\\frac34\\right)$"
],
"answer": 0,
"why": "The three terms add up so that only $n$ and $j$ survive. B is the mass–velocity bracket alone ($\\ell$, not $j$); C has the wrong sign of $\\frac34$; D has the wrong power of $n$.",
"zh": "精细结构只依赖 $n,j$，括号为 $\\frac{n}{j+1/2}-\\frac34$。"
},
{
"id": "L08-004",
"lec": "L08",
"type": "term",
"level": 1,
"q": "In atomic units ($c=1/\\alpha$) the mass–velocity term of Sheet 4 reads",
"choices": [
"$W_{\\rm mv}=-\\frac{\\alpha^2}{8}p^2$",
"$W_{\\rm mv}=-\\frac{\\alpha^2}{8}p^4$",
"$W_{\\rm mv}=+\\frac{\\alpha^2}{8}p^4$",
"$W_{\\rm mv}=-\\frac{\\alpha^2}{4}p^4$"
],
"answer": 1,
"why": "$-\\frac{p^4}{8m^3c^2}$ with $m=1$ and $1/c^2=\\alpha^2$ gives $-\\frac{\\alpha^2}{8}p^4$. It is negative and quartic in momentum.",
"zh": "原子单位下 $W_{\\rm mv}=-\\frac{\\alpha^2}{8}p^4$（$1/c^2\\to\\alpha^2$）。"
},
{
"id": "L08-005",
"lec": "L08",
"type": "term",
"level": 2,
"q": "In atomic units the Darwin term of a hydrogen-like ion with charge $Z$ is",
"choices": [
"$W_D=\\frac{Z\\alpha^2}{2}\\,\\delta^{(3)}(\\mathbf r)$",
"$W_D=\\frac{\\pi Z\\alpha^2}{2}\\,\\frac{1}{r^3}$",
"$W_D=\\frac{\\pi Z^2\\alpha^2}{2}\\,\\delta^{(3)}(\\mathbf r)$",
"$W_D=\\frac{\\pi Z\\alpha^2}{2}\\,\\delta^{(3)}(\\mathbf r)$"
],
"answer": 3,
"why": "From $\\frac{\\hbar^2}{8m^2c^2}\\nabla^2V$ with $\\nabla^2(Z/r)=-4\\pi Z\\delta^{(3)}$ one gets $\\pi Z\\alpha^2/2$. B is the shape of the spin–orbit radial factor; C has an extra $Z$.",
"zh": "原子单位 $W_D=\\frac{\\pi Z\\alpha^2}{2}\\delta(\\mathbf r)$，注意 $\\pi$ 与 $Z$ 的幂次。"
},
{
"id": "L08-006",
"lec": "L08",
"type": "term",
"level": 1,
"q": "The unperturbed level $n$ is perturbed by $W_{\\rm mv}+W_D+W_{SO}$. Which set is a complete set of good quantum numbers of the eigenstates?",
"choices": [
"$n,\\ell,m_\\ell,m_s$",
"$n,\\ell,j,m_j$",
"$n,j,m_\\ell,m_s$",
"$n,\\ell,s,m_\\ell$"
],
"answer": 1,
"why": "$W_{SO}\\propto\\mathbf L\\cdot\\mathbf S$ commutes with $\\mathbf J^2,J_z,\\mathbf L^2,\\mathbf S^2$ but not with $L_z$ or $S_z$, so $m_\\ell$ and $m_s$ are not good; the coupled basis is.",
"zh": "好量子数为 $n,\\ell,j,m_j$，$m_\\ell,m_s$ 不再守恒。"
},
{
"id": "L08-007",
"lec": "L08",
"type": "term",
"level": 1,
"q": "In Dirac theory the levels $2s_{1/2}$ and $2p_{1/2}$ of hydrogen remain degenerate. The effect that lifts this degeneracy (about $1057\\ \\mathrm{MHz}$) is called",
"choices": [
"the Lamb shift, from coupling to the quantised EM field",
"the Darwin shift, from the $\\delta$-function potential",
"the Thomas shift, from the rest-frame acceleration",
"the hyperfine shift, from the nuclear spin"
],
"answer": 0,
"why": "Lamb and Retherford measured it in 1947. It is a QED effect (vacuum fluctuations) that depends on $\\ell$, which Dirac's $E_{nj}$ cannot produce.",
"zh": "兰姆位移（Lamb shift）：QED 效应，解除 $2s_{1/2}/2p_{1/2}$ 简并。"
},
{
"id": "L08-008",
"lec": "L08",
"type": "term",
"level": 1,
"q": "In terms of $m_ec^2$ and $\\alpha$, the Hartree energy (atomic unit of energy) is",
"choices": [
"$E_h=\\alpha\\,m_ec^2$",
"$E_h=\\frac12\\alpha^2m_ec^2$",
"$E_h=\\alpha^2m_ec^2$",
"$E_h=\\alpha^4m_ec^2$"
],
"answer": 2,
"why": "$\\kappa/a_0=m_ec^2\\alpha^2=E_h$. B is the Rydberg, $\\mathrm{Ry}=E_h/2$, and D is the scale of the fine-structure shifts.",
"zh": "$E_h=\\alpha^2m_ec^2=2\\,\\mathrm{Ry}$；精细结构尺度是 $\\alpha^4m_ec^2$。"
},
{
"id": "L08-009",
"lec": "L08",
"type": "term",
"level": 1,
"q": "In the SI route the Coulomb potential energy of a hydrogen-like ion is $V=-Z\\kappa/r$. The constant $\\kappa$ is",
"choices": [
"$e^2$",
"$e^2/\\epsilon_0$",
"$e^2/2\\pi\\epsilon_0$",
"$e^2/4\\pi\\epsilon_0$"
],
"answer": 3,
"why": "$\\kappa=e^2/4\\pi\\epsilon_0=\\alpha\\hbar c$. The bare $e^2$ is the Gaussian-unit convention found in older books; mixing it with SI formulas gives wrong powers.",
"zh": "SI 中 $\\kappa=\\frac{e^2}{4\\pi\\epsilon_0}=\\alpha\\hbar c$（高斯制才写 $e^2$）。"
},
{
"id": "L08-010",
"lec": "L08",
"type": "calc",
"level": 1,
"q": "In the $2p_{3/2}$ state of hydrogen, $\\langle\\mathbf L\\cdot\\mathbf S\\rangle/\\hbar^2$ equals",
"choices": [
"$\\frac12$",
"$-1$",
"$\\frac32$",
"$1$"
],
"answer": 0,
"why": "$\\frac12[j(j+1)-\\ell(\\ell+1)-\\frac34]=\\frac12[\\frac{15}4-2-\\frac34]=\\frac12$, which is the general $\\ell/2$ for $j=\\ell+\\frac12$. $-1$ is the value for $2p_{1/2}$ (general $-(\\ell+1)/2$).",
"zh": "$j=\\ell+\\frac12$：$\\langle L\\cdot S\\rangle=\\frac{\\ell}{2}\\hbar^2=\\frac12\\hbar^2$。"
},
{
"id": "L08-011",
"lec": "L08",
"type": "calc",
"level": 2,
"q": "For a $3d_{3/2}$ state, $\\langle\\mathbf L\\cdot\\mathbf S\\rangle/\\hbar^2$ equals",
"choices": [
"$+1$",
"$-1$",
"$-\\frac32$",
"$+\\frac32$"
],
"answer": 2,
"why": "$\\frac12[\\frac{15}4-6-\\frac34]=-\\frac32$, the general $-(\\ell+1)/2$ for $j=\\ell-\\frac12$. $+1$ is the value for $3d_{5/2}$.",
"zh": "$j=\\ell-\\frac12$：$\\langle L\\cdot S\\rangle=-\\frac{\\ell+1}{2}\\hbar^2$。"
},
{
"id": "L08-012",
"lec": "L08",
"type": "calc",
"level": 2,
"q": "In Dirac theory, ignoring the Lamb shift, how many distinct energy levels does the $n=3$ shell of hydrogen split into?",
"choices": [
"5",
"3",
"6",
"18"
],
"answer": 1,
"why": "The energy depends only on $n$ and $j$: $j=\\frac12,\\frac32,\\frac52$ gives three levels, with $3s_{1/2}\\!=\\!3p_{1/2}$ and $3p_{3/2}\\!=\\!3d_{3/2}$ degenerate. Five is the number of $n\\ell j$ labels.",
"zh": "能量只依赖 $n,j$：$n=3$ 劈裂为 3 个能级 ($j=\\frac12,\\frac32,\\frac52$)。"
},
{
"id": "L08-013",
"lec": "L08",
"type": "calc",
"level": 2,
"q": "Using the Dirac fine-structure formula for $n=2$, the ratio $\\Delta E(2p_{3/2})/\\Delta E(2s_{1/2})$ is",
"choices": [
"$\\frac13$",
"$\\frac35$",
"$5$",
"$\\frac15$"
],
"answer": 3,
"why": "The bracket $\\frac{n}{j+1/2}-\\frac34$ is $\\frac14$ for $j=\\frac32$ and $\\frac54$ for $j=\\frac12$, so the ratio is $\\frac15$. Inverting gives C.",
"zh": "括号：$j=\\frac32$ 为 $\\frac14$，$j=\\frac12$ 为 $\\frac54$，比值 $\\frac15$。"
},
{
"id": "L08-014",
"lec": "L08",
"type": "calc",
"level": 2,
"q": "In units of $\\alpha^2E_h$, the fine-structure splitting $E(2p_{3/2})-E(2p_{1/2})$ of hydrogen is",
"choices": [
"$\\frac1{16}$",
"$\\frac5{128}$",
"$\\frac1{32}$",
"$\\frac1{128}$"
],
"answer": 2,
"why": "The shifts are $-\\frac1{128}$ and $-\\frac5{128}$, a difference of $\\frac4{128}=\\frac1{32}$. B is the total shift of $2s_{1/2}$ and $2p_{1/2}$, D that of $2p_{3/2}$.",
"zh": "$2p$ 劈裂 $=\\frac{4}{128}=\\frac1{32}$（单位 $\\alpha^2E_h$）。"
},
{
"id": "L08-015",
"lec": "L08",
"type": "calc",
"level": 3,
"q": "In atomic units, $W_D=\\frac{\\pi\\alpha^2}{2}\\delta^{(3)}(\\mathbf r)$ for $Z=1$ and $|\\psi_{200}(0)|^2=\\frac{1}{8\\pi}$. The Darwin shift of $2s$ is",
"choices": [
"$\\frac{\\alpha^2}{16}$",
"$\\frac{\\pi\\alpha^2}{4}$",
"$\\frac{\\alpha^2}{2}$",
"$\\frac{\\alpha^2}{8}$"
],
"answer": 0,
"why": "$\\frac{\\pi\\alpha^2}{2}\\cdot\\frac1{8\\pi}=\\frac{\\alpha^2}{16}$. B forgets $|Y_0^0|^2=\\frac1{4\\pi}$ (uses $R_{20}(0)^2=\\frac12$), and C is the $1s$ value.",
"zh": "$\\frac{\\pi\\alpha^2}{2}\\frac{1}{8\\pi}=\\frac{\\alpha^2}{16}$；勿漏 $\\frac1{4\\pi}$。"
},
{
"id": "L08-016",
"lec": "L08",
"type": "calc",
"level": 2,
"q": "In atomic units with $Z=1$, $\\langle r^{-3}\\rangle_{n\\ell}=\\frac{1}{n^3\\ell(\\ell+\\frac12)(\\ell+1)}$. For $3p$ it equals",
"choices": [
"$\\frac1{54}$",
"$\\frac1{81}$",
"$\\frac1{27}$",
"$\\frac1{162}$"
],
"answer": 1,
"why": "$n^3=27$ and $\\ell(\\ell+\\frac12)(\\ell+1)=1\\cdot\\frac32\\cdot2=3$, so $\\frac1{81}$. Forgetting the factor $(\\ell+\\frac12)$ gives $\\frac1{54}$.",
"zh": "$\\langle r^{-3}\\rangle=\\frac{1}{27\\cdot3}=\\frac1{81}$。"
},
{
"id": "L08-017",
"lec": "L08",
"type": "calc",
"level": 3,
"q": "The mass–velocity shift is $-\\frac{\\alpha^2Z^4}{2}\\left[\\frac1{n^3(\\ell+\\frac12)}-\\frac3{4n^4}\\right]$ in atomic units. For $3s$ ($Z=1$) in units of $\\alpha^2E_h$ it is",
"choices": [
"$-\\frac{7}{108}$",
"$+\\frac{7}{216}$",
"$-\\frac{7}{216}$",
"$-\\frac{13}{216}$"
],
"answer": 2,
"why": "The bracket is $\\frac{2}{27}-\\frac{1}{108}=\\frac{7}{108}$; multiplying by $-\\frac12$ gives $-\\frac7{216}$. A misses the $\\frac12$, and the shift is negative.",
"zh": "括号 $=\\frac{7}{108}$，乘 $-\\frac12$ 得 $-\\frac{7}{216}$。"
},
{
"id": "L08-018",
"lec": "L08",
"type": "calc",
"level": 2,
"q": "The $n=2$ fine-structure splitting $2p_{3/2}-2p_{1/2}$ scales with $Z$ as $Z^4$. Compared with hydrogen, the same splitting in $\\mathrm{He}^+$ ($Z=2$) is",
"choices": [
"4 times larger",
"8 times larger",
"2 times larger",
"16 times larger"
],
"answer": 3,
"why": "$\\Delta E_{\\rm FS}\\propto Z^2\\cdot(Z\\alpha)^2=Z^4$: $E_n\\propto Z^2$ and the relative correction $\\propto Z^2$. Hence highly charged ions are relativistic laboratories.",
"zh": "精细结构 $\\propto Z^4$：He$^+$ 为氢的 16 倍。"
},
{
"id": "L08-019",
"lec": "L08",
"type": "pic",
"level": 1,
"q": "Which picture of the hydrogen $n=2$ term scheme in Dirac theory (no Lamb shift) is correct?",
"choices": [
"$2p_{3/2}$ above the degenerate pair $2s_{1/2},2p_{1/2}$; all below the Bohr level",
"$2s_{1/2}$ lies above $2p_{1/2}$, and $2p_{3/2}$ above both",
"All three levels coincide at the Bohr energy",
"$2p_{3/2}$ lies below the degenerate pair, and all lie above the Bohr level"
],
"answer": 0,
"why": "Shifts are $-\\frac5{128}$ ($j=\\frac12$) and $-\\frac1{128}$ ($j=\\frac32$) in units of $\\alpha^2E_h$: all negative, the smaller $j$ lower. Equal $j$ means degenerate regardless of $\\ell$.",
"zh": "$n=2$ 项图：$2p_{3/2}$ 在简并对 $2s_{1/2},2p_{1/2}$ 之上，均低于玻尔能级。"
},
{
"id": "L08-020",
"lec": "L08",
"type": "pic",
"level": 2,
"q": "Starting from the Bohr level $n=2$, in which direction do the three terms move the $2s$ level?",
"choices": [
"Mass–velocity up, Darwin down, spin–orbit none",
"Mass–velocity down, Darwin up, spin–orbit none",
"Mass–velocity down, Darwin down, spin–orbit up",
"All three terms down"
],
"answer": 1,
"why": "$E_{\\rm mv}=-\\frac{13}{128}$ (always negative), $E_D=+\\frac8{128}$ (always positive), $E_{SO}=0$ for $\\ell=0$. The sum $-\\frac5{128}$ is a net downward shift.",
"zh": "$2s$：质量–速度项向下，Darwin 项向上，自旋–轨道为零。"
},
{
"id": "L08-021",
"lec": "L08",
"type": "pic",
"level": 2,
"q": "Spin–orbit coupling shifts $2p_{3/2}$ up by $x$ in the Sheet 4 scheme. Since the $(2j+1)$-weighted mean spin–orbit shift of the $2p$ manifold vanishes, $2p_{1/2}$ moves",
"choices": [
"down by $x$",
"down by $x/2$",
"down by $2x$",
"up by $2x$"
],
"answer": 2,
"why": "$4x+2y=0$ gives $y=-2x$: weights are $2j+1=4$ and $2$. With $x=\\frac1{96}$ one gets $-\\frac1{48}$, as in the sheet.",
"zh": "按 $(2j+1)$ 加权的自旋–轨道平均为零：$2p_{1/2}$ 下移 $2x$。"
},
{
"id": "L08-022",
"lec": "L08",
"type": "pic",
"level": 2,
"q": "Which of the $n=2$ states has the larger mass–velocity shift (in magnitude), and why?",
"choices": [
"$2p$: its orbit is more circular and faster",
"$2s$: it has more weight near the nucleus, where $p^2$ is large",
"They are equal, since $W_{\\rm mv}$ depends only on $n$",
"$2p$: it has the larger centrifugal energy"
],
"answer": 1,
"why": "$E_{\\rm mv}=-\\frac{13}{128}$ for $2s$ against $-\\frac7{384}$ for $2p$. $W_{\\rm mv}$ is largest for states reaching high momentum near the nucleus, i.e. small $\\ell$.",
"zh": "$W_{\\rm mv}$ 对近核（小 $\\ell$）态最大：$2s$ 更大。"
},
{
"id": "L08-023",
"lec": "L08",
"type": "pic",
"level": 2,
"q": "In the spin–orbit energy $\\xi\\,\\mathbf L\\cdot\\mathbf S$ with $\\xi>0$ for hydrogen, which state of a given $\\ell\\ge1$ lies higher?",
"choices": [
"$j=\\ell-\\frac12$, where $\\mathbf L$ and $\\mathbf S$ are roughly parallel",
"$j=\\ell-\\frac12$, where $\\mathbf L$ and $\\mathbf S$ are roughly antiparallel",
"Both lie at the same energy",
"$j=\\ell+\\frac12$, where $\\mathbf L$ and $\\mathbf S$ are roughly parallel"
],
"answer": 3,
"why": "$\\langle\\mathbf L\\cdot\\mathbf S\\rangle=+\\ell\\hbar^2/2>0$ for $j=\\ell+\\frac12$ (parallel) and negative otherwise, so the larger $j$ is higher: $2p_{3/2}$ above $2p_{1/2}$.",
"zh": "$\\xi>0$：$\\mathbf L,\\mathbf S$ 平行（$j=\\ell+\\frac12$）能量更高。"
},
{
"id": "L08-024",
"lec": "L08",
"type": "pic",
"level": 2,
"q": "In the vector model, $W_{SO}\\propto\\mathbf L\\cdot\\mathbf S$ means that",
"choices": [
"$\\mathbf L,\\mathbf S$ precess about $\\mathbf J$; $m_\\ell$ and $m_s$ not conserved",
"$\\mathbf L$ and $\\mathbf S$ stay fixed and each precesses about $z$ independently",
"$\\mathbf S$ precesses about $\\mathbf L$, which is conserved",
"$\\mathbf L$ is conserved and $\\mathbf S$ is not"
],
"answer": 0,
"why": "Without external torque the total $\\mathbf J$ is conserved; the internal coupling makes $\\mathbf L$ and $\\mathbf S$ precess about it. Only $j,m_j$ (and $\\ell$, $s$) remain good.",
"zh": "矢量模型：$\\mathbf L,\\mathbf S$ 绕守恒的 $\\mathbf J$ 进动，$m_\\ell,m_s$ 不守恒。"
},
{
"id": "L08-025",
"lec": "L08",
"type": "pic",
"level": 3,
"q": "Near the origin $R_{n\\ell}\\propto r^\\ell$. Why does $\\langle r^{-3}\\rangle=\\int R^2r^{-3}r^2\\mathrm dr$ diverge for $\\ell=0$ but not for $\\ell\\ge1$?",
"choices": [
"The integrand behaves as $r^{2\\ell}$ and the divergence is at large $r$",
"The integrand behaves as $r^{2\\ell-1}$: logarithmic for $\\ell=0$, finite for $\\ell\\ge1$",
"For $\\ell=0$ the wavefunction vanishes at $r=0$",
"The integrand behaves as $r^{2\\ell-3}$ and diverges for all $\\ell$"
],
"answer": 1,
"why": "$R^2r^{-3}r^2\\sim r^{2\\ell-1}$: for $\\ell=0$ it is $1/r$ (log divergence), for $\\ell\\ge1$ it is integrable. For $s$ states the spin–orbit term is zero anyway, since $\\mathbf L\\cdot\\mathbf S=0$.",
"zh": "被积函数 $\\sim r^{2\\ell-1}$：$\\ell=0$ 对数发散，$\\ell\\ge1$ 收敛。"
},
{
"id": "L08-026",
"lec": "L08",
"type": "approx",
"level": 2,
"q": "First-order perturbation theory for $W=W_{\\rm mv}+W_D+W_{SO}$ in hydrogen level $n$ is controlled by the ratio $\\|W\\|/\\|H_0\\|\\sim\\langle p^2\\rangle/m^2c^2$. Using the virial theorem this equals",
"choices": [
"$(Z\\alpha/n)^2$",
"$Z\\alpha/n$",
"$m_e/m_p$",
"$(Z\\alpha)^4$"
],
"answer": 0,
"why": "$\\langle p^2\\rangle=2m|E_n|=m^2c^2(Z\\alpha)^2/n^2$, so the ratio is $(Z\\alpha/n)^2\\approx5\\times10^{-5}/n^2$. It is a square because energy is quadratic in $v$.",
"zh": "位力定理：$\\langle p^2\\rangle/m^2c^2=(Z\\alpha/n)^2$，微扰小参量。"
},
{
"id": "L08-027",
"lec": "L08",
"type": "approx",
"level": 2,
"q": "In the exact Dirac energy, $\\delta_j=j+\\frac12-\\sqrt{(j+\\frac12)^2-(Z\\alpha)^2}$. To leading order in $Z\\alpha$,",
"choices": [
"$\\delta_j\\approx\\frac{(Z\\alpha)^2}{j+\\frac12}$",
"$\\delta_j\\approx\\frac{(Z\\alpha)^2}{2(j+\\frac12)^2}$",
"$\\delta_j\\approx\\frac{(Z\\alpha)^2}{2j+1}$",
"$\\delta_j\\approx\\frac{(Z\\alpha)^4}{2j+1}$"
],
"answer": 2,
"why": "$\\sqrt{a^2-\\epsilon}\\approx a-\\frac{\\epsilon}{2a}$ with $a=j+\\frac12$, $\\epsilon=(Z\\alpha)^2$, so $\\delta_j\\approx\\frac{(Z\\alpha)^2}{2(j+1/2)}=\\frac{(Z\\alpha)^2}{2j+1}$. A drops the factor 2.",
"zh": "展开 $\\sqrt{a^2-\\epsilon}$：$\\delta_j\\approx\\frac{(Z\\alpha)^2}{2j+1}$。"
},
{
"id": "L08-028",
"lec": "L08",
"type": "approx",
"level": 1,
"q": "The exact Dirac energy is $E=mc^2\\left[1+\\left(\\frac{Z\\alpha}{n-\\delta_j}\\right)^2\\right]^{-1/2}$. To lowest order in $(Z\\alpha)^2$ (set $\\delta_j\\to0$) this gives",
"choices": [
"$E\\approx mc^2+\\frac{mc^2(Z\\alpha)^2}{2n^2}$",
"$E\\approx mc^2-\\frac{mc^2(Z\\alpha)^2}{n^2}$",
"$E\\approx mc^2-\\frac{mc^2(Z\\alpha)^4}{2n^2}$",
"$E\\approx mc^2-\\frac{mc^2(Z\\alpha)^2}{2n^2}$"
],
"answer": 3,
"why": "$(1+x)^{-1/2}\\approx1-\\frac x2$ with $x=(Z\\alpha/n)^2$ gives $mc^2+E_n$, the rest energy plus Bohr energy. The next order carries the fine structure.",
"zh": "$(1+x)^{-1/2}\\approx1-\\frac x2$：$E\\approx mc^2+E_n$（玻尔能量）。"
},
{
"id": "L08-029",
"lec": "L08",
"type": "approx",
"level": 2,
"q": "The Dirac equation with a point nucleus predicts $E(2s_{1/2})=E(2p_{1/2})$, yet $1057$ MHz is observed. Which neglected effect is responsible?",
"choices": [
"Coupling to the quantised electromagnetic field (QED, order $\\alpha^3\\,\\mathrm{Ry}$)",
"Higher orders of the Darwin term",
"The spin–orbit term, which was dropped",
"The reduced-mass correction of $E_n$"
],
"answer": 0,
"why": "Mass–velocity, Darwin and spin–orbit are all included in $E_{nj}$ and respect $j$-degeneracy. Reduced mass shifts both levels alike. Only the QED vacuum coupling depends on $\\ell$.",
"zh": "该劈裂来自被忽略的 QED（量子化电磁场），而非更高阶的 Dirac 项。"
},
{
"id": "L08-030",
"lec": "L08",
"type": "approx",
"level": 2,
"q": "A student treats $W_{SO}$ for $2p$ by non-degenerate perturbation theory in the basis $|m_\\ell,m_s\\rangle$, using diagonal elements $\\propto m_\\ell m_s$. Why is this wrong?",
"choices": [
"$W_{SO}$ vanishes for $2p$ states",
"Not diagonal ($L_\\pm S_\\mp$ mix states): use degenerate PT or $|j,m_j\\rangle$",
"First-order PT is never valid for a degenerate level",
"The diagonal elements are correct but need a factor 2"
],
"answer": 1,
"why": "$\\mathbf L\\cdot\\mathbf S=L_zS_z+\\frac12(L_+S_-+L_-S_+)$ connects states of equal $m_\\ell+m_s$. The $L_zS_z$ values are not the eigenvalues; the coupled basis diagonalises $W_{SO}$.",
"zh": "$\\mathbf L\\cdot\\mathbf S$ 在非耦合基下非对角，应取 $|j,m_j\\rangle$ 基。"
},
{
"id": "L08-031",
"lec": "L08",
"type": "approx",
"level": 3,
"q": "The reduced-mass correction shifts $E_2$ by a relative $m_e/m_p\\approx5\\times10^{-4}$, ten times the relative fine-structure size $\\alpha^2$. Why is it harmless when predicting the $2p_{3/2}-2p_{1/2}$ splitting?",
"choices": [
"It is smaller than fine structure",
"It vanishes for $p$ states",
"Depends on $n$ only: both levels shift equally; the splitting changes by $\\sim m_e/m_p$",
"It is already part of the Dirac energy formula"
],
"answer": 2,
"why": "A common shift of the whole $n=2$ shell cancels in the difference; its effect on the splitting is a relative $\\sim10^{-3}$ correction of a small quantity.",
"zh": "约化质量修正只依赖 $n$，对同一 $n$ 的两个能级平移相同，不影响劈裂。"
},
{
"id": "L08-032",
"lec": "L08",
"type": "approx",
"level": 3,
"q": "The Darwin term comes from $\\langle V(\\mathbf r+\\delta\\mathbf r)\\rangle\\simeq V+\\frac16\\langle\\delta r^2\\rangle\\nabla^2V$. Where does the $\\frac16$ come from?",
"choices": [
"$\\frac1{3!}$ from a third-order Taylor term",
"$\\frac12\\times\\frac12$ from two spin states",
"$\\frac1{6}=\\frac{1}{2\\pi}$ from the Compton wavelength",
"$\\frac12$ (second-order Taylor) times $\\frac13$ (isotropic average)"
],
"answer": 3,
"why": "Taylor in 3D: $\\frac12\\sum\\partial_i\\partial_jV\\langle\\delta x_i\\delta x_j\\rangle$, and isotropy gives $\\langle\\delta x_i\\delta x_j\\rangle=\\frac13\\delta_{ij}\\langle\\delta r^2\\rangle$; the first-order term averages to zero.",
"zh": "$\\frac16=\\frac12\\times\\frac13$：二阶泰勒项乘各向同性平均。"
},
{
"id": "L08-033",
"lec": "L08",
"type": "lab",
"level": 2,
"q": "In a Lamb–Retherford-type experiment a beam of metastable $2s_{1/2}$ atoms crosses a fixed-frequency microwave field in a variable static magnetic field. Which quantity is swept, and what is recorded?",
"choices": [
"The microwave frequency is swept at fixed $B$ and the hydrogen emission is imaged",
"The beam temperature is swept and the beam width recorded",
"Static $B$ is swept; metastable-atom flux at the detector shows dips",
"The nuclear spin is flipped and the 21 cm line is recorded"
],
"answer": 2,
"why": "The Zeeman shifts move the $2s$–$2p$ transition into resonance with the fixed microwave frequency at a particular $B$; at resonance atoms go to $2p$, decay, and the metastable signal drops.",
"zh": "固定微波频率、扫描静磁场 $B$，记录亚稳 $2s$ 原子流的共振下降。"
},
{
"id": "L08-034",
"lec": "L08",
"type": "lab",
"level": 2,
"q": "In such an experiment the $2s_{1/2}$ lifetime is $\\sim0.1$ s but $2p$ decays to $1s$ in $\\sim1.6$ ns. What makes the transition visible?",
"choices": [
"Resonant transfer $2s\\to2p$ empties the metastable beam, so the detected flux dips",
"The $2p$ atoms are detected directly because they live long",
"The microwave photons are counted after absorption by the beam",
"The beam is deflected by the radiation pressure of the microwaves"
],
"answer": 0,
"why": "The detector responds only to long-lived metastable atoms. A $2s\\to2p$ transition makes the atom decay within the flight path, so the signal falls at resonance.",
"zh": "$2p$ 寿命极短，共振时 $2s\\to2p$ 使亚稳束流减少，探测器信号下降。"
},
{
"id": "L08-035",
"lec": "L08",
"type": "lab",
"level": 2,
"q": "The temperature of a hydrogen discharge is lowered while Balmer-$\\alpha$ is observed. Which quantity changes and which does not?",
"choices": [
"The fine-structure splittings shrink; the Doppler width stays the same",
"The Doppler width $\\propto\\sqrt{T/M}$ shrinks; the fine-structure splittings stay the same",
"Both shrink in proportion to $\\sqrt T$",
"The splittings grow, because the atoms move more slowly"
],
"answer": 1,
"why": "The splittings are fixed by $\\alpha$, $n$, $j$ (set by atomic structure, not by the experimenter). The temperature only controls the thermal Doppler width, so cooling improves resolution.",
"zh": "温度只改变多普勒宽度（$\\propto\\sqrt{T/M}$），精细劈裂由原子结构决定。"
},
{
"id": "L08-036",
"lec": "L08",
"type": "lab",
"level": 3,
"q": "Saturated-absorption (Doppler-free) spectroscopy uses a strong pump and a weak counter-propagating probe from one laser. Which statement is right?",
"choices": [
"Pump power is scanned, probe frequency fixed; dip width equals the Doppler width",
"The magnetic field is scanned and the dip comes from atoms with the largest speed",
"Pump and probe must be co-propagating to address the same atoms",
"Frequency scanned, probe transmission read out; narrow dip from atoms with $v\\approx0$"
],
"answer": 3,
"why": "Only atoms with $v_\\parallel\\approx0$ are resonant with both beams; the pump bleaches them and the probe sees a narrow dip (width $\\sim$ natural width) inside the Doppler profile.",
"zh": "饱和吸收：扫激光频率，读探测光透射，$v\\approx0$ 原子给出窄的无多普勒凹陷。"
},
{
"id": "L08-037",
"lec": "L08",
"type": "lab",
"level": 3,
"q": "In the Lamb–Retherford experiment the zero-field $2s$–$2p_{1/2}$ splitting is obtained by extrapolation of resonance fields measured at several microwave frequencies. Why is extrapolation necessary?",
"choices": [
"$B$ tunes but also Zeeman-shifts the levels, mixing the splitting with $B$-dependent terms",
"The microwave frequency changes the Lamb shift",
"The Lamb shift itself grows linearly with $B$",
"The detector response depends on $B$"
],
"answer": 0,
"why": "$B$ is set directly, the level separation changes indirectly through the Zeeman effect. Fitting resonance positions versus frequency and extrapolating to $B=0$ isolates the atomic splitting.",
"zh": "$B$ 既是调谐量又引起塞曼移动，须外推到 $B=0$。"
},
{
"id": "L08-038",
"lec": "L08",
"type": "unit",
"level": 1,
"q": "The natural unit of fine-structure shifts, $\\alpha^2E_h/h$, is closest to",
"choices": [
"$175\\ \\mathrm{GHz}$",
"$350\\ \\mathrm{GHz}$",
"$2200\\ \\mathrm{GHz}$",
"$56\\ \\mathrm{GHz}$"
],
"answer": 1,
"why": "$\\alpha^2E_h=1.45$ meV and $1.45\\ \\mathrm{meV}\\times241.8\\ \\mathrm{THz/eV}=350$ GHz. A uses the Rydberg instead of the Hartree, C is $2\\pi\\times350$, D is $350/2\\pi$.",
"zh": "$\\alpha^2E_h/h\\approx350\\ \\mathrm{GHz}$（$E_h=2\\,\\mathrm{Ry}$，勿混 $2\\pi$）。"
},
{
"id": "L08-039",
"lec": "L08",
"type": "unit",
"level": 1,
"q": "A transition of $10.9\\ \\mathrm{GHz}$, the $n=2$ fine-structure splitting, corresponds to a wavelength of about",
"choices": [
"$2.7\\ \\mathrm{mm}$",
"$27\\ \\mathrm{cm}$",
"$2.7\\ \\mathrm{cm}$",
"$27\\ \\mu\\mathrm{m}$"
],
"answer": 2,
"why": "$\\lambda=c/\\nu=3\\times10^8/1.09\\times10^{10}=2.7\\times10^{-2}$ m, a microwave. Compare $10.9$ GHz $\\leftrightarrow0.365\\ \\mathrm{cm^{-1}}$.",
"zh": "$\\lambda=c/\\nu\\approx2.7\\ \\mathrm{cm}$（微波），对应 $0.365\\ \\mathrm{cm^{-1}}$。"
},
{
"id": "L08-040",
"lec": "L08",
"type": "unit",
"level": 2,
"q": "Rank these hydrogen frequencies from smallest to largest: Lamb shift $2s_{1/2}$–$2p_{1/2}$ (1.06 GHz), $1s$ hyperfine (1.42 GHz), $n=2$ fine structure $2p_{3/2}$–$2p_{1/2}$ (10.9 GHz), Lyman-$\\alpha$ ($2.5\\ \\mathrm{PHz}$).",
"choices": [
"Hyperfine < Lamb < fine structure < Lyman-$\\alpha$",
"Lamb < fine structure < hyperfine < Lyman-$\\alpha$",
"Hyperfine < fine structure < Lamb < Lyman-$\\alpha$",
"Lamb < hyperfine < fine structure < Lyman-$\\alpha$"
],
"answer": 3,
"why": "$1.06<1.42<10.9\\ \\mathrm{GHz}\\ll2.5\\times10^6$ GHz. Lamb shift and hyperfine are close but the Lamb shift is slightly smaller; Lyman-$\\alpha$ is a UV transition, $10^5$ times higher.",
"zh": "兰姆位移 1.06 < 超精细 1.42 < 精细 10.9 GHz $\\ll$ 莱曼-$\\alpha$。"
},
{
"id": "L08-041",
"lec": "L08",
"type": "unit",
"level": 3,
"q": "Measured in units of $m_ec^2$, the Lamb shift of hydrogen scales as $\\alpha^3\\,\\mathrm{Ry}\\times\\ln(1/\\alpha)$. Compared with Bohr ($\\alpha^2$) and fine structure ($\\alpha^4$), it therefore scales as",
"choices": [
"$\\alpha^5\\ln(1/\\alpha)$",
"$\\alpha^3\\ln(1/\\alpha)$",
"$\\alpha^4\\ln(1/\\alpha)$",
"$\\alpha^6\\ln(1/\\alpha)$"
],
"answer": 0,
"why": "$\\mathrm{Ry}=\\frac12\\alpha^2m_ec^2$, so $\\alpha^3\\mathrm{Ry}\\propto\\alpha^5m_ec^2$: one power of $\\alpha$ beyond fine structure, which is why the Lamb shift is below it ($1.06$ against $10.9$ GHz for $n=2$).",
"zh": "以 $m_ec^2$ 为单位：玻尔 $\\alpha^2$、精细 $\\alpha^4$、兰姆 $\\alpha^5\\ln$。"
},
{
"id": "L09-001",
"lec": "L09",
"type": "term",
"level": 1,
"q": "Which piece of the magnetic-dipole hyperfine Hamiltonian is the Fermi contact term?",
"choices": [
"$\\mathbf I\\cdot\\mathbf L/r^3$",
"$[3(\\mathbf S\\cdot\\hat r)(\\mathbf I\\cdot\\hat r)-\\mathbf S\\cdot\\mathbf I]/r^3$",
"$\\frac{8\\pi}{3}\\,\\mathbf I\\cdot\\mathbf S\\,\\delta^{(3)}(\\mathbf r)$",
"$\\frac{4\\pi}{3}\\,\\mathbf I\\cdot\\mathbf L\\,\\delta^{(3)}(\\mathbf r)$"
],
"answer": 2,
"why": "The contact term is the $\\delta$-function part of the dipole field acting on the electron spin and exists only where $\\psi(0)\\ne0$ ($s$ states). A is the orbital term, B the spin dipole–dipole term.",
"zh": "费米接触项（Fermi contact）：$\\frac{8\\pi}{3}\\mathbf I\\cdot\\mathbf S\\,\\delta$，仅 $s$ 态。"
},
{
"id": "L09-002",
"lec": "L09",
"type": "term",
"level": 1,
"q": "The Landé interval rule for $H_{\\rm hfs}=A\\,\\mathbf I\\cdot\\mathbf J/\\hbar^2$ states that the spacing between adjacent levels $F$ and $F-1$ is",
"choices": [
"$A\\,(F+1)$",
"$A\\,F$",
"$A\\,F/2$",
"$A\\,F(F+1)/2$"
],
"answer": 1,
"why": "$\\Delta E_F=\\frac A2[F(F+1)-I(I+1)-j(j+1)]$, so $\\Delta E_F-\\Delta E_{F-1}=\\frac A2\\cdot2F=AF$. C is the common slip of keeping the $\\frac12$ in the difference.",
"zh": "朗德间隔定则：相邻 $F$ 与 $F-1$ 能级间隔为 $AF$。"
},
{
"id": "L09-003",
"lec": "L09",
"type": "term",
"level": 1,
"q": "The nuclear magneton is",
"choices": [
"$\\mu_N=\\frac{e\\hbar}{2m_e}$",
"$\\mu_N=\\frac{e\\hbar}{m_p}$",
"$\\mu_N=\\frac{e^2}{4\\pi\\epsilon_0\\hbar c}$",
"$\\mu_N=\\frac{e\\hbar}{2m_p}$"
],
"answer": 3,
"why": "$\\mu_N$ is the Bohr magneton with $m_e\\to m_p$, so $\\mu_N=\\mu_B\\,m_e/m_p\\approx\\mu_B/1836$. A is $\\mu_B$; C is $\\alpha$.",
"zh": "核磁子 $\\mu_N=\\frac{e\\hbar}{2m_p}=\\mu_B\\frac{m_e}{m_p}$。"
},
{
"id": "L09-004",
"lec": "L09",
"type": "term",
"level": 2,
"q": "The projection theorem states that, inside a manifold of fixed $j$, a vector operator $\\mathbf V$ acts like",
"choices": [
"$\\frac{\\langle\\mathbf V\\cdot\\mathbf J\\rangle}{\\hbar^2j(j+1)}\\,\\mathbf J$",
"$\\frac{\\langle\\mathbf V\\cdot\\mathbf J\\rangle}{\\hbar^2j}\\,\\mathbf J$",
"$\\frac{\\langle\\mathbf V\\cdot\\mathbf J\\rangle}{\\hbar^2(j+1)}\\,\\mathbf J$",
"$\\frac{\\langle\\mathbf V^2\\rangle}{\\hbar^2j(j+1)}\\,\\mathbf J$"
],
"answer": 0,
"why": "$\\mathbf V\\to c\\mathbf J$, and dotting with $\\mathbf J$ gives $\\langle\\mathbf V\\cdot\\mathbf J\\rangle=c\\,\\hbar^2j(j+1)$. Only the component along the conserved $\\mathbf J$ survives time averaging.",
"zh": "投影定理：$\\mathbf V\\to\\frac{\\langle V\\cdot J\\rangle}{\\hbar^2 j(j+1)}\\mathbf J$。"
},
{
"id": "L09-005",
"lec": "L09",
"type": "term",
"level": 1,
"q": "For the state $5\\,{}^2S_{1/2}$, $F=2$ of $^{87}\\mathrm{Rb}$ (nuclear spin $I=\\frac32$), the quantum numbers $(J,I)$ are",
"choices": [
"$J=\\frac12,\\ I=2$",
"$J=\\frac32,\\ I=\\frac12$",
"$J=\\frac52,\\ I=\\frac32$",
"$J=\\frac12,\\ I=\\frac32$"
],
"answer": 3,
"why": "${}^2S_{1/2}$ means $S=\\frac12$, $L=0$, $J=\\frac12$. $F=2$ is the total angular momentum $F=I+J$ with $I=\\frac32$, not the nuclear spin itself.",
"zh": "$5\\,{}^2S_{1/2}$：$J=\\frac12$；$F=2=J+I$ 是总角动量，$I=\\frac32$。"
},
{
"id": "L09-006",
"lec": "L09",
"type": "term",
"level": 1,
"q": "In $H_{\\rm hfs}=A\\frac{\\mathbf I\\cdot\\mathbf J}{\\hbar^2}+B(\\dots)$, the constant $B$ is proportional to",
"choices": [
"the nuclear magnetic moment times the magnetic field at the nucleus",
"the nuclear quadrupole moment $Q$ times the electric field gradient at the nucleus",
"the nuclear charge radius times the electron density at the nucleus",
"the nuclear quadrupole moment times $\\langle r^{-3}\\rangle^2$"
],
"answer": 1,
"why": "$B=eQ\\langle\\partial^2\\phi_e/\\partial z^2\\rangle$: the rank-2 nuclear moment couples to the rank-2 field gradient. A describes $A$ instead.",
"zh": "$B\\propto eQ\\,\\partial_z^2\\phi$：核四极矩与电场梯度之积。"
},
{
"id": "L09-007",
"lec": "L09",
"type": "term",
"level": 1,
"q": "The 21 cm line of atomic hydrogen is the transition",
"choices": [
"$F=1\\to F=0$ of the $1s$ ground state, a magnetic-dipole spin flip",
"$2p_{3/2}\\to2p_{1/2}$, a fine-structure transition",
"$2s_{1/2}\\to2p_{1/2}$, the Lamb shift transition",
"$2p\\to1s$, the Lyman-$\\alpha$ line"
],
"answer": 0,
"why": "The electron spin flips relative to the proton in the ground state, at $1420.4$ MHz. It is extremely slow (lifetime $\\sim10^7$ years) yet observable in the vast amount of HI gas.",
"zh": "21 厘米线：氢 $1s$ 的 $F=1\\to0$ 超精细跃迁（自旋翻转）。"
},
{
"id": "L09-008",
"lec": "L09",
"type": "term",
"level": 2,
"q": "A hyperfine structure is called \"inverted\" when",
"choices": [
"the levels have $F<j$",
"the largest $F$ lies highest, which happens for $g_I>0$",
"the largest $F$ lies lowest, which happens for $A<0$ (e.g. $^{40}$K, $^3$He$^+$)",
"the quadrupole term exceeds the dipole term"
],
"answer": 2,
"why": "The sign of $A\\propto g_I$ decides the order. For $g_I<0$ the largest $F$ is lowest, i.e. inverted. For $g_I>0$ (H, alkali) the largest $F$ is on top.",
"zh": "倒转结构（inverted）：$g_I<0$ 时 $A<0$，最大 $F$ 能级最低。"
},
{
"id": "L09-009",
"lec": "L09",
"type": "term",
"level": 3,
"q": "A data sheet quotes $g_I=-0.000995$ for $^{87}$Rb with the convention $\\boldsymbol\\mu_I=-g_I\\mu_B\\mathbf I/\\hbar$. In the convention $\\boldsymbol\\mu_I=+g_I\\mu_N\\mathbf I/\\hbar$ the nuclear $g$-factor is about",
"choices": [
"$-1.83$",
"$+5.4\\times10^{-7}$",
"$-0.000995$",
"$+1.83$"
],
"answer": 3,
"why": "The moment is $\\mu_I=+0.000995\\,\\mu_B$ per unit of $I$, and $\\mu_B/\\mu_N=1836$ gives $1.83$. The sign flips with the convention and the unit changes by $m_p/m_e$.",
"zh": "换算：$\\mu_B\\to\\mu_N$ 乘 1836，且两种约定符号相反。"
},
{
"id": "L09-010",
"lec": "L09",
"type": "calc",
"level": 1,
"q": "How many hyperfine sublevels $|F,m_F\\rangle$ in total does the $6S_{1/2}$ ground state of $^{133}$Cs ($I=\\frac72$) contain?",
"choices": [
"8",
"16",
"14",
"18"
],
"answer": 1,
"why": "$(2j+1)(2I+1)=2\\times8=16$, as $F=3$ (7 states) plus $F=4$ (9 states). Counting states is a quick check of any coupling.",
"zh": "态数 $(2j+1)(2I+1)=16$，即 $F=3$（7）加 $F=4$（9）。"
},
{
"id": "L09-011",
"lec": "L09",
"type": "calc",
"level": 2,
"q": "In the ground state of $^{87}$Rb ($j=\\frac12$, $I=\\frac32$) with $H=A\\,\\mathbf I\\cdot\\mathbf J/\\hbar^2$, the shift of the $F=2$ level is",
"choices": [
"$+\\frac34A$",
"$+\\frac32A$",
"$+\\frac14A$",
"$-\\frac54A$"
],
"answer": 0,
"why": "$K=F(F+1)-I(I+1)-j(j+1)=6-\\frac{15}4-\\frac34=\\frac32$ and $\\Delta E=\\frac A2K=\\frac34A$. D is the shift of $F=1$.",
"zh": "$\\Delta E_F=\\frac A2K$，$K=\\frac32$，故 $+\\frac34A$。"
},
{
"id": "L09-012",
"lec": "L09",
"type": "calc",
"level": 3,
"q": "For $^6$Li ($J=\\frac12$, $I=1$, $g_J\\simeq2$) use $g_F=g_J\\frac{F(F+1)+J(J+1)-I(I+1)}{2F(F+1)}$. For $F=\\frac12$ one finds",
"choices": [
"$g_F=+\\frac23$",
"$g_F=-\\frac43$",
"$g_F=-\\frac23$",
"$g_F=-\\frac13$"
],
"answer": 2,
"why": "Numerator $\\frac34+\\frac34-2=-\\frac12$, denominator $\\frac32$, so $g_F=2\\cdot(-\\frac13)=-\\frac23$. B forgets the 2 in the denominator, D sets $g_J=1$.",
"zh": "$g_F=g_J\\frac{F(F+1)+J(J+1)-I(I+1)}{2F(F+1)}=-\\frac23$。"
},
{
"id": "L09-013",
"lec": "L09",
"type": "calc",
"level": 1,
"q": "In $A_{n\\ell j}\\propto\\frac{Z^3}{n^3(\\ell+\\frac12)\\,j(j+1)}$, the factor $\\frac{1}{(\\ell+\\frac12)j(j+1)}$ for an $s_{1/2}$ state equals",
"choices": [
"$\\frac43$",
"$\\frac83$",
"$\\frac23$",
"$\\frac38$"
],
"answer": 1,
"why": "$\\ell=0$, $j=\\frac12$ gives $\\frac12\\cdot\\frac34=\\frac38$ in the denominator, so the factor is $\\frac83$. It reproduces the Fermi contact result $\\frac83$. D is the inverse.",
"zh": "$\\ell=0,j=\\frac12$：$\\frac{1}{\\frac12\\cdot\\frac34}=\\frac83$，与接触项一致。"
},
{
"id": "L09-014",
"lec": "L09",
"type": "calc",
"level": 3,
"q": "For $^{87}$Rb $5P_{3/2}$ ($j=I=\\frac32$) the interval between $F'=2$ and $F'=1$ is $2A-B$. With $A/h=84.72$ MHz and $B/h=12.50$ MHz it is",
"choices": [
"$156.9\\ \\mathrm{MHz}$",
"$169.4\\ \\mathrm{MHz}$",
"$181.9\\ \\mathrm{MHz}$",
"$72.2\\ \\mathrm{MHz}$"
],
"answer": 0,
"why": "$2\\times84.72-12.50=156.94$. B is the pure-dipole interval $2A$, C has the wrong sign of $B$, and D is the $F'=1$–$F'=0$ interval $A-B$.",
"zh": "四极项破坏间隔定则：$2A-B=156.9\\ \\mathrm{MHz}$。"
},
{
"id": "L09-015",
"lec": "L09",
"type": "calc",
"level": 2,
"q": "The hyperfine constant scales as $\\frac{1}{(\\ell+\\frac12)j(j+1)}$ at fixed $n$. The ratio $A(2p_{1/2})/A(2s_{1/2})$ is",
"choices": [
"$\\frac18$",
"$\\frac1{24}$",
"$\\frac13$",
"$3$"
],
"answer": 2,
"why": "$(\\ell+\\frac12)j(j+1)$ is $\\frac98$ for $2p_{1/2}$ and $\\frac38$ for $2s_{1/2}$, so the ratio is $\\frac13$ (59.2 against 177.7 MHz). $\\frac1{24}$ is $A_{2p_{1/2}}/A_{1s}$.",
"zh": "$(\\ell+\\frac12)j(j+1)$：$\\frac98$ 对 $\\frac38$，故比值 $\\frac13$。"
},
{
"id": "L09-016",
"lec": "L09",
"type": "calc",
"level": 3,
"q": "With $A\\propto g_IZ^3$ at fixed $n,\\ell,j$ and $g_I=+5.586$ (H) or $-4.255$ ($^3$He$^+$, $Z=2$), the ratio $A(^3\\mathrm{He}^+\\,1s)/A(\\mathrm H\\,1s)$ is",
"choices": [
"$+6.1$",
"$-3.0$",
"$-0.76$",
"$-6.1$"
],
"answer": 3,
"why": "$\\frac{-4.255\\times2^3}{5.586}=-6.09$. The negative sign inverts the structure. B uses $Z^2$, C omits the $Z^3$.",
"zh": "$A\\propto g_IZ^3$：比值 $-6.1$，负号即倒转。"
},
{
"id": "L09-017",
"lec": "L09",
"type": "calc",
"level": 1,
"q": "For H $1s$, $\\langle\\mathbf I\\cdot\\mathbf S\\rangle$ in the $F=0$ level, in units of $\\hbar^2$, is",
"choices": [
"$+\\frac14$",
"$-\\frac34$",
"$-\\frac14$",
"$0$"
],
"answer": 1,
"why": "$\\mathbf I\\cdot\\mathbf S=\\frac12[F(F+1)-\\frac34-\\frac34]$; for $F=0$ this is $-\\frac34$ (singlet), for $F=1$ it is $+\\frac14$. The splitting is $A\\,(\\frac14+\\frac34)=A$.",
"zh": "$F=0$ 单态：$\\langle I\\cdot S\\rangle=-\\frac34\\hbar^2$；$F=1$ 为 $+\\frac14$。"
},
{
"id": "L09-018",
"lec": "L09",
"type": "calc",
"level": 2,
"q": "Deuterium has $I=1$ and $A/h=218$ MHz in its $1s$ ground state. The splitting between $F=\\frac32$ and $F=\\frac12$ is",
"choices": [
"$218\\ \\mathrm{MHz}$",
"$109\\ \\mathrm{MHz}$",
"$327\\ \\mathrm{MHz}$",
"$436\\ \\mathrm{MHz}$"
],
"answer": 2,
"why": "For $j=\\frac12$ the splitting is $A(I+\\frac12)=\\frac32A=327$ MHz, i.e. $A\\cdot F$ with $F=\\frac32$ (measured 327.4 MHz). The H-like value $A$ holds only for $I=\\frac12$.",
"zh": "$j=\\frac12$：劈裂 $A(I+\\frac12)=\\frac32A=327\\ \\mathrm{MHz}$。"
},
{
"id": "L09-019",
"lec": "L09",
"type": "pic",
"level": 1,
"q": "Which picture of the H $1s$ hyperfine structure is correct for $g_p>0$?",
"choices": [
"The singlet $F=0$ lies above the triplet $F=1$",
"$F=1$ is two-fold degenerate and lies $A/2$ above $F=0$",
"Both levels coincide and only $m_F$ splits them",
"A triplet $F=1$ lies $A$ above the singlet $F=0$; the $(2F+1)$-weighted mean is unshifted"
],
"answer": 3,
"why": "$\\Delta E_1=+\\frac A4$ (3 states) and $\\Delta E_0=-\\frac{3A}4$ (1 state): $3\\cdot\\frac14-\\frac34=0$. The splitting is $A$, the 21 cm line.",
"zh": "$F=1$（三重）比 $F=0$（单态）高 $A$，加权平均为零。"
},
{
"id": "L09-020",
"lec": "L09",
"type": "pic",
"level": 2,
"q": "In $^3$He$^+$ $1s$ the nuclear $g$-factor is negative ($g_I=-4.255$). Which level scheme results?",
"choices": [
"The singlet $F=0$ lies above the triplet $F=1$ (inverted)",
"The triplet $F=1$ lies above the singlet $F=0$ as in hydrogen",
"$F=0$ and $F=1$ are degenerate",
"The $F=1$ triplet splits into three equally spaced levels"
],
"answer": 0,
"why": "$A\\propto g_I<0$ reverses the order: $\\Delta E_F=\\frac A2K$ is positive for $F=0$ ($K=-\\frac32$) and negative for $F=1$. The magnitude is large, $|A|/h=8.7$ GHz, since $Z^3=8$.",
"zh": "$g_I<0$：$A<0$，$F=0$ 在 $F=1$ 之上（倒转）。"
},
{
"id": "L09-021",
"lec": "L09",
"type": "pic",
"level": 3,
"q": "A uniformly magnetised sphere has $\\mathbf B=\\frac{2\\mu_0}{3}\\mathbf M$ inside. Shrinking it to a point at fixed moment $\\boldsymbol\\mu=\\mathbf MV$, the field of the point dipole contains an extra term",
"choices": [
"$\\frac{\\mu_0}{3}\\,\\boldsymbol\\mu\\,\\delta^{(3)}(\\mathbf r)$",
"$\\frac{8\\pi\\mu_0}{3}\\,\\boldsymbol\\mu\\,\\delta^{(3)}(\\mathbf r)$",
"$\\frac{2}{3\\mu_0}\\,\\boldsymbol\\mu\\,\\delta^{(3)}(\\mathbf r)$",
"$\\frac{2\\mu_0}{3}\\,\\boldsymbol\\mu\\,\\delta^{(3)}(\\mathbf r)$"
],
"answer": 3,
"why": "$\\mathbf M=\\boldsymbol\\mu/V$ and $V\\delta^{(3)}$ becomes the point limit. In the Hamiltonian $\\frac{2\\mu_0}{3}=\\frac{\\mu_0}{4\\pi}\\cdot\\frac{8\\pi}3$, the source of the $\\frac{8\\pi}3$ in the contact term.",
"zh": "点偶极场含 $\\frac{2\\mu_0}{3}\\mu\\,\\delta(\\mathbf r)$，即接触项的 $\\frac{8\\pi}{3}$。"
},
{
"id": "L09-022",
"lec": "L09",
"type": "pic",
"level": 2,
"q": "Classically, why can a vector operator such as $\\mathbf L$ or $\\mathbf S$ be replaced by its projection on $\\mathbf J$ inside a fixed-$j$ level?",
"choices": [
"It is parallel to $\\mathbf J$ at all times",
"It precesses about the nuclear spin $\\mathbf I$",
"It precesses fast about the conserved $\\mathbf J$; only its part along $\\mathbf J$ stays",
"Its perpendicular components are zero at $t=0$"
],
"answer": 2,
"why": "$\\mathbf V$ is not fixed in direction, but precesses around $\\mathbf J$; averaged over many periods, the perpendicular components cancel and the parallel one remains.",
"zh": "$\\mathbf V$ 绕守恒的 $\\mathbf J$ 快速进动，时间平均后只剩沿 $\\mathbf J$ 的分量。"
},
{
"id": "L09-023",
"lec": "L09",
"type": "pic",
"level": 2,
"q": "Hydrogen $n=2$: which ordering of splittings, largest to smallest, is right? ($2p_{3/2}$–$2p_{1/2}$ fine, $2s_{1/2}$–$2p_{1/2}$ Lamb, $2s_{1/2}$ hyperfine, $2p_{3/2}$ hyperfine.)",
"choices": [
"Lamb > fine > $2s$ hfs > $2p_{3/2}$ hfs",
"fine (10.9 GHz) > Lamb (1.06 GHz) > $2s$ hfs (178 MHz) > $2p_{3/2}$ hfs (24 MHz)",
"fine > $2s$ hfs > Lamb > $2p_{3/2}$ hfs",
"fine > Lamb > $2p_{3/2}$ hfs > $2s$ hfs"
],
"answer": 1,
"why": "The $s$ state has the largest hyperfine splitting ($A_{2s}=\\frac18A_{1s}$) and the $2p_{3/2}$ the smallest ($2A=\\frac{1}{60}A_{1s}$). All are far below the fine structure.",
"zh": "氢 $n=2$：精细 > 兰姆 > $2s$ 超精细 > $2p_{3/2}$ 超精细。"
},
{
"id": "L09-024",
"lec": "L09",
"type": "pic",
"level": 3,
"q": "In $^{87}$Rb $5P_{3/2}$ the measured intervals from the top are $F'=3\\to2$: 266.7, $2\\to1$: 156.9, $1\\to0$: 72.2 MHz. Relative to the pure dipole pattern $3A:2A:A$ (254.2, 169.4, 84.7 MHz), the measured pattern",
"choices": [
"has a larger top interval and smaller lower intervals, from the quadrupole term",
"is exactly proportional to $3:2:1$",
"has all intervals larger, since $B>0$ adds to each",
"has a smaller top interval and larger lower intervals"
],
"answer": 0,
"why": "The intervals are $3A+B$, $2A-B$, $A-B$ with $B>0$: the top is raised by $B$, the others lowered. A uniform $3:2:1$ would mean $B=0$.",
"zh": "四极项使间隔变为 $3A+B,\\ 2A-B,\\ A-B$，偏离 $3:2:1$。"
},
{
"id": "L09-025",
"lec": "L09",
"type": "pic",
"level": 2,
"q": "In a vector picture of hyperfine coupling, $\\mathbf J$ and $\\mathbf I$ precess about $\\mathbf F$. Which consequence is right?",
"choices": [
"$m_j$ and $m_I$ are both conserved",
"$F$ is not conserved but $m_j$ is",
"$j$ is not conserved, $m_I$ is",
"$m_j$ and $m_I$ are not conserved; $F$ and $m_F$ are"
],
"answer": 3,
"why": "$H_{\\rm hfs}\\propto\\mathbf I\\cdot\\mathbf J$ is invariant under joint rotations, so it commutes with $\\mathbf F$. The diagonal $A\\,m_jm_I$ become eigenvalues only in a strong field (hyperfine Paschen–Back).",
"zh": "$\\mathbf I\\cdot\\mathbf J$ 与 $\\mathbf F$ 对易，$F,m_F$ 守恒，$m_j,m_I$ 不守恒。"
},
{
"id": "L09-026",
"lec": "L09",
"type": "approx",
"level": 2,
"q": "Hyperfine structure is computed inside one fine-structure level $|n\\ell j\\rangle$, neglecting mixing with other $j$. The controlling small parameter is",
"choices": [
"$(Z\\alpha)^2\\sim10^{-4}$",
"$\\Delta E_{\\rm HFS}/\\Delta E_{\\rm FS}\\sim g_I\\frac{m_e}{Zm_p}\\sim10^{-3}$",
"$m_p/m_e\\sim10^3$",
"$I/j$"
],
"answer": 1,
"why": "Mixing of different $j$ is suppressed by the hyperfine-to-fine-structure ratio. $(Z\\alpha)^2$ controls the fine structure relative to $E_n$ instead.",
"zh": "在同一 $j$ 内处理超精细：小参量 $\\sim g_I\\frac{m_e}{Zm_p}\\sim10^{-3}$。"
},
{
"id": "L09-027",
"lec": "L09",
"type": "approx",
"level": 2,
"q": "For a hydrogen $2p$ electron, which part of $H_{\\rm hfs}$ vanishes exactly?",
"choices": [
"The orbital term $\\mathbf I\\cdot\\mathbf L/r^3$",
"The spin dipole–dipole term",
"The Fermi contact term, since $\\psi(0)=0$",
"All three vanish"
],
"answer": 2,
"why": "Contact needs electron density at the nucleus, which is zero for $\\ell\\ge1$ ($\\psi\\propto r^\\ell$). The orbital and dipolar terms $\\propto\\langle r^{-3}\\rangle$ remain, and give the weaker $p$-state hyperfine splitting.",
"zh": "$\\ell\\ge1$：$\\psi(0)=0$，接触项为零；轨道和偶极项仍在。"
},
{
"id": "L09-028",
"lec": "L09",
"type": "approx",
"level": 2,
"q": "In $(\\mathbf p+e\\mathbf A)^2$ with $\\mathbf A$ the vector potential of the nuclear dipole, the term $e^2A^2$ is dropped because",
"choices": [
"it is second order in $\\mu_I$, hence negligible next to the term linear in $\\mu_I$",
"$\\mathbf A=0$ at the position of the electron",
"it is cancelled by the Darwin term",
"$\\nabla\\cdot\\mathbf A\\ne0$ in Coulomb gauge"
],
"answer": 0,
"why": "$\\mathbf A\\propto\\boldsymbol\\mu_I$, so $A^2\\propto\\mu_I^2\\sim10^{-6}$ smaller than the linear term. The cross term $e(\\mathbf p\\cdot\\mathbf A+\\mathbf A\\cdot\\mathbf p)=2e\\,\\mathbf A\\cdot\\mathbf p$ gives the orbital term.",
"zh": "$A^2$ 项是 $\\mu_I$ 的二阶量，可忽略；线性项给出轨道项。"
},
{
"id": "L09-029",
"lec": "L09",
"type": "approx",
"level": 2,
"q": "Predicting the hyperfine intervals of a state with the pure $A\\,\\mathbf I\\cdot\\mathbf J$ interval rule fails when a neglected quadrupole term exists. Which state of the list needs it?",
"choices": [
"H $2p_{3/2}$ ($I=\\frac12$)",
"$^{87}$Rb $5P_{1/2}$ ($j=\\frac12$)",
"$^6$Li $2P_{3/2}$ ($I=1$, $j=\\frac32$)",
"$^{133}$Cs $6S_{1/2}$ ($j=\\frac12$)"
],
"answer": 2,
"why": "The quadrupole operator needs $I\\ge1$ and $j\\ge1$; otherwise the denominator $2I(2I-1)j(2j-1)$ vanishes and $B$ does not exist. Only $^6$Li $2P_{3/2}$ qualifies.",
"zh": "电四极项要求 $I\\ge1$ 且 $j\\ge1$：只有 $^6$Li $2P_{3/2}$。"
},
{
"id": "L09-030",
"lec": "L09",
"type": "approx",
"level": 3,
"q": "Expanding the nuclear charge energy in the electron potential, the first term is $Ze\\,\\phi_e(0)$ and the second couples a nuclear electric dipole $\\mathbf d_n$ to $\\nabla\\phi_e$. Why is the second term absent?",
"choices": [
"$\\nabla\\phi_e=0$ at the nucleus",
"$\\mathbf d_n$ is parity-odd, nuclear states have definite parity: diagonal elements vanish",
"It is cancelled by the monopole term",
"The Wigner–Eckart theorem forbids $k=1$ for $I=\\frac12$ only"
],
"answer": 1,
"why": "Electric multipoles of odd rank are parity-odd, so they have no diagonal matrix elements in a parity eigenstate. The first non-trivial electric term is the rank-2 quadrupole.",
"zh": "电偶极矩宇称为奇，核态有确定宇称，故不存在静态电偶极矩。"
},
{
"id": "L09-031",
"lec": "L09",
"type": "approx",
"level": 2,
"q": "Why does the hydrogenic formula for $A_{ns}$ with $Z=1$ fail for the $^{87}$Rb ground state?",
"choices": [
"$^{87}$Rb has $I=\\frac32$, which the formula excludes",
"The contact term vanishes for alkali atoms",
"Relativistic corrections are absent in hydrogen",
"The valence $s$ electron penetrates the core: $|\\psi(0)|^2\\gg$ its $Z=1$ value"
],
"answer": 3,
"why": "$|\\psi(0)|^2$ sets the contact term; penetration into the inner shells makes the electron see nearly the full nucleus, so alkali $A$ values are much larger.",
"zh": "价电子穿透内壳层，核处密度 $|\\psi(0)|^2$ 大增，不能用 $Z=1$ 的氢公式。"
},
{
"id": "L09-032",
"lec": "L09",
"type": "lab",
"level": 2,
"q": "In a hydrogen maser, atoms pass an inhomogeneous magnetic field and enter a storage bulb inside a microwave cavity tuned near $1420$ MHz. Which statement is right?",
"choices": [
"Field selects the upper state, cavity tuned to the line; output frequency set by the atoms",
"The cavity length alone fixes the emitted frequency, independent of the atoms",
"The field flips the nuclear spin and the maser emits at the Larmor frequency",
"The gas pressure sets the output frequency directly"
],
"answer": 0,
"why": "State selection (Stern–Gerlach) creates the population inversion; the cavity only provides feedback for stimulated emission at the atomic $F=1\\to0$ frequency, which is what the output oscillation reads out.",
"zh": "氢脉泽：磁场选态产生粒子数反转，输出频率由原子跃迁决定。"
},
{
"id": "L09-033",
"lec": "L09",
"type": "lab",
"level": 2,
"q": "In a caesium fountain clock the microwave frequency is scanned across the $F=3\\leftrightarrow4$ resonance near $9.19$ GHz. What is read out and used to lock the oscillator?",
"choices": [
"The microwave power transmitted through the cavity",
"Fraction of atoms in $F=4$ (fluorescence) versus microwave frequency",
"The deflection of the atoms by the magnetic field gradient",
"The beat note of two optical lasers"
],
"answer": 1,
"why": "The microwave frequency is set; the transferred population (fluorescence of the final state) is the observable, with a peak or fringe at resonance used as the discriminator.",
"zh": "扫微波频率，读出末态（$F=4$）原子比例（荧光），据此锁频。"
},
{
"id": "L09-034",
"lec": "L09",
"type": "lab",
"level": 2,
"q": "The Cs ground-state hyperfine transition has an essentially unlimited natural lifetime. What then limits the linewidth of a fountain clock?",
"choices": [
"The spontaneous decay rate of $F=4$",
"The size of the hyperfine constant $A$",
"The number of $m_F$ sublevels",
"The finite interaction time $T$ of the atoms with the microwaves (width $\\sim1/T$)"
],
"answer": 3,
"why": "A long-lived transition is limited by the observation time; fountains toss cold atoms up and let them fall through the cavity, giving $T\\sim$ 0.5 s and sub-Hz resolution.",
"zh": "自然寿命极长，线宽由相互作用时间 $T$ 限制（$\\sim1/T$）。"
},
{
"id": "L09-035",
"lec": "L09",
"type": "lab",
"level": 3,
"q": "Cs clocks use $|4,0\\rangle\\leftrightarrow|3,0\\rangle$. In a weak bias field the energy is $E=g_Fm_F\\mu_BB$ (plus quadratic terms). Why this pair?",
"choices": [
"For $m_F=0$ both levels have no linear Zeeman shift, so stray fields hardly shift the line",
"It has the largest linear Zeeman shift and can be tuned most easily",
"Only $m_F=0$ states are coupled by the microwaves",
"Hyperfine energies do not depend on $B$ at all"
],
"answer": 0,
"why": "The linear term is $\\propto m_F$ and vanishes for $m_F=0$; only the small quadratic shift remains. D is wrong: levels with $m_F\\ne0$ do shift, which is the point of the choice.",
"zh": "$m_F=0$ 无线性塞曼移动，对杂散磁场不敏感。"
},
{
"id": "L09-036",
"lec": "L09",
"type": "lab",
"level": 2,
"q": "A $^6$Li beam in the $F=\\frac12$ ground state crosses a field gradient $B'$ (Stern–Gerlach). The force on level $m_F$ is $-g_Fm_F\\mu_BB'$. Which statement is right?",
"choices": [
"One beam, because $F=\\frac12$ is a singlet",
"Three beams, because $I=1$",
"Two beams ($m_F=\\pm\\frac12$), separation $\\propto B'$ (the quantity set directly)",
"Two beams whose separation is independent of $B'$"
],
"answer": 2,
"why": "$F=\\frac12$ has two $m_F$ states with opposite force. The experimenter sets $B'$ (and flight time); the deflection on the screen scales linearly with it.",
"zh": "$F=\\frac12$ 有两个 $m_F$，偏转与设定的梯度 $B'$ 成正比。"
},
{
"id": "L09-037",
"lec": "L09",
"type": "lab",
"level": 2,
"q": "A radio astronomer maps the Milky Way in the 21 cm line. What is set, and what is derived?",
"choices": [
"Pointing and band are set; Doppler shift $\\Delta\\nu/\\nu$ gives the gas radial velocity",
"The hyperfine splitting is set by the telescope and its width gives the velocity",
"The telescope tunes the proton spin to match the cloud",
"The intensity gives the velocity and the frequency gives the density"
],
"answer": 0,
"why": "The splitting is atomic and fixed (1420.4 MHz); the observer chooses direction and frequency range. $v_r=c\\,\\Delta\\nu/\\nu$ yields rotation curves; intensity relates to the amount of HI gas.",
"zh": "21 cm：设定指向和接收频段；用多普勒频移 $v_r=c\\Delta\\nu/\\nu$ 得速度。"
},
{
"id": "L09-038",
"lec": "L09",
"type": "unit",
"level": 1,
"q": "The hydrogen ground-state hyperfine transition at $1420$ MHz corresponds to an energy $h\\nu$ closest to",
"choices": [
"$37\\ \\mu\\mathrm{eV}$",
"$5.9\\ \\mu\\mathrm{eV}$",
"$0.59\\ \\mu\\mathrm{eV}$",
"$5.9\\ \\mathrm{meV}$"
],
"answer": 1,
"why": "$1.42\\times10^9\\times4.136\\times10^{-15}=5.9\\times10^{-6}$ eV. A is $2\\pi h\\nu$; the scale is microelectronvolts.",
"zh": "$h\\nu=5.9\\ \\mu\\mathrm{eV}$（勿混 $2\\pi$ 与 $\\hbar$）。"
},
{
"id": "L09-039",
"lec": "L09",
"type": "unit",
"level": 2,
"q": "The 21 cm photon energy $h\\nu$ at $1420$ MHz corresponds to a temperature $h\\nu/k_B$ of about",
"choices": [
"$6.8\\ \\mathrm{K}$",
"$6.8\\ \\mathrm{mK}$",
"$68\\ \\mathrm{mK}$",
"$430\\ \\mathrm{mK}$"
],
"answer": 2,
"why": "$h/k_B=4.8\\times10^{-11}$ K/Hz, so $1.42\\times10^9\\times4.8\\times10^{-11}=0.068$ K. D is $2\\pi\\times68$ mK; the cosmic microwave background (2.7 K) excites the line.",
"zh": "$h\\nu/k_B\\approx68\\ \\mathrm{mK}$（$h/k_B=4.8\\times10^{-11}\\ \\mathrm{K/Hz}$）。"
},
{
"id": "L09-040",
"lec": "L09",
"type": "unit",
"level": 1,
"q": "The $^{133}$Cs clock transition at $9\\,192\\,631\\,770$ Hz has a wavelength closest to",
"choices": [
"$3.3\\ \\mathrm{mm}$",
"$33\\ \\mathrm{cm}$",
"$33\\ \\mu\\mathrm{m}$",
"$3.3\\ \\mathrm{cm}$"
],
"answer": 3,
"why": "$\\lambda=c/\\nu=3.00\\times10^8/9.19\\times10^9=3.3\\times10^{-2}$ m, a microwave. Compare 21.1 cm for the hydrogen hyperfine line.",
"zh": "$\\lambda=c/\\nu=3.3\\ \\mathrm{cm}$（微波）。"
},
{
"id": "L09-041",
"lec": "L09",
"type": "unit",
"level": 1,
"q": "The nuclear magneton expressed as a frequency per field, $\\mu_N/h$, is closest to",
"choices": [
"$14\\ \\mathrm{GHz/T}$",
"$7.6\\ \\mathrm{MHz/T}$",
"$76\\ \\mathrm{kHz/T}$",
"$1.4\\ \\mathrm{MHz/T}$"
],
"answer": 1,
"why": "$\\mu_B/h=14.0$ GHz/T and $\\mu_N=\\mu_B/1836$ gives $7.6$ MHz/T. A is $\\mu_B/h$, and D is $\\mu_B/h$ per gauss.",
"zh": "$\\mu_N/h=\\frac{14.0\\ \\mathrm{GHz/T}}{1836}=7.6\\ \\mathrm{MHz/T}$。"
},
{
"id": "L10-001",
"lec": "L10",
"type": "term",
"level": 1,
"q": "In the weak-field (anomalous) Zeeman effect $E=g_Jm_j\\mu_BB$. Which expression is the Landé factor $g_J$ (take $g_s=2$)?",
"choices": [
"$g_J=1+\\frac{j(j+1)+s(s+1)-\\ell(\\ell+1)}{2j(j+1)}$",
"$g_J=1+\\frac{j(j+1)+\\ell(\\ell+1)-s(s+1)}{2j(j+1)}$",
"$g_J=\\frac{j(j+1)+s(s+1)-\\ell(\\ell+1)}{2j(j+1)}$",
"$g_J=1+\\frac{j(j+1)+s(s+1)-\\ell(\\ell+1)}{2\\ell(\\ell+1)}$"
],
"answer": 0,
"why": "Projecting $\\mathbf L+2\\mathbf S=\\mathbf J+\\mathbf S$ on $\\mathbf J$ with $\\mathbf S\\cdot\\mathbf J=\\frac12(J^2+S^2-L^2)$ gives this. Swapping $\\ell$ and $s$ would give $g=1$ for $S_{1/2}$ instead of the correct 2.",
"zh": "朗德 $g_J$ 因子：$g_J=1+\\frac{j(j+1)+s(s+1)-\\ell(\\ell+1)}{2j(j+1)}$。"
},
{
"id": "L10-002",
"lec": "L10",
"type": "term",
"level": 1,
"q": "A weak-field Zeeman pattern in which upper and lower level have different $g_J$ (spin involved), giving more than three lines, is called the",
"choices": [
"normal Zeeman effect",
"Paschen–Back effect",
"anomalous Zeeman effect",
"linear Stark effect"
],
"answer": 2,
"why": "Normal Zeeman: $S=0$, $g_J=1$, equal spacing $\\mu_BB$, three lines (Lorentz triplet). Different $g_J$ in the two levels splits them unequally: the anomalous effect.",
"zh": "反常塞曼效应：上下能级 $g_J$ 不同，谱线多于三条。"
},
{
"id": "L10-003",
"lec": "L10",
"type": "term",
"level": 2,
"q": "Inside a fixed-$j$ level a vector operator obeys $\\mathbf V\\to c\\,\\mathbf J$ (projection theorem). Which constant $c$?",
"choices": [
"$c=\\frac{\\langle\\mathbf V\\cdot\\mathbf J\\rangle}{\\hbar^2j(j+1)}$",
"$c=\\frac{\\langle\\mathbf V\\cdot\\mathbf J\\rangle}{\\hbar^2j^2}$",
"$c=\\frac{\\langle\\mathbf V^2\\rangle}{\\hbar^2j(j+1)}$",
"$c=\\langle\\mathbf V\\cdot\\mathbf J\\rangle\\,\\hbar^2j(j+1)$"
],
"answer": 0,
"why": "Wigner–Eckart gives one number $c$; contracting with $\\mathbf J$ gives $\\langle\\mathbf V\\cdot\\mathbf J\\rangle=c\\,\\hbar^2j(j+1)$. Only the component along $\\mathbf J$ survives the fast precession.",
"zh": "投影定理：$\\mathbf V\\to c\\mathbf J$，$c\\propto\\langle\\mathbf V\\cdot\\mathbf J\\rangle$。"
},
{
"id": "L10-004",
"lec": "L10",
"type": "term",
"level": 2,
"q": "Breit–Rabi energies ($J=\\frac12$): $E=-\\frac{\\Delta E}{2(2I+1)}\\pm\\frac{\\Delta E}{2}\\sqrt{R}$ with $x=g_J\\mu_BB/\\Delta E$. Which radicand $R$?",
"choices": [
"$R=1+\\frac{4mx}{2I+1}+x^2$",
"$R=1+\\frac{2mx}{2I+1}+x^2$",
"$R=1+\\frac{4mx}{2I+1}+x$",
"$R=1+\\frac{4mx}{I}+x^2$"
],
"answer": 0,
"why": "Check: for $x\\to0$ the slope must be $g_Fm\\mu_B$ with $g_F=\\pm g_J/(2I+1)$, which needs $4mx/(2I+1)$ under the root. The $x^2$ term is $(g_J\\mu_BB)^2$ and gives the curvature and the Paschen–Back limit.",
"zh": "Breit–Rabi 根号内：$1+\\frac{4mx}{2I+1}+x^2$。"
},
{
"id": "L10-005",
"lec": "L10",
"type": "term",
"level": 2,
"q": "Hydrogen $2p$ with Zeeman term dominating spin–orbit ($\\xi$ = spin–orbit constant). To first order in $\\xi$ the energy in this Paschen–Back regime is",
"choices": [
"$E_2+\\mu_BB(m_\\ell+m_s)+\\xi\\hbar^2m_\\ell m_s$",
"$E_2+\\mu_BB(2m_\\ell+m_s)+\\xi\\hbar^2m_\\ell m_s$",
"$E_2+g_Jm_j\\mu_BB+\\xi\\hbar^2m_\\ell m_s$",
"$E_2+\\mu_BB(m_\\ell+2m_s)+\\xi\\hbar^2m_\\ell m_s$"
],
"answer": 3,
"why": "Zeeman is diagonal in the uncoupled basis $|m_\\ell m_s\\rangle$ with $g_s=2$ on spin; only the diagonal part $l_zs_z$ of $\\mathbf l\\cdot\\mathbf s$ survives at first order. $g_Jm_j$ belongs to the opposite (weak-field) limit.",
"zh": "帕邢–巴克区：$E=E_2+\\mu_BB(m_\\ell+2m_s)+\\xi\\hbar^2m_\\ell m_s$。"
},
{
"id": "L10-006",
"lec": "L10",
"type": "term",
"level": 1,
"q": "The hyperfine transition $m_F=0\\to m_F=0$, whose frequency depends on $B$ only at second order, is called the",
"choices": [
"stretched-state transition",
"clock transition",
"cycling transition",
"Feshbach resonance"
],
"answer": 1,
"why": "For $m=0$ the first-order Breit–Rabi term vanishes and the shift is $\\propto x^2$; atomic clocks use this field-insensitive line.",
"zh": "钟跃迁：$m_F=0\\to0$，一阶塞曼位移为零，仅 $\\propto B^2$。"
},
{
"id": "L10-007",
"lec": "L10",
"type": "calc",
"level": 2,
"q": "Landé factor $g_J$ of $^2D_{3/2}$ ($s=\\frac12$, $\\ell=2$, $j=\\frac32$, $g_s=2$) is",
"choices": [
"$g_J=\\frac65$",
"$g_J=\\frac43$",
"$g_J=\\frac25$",
"$g_J=\\frac45$"
],
"answer": 3,
"why": "$g_J=1+\\frac{\\frac{15}4+\\frac34-6}{2\\cdot\\frac{15}4}=1-\\frac15=\\frac45$. $\\frac65$ is only the orbital part $\\langle l_z\\rangle/m_j$; $\\frac43$ is the $^2P_{3/2}$ value.",
"zh": "$^2D_{3/2}$：$g_J=1-\\frac15=\\frac45$。"
},
{
"id": "L10-008",
"lec": "L10",
"type": "calc",
"level": 2,
"q": "$^{87}$Rb ground state, weak field: $g_F=+\\frac12$ for $F=2$. The linear shift of $|F=2,m_F=2\\rangle$ per gauss is about ($\\mu_B/h=1.40$ MHz/G)",
"choices": [
"$+0.70\\ \\mathrm{MHz}$",
"$+1.40\\ \\mathrm{MHz}$",
"$+2.80\\ \\mathrm{MHz}$",
"$+0.35\\ \\mathrm{MHz}$"
],
"answer": 1,
"why": "$E/h=g_Fm_F(\\mu_B/h)B=\\frac12\\cdot2\\cdot1.40=1.40$ MHz per G. $0.70$ MHz is the shift per unit $m_F$ (forgetting $m_F=2$).",
"zh": "$E=g_Fm_F\\mu_BB$：$\\frac12\\cdot2\\cdot1.40=1.40\\ \\mathrm{MHz/G}$。"
},
{
"id": "L10-009",
"lec": "L10",
"type": "calc",
"level": 2,
"q": "$^{133}$Cs ($I=\\frac72$, $J=\\frac12$, $g_J=2$). The weak-field Landé factor of the $F=3$ ground level is",
"choices": [
"$g_F=+\\frac14$",
"$g_F=-\\frac12$",
"$g_F=-\\frac14$",
"$g_F=-\\frac18$"
],
"answer": 2,
"why": "Alkali rule $g_F=\\pm1/(I+\\frac12)$ for $F=I\\pm\\frac12$: $-\\frac14$ for $F=3$ ($+\\frac14$ is $F=4$). Direct: $2\\cdot\\frac{12+\\frac34-\\frac{63}4}{24}=-\\frac14$.",
"zh": "铯 $F=3$：$g_F=-\\frac14$（$F=4$ 为 $+\\frac14$）。"
},
{
"id": "L10-010",
"lec": "L10",
"type": "calc",
"level": 2,
"q": "Hydrogen $2p$ in a very strong field, spin–orbit neglected. How many distinct energies $\\mu_BB(m_\\ell+2m_s)$ occur?",
"choices": [
"3",
"5",
"4",
"6"
],
"answer": 1,
"why": "Values: $+2,+1,0,0,-1,-2$ in units of $\\mu_BB$. Six states but only five distinct energies, since $(m_\\ell,m_s)=(-1,+\\frac12)$ and $(+1,-\\frac12)$ both give 0.",
"zh": "强场 $2p$：6 个态，$m_\\ell+2m_s$ 共 5 个不同能量。"
},
{
"id": "L10-011",
"lec": "L10",
"type": "calc",
"level": 2,
"q": "Free-electron ESR at fixed microwave frequency $9.5$ GHz with $g_s=2$ and $hf=g_s\\mu_BB$. The resonant field is about ($\\mu_B/h=14.0$ GHz/T)",
"choices": [
"$0.68\\ \\mathrm{T}$",
"$0.17\\ \\mathrm{T}$",
"$3.4\\ \\mathrm{T}$",
"$0.34\\ \\mathrm{T}$"
],
"answer": 3,
"why": "$B=hf/(g_s\\mu_B)=9.5/28.0$ T $=0.34$ T. Using $\\mu_B$ instead of $2\\mu_B$ gives the factor-2 error $0.68$ T.",
"zh": "ESR 共振 $B=hf/(g_s\\mu_B)=0.34\\ \\mathrm{T}$，注意 $g_s=2$。"
},
{
"id": "L10-012",
"lec": "L10",
"type": "calc",
"level": 3,
"q": "Hydrogen 1s, $I=J=\\frac12$, $x=g_J\\mu_BB/\\Delta E_{\\rm hfs}$. Using Breit–Rabi, the stretched state $|F=1,m_F=+1\\rangle$ has energy at $x=1$ of",
"choices": [
"$\\frac54\\Delta E_{\\rm hfs}$",
"$\\frac14\\Delta E_{\\rm hfs}$",
"$\\frac34\\Delta E_{\\rm hfs}$",
"$\\Delta E_{\\rm hfs}$"
],
"answer": 2,
"why": "$m=1,\\ 2I+1=2$: root $=\\sqrt{1+2x+x^2}=1+x=2$, so $E=-\\frac14\\Delta E+\\frac12\\Delta E\\cdot2=\\frac34\\Delta E$. $\\frac54$ comes from the wrong sign of the first term.",
"zh": "伸展态：$\\sqrt{(1+x)^2}=1+x$，故 $E=\\frac34\\Delta E$。"
},
{
"id": "L10-013",
"lec": "L10",
"type": "calc",
"level": 3,
"q": "$^{87}$Rb ($m=1.44\\times10^{-25}$ kg), $|F=2,m_F=-1\\rangle$ ($g_F=+\\frac12$), field gradient $100$ G/cm. The magnetic force divided by the weight $mg$ is about ($\\mu_B=9.27\\times10^{-24}$ J/T)",
"choices": [
"0.3",
"30",
"300",
"3"
],
"answer": 3,
"why": "$F=g_F|m_F|\\mu_B\\,\\partial B/\\partial x=\\frac12\\cdot9.27\\times10^{-24}\\cdot1\\ \\mathrm{T/m}=4.6\\times10^{-24}$ N, while $mg=1.4\\times10^{-24}$ N. Note $100$ G/cm $=1$ T/m.",
"zh": "力 $F=g_F|m_F|\\mu_B B'\\approx3mg$；$100\\ \\mathrm{G/cm}=1\\ \\mathrm{T/m}$。"
},
{
"id": "L10-014",
"lec": "L10",
"type": "pic",
"level": 2,
"q": "Breit–Rabi diagram of a $J=\\frac12$ atom with $I=\\frac32$. Which levels are exactly straight lines in $B$ at all fields?",
"choices": [
"only the levels with $m_F=0$",
"only the stretched states $m_F=\\pm2$",
"all $F=2$ levels",
"all $F=1$ levels"
],
"answer": 1,
"why": "$m_F$ is conserved for any $B$; the stretched states form $1\\times1$ blocks, the root is a perfect square, so they are linear. $F$ itself is good only at weak field.",
"zh": "伸展态 $m_F=\\pm(I+\\frac12)$ 为 $1\\times1$ 块，随 $B$ 严格线性。"
},
{
"id": "L10-015",
"lec": "L10",
"type": "pic",
"level": 1,
"q": "For a level $^2P_{3/2}$ the magnetic moment $\\boldsymbol\\mu$ is not parallel to $\\mathbf J$, since $g_s\\neq g_L$. In a weak field the atom effectively sees",
"choices": [
"the full $\\boldsymbol\\mu$, which precesses about $\\mathbf B$ only",
"zero net moment, because the average of $\\boldsymbol\\mu$ vanishes",
"the moment of the spin alone, $2\\mu_B\\mathbf S/\\hbar$",
"only the projection of $\\boldsymbol\\mu$ on $\\mathbf J$ (fast precession about $\\mathbf J$)"
],
"answer": 3,
"why": "Spin–orbit coupling makes $\\mathbf L,\\mathbf S$ precess rapidly about $\\mathbf J$, so only the component along $\\mathbf J$ survives: $\\boldsymbol\\mu_{\\rm eff}\\propto g_J\\mathbf J$.",
"zh": "$\\mathbf L,\\mathbf S$ 绕 $\\mathbf J$ 快速进动，只剩沿 $\\mathbf J$ 的投影。"
},
{
"id": "L10-016",
"lec": "L10",
"type": "pic",
"level": 2,
"q": "Breit–Rabi diagram of H 1s (4 levels). At large $x$ the levels group into",
"choices": [
"a triplet ($F=1$) and a singlet ($F=0$), as at $B=0$",
"two pairs with slopes $\\pm\\mu_N$ (nuclear moment)",
"four equally spaced parallel lines",
"two pairs by $m_J=\\pm\\frac12$, with slopes $\\pm\\mu_B$"
],
"answer": 3,
"why": "For $\\mu_BB\\gg A$ the basis $|m_J,m_I\\rangle$ is good: $E\\approx g_Jm_J\\mu_BB$ with $g_J=2$, so slopes $\\pm\\mu_B$; $m_I$ only splits each pair by $\\sim A/2$.",
"zh": "强场：按 $m_J=\\pm\\frac12$ 分成两组，斜率 $\\pm\\mu_B$。"
},
{
"id": "L10-017",
"lec": "L10",
"type": "pic",
"level": 1,
"q": "Electron spin in $\\mathbf B=B\\hat z$ (charge $-e$, moment antiparallel to $\\mathbf S$). Which state is the upper ESR level?",
"choices": [
"$m_s=-\\frac12$, moment antiparallel to $\\mathbf B$",
"neither: both stay degenerate for $\\ell=0$",
"it depends on the principal quantum number $n$",
"$m_s=+\\frac12$, moment antiparallel to $\\mathbf B$"
],
"answer": 3,
"why": "$E=g_e\\mu_BBm_s$ with $g_e>0$: $m_s=+\\frac12$ lies at $+\\mu_B B$. The lines through $E_n$ with slopes $\\pm\\mu_B$ are the same for every $n$ (s states).",
"zh": "电子带负电：$m_s=+\\frac12$ 为 ESR 上能级，斜率 $\\pm\\mu_B$。"
},
{
"id": "L10-018",
"lec": "L10",
"type": "pic",
"level": 2,
"q": "Which $^{87}$Rb ground state cannot be held at a minimum of $|\\mathbf B|$ in a static magnetic trap (its energy falls with $|B|$)?",
"choices": [
"$|F=2,m_F=+2\\rangle$",
"$|F=2,m_F=+1\\rangle$",
"$|F=2,m_F=-2\\rangle$",
"$|F=1,m_F=-1\\rangle$"
],
"answer": 2,
"why": "Trappable states are weak-field seekers with $g_Fm_F>0$. For $|2,-2\\rangle$, $g_Fm_F=-1$: it is a strong-field seeker; a static $|\\mathbf B|$ maximum is forbidden in free space.",
"zh": "强场寻求态（$g_Fm_F<0$）无法静磁阱囚禁。"
},
{
"id": "L10-019",
"lec": "L10",
"type": "pic",
"level": 3,
"q": "Hydrogen $2p$ (no hyperfine) from weak to strong field. Which levels are exactly straight lines in $B$ at all fields?",
"choices": [
"the $m_j=\\pm\\frac32$ states",
"all $j=\\frac32$ states",
"the $m_j=\\pm\\frac12$ states",
"none, since $j$ is not conserved"
],
"answer": 0,
"why": "$m_j$ is conserved, so the $6\\times6$ problem splits into blocks: $m_j=\\pm\\frac32$ are $1\\times1$ (linear), $m_j=\\pm\\frac12$ are $2\\times2$ and curve (avoided crossing).",
"zh": "$m_j$ 守恒：$m_j=\\pm\\frac32$ 为 $1\\times1$ 块（直线），$\\pm\\frac12$ 弯曲。"
},
{
"id": "L10-020",
"lec": "L10",
"type": "approx",
"level": 1,
"q": "Using $E=g_Jm_j\\mu_BB$ inside the $(2j+1)$-fold level (Landé) is legitimate when",
"choices": [
"$\\mu_BB\\ll$ the fine-structure splitting",
"$\\mu_BB\\ll k_BT$",
"$\\mu_BB\\gg$ the fine-structure splitting",
"$\\mu_BB\\ll13.6$ eV only"
],
"answer": 0,
"why": "The neglected matrix elements of $H_Z$ between $j=\\frac32$ and $\\frac12$ are small only if $\\mu_BB\\ll\\Delta E_{\\rm FS}$. Being small against the binding energy is true but irrelevant: it does not control the mixing.",
"zh": "弱场条件：$\\mu_BB\\ll$ 精细结构劈裂。"
},
{
"id": "L10-021",
"lec": "L10",
"type": "approx",
"level": 2,
"q": "Within one $j$ level $E=g_Jm_j\\mu_BB$ is linear. In the intermediate field regime the levels curve. Which neglected term is responsible?",
"choices": [
"the diamagnetic term $\\propto B^2r_\\perp^2$",
"matrix elements of $H_Z$ between $j=\\frac32$ and $j=\\frac12$ with the same $m_j$",
"the nuclear Zeeman term $-g_I\\mu_NI_zB$",
"the QED correction $g_s=2.0023$"
],
"answer": 1,
"why": "The projection theorem says nothing about off-diagonal elements between different $j$; they push the levels apart (level repulsion) and give curvature. The other terms are tiny at laboratory fields.",
"zh": "弯曲来自 $H_Z$ 在不同 $j$ 之间的非对角元（能级排斥）。"
},
{
"id": "L10-022",
"lec": "L10",
"type": "approx",
"level": 3,
"q": "$^{87}$Rb, $x=g_J\\mu_BB/\\Delta E_{\\rm hfs}\\ll1$, $\\Delta E_{\\rm hfs}/h=6.83$ GHz, $g_J=2$. Expanding Breit–Rabi, the $|1,0\\rangle\\to|2,0\\rangle$ line shifts by about",
"choices": [
"$575\\ \\mathrm{Hz/G}\\times B$",
"$575\\ \\mathrm{Hz/G^2}\\times B^2$",
"$1.4\\ \\mathrm{MHz/G}\\times B$",
"$1.15\\ \\mathrm{kHz/G^2}\\times B^2$"
],
"answer": 1,
"why": "For $m=0$: $\\sqrt{1+x^2}\\approx1+x^2/2$, each level moves by $\\pm\\Delta E\\,x^2/4$, the line by $\\Delta E\\,x^2/2=(g_J\\mu_BB)^2/2\\Delta E=575$ Hz/G$^2\\cdot B^2$. No linear term.",
"zh": "钟跃迁二阶位移 $\\Delta E\\,x^2/2\\approx575\\ \\mathrm{Hz/G^2}$。"
},
{
"id": "L10-023",
"lec": "L10",
"type": "approx",
"level": 3,
"q": "In the Zeeman problem of $2p$ one drops the mass–velocity and Darwin terms. For the splitting pattern within the $2p$ manifold this is legitimate because",
"choices": [
"they act only on the radial variable and shift all sublevels equally",
"they are much smaller than the spin–orbit term $\\xi\\,\\mathbf l\\cdot\\mathbf s$",
"they vanish identically for $p$ states",
"they are time dependent and average to zero"
],
"answer": 0,
"why": "All three are of order $\\alpha^2$ Ry. The scalars commute with $\\mathbf l$, $\\mathbf s$ and give a constant times the unit matrix inside $(n,\\ell)$: no splitting, no mixing. The mass–velocity term does not vanish for $p$ states.",
"zh": "质量–速度项与 Darwin 项是标量，使 $(n,\\ell)$ 内能级整体平移。"
},
{
"id": "L10-024",
"lec": "L10",
"type": "approx",
"level": 2,
"q": "Hydrogen $2p$ at $B=10$ T ($\\mu_B/h=14.0$ GHz/T); the fine-structure splitting is $11$ GHz. The appropriate treatment is",
"choices": [
"uncoupled basis $|m_\\ell m_s\\rangle$; spin–orbit diagonal at first order",
"coupled basis $|j m_j\\rangle$ with Landé $g_j$ for each $j$",
"degenerate PT inside the $j=\\frac32$ level only",
"no perturbative treatment is possible"
],
"answer": 0,
"why": "$\\mu_BB/h=140$ GHz $\\gg11$ GHz: Zeeman is the largest term, so its eigenbasis (uncoupled) is the zeroth-order basis. Spin–orbit adds $\\xi\\hbar^2m_\\ell m_s$.",
"zh": "$\\mu_BB\\gg\\Delta E_{\\rm FS}$：用非耦合基，自旋轨道作一阶修正。"
},
{
"id": "L10-025",
"lec": "L10",
"type": "approx",
"level": 2,
"q": "The nuclear Zeeman term $-g_I\\mu_NI_zB$ is smaller than the electron one by about $\\mu_N/\\mu_B\\approx1/1800$. Neglecting it is NOT legitimate when the target is",
"choices": [
"the Stern–Gerlach splitting of silver atoms",
"the frequency of NMR (nuclear spin-flip) transitions",
"the ESR line of a free electron",
"the Zeeman shift of the Rb ground state to 10 %"
],
"answer": 1,
"why": "NMR transitions are driven by exactly this term, so dropping it removes the phenomenon. For the other targets it is a $\\sim10^{-3}$ correction.",
"zh": "核塞曼项比电子项小 $\\mu_N/\\mu_B$，但 NMR 正是它。"
},
{
"id": "L10-026",
"lec": "L10",
"type": "lab",
"level": 1,
"q": "A typical ESR spectrometer holds the microwave frequency $f$ fixed and sweeps $B$. What is recorded, and where is the resonance?",
"choices": [
"fluorescence of a probe laser; peak at $B=0$",
"deflection of an atom beam; peak at $B=hf/g_s\\mu_B$",
"absorbed microwave power vs $B$; peak at $B=hf/g_s\\mu_B$",
"transmitted power; dip at $B=2hf/g_s\\mu_B$"
],
"answer": 2,
"why": "Set directly: $f$ (fixed) and $B$ (swept). Read out: absorption when $hf=g_s\\mu_BB$. Factor $2$ lives in $g_s$, not in the resonance position.",
"zh": "ESR：固定 $f$ 扫 $B$，记录微波吸收，共振于 $hf=g_s\\mu_BB$。"
},
{
"id": "L10-027",
"lec": "L10",
"type": "lab",
"level": 1,
"q": "Why is $B$ swept at fixed $f$ in X-band ESR rather than $f$ at fixed $B$?",
"choices": [
"the Landé factor depends on the microwave frequency",
"a sweep of $f$ would change the electron $g$-factor",
"the microwave cavity has a narrow fixed resonance, whereas $B$ is easy to tune",
"the resonance condition contains no $f$"
],
"answer": 2,
"why": "Resonance $hf=g_s\\mu_BB$ is equivalent for either sweep; the choice is technical: a high-$Q$ cavity works only near its fixed $f$. $g$ is a property of the atom, not of $f$.",
"zh": "腔共振频率固定，磁场易连续调节，故扫 $B$。"
},
{
"id": "L10-028",
"lec": "L10",
"type": "lab",
"level": 2,
"q": "Stern–Gerlach (silver atoms, fixed length and speed). Which single change doubles the separation of the two spots on the screen?",
"choices": [
"doubling the field gradient $\\partial B/\\partial z$",
"doubling the field magnitude $B_0$ at fixed gradient",
"doubling the atom speed",
"doubling the oven temperature"
],
"answer": 0,
"why": "Force $F=\\mp g_Fm_F\\mu_B\\,\\partial B/\\partial z$ sets the deflection $\\propto F/mv^2$. A uniform $B_0$ exerts no force; higher speed or oven temperature reduces the deflection.",
"zh": "SG 偏转由梯度决定，$\\propto\\partial B/\\partial z$，与均匀场大小无关。"
},
{
"id": "L10-029",
"lec": "L10",
"type": "lab",
"level": 3,
"q": "Rb microwave spectroscopy: the frequency is scanned and atoms transferred are counted. The $|1,1\\rangle\\to|2,2\\rangle$ line lies $4.2$ MHz above the zero-field hyperfine frequency. With $g_{F=2}=\\frac12$, $g_{F=1}=-\\frac12$, $\\mu_B/h=1.4$ MHz/G, $B\\approx$",
"choices": [
"$3.0$ G",
"$6.0$ G",
"$2.0$ G",
"$1.5$ G"
],
"answer": 2,
"why": "Shift $=(\\frac12\\cdot2+\\frac12\\cdot1)\\mu_BB=1.5\\times1.4=2.1$ MHz/G, so $B=2$ G. Using $1.4$ MHz/G or $0.7$ MHz/G alone ignores that both levels move.",
"zh": "线位移 $1.5\\mu_BB=2.1\\ \\mathrm{MHz/G}$，故 $B=2\\ \\mathrm{G}$。"
},
{
"id": "L10-030",
"lec": "L10",
"type": "lab",
"level": 3,
"q": "A $^{87}$Rb atom in $|2,1\\rangle$ ($g_F=\\frac12$) is just levitated by a vertical gradient $B'$ set via the coil current. $B'$ is about ($m=1.44\\times10^{-25}$ kg, $\\mu_B=9.27\\times10^{-24}$ J/T)",
"choices": [
"$15\\ \\mathrm{G/cm}$",
"$60\\ \\mathrm{G/cm}$",
"$120\\ \\mathrm{G/cm}$",
"$30\\ \\mathrm{G/cm}$"
],
"answer": 3,
"why": "Balance $g_Fm_F\\mu_BB'=mg$: $B'=1.42\\times10^{-24}/(0.5\\cdot9.27\\times10^{-24})=0.31$ T/m $=31$ G/cm. $|2,2\\rangle$ would need only half of this.",
"zh": "悬浮条件 $g_Fm_F\\mu_BB'=mg$：$B'\\approx30\\ \\mathrm{G/cm}$。"
},
{
"id": "L10-031",
"lec": "L10",
"type": "unit",
"level": 2,
"q": "A proton (spin $\\frac12$, $g_p=5.586$, $\\mu_N/h=7.62$ MHz/T) in $B=1$ T. The NMR frequency $g_p\\mu_NB/h$ is about",
"choices": [
"$7.6\\ \\mathrm{MHz}$",
"$43\\ \\mathrm{MHz}$",
"$28\\ \\mathrm{GHz}$",
"$430\\ \\mathrm{MHz}$"
],
"answer": 1,
"why": "$5.586\\times7.62=42.6$ MHz per tesla: nuclear transitions are $\\sim660$ times lower than the ESR line ($28$ GHz/T).",
"zh": "质子 NMR：$g_p\\mu_NB/h=42.6\\ \\mathrm{MHz}$（1 T）。"
},
{
"id": "L10-032",
"lec": "L10",
"type": "unit",
"level": 1,
"q": "$\\mu_B\\times1$ T divided by $k_B$ is closest to",
"choices": [
"$67\\ \\mathrm{mK}$",
"$6.7\\ \\mathrm{K}$",
"$0.67\\ \\mathrm{K}$",
"$67\\ \\mu\\mathrm{K}$"
],
"answer": 2,
"why": "$\\mu_B/k_B=0.672$ K/T; equivalently $\\mu_B\\times1$ G $=k_B\\times67\\ \\mu$K. Mixing G and T gives the factor $10^4$ slips.",
"zh": "$\\mu_B/k_B=0.67\\ \\mathrm{K/T}$，即 $67\\ \\mu\\mathrm{K/G}$。"
},
{
"id": "L11-001",
"lec": "L11",
"type": "term",
"level": 1,
"q": "For a static field along $z$, the matrix element $\\langle n\\ell m|z|n'\\ell'm'\\rangle$ is non-zero only for",
"choices": [
"$\\ell'=\\ell,\\ m'=m\\pm1$",
"$\\ell'=\\ell\\pm1,\\ m'=m\\pm1$",
"$\\ell'=\\ell\\pm1,\\ m'=m$",
"$\\ell'=\\ell\\pm2,\\ m'=m$"
],
"answer": 2,
"why": "$z$ is odd under parity (so $\\ell+\\ell'$ odd, $\\Delta\\ell=\\pm1$) and the $q=0$ component of a vector operator ($\\Delta m=0$). $\\Delta m=\\pm1$ belongs to $x\\pm iy$.",
"zh": "$z$ 的选择定则：$\\Delta\\ell=\\pm1$，$\\Delta m=0$（宇称 + $q=0$）。"
},
{
"id": "L11-002",
"lec": "L11",
"type": "term",
"level": 2,
"q": "Second-order PT defines the polarizability by $\\Delta E=-\\frac12\\alpha_0\\mathcal E^2$. Which expression is $\\alpha_0$ of state $g$?",
"choices": [
"$e^2\\sum_{k\\neq g}\\frac{|\\langle k|z|g\\rangle|^2}{E_k-E_g}$",
"$2e^2\\sum_{k\\neq g}\\frac{|\\langle k|z|g\\rangle|^2}{E_k-E_g}$",
"$2e^2\\sum_{k\\neq g}\\frac{|\\langle k|z|g\\rangle|}{E_k-E_g}$",
"$2e^2\\sum_{k\\neq g}\\frac{|\\langle k|z|g\\rangle|^2}{(E_k-E_g)^2}$"
],
"answer": 1,
"why": "Second order gives $\\Delta E=-e^2\\mathcal E^2\\sum|\\langle k|z|g\\rangle|^2/(E_k-E_g)$; writing it as $-\\frac12\\alpha_0\\mathcal E^2$ puts the factor 2 into $\\alpha_0$. Squared matrix element, first power of the denominator.",
"zh": "静态极化率：$\\alpha_0=2e^2\\sum|\\langle k|z|g\\rangle|^2/(E_k-E_g)$。"
},
{
"id": "L11-003",
"lec": "L11",
"type": "term",
"level": 1,
"q": "For a far-detuned two-level atom ($\\Delta=\\omega-\\omega_0$, $\\Gamma$ = linewidth) the optical dipole potential scales as",
"choices": [
"$U_{\\rm dip}\\propto\\frac{\\Gamma}{\\Delta}\\,I(\\mathbf r)$",
"$U_{\\rm dip}\\propto\\frac{\\Gamma}{\\Delta^2}\\,I(\\mathbf r)$",
"$U_{\\rm dip}\\propto\\frac{\\Gamma^2}{\\Delta}\\,I(\\mathbf r)$",
"$U_{\\rm dip}\\propto\\frac{\\Delta}{\\Gamma}\\,I(\\mathbf r)$"
],
"answer": 0,
"why": "The dipole potential is the real part of the polarizability times $I$: $U\\propto(\\Gamma/\\Delta)I$, sign set by the detuning. $\\Gamma/\\Delta^2$ is the scaling of the scattering rate.",
"zh": "偶极势 $U_{\\rm dip}\\propto(\\Gamma/\\Delta)I$；散射率 $\\propto\\Gamma^2/\\Delta^2$。"
},
{
"id": "L11-004",
"lec": "L11",
"type": "term",
"level": 2,
"q": "Far detuned from a two-level resonance, how is the scattering rate $\\Gamma_{\\rm sc}$ related to the dipole potential $U_{\\rm dip}$?",
"choices": [
"$\\hbar\\Gamma_{\\rm sc}=\\frac{\\Delta}{\\Gamma}\\,U_{\\rm dip}$",
"$\\hbar\\Gamma_{\\rm sc}=\\left(\\frac{\\Gamma}{\\Delta}\\right)^2U_{\\rm dip}$",
"$\\hbar\\Gamma_{\\rm sc}=\\frac{\\Gamma}{2\\Delta}\\,U_{\\rm dip}$",
"$\\hbar\\Gamma_{\\rm sc}=\\frac{\\Gamma}{\\Delta}\\,U_{\\rm dip}$"
],
"answer": 3,
"why": "$U\\propto I/\\Delta$ and $\\Gamma_{\\rm sc}\\propto I/\\Delta^2$, so their ratio is $\\Gamma/\\Delta$ (positive in both signs of $\\Delta$). Far from resonance the scattering is suppressed by one more power of $\\Gamma/\\Delta$.",
"zh": "$\\hbar\\Gamma_{\\rm sc}=(\\Gamma/\\Delta)U_{\\rm dip}$：失谐越大散射越弱。"
},
{
"id": "L11-005",
"lec": "L11",
"type": "term",
"level": 2,
"q": "Dressed two-level atom, $\\Delta=\\omega-\\omega_0$, $|\\Delta|\\gg\\Omega$. The AC Stark (light) shift of the ground state is",
"choices": [
"$\\delta E_g=-\\frac{\\hbar\\Omega^2}{4\\Delta}$",
"$\\delta E_g=+\\frac{\\hbar\\Omega^2}{4\\Delta}$",
"$\\delta E_g=+\\frac{\\hbar\\Omega^2}{2\\Delta}$",
"$\\delta E_g=+\\frac{\\hbar\\Omega}{2}$"
],
"answer": 1,
"why": "Expanding $\\pm\\frac\\hbar2\\sqrt{\\Delta^2+\\Omega^2}$ for $|\\Delta|\\gg\\Omega$ gives $\\pm\\hbar\\Omega^2/4|\\Delta|$ beyond $\\pm\\hbar|\\Delta|/2$. With $\\Delta<0$ (red) the ground state goes down; the excited state shifts oppositely.",
"zh": "光频移：$\\delta E_g=+\\hbar\\Omega^2/4\\Delta$，红失谐基态下移。"
},
{
"id": "L11-006",
"lec": "L11",
"type": "term",
"level": 1,
"q": "A wavelength at which two atomic states have the same dynamic polarizability $\\alpha(\\omega)$, so the transition between them is not shifted by the trap light, is called the",
"choices": [
"Raman–Nath wavelength",
"de Broglie wavelength",
"magic wavelength",
"Lamb–Dicke wavelength"
],
"answer": 2,
"why": "Equal $\\alpha_g(\\omega)=\\alpha_e(\\omega)$ means equal light shifts for both states and no trap shift of the clock line: the principle of optical lattice clocks.",
"zh": "魔幻波长：两态极化率相等，跃迁频率不受阱光影响。"
},
{
"id": "L11-007",
"lec": "L11",
"type": "calc",
"level": 2,
"q": "Hydrogen $n=2$ (spin and fine structure ignored) in $\\mathcal E=10$ kV/cm. With $ea_0=8.48\\times10^{-30}$ C m and $h=6.63\\times10^{-34}$ J s, the upper linear Stark level lies above the unshifted level by",
"choices": [
"$77\\ \\mathrm{GHz}$",
"$38\\ \\mathrm{GHz}$",
"$13\\ \\mathrm{GHz}$",
"$6.1\\ \\mathrm{GHz}$"
],
"answer": 1,
"why": "$\\Delta E=3ea_0\\mathcal E=2.5\\times10^{-23}$ J, i.e. $38$ GHz. $77$ GHz is the splitting between the two shifted levels; $6.1$ GHz wrongly divides by $2\\pi$.",
"zh": "$\\Delta E=3ea_0\\mathcal E$：$10\\ \\mathrm{kV/cm}$ 时约 $38\\ \\mathrm{GHz}$。"
},
{
"id": "L11-008",
"lec": "L11",
"type": "calc",
"level": 1,
"q": "Hydrogen $n=2$, spin ignored: of $\\{2s,2p_0,2p_{+1},2p_{-1}\\}$, how many states are shifted to first order in a static field $\\mathcal E\\hat z$?",
"choices": [
"1",
"3",
"4",
"2"
],
"answer": 3,
"why": "Only $\\langle2s|z|2p_0\\rangle=-3a_0$ is non-zero ($\\Delta m=0$); the $2\\times2$ block gives $\\pm3ea_0\\mathcal E$ and $2p_{\\pm1}$ stay unshifted.",
"zh": "只有 $2s$ 与 $2p_0$ 混合，共 2 个态一阶移动。"
},
{
"id": "L11-009",
"lec": "L11",
"type": "calc",
"level": 2,
"q": "The hydrogen ground state shifts by $-56$ kHz at $\\mathcal E=10^6$ V/m (quadratic Stark effect). At $3\\times10^6$ V/m the shift is about",
"choices": [
"$-0.5\\ \\mathrm{MHz}$",
"$-0.17\\ \\mathrm{MHz}$",
"$-1.7\\ \\mathrm{MHz}$",
"$-5\\ \\mathrm{MHz}$"
],
"answer": 0,
"why": "$\\Delta E=-\\frac12\\alpha_0\\mathcal E^2\\propto\\mathcal E^2$: tripling the field multiplies it by $9$, giving $-504$ kHz. A linear scaling would give $-0.17$ MHz.",
"zh": "二次斯塔克 $\\propto\\mathcal E^2$：场 ×3，位移 ×9。"
},
{
"id": "L11-010",
"lec": "L11",
"type": "calc",
"level": 3,
"q": "Two-level atom, red detuning $\\Delta=-2\\pi\\times1$ GHz, Rabi frequency $\\Omega=2\\pi\\times10$ MHz, $\\delta E_g=\\hbar\\Omega^2/4\\Delta$. The ground-state light shift $\\delta E_g/h$ is about",
"choices": [
"$-25\\ \\mathrm{kHz}$",
"$+25\\ \\mathrm{kHz}$",
"$-100\\ \\mathrm{kHz}$",
"$-50\\ \\mathrm{kHz}$"
],
"answer": 0,
"why": "$\\delta\\omega=\\Omega^2/4\\Delta=-2\\pi\\times(10^{14}/4\\times10^9)\\ \\mathrm{Hz}=-2\\pi\\times25$ kHz, so $\\delta E_g/h=-25$ kHz (down for red detuning). $-100$ kHz forgets the 4; $-50$ kHz uses 2.",
"zh": "$\\delta E_g/h=\\Omega^2/(4\\Delta)/2\\pi=-25\\ \\mathrm{kHz}$。"
},
{
"id": "L11-011",
"lec": "L11",
"type": "calc",
"level": 1,
"q": "Two counter-propagating beams of equal intensity $I_0$ and the same linear polarisation form $I(x)=4I_0\\cos^2(k_Lx)$. Compared with one beam of intensity $I_0$, the lattice maximum is higher by a factor of",
"choices": [
"4",
"2",
"8",
"1"
],
"answer": 0,
"why": "The fields add: $\\mathcal E=2\\mathcal E_0\\cos(k_Lx)\\cos\\omega t$, and $I\\propto\\mathcal E^2$. Adding intensities (a factor 2) would be the incoherent result.",
"zh": "驻波场相加：振幅 ×2，光强 ×4。"
},
{
"id": "L11-012",
"lec": "L11",
"type": "pic",
"level": 2,
"q": "In the linear Stark effect of H $n=2$ the eigenstates $(|2s\\rangle\\mp|2p_0\\rangle)/\\sqrt2$ carry a permanent dipole $\\pm3ea_0$ because",
"choices": [
"the state $|2s\\rangle$ itself has a permanent dipole moment",
"they mix degenerate states of opposite parity, which breaks inversion symmetry",
"the field couples $2p_{+1}$ and $2p_{-1}$ with each other",
"the mixing changes $m$ from $0$ to $\\pm1$"
],
"answer": 1,
"why": "Parity eigenstates have $\\langle z\\rangle=0$. Because $2s$ and $2p_0$ are degenerate, the field can mix them already at first order; the mixed states are no longer parity eigenstates.",
"zh": "简并态混合破坏宇称，产生永久偶极矩。"
},
{
"id": "L11-013",
"lec": "L11",
"type": "pic",
"level": 1,
"q": "A non-degenerate ground state in a static field: its second-order Stark shift is always",
"choices": [
"upward ($\\Delta E>0$)",
"zero, as the first-order term",
"downward ($\\Delta E<0$): repulsion from higher levels",
"positive or negative, depending on the field direction"
],
"answer": 2,
"why": "All denominators $E_g-E_k$ are negative, so $\\Delta E=-\\frac12\\alpha_0\\mathcal E^2<0$ whatever the sign of $\\mathcal E$: an induced dipole lowers its energy.",
"zh": "基态二阶斯塔克位移恒为负（能级排斥）。"
},
{
"id": "L11-014",
"lec": "L11",
"type": "pic",
"level": 2,
"q": "Atoms are held in a blue-detuned trap at intensity minima ('dark' trap). Compared with a red-detuned trap of equal depth, heating by spontaneous scattering is",
"choices": [
"lower, because atoms sit where $I$, hence $\\Gamma_{\\rm sc}\\propto I/\\Delta^2$, is small",
"higher, because $\\Gamma_{\\rm sc}\\propto1/\\Delta$ for $\\Delta>0$",
"equal, because $\\Gamma_{\\rm sc}$ depends only on $|\\Delta|$",
"zero, because $U>0$ forbids absorption"
],
"answer": 0,
"why": "Blue detuning gives $U\\propto+I$, atoms sit near $I\\approx0$ and scatter little. Scattering is never exactly zero, and in a red trap atoms sit at the intensity maximum.",
"zh": "蓝失谐暗阱：原子处在光强极小处，散射加热小。"
},
{
"id": "L11-015",
"lec": "L11",
"type": "pic",
"level": 2,
"q": "A red-detuned focused beam passes an atom. Compared with free space, the ground-state energy at the intensity maximum is",
"choices": [
"lowered, and the excited state is lowered as well",
"raised, so atoms are expelled from the focus",
"unchanged, only the excited state moves",
"lowered, and the excited-state energy is raised by the same amount"
],
"answer": 3,
"why": "Dressed levels repel: $\\delta E_{g,e}=\\pm\\hbar\\Omega^2/4\\Delta$ with opposite signs. For $\\Delta<0$ the ground state goes down, so atoms are pulled to the intensity maximum.",
"zh": "红失谐：基态下移、激发态上移，原子被拉向光强极大。"
},
{
"id": "L11-016",
"lec": "L11",
"type": "pic",
"level": 3,
"q": "For H $2s_{1/2}$ with the $2p_{1/2}$ level $\\approx1$ GHz away (Lamb shift), $|\\Delta E|$ versus $\\mathcal E$ on a log–log plot has slope",
"choices": [
"$1$ at low field, crossing over to $2$ at high field",
"$2$ at all fields",
"$1$ at all fields",
"$2$ at low field, crossing over to $1$ at high field"
],
"answer": 3,
"why": "The two-level formula $\\pm\\frac12\\sqrt{\\Delta^2+\\Omega^2}$ is quadratic for $\\Omega\\ll\\Delta$ ($3ea_0\\mathcal E\\ll1$ GHz) and linear for $\\Omega\\gg\\Delta$.",
"zh": "弱场二次（斜率2），强场线性（斜率1）。"
},
{
"id": "L11-017",
"lec": "L11",
"type": "approx",
"level": 1,
"q": "Two levels split by $\\hbar|\\Delta|$ are coupled by the field via $\\Omega\\propto\\mathcal E$. The Stark shift is quadratic in $\\mathcal E$ when",
"choices": [
"$\\Omega\\gg|\\Delta|$, with shift $\\approx\\pm\\hbar\\Omega/2$",
"$\\Delta=0$, with shift $\\approx\\pm\\hbar\\Omega^2/4$",
"$\\Omega\\gg|\\Delta|$, with shift $\\approx\\pm\\hbar\\Omega^2/4|\\Delta|$",
"$\\Omega\\ll|\\Delta|$, with shift $\\approx\\pm\\hbar\\Omega^2/4|\\Delta|$"
],
"answer": 3,
"why": "$\\sqrt{\\Delta^2+\\Omega^2}\\approx|\\Delta|+\\Omega^2/2|\\Delta|$ for $\\Omega\\ll|\\Delta|$. For $\\Omega\\gg|\\Delta|$ the root is $\\approx\\Omega+\\Delta^2/2\\Omega$: linear in $\\mathcal E$.",
"zh": "$\\Omega\\ll|\\Delta|$：移动 $\\hbar\\Omega^2/4|\\Delta|$，二次；反之线性。"
},
{
"id": "L11-018",
"lec": "L11",
"type": "approx",
"level": 3,
"q": "Two-level atom with $\\lambda_0=780$ nm in a trap laser of $\\lambda=1064$ nm. Dropping the counter-rotating term ($\\propto1/(\\omega_0+\\omega)$) in $U_{\\rm dip}$ makes the depth too small by about",
"choices": [
"$0.1\\ \\%$",
"$50\\ \\%$",
"$1.3\\ \\%$",
"$13\\ \\%$"
],
"answer": 3,
"why": "With $\\Delta=-0.27\\omega_0$: $U\\propto\\frac1{|\\Delta|}+\\frac1{\\omega_0+\\omega}=3.75+0.58$ (units $1/\\omega_0$). RWA keeps only $3.75$, i.e. $13\\,\\%$ below the full $4.32$.",
"zh": "RWA 省去 $1/(\\omega_0+\\omega)$ 项：$|\\Delta|/\\omega_0\\sim0.27$ 时误差约 13%。"
},
{
"id": "L11-019",
"lec": "L11",
"type": "approx",
"level": 2,
"q": "Non-degenerate second-order PT fails for the Stark effect of H $n=2$ because",
"choices": [
"the perturbation $e\\mathcal Ez$ is larger than $13.6$ eV",
"the matrix element $\\langle2s|z|2p_0\\rangle$ vanishes by parity",
"$2s$ and $2p_0$ are degenerate and coupled, so a denominator $E_g-E_k$ vanishes",
"the Lamb shift is much larger than $3ea_0\\mathcal E$ at all fields"
],
"answer": 2,
"why": "Degenerate states of opposite parity have non-zero $\\langle2s|z|2p_0\\rangle=-3a_0$ and $E_g-E_k=0$: diagonalise $e\\mathcal E z$ in the degenerate subspace (first order).",
"zh": "$2s$–$2p_0$ 简并且耦合，须用简并微扰论。"
},
{
"id": "L11-020",
"lec": "L11",
"type": "approx",
"level": 3,
"q": "The quadratic Stark formula $\\Delta E=-\\frac12\\alpha_0\\mathcal E^2$ for the H ground state is valid when",
"choices": [
"$\\mathcal E\\gg5\\times10^{11}$ V/m",
"$\\mathcal E\\ll5\\times10^{11}$ V/m, i.e. $ea_0\\mathcal E\\ll E_2-E_1$",
"$\\mathcal E\\ll5\\times10^3$ V/m, where $3ea_0\\mathcal E$ equals the Lamb shift",
"for any $\\mathcal E$, because $e\\mathcal Ez$ is a pure dipole term"
],
"answer": 1,
"why": "PT needs $e\\mathcal Ea_0$ small against the gap to the next level ($10.2$ eV): $\\mathcal E\\ll E_h/ea_0=5\\times10^{11}$ V/m, far above laboratory fields. The Lamb-shift field matters for $n=2$, not for $1s$.",
"zh": "微扰条件：$\\mathcal E\\ll$ 原子场 $5\\times10^{11}\\ \\mathrm{V/m}$。"
},
{
"id": "L11-021",
"lec": "L11",
"type": "approx",
"level": 2,
"q": "Optical-trap light of $\\lambda=1064$ nm. The dipole approximation (field uniform over the atom, $a_0\\ll\\lambda$) is worst for",
"choices": [
"Rb in the $5s$ ground state",
"hydrogen in its $1s$ ground state",
"a Rydberg atom with $n=100$ (size $n^2a_0\\approx0.5\\ \\mu$m)",
"Rb in the $5p$ state"
],
"answer": 2,
"why": "The small parameter is $ka\\sim a/\\lambda$. For $n^2a_0\\sim\\lambda/2$ the field varies across the atom, so the dipole approximation (and a point-like polarizability) breaks down.",
"zh": "偶极近似要求 $a\\ll\\lambda$；$n=100$ 里德伯原子尺寸接近 $\\lambda$。"
},
{
"id": "L11-022",
"lec": "L11",
"type": "approx",
"level": 2,
"q": "$^{87}$Rb light is detuned by $|\\Delta|=2\\pi\\times20$ GHz from the D2 line; D1 is $7.1$ THz away. To estimate the light shift one may",
"choices": [
"sum all transitions with equal weights, as the D1 line is just as close",
"use the static polarizability $\\alpha_0$, since the light is far detuned",
"use the two-level formula with D2 only, since $|\\Delta|\\ll7.1$ THz",
"neglect the shift, since $|\\Delta|\\gg\\Gamma$"
],
"answer": 2,
"why": "The real atom needs a sum over transitions $\\alpha=\\sum_k\\dots/(\\omega_{kg}^2-\\omega^2)$ but the closest one dominates: D1 contributes $\\sim20/7100$ relative. $|\\Delta|\\gg\\Gamma$ only means that scattering is small.",
"zh": "离 D2 仅 20 GHz：近共振项主导，二能级公式够用。"
},
{
"id": "L11-023",
"lec": "L11",
"type": "lab",
"level": 1,
"q": "In an optical dipole trap, which quantity is NOT set directly by the experimenter but follows from the others?",
"choices": [
"the trap depth $U_0$",
"the laser power $P$",
"the detuning $\\Delta$",
"the beam waist $w_0$"
],
"answer": 0,
"why": "Set directly: power, detuning (laser frequency), waist (focusing optics). The depth $U_0\\propto P/(w_0^2\\Delta)$ follows, and so do trap frequency and scattering rate.",
"zh": "直接可调：功率、失谐、束腰；阱深是间接量。"
},
{
"id": "L11-024",
"lec": "L11",
"type": "lab",
"level": 2,
"q": "In a far-detuned dipole trap the laser power and the detuning $|\\Delta|$ are both doubled (same waist). Trap depth $U_0$ and scattering rate $\\Gamma_{\\rm sc}$ then",
"choices": [
"$U_0$ doubled, $\\Gamma_{\\rm sc}$ unchanged",
"$U_0$ unchanged, $\\Gamma_{\\rm sc}$ halved",
"$U_0$ unchanged, $\\Gamma_{\\rm sc}$ doubled",
"both unchanged"
],
"answer": 1,
"why": "$U_0\\propto I/\\Delta$ stays fixed, while $\\Gamma_{\\rm sc}\\propto I/\\Delta^2$ becomes $2/4=\\frac12$ of the old value: more power at larger detuning gives the same depth with less heating.",
"zh": "$P,\\Delta$ 同时加倍：阱深不变，散射率减半。"
},
{
"id": "L11-025",
"lec": "L11",
"type": "lab",
"level": 3,
"q": "Gaussian beam, $I_0=2P/\\pi w_0^2$, depth $U_0\\propto I_0$, radial frequency $\\omega_r=\\sqrt{4U_0/mw_0^2}$. At fixed $P$ and $\\Delta$ the waist is halved. Depth and $\\omega_r$ change by",
"choices": [
"depth $\\times2$, $\\omega_r\\times2$",
"depth $\\times4$, $\\omega_r\\times2$",
"depth $\\times2$, $\\omega_r\\times4$",
"depth $\\times4$, $\\omega_r\\times4$"
],
"answer": 3,
"why": "$U_0\\propto1/w_0^2\\to4U_0$; $\\omega_r\\propto\\sqrt{U_0}/w_0\\to\\sqrt4/(1/2)=4$. Tight focusing is the knob that changes depth and frequency together.",
"zh": "$w_0\\to w_0/2$：$U_0\\times4$，$\\omega_r\\propto w_0^{-2}$ 也 ×4。"
},
{
"id": "L11-026",
"lec": "L11",
"type": "lab",
"level": 2,
"q": "Stark effect between parallel plates: the field is $\\mathcal E=V/d$ (voltage $V$ and distance $d$ are set). $V$ is doubled and $d$ halved. The linear Stark shift ($\\propto\\mathcal E$) and the quadratic one change by",
"choices": [
"$\\times4$ and $\\times16$",
"$\\times2$ and $\\times4$",
"$\\times4$ and $\\times8$",
"$\\times2$ and $\\times16$"
],
"answer": 0,
"why": "$\\mathcal E\\to4\\mathcal E$, so the linear shift grows $4\\times$ and the quadratic shift $4^2=16\\times$.",
"zh": "$\\mathcal E=V/d\\to4\\mathcal E$：线性 ×4，二次 ×16。"
},
{
"id": "L11-027",
"lec": "L11",
"type": "unit",
"level": 1,
"q": "The ratio of a strong laboratory field $\\mathcal E=10$ kV/cm to the atomic field $E_h/ea_0=5.1\\times10^{11}$ V/m is about",
"choices": [
"$2\\times10^{-3}$",
"$2\\times10^{-6}$",
"$2\\times10^{-9}$",
"$0.2$"
],
"answer": 1,
"why": "$10^6$ V/m $/5.1\\times10^{11}$ V/m $=2\\times10^{-6}$: hence even $10$ kV/cm gives tiny Stark shifts (kHz scale for the ground state).",
"zh": "实验室强电场只有原子场的 $2\\times10^{-6}$。"
},
{
"id": "L11-028",
"lec": "L11",
"type": "unit",
"level": 2,
"q": "A dipole of one atomic unit $ea_0$ in a field of $1$ V/cm has energy $ea_0\\mathcal E/h$ of about ($ea_0=8.48\\times10^{-30}$ C m)",
"choices": [
"$130\\ \\mathrm{kHz}$",
"$13\\ \\mathrm{MHz}$",
"$1.3\\ \\mathrm{MHz}$",
"$130\\ \\mathrm{MHz}$"
],
"answer": 2,
"why": "$8.48\\times10^{-30}\\cdot100/6.63\\times10^{-34}=1.28\\times10^6$ Hz. Then $3ea_0\\mathcal E$ at $1$ V/cm is $3.8$ MHz, compared with the $1057$ MHz Lamb shift: quadratic regime.",
"zh": "$ea_0\\times1\\ \\mathrm{V/cm}/h\\approx1.3\\ \\mathrm{MHz}$。"
},
{
"id": "L12-001",
"lec": "L12",
"type": "term",
"level": 1,
"q": "The *electric-dipole approximation* of the atom–light interaction means",
"choices": [
"the light field is quantised and the atom is treated classically",
"the field is evaluated at the nucleus, since the wavelength is much larger than the atom",
"only the magnetic component of the light couples to the atom",
"the atom is replaced by a charge distribution with zero total dipole moment"
],
"answer": 1,
"why": "For $\\lambda\\gg a_0$ the field is uniform over the atom, so $H_{\\rm int}=-\\mathbf d\\cdot\\mathbf E(\\mathbf r_0,t)$. Magnetic and higher multipole couplings are suppressed by powers of $a_0/\\lambda$ or $\\alpha$.",
"zh": "电偶极近似：$\\lambda\\gg a_0$，场在原子尺度内均匀，$H_{\\rm int}=-\\mathbf d\\cdot\\mathbf E$。"
},
{
"id": "L12-002",
"lec": "L12",
"type": "term",
"level": 1,
"q": "Which expression is the interaction Hamiltonian of the semiclassical atom–light coupling in the electric-dipole approximation?",
"choices": [
"$-\\mathbf d\\cdot\\mathbf B(t)$",
"$-e\\,\\mathbf r\\cdot\\mathbf B(t)$",
"$+\\mathbf d\\cdot\\mathbf E^{2}(t)$",
"$-\\mathbf d\\cdot\\mathbf E(t)$"
],
"answer": 3,
"why": "The dipole $\\mathbf d=-e\\mathbf r$ couples linearly to the electric field. The magnetic field would give $-\\boldsymbol\\mu\\cdot\\mathbf B$, a much weaker coupling, and a term quadratic in $E$ is the induced-dipole (AC Stark) energy, not this Hamiltonian.",
"zh": "电偶极相互作用 $H_{\\rm int}=-\\mathbf d\\cdot\\mathbf E(t)$，对 $E$ 线性。"
},
{
"id": "L12-003",
"lec": "L12",
"type": "term",
"level": 1,
"q": "The *rotating-wave approximation* (RWA) consists of",
"choices": [
"drop the counter-rotating term (at $\\omega+\\omega_0$), keep the co-rotating one",
"dropping the co-rotating term and keeping the one at $\\omega+\\omega_0$",
"neglecting spontaneous emission during the pulse",
"treating the laser frequency as exactly resonant, $\\omega=\\omega_0$"
],
"answer": 0,
"why": "Near resonance the term at $\\omega-\\omega_0$ is slow and drives the atom; the term at $\\omega+\\omega_0$ averages out. It does not require $\\Delta=0$, and it has nothing to do with damping.",
"zh": "旋转波近似：略去以 $\\omega+\\omega_0$ 振荡的反旋项，保留 $\\omega-\\omega_0$ 项。"
},
{
"id": "L12-004",
"lec": "L12",
"type": "term",
"level": 2,
"q": "The *optical Bloch equations* are",
"choices": [
"Maxwell's equations for the light field inside an atomic vapour",
"rate equations for the level populations only, without any atomic coherence",
"density-matrix equations of a driven two-level atom, with spontaneous-emission damping",
"the Schrödinger equation for the two amplitudes $c_g,c_e$ without any decay"
],
"answer": 2,
"why": "They contain the coherence $\\rho_{eg}$ and the population $\\rho_{ee}$ with decay rates from $\\Gamma$. Without damping one only has the Rabi problem (D); rate equations (B) are their limit for strong dephasing.",
"zh": "光学布洛赫方程：含自发辐射阻尼的二能级原子密度矩阵 $\\rho_{ee},\\rho_{eg}$ 的运动方程。"
},
{
"id": "L12-005",
"lec": "L12",
"type": "term",
"level": 1,
"q": "The *saturation parameter* of a two-level atom driven with intensity $I$ on resonance is",
"choices": [
"$s=I_{\\rm sat}/I$",
"$s=\\Omega/\\Gamma$",
"$s=2\\Delta/\\Gamma$",
"$s=I/I_{\\rm sat}=2\\Omega^2/\\Gamma^2$"
],
"answer": 3,
"why": "$s$ measures how strongly the transition is driven compared with its decay: $s\\propto\\Omega^2/\\Gamma^2$ and $\\propto I$. $2\\Delta/\\Gamma$ is the *detuning* in units of the linewidth, a different dimensionless number.",
"zh": "饱和参数 $s=I/I_{\\rm sat}=2\\Omega^2/\\Gamma^2$，不要与 $2\\Delta/\\Gamma$ 混淆。"
},
{
"id": "L12-006",
"lec": "L12",
"type": "term",
"level": 2,
"q": "*Power broadening* of a resonance line means that the (FWHM) width of the absorption line",
"choices": [
"grows with intensity as $\\Gamma\\sqrt{1+s}$ and exceeds the natural linewidth",
"grows with intensity as $\\Gamma(1+s)$",
"shrinks with intensity as $\\Gamma/\\sqrt{1+s}$",
"is set by the Doppler effect and grows with temperature"
],
"answer": 0,
"why": "The steady-state excited population has the Lorentzian denominator $1+s+(2\\Delta/\\Gamma)^2$, whose half width is $\\frac\\Gamma2\\sqrt{1+s}$. Doppler broadening (D) is a different mechanism and does not depend on intensity.",
"zh": "功率展宽：线宽 $\\Gamma'=\\Gamma\\sqrt{1+s}$，随光强增大。"
},
{
"id": "L12-007",
"lec": "L12",
"type": "term",
"level": 2,
"q": "Which statement correctly distinguishes the two light forces on a two-level atom?",
"choices": [
"The dipole force is dissipative and saturates at $\\hbar k\\Gamma/2$",
"The scattering force is conservative and derives from the AC Stark potential",
"Scattering force: dissipative, saturates; dipole force: conservative",
"Both forces are conservative; they differ only in sign"
],
"answer": 2,
"why": "The radiation-pressure (scattering) force is $\\hbar k\\Gamma\\rho_{ee}\\le\\hbar k\\Gamma/2$ and needs spontaneous emission. The dipole (gradient) force is $-\\nabla U$ with $U$ the light shift. A and B swap the two properties.",
"zh": "散射力（辐射压）耗散、有饱和；偶极（梯度）力保守，$F=-\\nabla U_{\\rm dip}$。"
},
{
"id": "L12-008",
"lec": "L12",
"type": "term",
"level": 1,
"q": "For a *red-detuned* laser, the dipole force on a ground-state atom",
"choices": [
"points toward low intensity, since red means $\\omega_L<\\omega_0$",
"points toward high intensity, since red means $\\omega_L<\\omega_0$",
"points toward high intensity, since red means $\\omega_L>\\omega_0$",
"points toward low intensity, since red means $\\omega_L>\\omega_0$"
],
"answer": 1,
"why": "Red detuning is laser frequency below the resonance, $\\omega_L<\\omega_0$. The ground state is then light-shifted down, more so at higher intensity, so atoms are attracted to intensity maxima. Blue detuning repels them.",
"zh": "红失谐 $\\omega_L<\\omega_0$：基态能量下移，偶极力指向光强大处。"
},
{
"id": "L12-009",
"lec": "L12",
"type": "lab",
"level": 2,
"q": "An *optical dipole trap* is made from a single focused Gaussian beam. Which choice makes it a trap, and which knob sets the depth?",
"choices": [
"Far red-detuned light; depth set by laser power (and waist and detuning)",
"Far blue-detuned light; atoms sit at the focus, depth set by power",
"Resonant light; scattering force pushes atoms to the focus",
"Far red-detuned light; depth set only by the magnetic field gradient"
],
"answer": 0,
"why": "The red-detuned beam creates a potential well $U\\propto -I/\\Delta$ at the focus, with $I$ set by power and waist. The experimenter sets power and detuning directly. Blue detuning would expel atoms, and resonant light heats them.",
"zh": "光学偶极阱：远红失谐聚焦光束，阱深 $U\\propto -I/\\Delta$，由功率调节。"
},
{
"id": "L12-010",
"lec": "L12",
"type": "lab",
"level": 2,
"q": "An *optical lattice* is created by",
"choices": [
"two co-propagating beams; period $\\lambda$",
"a magnetic-field gradient with a rf knife",
"retro-reflecting a beam into a standing wave; period $\\lambda/2$, depth set by power",
"a standing wave; period $\\lambda$, depth set only by detuning"
],
"answer": 2,
"why": "Counter-propagating beams interfere to $I\\propto\\cos^2(kx)$, with period $\\lambda/2$. The lattice depth is directly tuned via beam power. Co-propagating beams give no standing wave, and a gradient is a magnetic trap.",
"zh": "光晶格：驻波，周期 $\\lambda/2$，晶格深度由激光功率控制。"
},
{
"id": "L12-011",
"lec": "L12",
"type": "lab",
"level": 2,
"q": "To measure the saturation intensity of a transition, an experimenter fixes the laser on resonance and records",
"choices": [
"the fluorescence versus the laser detuning at low intensity only",
"scattering rate versus intensity: it saturates at $\\Gamma/2$, half of it at $I_{\\rm sat}$",
"the Rabi oscillation frequency of the fluorescence versus time at fixed power",
"the Doppler width versus the temperature of the vapour"
],
"answer": 1,
"why": "On resonance the scattering rate is $\\frac\\Gamma2\\frac{s}{1+s}$: it saturates at $\\Gamma/2$ and equals $\\Gamma/4$ at $s=1$. The intensity is the quantity set; the scattering rate is read out.",
"zh": "在共振处测散射率-光强曲线：趋于 $\\Gamma/2$，$s=1$ 时为一半。"
},
{
"id": "L12-012",
"lec": "L12",
"type": "lab",
"level": 2,
"q": "To see power broadening, one scans the laser frequency across the resonance of an atomic beam at several fixed intensities. What is recorded and what is seen?",
"choices": [
"The deflection of the beam; its angle grows with detuning",
"The transmitted power at fixed detuning; it oscillates with intensity",
"The fluorescence height only; it keeps growing linearly with intensity",
"Fluorescence versus detuning; the line gets wider, and its height saturates, as $I$ grows"
],
"answer": 3,
"why": "The scan variable is the detuning, the fixed knob is intensity, and the observable is the fluorescence (scattering rate). Height $\\propto s/(1+s)$ saturates while the width $\\propto\\sqrt{1+s}$ increases.",
"zh": "固定光强扫频率测荧光：线宽增大、峰高饱和，即功率展宽。"
},
{
"id": "L13-001",
"lec": "L13",
"type": "term",
"level": 1,
"q": "A *photon-number (Fock) state* $|n\\rangle$ of a field mode is",
"choices": [
"an eigenstate of the annihilation operator $a$ with eigenvalue $n$",
"a minimum-uncertainty state with Poissonian photon number",
"an eigenstate of $a^\\dagger a$ with exactly $n$ photons; its mean electric field vanishes",
"a superposition of all photon numbers with a well-defined phase"
],
"answer": 2,
"why": "$a^\\dagger a|n\\rangle=n|n\\rangle$. A Fock state has definite photon number and therefore completely undefined phase, so $\\langle E\\rangle=0$. B and D describe a coherent state.",
"zh": "Fock 态：$a^\\dagger a|n\\rangle=n|n\\rangle$，光子数确定、相位完全不定，$\\langle E\\rangle=0$。"
},
{
"id": "L13-002",
"lec": "L13",
"type": "term",
"level": 1,
"q": "A *coherent state* $|\\alpha\\rangle$ of a field mode is defined by",
"choices": [
"$a|\\alpha\\rangle=\\alpha|\\alpha\\rangle$; its photon number is Poisson-distributed",
"$a^\\dagger|\\alpha\\rangle=\\alpha|\\alpha\\rangle$",
"$a^\\dagger a|\\alpha\\rangle=|\\alpha|^2|\\alpha\\rangle$, exactly $|\\alpha|^2$ photons",
"$a|\\alpha\\rangle=0$, the state with no photons"
],
"answer": 0,
"why": "It is the eigenstate of the annihilation operator; it is the quantum state closest to a classical laser field. $a^\\dagger$ has no normalisable eigenstates, and $a|0\\rangle=0$ defines the vacuum.",
"zh": "相干态：$a|\\alpha\\rangle=\\alpha|\\alpha\\rangle$，光子数泊松分布，最接近经典激光场。"
},
{
"id": "L13-003",
"lec": "L13",
"type": "term",
"level": 1,
"q": "The *Jaynes–Cummings model* describes",
"choices": [
"many atoms coupled to a continuum of free-space modes",
"a classical field driving a two-level atom with spontaneous decay",
"a harmonic oscillator coupled to a thermal bath",
"a single two-level atom coupled to a single quantised field mode, in the RWA"
],
"answer": 3,
"why": "It is $H=\\hbar\\omega a^\\dagger a+\\frac{\\hbar\\omega_0}{2}\\sigma_z+\\hbar g(a\\sigma_++a^\\dagger\\sigma_-)$. B is the optical-Bloch problem and A is the setting of Weisskopf–Wigner decay.",
"zh": "Jaynes–Cummings 模型：单个二能级原子 + 单个量子化场模，旋转波近似。"
},
{
"id": "L13-004",
"lec": "L13",
"type": "term",
"level": 2,
"q": "*Vacuum Rabi splitting* refers to the fact that, for an atom resonant with a cavity mode,",
"choices": [
"the atom's resonance is shifted by the cavity vacuum, $2s$–$2p$ style",
"$|e,0\\rangle,|g,1\\rangle$ hybridise into dressed states split by $2\\hbar g$",
"the Rabi frequency of the atom grows with $\\sqrt{n}$ for a classical field",
"the cavity line splits because the atom absorbs a photon and heats the mirrors"
],
"answer": 1,
"why": "The coupling $\\hbar g$ between $|e,0\\rangle$ and $|g,1\\rangle$ gives eigenstates $(|e,0\\rangle\\pm|g,1\\rangle)/\\sqrt2$. A describes the Lamb shift, C the photon-number scaling of Rabi oscillations.",
"zh": "真空拉比劈裂：$|e,0\\rangle,|g,1\\rangle$ 杂化为缀饰态，劈裂 $2\\hbar g$。"
},
{
"id": "L13-005",
"lec": "L13",
"type": "term",
"level": 1,
"q": "The *Lamb shift* is",
"choices": [
"the splitting of $2p_{1/2}$ and $2p_{3/2}$ due to spin–orbit coupling",
"the hyperfine splitting of the $1s$ level, giving the 21 cm line",
"the Doppler shift of emission from a moving atom",
"a small level shift (e.g. $2s_{1/2}$ above $2p_{1/2}$) from vacuum fluctuations"
],
"answer": 3,
"why": "It is a QED effect that depends on $\\ell$ and removes the Dirac degeneracy of $2s_{1/2}$ and $2p_{1/2}$ (about $1\\ \\mathrm{GHz}$). A is fine structure and B is hyperfine structure.",
"zh": "兰姆位移：原子与真空涨落耦合引起的能级移动，解除 $2s_{1/2}$–$2p_{1/2}$ 简并。"
},
{
"id": "L13-006",
"lec": "L13",
"type": "term",
"level": 1,
"q": "*Fermi's golden rule* gives the transition rate into a continuum of final states as",
"choices": [
"$\\Gamma=\\frac{2\\pi}{\\hbar}\\,\\lvert\\langle f|V|i\\rangle\\rvert\\,\\rho(E_f)$",
"$\\Gamma=\\frac{2\\pi}{\\hbar}\\,\\lvert\\langle f|V|i\\rangle\\rvert^2$",
"$\\Gamma=\\frac{2\\pi}{\\hbar}\\,\\lvert\\langle f|V|i\\rangle\\rvert^2\\,\\rho(E_f)$",
"$\\Gamma=\\frac{1}{\\hbar}\\,\\lvert\\langle f|V|i\\rangle\\rvert^2\\,\\rho(E_f)$"
],
"answer": 2,
"why": "The rate is $2\\pi/\\hbar$ times the *squared* matrix element times the density of final states $\\rho$. A misses the square, B misses $\\rho$, D has the wrong prefactor.",
"zh": "费米黄金定则：$\\Gamma=\\frac{2\\pi}{\\hbar}\\lvert\\langle f|V|i\\rangle\\rvert^2\\rho(E_f)$。"
},
{
"id": "L13-007",
"lec": "L13",
"type": "term",
"level": 2,
"q": "In Einstein's treatment of atom–light interaction, the coefficients $A$ and $B$ are",
"choices": [
"$A$: spontaneous emission, no field; $B$: $\\propto u(\\omega)$, absorption/stimulated",
"$A$: absorption, $B$: spontaneous emission, both with a factor $u(\\omega)$",
"$A$: stimulated emission; $B$: spontaneous emission, independent of $u(\\omega)$",
"$A$ and $B$ are both field-independent decay rates, differing by $\\hbar\\omega$"
],
"answer": 0,
"why": "The $A$ rate $\\Gamma=A_{21}$ is the natural decay rate. The $B$ terms are rates per unit spectral energy density; $B_{12}=B_{21}$ for non-degenerate levels. B and C scramble the roles.",
"zh": "Einstein $A$：自发辐射率（与场无关）；$B$：与 $u(\\omega)$ 成正比的吸收/受激辐射。"
},
{
"id": "L13-008",
"lec": "L13",
"type": "term",
"level": 2,
"q": "The *Weisskopf–Wigner* treatment of spontaneous emission shows that",
"choices": [
"the excited state oscillates between $|e,0\\rangle$ and $|g,1\\rangle$ forever",
"coupling to the continuum of vacuum modes gives exponential decay at rate $\\Gamma$",
"the decay rate is independent of the transition frequency",
"spontaneous emission requires a thermal photon in the mode"
],
"answer": 1,
"why": "With a continuum of final modes the amplitude decays as $e^{-\\Gamma t/2}$. Reversible oscillations (A) occur with a single, lossless cavity mode (Jaynes–Cummings); the rate $\\propto\\omega_0^3\\lvert d\\rvert^2$ depends strongly on frequency.",
"zh": "Weisskopf–Wigner：耦合到真空模连续谱 $\\Rightarrow$ 激发态指数衰减，速率 $\\Gamma$。"
},
{
"id": "L13-009",
"lec": "L13",
"type": "lab",
"level": 2,
"q": "In the *Lamb–Retherford experiment* a beam of metastable H $(2s_{1/2})$ atoms crosses a microwave cavity, then hits a detector. What is tuned and read out?",
"choices": [
"The laser wavelength is scanned and the beam deflection is measured",
"The oven temperature is varied and the Doppler width is read out",
"The beam velocity is varied and the hyperfine splitting is read",
"The microwave frequency (or $B$) is tuned; the detector current drops on resonance"
],
"answer": 3,
"why": "On resonance microwaves drive $2s\\to2p$, and the $2p$ atoms decay at once to $1s$, so they are no longer detected. The resonance gives the $2s$–$2p$ splitting, i.e. the Lamb shift.",
"zh": "Lamb–Retherford：扫微波频率（或磁场），共振时 $2s\\to2p$ 淬灭，探测电流下降。"
},
{
"id": "L13-010",
"lec": "L13",
"type": "lab",
"level": 2,
"q": "Which modification of the environment of an excited atom produces the *Purcell effect*?",
"choices": [
"Putting it in a resonant, high-$Q$, small-volume cavity enhances the emission rate",
"Applying a strong static electric field increases the decay rate",
"Cooling the atom to $1\\ \\mu\\mathrm{K}$ lowers the decay rate",
"Placing it in a cavity far detuned from the transition enhances the emission rate"
],
"answer": 0,
"why": "The cavity increases the density of vacuum modes at $\\omega_0$, so the spontaneous-emission rate rises (the Purcell factor grows with $Q/V$). Off-resonant cavities instead suppress emission; temperature does not change $\\Gamma$ in this way.",
"zh": "Purcell 效应：共振、高 $Q$、小模体积的腔增强自发辐射率。"
},
{
"id": "L13-011",
"lec": "L13",
"type": "lab",
"level": 2,
"q": "To observe vacuum Rabi splitting with a single atom in a resonant cavity, the experimenter",
"choices": [
"varies the cavity temperature and records the atom's velocity",
"fires $\\pi$ pulses and records the population at the end",
"sweeps the weak probe frequency and records the cavity transmission, which shows two peaks",
"applies a magnetic field and records the shift of one peak"
],
"answer": 2,
"why": "The probe frequency is the scanned knob; the transmitted intensity is read out. With the atom resonant, the single peak of the empty cavity is replaced by a doublet separated by $2g$.",
"zh": "真空拉比劈裂：扫探测光频率测腔透射，单峰变为间隔 $2g$ 的双峰。"
},
{
"id": "L13-012",
"lec": "L13",
"type": "lab",
"level": 2,
"q": "To measure the natural lifetime $1/\\Gamma$ of an excited state, one can",
"choices": [
"excite with a short pulse and record the fluorescence versus time; it decays exponentially",
"illuminate continuously on resonance and record the fluorescence height",
"change the laser power and record the Rabi frequency",
"apply a magnetic field and record the splitting of the line"
],
"answer": 0,
"why": "After a pulse that is short compared with $1/\\Gamma$ the population decays as $e^{-\\Gamma t}$, so the decay time is read off directly. A steady-state height depends on intensity and detuning, not simply on $\\Gamma$.",
"zh": "测自然寿命：短脉冲激发后记录荧光衰减 $\\propto e^{-\\Gamma t}$。"
},
{
"id": "L14-001",
"lec": "L14",
"type": "term",
"level": 1,
"q": "The electric-dipole *selection rules* for a one-electron transition are",
"choices": [
"$\\Delta\\ell=0$ and $\\Delta m=\\pm2$",
"$\\Delta\\ell=\\pm2$ and $\\Delta m=0,\\pm1$",
"$\\Delta\\ell=\\pm1$ and $\\Delta m=0,\\pm2$",
"$\\Delta\\ell=\\pm1$ and $\\Delta m=0,\\pm1$"
],
"answer": 3,
"why": "The dipole operator is a rank-1 tensor, so it changes $\\ell$ by one (parity change) and $m$ by at most one. $\\Delta\\ell=\\pm2$ and $\\Delta m=\\pm2$ would need a quadrupole operator.",
"zh": "电偶极选择定则：$\\Delta\\ell=\\pm1$，$\\Delta m=0,\\pm1$。"
},
{
"id": "L14-002",
"lec": "L14",
"type": "term",
"level": 1,
"q": "In the language of light polarisation, $\\pi$ and $\\sigma^\\pm$ transitions are",
"choices": [
"$\\pi$: circular light, $\\Delta m=\\pm1$; $\\sigma^\\pm$: linear along the axis, $\\Delta m=0$",
"$\\pi$: linear along the axis, $\\Delta m=0$; $\\sigma^\\pm$: circular, $\\Delta m=\\pm1$",
"$\\pi$: $\\Delta m=0$ for any polarisation; $\\sigma^\\pm$: $\\Delta m=\\pm2$",
"$\\pi$: $\\Delta\\ell=0$; $\\sigma^\\pm$: $\\Delta\\ell=\\pm1$"
],
"answer": 1,
"why": "Each photon carries angular momentum $\\hbar$ along its propagation direction. Linear polarisation along the quantisation axis is $q=0$ ($\\pi$), and the two circular polarisations are $q=\\pm1$ ($\\sigma^\\pm$).",
"zh": "$\\pi$：沿量子化轴线偏振，$\\Delta m=0$；$\\sigma^\\pm$：圆偏振，$\\Delta m=\\pm1$。"
},
{
"id": "L14-003",
"lec": "L14",
"type": "term",
"level": 2,
"q": "The *Wigner–Eckart theorem* states that",
"choices": [
"element = Clebsch–Gordan coefficient times a reduced element independent of $m,m',q$",
"every matrix element of $T^{(k)}_q$ vanishes unless $m'=m$",
"the energy of a state depends only on $j$, not on $m$",
"the dipole matrix element is the same for all $\\ell$"
],
"answer": 0,
"why": "The geometry (dependence on $m,m',q$) is fixed entirely by symmetry in the Clebsch–Gordan factor; the physics sits in the reduced matrix element. This gives relative line strengths of Zeeman components.",
"zh": "Wigner–Eckart 定理：矩阵元 = CG 系数 $\\times$ 与 $m$ 无关的约化矩阵元。"
},
{
"id": "L14-004",
"lec": "L14",
"type": "term",
"level": 1,
"q": "A *forbidden transition* in atomic spectroscopy means",
"choices": [
"a transition that is strictly impossible and never observed",
"any transition between two levels of opposite parity",
"E1-forbidden but weakly allowed via M1 or E2, with a very long lifetime",
"a transition that violates energy conservation"
],
"answer": 2,
"why": "\"Forbidden\" means forbidden in the electric-dipole approximation. Higher multipoles (magnetic dipole, electric quadrupole) or other couplings give very narrow lines, which are useful for optical clocks. Opposite parity is what E1 *allows*.",
"zh": "禁戒跃迁：电偶极禁戒，但可通过 M1/E2 发生，寿命极长。"
},
{
"id": "L14-005",
"lec": "L14",
"type": "term",
"level": 2,
"q": "*Optical pumping* is the process in which",
"choices": [
"a strong laser inverts the populations of a two-level system",
"polarised resonant light plus spontaneous emission gather atoms in one Zeeman sublevel",
"light pressure accelerates the atoms toward a vacuum chamber wall",
"atoms are pumped out of a vapour cell by the light"
],
"answer": 1,
"why": "Absorption of, e.g., $\\sigma^+$ light raises $m$ by one, while spontaneous emission returns the atom with random $\\Delta m$; repeated cycles accumulate population in the state that no longer absorbs. A population inversion (A) is not what occurs.",
"zh": "光抽运：偏振光 + 自发辐射把原子集中到某一塞曼子能级。"
},
{
"id": "L14-006",
"lec": "L14",
"type": "term",
"level": 2,
"q": "A *dark state* in optical pumping is",
"choices": [
"an excited state with no spontaneous decay",
"a state that has no energy because the laser is off",
"a ground state with $m=0$ in every case",
"a ground state that does not couple to the light field, so atoms accumulate in it"
],
"answer": 3,
"why": "Once the atom is in a sublevel that cannot absorb the polarised light (e.g. the stretched state $m=+F$ for $\\sigma^+$ light), no more photons are scattered and it stays there. Which state is dark depends on the polarisation, not on $m=0$.",
"zh": "暗态：不与光场耦合的基态，原子被抽运并积累于其中。"
},
{
"id": "L14-007",
"lec": "L14",
"type": "term",
"level": 2,
"q": "A *cycling transition* is",
"choices": [
"a transition that is driven periodically in time",
"a transition between two states with the same $m$",
"a closed transition: the excited state decays only back to the initial level",
"a transition used with a repumper at all times"
],
"answer": 2,
"why": "Selection rules allow $|F'=3,m'=3\\rangle$ to decay only to $|F=2,m=2\\rangle$, so the atom can scatter an unlimited number of photons without being lost, which laser cooling needs.",
"zh": "循环跃迁：激发态只衰变回初始基态，可无限散射光子（如 Rb $F=2,m_F=2\\to F'=3,m_F'=3$）。"
},
{
"id": "L14-008",
"lec": "L14",
"type": "term",
"level": 1,
"q": "In laser cooling a *repumper* is",
"choices": [
"a second laser returning atoms from the other hyperfine ground level to the cooling cycle",
"the laser that causes the Doppler friction",
"a pump that maintains the vacuum",
"a magnetic coil that provides the quantisation axis"
],
"answer": 0,
"why": "Off-resonant excitation of a neighbouring excited level lets atoms decay into the \"wrong\" hyperfine ground level, where they stop scattering. The repumper excites them out of that level so they decay back into the cooling transition.",
"zh": "回泵光：把掉入另一超精细基态的原子重新泵回冷却循环。"
},
{
"id": "L14-009",
"lec": "L14",
"type": "lab",
"level": 2,
"q": "In a *Zeeman slower* the atoms travel against a resonant laser beam. What does the experimenter shape to keep the atoms resonant while they slow?",
"choices": [
"The laser power, so that it increases along the tube",
"The magnetic field along the axis, so the Zeeman shift cancels the falling Doppler shift",
"The oven temperature, so that the atoms stop emitting",
"The polarisation, which alternates between $\\sigma^+$ and $\\sigma^-$ along the tube"
],
"answer": 1,
"why": "As the atom decelerates its Doppler shift falls; a spatially varying $B(z)$ gives a Zeeman shift that tracks it, keeping the transition on resonance. Slowing is by scattering force with the counter-propagating beam.",
"zh": "Zeeman 减速器：沿轴设计磁场，使塞曼移位抵消随速度减小的多普勒移位。"
},
{
"id": "L14-010",
"lec": "L14",
"type": "lab",
"level": 2,
"q": "In *chirp slowing* the same goal as in a Zeeman slower is reached by",
"choices": [
"keeping a static field and the laser fixed in frequency",
"turning off the laser after one scattering event",
"sweeping the magnetic field in time while the laser stays fixed",
"Sweeping the laser frequency in time, following the falling Doppler shift"
],
"answer": 3,
"why": "The resonance condition $\\omega_L+kv=\\omega_0$ is kept by increasing $\\omega_L$ as $v$ decreases. In the Zeeman slower the atom's resonance is changed in space; in chirp slowing the laser is changed in time.",
"zh": "啁啾减速：激光频率随时间扫描，跟随减速原子的多普勒移位。"
},
{
"id": "L14-011",
"lec": "L14",
"type": "lab",
"level": 2,
"q": "Atoms are placed at the crossing of three orthogonal pairs of counter-propagating, red-detuned, low-intensity beams (*optical molasses*). What is the result?",
"choices": [
"A velocity-dependent friction force that cools the atoms; there is no confining force",
"A confining force toward the centre, without cooling",
"Heating, since the beams push atoms in both directions",
"A spin polarisation of the atoms along the beam axis"
],
"answer": 0,
"why": "A moving atom is Doppler-shifted closer to resonance with the beam opposing its motion, so $F=-\\beta v$. Without a magnetic gradient there is no position dependence, so the atoms diffuse out slowly; adding a gradient gives the MOT.",
"zh": "光学粘团：红失谐对射光束产生摩擦力 $F=-\\beta v$，只冷却不囚禁。"
},
{
"id": "L14-012",
"lec": "L14",
"type": "lab",
"level": 2,
"q": "For Doppler cooling, the experimenter sets the detuning to $\\Delta\\approx-\\Gamma/2$ at low intensity. What does the *Doppler limit* $k_BT_D=\\hbar\\Gamma/2$ depend on?",
"choices": [
"The atomic mass, via the recoil energy",
"The laser power, which can be reduced to zero",
"The natural linewidth $\\Gamma$ of the cooling transition",
"The number of atoms in the molasses"
],
"answer": 2,
"why": "Cooling by friction balances heating from random photon recoils at the temperature $\\hbar\\Gamma/2k_B$, which is set by the linewidth. The recoil limit $\\hbar^2k^2/m$ is a different, lower scale that depends on mass.",
"zh": "多普勒极限 $k_BT_D=\\hbar\\Gamma/2$ 由跃迁自然线宽 $\\Gamma$ 决定，而非质量。"
},
{
"id": "L15-001",
"lec": "L15",
"type": "term",
"level": 2,
"q": "*Sub-Doppler* (polarisation-gradient, *Sisyphus*) cooling works because",
"choices": [
"light-shifted ground states vary in space; pumping moves atoms from hilltops down",
"the Doppler force is increased by using blue-detuned light",
"evaporation removes the hottest atoms from the trap",
"a magnetic field gradient pushes atoms to the centre"
],
"answer": 0,
"why": "Atoms climb potential hills of the light-shifted sublevels and are optically pumped downhill, losing kinetic energy each time. This brings the temperature below $\\hbar\\Gamma/2k_B$ toward the recoil scale.",
"zh": "亚多普勒（偏振梯度/Sisyphus）冷却：爬光移势能山，在山顶被光抽运下降。"
},
{
"id": "L15-002",
"lec": "L15",
"type": "term",
"level": 1,
"q": "The *recoil limit* of laser cooling refers to the temperature scale",
"choices": [
"$k_BT\\sim\\hbar\\Gamma/2$ set by the natural linewidth",
"$k_BT\\sim\\hbar\\Omega$ set by the Rabi frequency",
"$k_BT\\sim\\hbar^2k^2/m$ set by the momentum of a single photon",
"$k_BT\\sim E_{\\rm Ry}$ set by the atomic structure"
],
"answer": 2,
"why": "One photon changes the velocity by $\\hbar k/m$, so cooling cannot generally go below the energy $\\hbar^2k^2/m$ of that recoil. A is the Doppler limit, a different scale.",
"zh": "反冲极限：$k_BT_R\\sim\\hbar^2k^2/m$，由单光子动量决定。"
},
{
"id": "L15-003",
"lec": "L15",
"type": "term",
"level": 1,
"q": "A *quadrupole* magnetic trap is generated by",
"choices": [
"a single coil, with the field uniform at the centre",
"two coils with currents in the same direction (Helmholtz), giving a homogeneous field",
"a permanent magnet whose field has a maximum at the centre",
"two coils with opposite currents (anti-Helmholtz): $B=0$ at the centre, linear gradient"
],
"answer": 3,
"why": "The anti-Helmholtz pair gives $\\lvert\\mathbf B\\rvert$ growing linearly in all directions from zero, so weak-field-seeking states are confined. Helmholtz coils give a uniform field and no trap.",
"zh": "四极磁阱：反亥姆霍兹线圈，中心 $B=0$，场沿各方向线性增长。"
},
{
"id": "L15-004",
"lec": "L15",
"type": "term",
"level": 2,
"q": "What distinguishes an *Ioffe–Pritchard* trap from a quadrupole trap?",
"choices": [
"It has a zero of the field at the centre but a larger gradient",
"It has a non-zero field minimum with harmonic confinement, which avoids the central hole",
"It confines strong-field-seeking states",
"It uses light instead of magnetic fields"
],
"answer": 1,
"why": "The Ioffe–Pritchard configuration has $B_{\\min}>0$, so near the centre $\\lvert B\\rvert\\approx B_0+\\frac12 B''r^2$. Atoms never meet a field zero, which suppresses Majorana spin flips.",
"zh": "Ioffe–Pritchard 阱：场最小值非零、近似谐振子势，避免中心零场。"
},
{
"id": "L15-005",
"lec": "L15",
"type": "term",
"level": 2,
"q": "*Majorana losses* in a magnetic trap are",
"choices": [
"spin flips near the field zero, where the field direction changes too fast; atoms are lost",
"losses by collisions with the background gas",
"heating by photon scattering of the trapping light",
"atoms leaving because the trap coils heat up"
],
"answer": 0,
"why": "Near $B=0$ the Larmor frequency becomes smaller than the rate at which the field direction changes, so the atom flips to a state that is not trapped. This is why quadrupole traps are \"plugged\" or replaced by Ioffe–Pritchard traps.",
"zh": "Majorana 损耗：零场附近自旋无法跟随场方向而翻转，原子逃出磁阱。"
},
{
"id": "L15-006",
"lec": "L15",
"type": "term",
"level": 1,
"q": "In *evaporative cooling*",
"choices": [
"the trapping laser is red-detuned further from resonance",
"the sample is cooled by contact with a cold wall",
"the hottest atoms are removed and the rest rethermalise by collisions at lower $T$",
"photon scattering carries away the energy"
],
"answer": 2,
"why": "Removing atoms with above-average energy lowers the mean energy per atom, and collisions restore a thermal distribution at lower $T$, at the cost of atom number. It works in conservative traps, where no photons are scattered.",
"zh": "蒸发冷却：移走高能原子，剩余原子经弹性碰撞再热化到更低温度。"
},
{
"id": "L15-007",
"lec": "L15",
"type": "term",
"level": 2,
"q": "The *Bose–Einstein condensation* threshold of a trapped gas is reached when",
"choices": [
"the temperature is lower than the Doppler limit",
"the phase-space density $n\\lambda_{\\rm dB}^3$ is of order one",
"the number of atoms exceeds $10^6$",
"the scattering force vanishes"
],
"answer": 1,
"why": "When the thermal de Broglie wavelength becomes comparable to the interparticle spacing, a macroscopic fraction of atoms occupies the ground state. Laser cooling alone stops short of this, hence the evaporation step.",
"zh": "BEC 条件：相空间密度 $n\\lambda_{\\rm dB}^3\\sim1$。"
},
{
"id": "L15-008",
"lec": "L15",
"type": "term",
"level": 1,
"q": "A *weak-field-seeking* state in a magnetic trap is a state",
"choices": [
"whose energy decreases with $\\lvert B\\rvert$ and which moves to high field",
"whose magnetic moment vanishes",
"that is not affected by the field",
"whose energy rises with $\\lvert B\\rvert$: pushed to the field minimum, can be trapped"
],
"answer": 3,
"why": "A magnetic field maximum cannot be made in free space (Earnshaw-type theorem), so only states with $E$ rising with $B$ can be trapped. Strong-field seekers do the opposite and are expelled.",
"zh": "弱场搜寻态：能量随 $\\lvert B\\rvert$ 上升，被推向场最小处，可磁囚禁。"
},
{
"id": "L15-009",
"lec": "L15",
"type": "lab",
"level": 2,
"q": "A *magneto-optical trap* (MOT) is operated with which settings?",
"choices": [
"Blue-detuned linearly polarised beams and a homogeneous field",
"Resonant beams of equal polarisation and no magnetic field",
"Red-detuned $\\sigma^\\pm$ beams on three axes plus a quadrupole field gradient",
"A single red-detuned beam and a field gradient"
],
"answer": 2,
"why": "The beams cool (red detuning), and the field gradient shifts the $m$ sublevels so that the beam pushing atoms toward the centre is closer to resonance. This adds a restoring force to the Doppler friction. Settings set directly: detuning, power, gradient.",
"zh": "MOT：红失谐圆偏振光 + 四极磁场梯度，赋予位置相关的回复力。"
},
{
"id": "L15-010",
"lec": "L15",
"type": "lab",
"level": 2,
"q": "*Time-of-flight* imaging of a trapped cloud is done by",
"choices": [
"Release, wait $t$, image the size; $\\sigma^2=\\sigma_0^2+k_BTt^2/m$ gives $T$",
"imaging the cloud while it is in the trap and counting atoms",
"holding the atoms and varying the trap power",
"pushing the atoms to a wall and measuring their deposition"
],
"answer": 0,
"why": "After release atoms fly ballistically, so the cloud expands at a rate set by the velocity spread. The experimenter sets the waiting time; the observable is the size, from which $T$ follows. In-trap imaging gives the density, not $T$ directly.",
"zh": "飞行时间法：释放、等待 $t$、成像，由云团尺寸 $\\sigma(t)$ 得温度。"
},
{
"id": "L15-011",
"lec": "L15",
"type": "lab",
"level": 2,
"q": "In *absorption imaging* of an atomic cloud one",
"choices": [
"records only the light that the atoms scatter into the camera",
"switches off the probe and images the cloud's thermal radiation",
"records the deflection of the probe beam by the cloud",
"sends a resonant probe pulse and records the shadow on a camera (column density)"
],
"answer": 3,
"why": "The cloud absorbs part of the probe, and the Beer–Lambert decrease of transmission gives the optical density. Collecting the *scattered* light (A) is *fluorescence* imaging, which gives a signal proportional to atom number but no direct shadow image.",
"zh": "吸收成像：共振探测光在相机上留下阴影，得到柱密度；荧光成像则收集散射光。"
},
{
"id": "L15-012",
"lec": "L15",
"type": "lab",
"level": 2,
"q": "In *optical tweezers* for atoms, what sets the trap depth, and what kind of detuning is used?",
"choices": [
"A magnetic field gradient; resonant light",
"The laser power at the tight focus; far red-detuned light",
"The oven temperature; blue-detuned light",
"The pulse duration; near-resonant light"
],
"answer": 1,
"why": "A strongly focused red-detuned beam forms an optical dipole trap whose depth is $\\propto P/(w_0^2\\Delta)$. Far detuning keeps photon scattering and heating small. Blue detuning would repel atoms from the focus.",
"zh": "光镊：紧聚焦远红失谐光束，阱深由功率与束腰决定。"
},
{
"id": "L16-001",
"lec": "L16",
"type": "term",
"level": 1,
"q": "The *central-field approximation* for a many-electron atom means",
"choices": [
"each electron moves in a spherical potential of nucleus plus averaged others",
"the electrons do not interact with each other at all",
"the nucleus is treated as a point with no charge",
"all electrons sit at the centre of the atom"
],
"answer": 0,
"why": "The potential $V(r)$ is spherical, so $\\ell$ and $m$ stay good quantum numbers and orbitals are $R_{n\\ell}(r)Y_{\\ell m}$. The averaged repulsion is kept, so B (a non-interacting hydrogenic atom) is not the same.",
"zh": "中心场近似：每个电子在核加其余电子平均排斥形成的球对称势中运动。"
},
{
"id": "L16-002",
"lec": "L16",
"type": "term",
"level": 1,
"q": "*Screening* in an alkali atom describes",
"choices": [
"the increase of the nuclear charge with distance",
"the shielding of the atom from external fields by the electrons",
"the absorption of light by the inner shell",
"the nuclear charge seen by the valence electron falls from $Z$ (inside) to $1$ (outside)"
],
"answer": 3,
"why": "Inside the core the valence electron sees almost the full $Z$, outside it sees the nucleus plus $Z-1$ core electrons, i.e. an effective charge $1$. This removes the $\\ell$ degeneracy of hydrogen.",
"zh": "屏蔽：价电子感受到的有效核电荷 $Z_{\\rm eff}(r)$ 从内部的 $Z$ 降到外部的 $1$。"
},
{
"id": "L16-003",
"lec": "L16",
"type": "term",
"level": 1,
"q": "The *quantum defect* $\\delta_\\ell$ enters the energy levels of an alkali atom as",
"choices": [
"$E_{n\\ell}=-\\dfrac{\\mathrm{Ry}}{(n-\\delta_\\ell)^2}$",
"$E_{n\\ell}=-\\dfrac{\\mathrm{Ry}}{n^2}-\\delta_\\ell$",
"$E_{n\\ell}=-\\dfrac{\\mathrm{Ry}}{n^2}\\,(1+\\delta_\\ell)$",
"$E_{n\\ell}=-\\dfrac{\\mathrm{Ry}\\,\\delta_\\ell}{n^2}$"
],
"answer": 0,
"why": "The defect shifts the principal quantum number to $n^*=n-\\delta_\\ell$, so all levels remain hydrogen-like with a modified $n$. $\\delta_\\ell$ is large for low $\\ell$ and tiny for high $\\ell$.",
"zh": "量子亏损：$E_{n\\ell}=-\\mathrm{Ry}/(n-\\delta_\\ell)^2$。"
},
{
"id": "L16-004",
"lec": "L16",
"type": "term",
"level": 2,
"q": "What is meant by *penetrating orbits* of the valence electron?",
"choices": [
"Orbits that leave the atom",
"Low-$\\ell$ orbitals reaching into the core, where screening is weak: more tightly bound",
"High-$\\ell$ orbitals with large quantum defects",
"Orbits that cross the orbit of another electron in a classical picture"
],
"answer": 1,
"why": "Low-$\\ell$ states have a finite density near the nucleus, where $Z_{\\rm eff}>1$, so they lie lower than the $\\ell$-degenerate hydrogen level. High-$\\ell$ states stay outside the core and have a small defect, so C is reversed.",
"zh": "贯穿轨道：低 $\\ell$ 轨道进入原子实，屏蔽弱，束缚更紧。"
},
{
"id": "L16-005",
"lec": "L16",
"type": "term",
"level": 1,
"q": "The *effective quantum number* of an alkali level is",
"choices": [
"$n^*=n+\\ell+1$",
"$n^*=n\\,\\delta_\\ell$",
"$n^*=\\sqrt{n}-\\delta_\\ell$",
"$n^*=n-\\delta_\\ell$, in general not an integer"
],
"answer": 3,
"why": "It is defined through $E=-\\mathrm{Ry}/n^{*2}$ and equals the principal number corrected by the quantum defect. A is the relation between $n$, radial nodes and $\\ell$ in hydrogen.",
"zh": "有效量子数 $n^*=n-\\delta_\\ell$，一般不是整数。"
},
{
"id": "L16-006",
"lec": "L16",
"type": "term",
"level": 1,
"q": "A *Rydberg atom* is an atom",
"choices": [
"with a very heavy nucleus",
"with a completely filled outer shell",
"with a valence electron at $n\\gg1$: huge size, long lifetime, large polarisability",
"that is ionised but still contains a single electron"
],
"answer": 2,
"why": "The orbital radius scales as $n^2a_0$ and the polarisability steeply with $n$, so the atom reacts strongly to fields and to other Rydberg atoms. A hydrogen-like ion (D) is not a Rydberg atom.",
"zh": "里德伯原子：价电子 $n\\gg1$，尺寸 $\\sim n^2a_0$，寿命长、极化率大。"
},
{
"id": "L16-007",
"lec": "L16",
"type": "term",
"level": 1,
"q": "The *D1 and D2 lines* of an alkali atom are",
"choices": [
"the transitions to the $nD$ states",
"the fine-structure components $nS_{1/2}\\to nP_{1/2}$ (D1) and $nS_{1/2}\\to nP_{3/2}$ (D2)",
"the hyperfine lines of the ground state",
"two Zeeman components with $\\Delta m=\\pm1$"
],
"answer": 1,
"why": "The spin–orbit splitting of the first $P$ state gives two lines; the name has nothing to do with \"D\" orbitals (as in 3D). In Na they are the yellow doublet at about $589\\ \\mathrm{nm}$.",
"zh": "D1/D2 线：$nS_{1/2}\\to nP_{1/2}$ 与 $nS_{1/2}\\to nP_{3/2}$，精细结构双线。"
},
{
"id": "L16-008",
"lec": "L16",
"type": "term",
"level": 2,
"q": "The *Hartree (self-consistent field) method* is the procedure in which",
"choices": [
"each electron moves in the average potential of the others; iterate to self-consistency",
"the energy is computed by a single perturbation-theory step from hydrogen",
"all electron–electron interactions are neglected after the first iteration",
"the wavefunction is exactly antisymmetrised from the start"
],
"answer": 0,
"why": "One guesses orbitals, builds the effective potential, solves the one-electron equations, and repeats until self-consistency. Explicit antisymmetrisation with exchange is added in the Hartree–Fock extension.",
"zh": "Hartree 自洽场：用其它电子的平均势解单电子方程并迭代至自洽。"
},
{
"id": "L16-009",
"lec": "L16",
"type": "lab",
"level": 2,
"q": "To determine the quantum defect $\\delta_\\ell$ of an alkali $\\ell$-series from spectra, one",
"choices": [
"records the Zeeman splitting at fixed field",
"measures the polarisation of the lines",
"records the lines of one series and fits the energies to $-\\mathrm{Ry}/(n-\\delta_\\ell)^2$",
"measures the oven temperature at which the vapour forms"
],
"answer": 2,
"why": "The series positions versus $n$ follow the Rydberg–Ritz form, and $\\delta_\\ell$ is the fitting parameter. The observable is the line frequencies; the quantum number $n$ labels the lines.",
"zh": "测量一条线系的跃迁频率，用 $-\\mathrm{Ry}/(n-\\delta_\\ell)^2$ 拟合得 $\\delta_\\ell$。"
},
{
"id": "L16-010",
"lec": "L16",
"type": "lab",
"level": 2,
"q": "Rydberg atoms are detected by *field ionisation*: the electric field is ramped and ions are counted. How does the threshold field depend on $n$?",
"choices": [
"It is the same for all $n$",
"It is larger for higher $n$",
"It is zero for all Rydberg states",
"It is smaller for higher $n$, since the electron is bound more loosely"
],
"answer": 3,
"why": "The binding energy $\\propto1/n^2$ falls, so a weaker field lowers the barrier below the level; the threshold scales roughly as $1/n^4$. The ramp time at which ions arrive therefore reveals $n$.",
"zh": "场电离：$n$ 越大束缚越松，阈值场越小（$\\sim1/n^4$）。"
},
{
"id": "L16-011",
"lec": "L16",
"type": "lab",
"level": 2,
"q": "What does the absorption spectrum of a Rb vapour cell show when a narrow laser is tuned around 780 nm and 795 nm?",
"choices": [
"One absorption line, since both wavelengths are the same transition",
"Two line groups: D2 near 780 nm and D1 near 795 nm, split by the fine structure",
"Lines at 780 nm and 795 nm split by the Lamb shift",
"No absorption, since the Rb $5s$–$5p$ transition is at 589 nm"
],
"answer": 1,
"why": "The $5s\\to5p_{3/2}$ (D2, $780\\ \\mathrm{nm}$) and $5s\\to5p_{1/2}$ (D1, $795\\ \\mathrm{nm}$) lines are separated by about $7\\ \\mathrm{THz}$ of spin–orbit splitting. The $589\\ \\mathrm{nm}$ doublet is that of Na.",
"zh": "Rb 蒸气吸收谱：780 nm（D2）与 795 nm（D1）两组线，由精细结构分开。"
},
{
"id": "L16-012",
"lec": "L16",
"type": "lab",
"level": 2,
"q": "The first ionisation energy of the elements is measured versus the atomic number $Z$. The shell structure of the atoms shows up as",
"choices": [
"a smooth monotonic rise with $Z$",
"a smooth monotonic decrease with $Z$",
"maxima at the alkali metals and minima at the noble gases",
"maxima at the noble gases and minima at the alkali metals"
],
"answer": 3,
"why": "Closed shells are tightly bound, while the outer electron of an alkali atom is far from the nucleus and strongly screened, so it is lost easily. The peaks and drops mark the shell closures.",
"zh": "第一电离能随 $Z$：惰性气体处峰值、碱金属处极小，反映壳层结构。"
},
{
"id": "L17-001",
"lec": "L17",
"type": "term",
"level": 1,
"q": "The *Pauli principle* for two identical electrons states that",
"choices": [
"two electrons cannot have the same energy",
"the total wavefunction (space $\\times$ spin) is antisymmetric under exchange",
"the spatial wavefunction is always symmetric",
"the total wavefunction is symmetric, since electrons are fermions"
],
"answer": 1,
"why": "Fermions require an antisymmetric total state. This does not forbid equal energies (the two spins can differ), and the spatial part alone can be symmetric or antisymmetric.",
"zh": "泡利原理：两个全同电子的总波函数（空间 $\\times$ 自旋）交换反对称。"
},
{
"id": "L17-002",
"lec": "L17",
"type": "term",
"level": 1,
"q": "A *Slater determinant* of two spin-orbitals $\\phi_a,\\phi_b$ is",
"choices": [
"the antisymmetrised product $\\frac{1}{\\sqrt2}[\\phi_a(1)\\phi_b(2)-\\phi_b(1)\\phi_a(2)]$",
"the symmetric sum $\\frac{1}{\\sqrt2}[\\phi_a(1)\\phi_b(2)+\\phi_b(1)\\phi_a(2)]$",
"the simple product $\\phi_a(1)\\phi_b(2)$",
"the determinant of the Hamiltonian matrix"
],
"answer": 0,
"why": "It builds antisymmetry in automatically, and two electrons in identical spin-orbitals give zero, which is the Pauli exclusion principle. The plain product (C) is not antisymmetric.",
"zh": "Slater 行列式：单粒子自旋轨道的反对称化乘积，两轨道相同则为零。"
},
{
"id": "L17-003",
"lec": "L17",
"type": "term",
"level": 2,
"q": "Which statement about the symmetry of two-electron states is correct?",
"choices": [
"Singlet: spin antisymmetric, spatial part antisymmetric; triplet: both symmetric",
"Singlet: spin symmetric, spatial symmetric; triplet: both antisymmetric",
"Singlet: spin sym., space antisym.; triplet: spin antisym., space sym.",
"Singlet: spin antisym., space sym.; triplet: spin sym., space antisym."
],
"answer": 3,
"why": "The total state is antisymmetric, so the symmetry of the spatial part must be opposite to that of the spin part. The $S=0$ combination $(\\uparrow\\downarrow-\\downarrow\\uparrow)/\\sqrt2$ is antisymmetric, the three $S=1$ states are symmetric.",
"zh": "单态 $S=0$：自旋反对称、空间对称；三重态 $S=1$：自旋对称、空间反对称。"
},
{
"id": "L17-004",
"lec": "L17",
"type": "term",
"level": 1,
"q": "The names *para-helium* and *ortho-helium* refer to",
"choices": [
"the isotopes $^3$He and $^4$He",
"helium with and without an electric field",
"the $S=0$ (singlet) and $S=1$ (triplet) systems of states, respectively",
"the $S=1$ (triplet) and $S=0$ (singlet) systems of states, respectively"
],
"answer": 2,
"why": "Para-He has antiparallel spins and an antisymmetric spin state, ortho-He has $S=1$. For the same configuration the ortho state lies lower, and radiative transitions between the two systems are strongly suppressed.",
"zh": "仲氦 = 单态 $S=0$；正氦 = 三重态 $S=1$。"
},
{
"id": "L17-005",
"lec": "L17",
"type": "term",
"level": 2,
"q": "In the first-order energy of an excited two-electron state, the *direct integral* $J$ and the *exchange integral* $K$ are",
"choices": [
"$J$: classical repulsion of the densities; $K$: swapped-electron term, no analogue",
"$J$: the overlap term with swapped electrons; $K$: the classical charge repulsion",
"$J$: spin–spin coupling; $K$: spin–orbit coupling",
"$J$: kinetic energy; $K$: nuclear attraction"
],
"answer": 0,
"why": "Both come from $e^2/4\\pi\\epsilon_0 r_{12}$. The exchange term needs the electron to be in both orbitals at once and exists only because of antisymmetry. The energies are $E=E_0+J\\pm K$ for singlet/triplet.",
"zh": "直接积分 $J$：经典电荷密度的库仑排斥；交换积分 $K$：无经典对应。"
},
{
"id": "L17-006",
"lec": "L17",
"type": "term",
"level": 2,
"q": "In the *variational method* for helium with an effective charge $Z_{\\rm eff}$ one",
"choices": [
"takes $Z_{\\rm eff}=Z$ and uses first-order perturbation theory",
"uses the exact eigenfunction of hydrogen and varies $Z$ by hand until it fits",
"varies the angular momentum $\\ell$ of the electrons",
"hydrogenic $1s$ with $Z_{\\rm eff}$ as parameter, minimise $E$; $Z_{\\rm eff}<Z$: screening"
],
"answer": 3,
"why": "The trial wavefunction has one free parameter, and $\\partial E/\\partial Z_{\\rm eff}=0$ gives $Z_{\\rm eff}=Z-\\frac5{16}$. The result is an upper bound to the ground-state energy and reflects mutual screening of the electrons.",
"zh": "变分法：以 $Z_{\\rm eff}$ 为参数最小化能量，$Z_{\\rm eff}<Z$ 体现电子互相屏蔽。"
},
{
"id": "L17-007",
"lec": "L17",
"type": "term",
"level": 2,
"q": "*Autoionisation* of a doubly excited state of helium is",
"choices": [
"decay into $\\mathrm{He}^+$ plus a free electron via $r_{12}$ repulsion, with no photon",
"the ionisation by an external electric field",
"the ionisation by a second laser",
"the radiative decay to the ground state"
],
"answer": 0,
"why": "A doubly excited state lies above the first ionisation threshold and couples to the continuum through $e^2/4\\pi\\epsilon_0 r_{12}$, so it decays on a femtosecond scale. Field or laser ionisation need an external agent.",
"zh": "自电离：双激发态靠电子间库仑排斥衰变为离子 + 自由电子，不发射光子。"
},
{
"id": "L17-008",
"lec": "L17",
"type": "term",
"level": 2,
"q": "*LS coupling* versus *$jj$ coupling*:",
"choices": [
"LS: spin–orbit dominates (heavy atoms); $jj$: electrostatic dominates (light atoms)",
"LS: the nuclear spin is coupled; $jj$: the nuclear spin is not coupled",
"LS: electrostatic dominates, $L,S$ good (light atoms); $jj$: spin–orbit dominates",
"LS and $jj$ differ only in notation, not in physics"
],
"answer": 2,
"why": "In LS (Russell–Saunders) coupling one first forms $\\mathbf L=\\sum\\boldsymbol\\ell_i$ and $\\mathbf S=\\sum\\mathbf s_i$ and then $\\mathbf J$. In $jj$ coupling each $\\mathbf j_i=\\boldsymbol\\ell_i+\\mathbf s_i$ comes first. A reverses the two regimes.",
"zh": "LS 耦合：静电排斥占优（轻原子），$L,S$ 好；jj 耦合：自旋轨道占优（重原子）。"
},
{
"id": "L17-009",
"lec": "L17",
"type": "lab",
"level": 2,
"q": "The *intercombination lines* (e.g. the $689\\ \\mathrm{nm}$ line of Sr) are",
"choices": [
"the strongest lines of the spectrum",
"singlet–triplet lines ($\\Delta S\\neq0$): weak, narrow, allowed by spin–orbit mixing",
"lines between two states of the same parity, allowed by a magnetic field",
"lines between two doubly excited states, broadened by autoionisation"
],
"answer": 1,
"why": "Strictly $\\Delta S=0$ for the electric-dipole operator in pure LS coupling, but spin–orbit mixing of singlet and triplet states gives weak, long-lived transitions, used e.g. for narrow-line cooling. They are not same-parity lines, and they are not broadened by autoionisation.",
"zh": "互组线：$\\Delta S\\neq0$（如 Sr 689 nm），靠自旋轨道混合而弱、窄。"
},
{
"id": "L17-010",
"lec": "L17",
"type": "lab",
"level": 2,
"q": "In a helium discharge, atoms in $2\\,{}^3S_1$ live for a very long time. Why?",
"choices": [
"It is the ground state of helium",
"The decay to the singlet ground state is spin-forbidden and no lower triplet exists",
"It is protected by hyperfine interaction",
"It decays only by absorbing photons"
],
"answer": 1,
"why": "$2\\,{}^3S$ is the lowest triplet state, and a decay to $1\\,{}^1S$ would need $\\Delta S=1$ and $\\Delta\\ell=0$. It is therefore metastable, which is how metastable He beams are produced.",
"zh": "He $2\\,{}^3S_1$ 亚稳：到单态基态需 $\\Delta S\\neq0$ 自旋禁戒，且无更低三重态。"
},
{
"id": "L17-011",
"lec": "L17",
"type": "lab",
"level": 2,
"q": "A laser is scanned across the energy region of doubly excited states of helium and the ion yield is recorded. What is seen?",
"choices": [
"A sharp symmetric peak with natural width $\\sim\\mathrm{kHz}$",
"No signal at all",
"An asymmetric (Fano) profile, because the discrete state interferes with the continuum",
"A series of Rabi oscillations"
],
"answer": 2,
"why": "The excited-state amplitude and the direct ionisation amplitude interfere, so the lineshape is asymmetric and broad. The width is large because autoionisation is fast.",
"zh": "扫激光测离子产额：双激发态共振呈不对称的 Fano 线型。"
},
{
"id": "L17-012",
"lec": "L17",
"type": "lab",
"level": 2,
"q": "Spectroscopy of the $1s2s$ configuration of helium gives the order of the $2\\,{}^3S$ and $2\\,{}^1S$ levels. What is observed, in agreement with Hund's first rule?",
"choices": [
"$2\\,{}^3S$ lies below $2\\,{}^1S$",
"$2\\,{}^1S$ lies below $2\\,{}^3S$",
"They are degenerate",
"The order depends on the laser polarisation"
],
"answer": 0,
"why": "The triplet has an antisymmetric spatial part, so the electrons are kept apart and $K$ lowers its energy by $2K$ relative to the singlet. Hund's first rule: maximum $S$ lies lowest.",
"zh": "$1s2s$：$2\\,{}^3S$ 低于 $2\\,{}^1S$（洪特第一定则：$S$ 最大者最低）。"
},
{
"id": "L18-001",
"lec": "L18",
"type": "term",
"level": 1,
"q": "The *Born–Oppenheimer (adiabatic) approximation* for a molecule assumes",
"choices": [
"the electrons are much heavier than the nuclei",
"the nuclei and electrons move at the same speed",
"the nuclei are fixed forever and have no kinetic energy",
"the nuclei are much heavier and slower, so the electrons are solved at fixed $R$"
],
"answer": 3,
"why": "Since $m_e/M$ is small, the electrons follow the nuclear motion adiabatically, and $\\Psi\\approx\\psi_{\\rm el}(\\mathbf r;R)\\chi(R)$. The nuclei still move, in the potential created by the electrons (C is wrong).",
"zh": "玻恩–奥本海默近似：核重而慢，固定核位置 $R$ 解电子问题。"
},
{
"id": "L18-002",
"lec": "L18",
"type": "term",
"level": 1,
"q": "A *potential energy curve* $V(R)$ of a diatomic molecule is",
"choices": [
"the electric potential of the molecule at large distance",
"the kinetic energy of the electrons versus the nuclear distance",
"the electronic energy plus nuclear repulsion versus internuclear distance $R$",
"the energy of vibration versus the vibrational quantum number"
],
"answer": 2,
"why": "In the Born–Oppenheimer picture each electronic state provides an effective potential for the nuclei. Its minimum gives the equilibrium bond length, and the depth gives the binding energy.",
"zh": "势能曲线：电子能量 + 核排斥随核间距 $R$ 的函数，核在其中运动。"
},
{
"id": "L18-003",
"lec": "L18",
"type": "term",
"level": 1,
"q": "The *LCAO* method builds a molecular orbital as",
"choices": [
"a product of atomic orbitals $\\phi_A(\\mathbf r)\\phi_B(\\mathbf r)$",
"a linear combination of atomic orbitals centred on the nuclei, $\\psi=c_A\\phi_A+c_B\\phi_B$",
"an integral of atomic orbitals over $R$",
"a linear combination of the nuclear vibrational states"
],
"answer": 1,
"why": "LCAO is a variational ansatz; the coefficients $c_A,c_B$ are fixed by minimising the energy. For the homonuclear H$_2^+$, symmetry gives $c_B=\\pm c_A$.",
"zh": "LCAO：分子轨道 = 原子轨道的线性组合，系数由变分确定。"
},
{
"id": "L18-004",
"lec": "L18",
"type": "term",
"level": 2,
"q": "In H$_2^+$, the *bonding* and *antibonding* orbitals are",
"choices": [
"bonding $\\phi_A+\\phi_B$: charge between nuclei, lower $E$; $\\phi_A-\\phi_B$: node, higher",
"bonding $\\phi_A-\\phi_B$, lower energy; antibonding $\\phi_A+\\phi_B$, higher energy",
"bonding: electrons on the outer sides of the nuclei; antibonding: electrons between them",
"bonding and antibonding have the same energy and differ only in sign"
],
"answer": 0,
"why": "The symmetric combination piles up charge between the protons, which lowers the energy by attracting both; the antisymmetric one has a node in the mid-plane and costs energy. It is the same two-state physics as a double well.",
"zh": "成键轨道 $\\phi_A+\\phi_B$（核间电荷堆积，能量低）；反键 $\\phi_A-\\phi_B$（有节面，能量高）。"
},
{
"id": "L18-005",
"lec": "L18",
"type": "term",
"level": 2,
"q": "The labels *gerade* (g) and *ungerade* (u) for an orbital of a homonuclear diatomic describe",
"choices": [
"the sign of the angular momentum along the axis",
"the number of nodes along the axis",
"the behaviour under inversion through the molecular centre: g unchanged, u changes sign",
"the behaviour under inversion: g changes sign, u unchanged"
],
"answer": 2,
"why": "Parity under $\\mathbf r\\to-\\mathbf r$ is a good symmetry for homonuclear molecules. The bonding $1s$ orbital is $\\sigma_g$ ($\\phi_A+\\phi_B$), the antibonding one is $\\sigma_u$ ($\\phi_A-\\phi_B$). D swaps the definitions.",
"zh": "g（偶）/u（奇）：关于分子中心反演，g 不变号，u 变号。"
},
{
"id": "L18-006",
"lec": "L18",
"type": "term",
"level": 2,
"q": "The *overlap integral* in LCAO is",
"choices": [
"$S=\\langle\\phi_A|H|\\phi_B\\rangle$",
"$S=\\langle\\phi_A|\\phi_B\\rangle$, which tends to $1$ as $R\\to0$ and to $0$ as $R\\to\\infty$",
"$S=\\langle\\phi_A|\\phi_A\\rangle$, always $1$",
"$S=\\langle\\phi_A|1/r_B|\\phi_A\\rangle$, the attraction to the other nucleus"
],
"answer": 1,
"why": "It measures the spatial overlap of the two atomic orbitals and enters the normalisation and the energies $E_\\pm=(H_{AA}\\pm H_{AB})/(1\\pm S)$. A is the resonance (hopping) integral $H_{AB}$.",
"zh": "重叠积分 $S=\\langle\\phi_A|\\phi_B\\rangle$：$R\\to0$ 时为 1，$R\\to\\infty$ 时为 0。"
},
{
"id": "L18-007",
"lec": "L18",
"type": "term",
"level": 1,
"q": "In a diatomic molecule, *$\\sigma$* and *$\\pi$* orbitals are distinguished by",
"choices": [
"$\\sigma$: two nodal planes; $\\pi$: none",
"$\\sigma$: energy lower than $\\pi$ always",
"$\\sigma$: odd under inversion; $\\pi$: even",
"axis projection of orbital ang. momentum: $\\lvert\\lambda\\rvert=0$ ($\\sigma$), $1$ ($\\pi$)"
],
"answer": 3,
"why": "The axial symmetry of a diatomic makes $\\lambda$ a good quantum number, in analogy with $\\ell=0,1$ for $s,p$. Parity (g/u) is a separate label, and the energy order depends on the molecule.",
"zh": "$\\sigma$：$\\lvert\\lambda\\rvert=0$；$\\pi$：$\\lvert\\lambda\\rvert=1$（沿分子轴的轨道角动量投影）。"
},
{
"id": "L18-008",
"lec": "L18",
"type": "term",
"level": 2,
"q": "The molecular term symbol of the H$_2$ ground state is $^1\\Sigma_g^+$. It means",
"choices": [
"$S=0$, $\\Lambda=0$, even under inversion, symmetric under plane reflection",
"$S=1$, $\\Lambda=0$, even under inversion",
"$S=0$, $\\Lambda=1$, odd under inversion",
"$S=1$, $\\Lambda=1$, with a vibrational excitation"
],
"answer": 0,
"why": "The superscript is $2S+1=1$, the letter $\\Sigma$ means $\\Lambda=0$ (total projection of $\\mathbf L$ on the axis), $g$ is the parity, and $+$ the reflection symmetry. Two electrons in $1\\sigma_g$ form a closed shell, hence $S=0$.",
"zh": "$^1\\Sigma_g^+$：$S=0$，$\\Lambda=0$，偶字称，对含轴平面反射对称。"
},
{
"id": "L18-009",
"lec": "L18",
"type": "lab",
"level": 2,
"q": "The *dissociation energy* of a diatomic molecule can be obtained from spectra of a vibrational progression because",
"choices": [
"the lines become more widely spaced toward the dissociation limit",
"the levels converge at the dissociation limit, which gives the binding energy",
"the vibrational levels are equally spaced, so one extrapolates linearly to $v=0$",
"the intensities of the lines vanish at the limit, which is read out directly"
],
"answer": 1,
"why": "Because the potential is anharmonic, the level spacing shrinks with $v$ and converges at the dissociation threshold. Extrapolating the spacings (Birge–Sponer) gives $D_e$. Equal spacing (C) would hold only for the harmonic oscillator.",
"zh": "振动能级向离解极限收敛，外推收敛点得离解能（Birge–Sponer）。"
},
{
"id": "L18-010",
"lec": "L18",
"type": "lab",
"level": 2,
"q": "How is the equilibrium bond length $R_e$ of a diatomic molecule obtained from spectroscopy?",
"choices": [
"From the vibrational frequency alone",
"From the wavelength of the electronic transition",
"From the isotope shift of the vibrational lines",
"From the rotational line spacing $2B$, $B=\\hbar^2/2\\mu R_e^2$ (moment of inertia)"
],
"answer": 3,
"why": "In a rigid-rotor picture the lines are spaced by $2B/h$, and $B$ fixes $\\mu R_e^2$. The vibrational frequency gives the curvature (force constant) of $V(R)$, not its position.",
"zh": "由转动谱线间距 $2B$ 得转动惯量 $\\mu R_e^2$，进而得键长 $R_e$。"
},
{
"id": "L18-011",
"lec": "L18",
"type": "lab",
"level": 2,
"q": "In a Born–Oppenheimer calculation of $V(R)$ for H$_2^+$, what is varied and what is output at each step?",
"choices": [
"fix $R$, compute the electronic energy; repeat over $R$, add repulsion: the curve",
"The electron mass is varied and the nuclear energy is output",
"The nuclear kinetic energy is varied and the electron energy is output",
"The electron is held fixed while the nuclei move, and the vibrational frequency is output"
],
"answer": 0,
"why": "The curve is built point by point: fix the nuclei at distance $R$, solve the electronic Schrödinger equation, add the nuclear repulsion $e^2/4\\pi\\epsilon_0R$. The nuclear motion is treated afterwards in this potential.",
"zh": "固定 $R$ 解电子能量，加核排斥，重复得 $V(R)$。"
},
{
"id": "L18-012",
"lec": "L18",
"type": "lab",
"level": 2,
"q": "Ionising H$_2$ removes an electron from the bonding $\\sigma_g$ orbital. Compared with the neutral H$_2$, the ion H$_2^+$ is",
"choices": [
"more tightly bound, with a shorter bond length",
"not bound at all",
"more weakly bound, with a longer bond length",
"equally bound, with the same bond length"
],
"answer": 2,
"why": "With only one bonding electron the binding is weaker ($D_e\\approx2.7$ eV against $4.7$ eV) and the bond longer ($\\approx1.06$ Å against $0.74$ Å). H$_2^+$ is bound, as the LCAO picture predicts.",
"zh": "去掉一个成键电子：H$_2^+$ 结合更弱、键更长。"
},
{
"id": "L19-001",
"lec": "L19",
"type": "term",
"level": 1,
"q": "In molecular-orbital (MO) theory with LCAO, the ground state of H$_2$ is described by",
"choices": [
"one electron on each atom, localised, coupled to a singlet",
"both electrons in $\\sigma_g\\propto 1s_a+1s_b$ with opposite spins",
"both electrons in the antibonding $\\sigma_u\\propto 1s_a-1s_b$",
"one electron in $\\sigma_g$, one in $\\sigma_u$, parallel spins"
],
"answer": 1,
"why": "MO theory first builds delocalised orbitals over the whole molecule and then fills them. A describes the valence-bond picture; C and D are excited configurations.",
"zh": "分子轨道（MO）理论：两电子占据成键轨道 $\\sigma_g$，自旋相反。"
},
{
"id": "L19-002",
"lec": "L19",
"type": "term",
"level": 2,
"q": "The Heitler–London (valence-bond) wavefunction of H$_2$ is",
"choices": [
"$\\sigma_g(1)\\sigma_g(2)$ times a spin singlet",
"$[1s_a(1)1s_b(2)+1s_a(2)1s_b(1)]$ times a spin triplet",
"$[1s_a(1)1s_b(2)+1s_a(2)1s_b(1)]$ times a spin singlet",
"$[1s_a(1)1s_a(2)+1s_b(1)1s_b(2)]$ times a spin singlet"
],
"answer": 2,
"why": "Each electron sits on a different atom (purely covalent), symmetric space part with a singlet spin gives total antisymmetry. A is the MO wavefunction, D is purely ionic, and B violates antisymmetry.",
"zh": "海特勒-伦敦（价键）：电子各属一个原子，空间对称×自旋单态。"
},
{
"id": "L19-003",
"lec": "L19",
"type": "term",
"level": 1,
"q": "The bond order of a diatomic molecule, with $N_b$ electrons in bonding and $N_a$ in antibonding orbitals, is",
"choices": [
"$(N_b-N_a)/2$",
"$(N_b+N_a)/2$",
"$N_b-N_a$",
"$(N_b-N_a)/4$"
],
"answer": 0,
"why": "Two electrons in a bonding orbital make one bond, hence the factor $\\frac12$. H$_2$ has $(2-0)/2=1$, He$_2$ has $(2-2)/2=0$ and is not bound.",
"zh": "键级 $=(N_b-N_a)/2$，$\\mathrm{He}_2$ 键级为 $0$。"
},
{
"id": "L19-004",
"lec": "L19",
"type": "term",
"level": 2,
"q": "The ground-state term symbol of H$_2$ is $X\\,{}^1\\Sigma_g^+$. It means",
"choices": [
"$S=1$, $\\Lambda=0$, even inversion parity",
"$S=0$, $\\Lambda=1$, even inversion parity",
"$S=0$, $\\Lambda=0$, odd inversion parity ($u$)",
"$S=0$, $\\Lambda=0$, even ($g$) parity, $+$ under axial-plane reflection"
],
"answer": 3,
"why": "$2S+1=1$ gives $S=0$; $\\Sigma$ means $\\Lambda=0$ (projection of the total orbital angular momentum on the axis); $g$ is even under inversion; $+$ is the sign under reflection in a plane containing the axis.",
"zh": "${}^{2S+1}\\Lambda^{\\pm}_{g/u}$：$^1\\Sigma_g^+$ 即 $S=0,\\Lambda=0$，偶字称。"
},
{
"id": "L19-005",
"lec": "L19",
"type": "term",
"level": 2,
"q": "The van der Waals interaction $V\\approx-C_6/r^6$ between two neutral ground-state atoms arises from",
"choices": [
"correlated fluctuating induced dipoles (second-order dipole–dipole coupling)",
"the interaction of two permanent dipoles, falling off as $1/r^3$",
"the exchange of electrons, decaying exponentially with $r$",
"Coulomb repulsion between the two nuclei"
],
"answer": 0,
"why": "Instantaneous dipoles of one atom induce dipoles in the other; this appears at second order in the dipole–dipole coupling $\\propto1/r^3$, giving $-C_6/r^6$. B is the permanent-dipole case, which needs polar molecules.",
"zh": "范德瓦尔斯力：涨落诱导偶极子，二阶微扰，$-C_6/r^6$。"
},
{
"id": "L19-006",
"lec": "L19",
"type": "term",
"level": 1,
"q": "The Lennard-Jones potential between two neutral atoms is",
"choices": [
"$4\\epsilon\\left[(\\sigma/r)^{6}-(\\sigma/r)^{12}\\right]$",
"$4\\epsilon\\left[(\\sigma/r)^{12}-(\\sigma/r)^{3}\\right]$",
"$-C_6/r^6$ for all $r$",
"$4\\epsilon\\left[(\\sigma/r)^{12}-(\\sigma/r)^{6}\\right]$"
],
"answer": 3,
"why": "The $r^{-12}$ term is a steep repulsive core and the $-r^{-6}$ term the van der Waals attraction. A has the signs swapped; C has no repulsive core.",
"zh": "勒纳-琼斯势：$r^{-12}$ 排斥 $+$ $-r^{-6}$ 范德瓦尔斯吸引。"
},
{
"id": "L19-007",
"lec": "L19",
"type": "term",
"level": 2,
"q": "What is meant by sp$^3$ hybridisation (e.g. the four equivalent bonds of CH$_4$)?",
"choices": [
"mixing of the $1s$ orbitals of the four hydrogen atoms",
"four equivalent directed orbitals made of one $s$ and three $p$ orbitals of one atom",
"combining $s$ and $p$ orbitals of different nuclei into $\\sigma$ and $\\pi$ MOs",
"promoting all electrons to antibonding orbitals"
],
"answer": 1,
"why": "Hybrid orbitals are superpositions of orbitals of the same atom, giving directed bonds (tetrahedral for sp$^3$). C describes ordinary LCAO between different atoms.",
"zh": "sp$^3$ 杂化：同一原子的 $s$ 与 $p$ 轨道线性组合成方向性等价轨道。"
},
{
"id": "L19-008",
"lec": "L19",
"type": "term",
"level": 2,
"q": "Which statement distinguishes covalent from ionic bonding?",
"choices": [
"covalent: an electron is transferred to one atom; ionic: electrons are shared equally",
"covalent: no orbital overlap; ionic: strong overlap",
"covalent: density shared between nuclei; ionic: charge transferred, Coulomb-bound",
"covalent: only heteronuclear molecules; ionic: only homonuclear molecules"
],
"answer": 2,
"why": "H$_2$ is the covalent prototype (symmetric sharing), while in an ionic molecule such as NaCl charge moves to one atom. A swaps the two; D is wrong since homonuclear molecules are covalent.",
"zh": "共价键：电子在两核间共享；离子键：电荷转移 $+$ 库仑吸引。"
},
{
"id": "L19-009",
"lec": "L19",
"type": "lab",
"level": 2,
"q": "A molecular beam crosses an inhomogeneous electric field (the field gradient is set by the electrodes); the deflection on a detector is recorded. A deflection linear in the field shows the molecule has",
"choices": [
"a non-zero total electron spin",
"a non-zero nuclear spin",
"a bond order larger than one",
"a permanent electric dipole moment"
],
"answer": 3,
"why": "The force on a polar molecule is $\\propto\\mathbf d\\cdot\\nabla E$ (first-order Stark effect). Spin would couple to magnetic, not electric, gradients. Homonuclear molecules like H$_2$ show no such linear deflection.",
"zh": "电场梯度偏转测永久电偶极矩（异核分子），线性斯塔克效应。"
},
{
"id": "L19-010",
"lec": "L19",
"type": "lab",
"level": 2,
"q": "Microwave radiation of swept frequency is passed through gas samples and the absorption is recorded. Pure rotational lines are seen for HCl but not for N$_2$. This is because N$_2$",
"choices": [
"is homonuclear and has no permanent dipole to couple to the field",
"has no rotational levels",
"has too low a bond order to rotate",
"rotates too fast to absorb microwaves"
],
"answer": 0,
"why": "A rotational transition needs a permanent dipole moment that rotates with the molecule. N$_2$ rotates and has bond order 3, but its charge distribution is symmetric, so $\\mathbf d=0$.",
"zh": "同核分子无永久偶极矩，故无纯转动微波吸收。"
},
{
"id": "L19-011",
"lec": "L19",
"type": "lab",
"level": 2,
"q": "In photoelectron spectroscopy of H$_2$ the photon energy $h\\nu$ is fixed and the kinetic energy $E_{\\rm kin}$ of the ejected electrons is recorded. What is read out?",
"choices": [
"the binding energy $E_{\\rm kin}-h\\nu$ of the molecular bond",
"the bond order, by counting the electrons detected",
"the binding energy $h\\nu-E_{\\rm kin}$ of the electrons, i.e. orbital (ionisation) energies",
"the $C_6$ coefficient from the angular distribution"
],
"answer": 2,
"why": "Energy conservation gives $E_{\\rm bind}=h\\nu-E_{\\rm kin}$, so each peak maps to an occupied orbital. A has the sign wrong.",
"zh": "光电子能谱：$E_{\\rm bind}=h\\nu-E_{\\rm kin}$，反映轨道能量。"
},
{
"id": "L19-012",
"lec": "L19",
"type": "lab",
"level": 2,
"q": "The pressure of a noble gas is measured versus density at several temperatures. The deviation from the ideal-gas law (second virial coefficient) is used to infer",
"choices": [
"the spin multiplicity of the atoms",
"the interatomic potential, e.g. Lennard-Jones well depth and size",
"the nuclear spin of the isotope",
"the molecular term symbol of the ground state"
],
"answer": 1,
"why": "Pair collisions with attraction and repulsion change the equation of state; the virial coefficient is an integral of the pair potential. Spin and term symbols do not enter.",
"zh": "维里系数反映原子间势（如勒纳-琼斯势）。"
},
{
"id": "L20-001",
"lec": "L20",
"type": "term",
"level": 1,
"q": "For a rigid diatomic rotor with moment of inertia $I=\\mu r_e^2$, the rotational energy levels are",
"choices": [
"$E_J=\\frac{\\hbar^2}{2I}J^2$",
"$E_J=\\frac{\\hbar^2}{I}J(J+1)$",
"$E_J=\\frac{\\hbar^2}{2I}J(J+1)$",
"$E_J=\\hbar\\omega\\left(J+\\frac12\\right)$"
],
"answer": 2,
"why": "$\\hat H=\\hat{\\mathbf J}^2/2I$ with eigenvalue $\\hbar^2J(J+1)$, so $E_J=BJ(J+1)$ with $B=\\hbar^2/2I$. D is the form of the vibrational ladder.",
"zh": "刚性转子：$E_J=BJ(J+1)$，$B=\\hbar^2/2I$。"
},
{
"id": "L20-002",
"lec": "L20",
"type": "term",
"level": 2,
"q": "The rotational constant is $B=\\hbar^2/(2\\mu r_e^2)$ with reduced mass $\\mu$. Replacing one atom by a heavier isotope (same electronic potential, so same $r_e$) will",
"choices": [
"lower $B$ and compress the rotational level spacing",
"raise $B$ and widen the rotational level spacing",
"leave $B$ unchanged, since the potential is unchanged",
"change $B$ only through a change of $r_e$"
],
"answer": 0,
"why": "The potential (hence $r_e$) is independent of the nuclear mass in the Born–Oppenheimer picture, but $\\mu$ grows, so $B\\propto1/\\mu$ falls. This isotope shift of the rotational lines is used to identify isotopologues.",
"zh": "转动常数 $B\\propto1/\\mu$：重同位素 $B$ 更小。"
},
{
"id": "L20-003",
"lec": "L20",
"type": "term",
"level": 1,
"q": "In the harmonic approximation $E_v=\\hbar\\omega(v+\\frac12)$. The energy $\\frac12\\hbar\\omega$ remaining in $v=0$ is called",
"choices": [
"the dissociation energy, the depth of the well",
"the anharmonic shift, from the Morse potential",
"the centrifugal energy, from the rotation",
"the zero-point energy, a consequence of the uncertainty principle"
],
"answer": 3,
"why": "Confining the nuclei in the well costs kinetic energy, so the lowest level lies above the potential minimum by $\\frac12\\hbar\\omega$. It is not the dissociation energy, which is measured from the well bottom.",
"zh": "零点能 $\\frac12\\hbar\\omega$：不确定性原理的结果。"
},
{
"id": "L20-004",
"lec": "L20",
"type": "term",
"level": 2,
"q": "Compared with the harmonic oscillator, the Morse (anharmonic) potential gives vibrational levels that",
"choices": [
"are equally spaced but with lower zero-point energy",
"get closer with increasing $v$, up to a finite dissociation limit",
"get further apart with increasing $v$",
"are infinitely many and equally spaced"
],
"answer": 1,
"why": "The Morse well is wider than a parabola at high energy and flattens at $D_e$, so the spacing shrinks (the $-\\hbar\\omega x_e(v+\\frac12)^2$ term) and only finitely many bound levels exist.",
"zh": "莫尔斯势：能级间距随 $v$ 减小，束缚能级有限，趋向解离极限。"
},
{
"id": "L20-005",
"lec": "L20",
"type": "term",
"level": 2,
"q": "Which expression and physics describe centrifugal distortion of a rotating diatomic molecule?",
"choices": [
"$E_J=BJ(J+1)-DJ^2(J+1)^2$: bond stretches, $I$ grows, levels drop",
"$E_J=BJ(J+1)+DJ^2(J+1)^2$: bond stretches, levels rise",
"$E_J=BJ(J+1)-DJ^2(J+1)^2$: bond compresses, $I$ shrinks",
"$E_J=BJ(J+1)-D\\,J(J+1)$: a mere redefinition of $B$"
],
"answer": 0,
"why": "Rotation stretches the bond, which increases $I$ and lowers $B_{\\rm eff}$, so the true levels lie below the rigid-rotor ones by $DJ^2(J+1)^2$, with $D\\ll B$. C has the right form but the wrong physics.",
"zh": "离心畸变：键被拉长，$E_J=BJ(J+1)-DJ^2(J+1)^2$。"
},
{
"id": "L20-006",
"lec": "L20",
"type": "term",
"level": 2,
"q": "In the rovibrational band $v=0\\to1$ of a heteronuclear $^1\\Sigma$ molecule (infrared absorption), the R branch consists of lines with",
"choices": [
"$\\Delta J=-1$ at frequencies above the band origin",
"$\\Delta J=+1$ at frequencies below the band origin",
"$\\Delta J=0$ at the band origin",
"$\\Delta J=+1$ at frequencies above the band origin"
],
"answer": 3,
"why": "R: $J\\to J+1$, the rotational energy increases together with the vibrational quantum, so the lines lie above the origin. P is $\\Delta J=-1$ (below). The Q branch ($\\Delta J=0$) is the one in C.",
"zh": "R 支：$\\Delta J=+1$，高频侧；P 支：$\\Delta J=-1$，低频侧。"
},
{
"id": "L20-007",
"lec": "L20",
"type": "term",
"level": 3,
"q": "What does the Franck–Condon principle state?",
"choices": [
"The molecular wavefunction factorises into electronic and nuclear parts",
"Transitions occur at fixed nuclei; intensity $\\propto|\\langle v'|v''\\rangle|^2$",
"Only $\\Delta v=\\pm1$ transitions are allowed in an electronic transition",
"Rotational and vibrational energies simply add, $E=E_{\\rm rot}+E_{\\rm vib}$"
],
"answer": 1,
"why": "Electrons move much faster than nuclei, so the transition is \"vertical\" and its strength is given by the overlap (Franck–Condon factor) of the vibrational states. A is the Born–Oppenheimer approximation, a different statement.",
"zh": "弗兰克-康登原理：垂直跃迁，强度 $\\propto|\\langle v'|v''\\rangle|^2$；A 项是玻恩-奥本海默。"
},
{
"id": "L20-008",
"lec": "L20",
"type": "term",
"level": 1,
"q": "Which assignment of spectral region to molecular transitions is correct?",
"choices": [
"microwave: vibrational; infrared: rotational; optical: electronic",
"microwave: rotational; infrared: electronic; optical: vibrational",
"microwave: rotational; infrared: vibrational; optical: electronic",
"microwave: electronic; infrared: vibrational; optical: rotational"
],
"answer": 2,
"why": "The scales are $E_{\\rm rot}\\ll E_{\\rm vib}\\ll E_{\\rm el}$, i.e. $m/M:\\sqrt{m/M}:1$ with $m$ the electron and $M$ the nuclear mass.",
"zh": "转动（微波）$\\ll$ 振动（红外）$\\ll$ 电子（光学）。"
},
{
"id": "L20-009",
"lec": "L20",
"type": "lab",
"level": 2,
"q": "Microwave frequency is swept over a gas of CO and the absorption is recorded. Equidistant lines with spacing $2B/h$ are found. What is extracted from them?",
"choices": [
"the vibrational frequency $\\omega$",
"the rotational constant, hence the moment of inertia and bond length",
"the dissociation energy",
"the electronic term symbol"
],
"answer": 1,
"why": "$\\Delta J=+1$ lines lie at $\\nu=2B(J+1)/h$, with spacing $2B/h$; with $B=\\hbar^2/2\\mu r_e^2$ and the known masses one gets $r_e$.",
"zh": "微波吸收线间距 $2B/h$ 给出 $B$，进而得键长。"
},
{
"id": "L20-010",
"lec": "L20",
"type": "lab",
"level": 3,
"q": "An infrared laser is tuned across the $v=0\\to1$ band of HCl gas. The transmission shows P and R branches with a gap at the band origin. Why is there no line in the gap?",
"choices": [
"HCl cannot absorb at its vibrational frequency",
"the gap is a microwave line that hides the band origin",
"the Q branch ($\\Delta J=0$) is forbidden for a $^1\\Sigma\\to{}^1\\Sigma$ transition",
"the laser power is too low at the band origin"
],
"answer": 2,
"why": "The photon carries one unit of angular momentum and the molecule has $\\Lambda=0$ in both states, so $\\Delta J=\\pm1$ only. The gap is roughly $4B$ wide.",
"zh": "$^1\\Sigma\\to{}^1\\Sigma$ 红外带无 Q 支（$\\Delta J=0$ 禁戒），中间有空隙。"
},
{
"id": "L20-011",
"lec": "L20",
"type": "lab",
"level": 3,
"q": "A laser of fixed frequency $\\omega_L$ illuminates N$_2$ gas and the scattered light is analysed in frequency. Lines at $\\omega_L\\pm\\Delta\\omega$ appear although N$_2$ has no infrared spectrum. This is",
"choices": [
"Raman scattering; it needs a change of polarisability, not a permanent dipole",
"Raman scattering; it needs a permanent dipole, like IR absorption",
"resonance fluorescence; the laser is tuned onto an electronic transition",
"Rayleigh scattering; the shifts are electronic energies"
],
"answer": 0,
"why": "Raman shifts $\\Delta\\omega$ equal rotational or vibrational spacings (Stokes: $-\\Delta\\omega$, anti-Stokes: $+\\Delta\\omega$). Homonuclear molecules are Raman active (rotation: $\\Delta J=0,\\pm2$) though IR inactive.",
"zh": "拉曼散射需极化率变化，同核分子可拉曼活性；$\\Delta J=0,\\pm2$。"
},
{
"id": "L20-012",
"lec": "L20",
"type": "lab",
"level": 2,
"q": "A laser is scanned over an electronic band $X\\to A$ of a diatomic molecule and fluorescence is recorded versus laser frequency. A progression of vibrational peaks with differing heights appears. The pattern of heights is set by",
"choices": [
"the nuclear spin statistics of the molecule",
"the centrifugal distortion constant $D$",
"the permanent dipole moment of the ground state",
"the Franck–Condon factors"
],
"answer": 3,
"why": "Each peak is a $v''=0\\to v'$ transition whose strength $\\propto|\\langle v'|v''=0\\rangle|^2$, the overlap of the vibrational wavefunctions in the two electronic potentials.",
"zh": "振动峰高度由弗兰克-康登因子（振动波函数重叠）决定。"
},
{
"id": "L21-001",
"lec": "L21",
"type": "term",
"level": 1,
"q": "In scattering theory the wavefunction at large $r$ is $\\psi\\to e^{ikz}+f(\\theta)\\,e^{ikr}/r$. The function $f(\\theta)$ is called",
"choices": [
"the phase shift $\\delta_\\ell$",
"the scattering amplitude",
"the scattering length $a$",
"the differential cross section"
],
"answer": 1,
"why": "$f(\\theta)$ multiplies the outgoing spherical wave. The cross section is its modulus squared, and $\\delta_\\ell$ and $a$ are derived quantities.",
"zh": "$f(\\theta)$ 是散射振幅（出射球面波的系数）。"
},
{
"id": "L21-002",
"lec": "L21",
"type": "term",
"level": 1,
"q": "For distinguishable particles, the differential cross section $\\mathrm{d}\\sigma/\\mathrm{d}\\Omega$ and total cross section $\\sigma$ in terms of $f(\\theta)$ are",
"choices": [
"$f(\\theta)$ and $\\int f\\,\\mathrm{d}\\Omega$",
"$|f|^2$ and $\\left|\\int f\\,\\mathrm{d}\\Omega\\right|^2$",
"$|f|$ and $\\int|f|\\,\\mathrm{d}\\Omega$",
"$|f|^2$ and $\\int|f|^2\\,\\mathrm{d}\\Omega$"
],
"answer": 3,
"why": "The scattered flux per solid angle is $|f|^2$ times the incident flux; the total cross section sums the probabilities (not the amplitudes) over all directions.",
"zh": "$\\mathrm{d}\\sigma/\\mathrm{d}\\Omega=|f|^2$，$\\sigma=\\int|f|^2\\mathrm{d}\\Omega$。"
},
{
"id": "L21-003",
"lec": "L21",
"type": "term",
"level": 2,
"q": "The first Born approximation expresses the scattering amplitude as proportional to",
"choices": [
"the Fourier transform of the potential at momentum transfer $\\mathbf q$",
"the integral of $V(\\mathbf r)^2$ over all space",
"the derivative of the potential at the origin",
"a sum over all bound states of the potential"
],
"answer": 0,
"why": "$f\\propto-\\int e^{-i\\mathbf q\\cdot\\mathbf r}V(\\mathbf r)\\,\\mathrm{d}^3r$ with $\\mathbf q=\\mathbf k'-\\mathbf k$. It is valid for weak potentials or high energies.",
"zh": "玻恩近似：$f$ 正比于势能的傅里叶变换（动量转移 $\\mathbf q$）。"
},
{
"id": "L21-004",
"lec": "L21",
"type": "term",
"level": 2,
"q": "In the partial-wave expansion, the phase shift $\\delta_\\ell$ is",
"choices": [
"the angle $\\theta$ at which scattering peaks",
"the phase of the incident plane wave",
"the phase shift of the asymptotic radial wave $\\sin(kr-\\ell\\pi/2+\\delta_\\ell)$",
"the energy shift of the $\\ell$-th bound state"
],
"answer": 2,
"why": "Without a potential $\\delta_\\ell=0$. An attractive potential pulls the wave in ($\\delta_\\ell>0$), a repulsive one pushes it out ($\\delta_\\ell<0$).",
"zh": "相移 $\\delta_\\ell$：径向波相对自由波的相位移动。"
},
{
"id": "L21-005",
"lec": "L21",
"type": "term",
"level": 2,
"q": "The centrifugal barrier $\\hbar^2\\ell(\\ell+1)/2\\mu r^2$ implies that at low collision energy",
"choices": [
"high-$\\ell$ partial waves dominate",
"only the s-wave ($\\ell=0$) contributes appreciably",
"only the p-wave ($\\ell=1$) contributes",
"all partial waves contribute equally"
],
"answer": 1,
"why": "For $\\ell>0$ the particle must tunnel through the barrier, so the $\\ell>0$ waves are suppressed. The labels s, p, d denote $\\ell=0,1,2$.",
"zh": "离心势垒压低 $\\ell>0$；低能只剩 s 波（$\\ell=0$）。"
},
{
"id": "L21-006",
"lec": "L21",
"type": "term",
"level": 2,
"q": "The optical theorem, valid for any potential, relates the total cross section to the forward scattering amplitude as",
"choices": [
"$\\sigma=\\frac{4\\pi}{k}\\,\\mathrm{Re}\\,f(0)$",
"$\\sigma=4\\pi|f(0)|^2$",
"$\\sigma=\\frac{4\\pi}{k}\\,\\mathrm{Im}\\,f(\\pi)$",
"$\\sigma=\\frac{4\\pi}{k}\\,\\mathrm{Im}\\,f(0)$"
],
"answer": 3,
"why": "Flux removed from the incident beam is due to interference between incident and forward-scattered waves, hence $\\mathrm{Im}\\,f(0)$. B holds only for isotropic scattering.",
"zh": "光学定理：$\\sigma=\\frac{4\\pi}{k}\\mathrm{Im}\\,f(0)$（前向振幅虚部）。"
},
{
"id": "L21-007",
"lec": "L21",
"type": "term",
"level": 2,
"q": "The unitarity limit of the cross section in partial wave $\\ell$ is",
"choices": [
"$\\sigma_\\ell^{\\max}=\\frac{4\\pi}{k^2}(2\\ell+1)$, reached at $\\delta_\\ell=\\pi/2$",
"$\\sigma_\\ell^{\\max}=\\frac{4\\pi}{k^2}(2\\ell+1)$, reached at $\\delta_\\ell=\\pi$",
"$\\sigma_\\ell^{\\max}=\\frac{4\\pi}{k}(2\\ell+1)$, reached at $\\delta_\\ell=\\pi/2$",
"$\\sigma_\\ell^{\\max}=\\frac{\\pi}{k^2}(2\\ell+1)$, reached at $\\delta_\\ell=\\pi/2$"
],
"answer": 0,
"why": "$\\sigma_\\ell=\\frac{4\\pi}{k^2}(2\\ell+1)\\sin^2\\delta_\\ell$, which is largest for $\\sin^2\\delta_\\ell=1$. At $\\delta_\\ell=\\pi$ the contribution vanishes.",
"zh": "幺正极限：$\\sigma_\\ell\\le\\frac{4\\pi}{k^2}(2\\ell+1)$，当 $\\delta_\\ell=\\pi/2$ 时取到。"
},
{
"id": "L21-008",
"lec": "L21",
"type": "term",
"level": 2,
"q": "Two identical, spin-polarised particles scatter. The exchange symmetry restricts the partial waves to",
"choices": [
"bosons: odd $\\ell$; fermions: even $\\ell$",
"both: all $\\ell$",
"bosons: even $\\ell$ only; fermions: odd $\\ell$ only",
"bosons: $\\ell=0$ only; fermions: $\\ell=1$ only"
],
"answer": 2,
"why": "The spatial wavefunction must be symmetric for bosons and antisymmetric for fermions; $P_\\ell(\\cos\\theta)$ has parity $(-1)^\\ell$ under exchange $\\mathbf r\\to-\\mathbf r$. Hence spin-polarised fermions have no s-wave.",
"zh": "全同玻色子只有偶 $\\ell$，费米子只有奇 $\\ell$。"
},
{
"id": "L21-009",
"lec": "L21",
"type": "term",
"level": 3,
"q": "A shape resonance in scattering occurs when",
"choices": [
"a closed-channel bound state is tuned through the threshold by a magnetic field",
"the particle is temporarily trapped behind the centrifugal barrier in a quasi-bound level",
"the potential has no bound state and the low-energy cross section vanishes",
"the Born approximation breaks down at high energy"
],
"answer": 1,
"why": "For $\\ell>0$ the barrier can hold a quasi-bound level at positive energy; the phase shift rises through $\\pi/2$ and $\\sigma_\\ell$ peaks. A is a Feshbach resonance, C the Ramsauer–Townsend effect.",
"zh": "形状共振：粒子被离心势垒暂时束缚（准束缚态）；A 为费什巴赫共振。"
},
{
"id": "L21-010",
"lec": "L21",
"type": "lab",
"level": 2,
"q": "In a crossed-beam experiment the collision energy is fixed by the beam velocities, and a detector is rotated around the collision zone. Particle counts versus detection angle $\\theta$ yield",
"choices": [
"the differential cross section $\\mathrm{d}\\sigma/\\mathrm{d}\\Omega$",
"the scattering length directly",
"the binding energy of the molecule formed",
"only the sign of the phase shift"
],
"answer": 0,
"why": "Counts per solid angle at angle $\\theta$, normalised to flux and target density, are $\\mathrm{d}\\sigma/\\mathrm{d}\\Omega=|f(\\theta)|^2$. Integrating over angles then gives $\\sigma$.",
"zh": "转动探测器测角分布，得微分截面 $\\mathrm{d}\\sigma/\\mathrm{d}\\Omega$。"
},
{
"id": "L21-011",
"lec": "L21",
"type": "lab",
"level": 2,
"q": "A mono-energetic beam of flux $N_0$ traverses a gas cell of density $n$ and length $L$. The experimenter varies $n$ and records the transmitted flux $N=N_0e^{-n\\sigma L}$. This measures",
"choices": [
"the differential cross section at $90^\\circ$",
"only the sign of the scattering length",
"the total cross section $\\sigma$, from the slope of $\\ln(N/N_0)$ versus $nL$",
"the phase of the scattering amplitude"
],
"answer": 2,
"why": "Any scattering out of the forward direction removes particles from the beam, so attenuation measures the total cross section, in line with the optical theorem.",
"zh": "气体池衰减 $N=N_0e^{-n\\sigma L}$ 测总截面 $\\sigma$。"
},
{
"id": "L21-012",
"lec": "L21",
"type": "lab",
"level": 3,
"q": "A cold cloud of spin-polarised fermionic atoms is heated along one axis and its relaxation to equilibrium is monitored via cloud shapes. At the lowest temperatures it does not rethermalise. The reason is",
"choices": [
"the Born approximation fails",
"the s-wave unitarity limit is reached",
"a shape resonance destroys the collisions",
"identical fermions cannot scatter in the s-wave, and p-wave is suppressed"
],
"answer": 3,
"why": "Spin-polarised identical fermions need odd $\\ell$; at low $k$ the p-wave is blocked by the centrifugal barrier (rate falls as a power of $T$). This is why evaporative cooling needs a second spin state.",
"zh": "自旋极化全同费米子无 s 波，p 波被势垒压低，无法热化。"
},
{
"id": "L22-001",
"lec": "L22",
"type": "term",
"level": 1,
"q": "Low-energy s-wave scattering is characterised by the scattering length $a$, defined (convention with $\\sigma=4\\pi a^2$) through the phase shift as",
"choices": [
"$\\delta_0\\approx ka$ for $k\\to0$",
"$\\delta_0\\approx-ka$ for $k\\to0$",
"$\\delta_0\\approx-k^2a$ for $k\\to0$",
"$\\delta_0\\approx\\pi/2-ka$ for $k\\to0$"
],
"answer": 1,
"why": "Equivalently $k\\cot\\delta_0\\to-1/a$, so the wavefunction outside the potential is $\\propto(1-a/r)$. A has the sign convention reversed, and C has the wrong power of $k$.",
"zh": "散射长度 $a$：$\\delta_0\\approx-ka$，$\\sigma=4\\pi a^2$。"
},
{
"id": "L22-002",
"lec": "L22",
"type": "term",
"level": 2,
"q": "The expansion $k\\cot\\delta_0=-\\frac1a+\\frac12r_ek^2+\\dots$ is the effective-range expansion. The parameter $r_e$",
"choices": [
"is the scattering length at finite $k$",
"is the size of the molecular bound state",
"is the width of a Feshbach resonance",
"corrects for the finite range of the potential at non-zero $k$"
],
"answer": 3,
"why": "At $k\\to0$ only $a$ matters; $r_e\\sim$ range of the potential gives the first correction, and the s-wave regime ($ka\\ll1$, $kr_e\\ll1$) is where the expansion may be truncated.",
"zh": "有效力程 $r_e$：给出有限 $k$ 下势场有限范围的修正。"
},
{
"id": "L22-003",
"lec": "L22",
"type": "term",
"level": 2,
"q": "For two identical atoms of mass $m$, the pseudo-potential (contact interaction) with scattering length $a$ is",
"choices": [
"$\\frac{4\\pi\\hbar^2a}{m}\\,\\delta^{(3)}(\\mathbf r)$",
"$\\frac{2\\pi\\hbar^2a}{m}\\,\\delta^{(3)}(\\mathbf r)$",
"$\\frac{4\\pi\\hbar^2a^2}{m}\\,\\delta^{(3)}(\\mathbf r)$",
"$\\frac{4\\pi\\hbar^2}{ma}\\,\\delta^{(3)}(\\mathbf r)$"
],
"answer": 0,
"why": "$g=2\\pi\\hbar^2a/\\mu$ with reduced mass $\\mu=m/2$ gives $4\\pi\\hbar^2a/m$. It reproduces the s-wave scattering and is linear in $a$ (C has $a^2$, which belongs to the cross section).",
"zh": "赝势（接触相互作用）：$g=\\frac{4\\pi\\hbar^2a}{m}$，对 $a$ 线性。"
},
{
"id": "L22-004",
"lec": "L22",
"type": "term",
"level": 2,
"q": "For $a>0$ much larger than the potential range there is a shallow bound state (universal dimer) of two identical atoms of mass $m$. Its binding energy is",
"choices": [
"$\\hbar^2/(2ma^2)$",
"$\\hbar^2/(ma)$",
"$\\hbar^2/(ma^2)$",
"$\\hbar^2a^2/m$"
],
"answer": 2,
"why": "$E_b=\\hbar^2/(2\\mu a^2)$ with $\\mu=m/2$. It grows when $a$ shrinks and vanishes as $a\\to\\infty$. A forgets that the reduced mass is $m/2$.",
"zh": "$a>0$ 的浅束缚态（普适二聚体）：$E_b=\\hbar^2/(ma^2)$。"
},
{
"id": "L22-005",
"lec": "L22",
"type": "term",
"level": 2,
"q": "At a zero-energy resonance a (virtual or real) bound state sits at threshold, so $|a|\\to\\infty$. The low-energy cross section $\\sigma=4\\pi/(k^2+1/a^2)$ is then",
"choices": [
"limited by unitarity, $\\sigma\\to4\\pi/k^2$",
"zero",
"divergent at all $k$, since $\\sigma=4\\pi a^2$",
"limited to $4\\pi/k$"
],
"answer": 0,
"why": "For $1/a\\to0$ the cross section is cut off by $k$ itself, so the unitarity limit $4\\pi/k^2$ for the s-wave is reached. C ignores the $k^2$ term.",
"zh": "零能共振：$|a|\\to\\infty$，$\\sigma$ 受幺正极限 $4\\pi/k^2$ 限制。"
},
{
"id": "L22-006",
"lec": "L22",
"type": "term",
"level": 2,
"q": "Near a magnetic Feshbach resonance $a(B)=a_{\\rm bg}\\left(1-\\frac{\\Delta}{B-B_0}\\right)$. What is $\\Delta$?",
"choices": [
"the position of the pole of $a(B)$",
"the resonance width: the distance between the pole and the zero crossing of $a$",
"the background scattering length",
"the difference of the magnetic moments of the two channels"
],
"answer": 1,
"why": "$a$ diverges at $B_0$ and vanishes at $B_0+\\Delta$. $\\Delta$ is a width in field units; the magnetic-moment difference only sets how fast the closed channel moves with $B$.",
"zh": "费什巴赫共振：$B_0$ 为极点，$\\Delta$ 为宽度（极点到零点的距离）。"
},
{
"id": "L22-007",
"lec": "L22",
"type": "term",
"level": 3,
"q": "Which picture describes a magnetic Feshbach resonance (as opposed to a shape resonance)?",
"choices": [
"a quasi-bound level held behind the centrifugal barrier of the same channel",
"a zero of the cross section at a particular collision energy",
"a closed-channel bound state tuned through the open-channel threshold by $B$",
"a three-body bound state at $|a|\\to\\infty$"
],
"answer": 2,
"why": "Two channels (different spin configurations) have different magnetic moments, so $B$ shifts the closed-channel level relative to the open-channel threshold; coupling between them gives $a(B)$. A is the shape resonance, B Ramsauer–Townsend, D Efimov.",
"zh": "费什巴赫共振：闭通道束缚态被磁场调到开通道阈值；A 为形状共振。"
},
{
"id": "L22-008",
"lec": "L22",
"type": "term",
"level": 2,
"q": "Efimov states are",
"choices": [
"a ladder of two-body bound states with equally spaced energies",
"pairs of atoms bound by the $-C_6/r^6$ tail only for $a<0$",
"shallow dimers appearing for $a>0$ with $E_b=\\hbar^2/ma^2$",
"a geometric series of three-body bound states for resonant interactions, $|a|\\to\\infty$"
],
"answer": 3,
"why": "Three resonantly interacting atoms have an infinite series of bound states whose sizes and energies scale by a constant factor (discrete scale invariance). A is not a feature of resonant scattering, and C is the universal dimer, which needs only two atoms.",
"zh": "埃菲莫夫态：$|a|\\to\\infty$ 时三体束缚态的几何级数。"
},
{
"id": "L22-009",
"lec": "L22",
"type": "term",
"level": 2,
"q": "The Ramsauer–Townsend effect is",
"choices": [
"the divergence of $\\sigma$ when a bound state sits at threshold",
"near-vanishing s-wave cross section at one low energy, where $\\delta_0\\to0$ (mod $\\pi$)",
"a peak of $\\sigma$ from a quasi-bound state behind a centrifugal barrier",
"atom loss by three-body recombination"
],
"answer": 1,
"why": "For an attractive well of suitable depth the s-wave phase shift passes through zero at some $k$, so electrons on noble gases barely scatter. A is a zero-energy resonance and C a shape resonance.",
"zh": "拉姆绍尔-汤森效应：某低能处 $\\delta_0\\to0$，s 波散射几乎消失。"
},
{
"id": "L22-010",
"lec": "L22",
"type": "lab",
"level": 2,
"q": "Near a Feshbach resonance of ultracold atoms, what does the experimenter change, and how does that alter $a$?",
"choices": [
"laser intensity, which changes the van der Waals coefficient $C_6$",
"trap frequency, which changes the range of the interatomic potential",
"magnetic field, which Zeeman-shifts the closed-channel level vs the open threshold",
"temperature, which shifts the closed-channel level"
],
"answer": 2,
"why": "The coil current sets $B$ directly; $a(B)$ then follows as a consequence of the shifted closed-channel energy. Typical signals are enhanced atom loss near $B_0$ and changes of the cloud size or rethermalisation rate.",
"zh": "直接调磁场 $B$，通过塞曼位移间接改变 $a(B)$；读出原子损失/云尺寸。"
},
{
"id": "L22-011",
"lec": "L22",
"type": "lab",
"level": 2,
"q": "Feshbach molecules are made by ramping the field $B$ across the resonance. Which ramp is used and what is recorded?",
"choices": [
"slow ramp toward $a>0$; atom number drops and reappears after the reverse ramp",
"sudden jump to the $a>0$ side; the atom number rises",
"slow ramp toward the $a<0$ side; the atom number drops",
"rapid (diabatic) ramp through $B_0$; all pairs converted, atom number unchanged"
],
"answer": 0,
"why": "An adiabatic ramp converts atom pairs into the shallow bound state that exists for $a>0$; the molecules are not imaged at the atomic transition, so the atomic signal drops, and a reverse ramp dissociates them again.",
"zh": "缓慢（绝热）扫场到 $a>0$ 侧生成费什巴赫分子，反扫可恢复原子。"
},
{
"id": "L22-012",
"lec": "L22",
"type": "lab",
"level": 3,
"q": "At fixed $B$ near a Feshbach resonance the atom number is recorded versus hold time. The loss rate rises strongly where $|a|$ is large. The responsible process is",
"choices": [
"elastic two-body collisions",
"spontaneous emission from the trap laser",
"collisions with the residual background gas",
"three-body recombination into a dimer plus a fast atom"
],
"answer": 3,
"why": "The three-body loss rate grows steeply with $a$ (and $\\propto n^3$ in density), so it dominates near resonance. Elastic collisions do not remove atoms, and background-gas loss does not depend on $B$.",
"zh": "共振附近 $|a|$ 大，三体复合损失增强，$\\propto n^3$。"
},
{
"id": "L23-001",
"lec": "L23",
"type": "term",
"level": 1,
"q": "A pure qubit state is $|\\psi\\rangle=\\cos\\frac\\theta2|0\\rangle+e^{i\\phi}\\sin\\frac\\theta2|1\\rangle$. On the Bloch sphere $\\theta$ and $\\phi$ are",
"choices": [
"the polar angle from the $|0\\rangle$ pole and the azimuth (relative phase)",
"the azimuth and the polar angle, respectively",
"the two populations $|c_0|^2$ and $|c_1|^2$",
"the polar angle, with $\\phi$ an irrelevant global phase"
],
"answer": 0,
"why": "$\\theta$ fixes the populations $\\cos^2\\frac\\theta2$, $\\sin^2\\frac\\theta2$, and $\\phi$ is the relative phase of the superposition, which is physical (D is wrong).",
"zh": "布洛赫球：$\\theta$ 为极角（布居），$\\phi$ 为方位角（相对相位）。"
},
{
"id": "L23-002",
"lec": "L23",
"type": "term",
"level": 2,
"q": "Which of the following is a maximally entangled Bell state?",
"choices": [
"$(|00\\rangle+|01\\rangle)/\\sqrt2$",
"$(|01\\rangle+|10\\rangle)/\\sqrt2$",
"$(|00\\rangle+|01\\rangle+|10\\rangle+|11\\rangle)/2$",
"$|01\\rangle$"
],
"answer": 1,
"why": "B ($|\\Psi^+\\rangle$) cannot be factorised into single-qubit states. A is $|0\\rangle|+\\rangle$ and C is $|+\\rangle|+\\rangle$, product states despite being superpositions; D is a basis state.",
"zh": "贝尔态不可分解为单比特态乘积；A、C 只是叠加的积态。"
},
{
"id": "L23-003",
"lec": "L23",
"type": "term",
"level": 1,
"q": "Which single-qubit gate maps $|0\\rangle\\to(|0\\rangle+|1\\rangle)/\\sqrt2$ and $|1\\rangle\\to(|0\\rangle-|1\\rangle)/\\sqrt2$?",
"choices": [
"Pauli $X$",
"Pauli $Z$",
"Hadamard",
"phase gate $S$"
],
"answer": 2,
"why": "The Hadamard gate converts the $Z$ basis into the $X$ basis. $X$ swaps $|0\\rangle\\leftrightarrow|1\\rangle$, $Z$ and $S$ only add phases to $|1\\rangle$.",
"zh": "哈达玛门把 $Z$ 基变到 $X$ 基。"
},
{
"id": "L23-004",
"lec": "L23",
"type": "term",
"level": 2,
"q": "Which statement correctly contrasts the two-qubit gates CNOT and CZ?",
"choices": [
"CNOT multiplies $|11\\rangle$ by $-1$; CZ flips the target if the control is $|1\\rangle$",
"CNOT is entangling, CZ is a product of single-qubit gates",
"CNOT and CZ are the identical gate",
"CZ multiplies $|11\\rangle$ by $-1$; CNOT flips the target if the control is $|1\\rangle$"
],
"answer": 3,
"why": "CZ is diagonal, $\\mathrm{diag}(1,1,1,-1)$. CNOT is CZ conjugated by Hadamards on the target, so they are equivalent up to single-qubit gates, but not identical. A swaps them.",
"zh": "CZ 对 $|11\\rangle$ 加 $-1$ 相位；CNOT 条件翻转；二者差目标比特的哈达玛。"
},
{
"id": "L23-005",
"lec": "L23",
"type": "term",
"level": 2,
"q": "What is a universal gate set for quantum computing?",
"choices": [
"the CNOT gate alone",
"arbitrary single-qubit rotations plus one entangling two-qubit gate (e.g. CNOT)",
"all single-qubit gates",
"the gates $H$, $X$ and $Z$ only"
],
"answer": 1,
"why": "Single-qubit rotations plus one entangler can approximate any unitary. CNOT alone only permutes basis states; single-qubit gates alone never create entanglement.",
"zh": "通用门集 = 任意单比特旋转 $+$ 一个纠缠两比特门（如 CNOT）。"
},
{
"id": "L23-006",
"lec": "L23",
"type": "term",
"level": 2,
"q": "The no-cloning theorem states that",
"choices": [
"quantum states cannot be measured at all",
"copies of two orthogonal known states cannot be made",
"no unitary copies an arbitrary state, $|\\psi\\rangle|0\\rangle\\to|\\psi\\rangle|\\psi\\rangle$",
"entangled states cannot be produced by unitary operations"
],
"answer": 2,
"why": "Linearity of quantum mechanics forbids a universal copier. Known orthogonal states can be copied (CNOT onto $|0\\rangle$ does so in the $Z$ basis), so B is false.",
"zh": "不可克隆定理：不存在复制任意未知态的幺正操作。"
},
{
"id": "L23-007",
"lec": "L23",
"type": "term",
"level": 3,
"q": "Which statement about the coherence times $T_1$ and $T_2$ of a qubit is correct?",
"choices": [
"$T_1$: loss of phase coherence; $T_2$: population relaxation",
"$T_1$ and $T_2$ both only measure population decay, with $T_2=T_1$",
"$T_1$: population relaxation; $T_2$: phase coherence, with $T_2\\ge2T_1$",
"$T_1$: population relaxation; $T_2$: phase coherence, with $T_2\\le2T_1$"
],
"answer": 3,
"why": "Energy relaxation (time $T_1$) also destroys coherence, so dephasing can only add to it; hence $T_2\\le2T_1$. A swaps the definitions.",
"zh": "$T_1$ 为纵向（布居）弛豫，$T_2$ 为退相位，$T_2\\le2T_1$。"
},
{
"id": "L23-008",
"lec": "L23",
"type": "term",
"level": 2,
"q": "Which of these is one of the DiVincenzo criteria for a quantum computer?",
"choices": [
"decoherence times much longer than the gate times",
"qubits in thermal equilibrium with a strongly coupled bath",
"the ability to copy an unknown qubit state",
"a universal gate set made only of single-qubit gates"
],
"answer": 0,
"why": "DiVincenzo's list includes scalable well-defined qubits, initialisation, long coherence, a universal gate set (needs an entangling gate, so D is wrong) and qubit-specific readout.",
"zh": "迪文森佐判据之一：退相干时间远长于门操作时间。"
},
{
"id": "L23-009",
"lec": "L23",
"type": "lab",
"level": 2,
"q": "In a Rabi experiment the resonant drive duration is scanned and the population in $|1\\rangle$ is read out, with $P_1=\\sin^2(\\Omega t/2)$. The bit flip $X$ (up to a phase) corresponds to",
"choices": [
"a pulse with $\\Omega t=\\pi$ (the first maximum of $P_1$)",
"a pulse with $\\Omega t=\\pi/2$ ($P_1=\\frac12$)",
"a pulse with $\\Omega t=2\\pi$ ($P_1=0$ again)",
"a pulse with $\\Omega t=\\pi/4$"
],
"answer": 0,
"why": "Pulse duration (set directly) turns the Bloch vector by angle $\\Omega t$ about the drive axis; $\\pi$ takes $|0\\rangle\\to|1\\rangle$. $\\pi/2$ makes an equal superposition and $2\\pi$ returns to the start.",
"zh": "拉比实验：$\\pi$ 脉冲（$\\Omega t=\\pi$）实现比特翻转 $X$。"
},
{
"id": "L23-010",
"lec": "L23",
"type": "lab",
"level": 2,
"q": "Two $\\pi/2$ pulses are separated by a free-evolution time $T$; the drive detuning $\\delta$ or $T$ is scanned and the population is read out. What is seen, and what does it measure?",
"choices": [
"Rabi flopping in $T$; its decay gives $T_1$",
"fringes in $\\delta T$; the decay of fringe contrast gives $T_2$ (or $T_2^*$)",
"fringes in $\\delta T$; the decay of fringe contrast gives $T_1$",
"a Lorentzian whose width gives the Rabi frequency"
],
"answer": 1,
"why": "This is the Ramsey sequence. The free evolution accumulates a phase $\\delta T$ between the superposition components, giving fringes whose contrast is lost by dephasing, i.e. $T_2^*$.",
"zh": "拉姆齐序列：干涉条纹，条纹对比度衰减给出 $T_2$。"
},
{
"id": "L23-011",
"lec": "L23",
"type": "lab",
"level": 2,
"q": "A $\\pi$ pulse prepares $|1\\rangle$; after a variable wait $t$ with no drive, the population of $|1\\rangle$ is measured. The signal is",
"choices": [
"cosine fringes at the detuning frequency",
"an exponential decay with time constant $T_2$",
"an exponential decay with time constant $T_1$",
"Rabi oscillations at frequency $\\Omega$"
],
"answer": 2,
"why": "With no drive the excited population relaxes by spontaneous emission or energy relaxation, $P_1\\propto e^{-t/T_1}$. $T_2$ needs a superposition and a Ramsey-type sequence.",
"zh": "$\\pi$ 脉冲后等待并测布居：指数衰减，时间常数 $T_1$。"
},
{
"id": "L23-012",
"lec": "L23",
"type": "lab",
"level": 2,
"q": "In randomised benchmarking, random sequences of $m$ Clifford gates followed by their inverse are applied and the survival probability of the initial state is recorded versus $m$. What is extracted?",
"choices": [
"the energy relaxation time $T_1$",
"the entanglement entropy of the register",
"the Rabi frequency of each gate",
"the average error per gate (gate fidelity) from the exponential decay"
],
"answer": 3,
"why": "Gate errors accumulate, so the survival probability decays as $A p^m+B$, with $p$ giving the average error per Clifford. It is insensitive to state-preparation and readout errors.",
"zh": "随机基准测试：由衰减 $Ap^m+B$ 得平均门保真度。"
},
{
"id": "L24-001",
"lec": "L24",
"type": "term",
"level": 2,
"q": "Ions for quantum computing are usually held in a linear Paul trap. Which description of its confinement is right?",
"choices": [
"static electric fields alone, confining in all three directions",
"an oscillating radio-frequency quadrupole field giving a time-averaged pseudo-potential",
"a static magnetic field combined with a static electric potential",
"the dipole force of a focused red-detuned laser beam"
],
"answer": 1,
"why": "Earnshaw's theorem forbids static electrostatic trapping; the RF field makes a time-averaged (ponderomotive) well. C describes a Penning trap and D an optical dipole trap, both different devices.",
"zh": "保罗阱：射频四极场的时间平均赝势；C 为彭宁阱。"
},
{
"id": "L24-002",
"lec": "L24",
"type": "term",
"level": 2,
"q": "Several ions in one trap repel each other, which couples their motion into collective modes (e.g. centre-of-mass mode). For quantum gates these modes serve as",
"choices": [
"the permanent storage of the qubit",
"the photons used for readout",
"a quantum bus mediating entanglement between ions",
"a source of the trapping potential"
],
"answer": 2,
"why": "A laser pulse changes the motion depending on the internal state of one ion, and the shared motion transmits this to the others. The qubit itself is stored in internal (hyperfine or optical) states.",
"zh": "离子集体运动模式（如质心模）充当量子总线，介导纠缠。"
},
{
"id": "L24-003",
"lec": "L24",
"type": "term",
"level": 3,
"q": "The Cirac–Zoller gate between two trapped ions",
"choices": [
"uses the Rydberg blockade between two ions",
"uses a bichromatic field and virtual phonons, without needing a ground-state ion string",
"uses a cavity photon exchanged between the ions",
"maps the control qubit onto the shared motion, acts on the target, maps back"
],
"answer": 3,
"why": "The original scheme needs the string cooled to the motional ground state and individual addressing. B is the Mølmer–Sørensen scheme, which is less sensitive to the motional state.",
"zh": "西拉克-佐勒门：经共同运动模式映射并条件操作；需基态冷却、单离子寻址。"
},
{
"id": "L24-004",
"lec": "L24",
"type": "term",
"level": 3,
"q": "The Mølmer–Sørensen gate is characterised by",
"choices": [
"a bichromatic drive near both sidebands, entangling via virtual phonons",
"a single resonant $\\pi$ pulse on the carrier of both ions",
"a mapping of the qubit onto motion, followed by a controlled phase shift",
"a strong dipole interaction of Rydberg states"
],
"answer": 0,
"why": "The two tones are detuned from the sidebands, so the motion is only virtually excited and returns to its start; to first order the gate does not depend on the phonon number. C is the Cirac–Zoller idea.",
"zh": "莫尔默-索伦森门：双色光驱动，虚声子介导，对运动态不敏感。"
},
{
"id": "L24-005",
"lec": "L24",
"type": "term",
"level": 3,
"q": "What does Rydberg blockade mean for atoms in neighbouring tweezers?",
"choices": [
"atoms cannot move because the tweezer blocks them",
"the pair state $|rr\\rangle$ is shifted off resonance: one excitation per blockade volume",
"the laser is blocked by the cavity mirrors",
"atoms are held by the dipole force of a far-detuned laser"
],
"answer": 1,
"why": "Strong interactions between Rydberg atoms shift the pair state $|rr\\rangle$ so the second atom cannot be excited. D describes an optical dipole trap, which holds atoms but does not by itself cause blockade.",
"zh": "里德伯阻塞：相互作用移开 $|rr\\rangle$，阻塞半径内只能激发一个。"
},
{
"id": "L24-006",
"lec": "L24",
"type": "term",
"level": 2,
"q": "How does a hyperfine (clock-state) qubit differ from an optical qubit?",
"choices": [
"hyperfine: ground + metastable state, optical drive; optical: two hyperfine states",
"both kinds have lifetimes of nanoseconds",
"hyperfine: two ground hyperfine states, microwave/Raman; optical: ground + metastable",
"optical qubits need no laser and use microwaves only"
],
"answer": 2,
"why": "The hyperfine states have essentially infinite lifetime and long coherence; the optical qubit's excited state decays (lifetimes up to seconds). A swaps the definitions.",
"zh": "超精细（钟态）比特：基态两超精细能级；光学比特：基态+亚稳态。"
},
{
"id": "L24-007",
"lec": "L24",
"type": "term",
"level": 1,
"q": "An optical lattice is",
"choices": [
"an array of individually focused beams, each holding one atom",
"a magnetic quadrupole field with a gradient",
"a radio-frequency quadrupole trap for ions",
"a standing-wave interference pattern of laser beams forming a periodic potential for atoms"
],
"answer": 3,
"why": "Counter-propagating beams create a periodic AC-Stark potential, a crystal of light for atoms; atoms in it simulate Hubbard-type models. A describes optical tweezers.",
"zh": "光晶格：激光驻波形成的周期势，用于量子模拟；A 为光镊阵列。"
},
{
"id": "L24-008",
"lec": "L24",
"type": "term",
"level": 2,
"q": "In cavity QED with strong coupling between an atom and a cavity mode",
"choices": [
"coupling $g$ exceeds the loss rates $\\kappa,\\gamma$: coherent atom–photon exchange",
"the cavity loss $\\kappa$ far exceeds $g$, so the atom only decays faster (Purcell effect)",
"many atoms are needed, because a single atom cannot couple to light",
"the cavity has no influence on the atom"
],
"answer": 0,
"why": "Strong coupling $g>\\kappa,\\gamma$ gives vacuum Rabi oscillations (Jaynes–Cummings physics) and an atom–photon quantum interface. B describes the weak-coupling (Purcell) regime.",
"zh": "强耦合腔 QED：$g>\\kappa,\\gamma$，原子与光子相干交换激发。"
},
{
"id": "L24-009",
"lec": "L24",
"type": "lab",
"level": 2,
"q": "A laser on a closed (cycling) transition illuminates a trapped-ion qubit, and the photons are collected on a camera or photomultiplier. What reveals the qubit state?",
"choices": [
"the frequency shift of the scattered photons, state by state",
"the number of photons: $|1\\rangle$ scatters many (bright), $|0\\rangle$ almost none (dark)",
"both states scatter equally and the polarisation tells them apart",
"the trap frequency, which depends on the state"
],
"answer": 1,
"why": "Only one state couples to the cycling laser, so counts above or below a threshold give a projective measurement. Repeating the experiment gives the populations. Off-resonant scattering from the other state gives only a low background.",
"zh": "态依赖荧光读出：亮态/暗态，光子数阈值判断比特态。"
},
{
"id": "L24-010",
"lec": "L24",
"type": "lab",
"level": 2,
"q": "To cool a trapped ion to the motional ground state, a laser (frequency $\\omega_0$ for the internal transition, trap frequency $\\omega_t$) is applied together with repumping. Which tuning is used?",
"choices": [
"at $\\omega_0$ (carrier), which leaves the motion unchanged",
"at $\\omega_0-\\omega_t$ (red sideband): each excitation removes one phonon",
"at $\\omega_0+\\omega_t$ (blue sideband), which removes a phonon",
"at $\\omega_0$, with high power so that the ion heats the bath"
],
"answer": 1,
"why": "A red-sideband photon supplies less energy than the internal gap, so one phonon is taken from the motion; spontaneous decay (or repumping) returns the ion to the ground state on average. The blue sideband would add a phonon.",
"zh": "边带冷却：红边带 $\\omega_0-\\omega_t$，每次激发抽走一个声子。"
},
{
"id": "L24-011",
"lec": "L24",
"type": "lab",
"level": 2,
"q": "A tweezer array is loaded stochastically (about half the sites filled). The array is imaged, and a movable tweezer is used. How is a defect-free array prepared?",
"choices": [
"by heating until all sites are filled by chance",
"by switching off the traps and imaging again",
"a movable tweezer (set by deflector RF frequencies) moves atoms into empty sites",
"by increasing the trap depth of all tweezers equally"
],
"answer": 2,
"why": "Imaging fixes which sites are occupied; an atom is then moved by a tweezer whose position is set by the RF frequencies of the acousto-optic deflector. This atom-by-atom rearrangement results in a defect-free array.",
"zh": "原子逐个重排：成像后用可移动光镊把原子搬到空位。"
},
{
"id": "L24-012",
"lec": "L24",
"type": "lab",
"level": 3,
"q": "Two atoms lie inside one blockade radius. A resonant laser (Rabi frequency $\\Omega$ per atom) is pulsed for a variable time and the ground-state population is read out. What is observed?",
"choices": [
"oscillations of $|gg\\rangle\\leftrightarrow|rr\\rangle$ at $\\Omega$",
"no oscillations at all, since the pair cannot be excited",
"oscillations at $\\Omega/\\sqrt2$ between $|gg\\rangle$ and $(|gr\\rangle+|rg\\rangle)/\\sqrt2$",
"oscillations at $\\sqrt2\\,\\Omega$ between $|gg\\rangle$ and $(|gr\\rangle+|rg\\rangle)/\\sqrt2$"
],
"answer": 3,
"why": "Blockade removes $|rr\\rangle$; the pair behaves as a two-level system with enhanced coupling $\\sqrt2\\,\\Omega$ (collective enhancement), the basis of the Rydberg CZ gate. A is the unblocked case (two independent atoms).",
"zh": "阻塞半径内两原子以 $\\sqrt2\\,\\Omega$ 集体振荡（$|gg\\rangle$ 与单激发对称态）。"
},
{
"id": "A1-001",
"lec": "A1",
"type": "approx",
"level": 1,
"q": "A wave number $k=k_0\\sqrt{1+x}$ with $|x|\\ll1$ (e.g. $x=-V/E$). To second order in $x$, $k/k_0\\approx$",
"choices": [
"$1+\\frac x2+\\frac{x^2}{8}$",
"$1+\\frac x2-\\frac{x^2}{8}$",
"$1+\\frac x2-\\frac{x^2}{4}$",
"$1+x-\\frac{x^2}{2}$"
],
"answer": 1,
"why": "Binomial series with $a=\\frac12$: $\\binom{1/2}{2}=\\frac{(1/2)(-1/2)}{2}=-\\frac18$. The first-order term is $x/2$, not $x$.",
"zh": "$\\sqrt{1+x}\\approx1+\\frac x2-\\frac{x^2}{8}$，二阶项为负。"
},
{
"id": "A1-002",
"lec": "A1",
"type": "approx",
"level": 2,
"q": "The scattering rate of a weakly driven atom is $\\propto s/(1+s)$ with $s=I/I_{\\rm sat}\\ll1$. To second order in $s$ this is",
"choices": [
"$s+s^2$",
"$s-\\frac{s^2}{2}$",
"$s-s^2$",
"$s-2s^2$"
],
"answer": 2,
"why": "$(1+s)^{-1}\\approx1-s+s^2$, so $s(1-s+\\dots)=s-s^2$: saturation lowers the rate below the linear law.",
"zh": "$\\frac{s}{1+s}\\approx s-s^2$：饱和使散射率低于线性。"
},
{
"id": "A1-003",
"lec": "A1",
"type": "approx",
"level": 2,
"q": "The Lorentz factor $\\gamma=(1-v^2/c^2)^{-1/2}$ for $v\\ll c$, to order $v^4$, is",
"choices": [
"$1+\\frac{v^2}{2c^2}+\\frac{v^4}{8c^4}$",
"$1+\\frac{v^2}{2c^2}-\\frac{3v^4}{8c^4}$",
"$1-\\frac{v^2}{2c^2}+\\frac{3v^4}{8c^4}$",
"$1+\\frac{v^2}{2c^2}+\\frac{3v^4}{8c^4}$"
],
"answer": 3,
"why": "Use $(1+x)^{-1/2}=1-\\frac x2+\\frac{3x^2}8$ with $x=-v^2/c^2$: both signs flip, $x^2>0$. The coefficient $3/8$ comes from $\\frac{(-1/2)(-3/2)}{2}$.",
"zh": "$\\gamma\\approx1+\\frac{v^2}{2c^2}+\\frac{3v^4}{8c^4}$。"
},
{
"id": "A1-004",
"lec": "A1",
"type": "calc",
"level": 1,
"q": "A dipolar interaction $\\propto R^{-3}$; the distance is $R=R_0(1+x)$ with $|x|\\ll1$. To second order, $(R_0/R)^3\\approx$",
"choices": [
"$1-3x+6x^2$",
"$1-3x+3x^2$",
"$1-3x-6x^2$",
"$1+3x+6x^2$"
],
"answer": 0,
"why": "$(1+x)^{-3}=1-3x+\\frac{(-3)(-4)}{2}x^2=1-3x+6x^2$. The $x^2$ coefficient is $+6$, not $+3$ or $-6$.",
"zh": "$(1+x)^{-3}\\approx1-3x+6x^2$。"
},
{
"id": "A1-005",
"lec": "A1",
"type": "approx",
"level": 1,
"q": "For $\\hbar\\omega\\ll k_BT$ with $y=\\hbar\\omega/k_BT$, the Boltzmann factor $e^{-y}$ is, to second order,",
"choices": [
"$1-y+y^2$",
"$1-y-\\frac{y^2}{2}$",
"$1-y+\\frac{y^2}{2}$",
"$1+y+\\frac{y^2}{2}$"
],
"answer": 2,
"why": "$e^{x}=1+x+\\frac{x^2}{2}+\\dots$ with $x=-y$: the sign alternates, the $y^2$ term is $+\\frac12y^2$.",
"zh": "$e^{-y}\\approx1-y+\\frac{y^2}{2}$。"
},
{
"id": "A1-006",
"lec": "A1",
"type": "approx",
"level": 3,
"q": "A lattice $V=V_0\\sin^2(kx)$ near a node ($kx\\ll1$): the expansion up to order $x^4$ is",
"choices": [
"$V_0\\left(k^2x^2-\\frac{k^4x^4}{6}\\right)$",
"$V_0\\left(k^2x^2+\\frac{k^4x^4}{3}\\right)$",
"$V_0\\left(k^2x^2-\\frac{k^4x^4}{12}\\right)$",
"$V_0\\left(k^2x^2-\\frac{k^4x^4}{3}\\right)$"
],
"answer": 3,
"why": "$\\sin^2y=\\frac12(1-\\cos2y)=y^2-\\frac{y^4}{3}+\\dots$ ($\\frac{(2y)^4}{4!}=\\frac23y^4$, halved: $\\frac13$). Squaring $y-y^3/6$ gives the same.",
"zh": "$\\sin^2y\\approx y^2-\\frac{y^4}{3}$：晶格势比谐振子软。"
},
{
"id": "A1-007",
"lec": "A1",
"type": "approx",
"level": 2,
"q": "Atom of mass $m$ in $V=V_0\\sin^2(kx)$. The harmonic approximation near a minimum gives the oscillation frequency $\\omega=$",
"choices": [
"$k\\sqrt{2V_0/m}$",
"$k\\sqrt{V_0/m}$",
"$2k\\sqrt{V_0/m}$",
"$k\\sqrt{V_0/2m}$"
],
"answer": 0,
"why": "$V\\approx V_0k^2x^2\\equiv\\frac12m\\omega^2x^2$ gives $\\omega^2=2V_0k^2/m$. Equivalent: $\\hbar\\omega=2\\sqrt{V_0E_R}$ with $E_R=\\hbar^2k^2/2m$.",
"zh": "$V\\approx V_0k^2x^2=\\frac12m\\omega^2x^2$，$\\omega=k\\sqrt{2V_0/m}$。"
},
{
"id": "A1-008",
"lec": "A1",
"type": "approx",
"level": 2,
"q": "The mixing angle obeys $\\tan\\theta=\\Omega/\\Delta$. For $\\Omega\\ll\\Delta$, to third order, $\\theta\\approx$",
"choices": [
"$\\frac\\Omega\\Delta-\\frac13\\left(\\frac\\Omega\\Delta\\right)^3$",
"$\\frac\\Omega\\Delta+\\frac13\\left(\\frac\\Omega\\Delta\\right)^3$",
"$\\frac\\Omega{2\\Delta}$",
"$\\frac\\Omega\\Delta-\\frac16\\left(\\frac\\Omega\\Delta\\right)^3$"
],
"answer": 0,
"why": "$\\arctan u=u-\\frac{u^3}{3}+\\dots$ (note $\\tan u\\approx u+\\frac{u^3}3$ has the opposite sign). Here $u=\\Omega/\\Delta$.",
"zh": "$\\arctan u\\approx u-\\frac{u^3}{3}$；$\\tan u\\approx u+\\frac{u^3}{3}$。"
},
{
"id": "A1-009",
"lec": "A1",
"type": "calc",
"level": 1,
"q": "A transmission $T=1-\\epsilon$ with $\\epsilon\\ll1$ gives the optical depth $\\mathrm{OD}=-\\ln T\\approx$",
"choices": [
"$\\epsilon-\\frac{\\epsilon^2}{2}$",
"$\\epsilon+\\frac{\\epsilon^2}{2}$",
"$\\epsilon+\\epsilon^2$",
"$\\epsilon$ exactly"
],
"answer": 1,
"why": "$\\ln(1+x)=x-\\frac{x^2}{2}+\\dots$ with $x=-\\epsilon$ gives $\\ln(1-\\epsilon)=-\\epsilon-\\frac{\\epsilon^2}{2}$, so $\\mathrm{OD}=\\epsilon+\\frac{\\epsilon^2}{2}$.",
"zh": "$-\\ln(1-\\epsilon)\\approx\\epsilon+\\frac{\\epsilon^2}{2}$。"
},
{
"id": "A1-010",
"lec": "A1",
"type": "approx",
"level": 2,
"q": "A Morse potential $V=D(1-e^{-ax})^2$ is expanded around $x=0$ as $\\frac12kx^2$. The spring constant is",
"choices": [
"$k=Da^2$",
"$k=4Da^2$",
"$k=2Da$",
"$k=2Da^2$"
],
"answer": 3,
"why": "$1-e^{-ax}\\approx ax$, so $V\\approx Da^2x^2=\\frac12(2Da^2)x^2$. The next term, $-Da^3x^3$, is the anharmonicity.",
"zh": "Morse 势：$V\\approx Da^2x^2$，$k=2Da^2$。"
},
{
"id": "A1-011",
"lec": "A1",
"type": "approx",
"level": 3,
"q": "$V=4\\epsilon[(\\sigma/r)^{12}-(\\sigma/r)^6]$ has its minimum at $r_0=2^{1/6}\\sigma$. The curvature $V''(r_0)$ is",
"choices": [
"$72\\epsilon/r_0^2$",
"$36\\epsilon/r_0^2$",
"$72\\epsilon/\\sigma^2$",
"$144\\epsilon/r_0^2$"
],
"answer": 0,
"why": "$V''=\\frac{4\\epsilon}{r_0^2}[156(\\sigma/r_0)^{12}-42(\\sigma/r_0)^6]$ with $(\\sigma/r_0)^6=\\frac12$: $\\frac{4\\epsilon}{r_0^2}(39-21)=72\\epsilon/r_0^2$. Using $\\sigma$ in place of $r_0$ is wrong by $2^{1/3}$.",
"zh": "Lennard-Jones：$V''(r_0)=72\\epsilon/r_0^2$。"
},
{
"id": "A1-012",
"lec": "A1",
"type": "approx",
"level": 2,
"q": "The potential $V(x)=-V_0\\cos(kx)$ is expanded around its minimum. After the harmonic term $\\frac12V_0k^2x^2$, the next term is",
"choices": [
"$+\\frac{V_0k^4x^4}{24}$",
"$-\\frac{V_0k^4x^4}{24}$",
"$-\\frac{V_0k^3x^3}{6}$",
"$-\\frac{V_0k^4x^4}{12}$"
],
"answer": 1,
"why": "$\\cos y=1-\\frac{y^2}2+\\frac{y^4}{24}$, so $V=-V_0+\\frac12V_0k^2x^2-\\frac{V_0k^4x^4}{24}$. The potential is even, so no cubic term; the negative quartic softens the well.",
"zh": "$\\cos y\\approx1-\\frac{y^2}{2}+\\frac{y^4}{24}$：无三次项，四次项为负。"
},
{
"id": "A1-013",
"lec": "A1",
"type": "approx",
"level": 1,
"q": "For $\\Omega\\ll|\\Delta|$ the generalised Rabi frequency $\\sqrt{\\Delta^2+\\Omega^2}\\approx$",
"choices": [
"$|\\Delta|+\\frac{\\Omega^2}{|\\Delta|}$",
"$|\\Delta|+\\frac{\\Omega}{2}$",
"$\\Omega+\\frac{\\Delta^2}{2\\Omega}$",
"$|\\Delta|+\\frac{\\Omega^2}{2|\\Delta|}$"
],
"answer": 3,
"why": "Factor out the large quantity: $|\\Delta|\\sqrt{1+\\Omega^2/\\Delta^2}\\approx|\\Delta|(1+\\frac{\\Omega^2}{2\\Delta^2})$. The last choice is the opposite limit.",
"zh": "$\\Omega\\ll|\\Delta|$：$|\\Delta|+\\frac{\\Omega^2}{2|\\Delta|}$。"
},
{
"id": "A1-014",
"lec": "A1",
"type": "approx",
"level": 1,
"q": "For $|\\Delta|\\ll\\Omega$ the generalised Rabi frequency $\\sqrt{\\Delta^2+\\Omega^2}\\approx$",
"choices": [
"$\\Omega+\\frac{\\Delta^2}{\\Omega}$",
"$\\Omega+\\frac{\\Delta}{2}$",
"$|\\Delta|+\\frac{\\Omega^2}{2|\\Delta|}$",
"$\\Omega+\\frac{\\Delta^2}{2\\Omega}$"
],
"answer": 3,
"why": "Factor out $\\Omega$: $\\Omega\\sqrt{1+\\Delta^2/\\Omega^2}\\approx\\Omega(1+\\frac{\\Delta^2}{2\\Omega^2})$: quadratic in $\\Delta$, so there is no first-order dependence.",
"zh": "$|\\Delta|\\ll\\Omega$：$\\Omega+\\frac{\\Delta^2}{2\\Omega}$。"
},
{
"id": "A1-015",
"lec": "A1",
"type": "approx",
"level": 2,
"q": "The relativistic kinetic energy $\\sqrt{p^2c^2+m^2c^4}-mc^2$ for $pc\\ll mc^2$, to order $p^4$, is",
"choices": [
"$\\frac{p^2}{2m}+\\frac{p^4}{8m^3c^2}$",
"$\\frac{p^2}{2m}-\\frac{p^4}{8m^3c^2}$",
"$\\frac{p^2}{2m}-\\frac{p^4}{4m^3c^2}$",
"$\\frac{p^2}{2m}-\\frac{p^4}{16m^3c^2}$"
],
"answer": 1,
"why": "$mc^2\\sqrt{1+x}$ with $x=p^2/m^2c^2$ gives $mc^2(\\frac x2-\\frac{x^2}{8})$. The negative quartic term is the mass–velocity correction of fine structure.",
"zh": "质量–速度修正：$-\\frac{p^4}{8m^3c^2}$。"
},
{
"id": "A1-016",
"lec": "A1",
"type": "approx",
"level": 3,
"q": "An atom approaches the laser at speed $v$, $\\beta=v/c$. The laser frequency in the atom frame, to second order in $\\beta$, is $\\omega\\sqrt{\\frac{1+\\beta}{1-\\beta}}\\approx$",
"choices": [
"$\\omega\\left(1+\\beta\\right)$",
"$\\omega\\left(1+\\beta+\\frac{\\beta^2}{2}\\right)$",
"$\\omega\\left(1+\\beta-\\frac{\\beta^2}{2}\\right)$",
"$\\omega\\left(1+\\beta+\\frac{\\beta^2}{4}\\right)$"
],
"answer": 1,
"why": "$(1+\\frac\\beta2-\\frac{\\beta^2}8)(1+\\frac\\beta2+\\frac{3\\beta^2}8)=1+\\beta+\\frac{\\beta^2}2$. The first-order term is the usual Doppler shift $kv$; $\\beta^2/2$ is second order.",
"zh": "相对论多普勒：$1+\\beta+\\frac{\\beta^2}{2}$，一阶即 $kv$。"
},
{
"id": "A1-017",
"lec": "A1",
"type": "approx",
"level": 2,
"q": "Breit–Rabi, $J=\\frac12$, $x=g_J\\mu_BB/\\Delta E\\ll1$. To first order in $x$, the level $F=I+\\frac12$ with magnetic number $m$ is at $E\\approx$",
"choices": [
"$\\frac{\\Delta E}{2I+1}(I+2mx)$",
"$\\frac{\\Delta E}{2I+1}(I+mx^2)$",
"$\\frac{\\Delta E}{2I+1}(I+mx)$",
"$\\frac{\\Delta E}{2I+1}(I-mx)$"
],
"answer": 2,
"why": "$\\sqrt{1+ax}\\approx1+\\frac{ax}{2}$ with $a=\\frac{4m}{2I+1}$: $E\\approx\\frac{\\Delta E I}{2I+1}+\\frac{m\\,\\Delta E\\,x}{2I+1}$, i.e. slope $g_Fm\\mu_B$ with $g_F=+\\frac{g_J}{2I+1}$.",
"zh": "低场一阶：$E\\approx\\frac{\\Delta E}{2I+1}(I+mx)$，即 $g_F=\\frac{g_J}{2I+1}$。"
},
{
"id": "A1-018",
"lec": "A1",
"type": "approx",
"level": 3,
"q": "Same level $F=I+\\frac12$ with $m=0$ (clock state), $x\\ll1$. Its first-order shift vanishes; the second-order shift is",
"choices": [
"$+\\frac12\\Delta E\\,x^2$",
"$+\\frac14\\Delta E\\,x^2$",
"$+\\frac18\\Delta E\\,x^2$",
"$-\\frac14\\Delta E\\,x^2$"
],
"answer": 1,
"why": "For $m=0$ the root is $\\sqrt{1+x^2}\\approx1+\\frac{x^2}2$, multiplied by $\\Delta E/2$: $+\\frac14\\Delta E\\,x^2$ (the $F=I-\\frac12$ partner goes down). Level repulsion pushes the upper level up.",
"zh": "$m=0$：$\\sqrt{1+x^2}\\approx1+\\frac{x^2}{2}$，上能级 $+\\frac14\\Delta E\\,x^2$。"
},
{
"id": "A1-019",
"lec": "A1",
"type": "approx",
"level": 3,
"q": "For the stretched state $m=I+\\frac12$ the Breit–Rabi radicand is $1+\\frac{4mx}{2I+1}+x^2$. Its expansion in $x$ has an $x^2$ term of",
"choices": [
"$+\\frac{x^2}{2}$",
"$-\\frac{x^2}{8}$",
"$+\\frac{x^2}{4}$",
"zero: the root is exactly $1+x$"
],
"answer": 3,
"why": "With $4m=2(2I+1)$ the radicand is $1+2x+x^2=(1+x)^2$. General $m$: the $x^2$ coefficient is $\\frac12-\\frac{2m^2}{(2I+1)^2}$, which vanishes exactly at $m=\\pm(I+\\frac12)$.",
"zh": "伸展态：根号内为 $(1+x)^2$，无 $x^2$ 项，严格线性。"
},
{
"id": "A1-020",
"lec": "A1",
"type": "approx",
"level": 2,
"q": "A Gaussian beam $I=I_0e^{-2r^2/w^2}$ forms $U=-U_0e^{-2r^2/w^2}$. Near the centre ($r\\ll w$), $U\\approx$",
"choices": [
"$-U_0+\\frac{2U_0}{w^2}r^2$",
"$-U_0+\\frac{U_0}{w^2}r^2$",
"$-U_0+\\frac{4U_0}{w^2}r^2$",
"$-U_0+\\frac{2U_0}{w}r$"
],
"answer": 0,
"why": "$e^{-y}\\approx1-y$ with $y=2r^2/w^2$ gives $U\\approx-U_0+2U_0r^2/w^2=\\frac12m\\omega_r^2r^2$ with $\\omega_r=\\sqrt{4U_0/mw^2}$. The shift is quadratic, not linear, in $r$.",
"zh": "高斯光阱中心：$U\\approx-U_0+2U_0r^2/w^2$。"
},
{
"id": "A1-021",
"lec": "A1",
"type": "approx",
"level": 1,
"q": "Resonant Rabi oscillation $P_e=\\sin^2(\\Omega t/2)$ for $\\Omega t\\ll1$ is approximately",
"choices": [
"$\\frac{\\Omega^2t^2}{4}$",
"$\\frac{\\Omega^2t^2}{2}$",
"$\\frac{\\Omega t}{2}$",
"$\\frac{\\Omega^2t^2}{8}$"
],
"answer": 0,
"why": "$\\sin y\\approx y$ gives $P_e\\approx(\\Omega t/2)^2$: the population grows quadratically (probability is the amplitude $\\Omega t/2$ squared).",
"zh": "$\\sin^2\\frac{\\Omega t}{2}\\approx\\frac{\\Omega^2t^2}{4}$，布居二次增长。"
},
{
"id": "A1-022",
"lec": "A1",
"type": "approx",
"level": 1,
"q": "A driven two-level atom, $\\Omega\\ll\\omega_0$. In the RWA the dropped term oscillates at $\\omega+\\omega_0$. The leading correction it causes is the",
"choices": [
"natural linewidth $\\Gamma$",
"the Doppler shift $kv$",
"Bloch–Siegert shift $\\sim\\Omega^2/\\omega_0$ of the resonance",
"light shift $\\Omega^2/4\\Delta$ of the ground state"
],
"answer": 2,
"why": "The counter-rotating term shifts the resonance by $\\sim\\Omega^2/4\\omega_0$ (Bloch–Siegert). It matters only if $\\Omega/\\omega_0$ is not tiny. The light shift already follows from the co-rotating term.",
"zh": "RWA 的首要修正：Bloch–Siegert 位移 $\\sim\\Omega^2/\\omega_0$。"
},
{
"id": "A1-023",
"lec": "A1",
"type": "approx",
"level": 1,
"q": "Which driven two-level case violates the rotating-wave approximation?",
"choices": [
"Rb D2 line with $\\Omega=2\\pi\\times10$ MHz",
"Cs $9.19$ GHz clock transition with $\\Omega=2\\pi\\times1$ kHz",
"a $6.8$ GHz transition driven at $\\Omega=2\\pi\\times3$ GHz",
"an NV centre at $2.87$ GHz with $\\Omega=2\\pi\\times1$ MHz"
],
"answer": 2,
"why": "The RWA needs $\\Omega,|\\Delta|\\ll\\omega_0$. Here $\\Omega/\\omega_0\\approx0.44$: the counter-rotating term cannot be dropped. In the other cases the ratio is $10^{-8}$ to $10^{-3}$.",
"zh": "RWA 要求 $\\Omega\\ll\\omega_0$；$\\Omega/\\omega_0\\approx0.44$ 时失效。"
},
{
"id": "A1-024",
"lec": "A1",
"type": "approx",
"level": 2,
"q": "The dipole approximation (field uniform over the atom, $ka_0\\ll1$) is NOT legitimate for",
"choices": [
"a $1$ Å X-ray photon interacting with H $1s$ ($ka_0\\approx3$)",
"Rb $5s$ and 780 nm light ($ka_0\\sim10^{-4}$)",
"H $1s$ and a 21 cm microwave photon",
"a CO$_2$ laser at $10.6\\ \\mu$m on a ground-state atom"
],
"answer": 0,
"why": "The small parameter is $ka_0=2\\pi a_0/\\lambda$. At $\\lambda=1$ Å, $ka_0=3.3$: the phase varies over the atom, so magnetic dipole and quadrupole couplings are not small.",
"zh": "偶极近似需 $ka_0\\ll1$；X 射线波长 $\\sim a_0$ 时失效。"
},
{
"id": "A1-025",
"lec": "A1",
"type": "approx",
"level": 3,
"q": "Atoms in $V=V_0\\sin^2(kx)$ oscillate with energy $\\sim0.6V_0$. Using $\\omega=k\\sqrt{2V_0/m}$ neglects the quartic term, which makes the true frequency",
"choices": [
"higher: the quartic term stiffens the well",
"unchanged: only a cubic term could change it",
"complex: the potential is not bound above $0.5V_0$",
"lower: the $-V_0k^4x^4/3$ term softens the well"
],
"answer": 3,
"why": "For large amplitudes the potential flattens towards its maximum ($\\sin^2$ saturates), so the oscillation period grows and the frequency drops below the harmonic value.",
"zh": "大振幅：四次项使阱变软，实际频率低于谐振近似。"
},
{
"id": "A1-026",
"lec": "A1",
"type": "approx",
"level": 1,
"q": "The ratio of the fine-structure splitting of hydrogen $n=2$ to its binding energy is controlled by the small parameter",
"choices": [
"$\\alpha\\approx7\\times10^{-3}$",
"$\\alpha^2\\approx5\\times10^{-5}$",
"$\\alpha^3\\approx4\\times10^{-7}$",
"$m_e/m_p\\approx5\\times10^{-4}$"
],
"answer": 1,
"why": "Fine structure is $\\alpha^2$ times the gross structure ($v/c=\\alpha$, energies $\\sim v^2/c^2$). The Lamb shift is $\\sim\\alpha^3$; the hyperfine structure carries $m_e/m_p$.",
"zh": "精细结构 $\\sim\\alpha^2\\times$ 粗结构。"
},
{
"id": "A1-027",
"lec": "A1",
"type": "approx",
"level": 1,
"q": "A Rb ground-state atom (non-degenerate, definite parity) is placed in a static electric field. The lowest non-vanishing order of PT is",
"choices": [
"second order, with $\\Delta E\\propto\\mathcal E^2$",
"first order, with $\\Delta E\\propto\\mathcal E$",
"second order, with $\\Delta E\\propto\\mathcal E$",
"first order, with $\\Delta E\\propto\\mathcal E^2$"
],
"answer": 0,
"why": "$\\langle z\\rangle=0$ in a parity eigenstate kills the first-order shift. At second order, $\\Delta E=-\\frac12\\alpha_0\\mathcal E^2$ with a non-zero polarizability.",
"zh": "无简并、定宇称：一阶为零，二阶 $\\propto\\mathcal E^2$。"
},
{
"id": "A1-028",
"lec": "A1",
"type": "approx",
"level": 3,
"q": "Hydrogen $2p$ in a strong field: the states $|m_\\ell,m_s\\rangle=|-1,+\\frac12\\rangle$ and $|+1,-\\frac12\\rangle$ are degenerate under $H_0+H_Z$. Using non-degenerate PT for $\\xi\\,\\mathbf l\\cdot\\mathbf s$ is still correct because",
"choices": [
"the spin–orbit constant $\\xi$ is small compared with $\\mu_BB$",
"the two states have different $m_j$ and $\\mathbf l\\cdot\\mathbf s$ conserves $m_j$",
"the ladder terms of $\\mathbf l\\cdot\\mathbf s$ vanish identically",
"$\\mathbf l\\cdot\\mathbf s$ is diagonal in the uncoupled basis"
],
"answer": 1,
"why": "The off-diagonal element between $m_j=-\\frac12$ and $+\\frac12$ is zero by $[\\mathbf l\\cdot\\mathbf s,j_z]=0$. Smallness of $\\xi$ does not remove a degeneracy; the ladder terms exist, they just do not connect these two states.",
"zh": "$\\mathbf l\\cdot\\mathbf s$ 守恒 $m_j$，简并对的非对角元为零。"
},
{
"id": "A1-029",
"lec": "A1",
"type": "approx",
"level": 2,
"q": "$^{87}$Rb ground state in $B=1000$ G ($\\Delta E_{\\rm hfs}/h=6.83$ GHz, $\\mu_B/h=1.40$ MHz/G, $g_J=2$). The correct treatment is",
"choices": [
"linear Zeeman effect with $g_F$ and good $F$",
"Paschen–Back with good $|m_J,m_I\\rangle$",
"hyperfine structure can be neglected",
"neither limit applies ($x\\approx0.4$): use the Breit–Rabi formula"
],
"answer": 3,
"why": "$x=g_J\\mu_BB/\\Delta E=2800/6830=0.41$: too large for the weak-field $g_F$ result, too small for decoupling. Diagonalise the $2\\times2$ blocks at fixed $m_F$.",
"zh": "$x\\approx0.4$ 中间场：必须用 Breit–Rabi 公式。"
},
{
"id": "A1-030",
"lec": "A1",
"type": "approx",
"level": 1,
"q": "A calculation of the hydrogen $1s$ level that neglects hyperfine structure cannot predict which target phenomenon?",
"choices": [
"the wavelength of Lyman-$\\alpha$ to $1\\ \\%$",
"the $21$ cm line",
"the Bohr radius",
"the $13.6$ eV binding energy"
],
"answer": 1,
"why": "The 21 cm line is the $F=1\\leftrightarrow F=0$ hyperfine splitting ($1420$ MHz $\\sim10^{-6}$ eV); neglecting it changes nothing at the percent level for the other items.",
"zh": "21 cm 线正是超精细劈裂，忽略它就没有该现象。"
},
{
"id": "A1-031",
"lec": "A1",
"type": "approx",
"level": 2,
"q": "Which neglected effect is responsible for the isotope shift between the H and D (deuterium) Lyman-$\\alpha$ lines?",
"choices": [
"finite nuclear mass: reduced mass $\\mu=m_e/(1+m_e/M)$ instead of $m_e$",
"the finite size of the nucleus (point-nucleus approximation)",
"the hyperfine interaction",
"relativistic corrections of order $\\alpha^2$"
],
"answer": 0,
"why": "Energies scale with $\\mu$, and $\\mu_H\\ne\\mu_D$ at relative order $m_e/M\\sim5\\times10^{-4}$, which gives a shift of about $82\\ \\mathrm{cm^{-1}}$ in Lyman-$\\alpha$. The nuclear size effect is far smaller.",
"zh": "同位素位移主要源于约化质量（有限核质量）。"
},
{
"id": "A1-032",
"lec": "A1",
"type": "approx",
"level": 2,
"q": "A matter wave with $E>V_0$ meets a potential step that changes over a length $\\ll\\lambda$. WKB predicts reflection probability",
"choices": [
"$R=1$, as for total reflection",
"$R=\\left(\\frac{k_1-k_2}{k_1+k_2}\\right)^2$, exactly",
"$R=T$, by symmetry",
"$R=0$, whereas the true $R=\\left(\\frac{k_1-k_2}{k_1+k_2}\\right)^2\\neq0$"
],
"answer": 3,
"why": "WKB requires $|\\mathrm{d}\\lambda/\\mathrm{d}x|\\ll1$: it follows the wave adiabatically and has no reflection. A sharp step violates this, and the neglected term is exactly what reflects the wave.",
"zh": "WKB 要求势缓变；陡峭台阶处 WKB 给出 $R=0$，是错的。"
},
{
"id": "A1-033",
"lec": "A1",
"type": "approx",
"level": 2,
"q": "A detuning is swept linearly, $\\dot\\Delta=\\mathrm{const}$, across a two-level resonance with Rabi frequency $\\Omega$. Adiabatic following requires",
"choices": [
"$\\Omega^2\\gg|\\dot\\Delta|$",
"$\\Omega\\ll|\\Delta|$",
"$|\\dot\\Delta|\\gg\\Omega^2$",
"$\\Omega t\\ll1$"
],
"answer": 0,
"why": "The Landau–Zener parameter is $\\Omega^2/|\\dot\\Delta|$: large means the state follows the instantaneous eigenstate (adiabatic transfer), small means it jumps across the avoided crossing (diabatic).",
"zh": "Landau–Zener：绝热需 $\\Omega^2\\gg|\\dot\\Delta|$。"
},
{
"id": "A1-034",
"lec": "A1",
"type": "approx",
"level": 2,
"q": "A Hamiltonian is switched on in a time $T\\ll1/\\Omega_{\\rm eff}$ (sudden limit). The state vector",
"choices": [
"follows the instantaneous eigenstate",
"collapses onto the lower eigenstate",
"acquires only a dynamical phase",
"is unchanged during the switching, now a superposition of the new eigenstates"
],
"answer": 3,
"why": "Sudden: $\\psi(T)\\approx\\psi(0)$, which is projected on the new eigenstates and then oscillates (Rabi/Larmor dynamics). Adiabatic switching ($T\\gg1/\\Omega_{\\rm eff}$) would instead follow the eigenstate.",
"zh": "突然近似：态矢量来不及变化，之后按新本征态演化。"
},
{
"id": "A1-035",
"lec": "A1",
"type": "approx",
"level": 2,
"q": "A transition is driven resonantly at $\\Omega=2\\pi\\times10$ MHz. A third level is only $2\\pi\\times1$ MHz away (Zeeman-shifted line). The two-level truncation",
"choices": [
"holds: only the resonant transition matters",
"fails: $\\Omega$ exceeds the detuning to the third level, which gets populated",
"holds: $\\Omega\\ll\\omega_0$ is all that is needed",
"holds if the RWA is applied"
],
"answer": 1,
"why": "Truncation needs $\\Omega\\ll$ the splitting to every other level. Here the third level is driven almost as strongly as the target. The RWA concerns $\\omega+\\omega_0$ terms and does not help.",
"zh": "二能级截断要求 $\\Omega\\ll$ 到其他能级的间距。"
},
{
"id": "A1-036",
"lec": "A1",
"type": "approx",
"level": 2,
"q": "For which system is the point-nucleus approximation worst?",
"choices": [
"hydrogen $1s$",
"hydrogen $n=10$",
"muonic hydrogen $1s$ (muon about 207 times heavier)",
"a Rb Rydberg state with $n=50$"
],
"answer": 2,
"why": "The $s$-state energy shift from finite nuclear size scales with $|\\psi(0)|^2R^2\\propto(R/a_\\mu)^2$; the muonic Bohr radius is $a_0/207$, so the effect is $\\sim4\\times10^4$ times larger.",
"zh": "缪子氢轨道小 207 倍，核尺寸效应最显著。"
},
{
"id": "A1-037",
"lec": "A1",
"type": "approx",
"level": 3,
"q": "Hydrogen $n=2$ in $\\mathcal E=10$ V/cm: $3ea_0\\mathcal E/h\\approx38$ MHz, Lamb splitting $2s_{1/2}$–$2p_{1/2}$ is $1057$ MHz. A legitimate description of the shift is",
"choices": [
"linear, $\\pm3ea_0\\mathcal E$, from degenerate PT",
"no shift, since $\\langle z\\rangle=0$ in parity eigenstates",
"quadratic in $\\mathcal E$: two-level formula with $\\Omega\\ll|\\Delta|$",
"degenerate PT in $n=2$ ignoring the Lamb shift"
],
"answer": 2,
"why": "The levels are degenerate only up to the Lamb shift. For $3ea_0\\mathcal E\\ll1$ GHz the shift is $\\sim\\pm(3ea_0\\mathcal E)^2/\\Delta$; the linear regime sets in far above.",
"zh": "$3ea_0\\mathcal E\\ll$ 兰姆移位：二次斯塔克。"
},
{
"id": "A1-038",
"lec": "A1",
"type": "approx",
"level": 2,
"q": "Where is neglecting the diamagnetic term $\\propto B^2r_\\perp^2$ least justified?",
"choices": [
"Rb $5s$ at $1$ T",
"hydrogen $1s$ at $1$ T",
"a Rydberg atom with $n=50$ at $1$ T",
"hydrogen $2p$ at $0.1$ T"
],
"answer": 2,
"why": "The term scales as $B^2\\langle r^2\\rangle\\propto B^2n^4$ against the paramagnetic $\\mu_BB$: at $n=50$ it reaches tens of GHz, comparable to $\\mu_BB/h=14$ GHz. For low-lying states it is $\\sim10^{-6}$ relative.",
"zh": "抗磁项 $\\propto B^2n^4$：高 $n$ 里德伯原子不能忽略。"
},
{
"id": "A1-039",
"lec": "A1",
"type": "approx",
"level": 3,
"q": "For $^{87}$Rb at $B=1$ G the transition $|1,0\\rangle\\to|2,0\\rangle$ has no linear Zeeman shift. Which neglected term gives its dominant field dependence?",
"choices": [
"the nuclear Zeeman term, about $1$ kHz",
"the diamagnetic term, about $1$ kHz",
"the second-order ($x^2$) term of Breit–Rabi, about $575$ Hz",
"the QED correction $g_s-2$, about $1$ kHz"
],
"answer": 2,
"why": "First-order PT gives zero for $m_F=0$. Second order gives $(g_J\\mu_BB)^2/2\\Delta E_{\\rm hfs}\\approx575$ Hz at $1$ G; the other terms are orders of magnitude smaller for this transition.",
"zh": "$m_F=0$ 无一阶项；主导依赖是二阶 $x^2$（约 575 Hz/G²）。"
},
{
"id": "A1-040",
"lec": "A1",
"type": "approx",
"level": 2,
"q": "A Rb atom moves at $v=10$ m/s in 780 nm light ($\\Gamma/2\\pi=6.07$ MHz). Doppler shifts: first order $\\approx12.8$ MHz; second order $\\omega_0v^2/2c^2\\approx0.2$ Hz. Which treatment is legitimate?",
"choices": [
"drop both: $v\\ll c$",
"keep the second-order shift but drop the first-order",
"keep the first-order shift; the second-order term is negligible",
"use the full relativistic formula, as $v/c$ matters"
],
"answer": 2,
"why": "$kv/2\\pi=v/\\lambda=12.8$ MHz exceeds $\\Gamma/2\\pi$ and fixes the cooling dynamics. The $\\beta^2/2$ term is $\\sim10^{-16}$ of $\\omega_0$: irrelevant even for a narrow line of $10^{6}$ Hz.",
"zh": "一阶多普勒 $kv$ 必须保留，二阶项可忽略。"
},
{
"id": "A2-001",
"lec": "A2",
"type": "unit",
"level": 1,
"q": "$1$ eV corresponds, via $\\nu=E/h$, to a frequency of about",
"choices": [
"$38.5\\ \\mathrm{THz}$",
"$242\\ \\mathrm{THz}$",
"$24.2\\ \\mathrm{THz}$",
"$1520\\ \\mathrm{THz}$"
],
"answer": 1,
"why": "$e/h=2.418\\times10^{14}$ Hz per eV. $38.5$ THz divides by $2\\pi$ (an angular-frequency slip in reverse), $1520$ THz multiplies by $2\\pi$.",
"zh": "$1\\ \\mathrm{eV}/h=242\\ \\mathrm{THz}$（$E/h$，不是 $E/\\hbar$）。"
},
{
"id": "A2-002",
"lec": "A2",
"type": "unit",
"level": 1,
"q": "$1$ eV expressed as a temperature $E/k_B$ is about",
"choices": [
"$1.16\\times10^3\\ \\mathrm{K}$",
"$1.16\\times10^5\\ \\mathrm{K}$",
"$1.16\\times10^4\\ \\mathrm{K}$",
"$1.16\\times10^6\\ \\mathrm{K}$"
],
"answer": 2,
"why": "$e/k_B=11\\,605$ K per eV, a useful anchor: room temperature $300$ K is $\\approx\\frac1{40}$ eV.",
"zh": "$1\\ \\mathrm{eV}/k_B\\approx1.16\\times10^4\\ \\mathrm{K}$。"
},
{
"id": "A2-003",
"lec": "A2",
"type": "unit",
"level": 2,
"q": "$1$ eV is closest to which wavenumber $\\tilde\\nu=E/hc$?",
"choices": [
"$8070\\ \\mathrm{cm^{-1}}$",
"$807\\ \\mathrm{cm^{-1}}$",
"$80\\,700\\ \\mathrm{cm^{-1}}$",
"$1240\\ \\mathrm{cm^{-1}}$"
],
"answer": 0,
"why": "$\\tilde\\nu=1/\\lambda$ with $\\lambda=1240$ nm $=1.24\\times10^{-4}$ cm gives $8066\\ \\mathrm{cm^{-1}}$. The number $1240$ is $hc$ in eV nm, not a wavenumber.",
"zh": "$1\\ \\mathrm{eV}\\leftrightarrow8066\\ \\mathrm{cm^{-1}}$（$1/\\lambda$ 以 cm 计）。"
},
{
"id": "A2-004",
"lec": "A2",
"type": "unit",
"level": 1,
"q": "A photon with energy $1$ eV has a wavelength of about",
"choices": [
"$1240\\ \\mathrm{nm}$",
"$124\\ \\mathrm{nm}$",
"$12\\,400\\ \\mathrm{nm}$",
"$197\\ \\mathrm{nm}$"
],
"answer": 0,
"why": "$\\lambda[\\mathrm{nm}]=1240/E[\\mathrm{eV}]$ from $hc$. $197$ nm uses $\\hbar c=197$ eV nm instead of $hc$.",
"zh": "$\\lambda[\\mathrm{nm}]=1240/E[\\mathrm{eV}]$，用 $hc$ 而非 $\\hbar c$。"
},
{
"id": "A2-005",
"lec": "A2",
"type": "unit",
"level": 1,
"q": "Light of wavelength $780$ nm (Rb D2) has a frequency $\\nu=c/\\lambda$ of about",
"choices": [
"$384\\ \\mathrm{THz}$",
"$61\\ \\mathrm{THz}$",
"$38.4\\ \\mathrm{THz}$",
"$3840\\ \\mathrm{THz}$"
],
"answer": 0,
"why": "$\\nu=3\\times10^8/780\\times10^{-9}=3.84\\times10^{14}$ Hz. $61$ THz is $\\nu/2\\pi$ (confusion with an angular frequency).",
"zh": "$780\\ \\mathrm{nm}\\leftrightarrow384\\ \\mathrm{THz}$。"
},
{
"id": "A2-006",
"lec": "A2",
"type": "unit",
"level": 2,
"q": "A $780$ nm photon carries an energy of about",
"choices": [
"$0.25\\ \\mathrm{eV}$",
"$15.9\\ \\mathrm{eV}$",
"$1.59\\ \\mathrm{eV}$",
"$0.16\\ \\mathrm{eV}$"
],
"answer": 2,
"why": "$E=1240/780=1.59$ eV. Optical transitions sit at $\\sim1$ eV, hundreds of THz. $0.25$ eV is $E/2\\pi$.",
"zh": "$E=1240/780\\ \\mathrm{eV}=1.59\\ \\mathrm{eV}$。"
},
{
"id": "A2-007",
"lec": "A2",
"type": "unit",
"level": 1,
"q": "$k_B\\times1\\ \\mu\\mathrm{K}$ corresponds to a frequency $E/h$ of about",
"choices": [
"$3.3\\ \\mathrm{kHz}$",
"$210\\ \\mathrm{kHz}$",
"$21\\ \\mathrm{kHz}$",
"$21\\ \\mathrm{MHz}$"
],
"answer": 2,
"why": "$k_B/h=20.8$ GHz/K, so $1\\ \\mu$K gives $20.8$ kHz. $3.3$ kHz divides by $2\\pi$.",
"zh": "$k_B/h=20.8\\ \\mathrm{GHz/K}$：$1\\ \\mu\\mathrm{K}\\to21\\ \\mathrm{kHz}$。"
},
{
"id": "A2-008",
"lec": "A2",
"type": "unit",
"level": 2,
"q": "A trap quantum $\\hbar\\omega$ with $\\omega=2\\pi\\times1$ MHz, in temperature units $\\hbar\\omega/k_B$, is about",
"choices": [
"$7.6\\ \\mu\\mathrm{K}$",
"$300\\ \\mu\\mathrm{K}$",
"$48\\ \\mu\\mathrm{K}$",
"$4.8\\ \\mu\\mathrm{K}$"
],
"answer": 2,
"why": "$\\hbar\\omega=h\\times1$ MHz, and $h\\times1$ MHz $/k_B=48\\ \\mu$K. $7.6\\ \\mu$K takes $\\omega=10^6\\ \\mathrm{s^{-1}}$ instead of $2\\pi\\times10^6$.",
"zh": "$\\omega=2\\pi\\times1\\ \\mathrm{MHz}$：$\\hbar\\omega/k_B=48\\ \\mu\\mathrm{K}$。"
},
{
"id": "A2-009",
"lec": "A2",
"type": "unit",
"level": 2,
"q": "$1\\ \\mathrm{cm^{-1}}$ (as $E/hc$) corresponds to a frequency of about",
"choices": [
"$4.8\\ \\mathrm{GHz}$",
"$188\\ \\mathrm{GHz}$",
"$30\\ \\mathrm{GHz}$",
"$300\\ \\mathrm{GHz}$"
],
"answer": 2,
"why": "$\\nu=c\\tilde\\nu=3\\times10^{10}$ cm/s $\\times1$ cm$^{-1}$ $=30$ GHz. $4.8$ and $188$ GHz divide or multiply by $2\\pi$.",
"zh": "$1\\ \\mathrm{cm^{-1}}\\leftrightarrow30\\ \\mathrm{GHz}$。"
},
{
"id": "A2-010",
"lec": "A2",
"type": "unit",
"level": 2,
"q": "One Rydberg ($13.6$ eV), as $E/h$, is about",
"choices": [
"$6580\\ \\mathrm{THz}$",
"$524\\ \\mathrm{THz}$",
"$20\\,700\\ \\mathrm{THz}$",
"$3290\\ \\mathrm{THz}$"
],
"answer": 3,
"why": "$13.6$ eV $\\times242$ THz/eV $=3290$ THz. $6580$ THz is the Hartree ($27.2$ eV, a deliberate factor-2 trap); the others divide or multiply by $2\\pi$.",
"zh": "$1\\ \\mathrm{Ry}/h\\approx3290\\ \\mathrm{THz}$，Hartree 是其两倍。"
},
{
"id": "A2-011",
"lec": "A2",
"type": "unit",
"level": 3,
"q": "The hydrogen ionisation energy ($13.6$ eV) expressed as a temperature $E/k_B$ is about",
"choices": [
"$1.6\\times10^5\\ \\mathrm{K}$",
"$3.2\\times10^5\\ \\mathrm{K}$",
"$1.6\\times10^4\\ \\mathrm{K}$",
"$1.6\\times10^6\\ \\mathrm{K}$"
],
"answer": 0,
"why": "$13.6\\times11\\,605=1.58\\times10^5$ K. $3.2\\times10^5$ K is the Hartree ($27.2$ eV). Gases at $10^4$ K are already ionised because the Boltzmann tail matters.",
"zh": "$13.6\\ \\mathrm{eV}\\leftrightarrow1.6\\times10^5\\ \\mathrm{K}$。"
},
{
"id": "A2-012",
"lec": "A2",
"type": "unit",
"level": 1,
"q": "$\\mu_B/h$ expressed per gauss is closest to",
"choices": [
"$8.8\\ \\mathrm{MHz}$",
"$0.14\\ \\mathrm{MHz}$",
"$1.40\\ \\mathrm{MHz}$",
"$140\\ \\mathrm{MHz}$"
],
"answer": 2,
"why": "$\\mu_B/h=14.0$ GHz/T $=1.40$ MHz/G. $8.8$ MHz is $\\mu_B/\\hbar$ in $\\mathrm{rad\\,s^{-1}}$ per gauss (the $2\\pi$ trap).",
"zh": "$\\mu_B/h=1.40\\ \\mathrm{MHz/G}=14.0\\ \\mathrm{GHz/T}$。"
},
{
"id": "A2-013",
"lec": "A2",
"type": "unit",
"level": 2,
"q": "$\\mu_B\\times1$ T, divided by $k_B$, is closest to",
"choices": [
"$4.2\\ \\mathrm{K}$",
"$67\\ \\mathrm{mK}$",
"$6.7\\ \\mathrm{K}$",
"$0.67\\ \\mathrm{K}$"
],
"answer": 3,
"why": "$\\mu_B/k_B=0.672$ K/T. Equivalently $\\mu_B\\times1$ G is $k_B\\times67\\ \\mu$K. $4.2$ K multiplies by $2\\pi$.",
"zh": "$\\mu_B/k_B=0.67\\ \\mathrm{K/T}$，即 $67\\ \\mu\\mathrm{K/G}$。"
},
{
"id": "A2-014",
"lec": "A2",
"type": "unit",
"level": 2,
"q": "The ESR frequency of a free electron ($g_s=2$) in $B=1$ T is about",
"choices": [
"$14\\ \\mathrm{GHz}$",
"$176\\ \\mathrm{GHz}$",
"$28\\ \\mathrm{GHz}$",
"$2.8\\ \\mathrm{GHz}$"
],
"answer": 2,
"why": "$hf=g_s\\mu_BB$ gives $f=2\\times14.0=28.0$ GHz. $14$ GHz is the orbital Larmor frequency $\\mu_BB/h$, a factor 2 lower, which is the $g_s$ trap.",
"zh": "ESR：$f=g_s\\mu_BB/h=28\\ \\mathrm{GHz/T}$，轨道 Larmor 只有一半。"
},
{
"id": "A2-015",
"lec": "A2",
"type": "unit",
"level": 1,
"q": "The ratio of the nuclear magneton to the Bohr magneton, $\\mu_N/\\mu_B$, is",
"choices": [
"$1/1836$",
"$1/137$",
"$1/42$",
"$1/(1836)^2$"
],
"answer": 0,
"why": "$\\mu_N/\\mu_B=m_e/m_p=1/1836$, which is why nuclear Zeeman and hyperfine effects are tiny. $1/137$ is $\\alpha$.",
"zh": "$\\mu_N/\\mu_B=m_e/m_p=1/1836$。"
},
{
"id": "A2-016",
"lec": "A2",
"type": "unit",
"level": 2,
"q": "The nuclear magneton in frequency units, $\\mu_N/h$, is about",
"choices": [
"$7.6\\ \\mathrm{kHz/T}$",
"$7.6\\ \\mathrm{MHz/T}$",
"$7.6\\ \\mathrm{GHz/T}$",
"$48\\ \\mathrm{MHz/T}$"
],
"answer": 1,
"why": "$\\mu_N/h=(\\mu_B/h)/1836=14.0\\ \\mathrm{GHz/T}/1836=7.62$ MHz/T. $48$ MHz/T multiplies by $2\\pi$.",
"zh": "$\\mu_N/h=7.6\\ \\mathrm{MHz/T}$。"
},
{
"id": "A2-017",
"lec": "A2",
"type": "unit",
"level": 1,
"q": "The Bohr radius $a_0$ is closest to",
"choices": [
"$0.53\\ \\mathrm{nm}$",
"$5.3\\ \\mathrm{nm}$",
"$0.053\\ \\mathrm{nm}$",
"$0.0053\\ \\mathrm{nm}$"
],
"answer": 2,
"why": "$a_0=0.529$ Å $=0.0529$ nm $=52.9$ pm. It is the characteristic size of an atom in its ground state ($\\sim$ ångström).",
"zh": "$a_0=0.529\\ \\text{Å}=0.053\\ \\mathrm{nm}$。"
},
{
"id": "A2-018",
"lec": "A2",
"type": "unit",
"level": 2,
"q": "The atomic unit of time $\\hbar/E_h$ is about",
"choices": [
"$24\\ \\mathrm{fs}$",
"$24\\ \\mathrm{as}$",
"$2.4\\ \\mathrm{as}$",
"$24\\ \\mathrm{ps}$"
],
"answer": 1,
"why": "$\\hbar/E_h=1.055\\times10^{-34}/4.36\\times10^{-18}=2.4\\times10^{-17}$ s, i.e. $24$ attoseconds: the orbital period of the $1s$ electron is $2\\pi$ a.u. $=152$ as.",
"zh": "原子单位时间 $\\hbar/E_h=24\\ \\mathrm{as}$。"
},
{
"id": "A2-019",
"lec": "A2",
"type": "unit",
"level": 2,
"q": "The atomic unit of electric field, $E_h/ea_0$, is about",
"choices": [
"$5\\times10^{8}\\ \\mathrm{V/m}$",
"$5\\times10^{11}\\ \\mathrm{V/m}$",
"$5\\times10^{14}\\ \\mathrm{V/m}$",
"$5\\times10^{5}\\ \\mathrm{V/m}$"
],
"answer": 1,
"why": "$E_h/(ea_0)=27.2\\ \\mathrm{V}/0.529$ Å $=5.14\\times10^{11}$ V/m, a million times a strong laboratory field ($10^6$ V/m).",
"zh": "原子单位电场 $5.1\\times10^{11}\\ \\mathrm{V/m}$。"
},
{
"id": "A2-020",
"lec": "A2",
"type": "unit",
"level": 1,
"q": "The atomic unit of velocity $\\alpha c=a_0E_h/\\hbar$ is about",
"choices": [
"$2.2\\times10^{5}\\ \\mathrm{m/s}$",
"$2.2\\times10^{7}\\ \\mathrm{m/s}$",
"$1.6\\times10^{4}\\ \\mathrm{m/s}$",
"$2.2\\times10^{6}\\ \\mathrm{m/s}$"
],
"answer": 3,
"why": "$c/137=2.19\\times10^6$ m/s is the speed of the $1s$ electron, so relativistic corrections scale as $(v/c)^2=\\alpha^2$. $1.6\\times10^4$ m/s is $\\alpha^2c$.",
"zh": "$v=\\alpha c=2.2\\times10^6\\ \\mathrm{m/s}$（$c/137$）。"
},
{
"id": "A2-021",
"lec": "A2",
"type": "unit",
"level": 3,
"q": "A magnetic trap for $|F=2,m_F=2\\rangle$ of Rb ($g_Fm_F=1$, energy $\\mu_BB$) must be $k_B\\times1$ mK deep. The required field difference between centre and edge is about",
"choices": [
"$15\\ \\mathrm{G}$",
"$94\\ \\mathrm{G}$",
"$1.5\\ \\mathrm{G}$",
"$150\\ \\mathrm{G}$"
],
"answer": 0,
"why": "$\\Delta B=k_B\\times1\\,\\mathrm{mK}/\\mu_B=1\\,\\mathrm{mK}/(67\\,\\mu\\mathrm{K/G})=15$ G. Magnetic traps are shallow ($\\sim$ mK) compared with laboratory coil fields. $94$ G multiplies by $2\\pi$.",
"zh": "磁阱 $\\mu_B\\Delta B=k_B\\times1\\ \\mathrm{mK}$：$\\Delta B\\approx15\\ \\mathrm{G}$。"
},
{
"id": "A2-022",
"lec": "A2",
"type": "unit",
"level": 3,
"q": "Rank by energy, largest first: H Lyman-$\\alpha$ (10.2 eV), H $2p$ fine structure (10.9 GHz), H $1s$ hyperfine (1.42 GHz), Lamb shift $2s$–$2p_{1/2}$ (1.06 GHz).",
"choices": [
"Lyman-$\\alpha$ > fine structure > hyperfine > Lamb",
"Lyman-$\\alpha$ > hyperfine > fine structure > Lamb",
"fine structure > Lyman-$\\alpha$ > hyperfine > Lamb",
"Lyman-$\\alpha$ > fine structure > Lamb > hyperfine"
],
"answer": 0,
"why": "In energy: $10.2$ eV, $45\\ \\mu$eV, $5.9\\ \\mu$eV, $4.4\\ \\mu$eV. The last two are close, hyperfine ($\\alpha^2m_e/m_p$) is somewhat above the Lamb shift ($\\alpha^3$).",
"zh": "能级：Lyman-$\\alpha$ ≫ 精细 > 超精细 > Lamb 移位。"
},
{
"id": "A2-023",
"lec": "A2",
"type": "unit",
"level": 2,
"q": "Rank for Rb by energy, largest first: $k_B\\times300$ K, ground hyperfine $h\\times6.8$ GHz, Doppler limit $k_B\\times146\\ \\mu$K, photon recoil $E_R=h\\times3.8$ kHz.",
"choices": [
"$300$ K > Doppler limit > hyperfine > recoil",
"hyperfine > $300$ K > Doppler limit > recoil",
"$300$ K > hyperfine > Doppler limit > recoil",
"$300$ K > hyperfine > recoil > Doppler limit"
],
"answer": 2,
"why": "In frequency units: $6.25$ THz, $6.8$ GHz, $3.0$ MHz, $3.8$ kHz. The Doppler limit sits $\\sim$ three orders above the recoil.",
"zh": "折算为频率：6.25 THz > 6.8 GHz > 3 MHz > 3.8 kHz。"
},
{
"id": "A2-024",
"lec": "A2",
"type": "unit",
"level": 2,
"q": "Rb D2 has $\\Gamma/2\\pi=6.07$ MHz. The excited-state lifetime $\\tau=1/\\Gamma$ is about",
"choices": [
"$165\\ \\mathrm{ns}$",
"$26\\ \\mathrm{ns}$",
"$4.2\\ \\mathrm{ns}$",
"$1.0\\ \\mu\\mathrm{s}$"
],
"answer": 1,
"why": "$\\Gamma=2\\pi\\times6.07\\times10^6=3.8\\times10^7\\ \\mathrm{s^{-1}}$ so $\\tau=26$ ns. $165$ ns forgets the $2\\pi$ ($1/6.07$ MHz).",
"zh": "$\\Gamma/2\\pi=6.07\\ \\mathrm{MHz}$：$\\tau=1/\\Gamma=26\\ \\mathrm{ns}$。"
},
{
"id": "A2-025",
"lec": "A2",
"type": "unit",
"level": 1,
"q": "A resonant $\\pi$-pulse on a transition with $\\Omega=2\\pi\\times1$ MHz ($P_e=\\sin^2(\\Omega t/2)$) lasts",
"choices": [
"$0.5\\ \\mu\\mathrm{s}$",
"$1.0\\ \\mu\\mathrm{s}$",
"$3.1\\ \\mu\\mathrm{s}$",
"$0.16\\ \\mu\\mathrm{s}$"
],
"answer": 0,
"why": "$\\Omega t=\\pi$ gives $t=\\pi/(2\\pi\\times10^6)=0.5\\ \\mu$s. $1\\ \\mu$s mistakes $\\pi$-pulse for a full $2\\pi$ cycle; $3.1\\ \\mu$s forgets the $2\\pi$ in $\\Omega$.",
"zh": "$\\pi$ 脉冲：$t=\\pi/\\Omega=0.5\\ \\mu\\mathrm{s}$。"
},
{
"id": "A2-026",
"lec": "A2",
"type": "unit",
"level": 2,
"q": "A resonant $\\pi$-pulse ($\\Omega t=\\pi$) takes $10\\ \\mu$s. The Rabi frequency $\\Omega/2\\pi$ is",
"choices": [
"$100\\ \\mathrm{kHz}$",
"$50\\ \\mathrm{kHz}$",
"$16\\ \\mathrm{kHz}$",
"$314\\ \\mathrm{kHz}$"
],
"answer": 1,
"why": "$\\Omega=\\pi/10\\ \\mu\\mathrm{s}=3.14\\times10^5\\ \\mathrm{s^{-1}}$, so $\\Omega/2\\pi=50$ kHz. $314$ kHz quotes $\\Omega$ itself as if it were a frequency in Hz.",
"zh": "$\\Omega=\\pi/t=3.1\\times10^5\\ \\mathrm{s^{-1}}$，$\\Omega/2\\pi=50\\ \\mathrm{kHz}$。"
},
{
"id": "A2-027",
"lec": "A2",
"type": "unit",
"level": 2,
"q": "The photon recoil velocity $v_{\\rm rec}=\\hbar k/m$ of $^{87}$Rb at $780$ nm is about",
"choices": [
"$0.94\\ \\mathrm{mm/s}$",
"$37\\ \\mathrm{mm/s}$",
"$5.9\\ \\mathrm{cm/s}$",
"$5.9\\ \\mathrm{mm/s}$"
],
"answer": 3,
"why": "$\\hbar k=h/\\lambda=8.5\\times10^{-28}$ kg m/s divided by $m=1.44\\times10^{-25}$ kg. $0.94$ and $37$ mm/s misplace $2\\pi$ in $\\hbar k$.",
"zh": "反冲速度 $v_{\\rm rec}=h/(m\\lambda)=5.9\\ \\mathrm{mm/s}$。"
},
{
"id": "A2-028",
"lec": "A2",
"type": "unit",
"level": 2,
"q": "The recoil energy $E_R=\\hbar^2k^2/2m$ of $^{87}$Rb at $780$ nm ($E_R/h=3.8$ kHz) in temperature units $E_R/k_B$ is about",
"choices": [
"$0.029\\ \\mu\\mathrm{K}$",
"$0.18\\ \\mu\\mathrm{K}$",
"$1.1\\ \\mu\\mathrm{K}$",
"$18\\ \\mu\\mathrm{K}$"
],
"answer": 1,
"why": "$3.77\\ \\mathrm{kHz}\\times48\\ \\mu\\mathrm{K/MHz}=0.18\\ \\mu$K. $0.029\\ \\mu$K divides by $2\\pi$, $1.1\\ \\mu$K multiplies by $2\\pi$.",
"zh": "$E_R/k_B=0.18\\ \\mu\\mathrm{K}$（Rb，780 nm）。"
},
{
"id": "A2-029",
"lec": "A2",
"type": "unit",
"level": 3,
"q": "The Doppler full width at half maximum of the Rb $780$ nm line in a $300$ K vapour is closest to",
"choices": [
"$50\\ \\mathrm{MHz}$",
"$0.5\\ \\mathrm{GHz}$",
"$5\\ \\mathrm{GHz}$",
"$5\\ \\mathrm{MHz}$"
],
"answer": 1,
"why": "$\\Delta\\nu=\\nu_0\\sqrt{8k_BT\\ln2/mc^2}=384\\ \\mathrm{THz}\\times1.3\\times10^{-6}=0.51$ GHz, about $80$ times the natural width ($6$ MHz): hence Doppler-free techniques.",
"zh": "室温 Doppler 宽度 $\\sim0.5\\ \\mathrm{GHz}\\gg$ 自然线宽。"
},
{
"id": "A2-030",
"lec": "A2",
"type": "unit",
"level": 1,
"q": "Room temperature $k_B\\times300$ K is closest to",
"choices": [
"$2.6\\ \\mathrm{meV}$",
"$260\\ \\mathrm{meV}$",
"$2.6\\ \\mathrm{eV}$",
"$26\\ \\mathrm{meV}$"
],
"answer": 3,
"why": "$k_B\\times300\\ \\mathrm{K}=25.9$ meV $\\approx\\frac1{40}$ eV, or $6.25$ THz in $E/h$.",
"zh": "$k_B\\times300\\ \\mathrm{K}\\approx26\\ \\mathrm{meV}\\approx\\frac1{40}\\ \\mathrm{eV}$。"
},
{
"id": "A2-031",
"lec": "A2",
"type": "unit",
"level": 2,
"q": "$k_B\\times1$ mK corresponds to $E/h$ of about",
"choices": [
"$3.3\\ \\mathrm{MHz}$",
"$210\\ \\mathrm{MHz}$",
"$2.1\\ \\mathrm{GHz}$",
"$21\\ \\mathrm{MHz}$"
],
"answer": 3,
"why": "$k_B/h=20.8$ GHz/K, so $1$ mK is $20.8$ MHz. A trap of depth $1$ mK is thus deep compared with typical lattice recoils ($\\sim$ kHz).",
"zh": "$1\\ \\mathrm{mK}\\times k_B/h\\approx21\\ \\mathrm{MHz}$。"
},
{
"id": "A2-032",
"lec": "A2",
"type": "unit",
"level": 2,
"q": "$k_B\\times100$ nK corresponds to $E/h$ of about",
"choices": [
"$2.1\\ \\mathrm{kHz}$",
"$330\\ \\mathrm{Hz}$",
"$21\\ \\mathrm{kHz}$",
"$2.1\\ \\mathrm{Hz}$"
],
"answer": 0,
"why": "$100\\ \\mathrm{nK}\\times20.8\\ \\mathrm{kHz}/\\mu\\mathrm{K}=2.08$ kHz, comparable to the recoil energy $E_R/h=3.8$ kHz of Rb. $330$ Hz divides by $2\\pi$.",
"zh": "$k_B\\times100\\ \\mathrm{nK}/h\\approx2.1\\ \\mathrm{kHz}$。"
},
{
"id": "A2-033",
"lec": "A2",
"type": "unit",
"level": 3,
"q": "$^{87}$Rb at $1\\ \\mu$K has $\\Lambda_T=h/\\sqrt{2\\pi mk_BT}=0.19\\ \\mu$m. At $T=300$ K the thermal de Broglie wavelength is about",
"choices": [
"$0.6\\ \\mathrm{fm}$",
"$1.1\\ \\mathrm{nm}$",
"$110\\ \\mathrm{nm}$",
"$11\\ \\mathrm{pm}$"
],
"answer": 3,
"why": "$\\Lambda_T\\propto T^{-1/2}$, and $\\sqrt{3\\times10^8}=1.7\\times10^4$: $0.19\\ \\mu\\mathrm{m}/1.7\\times10^4=11$ pm, below $a_0$. Scaling as $T^{-1}$ would give $0.6$ fm.",
"zh": "$\\Lambda_T\\propto T^{-1/2}$：300 K 时约 11 pm。"
},
{
"id": "A2-034",
"lec": "A2",
"type": "unit",
"level": 2,
"q": "The Earth's field ($0.5$ G) gives a Zeeman energy $\\mu_BB/h$ of about",
"choices": [
"$4.4\\ \\mathrm{MHz}$",
"$0.7\\ \\mathrm{MHz}$",
"$7\\ \\mathrm{kHz}$",
"$70\\ \\mathrm{MHz}$"
],
"answer": 1,
"why": "$0.5\\times1.40$ MHz/G $=0.70$ MHz. Hence magnetic shielding is needed for precision at the kHz level. $4.4$ MHz multiplies by $2\\pi$.",
"zh": "地磁场 $0.5\\ \\mathrm{G}$：$\\mu_BB/h\\approx0.7\\ \\mathrm{MHz}$。"
},
{
"id": "A2-035",
"lec": "A2",
"type": "unit",
"level": 2,
"q": "The field at which $\\mu_BB$ equals the Rb ground hyperfine splitting $h\\times6.8$ GHz is about",
"choices": [
"$3.1\\ \\mathrm{T}$",
"$49\\ \\mathrm{mT}$",
"$0.49\\ \\mathrm{T}$",
"$4.9\\ \\mathrm{T}$"
],
"answer": 2,
"why": "$B=6.8\\ \\mathrm{GHz}/14.0\\ \\mathrm{GHz/T}=0.49$ T $=4900$ G: the scale of the Paschen–Back transition in the ground state ($x\\sim1$ at $0.24$ T with $g_J=2$). $3.1$ T multiplies by $2\\pi$.",
"zh": "$\\mu_BB=h\\times6.8\\ \\mathrm{GHz}$：$B\\approx0.49\\ \\mathrm{T}$。"
},
{
"id": "A2-036",
"lec": "A2",
"type": "unit",
"level": 3,
"q": "The classical ionisation field of a Rydberg state is $\\mathcal E_{\\rm ion}\\approx E_h/(16\\,n^4\\,ea_0)$ with $E_h/ea_0=5.1\\times10^{11}$ V/m. For $n=30$ it is about",
"choices": [
"$40\\ \\mathrm{V/cm}$",
"$400\\ \\mathrm{V/cm}$",
"$4\\ \\mathrm{kV/cm}$",
"$40\\ \\mathrm{kV/cm}$"
],
"answer": 1,
"why": "$5.1\\times10^{11}/(16\\times8.1\\times10^5)=4.0\\times10^4$ V/m $=400$ V/cm. The $n^{-4}$ scaling makes Rydberg atoms extremely field sensitive, versus $10^{11}$ V/m for the ground state.",
"zh": "$\\mathcal E_{\\rm ion}\\propto n^{-4}$：$n=30$ 时约 400 V/cm。"
},
{
"id": "A2-037",
"lec": "A2",
"type": "unit",
"level": 3,
"q": "Rydberg atoms have size $\\sim n^2a_0$. For $n=50$, the ratio of the wavelength $780$ nm to this size is about",
"choices": [
"$60$",
"$0.6$",
"$6$",
"$600$"
],
"answer": 2,
"why": "$n^2a_0=2500\\times0.0529$ nm $=132$ nm, so $780/132\\approx6$: micrometre-scale Rydberg atoms are no longer small against optical wavelengths ($a_0/\\lambda\\sim10^{-4}$ for the ground state).",
"zh": "$n=50$：尺寸 $n^2a_0\\approx132\\ \\mathrm{nm}$，约 $\\lambda/6$。"
},
{
"id": "A2-038",
"lec": "A2",
"type": "unit",
"level": 2,
"q": "The ratio of the wavelength $780$ nm to the Bohr radius, $\\lambda/a_0$, is about",
"choices": [
"$2.3\\times10^3$",
"$1.5\\times10^2$",
"$1.5\\times10^6$",
"$1.5\\times10^4$"
],
"answer": 3,
"why": "$780\\ \\mathrm{nm}/0.0529\\ \\mathrm{nm}=1.5\\times10^4$. This is why the dipole approximation works: $ka_0=2\\pi a_0/\\lambda=4\\times10^{-4}$. $2.3\\times10^3$ divides by $2\\pi$.",
"zh": "$\\lambda/a_0\\approx1.5\\times10^4$，故偶极近似成立。"
},
{
"id": "A2-039",
"lec": "A2",
"type": "unit",
"level": 3,
"q": "To stop a $^{87}$Rb atom at $300$ m/s with photon recoils of $5.9$ mm/s each, the number of absorbed photons is about",
"choices": [
"$8\\times10^3$",
"$5\\times10^2$",
"$5\\times10^6$",
"$5\\times10^4$"
],
"answer": 3,
"why": "$300/0.0059=5.1\\times10^4$ photons. At a scattering rate $\\sim10^7\\ \\mathrm{s^{-1}}$ (set by $\\Gamma$) this takes $\\sim5$ ms.",
"zh": "$N=v/v_{\\rm rec}\\approx5\\times10^4$ 次散射。"
},
{
"id": "A2-040",
"lec": "A2",
"type": "unit",
"level": 3,
"q": "The Rb fine-structure splitting $7.1$ THz ($h\\nu$) expressed as a temperature $h\\nu/k_B$ is about",
"choices": [
"$340\\ \\mathrm{K}$",
"$54\\ \\mathrm{K}$",
"$3400\\ \\mathrm{K}$",
"$7\\ \\mathrm{K}$"
],
"answer": 0,
"why": "$7.1\\ \\mathrm{THz}/20.8\\ \\mathrm{GHz/K}=341$ K, i.e. $\\sim k_B\\times300$ K: fine structure is thermally accessible. $54$ K divides by $2\\pi$.",
"zh": "精细结构 $7.1\\ \\mathrm{THz}\\to340\\ \\mathrm{K}$。"
},
{
"id": "A2-041",
"lec": "A2",
"type": "unit",
"level": 2,
"q": "A radial trap frequency of $\\omega=2\\pi\\times100$ Hz gives a quantum $\\hbar\\omega$ in temperature units of about",
"choices": [
"$0.76\\ \\mathrm{nK}$",
"$30\\ \\mathrm{nK}$",
"$480\\ \\mathrm{nK}$",
"$4.8\\ \\mathrm{nK}$"
],
"answer": 3,
"why": "$\\hbar\\omega=h\\times100$ Hz $=k_B\\times4.8$ nK. $0.76$ nK uses $\\omega=100\\ \\mathrm{s^{-1}}$; $30$ nK multiplies by $2\\pi$.",
"zh": "$\\hbar\\omega=h\\times100\\ \\mathrm{Hz}=k_B\\times4.8\\ \\mathrm{nK}$。"
},
{
"id": "A2-042",
"lec": "A2",
"type": "unit",
"level": 3,
"q": "A Rb lattice depth is $V_0=k_B\\times100\\ \\mu$K and $E_R=k_B\\times0.18\\ \\mu$K (780 nm). In recoil units, $V_0/E_R$ is about",
"choices": [
"$3500$",
"$550$",
"$55$",
"$5500$"
],
"answer": 1,
"why": "$100/0.18=555$. Lattice depths are quoted in $E_R$; $3500$ multiplies by an extra $2\\pi$.",
"zh": "晶格深度 $V_0/E_R\\approx550$。"
},
{
"id": "A2-043",
"lec": "A2",
"type": "unit",
"level": 2,
"q": "The de Broglie wavelength $h/mv$ of the $1s$ electron in hydrogen ($v=\\alpha c$) is about",
"choices": [
"$0.053\\ \\mathrm{nm}$",
"$3.3\\ \\mathrm{nm}$",
"$0.0053\\ \\mathrm{nm}$",
"$0.33\\ \\mathrm{nm}$"
],
"answer": 3,
"why": "$\\lambda=h/(m_e\\alpha c)=2\\pi\\hbar/(m_e\\alpha c)=2\\pi a_0=0.33$ nm: one wavelength fits into the circumference of the Bohr orbit. $a_0$ itself is $\\lambda/2\\pi$.",
"zh": "$\\lambda_{\\rm dB}=2\\pi a_0=0.33\\ \\mathrm{nm}$（轨道周长）。"
},
{
"id": "A2-044",
"lec": "A2",
"type": "unit",
"level": 2,
"q": "The Rb D2 natural linewidth is quoted as $\\Gamma/2\\pi=6.07$ MHz. Expressed as the decay rate $\\Gamma$ in $\\mathrm{s^{-1}}$ this is",
"choices": [
"$3.8\\times10^{7}\\ \\mathrm{s^{-1}}$",
"$6.1\\times10^{6}\\ \\mathrm{s^{-1}}$",
"$9.7\\times10^{5}\\ \\mathrm{s^{-1}}$",
"$2.4\\times10^{8}\\ \\mathrm{s^{-1}}$"
],
"answer": 0,
"why": "$\\Gamma=2\\pi\\times6.07\\times10^6=3.8\\times10^7\\ \\mathrm{s^{-1}}$. Spectroscopists quote $\\Gamma/2\\pi$ in Hz because it is the width of the line in frequency; $\\Gamma$ itself is the rate.",
"zh": "$\\Gamma=2\\pi\\times6.07\\ \\mathrm{MHz}=3.8\\times10^7\\ \\mathrm{s^{-1}}$。"
}
];
window.LECTURES = [{"id": "L01", "title": "Matter waves in potentials"}, {"id": "L02", "title": "Harmonic oscillator"}, {"id": "L03", "title": "Angular momentum"}, {"id": "L04", "title": "Addition of angular momenta"}, {"id": "L05", "title": "Two-level systems, hydrogen"}, {"id": "L06", "title": "Approximation methods"}, {"id": "L07", "title": "Dirac equation"}, {"id": "L08", "title": "Fine structure"}, {"id": "L09", "title": "Hyperfine structure"}, {"id": "L10", "title": "Zeeman effect"}, {"id": "L11", "title": "Stark effect, DC/AC"}, {"id": "L12", "title": "Semiclassical atom-light, light forces"}, {"id": "L13", "title": "Quantum atom-light, Lamb shift"}, {"id": "L14", "title": "Selection rules, laser cooling 1"}, {"id": "L15", "title": "Laser cooling 2, trapping"}, {"id": "L16", "title": "Alkali atoms, central field"}, {"id": "L17", "title": "Two-electron atoms"}, {"id": "L18", "title": "Born-Oppenheimer, molecules 1"}, {"id": "L19", "title": "Molecules 2: multi-electron"}, {"id": "L20", "title": "Vibration & rotation"}, {"id": "L21", "title": "Scattering, partial waves"}, {"id": "L22", "title": "Low-energy scattering, tuning"}, {"id": "L23", "title": "Qubits and gates"}, {"id": "L24", "title": "AMO quantum platforms"}, {"id": "A1", "title": "Series & approximation toolkit"}, {"id": "A2", "title": "Units & orders of magnitude"}];
