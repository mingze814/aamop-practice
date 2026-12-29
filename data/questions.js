window.QUESTIONS = [
{
"id": "L01-001",
"lec": "L01",
"type": "calc",
"level": 1,
"q": "If each beam has intensity $I_1$, what is the intensity of the standing wave $I(x)$?",
"choices": [
"$I(x)=4I_1\\cos^2(k_Lx)$",
"$I(x)=I_1\\cos^2(2k_Lx)$",
"$I(x)=2I_1\\cos^2(k_Lx)$",
"$I(x)=2I_1$, uniform",
"$I(x)=I_1\\cos(k_Lx)$"
],
"answer": 0,
"why": "Fields add, $E_0\\cos(k_Lx-\\omega t)+E_0\\cos(k_Lx+\\omega t)=2E_0\\cos(k_Lx)\\cos\\omega t$, so the amplitude doubles and the peak intensity is $4I_1$ (the average over $x$ is $2I_1$, option D). (B) has the wrong period, (D) forgets interference.",
"t": "Force of a standing-wave dipole potential · Peak intensity of the lattice",
"s": "Two counter-propagating, equally polarised beams at $\\lambda_L=1064$ nm (take $\\lambda_L\\approx1\\ \\mu$m) form a standing wave. For\n${}^{39}$K atoms the dipole potential is $V(x)=V_0\\cos^2(k_Lx)$ with depth $\\abs{V_0}=k_B\\times200$ µK.\nUse $k_B\\approx1.4\\times10^{-23}$ J/K and $m\\approx6.5\\times10^{-26}$ kg.",
"src": "mw-standing-wave-force#0"
},
{
"id": "L01-002",
"lec": "L01",
"type": "concept",
"level": 1,
"q": "For the potential and energy shown, how does an eigenfunction on the right side compare with the left side?",
"choices": [
"shorter wavelength and smaller amplitude",
"the same wavelength and amplitude",
"longer wavelength and smaller amplitude",
"shorter wavelength and larger amplitude",
"longer wavelength and larger amplitude"
],
"answer": 4,
"why": "$k(x)=\\sqrt{2m(E-V)}/\\hbar$ decreases, so $\\lambda$ grows. WKB: $\\abs\\psi^2\\propto1/k\\propto1/v$, so the particle is found more often where it is slow, which means a larger amplitude. (C) forgets the WKB amplitude; (A)/(D) have the wrong wavelength trend.",
"t": "Which wavefunction sketch can be an eigenstate? · Read local wavelength and amplitude",
"s": "Quiz Q1–Q3 type: judge a wavefunction $\\psi(x)$ for a given potential $V(x)$ and energy $E$. Decide from the rules alone (no calculation).",
"src": "mw-sketch-rules#0",
"fig": [
{
"f": "quiz_ramp_potential.svg",
"w": 287,
"h": 162
}
]
},
{
"id": "L01-003",
"lec": "L01",
"type": "concept",
"level": 1,
"q": "In a region where $V>E$ (finite), what does a valid $\\psi$ look like?",
"choices": [
"It is a combination of $\\ee^{\\pm\\kappa x}$, curving away from the axis",
"It is exactly zero",
"It is a straight line",
"It oscillates with a longer wavelength",
"It is a combination of $\\ee^{\\pm\\ii\\kappa x}$ with an imaginary wave number"
],
"answer": 0,
"why": "$\\psi''=\\kappa^2\\psi$ with $\\kappa^2>0$, so $\\psi''$ has the sign of $\\psi$ and the curve bends away from the axis. (D) is the allowed region, (B) is only true at an infinite wall, (C) needs $\\psi''=0$, (E) is the same as oscillation.",
"t": "Which wavefunction sketch can be an eigenstate? · Classify the forbidden region",
"s": "Quiz Q1–Q3 type: judge a wavefunction $\\psi(x)$ for a given potential $V(x)$ and energy $E$. Decide from the rules alone (no calculation).",
"src": "mw-sketch-rules#1"
},
{
"id": "L01-004",
"lec": "L01",
"type": "concept",
"level": 1,
"q": "Which feature makes a sketch impossible as a bound energy eigenstate?",
"choices": [
"A function that grows towards $x\\to\\infty$ in a bound state",
"Different wavelengths on the two sides of a potential step",
"More nodes for a state with higher energy",
"A nonzero tail inside a finite barrier",
"A larger amplitude where the particle is slow"
],
"answer": 0,
"why": "A bound state must be normalisable. (D) is tunnelling, (B) is expected since $k$ depends on $V$, (C) is the node theorem, (E) is the WKB amplitude.",
"t": "Which wavefunction sketch can be an eigenstate? · Reject the impossible feature",
"s": "Quiz Q1–Q3 type: judge a wavefunction $\\psi(x)$ for a given potential $V(x)$ and energy $E$. Decide from the rules alone (no calculation).",
"src": "mw-sketch-rules#2"
},
{
"id": "L01-005",
"lec": "L01",
"type": "concept",
"level": 1,
"q": "For a symmetric well, what are the nodes and the parity of the third excited state?",
"choices": [
"4 nodes, odd parity",
"3 nodes, even parity",
"3 nodes, odd parity",
"2 nodes, even parity",
"4 nodes, even parity"
],
"answer": 2,
"why": "The $n$-th state ($n=0,1,\\dots$) has $n$ nodes and parity $(-1)^n$, and the third excited state is $n=3$. (E) and (A) count the states from 1 instead of 0; (B) and (D) get the parity wrong.",
"t": "Which wavefunction sketch can be an eigenstate? · Count nodes and parity",
"s": "Quiz Q1–Q3 type: judge a wavefunction $\\psi(x)$ for a given potential $V(x)$ and energy $E$. Decide from the rules alone (no calculation).",
"src": "mw-sketch-rules#4"
},
{
"id": "L01-006",
"lec": "L01",
"type": "calc",
"level": 2,
"q": "Which velocity enters $\\lambda_{\\rm dB}$ and which enters the coherence length $\\ell_c$?",
"choices": [
"$\\lambda_{\\rm dB}$ uses a typical speed ($v_{\\rm rms}$); $\\ell_c$ uses the 1D spread $\\sigma_v=\\sqrt{k_BT/m}$",
"$\\lambda_{\\rm dB}$ uses $\\sigma_v=\\sqrt{k_BT/m}$; $\\ell_c$ uses $v_{\\rm rms}$",
"Both use $v_{\\rm rms}=\\sqrt{3k_BT/m}$",
"Both use the 1D spread $\\sigma_v$",
"$\\lambda_{\\rm dB}$ uses $v_{\\rm rms}$; $\\ell_c$ uses $\\sqrt{3}\\,v_{\\rm rms}$"
],
"answer": 0,
"why": "$\\ell_c=2\\pi/\\sigma_k=h/(m\\sigma_v)$ is set by the **spread** of wave numbers, not by their mean. (C) and (D) ignore this distinction, (B) swaps the roles, (E) has a spurious $\\sqrt3$.",
"t": "Thermal caesium beam — λ_dB and coherence length · Choose the two velocities",
"s": "An effusive ${}^{133}$Cs oven runs at $T=400$ K. Take the typical velocity of the beam to be $v_{\\rm rms}$.\nUse $k_B\\approx1.4\\times10^{-23}$ J/K, $m\\approx2.2\\times10^{-25}$ kg and $h\\approx6.6\\times10^{-34}$ J s.",
"src": "mw-thermal-coherence#0"
},
{
"id": "L01-007",
"lec": "L01",
"type": "calc",
"level": 2,
"q": "A velocity selector reduces the spread to $\\sigma_v/\\bar v=5\\,\\%$. What happens?",
"choices": [
"$\\lambda_{\\rm dB}$ becomes 20 times longer",
"$\\ell_c\\approx20\\,\\lambda_{\\rm dB}$, so more diffraction orders become visible and the peaks sharpen",
"Nothing changes, since $\\ell_c$ depends only on $T$",
"$\\ell_c$ shrinks to $\\lambda_{\\rm dB}/20$",
"The beam intensity increases by a factor of 20"
],
"answer": 1,
"why": "$\\ell_c/\\lambda_{\\rm dB}=\\bar v/\\sigma_v=20$. $\\lambda_{\\rm dB}$ is set by $\\bar v$, which the selector hardly changes, and a selector removes atoms, so the intensity drops, not rises.",
"t": "Thermal caesium beam — λ_dB and coherence length · Interpret velocity selection",
"s": "An effusive ${}^{133}$Cs oven runs at $T=400$ K. Take the typical velocity of the beam to be $v_{\\rm rms}$.\nUse $k_B\\approx1.4\\times10^{-23}$ J/K, $m\\approx2.2\\times10^{-25}$ kg and $h\\approx6.6\\times10^{-34}$ J s.",
"src": "mw-thermal-coherence#5"
},
{
"id": "L01-008",
"lec": "L01",
"type": "calc",
"level": 2,
"q": "What does $E_R\\tau/\\hbar\\ll1$ guarantee physically?",
"choices": [
"The light is far detuned",
"The atom does not move transversely by a sizeable fraction of a grating period during the crossing",
"The beam is coherent",
"The potential is deeper than the recoil energy",
"The atoms do not absorb photons"
],
"answer": 1,
"why": "A transverse kick $2\\hbar k_L$ over $\\tau$ moves the atom by $\\sim2\\hbar k_L\\tau/m$, which relative to the period $\\lambda_L/2$ is $\\sim E_R\\tau/\\hbar$. Then the grating acts as a thin phase mask. (A), (C), (E) are separate conditions.",
"t": "Phase grating and the Raman–Nath condition (sodium) · Interpret the condition",
"s": "A ${}^{23}$Na beam with speed $v=800$ m/s crosses a standing wave at $\\lambda_L=589$ nm. The potential is\nweak, $\\abs V\\ll E=\\frac12mv^2$. Use $h/u\\approx4\\times10^{-7}\\ \\mathrm{m^2/s}$.",
"src": "mw-raman-nath#4"
},
{
"id": "L01-009",
"lec": "L01",
"type": "calc",
"level": 2,
"q": "What are the populations $P_n$ and the angles $\\theta_n$ of the diffraction peaks?",
"choices": [
"$P_n=J_n(\\beta_0)$, $\\theta_n=n k_L/k_m$",
"$P_n=J_n^2(\\beta_0)$, $\\theta_n=2nk_L/k_m$",
"$P_n=J_n^2(\\beta_0)$, $\\theta_n=nk_L/k_m$",
"$P_n=J_0(n\\beta_0)^2$, $\\theta_n=2nk_L/k_m$",
"$P_n=\\ee^{-n\\beta_0}$, $\\theta_n=2nk_L/k_m$"
],
"answer": 1,
"why": "Order $n$ carries momentum $2n\\hbar k_L$, so $\\theta_n=2nk_L/k_m$ and $P_n=\\abs{J_n(\\beta_0)}^2$ with $\\sum_nJ_n^2=1$. (A) forgets the square, (C) forgets that the grating period is $\\lambda_L/2$.",
"t": "From phase grating to Bessel orders · Weights and angles",
"s": "After the thin grating, $\\psi_s(x)=\\psi_0\\ee^{-\\ii\\beta_0}\\ee^{-\\ii\\beta_0\\cos(2k_Lx)}$ with\n$\\beta_0=V_0\\tau/2\\hbar$. Later, use $V_0=k_B\\times100$ µK and $\\hbar/k_B\\approx7.6\\ \\mu\\mathrm K\\cdot\\mu\\mathrm s$.",
"src": "mw-phase-grating-orders#1"
},
{
"id": "L01-010",
"lec": "L01",
"type": "calc",
"level": 2,
"q": "Which statement about the diffraction pattern is FALSE?",
"choices": [
"Odd multiples of $\\hbar k_L$ appear at large $\\beta_0$",
"Order $n$ carries transverse momentum $2n\\hbar k_L$",
"$P_{-n}=P_n$",
"Roughly $2\\beta_0+1$ orders are populated",
"$\\sum_nP_n=1$"
],
"answer": 0,
"why": "$J_{-n}=(-1)^nJ_n$ gives a symmetric pattern, and the number of orders grows $\\sim2\\beta_0$. Odd multiples of $\\hbar k_L$ need spontaneous emission (one recoil), not the coherent process.",
"t": "From phase grating to Bessel orders · Check symmetry and momentum",
"s": "After the thin grating, $\\psi_s(x)=\\psi_0\\ee^{-\\ii\\beta_0}\\ee^{-\\ii\\beta_0\\cos(2k_Lx)}$ with\n$\\beta_0=V_0\\tau/2\\hbar$. Later, use $V_0=k_B\\times100$ µK and $\\hbar/k_B\\approx7.6\\ \\mu\\mathrm K\\cdot\\mu\\mathrm s$.",
"src": "mw-phase-grating-orders#4"
},
{
"id": "L01-011",
"lec": "L01",
"type": "quiz",
"level": 1,
"q": "Which sketch can be the eigenstate of energy $E_{(a)}$?",
"choices": [
"Sketch iv",
"Sketch viii",
"Sketch v",
"Sketch iii",
"Sketch ii"
],
"answer": 2,
"why": "The line $E_{(a)}$ lies above $V$ only in III, so there must be one nodeless hump there with exponential tails in II and IV: sketch v. Sketch viii cuts off to zero at $a_2,a_3$ as if those steps were infinite walls; iii, iv and ii oscillate in regions where $E<V$.",
"t": "Quiz 1 · Q1 — eigenstate of the lowest energy $E_{(a)}$ · Which sketch for $E_{(a)}$?",
"s": "The figure shows a stepped potential $V(x)$ (thick line; the vertical arrows are infinitely high walls), five regions I–V and three energies.",
"src": "qz1-q1-matterwave-a#0",
"fig": [
{
"f": "quiz_well_potential.svg",
"w": 365,
"h": 261
},
{
"f": "quiz_well_candidates.svg",
"w": 365,
"h": 388
}
]
},
{
"id": "L01-012",
"lec": "L01",
"type": "quiz",
"level": 1,
"q": "Which matching condition holds at the finite step at $a_2$?",
"choices": [
"Only $\\psi$ is continuous, $\\psi'$ jumps",
"$\\psi$ and $\\psi'$ are continuous, $\\psi''$ jumps",
"Neither is continuous because $V$ jumps",
"$\\psi$, $\\psi'$ and $\\psi''$ are all continuous",
"$\\psi'$ is continuous, $\\psi$ jumps"
],
"answer": 1,
"why": "Schrödinger: $\\psi''=\\frac{2m}{\\hbar^2}(V-E)\\psi$. A finite jump in $V$ is a finite jump in $\\psi''$, so $\\psi$ and $\\psi'$ stay continuous. A jump in $\\psi'$ or $\\psi$ would require an infinite $\\psi''$ (a delta potential or an infinite wall).",
"t": "Quiz 1 · Q1 — eigenstate of the lowest energy $E_{(a)}$ · Continuity at a finite step",
"s": "The figure shows a stepped potential $V(x)$ (thick line; the vertical arrows are infinitely high walls), five regions I–V and three energies.",
"src": "qz1-q1-matterwave-a#1",
"fig": [
{
"f": "quiz_well_potential.svg",
"w": 365,
"h": 261
}
]
},
{
"id": "L01-013",
"lec": "L01",
"type": "quiz",
"level": 1,
"q": "How does the decay constant $\\kappa=\\sqrt{2m(V-E)}/\\hbar$ in region II compare for $E_{(a)}$ and $E_{(b)}$?",
"choices": [
"$\\kappa$ is larger for $E_{(b)}$ because the particle has more energy",
"$\\kappa$ is the same, it depends only on $V_{II}$",
"$\\kappa$ is imaginary for $E_{(a)}$ and real for $E_{(b)}$",
"$\\kappa$ vanishes for $E_{(a)}$ since the state is the lowest one",
"$\\kappa$ is larger for $E_{(a)}$ because $V_{II}-E$ is larger"
],
"answer": 4,
"why": "The depth below the barrier is $V_{II}-E$: the lower the energy, the steeper the exponential, $\\psi\\propto\\ee^{-\\kappa|x|}$. $\\kappa$ is real for both because both are below $V_{II}$ (an imaginary $\\kappa$ means oscillation, i.e. $E>V$).",
"t": "Quiz 1 · Q1 — eigenstate of the lowest energy $E_{(a)}$ · Decay constant in II",
"s": "The figure shows a stepped potential $V(x)$ (thick line; the vertical arrows are infinitely high walls), five regions I–V and three energies.",
"src": "qz1-q1-matterwave-a#2",
"fig": [
{
"f": "quiz_well_potential.svg",
"w": 365,
"h": 261
}
]
},
{
"id": "L01-014",
"lec": "L01",
"type": "quiz",
"level": 1,
"q": "Which sketch can be the eigenstate of energy $E_{(b)}$?",
"choices": [
"Sketch iv",
"Sketch iii",
"Sketch vi",
"Sketch vii",
"Sketch v"
],
"answer": 0,
"why": "$E_{(b)}$ is below the step in II but above those in III and IV: exponential in II, oscillation in III and IV with the longer wavelength (and larger amplitude) in IV, zero at both walls: sketch iv. iii has II and IV interchanged, vi oscillates in II, vii leaks through the infinite walls, v decays in IV although $E>V$ there.",
"t": "Quiz 1 · Q2 — eigenstate of the intermediate energy $E_{(b)}$ · Which sketch for $E_{(b)}$?",
"s": "The figure shows a stepped potential $V(x)$ (thick line; the vertical arrows are infinitely high walls), five regions I–V and three energies.",
"src": "qz1-q2-matterwave-b#0",
"fig": [
{
"f": "quiz_well_potential.svg",
"w": 365,
"h": 261
},
{
"f": "quiz_well_candidates.svg",
"w": 365,
"h": 388
}
]
},
{
"id": "L01-015",
"lec": "L01",
"type": "quiz",
"level": 1,
"q": "The infinite wall at $a_4$ is replaced by a finite step with $V>E_{(b)}$. What happens to the value of $\\psi$ at $a_4$?",
"choices": [
"It jumps to a value fixed by the amplitude in III",
"It stays exactly zero",
"It becomes non-zero and continues as an evanescent tail",
"It diverges, because the wall is lower",
"It becomes zero in the derivative but not in the function"
],
"answer": 2,
"why": "$\\psi=0$ is the boundary condition of an infinite wall only. At a finite step, $\\psi$ and $\\psi'$ are continuous and the wave leaks into the barrier as $\\ee^{-\\kappa x}$. It never jumps and does not diverge.",
"t": "Quiz 1 · Q2 — eigenstate of the intermediate energy $E_{(b)}$ · Wall at $a_4$ removed",
"s": "The figure shows a stepped potential $V(x)$ (thick line; the vertical arrows are infinitely high walls), five regions I–V and three energies.",
"src": "qz1-q2-matterwave-b#2",
"fig": [
{
"f": "quiz_well_potential.svg",
"w": 365,
"h": 261
}
]
},
{
"id": "L01-016",
"lec": "L01",
"type": "quiz",
"level": 1,
"q": "Why is the amplitude of the $E_{(b)}$ eigenfunction larger in IV than in III?",
"choices": [
"The kinetic energy $E-V_{IV}$ is smaller there, so $|\\psi|^2\\propto1/k$ is larger",
"The infinite wall at $a_4$ reflects more strongly than the step at $a_2$",
"Continuity of $\\psi'$ forces a larger amplitude in the region of higher potential",
"IV is classically forbidden, so the probability piles up",
"The normalisation fixes equal probability in every region"
],
"answer": 0,
"why": "WKB: $|\\psi|^2\\propto1/k(x)$, the particle spends more time where it is slow. IV is allowed (not forbidden), and the wall only fixes the node at $a_4$, not the amplitude. Equal probability per region is not required by normalisation.",
"t": "Quiz 1 · Q2 — eigenstate of the intermediate energy $E_{(b)}$ · Amplitude IV versus III",
"s": "The figure shows a stepped potential $V(x)$ (thick line; the vertical arrows are infinitely high walls), five regions I–V and three energies.",
"src": "qz1-q2-matterwave-b#3",
"fig": [
{
"f": "quiz_well_potential.svg",
"w": 365,
"h": 261
}
]
},
{
"id": "L01-017",
"lec": "L01",
"type": "quiz",
"level": 1,
"q": "Which sketch can be the eigenstate of energy $E_{(c)}$?",
"choices": [
"Sketch i",
"Sketch vii",
"Sketch ix",
"Sketch vi",
"Sketch ii"
],
"answer": 4,
"why": "$E_{(c)}$ is above every step, so $\\psi$ oscillates everywhere, with wavelength II > IV > III (kinetic energy $E-V$) and zeros at the walls: sketch ii. i has a kink at $a_2$ ($\\psi^\\prime$ jumps), vii penetrates the infinite walls, vi and ix have the same wavelength in III and IV although $V$ differs there.",
"t": "Quiz 1 · Q3 — eigenstate of the highest energy $E_{(c)}$ · Which sketch for $E_{(c)}$?",
"s": "The figure shows a stepped potential $V(x)$ (thick line; the vertical arrows are infinitely high walls), five regions I–V and three energies.",
"src": "qz1-q3-matterwave-c#0",
"fig": [
{
"f": "quiz_well_potential.svg",
"w": 365,
"h": 261
},
{
"f": "quiz_well_candidates.svg",
"w": 365,
"h": 388
}
]
},
{
"id": "L01-018",
"lec": "L01",
"type": "quiz",
"level": 1,
"q": "For $E_{(c)}$, which ordering of the local wavelengths is correct?",
"choices": [
"$\\lambda_{II}<\\lambda_{IV}<\\lambda_{III}$",
"$\\lambda_{II}<\\lambda_{III}<\\lambda_{IV}$",
"$\\lambda_{III}<\\lambda_{II}<\\lambda_{IV}$",
"$\\lambda_{III}<\\lambda_{IV}<\\lambda_{II}$",
"$\\lambda_{II}=\\lambda_{III}=\\lambda_{IV}$"
],
"answer": 3,
"why": "$\\lambda=h/\\sqrt{2m(E-V)}$ and $V_{III}=0<V_{IV}<V_{II}$, so the kinetic energy decreases III → IV → II and the wavelength increases in the same order. Equal wavelengths would mean a constant potential.",
"t": "Quiz 1 · Q3 — eigenstate of the highest energy $E_{(c)}$ · Wavelength ordering",
"s": "The figure shows a stepped potential $V(x)$ (thick line; the vertical arrows are infinitely high walls), five regions I–V and three energies.",
"src": "qz1-q3-matterwave-c#1",
"fig": [
{
"f": "quiz_well_potential.svg",
"w": 365,
"h": 261
}
]
},
{
"id": "L01-019",
"lec": "L01",
"type": "concept",
"level": 2,
"q": "From which side are the particles sent in?",
"choices": [
"From region R",
"From both sides with equal amplitude",
"It cannot be decided from $|\\psi|^2$",
"From neither side: it is a bound state",
"From region L"
],
"answer": 4,
"why": "Interference (ripples) needs an incident plus a reflected wave: that is region L. Region R has constant $|\\psi|^2$, a single outgoing wave. With equal beams from both sides there would be ripples on both.",
"t": "Read a scattering state at a step · Side of incidence",
"s": "Particles of energy $E$ meet a potential step at $x=0$: $V=0$ in region L, $V=V_0$ in region R. The figure shows $|\\psi|^2$ of the stationary scattering state.",
"src": "fig-scatter-density#0",
"fig": [
{
"f": "quiz_scatter_density.svg",
"w": 338,
"h": 204
}
]
},
{
"id": "L01-020",
"lec": "L01",
"type": "concept",
"level": 2,
"q": "What is special about the width at the first maximum $T=1$?",
"choices": [
"$a$ is half a wavelength inside the barrier",
"$a$ is half of the incident wavelength",
"$a$ is a quarter of the wavelength inside the barrier",
"$a$ equals the tunnelling length $1/\\kappa$",
"$a$ is two wavelengths inside the barrier"
],
"answer": 0,
"why": "$T=1$ when $k'a=n\\pi$, $k'=\\sqrt{2m(E-V_0)}/\\hbar$: the reflections from both edges cancel, first at $a=\\lambda'/2$. The incident wavelength is shorter and irrelevant; there is no $\\kappa$ above the barrier.",
"t": "Transmission resonances of a barrier · Condition for full transmission",
"s": "Particles of mass $m$ and energy $E$ cross a rectangular barrier of height $V_0$ and width $a$. The figure shows the transmission probability $T(E)$.",
"src": "fig-transmission-resonances#0",
"fig": [
{
"f": "quiz_transmission.svg",
"w": 338,
"h": 213
}
]
},
{
"id": "L01-021",
"lec": "L01",
"type": "concept",
"level": 2,
"q": "Three barriers of equal height have different widths. Which curve belongs to the widest one?",
"choices": [
"Curve 1",
"Curve 2",
"It cannot be told from $T(E)$",
"Curves 1 and 2 (they have the same width)",
"Curve 3"
],
"answer": 4,
"why": "The widest barrier suppresses tunnelling ($E<V_0$) most strongly and has the most closely spaced resonances: curve 3. Curve 2, large $T$ below $V_0$, is the thinnest.",
"t": "Transmission resonances of a barrier · Compare widths",
"s": "Particles of mass $m$ and energy $E$ cross a rectangular barrier of height $V_0$ and width $a$. The figure shows the transmission probability $T(E)$.",
"src": "fig-transmission-resonances#2",
"fig": [
{
"f": "quiz_transmission.svg",
"w": 338,
"h": 213
},
{
"f": "quiz_transmission_widths.svg",
"w": 338,
"h": 233
}
]
},
{
"id": "L01-022",
"lec": "L01",
"type": "concept",
"level": 2,
"q": "Which pattern comes from a thermal beam without velocity selection?",
"choices": [
"Pattern 1",
"Pattern 3",
"Patterns 1 and 3",
"Pattern 4",
"Pattern 2"
],
"answer": 4,
"why": "The peak position is $\\propto n/v$: a spread of velocities smears the side orders into broad wings, while the zeroth order stays sharp (pattern 2).",
"t": "Matter-wave diffraction patterns · Thermal beam",
"s": "An atomic beam crosses a thin standing-wave light grating that imprints the phase $\\beta\\cos(2k_Lx)$. The figure shows the signal on a distant detector for four experimental settings (same atomic species and laser wavelength).",
"src": "fig-diffraction-beams#0",
"fig": [
{
"f": "quiz_diffraction_panels.svg",
"w": 339,
"h": 281
}
]
},
{
"id": "L01-023",
"lec": "L01",
"type": "concept",
"level": 2,
"q": "Pattern 1 is taken with velocity $v$. Which pattern results at $v/2$ with the same light?",
"choices": [
"Pattern 2",
"Pattern 3",
"Pattern 1, the velocity drops out",
"Pattern 4",
"A pattern with half the peak spacing of pattern 1"
],
"answer": 3,
"why": "Half the velocity doubles both the interaction time ($\\beta\\propto d/v$) and the deflection per order ($\\propto1/v$): more orders and twice the spacing, pattern 4. Pattern 3 has a larger $\\beta$ but the old spacing.",
"t": "Matter-wave diffraction patterns · Slower atoms",
"s": "An atomic beam crosses a thin standing-wave light grating that imprints the phase $\\beta\\cos(2k_Lx)$. The figure shows the signal on a distant detector for four experimental settings (same atomic species and laser wavelength).",
"src": "fig-diffraction-beams#2",
"fig": [
{
"f": "quiz_diffraction_panels.svg",
"w": 339,
"h": 281
}
]
},
{
"id": "L02-001",
"lec": "L02",
"type": "estimate",
"level": 1,
"q": "How does the width of a coherent state change during the oscillation?",
"choices": [
"It stays $\\sqrt{\\hbar/2m\\omega}$ at all times; only the centre moves on the classical trajectory",
"It breathes at $2\\omega$",
"It spreads like a free Gaussian, $\\propto t$",
"It shrinks to zero at the turning points",
"It grows by a factor $\\sqrt2$ each period"
],
"answer": 0,
"why": "A coherent state is a displaced ground state, so the packet never spreads. (B) is what a squeezed (mismatched) Gaussian does, (C) holds only without the trap.",
"t": "Coherent-state width — tweezer atom vs pendulum · Interpret the time dependence",
"s": "An atom of mass number $A=87$ sits in an optical tweezer with trap frequency $\\omega/2\\pi=50$ kHz and\nis prepared in a coherent state. Use $\\hbar/u\\approx6\\times10^{-8}\\ \\mathrm{m^2/s}$.",
"src": "ho-coherent-width#2"
},
{
"id": "L02-002",
"lec": "L02",
"type": "estimate",
"level": 1,
"q": "By what factor does $\\sigma_x$ change if the trap frequency is increased by a factor of 4?",
"choices": [
"It shrinks by 2",
"It is unchanged",
"It shrinks by 4",
"It grows by 4",
"It shrinks by 16"
],
"answer": 0,
"why": "$\\sigma_x\\propto\\omega^{-1/2}$, so a factor 4 in $\\omega$ gives a factor 2 in $\\sigma_x$. (C) forgets the square root, (E) squares instead.",
"t": "Coherent-state width — tweezer atom vs pendulum · Scaling with trap frequency",
"s": "An atom of mass number $A=87$ sits in an optical tweezer with trap frequency $\\omega/2\\pi=50$ kHz and\nis prepared in a coherent state. Use $\\hbar/u\\approx6\\times10^{-8}\\ \\mathrm{m^2/s}$.",
"src": "ho-coherent-width#3"
},
{
"id": "L02-003",
"lec": "L02",
"type": "concept",
"level": 1,
"q": "Which of these matrix elements of the oscillator vanishes by parity?",
"choices": [
"$\\mel{n}{x^2}{n+1}$",
"$\\mel{0}{x^3}{3}$",
"$\\mel{n}{x}{n+1}$",
"$\\mel{n}{p}{n-1}$",
"$\\mel{0}{x^2}{2}$"
],
"answer": 0,
"why": "An odd operator ($x$, $p$, $x^3$) connects only states of opposite parity; an even one ($x^2$) only states of equal parity. So $\\mel{n}{x^2}{n+1}=0$, while $\\mel{0}{x^3}{3}\\neq0$ because $x^3$ contains $\\op a^{\\dagger3}$ and $\\mel{0}{x^2}{2}\\neq0$.",
"t": "Node theorem and parity without computation · Apply a parity selection rule",
"s": "Quiz Q10–Q12 type. Answer from general theorems only.",
"src": "ho-nodes-parity#2"
},
{
"id": "L02-004",
"lec": "L02",
"type": "concept",
"level": 1,
"q": "In a symmetric double well with a high barrier, what are the two lowest states?",
"choices": [
"Both even, nearly degenerate",
"Even (no node) and odd (one node at the barrier), nearly degenerate",
"Exactly degenerate",
"Both odd, one on each side",
"Even with two nodes and odd with none"
],
"answer": 1,
"why": "1D bound states are never degenerate (C is wrong); the small splitting is the tunnel coupling. (A) and (D) violate the node theorem, (E) swaps the node counts.",
"t": "Node theorem and parity without computation · Compare the double-well doublet",
"s": "Quiz Q10–Q12 type. Answer from general theorems only.",
"src": "ho-nodes-parity#3"
},
{
"id": "L02-005",
"lec": "L02",
"type": "calc",
"level": 1,
"q": "For $B'>0$, which way are the three states pushed?",
"choices": [
"$m_F=+1$ towards $+x$, $m_F=0$ not at all, $m_F=-1$ towards $-x$",
"All towards $-x$",
"$m_F=+1$ towards $-x$, $m_F=0$ not at all, $m_F=-1$ towards $+x$",
"All towards $+x$",
"$m_F=0$ towards $+x$, the others not at all"
],
"answer": 0,
"why": "$F_x=-g_Fm_F\\mu_BB'=+\\frac12m_F\\mu_BB'$ because $g_F<0$. The state $m_F=-1$ is the low-field seeker. (C) is the $g_F>0$ case.",
"t": "Force from a magnetic gradient on Rb F = 1 · Decide the directions",
"s": "${}^{87}$Rb in $F=1$ ($g_F=-\\frac12$) is exposed to $B(x)=B_0+B'x$ (bias $B_0$ keeps the field along one axis)\nwith $B'=10$ G/cm for $t_1=2$ ms. Use $\\mu_B\\approx9.3\\times10^{-24}$ J/T, $m\\approx1.4\\times10^{-25}$ kg,\n$1\\ \\mathrm{G/cm}=10^{-2}$ T/m, $g\\approx10\\ \\mathrm{m/s^2}$.",
"src": "ho-sg-kick#1"
},
{
"id": "L02-006",
"lec": "L02",
"type": "calc",
"level": 2,
"q": "Which expression gives the rms size after free flight, with $\\sigma_0=\\sqrt{\\hbar/2m\\omega}$?",
"choices": [
"$\\sigma_x(t)=\\sigma_0(1+\\omega t)$",
"$\\sigma_x(t)=\\sigma_0\\sqrt{1+\\omega t}$",
"$\\sigma_x(t)=\\sigma_0\\ee^{\\omega t}$",
"$\\sigma_x(t)=\\sigma_0\\sqrt{1+\\omega^2t^2/2}$",
"$\\sigma_x(t)=\\sigma_0\\sqrt{1+\\omega^2t^2}$"
],
"answer": 4,
"why": "Variances add, $\\sigma_x^2=\\sigma_0^2+(\\sigma_vt)^2$ with $\\sigma_v=\\sigma_0\\omega$ for the oscillator ground state. (A) adds widths instead of variances, (B) and (D) have wrong powers, (C) is an instability, not free flight.",
"t": "Sudden release and ballistic expansion of a trapped Rb atom · Write $\\sigma_x(t)$",
"s": "A ${}^{87}$Rb atom is in the ground state of a 1D harmonic trap with $\\omega/2\\pi=500$ Hz. The trap is\nswitched off in a time much shorter than $1/\\omega$, and the atom flies freely for $t=10$ ms.\nUse $\\hbar/u\\approx6\\times10^{-8}\\ \\mathrm{m^2/s}$ and $\\omega\\approx3\\times10^{3}\\ \\mathrm{s^{-1}}$.",
"src": "ho-virial-release#2"
},
{
"id": "L02-007",
"lec": "L02",
"type": "calc",
"level": 2,
"q": "If the trap were instead ramped down slowly ($\\gg1/\\omega$), the released cloud would …",
"choices": [
"have a smaller momentum width, since $\\sigma_p\\propto\\sqrt\\omega$ follows the trap",
"have a larger momentum width",
"be identical",
"oscillate with the trap frequency",
"be unaffected by the opening of the trap"
],
"answer": 0,
"why": "The atom stays in the instantaneous ground state, so $\\sigma_p=\\sqrt{m\\hbar\\omega(t)/2}$ decreases as the trap opens (adiabatic cooling). (B) is the opposite limit.",
"t": "Sudden release and ballistic expansion of a trapped Rb atom · Check the sudden condition",
"s": "A ${}^{87}$Rb atom is in the ground state of a 1D harmonic trap with $\\omega/2\\pi=500$ Hz. The trap is\nswitched off in a time much shorter than $1/\\omega$, and the atom flies freely for $t=10$ ms.\nUse $\\hbar/u\\approx6\\times10^{-8}\\ \\mathrm{m^2/s}$ and $\\omega\\approx3\\times10^{3}\\ \\mathrm{s^{-1}}$.",
"src": "ho-virial-release#5"
},
{
"id": "L02-008",
"lec": "L02",
"type": "calc",
"level": 2,
"q": "The criterion is \"separation of neighbouring maxima $\\ge2\\times$ width\". Where is it most easily evaluated?",
"choices": [
"In position space at time $t$, which needs $t$",
"At $t=0$, before the release",
"After one full trap period",
"In the energy domain only",
"In momentum (velocity) space, since separation and width both grow $\\propto t$ and $t$ drops out"
],
"answer": 4,
"why": "For $t\\gg1/\\omega$, $\\Delta x=\\Delta v\\,t$ and $\\sigma_x=\\sigma_vt$, so the ratio is $t$-independent. (A) works but needs the unknown $t$.",
"t": "Minimum gradient to resolve three sodium clouds · Where to apply the criterion",
"s": "${}^{23}$Na in $F=1$ ($g_F=-\\frac12$), equally populating $m_F=-1,0,+1$, starts in the ground state of a 1D trap\nwith $\\omega/2\\pi=300$ Hz. The trap is switched off suddenly, and a gradient $B'$ acts for $t_1=3$ ms.\nThe atoms are imaged after a long time of flight ($t\\gg1/\\omega$). Use $m\\approx3.8\\times10^{-26}$ kg, $\\mu_B\\approx9.3\\times10^{-24}$ J/T,\n$\\hbar\\approx10^{-34}$ J s.",
"src": "ho-sg-resolution#0"
},
{
"id": "L02-009",
"lec": "L02",
"type": "calc",
"level": 2,
"q": "How does $B'_{\\min}$ change if the pulse duration $t_1$ is doubled and the trap is made 4 times stiffer?",
"choices": [
"It is unchanged",
"It is multiplied by 2",
"It is multiplied by 4",
"It is divided by 2",
"It is multiplied by 8"
],
"answer": 0,
"why": "$B'_{\\min}\\propto\\sqrt{m\\omega}/t_1$: the factor $\\sqrt4=2$ from the trap is cancelled by the factor $1/2$ from the longer pulse.",
"t": "Minimum gradient to resolve three sodium clouds · Scaling of $B'_{\\min}$",
"s": "${}^{23}$Na in $F=1$ ($g_F=-\\frac12$), equally populating $m_F=-1,0,+1$, starts in the ground state of a 1D trap\nwith $\\omega/2\\pi=300$ Hz. The trap is switched off suddenly, and a gradient $B'$ acts for $t_1=3$ ms.\nThe atoms are imaged after a long time of flight ($t\\gg1/\\omega$). Use $m\\approx3.8\\times10^{-26}$ kg, $\\mu_B\\approx9.3\\times10^{-24}$ J/T,\n$\\hbar\\approx10^{-34}$ J s.",
"src": "ho-sg-resolution#4"
},
{
"id": "L02-010",
"lec": "L02",
"type": "exam",
"level": 3,
"q": "Which sketch shows the density $n(x)$ at $t=0$, $t=1/\\omega$ and $t=10$ ms for $B'>B'_{\\min}$?",
"choices": [
"Sketch 1",
"Sketch 2",
"Sketch 3",
"Sketch 4",
"Sketch 5"
],
"answer": 4,
"why": "Sketch 5: the two spin states (50 % each) start on top of each other, overlap partly at $t=1/\\omega$ and are well separated at 10 ms. 1 never splits, 2 is split already at $t=0$, 3 shifts as one cloud (only one force direction), 4 has widths shrinking in time.",
"t": "Stern–Gerlach separation of a single trapped rubidium atom · Sketch the density",
"s": "A ${}^{87}$Rb atom in $F=1$ ($g_F=-\\frac12$), in an equal mixture of $m_F=+1$ and $m_F=-1$, is cooled to the ground\nstate of a 1D harmonic trap with $\\omega/2\\pi=200$ Hz ($\\omega\\approx1.3\\times10^{3}\\ \\mathrm{s^{-1}}$). At $t=0$ the trap is switched off suddenly and a gradient\n$B'=40$ G/cm is pulsed for $t_1=100$ µs. Treat the pulse as an instantaneous kick at $t=0$. The atom is\nimaged at $t=10$ ms. Constants: $m\\approx1.4\\times10^{-25}$ kg, $\\hbar\\approx10^{-34}$ J s, $\\mu_B\\approx9.3\\times10^{-24}$ J/T, $1\\ \\mathrm{G/cm}=10^{-2}$ T/m.",
"src": "ho-exam-rb-sg#7",
"fig": [
{
"f": "quiz_sg_times.svg",
"w": 335,
"h": 473
}
]
},
{
"id": "L02-011",
"lec": "L02",
"type": "quiz",
"level": 1,
"q": "Which statement on the nodes of bound states of a smooth 1D potential is correct?",
"choices": [
"All bound states have the same number of nodes",
"The number of nodes increases with the energy: the $n$-th excited state has $n$ nodes",
"The ground state has one node and the excited states have none",
"The number of nodes increases with the energy but its exact value depends on the details of the potential",
"The number of nodes decreases with the energy"
],
"answer": 1,
"why": "The oscillation theorem holds for every smooth 1D potential: the $n$-th excited state has exactly $n$ nodes. Only the positions of the nodes depend on $V$, not their number. Reversed or constant counts contradict the shorter wavelength at higher energy.",
"t": "Quiz 1 · Q10 — node structure of bound states · Nodes and energy",
"s": "Bound states of a smooth 1D potential $V(x)$.",
"src": "qz1-q10-node-structure#0"
},
{
"id": "L02-012",
"lec": "L02",
"type": "quiz",
"level": 1,
"q": "What is $\\ev{x}$ in $\\psi_n$?",
"choices": [
"Nonzero for even $n$, zero for odd $n$",
"Nonzero for odd $n$, zero for even $n$",
"Nonzero for all $n$",
"It depends on the boundary conditions",
"Zero for all $n$"
],
"answer": 4,
"why": "$|\\psi_n|^2$ is even (definite parity) and $x$ is odd, so $\\int x|\\psi_n|^2\\dd x=0$ for every $n$. The even/odd distinction matters for $\\psi_n(0)$, not for $\\ev x$.",
"t": "Quiz 1 · Q11 — $\\ev{x}$ in oscillator eigenstates · $\\ev{x}$",
"s": "1D harmonic oscillator $V=\\frac12m\\omega^2x^2$ with eigenstates $\\psi_n$, $n=0,1,2,\\dots$ (energies $\\hbar\\omega(n+\\frac12)$).",
"src": "qz1-q11-expectation-x#0"
},
{
"id": "L02-013",
"lec": "L02",
"type": "quiz",
"level": 1,
"q": "Which oscillator eigenstates have nonzero probability density at $x=0$?",
"choices": [
"All states",
"Only the ground state $n=0$",
"Only even $n$",
"Only odd $n$",
"None"
],
"answer": 2,
"why": "$\\psi_n(-x)=(-1)^n\\psi_n(x)$: odd states vanish at the origin (a node there), even states are nonzero ($\\psi_2$ has its nodes at $\\pm\\ell_0/\\sqrt2$, not at 0).",
"t": "Quiz 1 · Q12 — probability at $x=0$ · Which $n$ at $x=0$?",
"s": "1D harmonic oscillator $V=\\frac12m\\omega^2x^2$ with eigenstates $\\psi_n$, $n=0,1,2,\\dots$ (energies $\\hbar\\omega(n+\\frac12)$).",
"src": "qz1-q12-probability-at-origin#0"
},
{
"id": "L02-014",
"lec": "L02",
"type": "exam",
"level": 3,
"q": "In the harmonic-oscillator ground state, which value does $\\ev{p^2}/2m$ have?",
"choices": [
"$\\frac12\\hbar\\omega$",
"$\\hbar\\omega$",
"$\\frac14\\hbar\\omega$",
"$\\frac18\\hbar\\omega$",
"$0$"
],
"answer": 2,
"why": "Virial theorem: $\\ev T=\\ev V$ and $E_0=\\frac12\\hbar\\omega$, so $\\ev T=\\frac14\\hbar\\omega$ and $\\sigma_p=\\sqrt{m\\hbar\\omega/2}$. (A) is the total energy; (E) violates the uncertainty principle.",
"t": "Stern–Gerlach separation of released $^{23}$Na atoms · Kinetic energy in the ground state",
"s": "$^{23}$Na atoms in $\\ket{F=2,m_F=\\pm2}$ ($g_F=+\\frac12$; equal populations) are in the ground state of a harmonic trap with\n$\\omega/2\\pi=200$ Hz. At $t=0$ the trap is switched off in $\\ll1/\\omega$. A gradient $B^\\prime>0$ along $x$ (on top of a bias\nfield along $x$) acts from $t=0$ to $t_1=1$ ms; absorption images are taken after a total time of flight\n$t=15$ ms. Criterion for \"resolved\": separation of the two peaks $\\ge2\\times$ their FWHM ($=2.355\\,\\sigma_v t$). Ignore gravity.\nUseful numbers: $m\\approx3.8\\times10^{-26}$ kg, $\\hbar\\approx1.05\\times10^{-34}$ J s, $\\mu_B\\approx9.3\\times10^{-24}$ J/T, $1$ T/m $=100$ G/cm, $2\\pi\\approx6.3$.",
"src": "ex-stern-gerlach-na#1"
},
{
"id": "L02-015",
"lec": "L02",
"type": "exam",
"level": 3,
"q": "Which sketch shows the column density along $x$ for $B'=0$, $B'_{\\min}$ (written $B'_m$) and $3B'_{\\min}$?",
"choices": [
"Sketch 1",
"Sketch 2",
"Sketch 3",
"Sketch 4",
"Sketch 5"
],
"answer": 1,
"why": "Sketch 2: a uniform force only shifts the momenta, so the widths stay $\\approx\\sigma_vt$ while the separation grows linearly in $B'$ ($2\\times$FWHM at $B'_{\\min}$, $m_F=-2$ towards $+x$). 1 only broadens, 3 is independent of $B'$, 4 has the directions reversed, 5 changes the widths.",
"t": "Stern–Gerlach separation of released $^{23}$Na atoms · Sketch for different gradients",
"s": "$^{23}$Na atoms in $\\ket{F=2,m_F=\\pm2}$ ($g_F=+\\frac12$; equal populations) are in the ground state of a harmonic trap with\n$\\omega/2\\pi=200$ Hz. At $t=0$ the trap is switched off in $\\ll1/\\omega$. A gradient $B^\\prime>0$ along $x$ (on top of a bias\nfield along $x$) acts from $t=0$ to $t_1=1$ ms; absorption images are taken after a total time of flight\n$t=15$ ms. Criterion for \"resolved\": separation of the two peaks $\\ge2\\times$ their FWHM ($=2.355\\,\\sigma_v t$). Ignore gravity.\nUseful numbers: $m\\approx3.8\\times10^{-26}$ kg, $\\hbar\\approx1.05\\times10^{-34}$ J s, $\\mu_B\\approx9.3\\times10^{-24}$ J/T, $1$ T/m $=100$ G/cm, $2\\pi\\approx6.3$.",
"src": "ex-stern-gerlach-na#6",
"fig": [
{
"f": "quiz_sg_gradient.svg",
"w": 335,
"h": 473
}
]
},
{
"id": "L02-016",
"lec": "L02",
"type": "concept",
"level": 2,
"q": "What is the quantum number $n$?",
"choices": [
"$3$",
"$4$",
"$5$",
"$8$",
"$9$"
],
"answer": 1,
"why": "The density has four zeros, and the $n$-th eigenstate has $n$ nodes. $5$ counts the maxima.",
"t": "Read an oscillator eigenstate · Quantum number",
"s": "The figure shows $|\\psi(x)|^2$ of an energy eigenstate of a harmonic oscillator.",
"src": "fig-ho-density#0",
"fig": [
{
"f": "quiz_density_bound.svg",
"w": 338,
"h": 204
}
]
},
{
"id": "L02-017",
"lec": "L02",
"type": "concept",
"level": 2,
"q": "What is the mean momentum of the particle?",
"choices": [
"$0$",
"$\\hbar/2\\sigma_0$",
"$mx_1/2t_1$",
"$2mx_1/t_1$",
"$mx_1/t_1$"
],
"answer": 4,
"why": "The centre moves from $0$ to $x_1$ in $t_1$ with the group velocity $\\ev p/m$. $\\hbar/2\\sigma_0$ is the momentum spread, which makes the packet wider.",
"t": "A spreading wave packet · Mean momentum",
"s": "A free Gaussian wave packet has $\\sigma(t)=\\sigma_0\\sqrt{1+t^2/\\tau^2}$. The figure shows $|\\psi|^2$ at $t=0$ and at $t=t_1$.",
"src": "fig-wavepacket#1",
"fig": [
{
"f": "quiz_packet.svg",
"w": 338,
"h": 204
}
]
},
{
"id": "L02-018",
"lec": "L02",
"type": "concept",
"level": 2,
"q": "Which ladder belongs to the infinitely deep box?",
"choices": [
"Ladder 1",
"Ladder 2",
"Ladder 3",
"Ladder 4",
"Ladders 1 and 3"
],
"answer": 1,
"why": "$E_n\\propto n^2$: the spacing grows upwards and there is no continuum, ladder 2.",
"t": "Recognise a potential from its levels · Find the box",
"s": "The figure shows the lowest bound levels of four systems, each on its own energy scale: an infinitely deep box, a harmonic oscillator, a Morse potential and the hydrogen atom.",
"src": "fig-level-ladders#0",
"fig": [
{
"f": "quiz_level_ladders.svg",
"w": 362,
"h": 275
}
]
},
{
"id": "L02-019",
"lec": "L02",
"type": "concept",
"level": 2,
"q": "Which ladder belongs to the hydrogen atom?",
"choices": [
"Ladder 4",
"Ladder 3",
"Ladder 2",
"Ladder 1",
"Ladders 2 and 4"
],
"answer": 3,
"why": "$E_n\\propto-1/n^2$: a large first gap, then infinitely many levels crowding below the continuum (ladder 1). Ladder 3 also converges upwards but has few, gently compressing levels.",
"t": "Recognise a potential from its levels · Find hydrogen",
"s": "The figure shows the lowest bound levels of four systems, each on its own energy scale: an infinitely deep box, a harmonic oscillator, a Morse potential and the hydrogen atom.",
"src": "fig-level-ladders#1",
"fig": [
{
"f": "quiz_level_ladders.svg",
"w": 362,
"h": 275
}
]
},
{
"id": "L02-020",
"lec": "L02",
"type": "concept",
"level": 2,
"q": "Which ladder belongs to the Morse potential?",
"choices": [
"Ladder 1",
"Ladder 2",
"Ladder 4",
"Ladders 1 and 2",
"Ladder 3"
],
"answer": 4,
"why": "The anharmonic molecular potential has spacings that shrink linearly and only a finite number of levels below dissociation: ladder 3.",
"t": "Recognise a potential from its levels · Find the Morse potential",
"s": "The figure shows the lowest bound levels of four systems, each on its own energy scale: an infinitely deep box, a harmonic oscillator, a Morse potential and the hydrogen atom.",
"src": "fig-level-ladders#2",
"fig": [
{
"f": "quiz_level_ladders.svg",
"w": 362,
"h": 275
}
]
},
{
"id": "L02-021",
"lec": "L02",
"type": "concept",
"level": 2,
"q": "In which ladder would a resonant drive fail to isolate a two-level system?",
"choices": [
"Ladder 4",
"Ladder 1",
"Ladder 2",
"Ladder 3",
"Ladders 1 and 3"
],
"answer": 0,
"why": "The oscillator (ladder 4) is equidistant, so the drive that resonates with $0\\to1$ also drives $1\\to2$ and higher. All other ladders are anharmonic.",
"t": "Recognise a potential from its levels · No anharmonicity",
"s": "The figure shows the lowest bound levels of four systems, each on its own energy scale: an infinitely deep box, a harmonic oscillator, a Morse potential and the hydrogen atom.",
"src": "fig-level-ladders#3",
"fig": [
{
"f": "quiz_level_ladders.svg",
"w": 362,
"h": 275
}
]
},
{
"id": "L03-001",
"lec": "L03",
"type": "calc",
"level": 1,
"q": "What is the probability that a measurement of $L_z$ on $y/r$ gives $+\\hbar$?",
"choices": [
"0",
"1/4",
"1/3",
"1/2",
"1"
],
"answer": 3,
"why": "Both coefficients have modulus $\\sqrt{2\\pi/3}$, so $+\\hbar$ and $-\\hbar$ each occur with probability $\\frac12$; $m=0$ never. (C) would be the $\\ell=1$ average over all three $m$.",
"t": "Decompose $y/r$ into $Y_{1m}$ · Probability of $L_z=+\\hbar$",
"s": "A particle has the angular wavefunction $\\psi(\\theta,\\varphi)\\propto y/r$. Express it in spherical harmonics, with\n$Y_{1,\\pm1}=\\mp\\sqrt{\\frac3{8\\pi}}\\sin\\theta\\,\\ee^{\\pm\\ii\\varphi}$ and $Y_{10}=\\sqrt{\\frac3{4\\pi}}\\cos\\theta$.",
"src": "am-decompose-y#2"
},
{
"id": "L03-002",
"lec": "L03",
"type": "calc",
"level": 1,
"q": "$y/r$ is an eigenfunction of which operator, with eigenvalue 0?",
"choices": [
"$L_x$",
"$L_z$",
"None of $L_x,L_y,L_z$",
"$\\vb L^2$",
"$L_y$"
],
"answer": 4,
"why": "$y/r$ plays the role of \"$Y_{10}$ with $y$ as quantisation axis\" (just as $z/r\\propto Y_{10}$); a rotation about $y$ leaves it invariant, so $L_y\\,(y/r)=0$. (B) is wrong since $y/r$ is a superposition of $m=\\pm1$, (D) has eigenvalue $2\\hbar^2$, not 0.",
"t": "Decompose $y/r$ into $Y_{1m}$ · Interpret with symmetry",
"s": "A particle has the angular wavefunction $\\psi(\\theta,\\varphi)\\propto y/r$. Express it in spherical harmonics, with\n$Y_{1,\\pm1}=\\mp\\sqrt{\\frac3{8\\pi}}\\sin\\theta\\,\\ee^{\\pm\\ii\\varphi}$ and $Y_{10}=\\sqrt{\\frac3{4\\pi}}\\cos\\theta$.",
"src": "am-decompose-y#3"
},
{
"id": "L03-003",
"lec": "L03",
"type": "lab",
"level": 1,
"q": "The figure shows $\\abs{Y_{\\ell m}}$ for another state (colour $=$ phase). Which $(\\ell,m)$ is it?",
"choices": [
"$(2,\\pm1)$",
"$(3,\\pm2)$",
"$(1,\\pm1)$",
"$(4,\\pm1)$",
"$(3,\\pm1)$"
],
"answer": 4,
"why": "The colour wheel is traversed once around $z$, so $\\abs m=1$; the surface pinches to zero on two cones between the poles (three parts), so $\\ell-\\abs m=2$ and $\\ell=3$. $(2,\\pm1)$ would have one cone, $(3,\\pm2)$ one cone and two windings, $(4,\\pm1)$ three cones.",
"t": "Reading $Y_{\\ell m}$ phase pictures · Identify from a picture",
"s": "Open the spherical-harmonics app with $\\ell=3$, $m=2$ (complex $Y$, radius $\\abs Y$). The surface colour is\nthe phase of $Y_{\\ell m}$. First predict, then check in the app.",
"src": "am-ylm-lab#2",
"fig": [
{
"f": "quiz_ylm_single.webp",
"w": 726,
"h": 507
}
]
},
{
"id": "L03-004",
"lec": "L03",
"type": "calc",
"level": 2,
"q": "$L_z$ is measured and gives 0. The state right after is proportional to …",
"choices": [
"$z\\,\\ee^{-r^2/w^2}$",
"$r\\,\\ee^{-r^2/w^2}$",
"$(x+\\ii y)\\,\\ee^{-r^2/w^2}$",
"$(2z+r)\\,\\ee^{-r^2/w^2}$",
"$(x+\\ii y+2z)\\,\\ee^{-r^2/w^2}$"
],
"answer": 3,
"why": "Projection postulate with a **degenerate** eigenvalue: project onto the whole $m=0$ subspace, keeping both components with their relative amplitude, then renormalise. (A) and (B) keep only one component, (C) is the $m=1$ part.",
"t": "Measuring $\\vb L^2$ and $L_z$ on a mixed-$\\ell$ state · State after measuring $L_z=0$",
"s": "$\\Psi(\\vb r)=N\\,(x+\\ii y+2\\,z+r)\\,\\ee^{-r^2/w^2}$. (Compared with On-site exercise 2, this state mixes\n$\\ell=0$ and $\\ell=1$.) In units of $\\frac{4\\pi}3$ the angular weights are $\\abs{x+\\ii y}^2\\to2$, $\\abs z^2\\to1$, $\\abs r^2\\to3$.",
"src": "am-measure-mixed#4"
},
{
"id": "L03-005",
"lec": "L03",
"type": "concept",
"level": 2,
"q": "Which expression gives $\\ev{L_x^2}$ in the state $\\ket{\\ell,m}$?",
"choices": [
"$\\hbar^2\\left[\\ell(\\ell+1)-m^2\\right]$",
"$\\frac{\\hbar^2}{2}\\left[\\ell(\\ell+1)-m^2\\right]$",
"$\\frac{\\hbar^2}{2}\\ell(\\ell+1)$",
"$\\hbar^2m^2$",
"$\\frac{\\hbar^2}{2}\\left[\\ell(\\ell+1)+m^2\\right]$"
],
"answer": 1,
"why": "By symmetry $\\ev{L_x^2}=\\ev{L_y^2}$, and their sum is $\\ev{\\vb L^2-L_z^2}=\\hbar^2[\\ell(\\ell+1)-m^2]$; half of it is $\\ev{L_x^2}$. (A) is $\\ev{L_x^2+L_y^2}$.",
"t": "How sharp can $\\vb L$ be? Uncertainty and the vector model · Write $\\ev{L_x^2}$ in $\\ket{\\ell,m}$",
"s": "State $\\ket{\\ell,m}$ with $\\ell=2$. Use $L_x=\\frac12(L_++L_-)$ and $\\vb L^2=L_x^2+L_y^2+L_z^2$.",
"src": "am-vector-model#0"
},
{
"id": "L03-006",
"lec": "L03",
"type": "concept",
"level": 2,
"q": "For which states are $L_x$, $L_y$, $L_z$ all sharp simultaneously?",
"choices": [
"All $\\ket{\\ell,\\ell}$ states",
"Any state with $m=0$",
"None, not even $\\ell=0$",
"All states with $\\ell\\ge1$",
"Only $\\ell=0$"
],
"answer": 4,
"why": "$[L_x,L_y]=\\ii\\hbar L_z$ forbids it unless all expectation values vanish; with $\\ev{L_x^2}=0$ we need $\\ell(\\ell+1)=m^2$, i.e. $\\ell=m=0$. (A) fails since $\\Delta L_x=\\hbar\\sqrt{\\ell/2}>0$.",
"t": "How sharp can $\\vb L$ be? Uncertainty and the vector model · Interpret",
"s": "State $\\ket{\\ell,m}$ with $\\ell=2$. Use $L_x=\\frac12(L_++L_-)$ and $\\vb L^2=L_x^2+L_y^2+L_z^2$.",
"src": "am-vector-model#3"
},
{
"id": "L03-007",
"lec": "L03",
"type": "calc",
"level": 2,
"q": "What is the probability that $L_x$ gives 0?",
"choices": [
"0",
"1/4",
"1/3",
"1/2",
"1"
],
"answer": 3,
"why": "$x+\\ii y=x+\\frac\\ii2[(y+\\ii z)+(y-\\ii z)]$. Norms on the sphere: $\\abs x^2\\to1$, $\\abs{y\\pm\\ii z}^2\\to2$, so the weights are $1:\\frac14\\cdot2:\\frac14\\cdot2=1:\\frac12:\\frac12$, i.e. $P(0)=\\frac12$. (C) would be the equal-weights answer.",
"t": "Measuring $L_x$ on $\\ket{1,1}$ with Cartesian functions · Probability of $L_x=0$",
"s": "A particle is in $\\ket{\\ell=1,m=1}$, angular part $\\propto-(x+\\ii y)/r$. We measure $L_x$, then $L_z$.\nHint: for $\\ell=1$, $z/r$ has $L_z=0$; by relabelling the axes, $x/r$ has $L_x=0$ and $(y\\pm\\ii z)/r$ have\n$L_x=\\pm\\hbar$.",
"src": "am-measure-lx#1"
},
{
"id": "L03-008",
"lec": "L03",
"type": "exam",
"level": 3,
"q": "After the $L_z=0$ result, with what period does the angular density $\\abs{\\psi(\\theta,t)}^2$ oscillate?",
"choices": [
"$2\\pi I/\\hbar$",
"$\\pi I/3\\hbar$",
"$2\\pi I/3\\hbar$",
"$4\\pi I/3\\hbar$",
"It is stationary"
],
"answer": 2,
"why": "$\\psi(t)=c_0Y_{00}+c_2\\ee^{-\\ii6\\hbar t/2I}Y_{20}$: the relative phase rotates at $\\omega=3\\hbar/I$, so the interference term $\\propto\\cos(\\omega t)(3\\cos^2\\theta-1)$ has period $2\\pi I/3\\hbar$. (E) would hold for a single $\\ell$; (B) uses $2\\omega$.",
"t": "A rigid rotor prepared in a Cartesian state · Time evolution",
"s": "A linear molecule is a rigid rotor, $H=\\vb L^2/2I$. Its orientation wavefunction is\n$\\psi(\\theta,\\varphi)=N\\,(xy+z^2)/r^2$, with $(x,y,z)/r$ the unit vector along the molecular axis.\nUseful: $Y_{2,\\pm2}=\\sqrt{\\frac{15}{32\\pi}}\\sin^2\\theta\\,\\ee^{\\pm2\\ii\\varphi}$,\n$Y_{20}=\\sqrt{\\frac5{16\\pi}}(3\\cos^2\\theta-1)$, $Y_{00}=1/\\sqrt{4\\pi}$. In units of $\\pi/45$ the weights of\n$Y_{2,2},Y_{2,-2},Y_{00},Y_{20}$ in $\\psi$ are $6,6,20,16$ (total 48).",
"src": "am-exam-rotor#6"
},
{
"id": "L03-009",
"lec": "L03",
"type": "quiz",
"level": 1,
"q": "Which $(\\ell,m)$ belongs to picture iv?",
"choices": [
"$(0,0)$",
"$(1,\\pm1)$",
"$(2,\\pm2)$",
"$(1,0)$",
"$(2,0)$"
],
"answer": 2,
"why": "In picture iv the colour wheel runs twice around $z$; the phase is $\\ee^{\\ii m\\varphi}$, so $\\abs m=2$, which needs $\\ell\\ge2$: $(2,\\pm2)$, $\\abs{Y_{22}}\\propto\\sin^2\\theta$. $(1,\\pm1)$ would show one winding; $m=0$ states have none.",
"t": "Quiz 1 · Q5 — $Y_{\\ell m}$ picture (iv) · Assign $(\\ell,m)$",
"s": "The figure shows $Y_{\\ell m}(\\theta,\\varphi)$ with $\\ell\\le2$ as surfaces: distance from the origin $=\\abs{Y_{\\ell m}}$, colour $=$ complex phase.",
"src": "qz1-q5-ylm-torus#0",
"fig": [
{
"f": "quiz_ylm_four.webp",
"w": 752,
"h": 684
}
]
},
{
"id": "L03-010",
"lec": "L03",
"type": "quiz",
"level": 1,
"q": "What distinguishes the pictures of $Y_{1,1}$ and $Y_{1,-1}$?",
"choices": [
"Only the sense in which the colours wind round $z$",
"The shape: $Y_{1,-1}$ has two lobes, $Y_{1,1}$ a ring",
"$Y_{1,-1}$ has an additional node in the $xy$ plane",
"$Y_{1,-1}$ is real, $Y_{1,1}$ complex",
"The size: $|Y_{1,-1}|$ is smaller"
],
"answer": 0,
"why": "$|Y_{1,\\pm1}|^2=\\frac{3}{8\\pi}\\sin^2\\theta$ are identical (a fat doughnut); the phases $\\ee^{\\pm\\ii\\varphi}$ wind in opposite directions. Neither is real.",
"t": "Quiz 1 · Q5 — $Y_{\\ell m}$ picture (iv) · $Y_{1,1}$ versus $Y_{1,-1}$",
"s": "The figure shows $Y_{\\ell m}(\\theta,\\varphi)$ with $\\ell\\le2$ as surfaces: distance from the origin $=\\abs{Y_{\\ell m}}$, colour $=$ complex phase.",
"src": "qz1-q5-ylm-torus#3",
"fig": [
{
"f": "quiz_ylm_four.webp",
"w": 752,
"h": 684
}
]
},
{
"id": "L03-011",
"lec": "L03",
"type": "quiz",
"level": 1,
"q": "Which $(\\ell,m)$ belongs to picture i?",
"choices": [
"$(2,0)$",
"$(0,0)$",
"$(1,1)$",
"$(1,0)$",
"$(2,2)$"
],
"answer": 0,
"why": "Picture i has only two colours, i.e. a real function with signs $\\pm$, so $m=0$; the lobes on $z$ and the ring of opposite sign are separated by two nodal cones ($3\\cos^2\\theta=1$), so $\\ell=2$. $(1,0)$ has no ring; $(2,2)$ would show a colour wheel.",
"t": "Quiz 1 · Q6 — $Y_{\\ell m}$ picture (i) · Assign $(\\ell,m)$",
"s": "The figure shows $Y_{\\ell m}(\\theta,\\varphi)$ with $\\ell\\le2$ as surfaces: distance from the origin $=\\abs{Y_{\\ell m}}$, colour $=$ complex phase.",
"src": "qz1-q6-ylm-two-lobes-ring#0",
"fig": [
{
"f": "quiz_ylm_four.webp",
"w": 752,
"h": 684
}
]
},
{
"id": "L03-012",
"lec": "L03",
"type": "quiz",
"level": 1,
"q": "Which $(\\ell,m)$ belongs to picture ii?",
"choices": [
"$(1,1)$",
"$(1,0)$",
"$(0,0)$",
"$(2,2)$",
"$(2,0)$"
],
"answer": 2,
"why": "Picture ii is a sphere of one colour: no angular node ($\\ell=0$) and no phase winding ($m=0$).",
"t": "Quiz 1 · Q6′ — $Y_{\\ell m}$ picture (ii) · Assign $(\\ell,m)$",
"s": "The figure shows $Y_{\\ell m}(\\theta,\\varphi)$ with $\\ell\\le2$ as surfaces: distance from the origin $=\\abs{Y_{\\ell m}}$, colour $=$ complex phase.",
"src": "qz1-q6b-ylm-sphere#0",
"fig": [
{
"f": "quiz_ylm_four.webp",
"w": 752,
"h": 684
}
]
},
{
"id": "L03-013",
"lec": "L03",
"type": "quiz",
"level": 1,
"q": "Which $(\\ell,m)$ belongs to picture iii?",
"choices": [
"$(1,0)$",
"$(0,0)$",
"$(1,1)$",
"$(2,2)$",
"$(2,0)$"
],
"answer": 0,
"why": "Picture iii has two colours (opposite signs, $m=0$) and one nodal plane at $z=0$: $Y_{10}\\propto\\cos\\theta$. $(2,0)$ would have two lobes of the same colour and a ring.",
"t": "Quiz 1 · Q6″ — $Y_{\\ell m}$ picture (iii) · Assign $(\\ell,m)$",
"s": "The figure shows $Y_{\\ell m}(\\theta,\\varphi)$ with $\\ell\\le2$ as surfaces: distance from the origin $=\\abs{Y_{\\ell m}}$, colour $=$ complex phase.",
"src": "qz1-q6c-ylm-two-lobes#0",
"fig": [
{
"f": "quiz_ylm_four.webp",
"w": 752,
"h": 684
}
]
},
{
"id": "L03-014",
"lec": "L03",
"type": "quiz",
"level": 1,
"q": "What is the parity of this state, and why?",
"choices": [
"Even, because $|Y|^2$ is symmetric",
"Even, because $m=0$",
"Odd, because $m=0$",
"Odd, $(-1)^\\ell=-1$: opposite signs of the two lobes",
"Parity depends on the orientation of the $z$ axis"
],
"answer": 3,
"why": "Parity is $(-1)^\\ell$, independent of $m$. $|Y|^2$ is always symmetric, but the sign of $Y$ is flipped by inversion for odd $\\ell$.",
"t": "Quiz 1 · Q6″ — $Y_{\\ell m}$ picture (iii) · Parity",
"s": "The figure shows $Y_{\\ell m}(\\theta,\\varphi)$ with $\\ell\\le2$ as surfaces: distance from the origin $=\\abs{Y_{\\ell m}}$, colour $=$ complex phase.",
"src": "qz1-q6c-ylm-two-lobes#2",
"fig": [
{
"f": "quiz_ylm_four.webp",
"w": 752,
"h": 684
}
]
},
{
"id": "L03-015",
"lec": "L03",
"type": "quiz",
"level": 1,
"q": "Which statement about an equal superposition of $Y_{1,1}$ and $Y_{1,-1}$ is correct?",
"choices": [
"It is an eigenstate of $L_z$ with $m=0$",
"It is the eigenstate $Y_{10}$",
"It is real up to a global phase: two lobes along an axis in the $xy$ plane, $\\ev{L_z}=0$",
"It is a doughnut with one phase winding",
"It has $\\ell=2$"
],
"answer": 2,
"why": "$Y_{1,\\pm1}\\propto\\mp(x\\pm\\ii y)/r$: the sum/difference gives $x/r$ or $y/r$, a real $p_x$ or $p_y$ orbital. It is still $\\ell=1$, has $\\ev{L_z}=\\frac{\\hbar}{2}(1-1)=0$, but is not an $L_z$ eigenstate.",
"t": "Quiz 1 · Q6″ — $Y_{\\ell m}$ picture (iii) · Superposing $m=\\pm1$",
"s": "The figure shows $Y_{\\ell m}(\\theta,\\varphi)$ with $\\ell\\le2$ as surfaces: distance from the origin $=\\abs{Y_{\\ell m}}$, colour $=$ complex phase.",
"src": "qz1-q6c-ylm-two-lobes#3",
"fig": [
{
"f": "quiz_ylm_four.webp",
"w": 752,
"h": 684
}
]
},
{
"id": "L03-016",
"lec": "L03",
"type": "quiz",
"level": 1,
"q": "What is $L_\\pm\\ket{\\ell,m}$?",
"choices": [
"$\\hbar\\sqrt{\\ell(\\ell+1)-m(m\\pm1)}\\,\\ket{\\ell,m\\pm1}$",
"$\\hbar\\sqrt{\\ell(\\ell+1)}\\,\\ket{\\ell,m}$",
"$\\hbar\\sqrt{\\ell(\\ell+1)-m(m\\pm1)}\\,\\ket{\\ell\\pm1,m}$",
"$\\hbar\\sqrt{m(m\\pm1)}\\,\\ket{\\ell,m\\pm1}$",
"$0$ always"
],
"answer": 0,
"why": "$L_\\pm$ commutes with $L^2$ (so $\\ell$ is unchanged) and shifts $L_z$ by $\\pm\\hbar$ (so $m\\to m\\pm1$). The coefficient follows from $L_\\mp L_\\pm=L^2-L_z^2\\mp\\hbar L_z$; the options with $\\ell\\pm1$ confuse it with a dipole operator.",
"t": "Quiz 1 · Q13 — ladder operators $L_\\pm$ · Action of $L_\\pm$",
"s": "Eigenstates $\\ket{\\ell,m}$ of $L^2$ and $L_z$; $L_\\pm=L_x\\pm\\ii L_y$.",
"src": "qz1-q13-ladder-lpm#0"
},
{
"id": "L03-017",
"lec": "L03",
"type": "exam",
"level": 3,
"q": "Can a homogeneous field alone split the beam spatially?",
"choices": [
"Yes, the energy difference $\\pm\\mu_BB$ separates the beams",
"No, because the atoms are neutral",
"Yes, but only for $B>1$ mT",
"No: the force $\\mu_z\\partial_zB_z$ needs a gradient",
"Yes, in proportion to $B^2$"
],
"answer": 3,
"why": "The force is $\\nabla(\\vb\\mu\\cdot\\vb B)$; neutrality (B) is irrelevant because the atom has a magnetic moment.",
"t": "Silver atoms — Stern–Gerlach interferometer and sequential SG · Splitting by a homogeneous field",
"s": "A beam of Ag atoms ($5s\\,{}^2S_{1/2}$, $g=2$, nuclear spin ignored) is prepared in $\\ket{+x}=(\\ket\\uparrow+\\ket\\downarrow)/\\sqrt2$.\nAn SG magnet along $z$ spatially separates $\\ket\\uparrow$, $\\ket\\downarrow$; the beams are then recombined. In between, the atoms spend $t=0.9\\,\\mu$s in a homogeneous field\n$B=10\\,\\mu$T along $z$ (Larmor frequency $\\omega_L=g\\mu_BB/\\hbar$ with $\\omega_L/2\\pi\\approx28$ GHz/T $\\times B\\approx0.28$ MHz). A final SG along $x$ analyses the output.",
"src": "pe-exam-sg-interferometer#0"
},
{
"id": "L03-018",
"lec": "L03",
"type": "exam",
"level": 3,
"q": "What is the probability of finding $+x$ for $\\varphi=\\pi/2$ (state $(\\ee^{-\\ii\\varphi/2}\\ket\\uparrow+\\ee^{\\ii\\varphi/2}\\ket\\downarrow)/\\sqrt2$)?",
"choices": [
"$1$",
"$\\frac34$",
"$0$",
"$\\frac14$",
"$\\frac12$, from $\\cos^2(\\varphi/2)$"
],
"answer": 4,
"why": "$P=\\cos^2(\\pi/4)=\\frac12$. (A) would be the value at $\\varphi=0$, (C) the value at $\\varphi=\\pi$.",
"t": "Silver atoms — Stern–Gerlach interferometer and sequential SG · Probability of $+x$",
"s": "A beam of Ag atoms ($5s\\,{}^2S_{1/2}$, $g=2$, nuclear spin ignored) is prepared in $\\ket{+x}=(\\ket\\uparrow+\\ket\\downarrow)/\\sqrt2$.\nAn SG magnet along $z$ spatially separates $\\ket\\uparrow$, $\\ket\\downarrow$; the beams are then recombined. In between, the atoms spend $t=0.9\\,\\mu$s in a homogeneous field\n$B=10\\,\\mu$T along $z$ (Larmor frequency $\\omega_L=g\\mu_BB/\\hbar$ with $\\omega_L/2\\pi\\approx28$ GHz/T $\\times B\\approx0.28$ MHz). A final SG along $x$ analyses the output.",
"src": "pe-exam-sg-interferometer#5"
},
{
"id": "L03-019",
"lec": "L03",
"type": "concept",
"level": 2,
"q": "Which cut has $m=0$?",
"choices": [
"Cut 1",
"Cut 2",
"Cut 3",
"Cut 4",
"Cuts 1 and 4"
],
"answer": 1,
"why": "Only $m=0$ is non-zero on the $z$ axis, since $Y_{\\ell m}\\propto\\sin^{|m|}\\theta$: cut 2.",
"t": "Polar cuts of $|Y_{3m}|^2$ · Find $m=0$",
"s": "The figure shows polar plots of $|Y_{3m}|^2$ in a plane containing the $z$ axis (distance from the origin $=$ value), for $|m|=0,1,2,3$ in some order.",
"src": "fig-ylm-polar#0",
"fig": [
{
"f": "quiz_polar_cuts.svg",
"w": 359,
"h": 374
}
]
},
{
"id": "L03-020",
"lec": "L03",
"type": "concept",
"level": 2,
"q": "What is $|m|$ in cut 1?",
"choices": [
"$2$",
"$1$",
"$0$",
"$3$",
"$4$"
],
"answer": 0,
"why": "Cut 1 vanishes on the axis ($m\\ne0$) and in the equatorial plane only: one nodal cone, $\\ell-|m|=1$, so $|m|=2$.",
"t": "Polar cuts of $|Y_{3m}|^2$ · Count the cones",
"s": "The figure shows polar plots of $|Y_{3m}|^2$ in a plane containing the $z$ axis (distance from the origin $=$ value), for $|m|=0,1,2,3$ in some order.",
"src": "fig-ylm-polar#2",
"fig": [
{
"f": "quiz_polar_cuts.svg",
"w": 359,
"h": 374
}
]
},
{
"id": "L04-001",
"lec": "L04",
"type": "calc",
"level": 1,
"q": "What is the total number of states $\\sum_J(2J+1)$?",
"choices": [
"12",
"15",
"18",
"21",
"28"
],
"answer": 3,
"why": "Dimension check — the coupled basis has as many states as the product basis, $(2\\ell+1)(2s+1)=7\\cdot3=21$ ($5+7+9$). (A) is $4\\cdot3$, (E) is $4\\cdot7$.",
"t": "Allowed $J$ values and state counting · Number of states",
"s": "Couple an orbital angular momentum $\\ell=3$ with a spin $s=1$ to $\\vb J=\\vb L+\\vb S$.",
"src": "sp-allowed-j#2"
},
{
"id": "L04-002",
"lec": "L04",
"type": "calc",
"level": 1,
"q": "In which basis is $\\vb L\\cdot\\vb S$ diagonal?",
"choices": [
"Product basis $\\ket{\\ell,m_\\ell}\\ket{s,m_s}$",
"Neither; it has to be diagonalised numerically",
"The basis of $L_x$ and $S_x$ eigenstates",
"Coupled basis $\\ket{\\ell,s;j,m_j}$, since $\\vb L\\cdot\\vb S=\\frac12(\\vb J^2-\\vb L^2-\\vb S^2)$",
"Any basis"
],
"answer": 3,
"why": "All three operators $\\vb J^2,\\vb L^2,\\vb S^2$ are diagonal in $\\ket{j,m_j}$. In the product basis $\\vb L\\cdot\\vb S$ has off-diagonal $L_\\pm S_\\mp$ terms (A).",
"t": "The $\\vb L\\cdot\\vb S$ trick for any $\\ell$ · Choose the basis",
"s": "One electron with orbital angular momentum $\\ell=2$ and spin $s=\\tfrac12$. Spin–orbit coupling\n$W_{SO}=\\xi\\,\\vb L\\cdot\\vb S$.",
"src": "sp-ls-trick#0"
},
{
"id": "L04-003",
"lec": "L04",
"type": "calc",
"level": 1,
"q": "Which expression gives $\\vb L\\cdot\\vb S$ for $j=\\ell-\\frac12$ in units of $\\hbar^2$?",
"choices": [
"$-(\\ell+1)/2$",
"$-\\ell/2$",
"$+\\ell/2$",
"$-(\\ell+1)$",
"$+(\\ell+1)/2$"
],
"answer": 0,
"why": "$\\frac12[(\\ell-\\frac12)(\\ell+\\frac12)-\\ell(\\ell+1)-\\frac34]=\\frac12[-\\ell-1]=-\\frac{\\ell+1}2$. (B) forgets the $+1$ of $\\ell(\\ell+1)$, (C) is the other $j$.",
"t": "The $\\vb L\\cdot\\vb S$ trick for any $\\ell$ · $\\vb L\\cdot\\vb S$ for $j=\\ell-\\frac12$",
"s": "One electron with orbital angular momentum $\\ell=2$ and spin $s=\\tfrac12$. Spin–orbit coupling\n$W_{SO}=\\xi\\,\\vb L\\cdot\\vb S$.",
"src": "sp-ls-trick#2"
},
{
"id": "L04-004",
"lec": "L04",
"type": "calc",
"level": 1,
"q": "Weighting each level by its degeneracy $2j+1$, what is the mean spin–orbit shift?",
"choices": [
"$+\\xi\\hbar^2/2$",
"$-\\xi\\hbar^2\\ell/2$",
"$-\\xi\\hbar^2/2$",
"$+\\xi\\hbar^2\\ell/2$",
"Zero"
],
"answer": 4,
"why": "$(2\\ell+2)\\frac\\ell2-2\\ell\\frac{\\ell+1}2=0$ — $\\tr(\\vb L\\cdot\\vb S)=0$ in the product basis, and a trace is basis-independent.",
"t": "The $\\vb L\\cdot\\vb S$ trick for any $\\ell$ · Centre of gravity",
"s": "One electron with orbital angular momentum $\\ell=2$ and spin $s=\\tfrac12$. Spin–orbit coupling\n$W_{SO}=\\xi\\,\\vb L\\cdot\\vb S$.",
"src": "sp-ls-trick#4"
},
{
"id": "L04-005",
"lec": "L04",
"type": "concept",
"level": 1,
"q": "Two electrons have the antisymmetric spatial state $\\frac1{\\sqrt2}[\\phi_a(1)\\phi_b(2)-\\phi_b(1)\\phi_a(2)]$. Their spin state must be …",
"choices": [
"any state of the triplet",
"$\\ket{\\uparrow\\downarrow}$",
"the singlet",
"any spin state",
"the state $\\ket{\\downarrow\\uparrow}$"
],
"answer": 0,
"why": "The total (space × spin) state of two fermions must be antisymmetric, so antisymmetric space needs symmetric spin, i.e. the triplet. (C) is the opposite case.",
"t": "Exchange symmetry and the 21 cm line · Apply the Pauli principle",
"s": "Two spin-$\\frac12$ particles; exchange operator $P_{12}\\ket{ab}=\\ket{ba}$.",
"src": "sp-exchange#1"
},
{
"id": "L04-006",
"lec": "L04",
"type": "concept",
"level": 1,
"q": "For hydrogen, $H=\\frac{A}{\\hbar^2}\\vb I\\cdot\\vb S$ with both spins $\\frac12$. What are $\\vb I\\cdot\\vb S$ in the triplet ($F=1$) and the singlet ($F=0$), in units of $\\hbar^2$?",
"choices": [
"$+1$ and $-1$",
"$+\\frac14$ and $-\\frac34$",
"$+\\frac34$ and $-\\frac14$",
"$+\\frac12$ and $-\\frac12$",
"$+\\frac14$ and $-\\frac14$"
],
"answer": 1,
"why": "$\\frac12[F(F+1)-\\frac32]$ gives $+\\frac14$ for $F=1$ and $-\\frac34$ for $F=0$, so the splitting is exactly $A$. (E) would not even have the right trace.",
"t": "Exchange symmetry and the 21 cm line · Hyperfine eigenvalues",
"s": "Two spin-$\\frac12$ particles; exchange operator $P_{12}\\ket{ab}=\\ket{ba}$.",
"src": "sp-exchange#3"
},
{
"id": "L04-007",
"lec": "L04",
"type": "exam",
"level": 3,
"q": "Which expansion of $\\ket{\\uparrow\\downarrow}$ in coupled states is correct?",
"choices": [
"$\\ket{1,0}$",
"$\\frac1{\\sqrt2}(\\ket{1,0}-\\ket{0,0})$",
"$\\ket{0,0}$",
"$\\frac1{\\sqrt2}(\\ket{1,1}+\\ket{0,0})$",
"$\\frac1{\\sqrt2}(\\ket{1,0}+\\ket{0,0})$"
],
"answer": 4,
"why": "Add $\\ket{1,0}=\\frac1{\\sqrt2}(\\ket{\\uparrow\\downarrow}+\\ket{\\downarrow\\uparrow})$ and $\\ket{0,0}=\\frac1{\\sqrt2}(\\ket{\\uparrow\\downarrow}-\\ket{\\downarrow\\uparrow})$. (B) gives $\\ket{\\downarrow\\uparrow}$.",
"t": "Exchange coupling of two electron spins — a SWAP gate · Expand the initial state",
"s": "Two electron spins in neighbouring quantum dots interact via $H=\\frac{A}{\\hbar^2}\\vb S_1\\cdot\\vb S_2$ with\n$A/h=10$ MHz. At $t=0$ the spins are prepared in $\\ket{\\uparrow\\downarrow}$.",
"src": "sp-exam-swap#2"
},
{
"id": "L04-008",
"lec": "L04",
"type": "exam",
"level": 3,
"q": "Which expression gives the probability to find $\\ket{\\downarrow\\uparrow}$ at time $t$?",
"choices": [
"$\\sin^2\\dfrac{At}{\\hbar}$",
"$\\cos^2\\dfrac{At}{2\\hbar}$",
"$\\sin^2\\dfrac{At}{4\\hbar}$",
"$\\sin\\dfrac{At}{2\\hbar}$",
"$\\sin^2\\dfrac{At}{2\\hbar}$"
],
"answer": 4,
"why": "$\\braket{\\downarrow\\uparrow}{\\psi(t)}=\\frac12(\\ee^{-\\ii E_Tt/\\hbar}-\\ee^{-\\ii E_St/\\hbar})$, modulus squared $\\sin^2[(E_T-E_S)t/2\\hbar]$ with $E_T-E_S=A$. A two-level Rabi problem in disguise. (A) has the period off by 2, (B) is $P_{\\uparrow\\downarrow}$.",
"t": "Exchange coupling of two electron spins — a SWAP gate · Write $P_{\\downarrow\\uparrow}(t)$",
"s": "Two electron spins in neighbouring quantum dots interact via $H=\\frac{A}{\\hbar^2}\\vb S_1\\cdot\\vb S_2$ with\n$A/h=10$ MHz. At $t=0$ the spins are prepared in $\\ket{\\uparrow\\downarrow}$.",
"src": "sp-exam-swap#3"
},
{
"id": "L04-009",
"lec": "L04",
"type": "exam",
"level": 3,
"q": "A uniform magnetic field along $z$ adds $\\omega_B(S_{1z}+S_{2z})$ to $H$. What happens to the SWAP?",
"choices": [
"Nothing — $\\ket{1,0}$ and $\\ket{0,0}$ both have $M=0$ and are not shifted",
"It becomes twice as fast",
"It is destroyed, since the triplet is split",
"It becomes a pure phase rotation",
"The singlet is shifted by $\\omega_B$"
],
"answer": 0,
"why": "$S_z$ commutes with $H$ and both components have $M=0$; only $\\ket{1,\\pm1}$ shift.",
"t": "Exchange coupling of two electron spins — a SWAP gate · Check with a uniform field",
"s": "Two electron spins in neighbouring quantum dots interact via $H=\\frac{A}{\\hbar^2}\\vb S_1\\cdot\\vb S_2$ with\n$A/h=10$ MHz. At $t=0$ the spins are prepared in $\\ket{\\uparrow\\downarrow}$.",
"src": "sp-exam-swap#5"
},
{
"id": "L04-010",
"lec": "L04",
"type": "quiz",
"level": 1,
"q": "An electron has $\\ell=2$ and $s=\\frac12$. Which $j$ are allowed?",
"choices": [
"Only $j=2$",
"$j=2$ and $3$",
"$j=\\frac12,\\frac32,\\frac52$",
"$j=\\frac32$ and $\\frac52$",
"$j=\\frac32,2,\\frac52$"
],
"answer": 3,
"why": "$j=|\\ell-s|,\\dots,\\ell+s=\\frac32,\\frac52$, in integer steps: half-integers only. Check by counting: $5\\times2=10=4+6$.",
"t": "Quiz 1 · Q14 — allowed $j$ · $\\ell=2,\\ s=\\frac12$",
"s": "Coupling of angular momenta, $\\vb J=\\vb L+\\vb S$.",
"src": "qz1-q14-allowed-j#0"
},
{
"id": "L04-011",
"lec": "L04",
"type": "quiz",
"level": 1,
"q": "Which total $S$ are allowed for two spin-1 particles?",
"choices": [
"$S=1,2$ only",
"$S=0,1,2$",
"$S=0,1$ only",
"$S=0,1,2,3$",
"$S=\\frac12,\\frac32$"
],
"answer": 1,
"why": "$|1-1|\\dots1+1=0,1,2$; dimension check $9=1+3+5$. Half-integers cannot arise from two integers.",
"t": "Quiz 1 · Q14 — allowed $j$ · Two spin-1",
"s": "Coupling of angular momenta, $\\vb J=\\vb L+\\vb S$.",
"src": "qz1-q14-allowed-j#3"
},
{
"id": "L04-012",
"lec": "L04",
"type": "quiz",
"level": 1,
"q": "Which statement about the exchange symmetry of the coupled spin states of two spin-$\\frac12$ particles is correct?",
"choices": [
"The singlet is antisymmetric, the triplets are symmetric",
"All four spin states are antisymmetric",
"All four spin states are symmetric",
"The singlet is symmetric, the triplets are antisymmetric",
"The symmetry depends only on $M$ and is even for even $M$"
],
"answer": 0,
"why": "$\\ket{1,\\pm1}=\\ket{\\uparrow\\uparrow},\\ket{\\downarrow\\downarrow}$ and $\\ket{1,0}=(\\ket{\\uparrow\\downarrow}+\\ket{\\downarrow\\uparrow})/\\sqrt2$ are symmetric; $\\ket{0,0}=(\\ket{\\uparrow\\downarrow}-\\ket{\\downarrow\\uparrow})/\\sqrt2$ is antisymmetric. It is set by $S$, not by $M$: $M=0$ occurs in both the singlet and the triplet.",
"t": "Quiz 1 · Q15 — exchange symmetry of two spins · Exchange symmetry",
"s": "Two spin-$\\frac12$ particles coupled to total spin $S$.",
"src": "qz1-q15-exchange-symmetry#0"
},
{
"id": "L04-013",
"lec": "L04",
"type": "quiz",
"level": 1,
"q": "Why can two electrons in the same spatial orbital only form a spin singlet?",
"choices": [
"The triplet has too much magnetic energy",
"The triplet is forbidden by the energy of the orbital",
"A symmetric spatial state needs an antisymmetric spin state to make the total state antisymmetric",
"Only singlets have $M=0$",
"Electrons with parallel spins repel each other too strongly"
],
"answer": 2,
"why": "Fermions need a totally antisymmetric state. Same orbital means spatially symmetric, so the spin part must be antisymmetric: the singlet. It is a symmetry statement, not an energy one.",
"t": "Quiz 1 · Q15 — exchange symmetry of two spins · Same orbital",
"s": "Two spin-$\\frac12$ particles coupled to total spin $S$.",
"src": "qz1-q15-exchange-symmetry#1"
},
{
"id": "L04-014",
"lec": "L04",
"type": "exam",
"level": 3,
"q": "Why is $\\ket{\\uparrow\\downarrow}$ not an eigenstate of $\\vb S^A\\cdot\\vb S^B$?",
"choices": [
"Because $\\ket{\\uparrow\\downarrow}$ is not normalised",
"Because the singlet has $S=0$",
"Because $\\vb S^A\\cdot\\vb S^B$ does not commute with $S_z$",
"The terms $S_+^AS_-^B+S_-^AS_+^B$ flip both spins and map $\\ket{\\uparrow\\downarrow}$ onto $\\ket{\\downarrow\\uparrow}$",
"It is an eigenstate with eigenvalue $-\\hbar^2/4$"
],
"answer": 3,
"why": "$\\vb S^A\\cdot\\vb S^B$ does commute with $S_z$ (C), but only the coupled basis diagonalises it.",
"t": "Dipolar coupling of two spin-½ — $\\vb S^A\\cdot\\vb S^B$ and $s_z^As_z^B$ from $S^2$ and $S_z^2$ · $\\vb S^A\\cdot\\vb S^B$ on a product state",
"s": "Two electron spins couple through $H=\\frac{J_h}{\\hbar^2}\\big(\\vb S^A\\cdot\\vb S^B-3S^A_zS^B_z\\big)$ with $J_h=h\\times6$ MHz (secular dipole–dipole form).\n$\\vb S=\\vb S^A+\\vb S^B$; triplet $\\ket{\\uparrow\\uparrow},\\ket{T_0}=(\\ket{\\uparrow\\downarrow}+\\ket{\\downarrow\\uparrow})/\\sqrt2,\\ket{\\downarrow\\downarrow}$, singlet $\\ket S=(\\ket{\\uparrow\\downarrow}-\\ket{\\downarrow\\uparrow})/\\sqrt2$.",
"src": "pe-exam-spin-spin#1"
},
{
"id": "L04-015",
"lec": "L04",
"type": "calc",
"level": 2,
"q": "What is the probability of finding $\\ket{0;\\uparrow}$ in $\\ket{3/2,1/2}$?",
"choices": [
"$\\frac13$",
"$\\frac23$",
"$\\frac12$",
"$\\frac14$",
"$\\frac34$"
],
"answer": 1,
"why": "$\\ket{3/2,1/2}=\\sqrt{2/3}\\ket{0;\\uparrow}+\\sqrt{1/3}\\ket{1;\\downarrow}$; the $\\sqrt2$ from $L_-\\ket{1,1}$ gives $\\frac23$. (A) forgets the $\\sqrt2$.",
"t": "Clebsch–Gordan coefficients of $1\\otimes\\frac12$ from lowering and orthogonality · Composition of $\\ket{3/2,1/2}$",
"s": "Couple an orbital angular momentum $l=1$ with a spin $\\frac12$. Write $\\ket{m_l;m_s}$ for product states, $\\ket{J,M}$ for coupled states, and use the Condon–Shortley convention.",
"src": "pe-cg-j1-half#1"
},
{
"id": "L04-016",
"lec": "L04",
"type": "concept",
"level": 2,
"q": "Which fraction of all incoming atoms reaches detector D1?",
"choices": [
"$1/2$",
"$1/4$",
"$1/8$",
"$1/16$",
"$0$"
],
"answer": 2,
"why": "Each of the three magnets passes one half: $1/8$. The last one also splits 50:50, because the $x$ measurement erased the $z$ information.",
"t": "Sequential Stern–Gerlach magnets · Fraction at D1",
"s": "Unpolarised spin-$\\frac12$ atoms pass a chain of Stern–Gerlach magnets. $\\mathrm{SG}_u$ separates the spin components $\\pm\\hbar/2$ along $u$; black bars block a beam.",
"src": "fig-stern-gerlach#0",
"fig": [
{
"f": "quiz_sg_chain_block.svg",
"w": 365,
"h": 202
}
]
},
{
"id": "L04-017",
"lec": "L04",
"type": "concept",
"level": 2,
"q": "Of the atoms entering the last magnet, which fraction reaches D2?",
"choices": [
"$0$",
"$1/4$",
"$1/3$",
"$1/2$",
"$1$"
],
"answer": 3,
"why": "$|{+}x\\rangle=(\\ket\\uparrow+\\ket\\downarrow)/\\sqrt2$, so half are found spin-down although the first magnet had removed all of them. $0$ is the classical expectation.",
"t": "Sequential Stern–Gerlach magnets · The blocked output returns",
"s": "Unpolarised spin-$\\frac12$ atoms pass a chain of Stern–Gerlach magnets. $\\mathrm{SG}_u$ separates the spin components $\\pm\\hbar/2$ along $u$; black bars block a beam.",
"src": "fig-stern-gerlach#1",
"fig": [
{
"f": "quiz_sg_chain_block.svg",
"w": 365,
"h": 202
}
]
},
{
"id": "L04-018",
"lec": "L04",
"type": "concept",
"level": 2,
"q": "Now which fraction of the atoms entering the middle magnet reaches D1?",
"choices": [
"$1$",
"$1/2$",
"$1/4$",
"$0$",
"$3/4$"
],
"answer": 0,
"why": "Without a measurement the two paths add coherently back to $\\ket\\uparrow$: all reach D1. $1/2$ would apply if the path had been recorded.",
"t": "Sequential Stern–Gerlach magnets · Recombined paths",
"s": "Unpolarised spin-$\\frac12$ atoms pass a chain of Stern–Gerlach magnets. $\\mathrm{SG}_u$ separates the spin components $\\pm\\hbar/2$ along $u$; black bars block a beam.",
"src": "fig-stern-gerlach#2",
"fig": [
{
"f": "quiz_sg_chain_open.svg",
"w": 365,
"h": 202
}
]
},
{
"id": "L04-019",
"lec": "L04",
"type": "concept",
"level": 2,
"q": "The axis $n$ makes $60°$ with $z$. Of the atoms entering $\\mathrm{SG}_n$, which fraction reaches D1?",
"choices": [
"$1/4$",
"$1/2$",
"$3/4$",
"$9/16$",
"$3/16$"
],
"answer": 3,
"why": "Each projection between $\\ket\\uparrow$ and $\\ket{+n}$ has probability $\\cos^2 30°=3/4$, and there are two: $9/16$. $3/4$ counts only the first one.",
"t": "Sequential Stern–Gerlach magnets · Tilted magnet",
"s": "Unpolarised spin-$\\frac12$ atoms pass a chain of Stern–Gerlach magnets. $\\mathrm{SG}_u$ separates the spin components $\\pm\\hbar/2$ along $u$; black bars block a beam.",
"src": "fig-stern-gerlach#3",
"fig": [
{
"f": "quiz_sg_chain_angle.svg",
"w": 365,
"h": 202
}
]
},
{
"id": "L04-020",
"lec": "L04",
"type": "concept",
"level": 2,
"q": "Which pair $(j_1,j_2)$ produces this diagram?",
"choices": [
"$(2,\\frac12)$",
"$(\\frac32,1)$",
"$(\\frac52,0)$",
"$(1,1)$",
"$(2,1)$"
],
"answer": 1,
"why": "The multiplets are $J=\\frac52,\\frac32,\\frac12$, i.e. $j_1+j_2=\\frac52$ and $|j_1-j_2|=\\frac12$. $(2,\\frac12)$ gives only two multiplets.",
"t": "Read a multiplet diagram · Which momenta",
"s": "Two angular momenta $j_1$ and $j_2$ are coupled. The figure shows all resulting states $\\ket{J,M}$, one bar each, grouped by $J$.",
"src": "fig-coupling-multiplets#0",
"fig": [
{
"f": "quiz_multiplets.svg",
"w": 338,
"h": 252
}
]
},
{
"id": "L04-021",
"lec": "L04",
"type": "concept",
"level": 2,
"q": "Which of the states shown is a single product state?",
"choices": [
"Every state of multiplet $J_1$",
"The two states of $J_3$",
"Only $M=\\pm\\frac52$ of $J_1$",
"All states with $M=\\pm\\frac32$",
"No state at all"
],
"answer": 2,
"why": "Only for $M=\\pm\\frac52$ does a single product state exist (one bar in the row), the stretched states. All other rows mix several products.",
"t": "Read a multiplet diagram · Pure product states",
"s": "Two angular momenta $j_1$ and $j_2$ are coupled. The figure shows all resulting states $\\ket{J,M}$, one bar each, grouped by $J$.",
"src": "fig-coupling-multiplets#3",
"fig": [
{
"f": "quiz_multiplets.svg",
"w": 338,
"h": 252
}
]
},
{
"id": "L05-001",
"lec": "L05",
"type": "estimate",
"level": 1,
"q": "Which single dimensionless number decides whether the sweep is adiabatic?",
"choices": [
"$\\Omega\\tau$ with $\\tau$ the sweep duration",
"$\\Omega^2/\\abs{\\dot\\Delta}$",
"$\\Delta_{\\max}/\\Omega$",
"$\\Omega/\\abs{\\dot\\Delta}$",
"$\\dot\\Delta/\\Delta_{\\max}^2$"
],
"answer": 1,
"why": "$P_{\\rm dia}=\\exp(-\\pi\\Omega^2/2\\abs{\\dot\\Delta})$ depends only on $\\Omega^2/\\abs{\\dot\\Delta}$ (the gap times the time spent near the crossing). (A) and (C) involve the sweep length, which does not matter once the crossing is far inside; (D) has the wrong power.",
"t": "Landau–Zener — adiabatic or not? · Name the deciding number",
"s": "A radio-frequency sweep takes $\\Delta/2\\pi$ linearly from $-2$ MHz to $+2$ MHz in $40$ µs, i.e. $\\dot\\Delta/2\\pi=10^{11}$ Hz/s.\nThe coupling is $\\Omega/2\\pi=100$ kHz. The atom starts in the lower adiabatic state. Use $\\pi^2\\approx10$.",
"src": "tl-lz-estimate#0"
},
{
"id": "L05-002",
"lec": "L05",
"type": "estimate",
"level": 1,
"q": "Which change makes the transfer more adiabatic?",
"choices": [
"Sweep faster over the same range",
"Reduce the coupling $\\Omega$",
"Increase the sweep range $\\Delta_{\\max}$ at fixed $\\dot\\Delta$",
"Double $\\Omega$ or halve $\\abs{\\dot\\Delta}$ (exponent grows by 4 or 2)",
"Nothing — the result depends only on the initial state"
],
"answer": 3,
"why": "The exponent is $\\propto\\Omega^2/\\abs{\\dot\\Delta}$. (A) and (B) make the exponent smaller; (C) only lengthens the sweep and does not change what happens at the crossing.",
"t": "Landau–Zener — adiabatic or not? · Make it more adiabatic",
"s": "A radio-frequency sweep takes $\\Delta/2\\pi$ linearly from $-2$ MHz to $+2$ MHz in $40$ µs, i.e. $\\dot\\Delta/2\\pi=10^{11}$ Hz/s.\nThe coupling is $\\Omega/2\\pi=100$ kHz. The atom starts in the lower adiabatic state. Use $\\pi^2\\approx10$.",
"src": "tl-lz-estimate#3"
},
{
"id": "L05-003",
"lec": "L05",
"type": "calc",
"level": 2,
"q": "At which point of the sweep is the adiabatic condition hardest to satisfy?",
"choices": [
"At $\\Delta=\\pm\\Omega$",
"At large $\\abs\\Delta$, far from the crossing",
"At the start of the sweep",
"Everywhere equally",
"At $\\Delta=0$, where the gap is smallest"
],
"answer": 4,
"why": "$\\abs{\\dot\\theta}/\\Omega_{\\rm eff}\\propto(\\Omega^2+\\Delta^2)^{-3/2}$ is maximal at $\\Delta=0$ (minimum gap). Far from the crossing the condition is trivially satisfied (that is the common trap).",
"t": "Where is the adiabatic condition hardest to satisfy? · Where is it hardest?",
"s": "Constant $\\Omega$, linear sweep $\\Delta(t)=\\beta t$. Derive the condition on $\\beta$ for adiabatic following\n(Sheet 3, part 1d, but in general symbols).",
"src": "tl-adiabatic-route#1"
},
{
"id": "L05-004",
"lec": "L05",
"type": "calc",
"level": 2,
"q": "Up to a global phase, the Hadamard gate $\\frac1{\\sqrt2}\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix}$ is a rotation by …",
"choices": [
"$\\pi/2$ about $x$",
"$\\pi$ about $z$",
"$\\pi/2$ about $(\\hat x+\\hat z)/\\sqrt2$",
"$\\pi$ about $x$",
"$\\pi$ about $(\\hat x+\\hat z)/\\sqrt2$"
],
"answer": 4,
"why": "$H_{\\rm Had}=(\\sigma_x+\\sigma_z)/\\sqrt2$ and $\\ee^{-\\ii\\pi\\hat{\\vb n}\\cdot\\vb\\sigma/2}=-\\ii\\,\\hat{\\vb n}\\cdot\\vb\\sigma$. (A) and (D) give $\\sigma_x$-type gates (no $z$ part), (B) is a phase gate, (C) has the right axis but half the angle.",
"t": "Synthesising a Hadamard gate · Identify axis and angle",
"s": "With $H=\\frac\\hbar2(\\Omega\\sigma_x+\\Delta\\sigma_z)$ (plus an offset), you can choose $\\Omega$, $\\Delta$ and $t$.\nThe maximum Rabi frequency is $\\Omega/2\\pi=1$ MHz. Use $\\sqrt2\\approx1.4$.",
"src": "tl-hadamard#0"
},
{
"id": "L05-005",
"lec": "L05",
"type": "debug",
"level": 2,
"q": "Why does the target's $2\\pi$ pulse do nothing when the control is in $\\ket r$?",
"choices": [
"The interaction shifts $\\ket{rr}$ by $V\\gg\\Omega$, so the target's $\\ket1\\to\\ket r$ transition is off resonance",
"The target is in a dark state for any laser",
"The control atom absorbs all the laser light",
"The $\\pi$ pulse on the control has already flipped the target",
"Two atoms cannot be in $\\ket r$ because of the Pauli principle"
],
"answer": 0,
"why": "Rydberg–Rydberg interaction $V\\gg\\hbar\\Omega$ detunes the doubly excited state. (C) and (D) invent mechanisms; (B) is wrong; (E) — they are distinguishable atoms, it is the interaction not statistics.",
"t": "Debug a CZ phase table · Why is the target pulse blocked?",
"s": "Rydberg CZ sequence: $\\pi$ pulse on the control ($\\ket1\\leftrightarrow\\ket r$), $2\\pi$ pulse on the target,\n$\\pi$ pulse on the control. A student lists the phases acquired by each input state.",
"src": "tl-cz-debug#1"
},
{
"id": "L05-006",
"lec": "L05",
"type": "lab",
"level": 1,
"q": "During the free evolution (laser off, rotating frame) the Bloch vector …",
"choices": [
"precesses about $z$ at angular frequency $\\Delta$",
"precesses about $x$ at angular frequency $\\Omega$",
"stays fixed",
"relaxes towards the south pole",
"precesses about $z$ at angular frequency $\\Omega$"
],
"answer": 0,
"why": "With the laser off only $\\frac\\hbar2\\Delta\\sigma_z$ remains, i.e. precession about $z$ at the detuning. (C) holds only for $\\Delta=0$; (B) and (E) use the Rabi frequency of a laser that is off; (D) is decay, not coherent evolution.",
"t": "Ramsey fringes in the Bloch-sphere app · Predict the motion",
"s": "Open the Bloch-sphere app in Ramsey mode. Two $\\pi/2$ pulses are separated by a free evolution time\n$T=2$ ms. Watch the Bloch vector during the dark time and vary $\\Delta$.",
"src": "tl-ramsey-lab#0"
},
{
"id": "L05-007",
"lec": "L05",
"type": "calc",
"level": 1,
"q": "Which arrow is the rotation axis $\\hat n$?",
"choices": [
"Arrow 1",
"Arrow 2",
"Arrow 3",
"Arrow 4",
"Arrow 5"
],
"answer": 1,
"why": "$H=\\frac\\hbar2\\vb\\Omega_{\\rm vec}\\cdot\\vb\\sigma$ with $\\vb\\Omega_{\\rm vec}=(\\Omega,0,\\Delta)$ and $\\Delta=\\sqrt3\\,\\Omega$: arrow 2, $30°$ from $z$ towards $x$. Arrow 1 swaps $\\Omega$ and $\\Delta$, arrow 3 has the wrong sign of $\\Omega$, arrow 4 is $\\Delta=\\Omega$, arrow 5 has the wrong sign of $\\Delta$.",
"t": "Read the rotation axis off the Hamiltonian · Name the axis",
"s": "$H=\\frac\\hbar2(\\Omega\\sigma_x+\\Delta\\sigma_z)$ with real $\\Omega$ and $\\Delta=\\sqrt3\\,\\Omega$. The qubit starts in $\\ket0$\n(north pole). Sketch questions are answered by the axis and the cone, so find those numbers first.",
"src": "tl-axis-from-h#0",
"fig": [
{
"f": "quiz_axis_arrows.svg",
"w": 234,
"h": 239
}
]
},
{
"id": "L05-008",
"lec": "L05",
"type": "calc",
"level": 1,
"q": "Which statement is true for $\\Delta\\gg\\Omega$?",
"choices": [
"$\\ket0$ hardly moves, while $\\ket+$ precesses around the equator at rate $\\approx\\Delta$",
"$\\ket0$ and $\\ket+$ both hardly move",
"$\\ket0$ is rapidly inverted, $\\ket+$ hardly moves",
"$\\ket+$ is inverted on a meridian at rate $\\Omega$",
"Every state precesses about $x$"
],
"answer": 0,
"why": "The axis is $\\approx\\hat z$. $\\ket0$ lies on it (no motion); $\\ket+$ is perpendicular and circles at the speed $\\Omega_{\\rm eff}\\approx\\Delta$. (B) forgets the equatorial precession, (C) swaps the states, (D),(E) use the wrong axis.",
"t": "Read the rotation axis off the Hamiltonian · Check the limit $\\Delta\\gg\\Omega$",
"s": "$H=\\frac\\hbar2(\\Omega\\sigma_x+\\Delta\\sigma_z)$ with real $\\Omega$ and $\\Delta=\\sqrt3\\,\\Omega$. The qubit starts in $\\ket0$\n(north pole). Sketch questions are answered by the axis and the cone, so find those numbers first.",
"src": "tl-axis-from-h#3"
},
{
"id": "L05-009",
"lec": "L05",
"type": "concept",
"level": 1,
"q": "Which marked point is reached after half a period?",
"choices": [
"Point 1",
"Point 2",
"Point 3",
"Point 4 (the state does not move)",
"Point 5"
],
"answer": 4,
"why": "A $\\pi$ rotation about the bisector of $\\hat x$ and $-\\hat z$ maps $-\\hat z$ to $+\\hat x$: point 5, $\\ket1\\to\\ket+$ (up to a phase). Point 1 is the result of a resonant $\\pi$ pulse; point 2 is the opposite equator point; point 3 lies off the plane.",
"t": "Sketch a detuned pulse step by step · Locate the far point",
"s": "Sketch the Bloch-sphere trajectory of $\\ket1$ (south pole) under $H=\\frac\\hbar2(\\Omega\\sigma_x-\\Omega\\sigma_z)$, i.e. $\\Delta=-\\Omega$.",
"src": "tl-trajectory-order#1",
"fig": [
{
"f": "quiz_bloch_points.svg",
"w": 232,
"h": 221
}
]
},
{
"id": "L05-010",
"lec": "L05",
"type": "exam",
"level": 3,
"q": "Which sketch shows $E_\\pm(B_z)$ and the two sweep paths correctly?",
"choices": [
"Sketch 1",
"Sketch 2",
"Sketch 3",
"Sketch 4",
"Sketch 5"
],
"answer": 4,
"why": "Sketch 5: hyperbolas $E_\\pm=\\pm\\mu_B\\sqrt{B_x^2+B_z^2}$ with gap $2\\mu_BB_x$; the slow sweep stays on the lower branch, the fast one passes straight along the diabatic line. 1 ignores the coupling, 2 has half the gap, 3 has parabolas instead of hyperbolas with linear asymptotes, 4 swaps slow and fast.",
"t": "Adiabatic rapid passage of an electron spin · Which sketch is correct?",
"s": "An electron spin ($g=2$) sits in a field $\\vb B=B_x\\hat x+B_z(t)\\hat z$ with constant $B_x=10$ mG;\n$B_z$ is swept linearly from $-1$ G to $+1$ G at the rate $\\dot B_z=1$ G/ms. Initially the spin is in the ground state of the field\n$B_z=-1$ G. Hamiltonian: $H=\\mu_B\\,\\vb B\\cdot\\vb\\sigma$. Use $2\\mu_B/h\\approx2.8$ MHz/G and $\\pi^2\\approx10$.",
"src": "tl-exam-spin-arp#4",
"fig": [
{
"f": "quiz_spin_sweep.svg",
"w": 339,
"h": 435
}
]
},
{
"id": "L05-011",
"lec": "L05",
"type": "calc",
"level": 1,
"q": "What is the principal quantum number $n$ of this state (lecture convention, $n'$ = number of radial nodes)?",
"choices": [
"$n=2$",
"$n=3$",
"$n=1$",
"$n=5$",
"$n=4$"
],
"answer": 4,
"why": "$n=n'+\\ell+1=1+2+1=4$. (B) is $n'+\\ell$ (forgetting the $+1$); (A) and (C) forget $\\ell$; (D) adds $\\ell$ twice.",
"t": "From node count to energy and degeneracy · Principal quantum number",
"s": "A hydrogen eigenstate has $n'=1$ radial node and orbital angular momentum $\\ell=2$\n(non-relativistic, no spin). Use $\\mathrm{Ry}\\approx13.6$ eV.",
"src": "hy-quantum-numbers#0"
},
{
"id": "L05-012",
"lec": "L05",
"type": "calc",
"level": 1,
"q": "Which statement about this state is correct?",
"choices": [
"Its parity is $(-1)^n$",
"It has $n-1=3$ nodal surfaces in total and parity $(-1)^\\ell$",
"In sodium the levels with the same $n$ but different $\\ell$ remain degenerate",
"It has only $n'=1$ nodal surface in total",
"Its parity is $(-1)^{n'}$"
],
"answer": 1,
"why": "$n'+\\ell=n-1$ nodal surfaces (radial spheres plus angular cones/planes). Parity comes from $Y_{\\ell m}$ only. (C) is false: the $\\ell$-degeneracy is special to the pure $1/r$ potential and screening lifts it. (A), (E) take the parity from the radial part; (D) forgets the angular nodes.",
"t": "From node count to energy and degeneracy · Check nodes and parity",
"s": "A hydrogen eigenstate has $n'=1$ radial node and orbital angular momentum $\\ell=2$\n(non-relativistic, no spin). Use $\\mathrm{Ry}\\approx13.6$ eV.",
"src": "hy-quantum-numbers#3"
},
{
"id": "L05-013",
"lec": "L05",
"type": "calc",
"level": 1,
"q": "Which expression gives the energy of level $n$ of a hydrogen-like ion with charge $Z$, in Hartree?",
"choices": [
"$E_n=-\\dfrac{Z^2}{2n^2}$",
"$E_n=-\\dfrac{Z}{2n^2}$",
"$E_n=-\\dfrac{Z^2}{n^2}$",
"$E_n=-\\dfrac{Z^2}{2n}$",
"$E_n=-\\dfrac{Z^2}{4n^2}$"
],
"answer": 0,
"why": "$E_h=2\\,{\\rm Ry}$, so $-\\frac{Z^2}{2n^2}E_h=-Z^2\\frac{13.6\\ {\\rm eV}}{n^2}$. (C) mixes Rydberg and Hartree; (B) has the wrong $Z$ power; (D) the wrong $n$ power; (E) has an extra factor 2.",
"t": "Working in atomic units · Which expression is $E_n$?",
"s": "Atomic units: $\\hbar=m_e=e=4\\pi\\epsilon_0=1$. Hydrogen-like ion with $Z=2$, level $n=3$.\nUse $\\alpha\\approx1/137$, $E_h\\approx27$ eV, $a_0\\approx0.53$ Å, $\\hbar\\approx6.6\\times10^{-16}$ eV s.",
"src": "hy-atomic-units#1"
},
{
"id": "L05-014",
"lec": "L05",
"type": "calc",
"level": 1,
"q": "In atomic units all three fine-structure terms carry a factor $1/c^2=\\alpha^2$. What is their typical size for hydrogen?",
"choices": [
"$\\alpha E_h\\approx0.2$ eV",
"$\\alpha^4E_h\\approx8\\times10^{-8}$ eV",
"$\\alpha^3E_h\\approx10^{-5}$ eV",
"$E_h\\approx27$ eV",
"$\\alpha^2E_h\\approx1.5\\times10^{-3}$ eV ($\\sim10^{-4}$ of the binding energy)"
],
"answer": 4,
"why": "$\\alpha^2=5.3\\times10^{-5}$; times $E_h$ gives $1.45$ meV, scaled by $Z^4/n^3$ and factors of order 1. (A) is one power of $\\alpha$ too few, (B) and (C) too many; (D) is the unperturbed scale.",
"t": "Working in atomic units · Size of relativistic corrections",
"s": "Atomic units: $\\hbar=m_e=e=4\\pi\\epsilon_0=1$. Hydrogen-like ion with $Z=2$, level $n=3$.\nUse $\\alpha\\approx1/137$, $E_h\\approx27$ eV, $a_0\\approx0.53$ Å, $\\hbar\\approx6.6\\times10^{-16}$ eV s.",
"src": "hy-atomic-units#5"
},
{
"id": "L05-015",
"lec": "L05",
"type": "calc",
"level": 1,
"q": "What is $\\ev{r^{-1}}_{2p}$ in units of $a_0^{-1}$?",
"choices": [
"$1$",
"$1/2$",
"$1/5$",
"$1/9$",
"$1/4$"
],
"answer": 4,
"why": "$k=-1$, $3!/24=\\frac14$. The virial theorem $\\ev V=2E_n$ gives $\\ev{1/r}=Z/n^2=1/4$ ✓. (C) is $1/\\ev r$, which is not $\\ev{1/r}$.",
"t": "Radial integrals of the 2p state with $\\int x^k\\ee^{-x}=k!$ · Check with the virial theorem",
"s": "Hydrogen ($Z=1$), atomic units: $R_{21}(r)=\\frac1{\\sqrt3}\\left(\\frac 12\\right)^{3/2}r\\,\\ee^{-r/2}$.\nCompute $\\ev{r^k}_{2p}$ in units of $a_0^k$.",
"src": "hy-radial-order#3"
},
{
"id": "L05-016",
"lec": "L05",
"type": "debug",
"level": 2,
"q": "What is the most probable radius of the $2p$ state, in units of $a_0$?",
"choices": [
"$1$",
"$2$",
"$8$",
"$5$",
"$4$"
],
"answer": 4,
"why": "$P\\propto r^4\\ee^{-r/a_0}$ gives $\\frac4r=\\frac1{a_0}$, $r_{\\max}=4a_0$. In general $r_{\\max}=n^2a_0/Z$ for $\\ell=n-1$. (B) is the student's wrong result; (D) is $\\ev r$.",
"t": "Debug the most probable radius · Correct $r_{\\max}$ of 2p",
"s": "A student finds the most probable electron–nucleus distance in the 2p state of hydrogen\nwith $R_{21}\\propto r\\,\\ee^{-r/2a_0}$.",
"src": "hy-spot-rmax#1"
},
{
"id": "L05-017",
"lec": "L05",
"type": "debug",
"level": 2,
"q": "For 2p, $\\ev r=5a_0$ while $r_{\\max}=4a_0$. Why is the mean larger than the maximum?",
"choices": [
"$P(r)$ has a long exponential tail to large $r$",
"It is a coincidence of $\\ell=1$",
"$\\ev r$ includes the angular part",
"The wavefunction is not normalised",
"Because of the $r^2$ volume element, which $r_{\\max}$ ignores"
],
"answer": 0,
"why": "An asymmetric distribution with a tail towards large $r$ has its mean beyond its maximum. (C) the angular part is normalised separately; (E) both $\\ev r$ and $r_{\\max}$ include the $r^2$.",
"t": "Debug the most probable radius · Compare with $\\ev r$",
"s": "A student finds the most probable electron–nucleus distance in the 2p state of hydrogen\nwith $R_{21}\\propto r\\,\\ee^{-r/2a_0}$.",
"src": "hy-spot-rmax#3"
},
{
"id": "L05-018",
"lec": "L05",
"type": "calc",
"level": 2,
"q": "Which statement about the result is correct?",
"choices": [
"Negative, $\\propto Z^4$, and equal to $-\\frac{E_n^2}{2mc^2}\\big[\\frac{4n}{\\ell+1/2}-3\\big]$ at $n=1$, $\\ell=0$",
"Negative and $\\propto Z^2$, like the binding energy",
"Positive, because $p^4\\ge0$",
"Positive and $\\propto Z^4$",
"Negative and independent of $Z$"
],
"answer": 0,
"why": "$-\\frac{Z^4}{8c^2}(8-3)=-\\frac{5Z^4}{8c^2}$ ✓ — the correction is $(Z\\alpha)^2$ times the binding energy $\\propto Z^2$. The minus sign in $W_{\\rm mv}$ makes it negative although $p^4\\ge0$ (C, D); (B), (E) have the wrong $Z$-scaling.",
"t": "Relativistic mass correction of the 1s level · Check sign and scaling",
"s": "Hydrogen-like ion, $Z=2$, 1s state $R_{10}=2Z^{3/2}\\ee^{-Zr}$ (atomic units). In atomic units\n$W_{\\rm mv}=-\\frac{p^4}{8c^2}=-\\frac1{2c^2}(H_0-V)^2$ with $V=-Z/r$. Use $\\alpha^2E_h\\approx1.5$ meV.",
"src": "hy-mass-velocity-1s#5"
},
{
"id": "L05-019",
"lec": "L05",
"type": "exam",
"level": 3,
"q": "Which corrections can split the $3d$ level (not just shift it as a whole)?",
"choices": [
"Mass-velocity and Darwin",
"All three",
"Only Darwin",
"Only spin–orbit; mass-velocity shifts all $3d$ states equally and Darwin vanishes for $\\ell\\ne0$",
"None; $3d$ stays degenerate"
],
"answer": 3,
"why": "$W_{\\rm mv}$ depends on $n,\\ell$ only; $W_D\\propto\\abs{\\psi(0)}^2=0$ for $\\ell=2$; only $W_{SO}$ depends on $j$.",
"t": "Fine-structure splitting of the 3d level · Which corrections split $3d$?",
"s": "Hydrogen, level $3d$. Atomic units:\n$R_{32}=\\frac{4}{81\\sqrt{30}}\\,r^2\\ee^{-r/3}$ and $W_{SO}=\\frac{1}{2c^2r^3}\\vb L\\cdot\\vb S$.\nFind the spin–orbit splitting between the two fine-structure levels. Use $\\alpha^2E_h\\approx1.5$ meV and $h\\approx4.1\\times10^{-15}$ eV s.",
"src": "hy-exam-3d-fine#0"
},
{
"id": "L05-020",
"lec": "L05",
"type": "quiz",
"level": 1,
"q": "Which expression is the probability $P_e(t)$ to find the atom in $\\ket e$?",
"choices": [
"$P_e=\\sin^2(\\Omega_{\\rm eff}t/2)$",
"$P_e=\\dfrac{\\Omega^2}{\\Omega_{\\rm eff}^2}\\sin^2(\\Omega t/2)$",
"$P_e=\\dfrac{\\Delta^2}{\\Omega_{\\rm eff}^2}\\sin^2(\\Omega t/2)$",
"$P_e=\\dfrac{\\Omega^2}{\\Omega_{\\rm eff}^2}\\sin^2\\dfrac{\\Omega_{\\rm eff}t}{2}$",
"$P_e=\\dfrac{\\Delta^2}{\\Omega_{\\rm eff}^2}\\cos^2(\\Omega_{\\rm eff}t/2)$"
],
"answer": 3,
"why": "Test the limits: $P_e(0)=0$ kills the $\\cos^2$ form; $\\Delta\\gg\\Omega$ must give a tiny signal, which kills $\\sin^2(\\Omega_{\\rm eff}t/2)$ (amplitude 1) and $\\Delta^2/\\Omega_{\\rm eff}^2\\to1$. The frequency must be $\\Omega_{\\rm eff}$, not $\\Omega$.",
"t": "Quiz 1 · Q7 — Rabi formula by limits · Which $P_e(t)$?",
"s": "A two-level atom ($\\ket g,\\ket e$) with $H=\\frac\\hbar2\\begin{pmatrix}\\Delta&\\Omega\\\\\\Omega&-\\Delta\\end{pmatrix}$, $\\Omega\\in\\mathbb R$, $\\Omega_{\\rm eff}=\\sqrt{\\Omega^2+\\Delta^2}$, starting in $\\ket g$ at $t=0$.",
"src": "qz1-q7-rabi-formula#0"
},
{
"id": "L05-021",
"lec": "L05",
"type": "quiz",
"level": 1,
"q": "On resonance, what is the shortest time with $P_e=1$?",
"choices": [
"$t=\\pi/\\Omega$",
"$t=2\\pi/\\Omega$",
"$t=\\pi/2\\Omega$",
"$t=4\\pi/\\Omega$",
"$t=\\pi/\\Omega_{\\rm eff}$ with $\\Omega_{\\rm eff}=2\\Omega$"
],
"answer": 0,
"why": "$P_e=\\sin^2(\\Omega t/2)=1$ first at $\\Omega t/2=\\pi/2$, i.e. $t=\\pi/\\Omega$ (a $\\pi$ pulse). $2\\pi/\\Omega$ is the full period of $P_e$ (a $2\\pi$ pulse returns to $\\ket g$). On resonance $\\Omega_{\\rm eff}=\\Omega$.",
"t": "Quiz 1 · Q7 — Rabi formula by limits · $\\pi$-pulse time",
"s": "A two-level atom ($\\ket g,\\ket e$) with $H=\\frac\\hbar2\\begin{pmatrix}\\Delta&\\Omega\\\\\\Omega&-\\Delta\\end{pmatrix}$, $\\Omega\\in\\mathbb R$, $\\Omega_{\\rm eff}=\\sqrt{\\Omega^2+\\Delta^2}$, starting in $\\ket g$ at $t=0$.",
"src": "qz1-q7-rabi-formula#1"
},
{
"id": "L05-022",
"lec": "L05",
"type": "quiz",
"level": 1,
"q": "What happens to the oscillations in $P_e(t)$ for a large detuning $\\Delta$?",
"choices": [
"The amplitude drops, but the frequency stays $\\Omega$",
"The frequency increases to $\\sqrt{\\Omega^2+\\Delta^2}$ and the amplitude drops to $\\Omega^2/(\\Omega^2+\\Delta^2)$",
"The frequency drops to $|\\Omega|-|\\Delta|$ and the amplitude to $\\Omega/(|\\Omega|+|\\Delta|)$",
"The frequency increases to $|\\Omega|+|\\Delta|$ and the amplitude to $\\Omega/(|\\Omega|+|\\Delta|)$",
"The oscillations stop completely"
],
"answer": 1,
"why": "Both frequency and amplitude follow from $\\Omega_{\\rm eff}$: faster ($\\Omega_{\\rm eff}>\\Omega$) and weaker ($\\Omega^2/\\Omega_{\\rm eff}^2<1$). Frequencies add in quadrature, not linearly; the oscillation never disappears, it just becomes small.",
"t": "Quiz 1 · Q8 — large detuning · Large $\\Delta$: oscillations",
"s": "A two-level atom ($\\ket g,\\ket e$) with $H=\\frac\\hbar2\\begin{pmatrix}\\Delta&\\Omega\\\\\\Omega&-\\Delta\\end{pmatrix}$, $\\Omega\\in\\mathbb R$, $\\Omega_{\\rm eff}=\\sqrt{\\Omega^2+\\Delta^2}$, starting in $\\ket g$ at $t=0$.",
"src": "qz1-q8-large-detuning#0"
},
{
"id": "L05-023",
"lec": "L05",
"type": "quiz",
"level": 1,
"q": "For $\\Delta\\gg\\Omega$, by how much is the energy of the $\\ket g$-like level shifted from its uncoupled value $\\hbar\\Delta/2$?",
"choices": [
"$\\hbar\\Omega^2/2|\\Delta|$",
"$\\hbar\\Omega/2$",
"$\\hbar\\Omega^2/4|\\Delta|$ (second-order perturbation)",
"$\\hbar|\\Delta|/2$",
"$\\hbar\\Omega^2/\\Delta^2$"
],
"answer": 2,
"why": "Coupling $\\hbar\\Omega/2$, level spacing $\\hbar\\Delta$: $\\delta E=(\\hbar\\Omega/2)^2/(\\hbar\\Delta)=\\hbar\\Omega^2/4\\Delta$. $\\hbar\\Omega/2$ is the first-order resonance splitting; $\\hbar\\Omega^2/\\Delta^2$ is dimensionally wrong.",
"t": "Quiz 1 · Q8 — large detuning · Light shift",
"s": "A two-level atom ($\\ket g,\\ket e$) with $H=\\frac\\hbar2\\begin{pmatrix}\\Delta&\\Omega\\\\\\Omega&-\\Delta\\end{pmatrix}$, $\\Omega\\in\\mathbb R$, $\\Omega_{\\rm eff}=\\sqrt{\\Omega^2+\\Delta^2}$, starting in $\\ket g$ at $t=0$.",
"src": "qz1-q8-large-detuning#3"
},
{
"id": "L05-024",
"lec": "L05",
"type": "quiz",
"level": 1,
"q": "What is the motion of the Bloch vector on resonance, $\\Delta=0$, $\\Omega$ real?",
"choices": [
"No motion",
"Rotation about the $z$ axis",
"A spiral from the north to the south pole",
"Rotation about an axis tilted from $x$ by $\\arcsin(\\Omega_{\\rm eff}/\\Omega)$",
"Rotation about the $x$ axis"
],
"answer": 4,
"why": "$H=\\frac\\hbar2\\Omega\\sigma_x$ generates a rotation about $x$ with angular frequency $\\Omega$: the vector goes pole → equator → other pole. Rotation about $z$ is the pure detuning term; $\\arcsin(\\Omega_{\\rm eff}/\\Omega)$ is $>1$ and meaningless.",
"t": "Quiz 1 · Q9 — Bloch-sphere motion · Motion at $\\Delta=0$",
"s": "A two-level atom ($\\ket g,\\ket e$) with $H=\\frac\\hbar2\\begin{pmatrix}\\Delta&\\Omega\\\\\\Omega^*&-\\Delta\\end{pmatrix}$, $\\Omega\\in\\mathbb R$, $\\Omega_{\\rm eff}=\\sqrt{\\Omega^2+\\Delta^2}$, starting in $\\ket g$ at $t=0$. The figure defines the Bloch sphere.",
"src": "qz1-q9-bloch-resonance#0",
"fig": [
{
"f": "quiz_bloch_axes.svg",
"w": 232,
"h": 221
}
]
},
{
"id": "L05-025",
"lec": "L05",
"type": "quiz",
"level": 1,
"q": "For $\\Delta\\gg\\Omega$, about which axis does the Bloch vector rotate?",
"choices": [
"An axis close to $z$, tilted by about $\\Omega/\\Delta$ towards $x$",
"The $y$ axis",
"The $x$ axis",
"The $z$ axis exactly, with a frequency $\\Omega$",
"No rotation at all"
],
"answer": 0,
"why": "The rotation vector is $(\\Omega,0,\\Delta)$, magnitude $\\Omega_{\\rm eff}$. For $\\Delta\\gg\\Omega$ it nearly points along $z$, so the vector from the north pole only wobbles slightly: small $P_e$.",
"t": "Quiz 1 · Q9 — Bloch-sphere motion · Large detuning",
"s": "A two-level atom ($\\ket g,\\ket e$) with $H=\\frac\\hbar2\\begin{pmatrix}\\Delta&\\Omega\\\\\\Omega^*&-\\Delta\\end{pmatrix}$, $\\Omega\\in\\mathbb R$, $\\Omega_{\\rm eff}=\\sqrt{\\Omega^2+\\Delta^2}$, starting in $\\ket g$ at $t=0$. The figure defines the Bloch sphere.",
"src": "qz1-q9-bloch-resonance#1",
"fig": [
{
"f": "quiz_bloch_axes.svg",
"w": 232,
"h": 221
}
]
},
{
"id": "L05-026",
"lec": "L05",
"type": "quiz",
"level": 1,
"q": "The coupling is changed to $\\Omega=\\ii\\Omega_0$ (purely imaginary), still $\\Delta=0$. About which axis does the Bloch vector rotate?",
"choices": [
"The $z$ axis",
"The $x$ axis",
"The $y$ axis",
"No rotation",
"The $y$ axis, but only after a $\\pi$ pulse"
],
"answer": 2,
"why": "$H=\\frac\\hbar2(\\mathrm{Re}\\,\\Omega\\,\\sigma_x-\\mathrm{Im}\\,\\Omega\\,\\sigma_y)$: the phase of the coupling sets the azimuth of the rotation axis in the $xy$ plane; the Rabi frequency is unchanged. A phase $\\pi/2$ rotates the axis from $x$ to $\\mp y$.",
"t": "Quiz 1 · Q9 — Bloch-sphere motion · Imaginary coupling",
"s": "A two-level atom ($\\ket g,\\ket e$) with $H=\\frac\\hbar2\\begin{pmatrix}\\Delta&\\Omega\\\\\\Omega^*&-\\Delta\\end{pmatrix}$, $\\Omega\\in\\mathbb R$, $\\Omega_{\\rm eff}=\\sqrt{\\Omega^2+\\Delta^2}$, starting in $\\ket g$ at $t=0$. The figure defines the Bloch sphere.",
"src": "qz1-q9-bloch-resonance#2",
"fig": [
{
"f": "quiz_bloch_axes.svg",
"w": 232,
"h": 221
}
]
},
{
"id": "L05-027",
"lec": "L05",
"type": "quiz",
"level": 1,
"q": "On resonance, where is the Bloch vector after $\\Omega t=\\pi/2$, starting from $\\ket g$?",
"choices": [
"On the equator (equal superposition of $\\ket g$ and $\\ket e$)",
"Still at the north pole",
"On the $x$ axis, along the rotation axis",
"At the south pole ($\\ket e$)",
"On the $z$ axis, tilted by $\\arcsin(\\Omega_{\\rm eff}/\\Omega)$"
],
"answer": 0,
"why": "A rotation by $\\pi/2$ about $x$ takes the north pole to the equator ($P_e=\\sin^2(\\pi/4)=1/2$). The rotation axis itself stays fixed; the vector moves perpendicular to it.",
"t": "Quiz 1 · Q9 — Bloch-sphere motion · After a $\\pi/2$ pulse",
"s": "A two-level atom ($\\ket g,\\ket e$) with $H=\\frac\\hbar2\\begin{pmatrix}\\Delta&\\Omega\\\\\\Omega^*&-\\Delta\\end{pmatrix}$, $\\Omega\\in\\mathbb R$, $\\Omega_{\\rm eff}=\\sqrt{\\Omega^2+\\Delta^2}$, starting in $\\ket g$ at $t=0$. The figure defines the Bloch sphere.",
"src": "qz1-q9-bloch-resonance#3",
"fig": [
{
"f": "quiz_bloch_axes.svg",
"w": 232,
"h": 221
}
]
},
{
"id": "L05-028",
"lec": "L05",
"type": "exam",
"level": 3,
"q": "Why does the Rabi frequency depend on the polarisation of the laser?",
"choices": [
"Because $\\hbar\\Omega=-\\vb d_{eg}\\cdot\\vb E_0$ contains the projection of the dipole matrix element on the field polarisation",
"Because only linearly polarised light carries intensity",
"It does not: $\\Omega$ depends on the intensity alone",
"Because the polarisation changes the laser frequency $\\omega_L$ and hence $\\Delta$",
"Because the polarisation changes the excited-state lifetime $1/\\Gamma$"
],
"answer": 0,
"why": "The coupling is a scalar product $\\vb d\\cdot\\vb E_0$, so a polarisation orthogonal to $\\vb d_{eg}$ gives $\\Omega=0$ (selection rules). (C) is the tempting \"only intensity\" statement; (D), (E) mix up unrelated quantities.",
"t": "Two-level atom in a red-detuned beam — convention, light shift, trap depth · Polarisation dependence of $\\Omega$",
"s": "In the rotating frame and in the basis $(\\ket g,\\ket e)$ a two-level atom is described by\n$H=\\frac\\hbar2\\begin{pmatrix}\\Delta&\\Omega\\\\\\Omega&-\\Delta\\end{pmatrix}$ with $\\Delta=\\omega_L-\\omega_0$ and real $\\Omega>0$.\nThe laser is red detuned, $\\Delta/2\\pi=-40$ MHz, and $\\Omega/2\\pi=4$ MHz (all energies below are $E/h$).\nUse $h\\times1\\,\\mathrm{MHz}/k_B\\approx48\\,\\mu$K.",
"src": "pe-exam-light-shift#2"
},
{
"id": "L05-029",
"lec": "L05",
"type": "exam",
"level": 3,
"q": "Which expression gives the second-order energy shift $E_g^{(2)}/\\hbar$ of $\\ket g$ for $\\Omega\\ll|\\Delta|$, with the signed detuning $\\Delta$?",
"choices": [
"$\\dfrac{\\Omega^2}{\\Delta}$",
"$\\dfrac{\\Omega}{2\\Delta}$",
"$\\dfrac{\\Omega^2}{2\\Delta}$",
"$-\\dfrac{\\Omega^2}{4\\Delta}$",
"$\\dfrac{\\Omega^2}{4\\Delta}$"
],
"answer": 4,
"why": "$E^{(2)}=|\\bra eV\\ket g|^2/(E_g-E_e)=(\\hbar\\Omega/2)^2/(\\hbar\\Delta)$. (A) and (C) lose factors 4 and 2 from the off-diagonal element $\\hbar\\Omega/2$; (D) has the wrong sign (for $\\Delta<0$ the shift must be negative); (B) has the wrong power.",
"t": "Two-level atom in a red-detuned beam — convention, light shift, trap depth · Second-order light-shift formula",
"s": "In the rotating frame and in the basis $(\\ket g,\\ket e)$ a two-level atom is described by\n$H=\\frac\\hbar2\\begin{pmatrix}\\Delta&\\Omega\\\\\\Omega&-\\Delta\\end{pmatrix}$ with $\\Delta=\\omega_L-\\omega_0$ and real $\\Omega>0$.\nThe laser is red detuned, $\\Delta/2\\pi=-40$ MHz, and $\\Omega/2\\pi=4$ MHz (all energies below are $E/h$).\nUse $h\\times1\\,\\mathrm{MHz}/k_B\\approx48\\,\\mu$K.",
"src": "pe-exam-light-shift#4"
},
{
"id": "L05-030",
"lec": "L05",
"type": "exam",
"level": 3,
"q": "What is the $1s$ binding energy of positronium (e$^+$e$^-$) compared with hydrogen?",
"choices": [
"Twice as large, $27.2$ eV",
"The same, $13.6$ eV, since the charges are the same",
"Half: $6.8$ eV, because the reduced mass is $m_e/2$",
"$1836$ times smaller",
"$4$ times smaller, $3.4$ eV"
],
"answer": 2,
"why": "$E\\propto\\mu$ and $\\mu=m_e/2$. (B) forgets the mass dependence; (E) uses $\\mu^2$.",
"t": "Exotic and highly charged hydrogen-like atoms — scaling of energies and radii · Positronium binding energy",
"s": "Hydrogen-like systems follow from the Bohr model by replacing $m_e\\to$ reduced mass and $e^2\\to Ze^2$.\nUse $\\mathrm{Ry}\\approx13.6$ eV, $hc\\approx1240$ eV nm, $a_0\\approx5.3\\times10^4$ fm, $m_\\mu\\approx207\\,m_e$, $m_p\\approx1836\\,m_e$\n(so the $\\mu^-p$ reduced mass is $\\approx186\\,m_e$). Neglect relativistic and QED corrections.",
"src": "pe-exam-exotic-atoms#0"
},
{
"id": "L05-031",
"lec": "L05",
"type": "exam",
"level": 3,
"q": "How does the Bohr radius of muonic hydrogen compare with that of ordinary hydrogen?",
"choices": [
"About $186$ times smaller, since $a=a_0\\,m_e/\\mu_{\\rm red}$",
"About $1836$ times smaller",
"The same, only the energy changes",
"About $207$ times larger",
"About $186^2$ times smaller"
],
"answer": 0,
"why": "$a\\propto1/\\mu_{\\rm red}$ with $\\mu_{\\rm red}\\approx186\\,m_e$ (not $m_\\mu$, and not $m_p$); (E) confuses the radius with the energy-density scaling.",
"t": "Exotic and highly charged hydrogen-like atoms — scaling of energies and radii · Size of muonic hydrogen",
"s": "Hydrogen-like systems follow from the Bohr model by replacing $m_e\\to$ reduced mass and $e^2\\to Ze^2$.\nUse $\\mathrm{Ry}\\approx13.6$ eV, $hc\\approx1240$ eV nm, $a_0\\approx5.3\\times10^4$ fm, $m_\\mu\\approx207\\,m_e$, $m_p\\approx1836\\,m_e$\n(so the $\\mu^-p$ reduced mass is $\\approx186\\,m_e$). Neglect relativistic and QED corrections.",
"src": "pe-exam-exotic-atoms#1"
},
{
"id": "L05-032",
"lec": "L05",
"type": "concept",
"level": 2,
"q": "What is $|\\Delta|/\\Omega$ for curve 1?",
"choices": [
"$1/4$",
"$1$",
"$\\sqrt3$",
"$2$",
"$3$"
],
"answer": 2,
"why": "Amplitude $\\Omega^2/(\\Omega^2+\\Delta^2)=1/4$ gives $\\Delta^2=3\\Omega^2$; check: the period is halved. $3$ forgets the square root.",
"t": "Read Rabi oscillations · Detuning from amplitude",
"s": "A two-level atom starts in $\\ket g$ and is driven with the same Rabi frequency $\\Omega$ at three different detunings $\\Delta$. The figure shows $P_e(t)$.",
"src": "fig-rabi-traces#1",
"fig": [
{
"f": "quiz_rabi_traces.svg",
"w": 338,
"h": 233
}
]
},
{
"id": "L05-033",
"lec": "L05",
"type": "concept",
"level": 2,
"q": "What is $|\\Delta|/2\\pi$ for curve 3?",
"choices": [
"$0.5$ MHz",
"$0.25$ MHz",
"$1.41$ MHz",
"$2$ MHz",
"$1$ MHz"
],
"answer": 4,
"why": "Amplitude $1/2$ means $|\\Delta|=\\Omega$, hence $1$ MHz. $1.41$ MHz is the oscillation frequency $\\Omega_{\\rm eff}/2\\pi$.",
"t": "Read Rabi oscillations · Second detuning",
"s": "A two-level atom starts in $\\ket g$ and is driven with the same Rabi frequency $\\Omega$ at three different detunings $\\Delta$. The figure shows $P_e(t)$.",
"src": "fig-rabi-traces#2",
"fig": [
{
"f": "quiz_rabi_traces.svg",
"w": 338,
"h": 233
}
]
},
{
"id": "L05-034",
"lec": "L05",
"type": "concept",
"level": 2,
"q": "What is $\\Omega/2\\pi$?",
"choices": [
"$0.5$ MHz",
"$1$ MHz",
"$4$ MHz",
"$2$ MHz",
"$8$ MHz"
],
"answer": 3,
"why": "The minimal gap, at $\\Delta=0$, equals $\\hbar\\Omega$: from $-1$ to $+1$ MHz, i.e. $2$ MHz. $1$ MHz is the shift of one level only.",
"t": "Read an avoided crossing · Coupling strength",
"s": "Two coupled states $\\ket a,\\ket b$: $H=\\frac\\hbar2(\\Delta\\sigma_z+\\Omega\\sigma_x)$. The figure shows the eigenenergies (solid) and the uncoupled energies (dashed).",
"src": "fig-avoided-crossing#0",
"fig": [
{
"f": "quiz_avoided_crossing.svg",
"w": 338,
"h": 271
}
]
},
{
"id": "L05-035",
"lec": "L05",
"type": "concept",
"level": 2,
"q": "Far to the left ($\\Delta\\ll-\\Omega$), which state is the upper branch $E_+$ close to?",
"choices": [
"$\\ket b$",
"$(\\ket a+\\ket b)/\\sqrt2$",
"$\\ket a$",
"$(\\ket a-\\ket b)/\\sqrt2$",
"It depends on the sign of $\\Omega$"
],
"answer": 0,
"why": "Follow the dashed lines: the one labelled $\\ket a$ rises to the right, so on the left it is below and $E_+$ is $\\ket b$. Equal superpositions occur only near $\\Delta=0$.",
"t": "Read an avoided crossing · Character of a branch",
"s": "Two coupled states $\\ket a,\\ket b$: $H=\\frac\\hbar2(\\Delta\\sigma_z+\\Omega\\sigma_x)$. The figure shows the eigenenergies (solid) and the uncoupled energies (dashed).",
"src": "fig-avoided-crossing#1",
"fig": [
{
"f": "quiz_avoided_crossing.svg",
"w": 338,
"h": 271
}
]
},
{
"id": "L05-036",
"lec": "L05",
"type": "concept",
"level": 2,
"q": "The system starts in $\\ket b$ at $\\Delta/2\\pi=-8$ MHz and $\\Delta$ is swept slowly to $+8$ MHz. Where does it end?",
"choices": [
"Close to $\\ket a$",
"Close to $\\ket b$",
"In an equal superposition",
"On the lower branch",
"Oscillating between $\\ket a$ and $\\ket b$"
],
"answer": 0,
"why": "Adiabatic following keeps it on $E_+$, which turns from $\\ket b$ into $\\ket a$. A fast (diabatic) sweep would follow the dashed line and stay $\\ket b$.",
"t": "Read an avoided crossing · Slow sweep",
"s": "Two coupled states $\\ket a,\\ket b$: $H=\\frac\\hbar2(\\Delta\\sigma_z+\\Omega\\sigma_x)$. The figure shows the eigenenergies (solid) and the uncoupled energies (dashed).",
"src": "fig-avoided-crossing#2",
"fig": [
{
"f": "quiz_avoided_crossing.svg",
"w": 338,
"h": 271
}
]
},
{
"id": "L05-037",
"lec": "L05",
"type": "concept",
"level": 2,
"q": "Which path is a resonant pulse with real positive $\\Omega$?",
"choices": [
"Path 1",
"Path 2",
"Path 3",
"Path 4",
"Paths 2 and 4"
],
"answer": 3,
"why": "Real $\\Omega$, $\\Delta=0$: rotation about $x$, a meridian in the $y$–$z$ plane heading to $-y$, path 4. Path 2 is also a meridian but in the $x$–$z$ plane.",
"t": "Identify pulses on the Bloch sphere · Resonant real coupling",
"s": "Four pulses start in $\\ket g$, with $H=\\frac\\hbar2\\begin{pmatrix}\\Delta&\\Omega\\\\\\Omega^*&-\\Delta\\end{pmatrix}$. The figure shows the paths of the Bloch vector; arrows give the direction.",
"src": "fig-bloch-paths#0",
"fig": [
{
"f": "quiz_bloch_paths.svg",
"w": 280,
"h": 267
}
]
},
{
"id": "L05-038",
"lec": "L05",
"type": "concept",
"level": 2,
"q": "Which path belongs to $\\Delta=\\Omega>0$?",
"choices": [
"Path 1",
"Path 2",
"Path 3",
"Path 4",
"Paths 1 and 3"
],
"answer": 2,
"why": "The axis $(\\hat x+\\hat z)/\\sqrt2$ is at $45°$: the cone from the north pole reaches exactly the equator at $+x$, path 3.",
"t": "Identify pulses on the Bloch sphere · Detuning equals coupling",
"s": "Four pulses start in $\\ket g$, with $H=\\frac\\hbar2\\begin{pmatrix}\\Delta&\\Omega\\\\\\Omega^*&-\\Delta\\end{pmatrix}$. The figure shows the paths of the Bloch vector; arrows give the direction.",
"src": "fig-bloch-paths#1",
"fig": [
{
"f": "quiz_bloch_paths.svg",
"w": 280,
"h": 267
}
]
},
{
"id": "L05-039",
"lec": "L05",
"type": "concept",
"level": 2,
"q": "Which path has the largest $|\\Delta|/\\Omega$?",
"choices": [
"Path 1",
"Path 2",
"Path 3",
"Path 4",
"All four have the same"
],
"answer": 0,
"why": "A large detuning tilts the axis towards $z$, so the circle stays small around the north pole and never reaches the equator: path 1.",
"t": "Identify pulses on the Bloch sphere · Largest detuning",
"s": "Four pulses start in $\\ket g$, with $H=\\frac\\hbar2\\begin{pmatrix}\\Delta&\\Omega\\\\\\Omega^*&-\\Delta\\end{pmatrix}$. The figure shows the paths of the Bloch vector; arrows give the direction.",
"src": "fig-bloch-paths#3",
"fig": [
{
"f": "quiz_bloch_paths.svg",
"w": 280,
"h": 267
}
]
},
{
"id": "L05-040",
"lec": "L05",
"type": "concept",
"level": 2,
"q": "Which panel is the $3d$ state?",
"choices": [
"Panel 1",
"Panel 2",
"Panel 3",
"Panel 4",
"Panels 3 and 4"
],
"answer": 1,
"why": "Radial nodes $=n-\\ell-1=0$ for $3d$: a single hump, panel 2.",
"t": "Read hydrogen radial densities · Find 3d",
"s": "The figure shows the radial probability densities $r^2R_{n\\ell}^2$ of four hydrogen states.",
"src": "fig-radial-densities#0",
"fig": [
{
"f": "quiz_radial_densities.svg",
"w": 338,
"h": 396
}
]
},
{
"id": "L05-041",
"lec": "L05",
"type": "concept",
"level": 2,
"q": "Which panel has the largest $|\\psi(0)|^2$?",
"choices": [
"Panel 1",
"Panel 2",
"Panels 3 and 4 equally",
"Panel 4",
"Panel 3"
],
"answer": 4,
"why": "Only $s$ states are non-zero at the origin (panels 3 and 4), with $|\\psi(0)|^2\\propto1/n^3$: the $2s$ state of panel 3 wins.",
"t": "Read hydrogen radial densities · Density at the nucleus",
"s": "The figure shows the radial probability densities $r^2R_{n\\ell}^2$ of four hydrogen states.",
"src": "fig-radial-densities#3",
"fig": [
{
"f": "quiz_radial_densities.svg",
"w": 338,
"h": 396
}
]
},
{
"id": "L06-001",
"lec": "L06",
"type": "calc",
"level": 1,
"q": "Exactly, $\\omega'=\\omega\\sqrt{1+\\epsilon}\\approx\\omega(1+\\frac\\epsilon2-\\frac{\\epsilon^2}8)$ and $E_0=\\frac12\\hbar\\omega'$. Which statement is correct?",
"choices": [
"The first-order result agrees with the linear term of the exact expansion; the second-order correction to the ground state is negative",
"The first-order result is exact because $W$ is quadratic in $x$",
"The second-order correction is positive because the trap gets stiffer",
"The first-order result disagrees with the exact expansion by a factor 2",
"The second-order correction vanishes because $\\mel nWn$ is non-zero"
],
"answer": 0,
"why": "The $\\epsilon^2$ term of $E_0$ is $-\\frac{\\epsilon^2}{16}\\hbar\\omega<0$ — the ground state is always pushed down at second order (the coupling $\\mel 2W0\\ne0$ produces it). (B) and (C) ignore the $-\\epsilon^2/8$ term; (D) is wrong, the linear terms agree; (E) mixes up diagonal and off-diagonal elements.",
"t": "First-order shift from a stiffer trap · Check against the exact result",
"s": "An atom sits in a harmonic trap $H_0=\\frac{p^2}{2m}+\\frac12m\\omega^2x^2$ with $\\omega/2\\pi=1$ kHz.\nAn extra laser beam makes the trap slightly stiffer: $W=\\frac12m\\,\\epsilon\\,\\omega^2x^2$ with\n$\\epsilon=4\\,\\%$. Treat $W$ as a perturbation.",
"src": "pt-first-order-stiffness#3"
},
{
"id": "L06-002",
"lec": "L06",
"type": "calc",
"level": 1,
"q": "What happens to the upper level $\\ket2$ at second order?",
"choices": [
"It moves down by the same amount (both levels shift together)",
"It is unshifted",
"It moves down by $\\abs{W_{21}}^2/(E_2-E_1)$",
"It moves up by twice that amount",
"It moves up by $\\abs{W_{21}}^2/(E_2-E_1)$ — the levels repel"
],
"answer": 4,
"why": "Second-order shifts of a coupled pair are equal and opposite; the trace is conserved. (A), (C) violate that; (B) ignores the coupling; (D) double-counts.",
"t": "Second order — level repulsion and its sign · What happens to the upper level?",
"s": "Two levels $\\ket1$, $\\ket2$ with $E_2-E_1=h\\times10$ GHz are coupled by $W$ with $\\mel2W1=h\\times1$ GHz and\n$\\mel1W1=\\mel2W2=0$.",
"src": "pt-level-repulsion#4"
},
{
"id": "L06-003",
"lec": "L06",
"type": "concept",
"level": 1,
"q": "Which statement is correct for the perturbation $W=\\lambda x^3$ of the oscillator?",
"choices": [
"$E_n^{(1)}\\ne0$ for even $n$",
"$E_n^{(1)}=0$ and the first-order state correction vanishes too",
"$W$ couples $\\ket n$ only to $\\ket{n\\pm2}$",
"$E_n^{(1)}=0$, but $W$ couples $\\ket n$ to $\\ket{n\\pm1},\\ket{n\\pm3}$, so the shift starts at second order $\\propto\\lambda^2$",
"$E_n^{(1)}=\\lambda\\ev{x^3}\\ne0$ for every $n$"
],
"answer": 3,
"why": "$x^3$ is odd, so $\\mel nWn=0$; $x^3\\propto(a+a^\\dagger)^3$ changes $n$ by $\\pm1$ or $\\pm3$. Since $W_{kn}\\ne0$ for $k\\ne n$, $\\ket{n^{(1)}}\\ne0$ (quiz Q16: \"false\"). (A), (E) ignore parity; (B) confuses the vanishing diagonal element with the vanishing of the off-diagonal ones; (C) is the rule for even operators.",
"t": "Which matrix elements vanish? (parity and rotations) · Oscillator with $W=\\lambda x^3$",
"s": "Before computing anything, decide by symmetry which perturbation-theory terms can be non-zero.\n$\\ket n$: oscillator eigenstates (parity $(-1)^n$); $\\ket{n\\ell m}$: hydrogen (parity $(-1)^\\ell$).",
"src": "pt-parity-selection#0"
},
{
"id": "L06-004",
"lec": "L06",
"type": "concept",
"level": 1,
"q": "Which states contribute to the second-order shift of $\\ket{1s}$ in a field along $z$?",
"choices": [
"all $\\ket{ns}$",
"all $\\ket{np}$ with $m=0,\\pm1$",
"only $\\ket{2p,m=0}$",
"all $\\ket{np,m=0}$ (and the continuum $p$ states)",
"all $\\ket{nd,m=0}$"
],
"answer": 3,
"why": "$z\\propto rY_{10}$ connects $\\ell=0$ only to $\\ell=1$ with $\\Delta m=0$. All $n$ contribute, including the continuum. (A) violates parity; (B) $\\Delta m=\\pm1$ needs $x,y$; (C) neglects the higher $n$; (E) violates $\\Delta\\ell=\\pm1$.",
"t": "Which matrix elements vanish? (parity and rotations) · Hydrogen with $W=e\\mathcal Ez$",
"s": "Before computing anything, decide by symmetry which perturbation-theory terms can be non-zero.\n$\\ket n$: oscillator eigenstates (parity $(-1)^n$); $\\ket{n\\ell m}$: hydrogen (parity $(-1)^\\ell$).",
"src": "pt-parity-selection#2"
},
{
"id": "L06-005",
"lec": "L06",
"type": "concept",
"level": 1,
"q": "Which of these perturbations connects states of different orbital angular momentum $\\ell$ (so it is not diagonal in $\\ell$)?",
"choices": [
"$p^4$",
"$\\delta^{(3)}(\\vb r)$",
"$1/r^3$",
"$\\vb L\\cdot\\vb S$",
"$z$"
],
"answer": 4,
"why": "Anything that commutes with $\\vb L^2$ (functions of $r$, $p^2$, $\\delta(\\vb r)$, $\\vb L\\cdot\\vb S$) cannot change $\\ell$; the odd operator $z$ changes $\\ell$ by $\\pm1$.",
"t": "Which matrix elements vanish? (parity and rotations) · Which perturbation mixes different $\\ell$?",
"s": "Before computing anything, decide by symmetry which perturbation-theory terms can be non-zero.\n$\\ket n$: oscillator eigenstates (parity $(-1)^n$); $\\ket{n\\ell m}$: hydrogen (parity $(-1)^\\ell$).",
"src": "pt-parity-selection#3"
},
{
"id": "L06-006",
"lec": "L06",
"type": "estimate",
"level": 2,
"q": "Which approximation applies to the bound electron, and why?",
"choices": [
"Adiabatic — the electron follows the $1s$ state of the new nucleus",
"Neither; time-dependent PT is needed",
"Sudden, because the decay is a rare event",
"Adiabatic, because the emitted electron is light",
"Sudden — the change takes $\\ll\\hbar/\\Delta E\\sim10^{-17}$ s, so the wavefunction is frozen"
],
"answer": 4,
"why": "$\\hbar/E_h=2.4\\times10^{-17}$ s is the atomic time scale; the change is faster. Sudden ⇒ project the old state on the new eigenstates. (A) would require a switching time much longer than $10^{-17}$ s; (D), (C) give reasons unrelated to time scales.",
"t": "Sudden change of the nuclear charge · Sudden or adiabatic?",
"s": "A tritium atom (hydrogen-like, $Z=1$) is in its $1s$ state. The nucleus undergoes $\\beta^-$ decay,\n$Z\\to Z+1=2$; the emitted electron (kinetic energy $\\sim10$ keV) leaves in $\\sim10^{-18}$ s.",
"src": "pt-sudden-beta-decay#0"
},
{
"id": "L06-007",
"lec": "L06",
"type": "estimate",
"level": 2,
"q": "Where does the missing probability $1-P$ end up?",
"choices": [
"In $2p$ states",
"In all states equally",
"In the $2s$ state only",
"Nowhere — $P=1$ exactly",
"In $2s$, $3s$, … and the continuum ($s$ states only)"
],
"answer": 4,
"why": "The perturbation is spherically symmetric, so only $\\ell=0$, $m=0$ states have non-zero overlap — including the $ns$ with $n\\ge3$ and the continuum (C is too restrictive).",
"t": "Sudden change of the nuclear charge · Where does the rest go?",
"s": "A tritium atom (hydrogen-like, $Z=1$) is in its $1s$ state. The nucleus undergoes $\\beta^-$ decay,\n$Z\\to Z+1=2$; the emitted electron (kinetic energy $\\sim10$ keV) leaves in $\\sim10^{-18}$ s.",
"src": "pt-sudden-beta-decay#3"
},
{
"id": "L06-008",
"lec": "L06",
"type": "exam",
"level": 3,
"q": "The usual criterion $\\abs{W_{n\\pm1,n}}\\ll\\hbar\\omega$ reads $e\\mathcal E\\ell_0/\\sqrt2\\ll\\hbar\\omega$ (here $e\\mathcal E\\ell_0/\\sqrt2h\\approx2.7$ MHz against $\\omega/2\\pi=1$ MHz). What follows?",
"choices": [
"The criterion is satisfied, so PT is justified",
"PT is irrelevant, because the ion is classical",
"The criterion is violated, so the result must be wrong",
"The criterion is marginal or violated, yet second order is exact because all higher orders vanish for a linear perturbation of the oscillator",
"The criterion is violated, so the energy shift is first order"
],
"answer": 3,
"why": "The criterion is sufficient, not necessary; the series terminates because $W$ is linear in $x$ (completing the square). (A) misreads the numbers ($2.7>1$); (C) ignores that the exact shift is $\\frac12e\\mathcal Ex_0$; (B), (E) are false.",
"t": "Trapped ion in a static field — perturbation theory meets the exact answer · Check validity",
"s": "A $^{40}$Ca$^+$ ion (charge $+e$, $m\\approx6.6\\times10^{-26}$ kg) is held in a harmonic trap with $\\omega/2\\pi=1$ MHz along $x$\n($\\omega\\approx6\\times10^6$ s$^{-1}$, $\\omega^2\\approx4\\times10^{13}$ s$^{-2}$). A stray static field $\\mathcal E=1$ V/m points along $x$: $W=-e\\mathcal Ex$.\nUse $e\\approx1.6\\times10^{-19}$ C and $h\\approx6.6\\times10^{-34}$ J s.",
"src": "pt-exam-charged-oscillator#4"
},
{
"id": "L06-009",
"lec": "L06",
"type": "exam",
"level": 3,
"q": "Which sketch shows $V(x)$ and its levels with and without the field, together with the correct induced dipole?",
"choices": [
"Sketch i, with $d=ex_0$",
"Sketch ii, with $d=0$",
"Sketch iii, with $d=ex_0$",
"Sketch iv, with $d=-ex_0$",
"Sketch v, with $d=0$"
],
"answer": 0,
"why": "In sketch i the parabola keeps its width, moves by $x_0$ and drops by $\\frac12m\\omega^2x_0^2$, so all levels drop equally: the prototype of the quadratic Stark effect, $d=ex_0=\\alpha\\mathcal E$ with $\\alpha=e^2/m\\omega^2$. A linear term cannot change the curvature (ii), and iii, iv, v miss the downward shift or the full displacement.",
"t": "Trapped ion in a static field — perturbation theory meets the exact answer · Which sketch is correct?",
"s": "A $^{40}$Ca$^+$ ion (charge $+e$, $m\\approx6.6\\times10^{-26}$ kg) is held in a harmonic trap with $\\omega/2\\pi=1$ MHz along $x$\n($\\omega\\approx6\\times10^6$ s$^{-1}$, $\\omega^2\\approx4\\times10^{13}$ s$^{-2}$). A stray static field $\\mathcal E=1$ V/m points along $x$: $W=-e\\mathcal Ex$.\nUse $e\\approx1.6\\times10^{-19}$ C and $h\\approx6.6\\times10^{-34}$ J s.",
"src": "pt-exam-charged-oscillator#5",
"fig": [
{
"f": "quiz_pt_shifted_parabola.svg",
"w": 343,
"h": 439
}
]
},
{
"id": "L06-010",
"lec": "L06",
"type": "quiz",
"level": 1,
"q": "Which hydrogen eigenstates have a finite probability density per unit volume at $r=0$?",
"choices": [
"All states with $\\ell$ even",
"All states with $\\ell$ odd",
"Only the ground state $n=1$, $\\ell=0$",
"None",
"All states with $\\ell=0$"
],
"answer": 4,
"why": "Near the origin $R_{n\\ell}\\propto r^\\ell$ (the centrifugal term $\\ell(\\ell+1)/r^2$ keeps $\\ell\\ge1$ away), so $\\psi(0)\\ne0$ only for $\\ell=0$, for every $n$. Even $\\ell\\ge2$ still vanishes; $n=1$ is not special.",
"t": "Quiz 1 · Q4 — density at the nucleus · Which states at $r=0$?",
"s": "Non-relativistic hydrogen eigenstates $\\psi_{n\\ell m}=R_{n\\ell}(r)Y_{\\ell m}(\\theta,\\varphi)$.",
"src": "qz1-q4-density-at-nucleus#0"
},
{
"id": "L06-011",
"lec": "L06",
"type": "quiz",
"level": 1,
"q": "Why does $\\psi_{n\\ell m}(0)$ vanish for every $\\ell\\ge1$?",
"choices": [
"The angular function $Y_{\\ell m}$ is zero at $r=0$ only for odd $\\ell$",
"$R_{n\\ell}\\propto r^\\ell$ near the origin (centrifugal barrier)",
"The Coulomb potential diverges at the origin and expels the electron",
"Orthogonality to the $\\ell=0$ states",
"Parity forbids the electron at the nucleus"
],
"answer": 1,
"why": "The radial equation has the effective potential $\\hbar^2\\ell(\\ell+1)/2mr^2$, forcing $R\\sim r^\\ell$. The $1/r$ divergence of the Coulomb potential is mild and does not expel $s$ states; parity does not forbid it ($s$ is even).",
"t": "Quiz 1 · Q4 — density at the nucleus · Why?",
"s": "Non-relativistic hydrogen eigenstates $\\psi_{n\\ell m}=R_{n\\ell}(r)Y_{\\ell m}(\\theta,\\varphi)$.",
"src": "qz1-q4-density-at-nucleus#1"
},
{
"id": "L06-012",
"lec": "L06",
"type": "quiz",
"level": 1,
"q": "What is the radial probability density per unit length $P(r)=r^2R_{n\\ell}^2$ of the $1s$ state at $r=0$?",
"choices": [
"$|\\psi_{100}(0)|^2$, the density per volume",
"Maximal, equal to $4/a_0$",
"Zero, because of the factor $r^2$",
"Finite but smaller than at $r=a_0$",
"Infinite, because of the Coulomb singularity"
],
"answer": 2,
"why": "$P(r)\\dd r$ is the probability in the shell of volume $4\\pi r^2\\dd r$; the shell has zero volume at $r=0$, so $P(0)=0$ for all states, even though the density per unit volume of an $s$ state is maximal there. The $1s$ maximum of $P$ is at $a_0$.",
"t": "Quiz 1 · Q4 — density at the nucleus · Per unit length",
"s": "Non-relativistic hydrogen eigenstates $\\psi_{n\\ell m}=R_{n\\ell}(r)Y_{\\ell m}(\\theta,\\varphi)$.",
"src": "qz1-q4-density-at-nucleus#2"
},
{
"id": "L06-013",
"lec": "L06",
"type": "quiz",
"level": 1,
"q": "What is $|\\psi_{200}(0)|^2/|\\psi_{100}(0)|^2$ for hydrogen?",
"choices": [
"$1/2$",
"$1/4$",
"$1$",
"$8$",
"$1/8$"
],
"answer": 4,
"why": "$|\\psi_{n00}(0)|^2=Z^3/(\\pi n^3a_0^3)\\propto n^{-3}$, so $2s/1s=1/8$. ($1/4$ would be $n^{-2}$, the scaling of the energy.) The same density is what the Fermi-contact hyperfine and Darwin terms probe.",
"t": "Quiz 1 · Q4 — density at the nucleus · Scaling with $n$",
"s": "Non-relativistic hydrogen eigenstates $\\psi_{n\\ell m}=R_{n\\ell}(r)Y_{\\ell m}(\\theta,\\varphi)$.",
"src": "qz1-q4-density-at-nucleus#3"
},
{
"id": "L06-014",
"lec": "L06",
"type": "quiz",
"level": 1,
"q": "If $\\mel nVn=0$, what can be concluded?",
"choices": [
"The lowest order at which the state $\\ket n$ can change is second order",
"The state $\\ket n$ is unchanged at every order",
"The energy $E_n$ is unchanged at every order",
"The lowest order at which $E_n$ can change is second order",
"Perturbation theory cannot be applied"
],
"answer": 3,
"why": "$E_n^{(1)}=\\mel nVn=0$, but $E_n^{(2)}=\\sum_{k\\ne n}|V_{kn}|^2/(E_n-E_k)$ is generally nonzero, and the state already changes at first order ($V_{kn}\\ne0$ for $k\\ne n$). Nothing breaks the theory.",
"t": "Quiz 1 · Q16 — first-order perturbation theory · What follows?",
"s": "Non-degenerate perturbation theory, $H=H_0+V$, with $\\mel nVn=0$ for the state $\\ket n$.",
"src": "qz1-q16-pt-vanishing-first-order#0"
},
{
"id": "L06-015",
"lec": "L06",
"type": "quiz",
"level": 1,
"q": "Is the statement correct: if $\\mel nVn=0$, then the first-order correction to the wavefunction is zero?",
"choices": [
"False: $\\ket{n^{(1)}}=\\sum_{k\\ne n}\\frac{V_{kn}}{E_n-E_k}\\ket k$ involves the off-diagonal elements",
"True: the first-order state correction is proportional to $\\mel nVn$",
"True: only for non-degenerate levels",
"False: it is zero only if all $V_{kn}$ vanish and $E_k=E_n$",
"Not defined for $\\mel nVn=0$"
],
"answer": 0,
"why": "The diagonal element only shifts the energy; the state is mixed with other states via the off-diagonal $V_{kn}$. The statement would hold only if $V$ had no matrix elements at all out of $\\ket n$ (then also $E^{(2)}=0$).",
"t": "Quiz 1 · Q16 — first-order perturbation theory · First-order state",
"s": "Non-degenerate perturbation theory, $H=H_0+V$, with $\\mel nVn=0$ for the state $\\ket n$.",
"src": "qz1-q16-pt-vanishing-first-order#1"
},
{
"id": "L06-016",
"lec": "L06",
"type": "quiz",
"level": 1,
"q": "Which quantum numbers determine the non-relativistic bound-state energy of hydrogen?",
"choices": [
"$n'$, $\\ell$ and $m_\\ell$",
"$n$ only",
"$n$ and $\\ell$",
"$n'$ only",
"$\\ell$ only"
],
"answer": 1,
"why": "$E_n=-\\mathrm{Ry}/n^2$ with $n=n'+\\ell+1$: the pure $1/r$ potential gives the accidental $\\ell$ degeneracy. $n'$ alone does not fix $n$, and $m_\\ell$ never enters (spherical symmetry).",
"t": "Quiz 1 · Q17 — hydrogen energy depends on $n$ only · Which quantum numbers?",
"s": "Non-relativistic hydrogen, $n=n'+\\ell+1$ with $n'$ the radial quantum number.",
"src": "qz1-q17-hydrogen-energy#0"
},
{
"id": "L06-017",
"lec": "L06",
"type": "quiz",
"level": 1,
"q": "How many states (without spin) have $n=3$?",
"choices": [
"$3$",
"$6$",
"$18$",
"$27$",
"$9$"
],
"answer": 4,
"why": "$\\sum_{\\ell=0}^{2}(2\\ell+1)=1+3+5=n^2=9$. With spin it would be $2n^2=18$.",
"t": "Quiz 1 · Q17 — hydrogen energy depends on $n$ only · Degeneracy of $n=3$",
"s": "Non-relativistic hydrogen, $n=n'+\\ell+1$ with $n'$ the radial quantum number.",
"src": "qz1-q17-hydrogen-energy#1"
},
{
"id": "L06-018",
"lec": "L06",
"type": "quiz",
"level": 1,
"q": "What is the ratio $E(\\mathrm{He}^+,n=2)/E(\\mathrm{H},n=1)$?",
"choices": [
"$4$",
"$2$",
"$1$",
"$1/4$",
"$1/2$"
],
"answer": 2,
"why": "$E_n=-Z^2\\mathrm{Ry}/n^2$: $-4\\,\\mathrm{Ry}/4=-\\mathrm{Ry}$. The $Z^2$ and $n^{-2}$ factors cancel exactly (the $n=2$ levels of He$^+$ coincide with the $n=1$ level of H).",
"t": "Quiz 1 · Q17 — hydrogen energy depends on $n$ only · $\\mathrm{He}^+$ versus H",
"s": "Non-relativistic hydrogen, $n=n'+\\ell+1$ with $n'$ the radial quantum number.",
"src": "qz1-q17-hydrogen-energy#2"
},
{
"id": "L06-019",
"lec": "L06",
"type": "exam",
"level": 3,
"q": "Does first-order perturbation theory lift the degeneracy of $\\ket b,\\ket c$?",
"choices": [
"Yes, into $\\Delta\\pm v$",
"Yes, into $\\Delta\\pm\\sqrt2v$",
"No: $V$ restricted to $\\{\\ket b,\\ket c\\}$ is the zero matrix",
"Yes, into $\\Delta$ and $\\Delta+2v$",
"No, because $b,c$ have different parities"
],
"answer": 2,
"why": "The diagonal block of $V$ in the degenerate subspace vanishes; the splitting arises only at second order via $\\ket0$.",
"t": "A bright and a dark state — perturbation theory on a 3×3 matrix · Degeneracy at first order",
"s": "In the basis $(\\ket0,\\ket b,\\ket c)$: $H_0=\\mathrm{diag}(0,\\Delta,\\Delta)$ with $\\Delta=4$ and\n$V=v\\begin{pmatrix}0&1&1\\\\1&0&0\\\\1&0&0\\end{pmatrix}$, $v=\\frac12$ (energies in one common unit). $V$ is treated as the perturbation.",
"src": "pe-exam-pt-3x3#1"
},
{
"id": "L06-020",
"lec": "L06",
"type": "exam",
"level": 3,
"q": "Which combination of $\\ket b,\\ket c$ does $V$ connect to $\\ket0$, and with which matrix element?",
"choices": [
"$\\ket b$ and $\\ket c$ separately with $v$ each, treated independently",
"$\\ket B$ with matrix element $v$",
"$\\ket D=(\\ket b-\\ket c)/\\sqrt2$ with $\\sqrt2\\,v$",
"$\\ket B=(\\ket b+\\ket c)/\\sqrt2$ with $\\sqrt2\\,v$; the orthogonal $\\ket D$ is decoupled",
"$\\ket B$ with matrix element $2v$"
],
"answer": 3,
"why": "$V\\ket0=v(\\ket b+\\ket c)=\\sqrt2v\\ket B$ and $V\\ket D=0$; the problem reduces to a $2\\times2$ block plus a decoupled state.",
"t": "A bright and a dark state — perturbation theory on a 3×3 matrix · Which combination couples",
"s": "In the basis $(\\ket0,\\ket b,\\ket c)$: $H_0=\\mathrm{diag}(0,\\Delta,\\Delta)$ with $\\Delta=4$ and\n$V=v\\begin{pmatrix}0&1&1\\\\1&0&0\\\\1&0&0\\end{pmatrix}$, $v=\\frac12$ (energies in one common unit). $V$ is treated as the perturbation.",
"src": "pe-exam-pt-3x3#2"
},
{
"id": "L06-021",
"lec": "L06",
"type": "concept",
"level": 2,
"q": "Which panel shows the $3p$ state?",
"choices": [
"Panel i",
"Panel ii",
"Panel iii",
"Panel iv",
"Both i and iv"
],
"answer": 0,
"why": "$R_{n\\ell}$ has $n-\\ell-1$ radial nodes, so $3p$ has one node, and it reaches far out. Panel i: one node at $6a_0$. Panel ii also has one node but ends near $12a_0$ ($2s$); iii has none ($3d$), iv has two ($3s$).",
"t": "Hydrogen radial densities · Find $3p$",
"s": "Radial probability densities $r^2R_{n\\ell}^2$ of four hydrogen states (each panel on its own vertical scale).",
"src": "fig-h-radial-states#0",
"fig": [
{
"f": "quiz_h_radial_four.svg",
"w": 343,
"h": 439
}
]
},
{
"id": "L06-022",
"lec": "L06",
"type": "concept",
"level": 2,
"q": "For which of these states is the probability per volume $|\\psi(0)|^2$ non-zero?",
"choices": [
"None: every curve vanishes at $r=0$",
"Only the state of panel iii",
"The states of panels ii and iv",
"All four states",
"The states of panels i and ii"
],
"answer": 2,
"why": "All curves vanish at $r=0$ because of the factor $r^2$ (probability per length). Only $\\ell=0$ has $R(0)\\ne0$: these are $2s$ and $3s$, seen as panels with $n-1$ nodes, rising as $r^2$. For $\\ell>0$, $R\\propto r^\\ell$.",
"t": "Hydrogen radial densities · Density at nucleus",
"s": "Radial probability densities $r^2R_{n\\ell}^2$ of four hydrogen states (each panel on its own vertical scale).",
"src": "fig-h-radial-states#2",
"fig": [
{
"f": "quiz_h_radial_four.svg",
"w": 343,
"h": 439
}
]
},
{
"id": "L06-023",
"lec": "L06",
"type": "concept",
"level": 2,
"q": "Where is the maximum of the state in panel iii if the atom is $\\mathrm{He}^+$ instead of H?",
"choices": [
"$2.25a_0$",
"$3a_0$",
"$9a_0$",
"$4.5a_0$",
"$18a_0$"
],
"answer": 3,
"why": "The picture shows the maximum at $9a_0=n^2a_0$ ($3d$). All lengths scale as $1/Z$, so $4.5a_0$; $1/Z^2$ would be the wrong power and $18a_0$ the wrong direction.",
"t": "Hydrogen radial densities · Scale to $\\mathrm{He}^+$",
"s": "Radial probability densities $r^2R_{n\\ell}^2$ of four hydrogen states (each panel on its own vertical scale).",
"src": "fig-h-radial-states#3",
"fig": [
{
"f": "quiz_h_radial_four.svg",
"w": 343,
"h": 439
}
]
},
{
"id": "L06-024",
"lec": "L06",
"type": "concept",
"level": 2,
"q": "Which radial function $u=rR$ with energy $E_3$ is a solution in the potential of curve 2?",
"choices": [
"Sketch i",
"Sketch ii",
"Sketch iii",
"Sketches i and iii",
"Sketches ii and iii"
],
"answer": 0,
"why": "Curve 2 is $\\ell=2$: $3d$, with $n-\\ell-1=0$ nodes and suppressed near the origin ($u\\propto r^3$). Sketch ii has two nodes ($3s$), sketch iii one ($3p$).",
"t": "Centrifugal barrier and radial functions · Match $u(r)$ to curve 2",
"s": "$V_{\\rm eff}(r)=-1/r+\\ell(\\ell+1)/2r^2$ (atomic units) for $\\ell=0,1,2$ in unknown order. Dotted line: $E_3$.",
"src": "fig-h-centrifugal#1",
"fig": [
{
"f": "quiz_h_veff.svg",
"w": 343,
"h": 276
},
{
"f": "quiz_h_u3.svg",
"w": 343,
"h": 343
}
]
},
{
"id": "L06-025",
"lec": "L06",
"type": "concept",
"level": 2,
"q": "In which effective potential does the function of sketch iii live?",
"choices": [
"Curve 2",
"Curve 3",
"Curve 1",
"Curves 1 and 3 equally",
"Curves 2 and 3 equally"
],
"answer": 2,
"why": "Sketch iii has one node, so $n-\\ell-1=1$ and $\\ell=1$: the weaker barrier, curve 1. Each $\\ell$ has its own radial equation, so two curves cannot share one function.",
"t": "Centrifugal barrier and radial functions · Curve for sketch iii",
"s": "$V_{\\rm eff}(r)=-1/r+\\ell(\\ell+1)/2r^2$ (atomic units) for $\\ell=0,1,2$ in unknown order. Dotted line: $E_3$.",
"src": "fig-h-centrifugal#2",
"fig": [
{
"f": "quiz_h_veff.svg",
"w": 343,
"h": 276
},
{
"f": "quiz_h_u3.svg",
"w": 343,
"h": 343
}
]
},
{
"id": "L06-026",
"lec": "L06",
"type": "concept",
"level": 2,
"q": "For which levels does the first-order energy correction vanish?",
"choices": [
"$b$ only",
"$c$ only",
"$b$ and $c$",
"$a$ only",
"All three levels"
],
"answer": 3,
"why": "$E^{(1)}$ is the slope at $\\lambda=0$: only level $a$ starts flat. Level $b$ rises and $c$ falls linearly.",
"t": "Levels versus perturbation strength · No first-order shift",
"s": "Exact eigenvalues of $H=H_0+\\lambda W$ (three states, levels $a,b,c$).",
"src": "fig-pt-level-curves#0",
"fig": [
{
"f": "quiz_pt_levels_lambda.svg",
"w": 343,
"h": 334
}
]
},
{
"id": "L06-027",
"lec": "L06",
"type": "concept",
"level": 2,
"q": "What is the sign of the second-order correction of level $a$, and how is it seen?",
"choices": [
"Zero, since the curve starts flat",
"Positive, since it is the lowest level",
"Positive, since $b$ lies above it",
"Negative, since its slope is $-1$",
"Negative, since the curve bends downwards"
],
"answer": 4,
"why": "$E^{(2)}$ is the curvature at $\\lambda=0$, and curve $a$ is concave. It is repelled by the levels above, so the ground state is always pushed down; the slope at $\\lambda=0$ is zero, not $-1$.",
"t": "Levels versus perturbation strength · Sign of second order",
"s": "Exact eigenvalues of $H=H_0+\\lambda W$ (three states, levels $a,b,c$).",
"src": "fig-pt-level-curves#1",
"fig": [
{
"f": "quiz_pt_levels_lambda.svg",
"w": 343,
"h": 334
}
]
},
{
"id": "L06-028",
"lec": "L06",
"type": "concept",
"level": 2,
"q": "Levels $b$ and $c$ cross without repelling. What do this crossing and the shape of line $c$ tell you about $W$?",
"choices": [
"$\\mel{a}{W}{b}=0$ in the unperturbed basis",
"$W$ couples state $c$ neither to $a$ nor to $b$",
"$\\mel{b}{W}{b}=-\\mel{c}{W}{c}$ is enough",
"$H_0$ is degenerate in $b$ and $c$",
"$W$ is diagonal in all three states"
],
"answer": 1,
"why": "Coupled levels avoid each other; $c$ stays a straight line, so it is an exact eigenstate of $H$. Level $a$ bends, so $a$ and $b$ are coupled (not diagonal), and at $\\lambda=0$ $b$ and $c$ are split.",
"t": "Levels versus perturbation strength · Why they cross",
"s": "Exact eigenvalues of $H=H_0+\\lambda W$ (three states, levels $a,b,c$).",
"src": "fig-pt-level-curves#2",
"fig": [
{
"f": "quiz_pt_levels_lambda.svg",
"w": 343,
"h": 334
}
]
},
{
"id": "L06-029",
"lec": "L06",
"type": "concept",
"level": 2,
"q": "What is the diagonal matrix element $\\mel{c}{W}{c}$, read from the graph (same energy units)?",
"choices": [
"$+1$",
"$-0.5$",
"$-1$",
"$-3.5$",
"$+2.5$"
],
"answer": 2,
"why": "Level $c$ goes from $3.5$ at $\\lambda=0$ to $2.5$ at $\\lambda=1$: slope $E^{(1)}=-1$. $3.5$ is the unperturbed energy and $2.5$ the energy at $\\lambda=1$.",
"t": "Levels versus perturbation strength · Read a matrix element",
"s": "Exact eigenvalues of $H=H_0+\\lambda W$ (three states, levels $a,b,c$).",
"src": "fig-pt-level-curves#3",
"fig": [
{
"f": "quiz_pt_levels_lambda.svg",
"w": 343,
"h": 334
}
]
},
{
"id": "L06-030",
"lec": "L06",
"type": "concept",
"level": 2,
"q": "Where does the exact ground-state energy lie relative to this curve, and why?",
"choices": [
"At the minimum of the curve",
"Above the minimum, between $-0.4$ and $0$",
"Anywhere, the method gives no bound",
"Below the whole curve, as a Gaussian lacks the cusp",
"Below the curve only for large $\\alpha$"
],
"answer": 3,
"why": "$\\ev{H}\\ge E_0$ for every $\\alpha$, so the exact $-0.5$ lies below all points. The gap remains because the true $\\ee^{-r}$ has a cusp at the nucleus, which no single Gaussian reproduces.",
"t": "Variational energy curve · Where is the exact energy",
"s": "Hydrogen with the trial function $\\psi_\\alpha\\propto\\ee^{-\\alpha r^2}$: the curve is $E(\\alpha)=\\ev{H}_\\alpha$.",
"src": "fig-var-gaussian#1",
"fig": [
{
"f": "quiz_var_gauss_h.svg",
"w": 343,
"h": 267
}
]
},
{
"id": "L06-031",
"lec": "L06",
"type": "concept",
"level": 2,
"q": "The nuclear charge is doubled, $V=-2/r$. Which curve in the lower figure is the new $E(\\alpha)$?",
"choices": [
"Curve 1",
"Curve 2",
"Curve 3",
"Curve 4",
"The $Z=1$ curve"
],
"answer": 1,
"why": "Energies scale as $Z^2$ (minimum near $-1.7$) and $\\alpha$ as $1/\\text{length}^2\\propto Z^2$ (minimum near $1.13$): curve 2. The others scale only one of the two, or with the wrong power.",
"t": "Variational energy curve · Predict $Z=2$",
"s": "Hydrogen with the trial function $\\psi_\\alpha\\propto\\ee^{-\\alpha r^2}$: the curve is $E(\\alpha)=\\ev{H}_\\alpha$.",
"src": "fig-var-gaussian#2",
"fig": [
{
"f": "quiz_var_gauss_h.svg",
"w": 343,
"h": 267
},
{
"f": "quiz_var_gauss_z2.svg",
"w": 343,
"h": 305
}
]
},
{
"id": "L07-001",
"lec": "L07",
"type": "estimate",
"level": 1,
"q": "For a hydrogen-like ion with $Z\\approx70$, how does $\\abs\\chi/\\abs\\varphi$ compare with hydrogen, and what follows?",
"choices": [
"About 70 times smaller, so the Dirac equation is not needed",
"About $70^2$ times larger, so $\\chi$ exceeds $\\varphi$",
"The same, since $\\alpha$ is a constant",
"About 7 times larger ($\\propto\\sqrt Z$)",
"About 70 times larger ($\\approx0.25$): perturbation theory in $Z\\alpha$ becomes poor"
],
"answer": 4,
"why": "$\\chi/\\varphi\\approx Z\\alpha/2\\approx0.25$ for $Z=70$, so $(Z\\alpha)^2\\sim0.25$ and expansion in $Z\\alpha$ fails. (A) inverts the scaling; (B) over-scales; (C) forgets $Z$; (D) uses a wrong power.",
"t": "How relativistic is a hydrogen-like ion? · Heavy ion",
"s": "In the Dirac equation $\\psi=\\binom{\\varphi}{\\chi}$ with $\\chi\\approx\\frac{\\vb\\sigma\\cdot\\vb p}{2mc}\\varphi$. Consider the $1s$ state\nof a hydrogen-like ion, where $v\\approx Z\\alpha c$ and $\\alpha\\approx1/137$.",
"src": "fs-dirac-small-component#2"
},
{
"id": "L07-002",
"lec": "L07",
"type": "estimate",
"level": 1,
"q": "What is the correct statement about the Klein–Gordon equation?",
"choices": [
"It is second order in time, so its conserved density can be negative; it also describes spin-0 particles without spin",
"It is first order in time, but its density is not conserved",
"It is not Lorentz invariant, which is why Dirac replaced it",
"It describes electrons correctly once $g=2$ is added by hand",
"It gives the same fine structure as Dirac"
],
"answer": 0,
"why": "Klein–Gordon is Lorentz invariant; the trouble is the probability interpretation and the missing spin. (C),(B),(E),(D) misstate its order, invariance or physics.",
"t": "How relativistic is a hydrogen-like ion? · Why Dirac?",
"s": "In the Dirac equation $\\psi=\\binom{\\varphi}{\\chi}$ with $\\chi\\approx\\frac{\\vb\\sigma\\cdot\\vb p}{2mc}\\varphi$. Consider the $1s$ state\nof a hydrogen-like ion, where $v\\approx Z\\alpha c$ and $\\alpha\\approx1/137$.",
"src": "fs-dirac-small-component#4"
},
{
"id": "L07-003",
"lec": "L07",
"type": "calc",
"level": 1,
"q": "Regimes: I ($V_0<E-mc^2$), II ($E-mc^2<V_0<E+mc^2$), III ($V_0>E+mc^2$). What kind of wave exists inside the step?",
"choices": [
"Regime I: a propagating electron-like wave",
"Regime II: an evanescent wave, ordinary tunnelling",
"Regime II: a propagating positron-like wave",
"No state exists, so the electron is totally reflected",
"Regime III: a propagating wave on the negative-energy (positron-like) branch"
],
"answer": 4,
"why": "$V_0-E=2.5\\,mc^2>mc^2$, so $E-V_0<-mc^2$: regime III with real $k_R$. (A) needs $V_0<E-mc^2=mc^2$; (B),(C) need $\\abs{E-V_0}<mc^2$; (D) is the non-relativistic intuition.",
"t": "Klein step — which regime, which wave? · Which wave inside?",
"s": "An electron with total energy $E=2\\,mc^2$ hits a step of height $V_0=4.5\\,mc^2$ at $x=0$ (so $V_0-E=2.5\\,mc^2$).\nInside the step $\\hbar ck_R=\\sqrt{(E-V_0)^2-(mc^2)^2}$. Use $mc^2\\approx0.5$ MeV.",
"src": "kl-klein-regimes#0"
},
{
"id": "L07-004",
"lec": "L07",
"type": "calc",
"level": 2,
"q": "What is the best reading of $R>1$, $T<0$?",
"choices": [
"Pair creation: the strong step field creates $e^-e^+$ pairs; the surplus reflected electrons and the transmitted antiparticles carry the net current",
"Energy is not conserved at the step",
"The Dirac equation fails for electrons above rest-mass energy",
"The electron tunnels faster than light",
"The step acts as a perfect mirror with gain"
],
"answer": 0,
"why": "The overlap of the electron and positron continua across the step ($V_0>2mc^2$) lets the incident electron stimulate pair production (Klein tunnelling). (B)–(D) blame energy, the equation, or causality instead.",
"t": "Klein limit — reflection above unity and the pair-creation reading · Interpretation",
"s": "$R=\\frac{(1-\\mu)^2}{(1+\\mu)^2}$, $T=\\frac{4\\mu}{(1+\\mu)^2}$ for a step with $V_0\\gg E+mc^2$,\nwhere $\\mu\\simeq-\\sqrt{(E+mc^2)/(E-mc^2)}$. The incident energy is $E=2\\,mc^2$. Use $\\sqrt3\\approx1.7$.",
"src": "kl-klein-rt#5"
},
{
"id": "L07-005",
"lec": "L07",
"type": "concept",
"level": 1,
"q": "For which barrier heights is the wave in the step ordinary evanescent (regime II)?",
"choices": [
"$V_0>E+mc^2$",
"$V_0<E-mc^2$",
"$V_0>2mc^2$ for any $E$",
"$V_0<mc^2$ for any $E$",
"$E-mc^2<V_0<E+mc^2$"
],
"answer": 4,
"why": "The energy $E-V_0$ must lie inside the gap $(-mc^2,+mc^2)$. (A) is regime III (propagating positron-like), (B) is regime I (propagating electron-like); (C),(D) ignore $E$.",
"t": "Klein step — the chain of the argument · Ordinary tunnelling",
"s": "An electron of energy $E>mc^2$ hits a potential step $V_0$. Reconstruct the logic that leads to the Klein paradox.",
"src": "kl-klein-argument#1"
},
{
"id": "L07-006",
"lec": "L07",
"type": "concept",
"level": 2,
"q": "Which panel is the spectrum of a free Dirac particle with mass?",
"choices": [
"Sketch i",
"Sketch ii",
"Sketch iii",
"Sketch iv",
"Sketches ii and iv"
],
"answer": 2,
"why": "$E=\\pm\\sqrt{p^2c^2+m^2c^4}$ has two hyperbolic branches separated by a gap: sketch iii. iv lacks the negative branch, ii has no gap, i is the non-relativistic parabola.",
"t": "Free-particle dispersion curves · Dirac electron",
"s": "Energy versus momentum $p$ for four model free particles; all panels have the same scales.",
"src": "fig-dirac-dispersion#0",
"fig": [
{
"f": "quiz_dirac_bands.svg",
"w": 343,
"h": 343
}
]
},
{
"id": "L08-001",
"lec": "L08",
"type": "calc",
"level": 1,
"q": "Which expression is the hydrogen-like $2s$ radial function in atomic units ($r$ in $a_0$)?",
"choices": [
"$R_{20}=2\\left(\\frac Z2\\right)^{3/2}\\left(1-\\frac{Zr}2\\right)\\ee^{-Zr/2}$",
"$R_{20}=2\\left(\\frac Z2\\right)^{3/2}\\left(1-Zr\\right)\\ee^{-Zr}$",
"$R_{20}=2\\left(\\frac Z2\\right)^{3/2}\\left(1-\\frac{Zr}2\\right)\\ee^{-Zr}$",
"$R_{20}=2\\left(\\frac Z2\\right)^{1/2}\\left(1-\\frac{Zr}2\\right)\\ee^{-Zr/2}$",
"$R_{20}=\\left(\\frac Z2\\right)^{3/2}\\left(2-\\frac{Zr}2\\right)\\ee^{-Zr/4}$"
],
"answer": 0,
"why": "Setting $a_0=1$ in the SI form leaves the shape unchanged: the node at $r=2/Z$ and the decay $\\ee^{-Zr/n}$ with $n=2$. (B),(C) use the $1s$ decay or node; (D) has the wrong normalisation power; (E) has the wrong decay length.",
"t": "Atomic units and the fine-structure energy scale · Radial function $R_{20}$",
"s": "Sheet 4 works in atomic units, $\\hbar=m_e=e=4\\pi\\epsilon_0=1$. Lengths are in $a_0$, energies in $E_h=2\\,\\mathrm{Ry}\\approx27$ eV.\nUse $\\alpha\\approx1/137$ (so $\\alpha^2\\approx5\\times10^{-5}$) and $1$ eV $\\leftrightarrow$ $242$ THz.",
"src": "fs-atomic-units#1"
},
{
"id": "L08-002",
"lec": "L08",
"type": "calc",
"level": 1,
"q": "What happens to $\\ev{r^{-3}}$ for an $s$ state?",
"choices": [
"It is finite and gives the spin–orbit shift of $s$ states",
"It diverges (integrand $\\sim1/r$ at the origin), but $\\vb L\\cdot\\vb S=0$ so the spin–orbit term vanishes anyway",
"It vanishes because $R_{n0}(0)=0$",
"It equals $\\ev{r^{-2}}$, so $s$ states have the largest spin–orbit shift",
"It is finite but multiplied by $\\ell=0$ in the denominator"
],
"answer": 1,
"why": "$R_{n0}(0)\\ne0$, so $\\int r^2R^2r^{-3}\\dd r$ diverges logarithmically; the product $\\xi\\,\\vb L\\cdot\\vb S$ is nevertheless zero, and the Darwin term is the relevant contact correction. (A),(E) misread the divergence; (D) has no basis.",
"t": "$\\langle r^{-3}\\rangle$ for $3d$ without normalising · The $\\ell=0$ case",
"s": "Hydrogen ($Z=1$), atomic units. $R_{32}(r)\\propto r^2\\ee^{-r/3}$. We want $\\ev{r^{-3}}_{32}$ for the spin–orbit constant $\\xi_{32}$,\nwithout looking up a normalisation constant. Useful: $\\int_0^\\infty r^k\\ee^{-\\beta r}\\dd r=k!/\\beta^{k+1}$.",
"src": "fs-radial-r3#3"
},
{
"id": "L08-003",
"lec": "L08",
"type": "calc",
"level": 2,
"q": "Which statement about the mass–velocity shift is correct?",
"choices": [
"$\\ev{V^2}=\\ev V^2$, so the bracket reduces to $E_n^2$",
"$E_{\\rm mv}$ depends on $j$ because it contains $\\vb L\\cdot\\vb S$",
"$E_{\\rm mv}>0$ for $s$ states and $<0$ for $p$ states",
"$E_{\\rm mv}$ is the same for all $n$ at fixed $\\ell$",
"$E_{\\rm mv}<0$ for every state and $\\abs{E_{\\rm mv}}$ is largest for $\\ell=0$ (high momentum near the nucleus)"
],
"answer": 4,
"why": "$W_{\\rm mv}$ does not act on spin, so (B) is wrong; (A) ignores that the variance of $V$ is non-zero; (C) has the wrong sign for $s$; (D) forgets the $n^{-3}$, $n^{-4}$ dependence.",
"t": "Mass–velocity term via the $p^4$ trick · Check",
"s": "Evaluate $\\ev{W_{\\rm mv}}$ for the $3s$ state of hydrogen ($Z=1$; Sheet 4 c did $n=2$). Atomic units: $W_{\\rm mv}=-\\frac{\\alpha^2}8p^4$,\nand $\\alpha^2E_h\\approx1.45$ meV.",
"src": "fs-mass-velocity#3"
},
{
"id": "L08-004",
"lec": "L08",
"type": "debug",
"level": 1,
"q": "Which states have a non-zero Darwin shift?",
"choices": [
"All states, scaled by $1/\\ell$",
"Only states with $j=\\frac12$",
"Only states with $n=1$",
"Only $p$ states, via spin–orbit",
"Only $\\ell=0$ states, because only they have $\\psi(0)\\ne0$"
],
"answer": 4,
"why": "$R_{n\\ell}\\propto r^\\ell$ near the origin, so $\\psi(0)=0$ for $\\ell\\ge1$. (B) fails: $2p_{1/2}$ has $j=\\frac12$ but no Darwin shift; (D) confuses the contact term with spin–orbit; (C) is too restrictive.",
"t": "Darwin term — only s states, always up · Which states?",
"s": "$W_{\\rm D}=\\frac{\\pi Z\\alpha^2}{2}\\delta^{(3)}(\\vb r)$ in atomic units, so $E_{\\rm D}=\\frac{\\pi Z\\alpha^2}2\\abs{\\psi(0)}^2$. Use $\\alpha^2E_h/h\\approx350$ GHz.",
"src": "fs-darwin#3"
},
{
"id": "L08-005",
"lec": "L08",
"type": "calc",
"level": 2,
"q": "Which expression is $\\ev{\\vb L\\cdot\\vb S}$ in $\\ket{\\ell\\,s\\,j\\,m_j}$ with $s=\\frac12$?",
"choices": [
"$\\dfrac{\\hbar^2}2\\left[j(j+1)-\\ell(\\ell+1)-\\dfrac34\\right]$",
"$\\dfrac{\\hbar^2}2\\left[j(j+1)-\\ell(\\ell+1)-\\dfrac14\\right]$",
"$\\dfrac{\\hbar^2}2\\left[j(j+1)+\\ell(\\ell+1)-\\dfrac34\\right]$",
"$\\hbar^2\\left[j(j+1)-\\ell(\\ell+1)-\\dfrac34\\right]$",
"$\\dfrac{\\hbar^2}2\\left[\\ell(\\ell+1)+\\dfrac34-j(j+1)\\right]$"
],
"answer": 0,
"why": "From $\\vb J^2=\\vb L^2+\\vb S^2+2\\vb L\\cdot\\vb S$ with $s(s+1)=\\frac34$. For $3d$: $+1$ ($j=\\frac52$) and $-\\frac32$ ($j=\\frac32$). (B) uses $\\frac14$, (C) a wrong sign, (D) misses the $\\frac12$, (E) flips the sign overall.",
"t": "Spin–orbit splitting of $3d$ with the $\\vb L\\cdot\\vb S$ trick · Expectation value",
"s": "Hydrogen ($Z=1$), $W_{\\rm SO}=\\xi_{n\\ell}\\,\\vb L\\cdot\\vb S$ with $\\xi_{n\\ell}=\\frac{\\alpha^2}2\\ev{r^{-3}}_{n\\ell}$ (atomic units, $\\hbar=1$),\nstate $3d$ with $\\ev{r^{-3}}_{32}=1/405$. Use $\\alpha^2E_h/h\\approx350$ GHz.",
"src": "fs-spin-orbit-3d#1"
},
{
"id": "L08-006",
"lec": "L08",
"type": "calc",
"level": 2,
"q": "Which expression is the total fine-structure shift $\\Delta E_{nj}$ in units of $\\alpha^2E_h$?",
"choices": [
"$-\\dfrac{Z^4}{2n^4}\\left(\\dfrac n{\\ell+\\frac12}-\\dfrac34\\right)$",
"$-\\dfrac{Z^4}{2n^4}\\left(\\dfrac n{j+\\frac12}+\\dfrac34\\right)$",
"$-\\dfrac{Z^2}{2n^4}\\left(\\dfrac n{j+\\frac12}-\\dfrac34\\right)$",
"$-\\dfrac{Z^4}{2n^4}\\left(\\dfrac n{j+\\frac12}-\\dfrac34\\right)$",
"$-\\dfrac{Z^4}{2n^3}\\left(\\dfrac n{j+\\frac12}-\\dfrac34\\right)$"
],
"answer": 3,
"why": "Sum of the three terms; $\\ell$ drops out. (A) keeps $\\ell$ instead of $j$ (that would split $3s$ from $3p_{1/2}$), (B) has a wrong sign, (C) a wrong $Z$ power, (E) a wrong $n$ power.",
"t": "The $n=3$ term scheme and the $E_{nj}$ formula · Closed formula",
"s": "Sheet 4 built the $n=2$ scheme. Now do $n=3$ of hydrogen ($Z=1$; states $3s,3p,3d$). Energies in units of $\\alpha^2E_h$ unless stated; $\\alpha^2E_h/h\\approx350$ GHz.",
"src": "fs-term-scheme-n3#1"
},
{
"id": "L08-007",
"lec": "L08",
"type": "calc",
"level": 2,
"q": "Which sketch shows the $n=3$ fine-structure scheme of hydrogen (without Lamb shift)?",
"choices": [
"Sketch i",
"Sketch ii",
"Sketch iii",
"Sketch iv",
"Sketch v"
],
"answer": 2,
"why": "In sketch iii all levels lie below the Bohr energy (mass–velocity dominates), equal $j$ are degenerate and larger $j$ lies higher: $-\\frac1{72},-\\frac1{216},-\\frac1{648}$. i and ii keep an $\\ell$ dependence, iv reverses the $j$ order and v has the sign wrong.",
"t": "The $n=3$ term scheme and the $E_{nj}$ formula · Which scheme?",
"s": "Sheet 4 built the $n=2$ scheme. Now do $n=3$ of hydrogen ($Z=1$; states $3s,3p,3d$). Energies in units of $\\alpha^2E_h$ unless stated; $\\alpha^2E_h/h\\approx350$ GHz.",
"src": "fs-term-scheme-n3#4",
"fig": [
{
"f": "quiz_fs_n3_sketches.svg",
"w": 343,
"h": 459
}
]
},
{
"id": "L08-008",
"lec": "L08",
"type": "quiz",
"level": 1,
"q": "How does the fine-structure splitting of an $n$ manifold scale with the nuclear charge $Z$ of a hydrogen-like ion?",
"choices": [
"$\\propto Z^4$",
"$\\propto Z^3$",
"$\\propto Z^6$",
"$\\propto Z^2$",
"It is independent of $Z$"
],
"answer": 0,
"why": "Fine structure is $\\sim\\alpha^2Z^4\\mathrm{Ry}/n^3$: the factor $(Z\\alpha)^2$ from $(v/c)^2$ times the binding energy $\\propto Z^2$. $Z^2$ is the scaling of the gross level energy itself.",
"t": "Quiz 2 (mid-November) · fine-structure scaling · Scaling with $Z$",
"s": "Fine structure of hydrogen-like ions: relativistic kinetic energy, spin–orbit and Darwin terms, all of order $\\alpha^2\\times$ binding energy.",
"src": "qz2-fs-scaling#0"
},
{
"id": "L08-009",
"lec": "L08",
"type": "quiz",
"level": 1,
"q": "Which pair of hydrogen levels is degenerate in the Dirac theory?",
"choices": [
"$2s_{1/2}$ and $2p_{1/2}$",
"$2s_{1/2}$ and $2p_{3/2}$",
"$2p_{1/2}$ and $2p_{3/2}$",
"$2p_{3/2}$ and $3d_{3/2}$",
"$1s_{1/2}$ and $2s_{1/2}$"
],
"answer": 0,
"why": "The Dirac energy depends on $n$ and $j$ only: same $n=2$ and $j=\\frac12$ for $s$ and $p$. The $p_{1/2}$ and $p_{3/2}$ levels differ in $j$ (the fine-structure splitting).",
"t": "Quiz 2 (mid-November) · what lifts the Dirac degeneracy · Degenerate pairs",
"s": "The Dirac equation gives hydrogen energies depending on $n$ and $j$ only.",
"src": "qz2-fs-lamb#0"
},
{
"id": "L08-010",
"lec": "L08",
"type": "exam",
"level": 3,
"q": "For $\\mu_BB\\ll$ fine-structure splitting, how do you compute the Zeeman shifts?",
"choices": [
"First-order PT in $\\ket{m_\\ell m_s}$ — $E=\\mu_BB(m_\\ell+2m_s)$",
"First-order PT in $\\ket{n\\ell jm_j}$ — $E=E_{nj}+g_Jm_j\\mu_BB$ with the Landé $g_J$",
"Exact diagonalisation of the full $8\\times8$ matrix is required",
"Second-order PT in the field in the basis $\\ket{n\\ell sm_\\ell m_s}$",
"Use the hyperfine basis $\\ket{Fm_F}$"
],
"answer": 1,
"why": "The largest term (fine structure) defines the good basis; the Zeeman term is projected onto $\\vb J$ (projection theorem). (A) is the Paschen–Back limit; (C) is only needed near $\\mu_BB\\sim$ splitting; (E) no nuclear spin is given.",
"t": "Fine structure and Zeeman effect of $n=2$ in a hydrogen-like ion · Choose the basis",
"s": "Hydrogen-like ion with $Z=2$ (He$^+$), level $n=2$. Use the fine-structure formula\n$\\Delta E_{nj}=-\\frac{Z^4\\alpha^2}{2n^4}\\big(\\frac{n}{j+\\frac12}-\\frac34\\big)E_h$ and $g_s=2$. A field $B=1$ T is applied.\nUseful numbers: for hydrogen $E(2p_{3/2})-E(2p_{1/2})=10.9$ GHz $\\times h$, and $\\mu_B/h\\approx14$ GHz/T.",
"src": "ex-fs-zeeman-ion#0"
},
{
"id": "L08-011",
"lec": "L08",
"type": "exam",
"level": 3,
"q": "Which sketch shows the $n=2$ sublevels versus $B$, from $B=0$ to beyond $B^*$ where $\\mu_BB^*$ equals the fine-structure splitting?",
"choices": [
"Sketch i",
"Sketch ii",
"Sketch iii",
"Sketch iv",
"Sketch v"
],
"answer": 3,
"why": "Sketch iv has eight sublevels with weak-field slopes $\\pm\\mu_B$ ($2s_{1/2}$), $\\pm\\frac13\\mu_B$ ($2p_{1/2}$), $\\pm2\\mu_B,\\pm\\frac23\\mu_B$ ($2p_{3/2}$), and the $2p$ levels of equal $m_j$ bend away from each other. v lets them cross, i uses one slope, ii has six lines and iii leaves $j=1/2$ unsplit.",
"t": "Fine structure and Zeeman effect of $n=2$ in a hydrogen-like ion · Levels versus field",
"s": "Hydrogen-like ion with $Z=2$ (He$^+$), level $n=2$. Use the fine-structure formula\n$\\Delta E_{nj}=-\\frac{Z^4\\alpha^2}{2n^4}\\big(\\frac{n}{j+\\frac12}-\\frac34\\big)E_h$ and $g_s=2$. A field $B=1$ T is applied.\nUseful numbers: for hydrogen $E(2p_{3/2})-E(2p_{1/2})=10.9$ GHz $\\times h$, and $\\mu_B/h\\approx14$ GHz/T.",
"src": "ex-fs-zeeman-ion#6",
"fig": [
{
"f": "quiz_fs_zeeman_ion.svg",
"w": 343,
"h": 497
}
]
},
{
"id": "L08-012",
"lec": "L08",
"type": "exam",
"level": 3,
"q": "Among the levels with $n\\le2$ of a hydrogen-like ion, which has the largest Lamb shift, and why?",
"choices": [
"$1s$, because the shift scales as $|\\psi(0)|^2\\propto1/n^3$ for $s$ states",
"$2p_{3/2}$, because of its large spin–orbit energy",
"$2s$, because the $2s$ state is metastable",
"$1s$, because it has the largest orbital angular momentum",
"$2p_{1/2}$, because it is degenerate with $2s_{1/2}$"
],
"answer": 0,
"why": "The Lamb shift needs a finite probability density at the nucleus, so $s$ states dominate and $1s$ is $8$ times larger than $2s$.",
"t": "Is the fine structure of a hydrogen-like ion resolved? $(Z\\alpha)^4$ scaling · Largest Lamb shift",
"s": "A hydrogen-like ion of charge $Z=40$ is observed on its $2p_{1/2,3/2}\\to1s$ Lyman-$\\alpha_{1,2}$ doublet by a crystal detector with energy\nresolution $E/\\Delta E_{\\rm det}=300$. Use $\\mathrm{Ry}\\approx13.6$ eV, $\\alpha\\approx1/137$ ($\\alpha^2\\approx5.3\\times10^{-5}$) and the leading-order result\n$E_{nj}=-\\frac{Z^2\\mathrm{Ry}}{n^2}\\Big[1+\\frac{(Z\\alpha)^2}{n^2}\\Big(\\frac{n}{j+1/2}-\\frac34\\Big)\\Big]$.",
"src": "pe-exam-fs-scaling#2"
},
{
"id": "L08-013",
"lec": "L08",
"type": "concept",
"level": 2,
"q": "Which correction is added as term 1?",
"choices": [
"Darwin term",
"Mass–velocity term",
"Spin–orbit term",
"Lamb shift",
"Fermi contact hyperfine term"
],
"answer": 0,
"why": "Term 1 shifts only $\\ell=0$, upwards: the contact term $\\propto|\\psi(0)|^2$, Darwin. Mass–velocity moves both $\\ell$ downwards and spin–orbit splits only $\\ell=1$.",
"t": "Building the $n=2$ fine structure · Name term 1",
"s": "Hydrogen $n=2$: the three relativistic corrections (mass–velocity, Darwin, spin–orbit) are added one after another, in an order you have to find.",
"src": "fig-fs-three-steps#0",
"fig": [
{
"f": "quiz_fs_n2_steps.svg",
"w": 343,
"h": 343
}
]
},
{
"id": "L08-014",
"lec": "L08",
"type": "concept",
"level": 2,
"q": "Which levels are X and Y in the final column?",
"choices": [
"X: $2s_{1/2}$; Y: $2p_{1/2}$, $2p_{3/2}$",
"X: $2p_{1/2}$; Y: $2s_{1/2}$, $2p_{3/2}$",
"X: $2s_{1/2}$, $2p_{3/2}$; Y: $2p_{1/2}$",
"X: $2p_{3/2}$, $2s_{1/2}$; Y: $2p_{1/2}$, $2s_{1/2}$",
"X: $2p_{3/2}$; Y: $2s_{1/2}$, $2p_{1/2}$"
],
"answer": 4,
"why": "The last step splits $\\ell=1$ into $j=3/2$ (up) and $j=1/2$ (down). $2p_{1/2}$ lands on $2s_{1/2}$ since $E$ depends only on $j$; $s$ states have no spin–orbit splitting.",
"t": "Building the $n=2$ fine structure · Name X and Y",
"s": "Hydrogen $n=2$: the three relativistic corrections (mass–velocity, Darwin, spin–orbit) are added one after another, in an order you have to find.",
"src": "fig-fs-three-steps#1",
"fig": [
{
"f": "quiz_fs_n2_steps.svg",
"w": 343,
"h": 343
}
]
},
{
"id": "L08-015",
"lec": "L08",
"type": "concept",
"level": 2,
"q": "What does the QED Lamb shift do to this final column?",
"choices": [
"It splits X into two levels",
"It separates Y, with $2s_{1/2}$ about 1 GHz above $2p_{1/2}$",
"It separates Y, with $2p_{1/2}$ above $2s_{1/2}$",
"It moves X down onto Y",
"It only shifts all levels equally"
],
"answer": 1,
"why": "The Lamb shift acts mainly on $s$ states and raises $2s_{1/2}$ by about 1.06 GHz above $2p_{1/2}$, lifting the Dirac degeneracy.",
"t": "Building the $n=2$ fine structure · Add the Lamb shift",
"s": "Hydrogen $n=2$: the three relativistic corrections (mass–velocity, Darwin, spin–orbit) are added one after another, in an order you have to find.",
"src": "fig-fs-three-steps#2",
"fig": [
{
"f": "quiz_fs_n2_steps.svg",
"w": 343,
"h": 343
}
]
},
{
"id": "L08-016",
"lec": "L08",
"type": "concept",
"level": 2,
"q": "Which arrow is not an allowed electric dipole transition?",
"choices": [
"Arrow 1",
"Arrow 2",
"Arrow 4",
"Arrow 5",
"Arrow 3"
],
"answer": 4,
"why": "E1 needs $\\Delta j=0,\\pm1$. Arrow 3 goes from $j=5/2$ to $j=1/2$, $\\Delta j=2$. The others have $\\Delta j\\le1$.",
"t": "Fine-structure components of $n=3\\to2$ · Forbidden arrow",
"s": "Hydrogen $n=3\\to2$, electric dipole radiation; levels labelled by $j$ (spacings not to scale). Each $j$ level contains the degenerate $\\ell=j\\pm\\frac12$ states that exist.",
"src": "fig-fs-halpha-lines#0",
"fig": [
{
"f": "quiz_fs_halpha.svg",
"w": 343,
"h": 401
}
]
},
{
"id": "L08-017",
"lec": "L08",
"type": "concept",
"level": 2,
"q": "Which two allowed arrows differ in frequency by exactly the $n=2$ fine-structure splitting?",
"choices": [
"Arrows 1 and 2",
"Arrows 2 and 5",
"Arrows 1 and 4",
"Arrows 4 and 5",
"Arrows 1 and 3"
],
"answer": 3,
"why": "Arrows 4 and 5 start on the same upper level and end on the two $n=2$ levels. 1 and 3 share a start too, but 3 is forbidden; the other pairs have different upper levels.",
"t": "Fine-structure components of $n=3\\to2$ · Splitting of $n=2$",
"s": "Hydrogen $n=3\\to2$, electric dipole radiation; levels labelled by $j$ (spacings not to scale). Each $j$ level contains the degenerate $\\ell=j\\pm\\frac12$ states that exist.",
"src": "fig-fs-halpha-lines#1",
"fig": [
{
"f": "quiz_fs_halpha.svg",
"w": 343,
"h": 401
}
]
},
{
"id": "L09-001",
"lec": "L09",
"type": "calc",
"level": 1,
"q": "How many distinct $F$ levels does this level split into?",
"choices": [
"2",
"3",
"4",
"5",
"6"
],
"answer": 2,
"why": "$F$ runs from $\\abs{j-I}=1$ to $j+I=4$, i.e. $2\\min(I,j)+1=4$ values. (E) is $2I+1$; (D) is $2I$ or $2j+2$; (A),(B) ignore $I>j$.",
"t": "Hyperfine levels of a $j=\\frac32$ state — $F$ values and the interval rule · Count the $F$ levels",
"s": "An excited level with $j=\\frac32$ belongs to an isotope with nuclear spin $I=\\frac52$. Its magnetic-dipole\nhyperfine constant is $A/h=40$ MHz, $H_{\\rm hfs}=A\\,\\vb I\\cdot\\vb J/\\hbar^2$; neglect the quadrupole term.",
"src": "hfs-interval-rule#0"
},
{
"id": "L09-002",
"lec": "L09",
"type": "calc",
"level": 1,
"q": "Which expression is the first-order shift of level $F$?",
"choices": [
"$\\Delta E_F=A\\big[F(F+1)-I(I+1)-j(j+1)\\big]$",
"$\\Delta E_F=\\dfrac A2\\big[F(F+1)+I(I+1)+j(j+1)\\big]$",
"$\\Delta E_F=\\dfrac A2\\big[F^2-I^2-j^2\\big]$",
"$\\Delta E_F=\\dfrac A2\\big[F(F+1)-I(I+1)-j(j+1)\\big]$",
"$\\Delta E_F=\\dfrac A2\\big[F(F+1)-I(I+1)-\\dfrac34\\big]$"
],
"answer": 3,
"why": "$\\vb I\\cdot\\vb J=\\frac12(\\vb F^2-\\vb I^2-\\vb J^2)$ in the coupled basis $\\ket{F\\,m_F}$. (A) misses the $\\frac12$; (B) has wrong signs; (C) drops the $+1$ of $\\hbar^2x(x+1)$; (E) uses $s(s+1)$ of spin $\\frac12$ instead of $j(j+1)$.",
"t": "Hyperfine levels of a $j=\\frac32$ state — $F$ values and the interval rule · Write $\\Delta E_F$",
"s": "An excited level with $j=\\frac32$ belongs to an isotope with nuclear spin $I=\\frac52$. Its magnetic-dipole\nhyperfine constant is $A/h=40$ MHz, $H_{\\rm hfs}=A\\,\\vb I\\cdot\\vb J/\\hbar^2$; neglect the quadrupole term.",
"src": "hfs-interval-rule#1"
},
{
"id": "L09-003",
"lec": "L09",
"type": "calc",
"level": 2,
"q": "Which expression is $\\abs{\\psi_{n00}(0)}^2$ in units of $a_0^{-3}$?",
"choices": [
"$\\dfrac{Z^3}{4\\pi n^3}$",
"$\\dfrac{Z^2}{\\pi n^2}$",
"$\\dfrac{Z^3}{\\pi n}$",
"$\\dfrac{Z}{\\pi n^3}$",
"$\\dfrac{Z^3}{\\pi n^3}$"
],
"answer": 4,
"why": "$R_{n0}(0)^2\\abs{Y_0^0}^2$ with $\\abs{Y_0^0}^2=\\frac1{4\\pi}$ and $R_{n0}(0)^2=4Z^3/n^3$. (A) forgets the 4 in $R$; (B),(C),(D) have wrong $Z$ or $n$ powers.",
"t": "Fermi contact term in SI — from hydrogen to $^3$He$^+$ and deuterium · Density at the nucleus",
"s": "Hydrogen-like $^3$He$^+$ ($Z=2$, $I=\\frac12$, $g_I=-4.3$) in the state $1s_{1/2}$.\nContact term: $H=\\frac{2\\mu_0}{3}\\,\\frac{2\\mu_B}{\\hbar}\\,\\frac{g_I\\mu_N}{\\hbar}\\,\\abs{\\psi(0)}^2\\,\\vb S\\cdot\\vb I$.\nReference: for hydrogen $A_{1s}/h=1.42$ GHz with $g_p=5.6$.",
"src": "hfs-contact-transfer#1"
},
{
"id": "L09-004",
"lec": "L09",
"type": "calc",
"level": 2,
"q": "Which hyperfine level of $^3$He$^+$ lies higher in energy?",
"choices": [
"$F=1$, as in hydrogen",
"$F=0$ — the structure is inverted because $g_I<0$",
"They are degenerate because $Z$ is even",
"$F=1$, because $Z>1$ increases $A$",
"$F=0$, because $I=\\frac12$ is half-integer"
],
"answer": 1,
"why": "$A\\propto g_I<0$, so $\\Delta E_1=+A/4<\\Delta E_0=-3A/4$. (A),(D) assume $A>0$; (C),(E) are unrelated to the sign of $g_I$.",
"t": "Fermi contact term in SI — from hydrogen to $^3$He$^+$ and deuterium · Which level is on top?",
"s": "Hydrogen-like $^3$He$^+$ ($Z=2$, $I=\\frac12$, $g_I=-4.3$) in the state $1s_{1/2}$.\nContact term: $H=\\frac{2\\mu_0}{3}\\,\\frac{2\\mu_B}{\\hbar}\\,\\frac{g_I\\mu_N}{\\hbar}\\,\\abs{\\psi(0)}^2\\,\\vb S\\cdot\\vb I$.\nReference: for hydrogen $A_{1s}/h=1.42$ GHz with $g_p=5.6$.",
"src": "hfs-contact-transfer#3"
},
{
"id": "L09-005",
"lec": "L09",
"type": "calc",
"level": 2,
"q": "In which basis is $H_{\\rm hfs}$ diagonal (to first order inside one fine-structure level)?",
"choices": [
"$\\ket{n\\,\\ell\\,j\\,I\\,F\\,m_F}$, because $\\comm{H_{\\rm hfs}}{\\vb F}=0$",
"$\\ket{n\\,\\ell\\,j\\,m_j}\\otimes\\ket{I\\,m_I}$, the uncoupled $j$, $I$ basis",
"$\\ket{n\\,\\ell\\,m_\\ell\\,m_s\\,m_I}$, all individual projections",
"$\\ket{n\\,\\ell\\,m_\\ell}\\otimes\\ket{s\\,m_s}$ only",
"Any basis, since the hyperfine term is a small perturbation"
],
"answer": 0,
"why": "$\\vb I\\cdot\\vb G$ is a scalar under the joint rotations generated by $\\vb F=\\vb J+\\vb I$; it changes $m_j$ and $m_I$, so only $F,m_F$ are good. (C),(B),(D) are not eigenbases; (E) mistakes smallness for degeneracy.",
"t": "Projection theorem and the $n$, $\\ell$, $j$ scaling of $A$ in hydrogen · Choose the basis",
"s": "Hydrogen: $H_{\\rm hfs}\\propto\\vb I\\cdot\\vb G/r^3$ with $\\vb G=\\vb L-\\vb S+3(\\vb S\\cdot\\hat{\\vb r})\\hat{\\vb r}$ for $\\ell\\ge1$.\nMeasured $A_{1s}/h\\approx1420$ MHz. Consider the level $2p_{3/2}$.",
"src": "hfs-hydrogen-scaling#0"
},
{
"id": "L09-006",
"lec": "L09",
"type": "exam",
"level": 3,
"q": "For which of these levels can the quadrupole constant $B$ be non-zero?",
"choices": [
"H $2p_{3/2}$",
"$^{87}$Rb $5S_{1/2}$",
"$^{87}$Rb $5P_{1/2}$",
"$^{23}$Na $3P_{3/2}$ ($I=\\frac32$, $j=\\frac32$)",
"$^{133}$Cs $6S_{1/2}$"
],
"answer": 3,
"why": "Need $I\\ge1$ and $j\\ge1$ ($k=2$ must satisfy $k\\le2I$ and $k\\le2j$). H has $I=\\frac12$; $S_{1/2}$ and $P_{1/2}$ have $j=\\frac12$.",
"t": "Electric quadrupole — when does it exist, and $A$, $B$ from measured intervals · Which level has $B\\ne0$?",
"s": "An alkali $P_{3/2}$ level with $I=\\frac32$ shows four hyperfine levels $F'=0,1,2,3$. Measured intervals:\n$\\nu(3)-\\nu(2)=57$ MHz, $\\nu(2)-\\nu(1)=33$ MHz. With $I=j=\\frac32$,\n$\\Delta E_F=\\frac A2K+B\\,\\frac{\\frac34K(K+1)-I(I+1)j(j+1)}{2I(2I-1)j(2j-1)}$, $K=F(F+1)-I(I+1)-j(j+1)$.",
"src": "hfs-quadrupole-ab#0"
},
{
"id": "L09-007",
"lec": "L09",
"type": "exam",
"level": 3,
"q": "Which observation signals a non-zero nuclear quadrupole moment?",
"choices": [
"The level centre of gravity is shifted",
"The number of $F$ levels increases",
"The intervals become equal",
"The splitting no longer depends on $F$",
"The intervals deviate from the ratio $1:2:3$ of the pure interval rule"
],
"answer": 4,
"why": "The quadrupole term changes the intervals to $3A+B:2A-B:A-B$, breaking $3:2:1$. (A) The centre of gravity is unchanged; (B) $F$ values are fixed by $I,j$; (C),(D) are not what happens.",
"t": "Electric quadrupole — when does it exist, and $A$, $B$ from measured intervals · Fingerprint of $Q$",
"s": "An alkali $P_{3/2}$ level with $I=\\frac32$ shows four hyperfine levels $F'=0,1,2,3$. Measured intervals:\n$\\nu(3)-\\nu(2)=57$ MHz, $\\nu(2)-\\nu(1)=33$ MHz. With $I=j=\\frac32$,\n$\\Delta E_F=\\frac A2K+B\\,\\frac{\\frac34K(K+1)-I(I+1)j(j+1)}{2I(2I-1)j(2j-1)}$, $K=F(F+1)-I(I+1)-j(j+1)$.",
"src": "hfs-quadrupole-ab#5"
},
{
"id": "L09-008",
"lec": "L09",
"type": "quiz",
"level": 1,
"q": "Why does the Fermi-contact hyperfine interaction act only on $s$ states?",
"choices": [
"It requires a vanishing orbital angular momentum for the nuclear spin",
"The $p$ electrons are shielded from the nucleus",
"It is proportional to $\\vb L\\cdot\\vb S$, which vanishes only for $s$",
"It is proportional to the electron density at the nucleus, $|\\psi(0)|^2$, which is non-zero only for $\\ell=0$",
"The nuclear spin couples only to states with $j=\\frac12$"
],
"answer": 3,
"why": "The contact term is a delta function at the nucleus, $\\propto\\delta(\\vb r)$, so it samples $|\\psi(0)|^2$, finite only for $s$ states (since $R_{n\\ell}\\propto r^\\ell$). $p$ states still have a (smaller) dipolar and orbital hyperfine interaction, so not all hyperfine coupling is absent.",
"t": "Quiz 2 (mid-November) · Fermi contact term · Why only $s$?",
"s": "Magnetic hyperfine interaction between the electron and the nuclear spin $I$.",
"src": "qz2-hfs-contact#0"
},
{
"id": "L09-009",
"lec": "L09",
"type": "quiz",
"level": 1,
"q": "How many hyperfine levels does the $6s_{1/2}$ ground state of Cs (nuclear spin $I=\\frac72$) have?",
"choices": [
"$1$",
"$4$",
"$8$",
"$7$",
"$2$ ($F=3$ and $F=4$)"
],
"answer": 4,
"why": "$F=|J-I|,\\dots,J+I$ with $J=\\frac12$: $F=3,4$. The number of levels is $2\\min(J,I)+1=2$. $8$ is the number of nuclear-spin projections $2I+1$, not the number of hyperfine levels.",
"t": "Quiz 2 (mid-November) · Fermi contact term · Number of levels",
"s": "Magnetic hyperfine interaction between the electron and the nuclear spin $I$.",
"src": "qz2-hfs-contact#1"
},
{
"id": "L09-010",
"lec": "L09",
"type": "quiz",
"level": 1,
"q": "How does the splitting $E_F-E_{F-1}$ between neighbouring hyperfine levels depend on $F$?",
"choices": [
"It is independent of $F$",
"It is proportional to $F$: $E_F-E_{F-1}=AF$",
"It is proportional to $1/F$",
"It is proportional to $F^2$",
"It is proportional to $F(F+1)$"
],
"answer": 1,
"why": "$E_F-E_{F-1}=\\frac A2[F(F+1)-(F-1)F]=AF$ (Landé interval rule). Squares or inverse powers do not arise since the energy is quadratic in $F$.",
"t": "Quiz 2 (mid-November) · hyperfine interval rule · Interval rule",
"s": "Magnetic dipole hyperfine energy $E_F=\\frac A2[F(F+1)-I(I+1)-J(J+1)]$.",
"src": "qz2-hfs-interval#0"
},
{
"id": "L09-011",
"lec": "L09",
"type": "concept",
"level": 2,
"q": "What is the total angular momentum $F$ of level $a$?",
"choices": [
"$F=0$",
"$F=1$",
"$F=2$",
"$F=3$",
"$F=4$"
],
"answer": 4,
"why": "Interval rule: each gap is $|A|F_{\\rm larger}$. The gaps $240:180:120=4:3:2$ put $F=4,3,2,1$ from $a$ to $d$; the largest gap touches the largest $F$, here at the bottom.",
"t": "Read a hyperfine ladder · $F$ of level $a$",
"s": "Hyperfine levels $a$–$d$ of a fine-structure level with $j=3/2$ and unknown nuclear spin $I$ (quadrupole term negligible).",
"src": "fig-hfs-ladder#0",
"fig": [
{
"f": "quiz_hfs_ladder.svg",
"w": 343,
"h": 324
}
]
},
{
"id": "L10-001",
"lec": "L10",
"type": "calc",
"level": 1,
"q": "Which expression is $g_F$ (with $g_J=2$, nuclear moment neglected)?",
"choices": [
"$g_F=g_J\\,\\dfrac{F(F+1)-J(J+1)+I(I+1)}{2F(F+1)}$",
"$g_F=g_J\\,\\dfrac{F(F+1)+J(J+1)-I(I+1)}{2J(J+1)}$",
"$g_F=g_J\\,\\dfrac{F(F+1)+J(J+1)-I(I+1)}{F(F+1)}$",
"$g_F=g_J\\,\\dfrac{F(F+1)+J(J+1)-I(I+1)}{2F(F+1)}$",
"$g_F=g_J$"
],
"answer": 3,
"why": "Projection of $\\vb J$ onto $\\vb F$ (projection theorem), as $g_J$ came from projecting $\\vb L+2\\vb S$ onto $\\vb J$. (A) swaps $J$ and $I$ (that is the nuclear projection); (B) divides by the wrong square; (C) misses the $2$; (E) ignores the projection.",
"t": "Landé $g_F$ of alkali ground states · Write $g_F$",
"s": "Alkali ground state, $J=\\frac12$, $g_J=2$, nuclear spin $I=\\frac32$ (like $^{87}$Rb); weak field, $E=g_Fm_F\\mu_BB$, $\\mu_B/h\\approx1.4$ MHz/G.",
"src": "pv-lande-gf#0"
},
{
"id": "L10-002",
"lec": "L10",
"type": "calc",
"level": 1,
"q": "For $^{87}$Rb $F=I-\\frac12=1$, what is $g_F$?",
"choices": [
"$-1$",
"$-\\frac12$",
"$0$",
"$+\\frac12$",
"$+1$"
],
"answer": 1,
"why": "$g_F=-1/(I+\\frac12)=-\\frac12$: negative for the lower hyperfine level. (D) is the upper level; (A),(E) take $\\abs{g_F}=1$.",
"t": "Landé $g_F$ of alkali ground states · Lower level of $^{87}$Rb",
"s": "Alkali ground state, $J=\\frac12$, $g_J=2$, nuclear spin $I=\\frac32$ (like $^{87}$Rb); weak field, $E=g_Fm_F\\mu_BB$, $\\mu_B/h\\approx1.4$ MHz/G.",
"src": "pv-lande-gf#3"
},
{
"id": "L10-003",
"lec": "L10",
"type": "concept",
"level": 2,
"q": "Which quantum numbers are good at $B=1$ G and at $B=1$ T (for this atom)?",
"choices": [
"$1$ G: $m_J,m_I$; $1$ T: $F,m_F$",
"Both: $F,m_F$",
"Both: $m_J,m_I$",
"$1$ G: $F,m_F$; $1$ T: $J,I$ only",
"$1$ G: $F,m_F$; $1$ T: $m_J,m_I$"
],
"answer": 4,
"why": "At 1 G, $x\\sim10^{-4}$ (linear Zeeman, $g_F$); at 1 T, $x\\sim4$ (hyperfine Paschen–Back, $E\\approx g_Jm_J\\mu_BB+Am_Jm_I$). (A) reverses the regimes; (B),(C) ignore the crossover; (D) loses $m_J$ and $m_I$.",
"t": "Weak field or Paschen–Back? Choosing the good basis · Good quantum numbers",
"s": "Alkali ground state with hyperfine splitting $\\Delta E_{\\rm hfs}/h\\approx7$ GHz in a field $B\\hat z$.\nBreit–Rabi parameter $x=g_J\\mu_BB/\\Delta E_{\\rm hfs}$ with $g_J=2$; $\\mu_B/h\\approx1.4$ MHz/G.",
"src": "pv-zeeman-regimes#2"
},
{
"id": "L10-004",
"lec": "L10",
"type": "concept",
"level": 2,
"q": "Why do atomic clocks and qubits use $m_F=0\\to m_F=0$ transitions?",
"choices": [
"They have the largest Zeeman shift",
"Their shift is only quadratic in $B$, so they are insensitive to field noise at first order",
"They are the only allowed transitions",
"Their linear shift is cancelled by the nuclear moment",
"They are unaffected by the field at all orders"
],
"answer": 1,
"why": "For $m_F=0$ the linear term $g_Fm_F\\mu_BB$ vanishes; Breit–Rabi gives $\\propto x^2$. (A) is the opposite; (C) is false; (D) is not the mechanism; (E) ignores the quadratic shift.",
"t": "Weak field or Paschen–Back? Choosing the good basis · Clock states",
"s": "Alkali ground state with hyperfine splitting $\\Delta E_{\\rm hfs}/h\\approx7$ GHz in a field $B\\hat z$.\nBreit–Rabi parameter $x=g_J\\mu_BB/\\Delta E_{\\rm hfs}$ with $g_J=2$; $\\mu_B/h\\approx1.4$ MHz/G.",
"src": "pv-zeeman-regimes#3"
},
{
"id": "L10-005",
"lec": "L10",
"type": "estimate",
"level": 1,
"q": "What are the eigenenergies of $\\ket{1,0,0,m_s}$ under $H_0+\\xi\\,\\vb l\\cdot\\vb s+H_Z$?",
"choices": [
"$E_1+m_s\\mu_BB$, i.e. $E_1\\pm\\frac12\\mu_BB$",
"$E_1+g_jm_j\\mu_BB$ with $g_j=\\frac23$",
"$E_1+m_s\\mu_BB$ plus a spin–orbit shift $\\xi m_s$",
"They are not eigenstates: spin–orbit mixes $m_s=\\pm\\frac12$",
"$E_1+2m_s\\mu_BB$, i.e. $E_1\\pm\\mu_BB$"
],
"answer": 4,
"why": "For $\\ell=0$, $\\vb l$ annihilates the state, so $\\xi\\vb l\\cdot\\vb s$ and $\\omega_Ll_z$ give 0; $g_e\\omega_Ls_z$ gives $2m_s\\hbar\\omega_L=2m_s\\mu_BB$. (A) forgets $g_e=2$; (B) uses a $p_{1/2}$ value; (C),(D) invoke spin–orbit for an $s$ state.",
"t": "Which field for an ESR line at a given microwave frequency? · Sublevel energies",
"s": "Free hydrogen atoms in the $1s$ state (hyperfine structure neglected, $g_e=2$) sit in a field $B\\hat z$.\nMicrowaves of frequency $f=10$ GHz (X-band ESR) drive transitions between the two Zeeman sublevels. $H_Z=\\omega_L(l_z+g_es_z)$, $\\omega_L=eB/2m_e$.\nUse $\\mu_B/h\\approx14$ GHz/T.",
"src": "zm-esr-field#0"
},
{
"id": "L10-006",
"lec": "L10",
"type": "estimate",
"level": 1,
"q": "For atoms in the metastable $2s$ state with the same $f$, the resonance field is …",
"choices": [
"the same",
"four times smaller",
"twice larger",
"eight times smaller, following $n^{-3}$",
"larger because of the Darwin shift"
],
"answer": 0,
"why": "$E=E_n\\pm\\mu_BB$ for every $n$: the splitting does not depend on $n$ (mass–velocity and Darwin shift $E_n$ but not the splitting). (B),(D) wrongly attach $n$ scaling; (E) confuses the shift of the level with the splitting.",
"t": "Which field for an ESR line at a given microwave frequency? · Same line for $2s$?",
"s": "Free hydrogen atoms in the $1s$ state (hyperfine structure neglected, $g_e=2$) sit in a field $B\\hat z$.\nMicrowaves of frequency $f=10$ GHz (X-band ESR) drive transitions between the two Zeeman sublevels. $H_Z=\\omega_L(l_z+g_es_z)$, $\\omega_L=eB/2m_e$.\nUse $\\mu_B/h\\approx14$ GHz/T.",
"src": "zm-esr-field#3"
},
{
"id": "L10-007",
"lec": "L10",
"type": "concept",
"level": 1,
"q": "Why do $H_{\\rm mv}$ and $H_{\\rm D}$ not shape the Zeeman pattern inside one $(n,\\ell)$ manifold?",
"choices": [
"They vanish for hydrogen",
"They are of higher order in $\\alpha$ than spin–orbit",
"They shift $m_\\ell=\\pm1$ more than $m_\\ell=0$, but equally for both spins",
"They only matter for $s$ states, and $\\ell\\ge1$ here",
"They act on space only and commute with $\\vb l$ and $\\vb s$, so they are a constant $c_{n\\ell}\\mathbb1$ inside the manifold"
],
"answer": 4,
"why": "$p^4$ and $\\delta^3(\\vb r)$ are rotational scalars on the spatial part: a uniform shift within fixed $(n,\\ell)$ (different for different $\\ell$). (A) is false; (B) all three are $\\order{\\alpha^2}$; (C) is wrong because scalars do not depend on $m_\\ell$; (D) is only true of the Darwin term.",
"t": "Which fine-structure term splits a Zeeman pattern? The $\\vb j\\cdot\\vb l$ trick · Which terms shape the pattern?",
"s": "Hydrogen, one $(n,\\ell)$ manifold with $\\ell\\ge1$, in a field $B\\hat z$.\n$H_{\\rm FS}=H_{\\rm mv}+H_{\\rm D}+H_{\\rm SO}$ with $H_{\\rm mv}\\propto p^4$, $H_{\\rm D}\\propto\\delta^3(\\vb r)$, $H_{\\rm SO}=\\xi\\,\\vb l\\cdot\\vb s$.",
"src": "zm-why-so-identities#0"
},
{
"id": "L10-008",
"lec": "L10",
"type": "calc",
"level": 2,
"q": "Which basis and which perturbation do you use for the strong-field pattern?",
"choices": [
"Coupled $\\ket{3,2,j,m_j}$, the eigenbasis of $H_0+H_{\\rm SO}$; $H_Z$ at first order",
"Coupled basis, with $H_Z$ replaced by $g_j\\omega_Lj_z$",
"Uncoupled basis, but with $H_{\\rm SO}$ treated exactly and $H_Z$ at first order",
"Any basis, the answer is the same at first order",
"Uncoupled $\\ket{3,2,m_\\ell,m_s}$, the eigenbasis of $H_0+H_Z$; $H_{\\rm SO}$ at first order"
],
"answer": 4,
"why": "The largest term (Zeeman) must be diagonal; $l_z$ and $s_z$ are diagonal in $\\ket{m_\\ell m_s}$. (A),(B) are the weak-field route; (C) reverses the hierarchy; (D) ignores that degenerate perturbation theory depends on the basis.",
"t": "Paschen–Back pattern of a $3d$ level · Choose the basis",
"s": "Hydrogen, level $3d$ ($\\ell=2$). Zero-field splitting $E(3d_{5/2})-E(3d_{3/2})=\\alpha^2E_h/324\\approx1.1$ GHz$\\times h$.\n$H_{\\rm SO}=\\xi\\,\\vb l\\cdot\\vb s$, $H_Z=\\omega_L(l_z+2s_z)$. The field is strong: $\\mu_BB\\gg$ fine-structure splitting. Use $\\mu_B/h\\approx14$ GHz/T.",
"src": "zm-paschen-back-3d#0"
},
{
"id": "L10-009",
"lec": "L10",
"type": "calc",
"level": 2,
"q": "How many distinct energies $E_3+\\mu_BB(m_\\ell+2m_s)$ does $3d$ have at zeroth order?",
"choices": [
"5",
"6",
"7",
"8",
"10"
],
"answer": 2,
"why": "$m_\\ell+2m_s\\in\\{3,2,1,0,-1,-2,-3\\}$: ten states on seven lines; $0$ and $\\pm1$ are doubly degenerate. (E) ignores the degeneracy; (A) counts $m_\\ell$ only.",
"t": "Paschen–Back pattern of a $3d$ level · Count the lines",
"s": "Hydrogen, level $3d$ ($\\ell=2$). Zero-field splitting $E(3d_{5/2})-E(3d_{3/2})=\\alpha^2E_h/324\\approx1.1$ GHz$\\times h$.\n$H_{\\rm SO}=\\xi\\,\\vb l\\cdot\\vb s$, $H_Z=\\omega_L(l_z+2s_z)$. The field is strong: $\\mu_BB\\gg$ fine-structure splitting. Use $\\mu_B/h\\approx14$ GHz/T.",
"src": "zm-paschen-back-3d#2"
},
{
"id": "L10-010",
"lec": "L10",
"type": "calc",
"level": 2,
"q": "Which expression is the first-order spin–orbit shift of $\\ket{m_\\ell,m_s}$?",
"choices": [
"$\\xi\\hbar^2\\,m_\\ell m_s$",
"$\\xi\\hbar^2\\,(m_\\ell+m_s)$",
"$\\xi\\hbar^2\\,m_\\ell m_s+\\frac12\\xi\\hbar^2\\sqrt{\\ell(\\ell+1)}$",
"$\\tfrac12\\xi\\hbar^2\\,m_\\ell m_s$",
"$\\xi\\hbar^2\\,m_\\ell(m_s+1)$"
],
"answer": 0,
"why": "$\\vb l\\cdot\\vb s=l_zs_z+\\frac12(l_+s_-+l_-s_+)$; the ladder part changes $m_\\ell$ and $m_s$, so its diagonal element is 0. (B) is not a product; (C) includes a ladder contribution; (D) keeps a stray $\\frac12$; (E) is not an eigenvalue of $l_zs_z$.",
"t": "Paschen–Back pattern of a $3d$ level · First-order shift",
"s": "Hydrogen, level $3d$ ($\\ell=2$). Zero-field splitting $E(3d_{5/2})-E(3d_{3/2})=\\alpha^2E_h/324\\approx1.1$ GHz$\\times h$.\n$H_{\\rm SO}=\\xi\\,\\vb l\\cdot\\vb s$, $H_Z=\\omega_L(l_z+2s_z)$. The field is strong: $\\mu_BB\\gg$ fine-structure splitting. Use $\\mu_B/h\\approx14$ GHz/T.",
"src": "zm-paschen-back-3d#3"
},
{
"id": "L10-011",
"lec": "L10",
"type": "calc",
"level": 2,
"q": "Which expression is $g_j$ for $g_e=2$?",
"choices": [
"$1+\\dfrac{j(j+1)-s(s+1)+\\ell(\\ell+1)}{2j(j+1)}$",
"$1+\\dfrac{j(j+1)+s(s+1)-\\ell(\\ell+1)}{j(j+1)}$",
"$\\dfrac{j(j+1)+s(s+1)-\\ell(\\ell+1)}{2j(j+1)}$",
"$1+\\dfrac{j(j+1)+s(s+1)-\\ell(\\ell+1)}{2j(j+1)}$",
"$1-\\dfrac{j(j+1)+s(s+1)-\\ell(\\ell+1)}{2j(j+1)}$"
],
"answer": 3,
"why": "$g_j=\\frac{\\ev{\\vb j\\cdot\\vb l}+2\\ev{\\vb j\\cdot\\vb s}}{\\hbar^2j(j+1)}=1+\\frac{\\ev{\\vb j\\cdot\\vb s}}{\\hbar^2j(j+1)}$. (A) is $g_j$ with $\\ell$ and $s$ swapped; (B) misses the $\\frac12$; (C) drops the leading 1; (E) has a wrong sign.",
"t": "Projection theorem and Landé $g_j$ for the sodium D lines · Write $g_j$",
"s": "Sodium: one valence electron, $3s_{1/2}$, $3p_{1/2}$, $3p_{3/2}$ (fine-structure splitting 515 GHz), in a weak field\n$B=10$ G. $H_Z=\\omega_L(l_z+g_es_z)$ with $g_e=2$; $\\mu_B/h\\approx1.4$ MHz/G.",
"src": "zm-lande-sodium#1"
},
{
"id": "L10-012",
"lec": "L10",
"type": "calc",
"level": 2,
"q": "Which matrix elements of $H_Z$ are dropped when writing $H_Z=g_j\\omega_Lj_z$?",
"choices": [
"Those between $3p_{3/2}$ and $3p_{1/2}$ with equal $m_j$",
"Those between different $m_j$ inside $3p_{3/2}$",
"None: the replacement is exact for all fields",
"Those between $3s$ and $3p$",
"Those diagonal in $m_j$"
],
"answer": 0,
"why": "$H_Z$ conserves $m_j$ but couples $j=\\frac32$ and $j=\\frac12$; they enter only at order $(\\mu_BB)^2/\\Delta E_{\\rm FS}$, negligible for $\\mu_BB\\ll h\\times515$ GHz (about 37 T for Na). (B) are zero by $m_j$ conservation; (C) is false at strong field; (E) is the retained part; (D) is zero by parity.",
"t": "Projection theorem and Landé $g_j$ for the sodium D lines · What is neglected?",
"s": "Sodium: one valence electron, $3s_{1/2}$, $3p_{1/2}$, $3p_{3/2}$ (fine-structure splitting 515 GHz), in a weak field\n$B=10$ G. $H_Z=\\omega_L(l_z+g_es_z)$ with $g_e=2$; $\\mu_B/h\\approx1.4$ MHz/G.",
"src": "zm-lande-sodium#4"
},
{
"id": "L10-013",
"lec": "L10",
"type": "exam",
"level": 3,
"q": "Which sketch shows the six $3p$ levels from $B=0$ to $B\\gg0.23$ T?",
"choices": [
"Sketch i",
"Sketch ii",
"Sketch iii",
"Sketch iv",
"Sketch v"
],
"answer": 4,
"why": "Sketch v starts with $3p_{3/2}$ (4 states) above $3p_{1/2}$ (2), leaves with slopes $g_Jm_j$ and bends towards $m_\\ell+2m_s\\in\\{2,1,0,0,-1,-2\\}$ in $\\mu_B$ without equal $m_j$ crossing. i ignores spin–orbit, ii inverts the doublet, iii crosses freely, iv has wrong $3p_{3/2}$ slopes.",
"t": "Zeeman effect of hydrogen $n=3$ — from ESR to Paschen–Back · (h) Sketch of $3p$ versus $B$",
"s": "Hydrogen, $n=3$, hyperfine structure neglected, $H=H_0+H_{\\rm FS}+H_Z$ with $H_Z=\\omega_L(l_z+g_es_z)$, $g_e=2$,\n$\\omega_L=eB/2m_e$. Measured $E(3p_{3/2})-E(3p_{1/2})\\approx3.2$ GHz$\\times h$. Weak field $B_w=0.02$ T,\nstrong field $B_s=5$ T. Use $\\mu_B/h\\approx14$ GHz/T.",
"src": "zm-exam-hydrogen-3p#7",
"fig": [
{
"f": "quiz_zm_3p_sketches.svg",
"w": 343,
"h": 535
}
]
},
{
"id": "L10-014",
"lec": "L10",
"type": "calc",
"level": 1,
"q": "The system is in the upper eigenstate of $H$ (spin along $\\vb B$). What is the probability to find $m_s=+\\frac12$ along $z$?",
"choices": [
"$\\frac34$",
"$\\frac12$",
"$\\frac14$",
"$\\frac{\\sqrt3}2$",
"1"
],
"answer": 0,
"why": "The eigenvector is $(\\cos\\frac\\theta2,\\sin\\frac\\theta2\\,\\ee^{\\ii\\phi})$, so $P=\\cos^2(\\theta/2)=\\cos^230^\\circ=\\frac34$. (C) is $\\sin^2\\frac\\theta2$; (B) is the value for $\\theta=90^\\circ$; (D) is an amplitude; (E) holds only for $\\theta=0$.",
"t": "Spin-½ in a tilted field — eigenvalues and axis choice · Probability along $z$",
"s": "$H=g_s\\frac{\\mu_B}{\\hbar}\\vb S\\cdot\\vb B=\\frac12g_s\\mu_BB_0\\begin{pmatrix}\\cos\\theta&\\sin\\theta\\,e^{-\\ii\\phi}\\\\\\sin\\theta\\,e^{\\ii\\phi}&-\\cos\\theta\\end{pmatrix}$\nwith quantization axis $z$ and the field at polar angle $\\theta=60^\\circ$.",
"src": "zm-axis-eigenvalues#2"
},
{
"id": "L10-015",
"lec": "L10",
"type": "calc",
"level": 1,
"q": "Why is it convenient to choose $z\\parallel\\vb B$?",
"choices": [
"The energies are different from the tilted case",
"$H$ is then diagonal and $m_s$ is a good quantum number; the energies are unchanged from the tilted case",
"The eigenvalues depend on the axis, so only $z\\parallel\\vb B$ gives the right ones",
"Selection rules for RF transitions then disappear",
"It reduces the field strength seen by the spin"
],
"answer": 1,
"why": "The physics (energies) is axis independent; only the labelling and eigenvectors change. (A),(C) claim axis-dependent energies; (D) the opposite of simple $\\Delta m_s=\\pm1$ rules; (E) does not change $B_0$.",
"t": "Spin-½ in a tilted field — eigenvalues and axis choice · Why $z\\parallel\\vb B$?",
"s": "$H=g_s\\frac{\\mu_B}{\\hbar}\\vb S\\cdot\\vb B=\\frac12g_s\\mu_BB_0\\begin{pmatrix}\\cos\\theta&\\sin\\theta\\,e^{-\\ii\\phi}\\\\\\sin\\theta\\,e^{\\ii\\phi}&-\\cos\\theta\\end{pmatrix}$\nwith quantization axis $z$ and the field at polar angle $\\theta=60^\\circ$.",
"src": "zm-axis-eigenvalues#3"
},
{
"id": "L10-016",
"lec": "L10",
"type": "calc",
"level": 2,
"q": "Which expression is $P_{+z}(t)$ with $\\omega=\\Delta E/\\hbar$?",
"choices": [
"$1-\\sin^2\\dfrac\\theta2\\,\\sin^2\\dfrac{\\omega t}{2}$",
"$\\cos^2\\theta\\,\\sin^2\\dfrac{\\omega t}{2}$",
"$1-\\sin^2\\theta\\,\\sin^2\\omega t$",
"$\\cos^2\\dfrac{\\omega t}2$",
"$1-\\sin^2\\theta\\,\\sin^2\\dfrac{\\omega t}{2}$"
],
"answer": 4,
"why": "Two-level problem with eigenvalue splitting $\\hbar\\omega$ and mixing angle $\\theta$; same structure as the Rabi formula with $\\Omega^2/\\Omega_{\\rm eff}^2=\\sin^2\\theta$. (A) uses the half-angle; (B) does not start at 1; (C) has the wrong frequency; (D) ignores $\\theta$.",
"t": "Spin precession in a tilted field · Survival probability",
"s": "An electron spin ($g_s=2$) points along $+z$ at $t=0$. A field $B=5$ G is switched on at polar angle $\\theta=60^\\circ$ from $z$. Use $\\mu_B/h\\approx1.4$ MHz/G.",
"src": "zm-tilted-precession#1"
},
{
"id": "L10-017",
"lec": "L10",
"type": "quiz",
"level": 1,
"q": "In the weak-field regime ($\\mu_BB\\ll A_{\\rm hfs}$) which quantum numbers describe the states?",
"choices": [
"$m_J$ and $m_I$",
"$J$ and $I$ only, $F$ is not defined",
"$L$ and $S$ separately",
"$F$ and $m_F$",
"Only $m_F$, $F$ is mixed"
],
"answer": 3,
"why": "When the Zeeman energy is small compared with the hyperfine coupling, $\\vb F=\\vb I+\\vb J$ stays a good quantum number and the field acts as a small perturbation giving a shift $g_F\\mu_Bm_FB$. $m_J,m_I$ are good in the Paschen–Back (strong-field) regime.",
"t": "Quiz 2 (mid-November) · weak and strong field regimes · Good quantum numbers",
"s": "Zeeman effect of the hydrogen ground state $1s$, with $A_{\\rm hfs}/h\\approx1420$ MHz and $\\mu_B/h\\approx1.4$ MHz/G.",
"src": "qz2-zeeman-regimes#0"
},
{
"id": "L10-018",
"lec": "L10",
"type": "quiz",
"level": 1,
"q": "What is the Landé factor $g_J$ of the $^2P_{3/2}$ level (alkali-like, $L=1$, $S=\\frac12$)?",
"choices": [
"$4/3$",
"$2$",
"$2/3$",
"$1$",
"$3/2$"
],
"answer": 0,
"why": "$g_J=1+\\frac{J(J+1)+S(S+1)-L(L+1)}{2J(J+1)}=1+\\frac{15/4+3/4-2}{2\\cdot15/4}=\\frac43$. $2$ is the $^2S_{1/2}$ value, $2/3$ the $^2P_{1/2}$ value.",
"t": "Quiz 2 (mid-November) · Landé factors and linear Zeeman shift · $g_J$ values",
"s": "Linear Zeeman shift $\\Delta E=g\\mu_Bm\\,B$. Use $\\mu_B/h\\approx1.4$ MHz/G and $g_s=2$.",
"src": "qz2-zeeman-g#0"
},
{
"id": "L10-019",
"lec": "L10",
"type": "exam",
"level": 3,
"q": "How many E1 lines are observed for the decay $n=3\\to n=2$ ($\\Delta m_s=0$, $\\Delta m_l=0,\\pm1$)?",
"choices": [
"1",
"5",
"7",
"9",
"3: the normal Zeeman triplet"
],
"answer": 4,
"why": "The line energy is $E_{\\rm Bohr}+\\mu_BB\\Delta m_l$; spin does not change in E1, so all transitions fall into three groups, as for $2\\to1$.",
"t": "He$^+$ $n=3$ in a strong magnetic field — Paschen–Back shifts, SG components, lines · Number of E1 lines",
"s": "He$^+$ ($Z=2$, no nuclear spin) is placed in a strong field $\\vb B=B\\hat z$ with $B=30$ T so that $\\mu_BB\\gg$ fine structure.\nIn this regime $H_Z=\\frac{\\mu_B}{\\hbar}(L_z+2S_z)B$ and the states $\\ket{n\\,l\\,m_l\\,m_s}$ are eigenstates, shifted by $\\mu_BB(m_l+2m_s)$.\nUse $\\mu_B\\approx58\\,\\mu$eV/T $\\approx14$ GHz/T, $\\mathrm{Ry}\\approx13.6$ eV, $\\alpha^2\\approx5.3\\times10^{-5}$.",
"src": "pe-exam-zeeman-pb#5"
},
{
"id": "L10-020",
"lec": "L10",
"type": "concept",
"level": 2,
"q": "Which two levels depend exactly linearly on $B$ at all fields?",
"choices": [
"Levels 1 and 8",
"Levels 1 and 5",
"Levels 4 and 6",
"Levels 3 and 7",
"Levels 5 and 8"
],
"answer": 1,
"why": "The stretched states $F=2$, $m_F=\\pm2$ have no partner with the same $m_F$, so they never mix: the straight lines 1 and 5. Line 8 starts flatter than it ends, so it is curved.",
"t": "Breit–Rabi diagram of $^{87}$Rb · Exactly linear lines",
"s": "Ground state $5s_{1/2}$ of $^{87}$Rb ($I=3/2$) in a magnetic field: eight levels, numbered.",
"src": "fig-br-rb87-full#0",
"fig": [
{
"f": "quiz_br_rb87.svg",
"w": 343,
"h": 401
}
]
},
{
"id": "L10-021",
"lec": "L10",
"type": "concept",
"level": 2,
"q": "Which levels have $m_J=-1/2$ in the strong-field limit?",
"choices": [
"Levels 6, 7, 8",
"Levels 2, 4, 6, 8",
"Levels 4, 5, 6, 7",
"Levels 5, 6, 7, 8",
"Levels 1 and 5"
],
"answer": 3,
"why": "At high field $E\\approx g_J\\mu_BBm_J$, so $m_J=-1/2$ means negative slope: lines 5–8. These are not the $F=1$ lines alone; line 5 starts in $F=2$.",
"t": "Breit–Rabi diagram of $^{87}$Rb · Strong-field grouping",
"s": "Ground state $5s_{1/2}$ of $^{87}$Rb ($I=3/2$) in a magnetic field: eight levels, numbered.",
"src": "fig-br-rb87-full#1",
"fig": [
{
"f": "quiz_br_rb87.svg",
"w": 343,
"h": 401
}
]
},
{
"id": "L10-022",
"lec": "L10",
"type": "concept",
"level": 2,
"q": "Which pair of levels forms the field-insensitive clock transition at $B\\approx0$?",
"choices": [
"Levels 1 and 8",
"Levels 2 and 6",
"Levels 3 and 7",
"Levels 4 and 6",
"Levels 1 and 5"
],
"answer": 2,
"why": "Levels 3 and 7 leave $B=0$ horizontally: $m_F=0$ in $F=2$ and $F=1$, no linear Zeeman shift. All other levels start with a slope.",
"t": "Breit–Rabi diagram of $^{87}$Rb · Clock states",
"s": "Ground state $5s_{1/2}$ of $^{87}$Rb ($I=3/2$) in a magnetic field: eight levels, numbered.",
"src": "fig-br-rb87-full#2",
"fig": [
{
"f": "quiz_br_rb87.svg",
"w": 343,
"h": 401
}
]
},
{
"id": "L10-023",
"lec": "L10",
"type": "concept",
"level": 3,
"q": "Which $m_F$ does level $u$ of the lower manifold have?",
"choices": [
"$m_F=-2$",
"$m_F=-1$",
"$m_F=0$",
"$m_F=+1$",
"$m_F=+2$"
],
"answer": 1,
"why": "For $F=1$, $g_F=-1/2$: the level that rises has negative $m_F$, so $u$ is $m_F=-1$. $m_F=\\pm2$ do not exist for $F=1$.",
"t": "$^{87}$Rb at low field · $m_F$ of line $u$",
"s": "$^{87}$Rb ground state at low field: Zeeman shifts of the $F=2$ (upper) and $F=1$ (lower) manifolds, each measured from its zero-field energy. $\\mu_B/h\\approx1.4$ MHz/G.",
"src": "fig-br-rb87-low#1",
"fig": [
{
"f": "quiz_br_rb87_low.svg",
"w": 343,
"h": 343
}
]
},
{
"id": "L10-024",
"lec": "L10",
"type": "concept",
"level": 3,
"q": "A magnetic trap has a field minimum at its centre. Which states are held with a linear restoring potential?",
"choices": [
"$p$ and $q$ only",
"$s$, $t$ and $w$",
"$p$, $q$, $r$, $s$ and $t$",
"$u$ only",
"$p$, $q$ and $u$"
],
"answer": 4,
"why": "Atoms move to low energy, so only states whose energy rises with $B$ (low-field seekers) are trapped: $p$, $q$ and $u$. $s,t,w$ are expelled, $r$ and $v$ have no linear shift.",
"t": "$^{87}$Rb at low field · Magnetic trapping",
"s": "$^{87}$Rb ground state at low field: Zeeman shifts of the $F=2$ (upper) and $F=1$ (lower) manifolds, each measured from its zero-field energy. $\\mu_B/h\\approx1.4$ MHz/G.",
"src": "fig-br-rb87-low#2",
"fig": [
{
"f": "quiz_br_rb87_low.svg",
"w": 343,
"h": 343
}
]
},
{
"id": "L10-025",
"lec": "L10",
"type": "concept",
"level": 3,
"q": "The lower figure shows shifts of three hyperfine transition frequencies. Which is first-order insensitive to field noise near 3.2 G?",
"choices": [
"Curve 1",
"Curve 3",
"Curve 2",
"Curves 1 and 2",
"Curves 1 and 3"
],
"answer": 2,
"why": "First-order insensitivity means zero slope there: curve 2 has its minimum at 3.2 G (the $\\ket{1,-1}\\leftrightarrow\\ket{2,1}$ pair). Curve 3 is flat only at $B=0$; curve 1 keeps rising.",
"t": "$^{87}$Rb at low field · Magic field",
"s": "$^{87}$Rb ground state at low field: Zeeman shifts of the $F=2$ (upper) and $F=1$ (lower) manifolds, each measured from its zero-field energy. $\\mu_B/h\\approx1.4$ MHz/G.",
"src": "fig-br-rb87-low#3",
"fig": [
{
"f": "quiz_br_rb87_low.svg",
"w": 343,
"h": 343
},
{
"f": "quiz_br_clock.svg",
"w": 343,
"h": 276
}
]
},
{
"id": "L10-026",
"lec": "L10",
"type": "concept",
"level": 2,
"q": "Which spectrum is a singlet–singlet (normal Zeeman) line observed along the field direction?",
"choices": [
"Sketch i",
"Sketch ii",
"Sketch iii",
"Sketch iv",
"Sketches i and iii"
],
"answer": 2,
"why": "Normal Zeeman shifts are $0,\\pm1$. Looking along $\\vb B$ the $\\pi$ line ($\\Delta m=0$) is not emitted, leaving only $\\pm1$: sketch iii. Sketch i is the same line seen from the side.",
"t": "Zeeman line patterns · Singlet along $\\vb B$",
"s": "Four emission spectra of different lines in a weak magnetic field (line shift from the zero-field frequency; heights: relative intensity).",
"src": "fig-zeeman-line-patterns#0",
"fig": [
{
"f": "quiz_zeeman_patterns.svg",
"w": 343,
"h": 439
}
]
},
{
"id": "L10-027",
"lec": "L10",
"type": "concept",
"level": 2,
"q": "Which spectrum is the sodium $D_2$ line, $^2S_{1/2}$–$^2P_{3/2}$, seen perpendicular to the field?",
"choices": [
"Sketch i",
"Sketch iv",
"Sketch iii",
"Sketch ii",
"Sketches ii and iv"
],
"answer": 3,
"why": "$D_2$ has six components ($g_J=2$ and $4/3$): shifts $\\pm\\frac13,\\pm1,\\pm\\frac53$, sketch ii. iv has four.",
"t": "Zeeman line patterns · Find Na $D_2$",
"s": "Four emission spectra of different lines in a weak magnetic field (line shift from the zero-field frequency; heights: relative intensity).",
"src": "fig-zeeman-line-patterns#1",
"fig": [
{
"f": "quiz_zeeman_patterns.svg",
"w": 343,
"h": 439
}
]
},
{
"id": "L10-028",
"lec": "L10",
"type": "concept",
"level": 2,
"q": "Which spectrum is the sodium $D_1$ line, $^2S_{1/2}$–$^2P_{1/2}$, seen perpendicular to the field?",
"choices": [
"Sketch iv",
"Sketch i",
"Sketch ii",
"Sketch iii",
"Sketches i and iv"
],
"answer": 0,
"why": "$g_J=2$ and $2/3$ give four lines at $\\pm\\frac23$ ($\\pi$) and $\\pm\\frac43$ ($\\sigma$): sketch iv.",
"t": "Zeeman line patterns · Find Na $D_1$",
"s": "Four emission spectra of different lines in a weak magnetic field (line shift from the zero-field frequency; heights: relative intensity).",
"src": "fig-zeeman-line-patterns#2",
"fig": [
{
"f": "quiz_zeeman_patterns.svg",
"w": 343,
"h": 439
}
]
},
{
"id": "L10-029",
"lec": "L10",
"type": "concept",
"level": 2,
"q": "In sketch i, seen perpendicular to the field, how is the unshifted central line polarised?",
"choices": [
"Circularly",
"Linearly, parallel to $\\vb B$",
"Linearly, perpendicular to $\\vb B$",
"Unpolarised",
"Elliptically, with handedness set by $B$"
],
"answer": 1,
"why": "The unshifted line has $\\Delta m=0$: a dipole oscillating along $\\vb B$, hence linear polarisation parallel to $\\vb B$. The outer $\\sigma$ lines are perpendicular.",
"t": "Zeeman line patterns · Polarisation of centre",
"s": "Four emission spectra of different lines in a weak magnetic field (line shift from the zero-field frequency; heights: relative intensity).",
"src": "fig-zeeman-line-patterns#3",
"fig": [
{
"f": "quiz_zeeman_patterns.svg",
"w": 343,
"h": 439
}
]
},
{
"id": "L11-001",
"lec": "L11",
"type": "debug",
"level": 1,
"q": "The field is doubled. How does the shift of $1s$ change?",
"choices": [
"It doubles",
"It is unchanged",
"It is multiplied by $\\sqrt2$",
"It is multiplied by 8",
"It is multiplied by 4"
],
"answer": 4,
"why": "Quadratic Stark effect, $\\propto\\mathcal E^2$. (A) would be the linear effect of degenerate states (hydrogen $n=2$); (C) confuses $\\mathcal E^2$ with $\\mathcal E^{1/2}$; (D) is $\\mathcal E^3$.",
"t": "Quadratic Stark shift of H(1s) — sign and size · Scaling",
"s": "Hydrogen $1s$ in a static field $\\mathcal E=10$ kV/cm. Polarisability $\\alpha_0=\\frac92(4\\pi\\epsilon_0)a_0^3$.\nUseful: $E_h/h\\approx6.6\\times10^{15}$ Hz, atomic field $\\mathcal E_{\\rm at}\\approx5\\times10^{9}$ V/cm. A student argues:\n\n1. $1s$ has definite parity and is non-degenerate, so $\\mel{1s}{z}{1s}=0$: no linear shift.\n2. Second order: $\\Delta E=\\sum_k\\abs{\\mel k{e\\mathcal Ez}{1s}}^2/(E_{1s}-E_k)$.\n3. All $E_k>E_{1s}$, so $\\Delta E>0$: the ground state is pushed up.\n4. Writing $\\Delta E=-\\frac12\\alpha_0\\mathcal E^2$ defines $\\alpha_0>0$.",
"src": "pv-stark-sign#2"
},
{
"id": "L11-002",
"lec": "L11",
"type": "calc",
"level": 2,
"q": "What are the dimensions of the blocks for $m=0,\\ \\pm1,\\ \\pm2$?",
"choices": [
"$1,\\ 2,\\ 3$",
"$3,\\ 3,\\ 3$",
"$9$ (no block structure)",
"$3,\\ 2,\\ 1$",
"$3,\\ 2,\\ 2$"
],
"answer": 3,
"why": "At fixed $m$: $\\ell\\ge\\abs m$ and $\\ell\\le2$. $m=0$: $3s,3p,3d$; $m=\\pm1$: $3p,3d$; $m=\\pm2$: $3d$ only. (A) is the reverse; (E) forgets that $3p$ has no $m=\\pm2$.",
"t": "Route for the linear Stark effect of a hydrogen level · Block sizes",
"s": "Hydrogen in $\\vb{\\mathcal E}=\\mathcal E\\hat z$, fine structure neglected. You want the first-order energies of the\n$n=3$ shell (9 states). Plan the calculation before computing anything.",
"src": "st-route-n3#2"
},
{
"id": "L11-003",
"lec": "L11",
"type": "calc",
"level": 2,
"q": "Which pair of states has a non-zero matrix element of $z$?",
"choices": [
"$3s$ — $3d_0$",
"$3p_{+1}$ — $3d_{0}$",
"$3p_0$ — $3p_0$",
"$3p_0$ — $3d_0$",
"$3d_{+2}$ — $3d_{+2}$"
],
"answer": 3,
"why": "Parity needs $\\Delta\\ell=\\pm1$ (excludes $3s$–$3d_0$ and the diagonal elements $3p_0$–$3p_0$, $3d_2$–$3d_2$); $\\Delta m=0$ excludes $3p_{+1}$–$3d_0$.",
"t": "Hydrogen n = 3 — which states couple, and how far do they move? · Which pair couples?",
"s": "Hydrogen $n=3$ in $\\mathcal E=100$ V/cm, with $ea_0\\mathcal E/h\\approx128$ MHz. Radial integrals (units $a_0$): $\\mel{3s}{r}{3p}=-9\\sqrt2$,\n$\\mel{3p}{r}{3d}=-\\frac92\\sqrt5$. Angular factors $\\int Y_{\\ell+1}^{m*}\\cos\\vartheta\\,Y_\\ell^m\\dd\\Omega=\n\\sqrt{\\frac{(\\ell+1)^2-m^2}{(2\\ell+1)(2\\ell+3)}}$.",
"src": "st-n3-blocks#0"
},
{
"id": "L11-004",
"lec": "L11",
"type": "estimate",
"level": 2,
"q": "Which description of the Stark map of the shells $n$ and $n\\pm1$ versus $\\mathcal E$ is correct?",
"choices": [
"Each shell shifts quadratically downwards and the shells never cross",
"Each shell fans out linearly with $\\mathcal E$ from its field-free energy, and the fans of neighbouring shells cross at $\\mathcal E\\sim n^{-5}$ (atomic units)",
"Each shell fans out linearly and neighbouring shells cross at $\\mathcal E\\sim n^{-3}$",
"Only the extreme states shift, all other states stay at the field-free energy",
"All levels of a shell shift upwards together"
],
"answer": 1,
"why": "Linear fans with slopes $\\propto n(n_1-n_2)$; crossing from $n^2\\mathcal E\\sim n^{-3}$, i.e. $n^{-5}$. (A) is the ground-state behaviour $-\\frac12\\alpha_0\\mathcal E^2$; (C) gets the scaling wrong; (D), (E) contradict the symmetric $\\pm$ pattern.",
"t": "Stark fan of a Rydberg state — and why quadratic soon becomes linear · Which map is correct?",
"s": "Hydrogenic Rydberg level $n=30$ in a field of $1$ V/cm. The extreme states of the $m=0$ manifold shift by\n$\\Delta E=\\pm\\frac32\\,n(n-1)\\,ea_0\\mathcal E$ (linear Stark effect); neighbouring $n$ shells are separated by\n$\\approx E_h/n^3$. Useful: $ea_0\\mathcal E/h\\approx1.28$ MHz per V/cm, $E_h/(ea_0)\\approx5\\times10^{9}$ V/cm, $30^5\\approx2.4\\times10^{7}$.",
"src": "st-rydberg-scaling#3"
},
{
"id": "L11-005",
"lec": "L11",
"type": "exam",
"level": 3,
"q": "Which sketch shows the energies of $n=1,2,3$ versus the field $\\mathcal E$?",
"choices": [
"Sketch i",
"Sketch ii",
"Sketch iii",
"Sketch iv",
"Sketch v"
],
"answer": 0,
"why": "Sketch i: the non-degenerate $1s$ bends down quadratically, the degenerate shells fan out linearly, with slopes $\\pm3$ plus a flat line for $n=2$ and $\\pm9,\\pm4.5$ plus a flat line for $n=3$ (units $ea_0$). The others swap the orders, drop flat lines or bend $1s$ upwards.",
"t": "Stark effect of hydrogen n = 3 — blocks, shifts, map · (g) Sketch the map",
"s": "Hydrogen, fine structure neglected, $H_1=e\\mathcal Ez=2e\\mathcal E r\\sqrt{\\pi/3}\\,Y_1^0$, $\\mathcal E=100$ V/cm ($ea_0\\mathcal E/h\\approx128$ MHz).\nRadial integrals ($a_0$): $\\mel{3s}{r}{3p}=-9\\sqrt2$, $\\mel{3p}{r}{3d}=-\\frac92\\sqrt5$.\nAngular: $\\int Y_{\\ell+1}^{m*}\\cos\\vartheta\\,Y_\\ell^m=\\sqrt{\\frac{(\\ell+1)^2-m^2}{(2\\ell+1)(2\\ell+3)}}$.\nFor $1s$: $\\Delta E/h\\approx0.56\\ \\mathrm{kHz}\\times(\\mathcal E/\\mathrm{kV\\,cm^{-1}})^2$.",
"src": "st-exam-hydrogen-n3#7",
"fig": [
{
"f": "quiz_st_n123_sketches.svg",
"w": 343,
"h": 574
}
]
},
{
"id": "L11-006",
"lec": "L11",
"type": "calc",
"level": 2,
"q": "What is the lag at $\\omega=\\omega_0+\\gamma/2$?",
"choices": [
"$\\approx135^\\circ$",
"$\\approx45^\\circ$",
"$\\approx90^\\circ$",
"$\\approx180^\\circ$",
"$\\approx-45^\\circ$"
],
"answer": 0,
"why": "Now $\\omega_0^2-\\omega^2\\simeq-\\gamma\\omega_0<0$, $\\tan\\varphi\\simeq-1$ with $\\varphi\\in(\\pi/2,\\pi)$: $135^\\circ$. The lag rises by about $90^\\circ$ across the width $\\gamma$. (B), (E) use the principal arctan without the quadrant correction.",
"t": "Phase lag of a driven oscillator across the resonance · Lag above the half-width point",
"s": "A driven damped oscillator, $\\ddot p+\\gamma\\dot p+\\omega_0^2p=F\\cos\\omega t$, with $\\gamma/\\omega_0=0.04$. In steady state\n$p=\\abs\\alpha F\\cos(\\omega t-\\varphi)$.",
"src": "lm-phase-halfwidth#2"
},
{
"id": "L11-007",
"lec": "L11",
"type": "calc",
"level": 2,
"q": "Which quantity gives the refractive index and which the absorption of the gas?",
"choices": [
"$n-1=N\\,\\mathrm{Re}\\,\\alpha/2\\epsilon_0$ (dispersion); absorption coefficient $\\propto N\\omega\\,\\mathrm{Im}\\,\\alpha$",
"Both come from $\\abs\\alpha^2$",
"$n-1\\propto N\\,\\mathrm{Im}\\,\\alpha$; absorption $\\propto N\\,\\mathrm{Re}\\,\\alpha$",
"Both come from $\\mathrm{Re}\\,\\alpha$, with different signs",
"The refractive index comes from $\\gamma$ only"
],
"answer": 0,
"why": "The polarization $P=Np$ gives $n^2=1+N\\alpha/\\epsilon_0$; its real part is the phase velocity (dispersion), its imaginary part the attenuation (absorbed power $\\tfrac12\\omega\\,\\mathrm{Im}\\,\\alpha\\,E_0^2$ per atom). (C) swaps them; (B), (D), (E) are not what the linear response gives.",
"t": "Real part of $\\alpha$ as a refractive index — a dilute gas far below resonance · Which part of $\\alpha$?",
"s": "A dilute gas of atoms (each a Lorentz oscillator with resonance wavelength $\\lambda_0=100$ nm) has number density\n$N=2.5\\times10^{25}$ m$^{-3}$ ($\\approx$ air at 1 bar). Visible light ($\\omega\\ll\\omega_0$) passes through; $\\gamma$ is negligible.\nUseful (atomic units): $\\hbar\\omega_0=124\\ \\mathrm{eV}\\,\\mathrm{nm}/100\\ \\mathrm{nm}\\approx12.4$ eV $=0.46\\,E_h$, so $\\alpha(0)=1/\\omega_0^2\\approx4.8$;\n$N a_0^3\\approx3.7\\times10^{-6}$; $n-1=2\\pi N\\alpha$ in these units.",
"src": "lm-refractive-index#0"
},
{
"id": "L11-008",
"lec": "L11",
"type": "calc",
"level": 2,
"q": "As $\\omega$ rises towards $\\omega_0$ from below, how does $n-1$ change relative to its static value?",
"choices": [
"It falls",
"It stays at the static value",
"It becomes negative immediately",
"It oscillates with the optical period",
"It grows (normal dispersion): blue light is slowed more"
],
"answer": 4,
"why": "$\\mathrm{Re}\\,\\alpha\\propto1/(\\omega_0^2-\\omega^2)$ increases as $\\omega\\to\\omega_0^-$. The dispersion changes sign across the absorption line (anomalous dispersion). (A), (B) ignore the $\\omega$ dependence; (C) happens only above resonance.",
"t": "Real part of $\\alpha$ as a refractive index — a dilute gas far below resonance · Direction of the dispersion",
"s": "A dilute gas of atoms (each a Lorentz oscillator with resonance wavelength $\\lambda_0=100$ nm) has number density\n$N=2.5\\times10^{25}$ m$^{-3}$ ($\\approx$ air at 1 bar). Visible light ($\\omega\\ll\\omega_0$) passes through; $\\gamma$ is negligible.\nUseful (atomic units): $\\hbar\\omega_0=124\\ \\mathrm{eV}\\,\\mathrm{nm}/100\\ \\mathrm{nm}\\approx12.4$ eV $=0.46\\,E_h$, so $\\alpha(0)=1/\\omega_0^2\\approx4.8$;\n$N a_0^3\\approx3.7\\times10^{-6}$; $n-1=2\\pi N\\alpha$ in these units.",
"src": "lm-refractive-index#3"
},
{
"id": "L11-009",
"lec": "L11",
"type": "exam",
"level": 3,
"q": "What is $P(\\omega_0+\\gamma/2)/P(\\omega_0)$?",
"choices": [
"$\\frac14$",
"$\\frac1{\\sqrt2}$",
"$\\frac1{10}$",
"$\\frac1e$",
"$\\frac12$"
],
"answer": 4,
"why": "$\\mathrm{Im}\\,\\alpha\\propto1/(4\\Delta^2+\\gamma^2)$ near resonance, so $\\Delta=\\gamma/2$ gives $\\frac12$: the half-width point of the absorption line (FWHM $=\\gamma$). (A) would be the Lorentzian value at $\\Delta=\\gamma\\sqrt3/2$ (not the half-width point); (B) is the amplitude ratio, not the power ratio.",
"t": "Lorentz oscillator for the sodium D line — table, amplitude and absorbed power · (d) Power at the half-width point",
"s": "The classical electron oscillator of the sodium D line ($\\lambda_0=589$ nm) has the damping rate $\\gamma/2\\pi=10$ MHz.\nIt is driven by $E(t)=E_0\\cos\\omega t$ with $E_0=10$ V/m. $\\ddot p+\\gamma\\dot p+\\omega_0^2p=\\frac{e^2}{m}E$,\n$p=E_0[\\mathrm{Re}\\,\\alpha\\cos\\omega t+\\mathrm{Im}\\,\\alpha\\sin\\omega t]$.\nUseful: $\\gamma\\approx6\\times10^{7}\\ \\mathrm{s^{-1}}$, $\\omega_0\\approx3\\times10^{15}\\ \\mathrm{s^{-1}}$, $\\gamma/\\omega_0\\approx2\\times10^{-8}$,\n$e/m\\approx1.8\\times10^{11}$ C/kg, $e\\approx1.6\\times10^{-19}$ C.",
"src": "lm-exam-sodium-oscillator#4"
},
{
"id": "L11-010",
"lec": "L11",
"type": "exam",
"level": 3,
"q": "Which sketch shows $p(t)$ relative to $E(t)$ for $\\omega\\ll\\omega_0$, $\\omega=\\omega_0$ and $\\omega\\gg\\omega_0$?",
"choices": [
"Sketch i",
"Sketch ii",
"Sketch iii",
"Sketch iv",
"Sketch v"
],
"answer": 0,
"why": "$p=|\\alpha|E_0\\cos(\\omega t-\\varphi)$ with $\\varphi=0,\\pi/2,\\pi$. In sketch i $p$ is in phase below resonance, peaks a quarter period after $E$ on resonance (largest), and is opposite above. iv shows a lead, which causality forbids.",
"t": "Lorentz oscillator for the sodium D line — table, amplitude and absorbed power · (g) Sketch $p(t)$",
"s": "The classical electron oscillator of the sodium D line ($\\lambda_0=589$ nm) has the damping rate $\\gamma/2\\pi=10$ MHz.\nIt is driven by $E(t)=E_0\\cos\\omega t$ with $E_0=10$ V/m. $\\ddot p+\\gamma\\dot p+\\omega_0^2p=\\frac{e^2}{m}E$,\n$p=E_0[\\mathrm{Re}\\,\\alpha\\cos\\omega t+\\mathrm{Im}\\,\\alpha\\sin\\omega t]$.\nUseful: $\\gamma\\approx6\\times10^{7}\\ \\mathrm{s^{-1}}$, $\\omega_0\\approx3\\times10^{15}\\ \\mathrm{s^{-1}}$, $\\gamma/\\omega_0\\approx2\\times10^{-8}$,\n$e/m\\approx1.8\\times10^{11}$ C/kg, $e\\approx1.6\\times10^{-19}$ C.",
"src": "lm-exam-sodium-oscillator#7",
"fig": [
{
"f": "quiz_lm_phase_sketches.svg",
"w": 343,
"h": 593
}
]
},
{
"id": "L11-011",
"lec": "L11",
"type": "concept",
"level": 2,
"q": "What is the leading Stark shift of the hydrogen ground state?",
"choices": [
"Linear, $\\pm ea_0E$",
"Linear, $\\pm3ea_0E$",
"Quadratic, $-\\frac12\\alpha_{\\rm pol}E^2$: parity forbids a linear shift",
"Zero to all orders",
"Quadratic, but positive"
],
"answer": 2,
"why": "$\\ev z=0$ in a parity eigenstate; second-order perturbation theory of the ground state always lowers its energy, so (E) is wrong.",
"t": "Stark effect YES/NO block with numbers · Ground state in a field",
"s": "Hydrogen in a static electric field $\\vb E=E\\hat z$ with $E=5$ kV/cm. Use $ea_0/h\\approx1.3$ GHz per kV/cm.",
"src": "pe-stark-yesno#0"
},
{
"id": "L11-012",
"lec": "L11",
"type": "concept",
"level": 2,
"q": "Why does the $n=2$ manifold show a linear Stark effect?",
"choices": [
"$2s$ and $2p_0$ are degenerate with opposite parity, so $\\bra{2s}z\\ket{2p_0}=-3a_0\\ne0$ is a first-order matrix element",
"Because $2s$ and $2p$ are split by the Lamb shift",
"Because $n=2$ has a larger polarisability than $n=1$",
"Because the $2p$ state has a permanent dipole moment",
"It does not: it is quadratic like $1s$"
],
"answer": 0,
"why": "Degeneracy plus opposite parity is the condition; the Lamb shift (B) only limits the field range of the effect.",
"t": "Stark effect YES/NO block with numbers · Linear Stark effect in $n=2$",
"s": "Hydrogen in a static electric field $\\vb E=E\\hat z$ with $E=5$ kV/cm. Use $ea_0/h\\approx1.3$ GHz per kV/cm.",
"src": "pe-stark-yesno#1"
},
{
"id": "L11-013",
"lec": "L11",
"type": "concept",
"level": 2,
"q": "How does the low-field Stark shift of a Na $ns$ Rydberg state (large quantum defect) depend on $E$?",
"choices": [
"Linear, as in hydrogen",
"Linear with a smaller slope",
"Zero until an avoided crossing",
"Quadratic: the $s$ state is split from the hydrogenic manifold by its quantum defect",
"Cubic in $E$"
],
"answer": 3,
"why": "Only without a defect does the degenerate manifold give a linear effect; at higher field the $s$ level approaches the manifold in an avoided crossing.",
"t": "Stark effect YES/NO block with numbers · Sodium $ns$ Rydberg state",
"s": "Hydrogen in a static electric field $\\vb E=E\\hat z$ with $E=5$ kV/cm. Use $ea_0/h\\approx1.3$ GHz per kV/cm.",
"src": "pe-stark-yesno#5"
},
{
"id": "L11-014",
"lec": "L11",
"type": "concept",
"level": 2,
"q": "How many of the $n=2$ states lie on line $b$?",
"choices": [
"One",
"Two",
"Three",
"Four",
"None"
],
"answer": 1,
"why": "Only $m=0$ states ($2s$, $2p_0$) couple and split into $a$ and $c$. The two states $2p_{\\pm1}$ stay unshifted on line $b$.",
"t": "Linear Stark fan of $n=2$ · States on line b",
"s": "Hydrogen $n=2$ (no spin or fine structure), field along $z$, $H_1=e\\mathcal Ez$, $\\mel{200}{z}{210}=-3a_0$, $a_0\\approx0.53$ Å.",
"src": "fig-stark-n2-fan#0",
"fig": [
{
"f": "quiz_stark_n2_lines.svg",
"w": 343,
"h": 286
}
]
},
{
"id": "L11-015",
"lec": "L11",
"type": "concept",
"level": 2,
"q": "What causes the splitting of the two levels at $\\mathcal E=0$?",
"choices": [
"The Lamb shift",
"The fine structure",
"The hyperfine structure",
"The Darwin term alone",
"Doppler broadening"
],
"answer": 0,
"why": "$2s_{1/2}$ and $2p_{1/2}$ are degenerate in Dirac theory; the 1058 MHz gap ($\\pm529$) is the Lamb shift. Fine structure separates $j=1/2$ from $3/2$ (about 11 GHz).",
"t": "Stark effect of $2s_{1/2}$ and $2p_{1/2}$ · Zero-field gap",
"s": "Hydrogen $2s_{1/2}$ and $2p_{1/2}$ in a static field (two-level model; energies measured from their mean).",
"src": "fig-stark-lamb-crossover#0",
"fig": [
{
"f": "quiz_stark_lamb.svg",
"w": 343,
"h": 305
}
]
},
{
"id": "L11-016",
"lec": "L11",
"type": "concept",
"level": 2,
"q": "How does the shift of the upper level depend on the field?",
"choices": [
"Linear at all fields",
"Quadratic at all fields",
"Linear at low, quadratic at high field",
"Independent of field at high field",
"Quadratic at low, linear at high field"
],
"answer": 4,
"why": "The curve leaves $\\mathcal E=0$ horizontally (second order, $V^2/\\Delta$) and becomes a straight line once the coupling $V$ exceeds half the gap (degenerate case).",
"t": "Stark effect of $2s_{1/2}$ and $2p_{1/2}$ · Shape of the shift",
"s": "Hydrogen $2s_{1/2}$ and $2p_{1/2}$ in a static field (two-level model; energies measured from their mean).",
"src": "fig-stark-lamb-crossover#1",
"fig": [
{
"f": "quiz_stark_lamb.svg",
"w": 343,
"h": 305
}
]
},
{
"id": "L11-017",
"lec": "L11",
"type": "concept",
"level": 2,
"q": "Which curve is the ground-state shift for red detuning $-\\Delta_0$?",
"choices": [
"Curve 1",
"Curve 2",
"Curve 3",
"Curve 4",
"Curves 2 and 3"
],
"answer": 2,
"why": "$\\delta E_g=\\hbar\\Omega^2/4\\Delta$ is negative for red detuning and has size 1 by definition: curve 3, a trap at the beam centre.",
"t": "Light shift across a Gaussian beam · Red-detuned ground state",
"s": "A two-level atom in a far-detuned Gaussian beam. For detuning $-\\Delta_0$ the peak size of the ground-state shift is 1 unit; all cases use the same beam.",
"src": "fig-acstark-beam#0",
"fig": [
{
"f": "quiz_beam_shift.svg",
"w": 343,
"h": 315
}
]
},
{
"id": "L11-018",
"lec": "L11",
"type": "concept",
"level": 2,
"q": "Which curve is the ground-state shift for blue detuning $+2\\Delta_0$?",
"choices": [
"Curve 1",
"Curve 2",
"Curve 3",
"None: it stays as for $-\\Delta_0$",
"Curve 4"
],
"answer": 4,
"why": "Blue flips the sign to repulsive and doubling $|\\Delta|$ halves the size: $+\\frac12$, curve 4. Curve 2 has the wrong sign.",
"t": "Light shift across a Gaussian beam · Blue, double detuning",
"s": "A two-level atom in a far-detuned Gaussian beam. For detuning $-\\Delta_0$ the peak size of the ground-state shift is 1 unit; all cases use the same beam.",
"src": "fig-acstark-beam#1",
"fig": [
{
"f": "quiz_beam_shift.svg",
"w": 343,
"h": 315
}
]
},
{
"id": "L11-019",
"lec": "L11",
"type": "concept",
"level": 2,
"q": "Which curve is the light shift of the ground state?",
"choices": [
"Curve 1",
"Curve 2",
"Curve 3",
"Curves 1 and 2",
"Curves 1 and 3"
],
"answer": 1,
"why": "$\\delta E_g\\approx\\hbar\\Omega^2/4\\Delta$ is negative for red and positive for blue detuning and vanishes on resonance: curve 2. Curve 3 has the opposite sign (excited state).",
"t": "Light shift and scattering versus detuning · Ground-state shift",
"s": "Three curves against detuning at fixed intensity (weak drive, two-level atom; vertical scales arbitrary).",
"src": "fig-lightshift-vs-detuning#0",
"fig": [
{
"f": "quiz_lightshift_detuning.svg",
"w": 343,
"h": 286
}
]
},
{
"id": "L11-020",
"lec": "L11",
"type": "concept",
"level": 2,
"q": "Far off resonance, detuning and intensity are both doubled. What happens to the trap depth and the scattering rate?",
"choices": [
"Depth doubles, rate unchanged",
"Depth unchanged, rate unchanged",
"Depth unchanged, rate doubles",
"Depth halves, rate quarters",
"Depth unchanged, rate halves"
],
"answer": 4,
"why": "The tails show the shift $\\propto I/\\Delta$ and the rate $\\propto I/\\Delta^2$: doubling both keeps the depth and halves the rate, the reason for far-detuned traps.",
"t": "Light shift and scattering versus detuning · Far-detuned trade-off",
"s": "Three curves against detuning at fixed intensity (weak drive, two-level atom; vertical scales arbitrary).",
"src": "fig-lightshift-vs-detuning#2",
"fig": [
{
"f": "quiz_lightshift_detuning.svg",
"w": 343,
"h": 286
}
]
},
{
"id": "L12-001",
"lec": "L12",
"type": "calc",
"level": 1,
"q": "Is a pulse of the resonant $\\pi$-pulse duration $t=\\pi/\\Omega$ sufficient for full inversion when $\\Delta\\neq0$?",
"choices": [
"No: the amplitude is only $\\Omega^2/\\Omega_{\\rm eff}^2<1$, so full inversion is impossible",
"Yes, but only for $\\Delta<0$",
"No, but a pulse of $t=\\pi/\\Omega_{\\rm eff}$ gives $P_e=1$",
"Yes: $t=\\pi/\\Omega$ always gives $P_e=1$",
"Yes: detuning only shifts the phase of the oscillation"
],
"answer": 0,
"why": "For $\\Delta\\ne0$ the maximum is $<1$ for every pulse length; (C) fails for the same reason.",
"t": "Rabi oscillation with detuning — frequencies, amplitude, π-pulse · Does a resonant $\\pi$-pulse invert?",
"s": "A two-level atom starts in $\\ket g$ and is driven with $\\Omega/2\\pi=40$ kHz at detuning $\\Delta/2\\pi=30$ kHz\n(note $40^2+30^2=50^2$).",
"src": "pe-rabi-numbers#3"
},
{
"id": "L12-002",
"lec": "L12",
"type": "calc",
"level": 1,
"q": "Does $P_e(t)$ change when $\\Delta\\to-\\Delta$ at the same $|\\Delta|$?",
"choices": [
"Yes: the oscillation is shifted in time by half a period",
"Yes: the frequency changes to $|\\Omega-\\Delta|$",
"Yes: the amplitude changes from $\\Omega^2/\\Omega_{\\rm eff}^2$ to $\\Delta^2/\\Omega_{\\rm eff}^2$",
"No: $P_e$ depends only on $\\Delta^2$; the sign matters only for phases and the sign of the light shift",
"No, and also the light shift keeps its sign"
],
"answer": 3,
"why": "$\\Omega_{\\rm eff}$ and the amplitude contain $\\Delta^2$; the light shift $\\Omega^2/4\\Delta$ does flip sign, which rules out (E).",
"t": "Rabi oscillation with detuning — frequencies, amplitude, π-pulse · Sign of the detuning",
"s": "A two-level atom starts in $\\ket g$ and is driven with $\\Omega/2\\pi=40$ kHz at detuning $\\Delta/2\\pi=30$ kHz\n(note $40^2+30^2=50^2$).",
"src": "pe-rabi-numbers#4"
},
{
"id": "L12-003",
"lec": "L12",
"type": "exam",
"level": 3,
"q": "Can the rate equations with equal $\\sigma_{ge}=\\sigma_{eg}$ give a steady-state population inversion $n_e>n_g$?",
"choices": [
"Yes, when $R>\\Gamma$",
"No: at infinite intensity absorption balances stimulated emission and $n_e\\to\\frac12$",
"Yes, when the beam is strong enough that $R\\gg\\Gamma$ (then $n_e\\to1$)",
"No, because spontaneous emission always dominates",
"Yes, but only on a closed transition"
],
"answer": 1,
"why": "The steady state is $n_e=R/(\\Gamma+2R)<\\frac12$ for every intensity. (C) forgets stimulated emission; (D) is wrong since $R\\gg\\Gamma$ gives saturation, not decay-domination.",
"t": "Photon flux, cross section and saturated population of a caesium atom · Inversion by a resonant beam?",
"s": "A flat-top beam (power $0.44$ mW, radius $2.5$ mm) is resonant with the closed transition of Cs at $\\lambda=852$ nm (lifetime $30.5$ ns, so $\\Gamma\\approx3.3\\times10^7\\,\\mathrm{s^{-1}}$).\nTreat it as a two-level system with equal absorption and stimulated-emission cross sections $\\sigma_0=3\\lambda^2/2\\pi$.\nUse $\\hbar\\omega\\approx2.3\\times10^{-19}$ J, $\\lambda^2\\approx7.3\\times10^{-13}\\,\\mathrm{m^2}$, $\\pi\\approx3$.",
"src": "pe-exam-rate-eq#0"
},
{
"id": "L12-004",
"lec": "L12",
"type": "concept",
"level": 2,
"q": "How are the decay rates $\\Gamma_1,\\Gamma_2,\\Gamma_3$ of curves 1–3 ordered?",
"choices": [
"$\\Gamma_1>\\Gamma_2>\\Gamma_3$",
"$\\Gamma_1=0<\\Gamma_3<\\Gamma_2<\\Omega$",
"$\\Gamma_1=0<\\Gamma_2<\\Omega<\\Gamma_3$",
"$\\Gamma_1=\\Gamma_2=\\Gamma_3$, only the detuning differs",
"$\\Gamma_3=0<\\Gamma_2<\\Gamma_1$"
],
"answer": 2,
"why": "Curve 1 keeps full contrast (no decay), curve 2 shows damped oscillations ($\\Gamma<\\Omega$), curve 3 does not oscillate at all and saturates at a low value, so decay dominates ($\\Gamma>\\Omega$). A small final value of curve 3 does not mean a small $\\Gamma$; a detuning would change the frequency.",
"t": "Driven two-level atom with decay · Order the decay rates",
"s": "Excited-state population of an atom in $\\ket g$ at $t=0$, driven **on resonance** with the same Rabi frequency $\\Omega$ for all three curves; only the decay rate $\\Gamma$ differs.",
"src": "fig-rabi-damping#1",
"fig": [
{
"f": "quiz_c_rabi_damping.svg",
"w": 343,
"h": 267
}
]
},
{
"id": "L12-005",
"lec": "L12",
"type": "concept",
"level": 2,
"q": "For the decay rate of curve 3, $\\Omega$ is made 100 times larger. Where does $\\rho_{ee}$ settle?",
"choices": [
"Close to $1$, after many damped oscillations",
"At $0.09$ as before, only reached faster",
"Close to $9$ times its value, without oscillations",
"It never settles and oscillates between 0 and 1",
"Close to $1/2$, after many damped oscillations"
],
"answer": 4,
"why": "Now $\\Omega\\gg\\Gamma$, so the curve looks like curve 2 at early times and then saturates at $1/2$: stimulated emission forbids inversion in steady state. Full Rabi flopping to 1 exists only for $t\\ll1/\\Gamma$.",
"t": "Driven two-level atom with decay · Drive curve 3 harder",
"s": "Excited-state population of an atom in $\\ket g$ at $t=0$, driven **on resonance** with the same Rabi frequency $\\Omega$ for all three curves; only the decay rate $\\Gamma$ differs.",
"src": "fig-rabi-damping#3",
"fig": [
{
"f": "quiz_c_rabi_damping.svg",
"w": 343,
"h": 267
}
]
},
{
"id": "L12-006",
"lec": "L12",
"type": "concept",
"level": 1,
"q": "Curve 1 has $s_0=8$. What is its full width at half maximum?",
"choices": [
"$\\Gamma$",
"$3\\Gamma$",
"$9\\Gamma$",
"$8\\Gamma$",
"$1.5\\Gamma$"
],
"answer": 1,
"why": "The half maximum (0.22) is crossed at $\\Delta=\\pm1.5\\Gamma$, matching $\\Gamma\\sqrt{1+s_0}=3\\Gamma$. $9\\Gamma$ forgets the root, $1.5\\Gamma$ is the half width, $\\Gamma$ is the unsaturated width.",
"t": "Saturation and power broadening · Width of curve 1",
"s": "Steady-state excited population of a two-level atom versus detuning, for three intensities. $s_0$ = on-resonance saturation parameter, $\\rho_{ee}=\\dfrac{s_0/2}{1+s_0+4\\Delta^2/\\Gamma^2}$.",
"src": "fig-power-broadening#1",
"fig": [
{
"f": "quiz_c_power_broadening.svg",
"w": 343,
"h": 267
}
]
},
{
"id": "L12-007",
"lec": "L12",
"type": "concept",
"level": 1,
"q": "The intensity of curve 1 is increased 100 times. How do peak height and width change?",
"choices": [
"Peak rises 100 times, width unchanged",
"Peak rises 10 times, width grows 10 times",
"Peak barely rises, width grows about 100 times",
"Peak barely rises (towards 0.5), width grows about 10 times",
"Peak falls, width unchanged"
],
"answer": 3,
"why": "The peak is already 0.44 and saturates at $1/2$, while the width goes as $\\sqrt{1+s_0}$, i.e. about $\\sqrt{100}=10$. Linear growth of the peak holds only for $s_0\\ll1$.",
"t": "Saturation and power broadening · Raise intensity further",
"s": "Steady-state excited population of a two-level atom versus detuning, for three intensities. $s_0$ = on-resonance saturation parameter, $\\rho_{ee}=\\dfrac{s_0/2}{1+s_0+4\\Delta^2/\\Gamma^2}$.",
"src": "fig-power-broadening#2",
"fig": [
{
"f": "quiz_c_power_broadening.svg",
"w": 343,
"h": 267
}
]
},
{
"id": "L12-008",
"lec": "L12",
"type": "concept",
"level": 2,
"q": "Which curve determines the power absorbed from the laser, and why?",
"choices": [
"Curve 1: it is $\\mathrm{Re}\\,\\alpha$, the dipole component in phase with the field",
"Curve 1: it changes sign, so it takes energy on one side and returns it on the other",
"Curve 2: it is $\\mathrm{Re}\\,\\alpha$, the component in phase with the field",
"Curve 2: it is $\\mathrm{Im}\\,\\alpha$, the dipole component $90^\\circ$ out of phase with the field",
"Both equally: absorption is $\\abs{\\alpha}^2$ only"
],
"answer": 3,
"why": "Time-averaged work is $\\langle \\mathbf E\\cdot\\dot{\\mathbf d}\\rangle\\propto\\omega\\,\\mathrm{Im}\\,\\alpha$: only the quadrature component absorbs. The in-phase part (curve 1) stores and returns energy each cycle and gives refraction and the dipole potential.",
"t": "Real and imaginary part of the response · Which part absorbs?",
"s": "Real and imaginary part of the polarisability $\\alpha(\\omega)$ of a weakly driven atomic transition, near resonance. P marks a laser frequency.",
"src": "fig-polarisability#0",
"fig": [
{
"f": "quiz_c_polarisability.svg",
"w": 343,
"h": 257
}
]
},
{
"id": "L12-009",
"lec": "L12",
"type": "concept",
"level": 2,
"q": "A focused laser at frequency P illuminates the atom. Where is the atom pulled, and why?",
"choices": [
"To low intensity, because $\\mathrm{Re}\\,\\alpha>0$ raises the potential",
"To high intensity, because $\\mathrm{Re}\\,\\alpha>0$ lowers $U=-\\tfrac14\\mathrm{Re}\\,\\alpha\\,E_0^2$",
"To low intensity, because it is below resonance",
"Nowhere, because $\\mathrm{Im}\\,\\alpha$ is small but not zero",
"Against the beam, because only absorption gives a force"
],
"answer": 1,
"why": "At P (red of resonance) curve 1 is positive: the dipole oscillates in phase with the field and gains negative potential energy where $E_0^2$ is large. Red detuning is a trap at the maximum; the radiation pressure points along the beam, not against it.",
"t": "Real and imaginary part of the response · Force at P",
"s": "Real and imaginary part of the polarisability $\\alpha(\\omega)$ of a weakly driven atomic transition, near resonance. P marks a laser frequency.",
"src": "fig-polarisability#2",
"fig": [
{
"f": "quiz_c_polarisability.svg",
"w": 343,
"h": 257
}
]
},
{
"id": "L13-001",
"lec": "L13",
"type": "concept",
"level": 1,
"q": "In which basis is the time evolution a product of phase factors?",
"choices": [
"The dressed states $\\ket{\\pm,m}$ of the two-dimensional manifold $\\{\\ket{2,m},\\ket{1,m+1}\\}$",
"The Fock states of the cavity only, treating the atom as classical",
"The bare states $\\ket{1,m},\\ket{2,m}$, because they are eigenstates of $V$",
"The eigenstates of $\\hat A_{22}$ alone, because $V$ is dominated by the detuning term at all $m$",
"The momentum states of the atom, because the atom moves through the cavity"
],
"answer": 0,
"why": "$V$ conserves the total excitation number, so it is block diagonal; each $2\\times2$ block is diagonalised by $\\ket{\\pm,m}$ with energies $-\\frac\\hbar2(\\delta\\pm\\Omega_m)$. (C) the bare states are coupled by $g$; (D) ignores the coupling; (B), (E) drop the atom–photon coupling or the internal structure.",
"t": "Dispersive Jaynes–Cummings — the route from $V$ to a phase · Choose the basis",
"s": "An atom (levels $\\ket1,\\ket2$, detuning $\\delta$) crosses a cavity mode with coupling $g$ and\n$V=-\\hbar\\delta\\hat A_{22}-\\hbar g(\\hat A_{21}\\hat a+\\hat a^\\dagger\\hat A_{12})$. The cavity holds $m$ photons, the atom enters in\n$c\\ket1+d\\ket2$. You want the state when it leaves after $\\tau$.",
"src": "jc-dispersive-route#0"
},
{
"id": "L13-002",
"lec": "L13",
"type": "concept",
"level": 1,
"q": "To which two-dimensional manifold (label $m$ = photon number of its $\\ket2$ member) does the bare state $\\ket{1,m}$ belong?",
"choices": [
"Manifold $m$, together with $\\ket{2,m}$",
"Manifold $m+1$, together with $\\ket{2,m+1}$",
"It belongs to no manifold, because $\\ket1$ is not coupled",
"Manifold $2m$, together with $\\ket{2,m}$",
"Manifold $m-1$, together with $\\ket{2,m-1}$"
],
"answer": 4,
"why": "The coupled pair has equal total excitation: $\\{\\ket{2,m-1},\\ket{1,m}\\}$. (A) is the classic bookkeeping error; (B) shifts in the wrong direction; (C) is wrong because $\\ket{1,m}$ with $m\\ge1$ is coupled to $\\ket{2,m-1}$ ($\\ket{1,0}$ alone is uncoupled).",
"t": "Dispersive Jaynes–Cummings — the route from $V$ to a phase · Which manifold?",
"s": "An atom (levels $\\ket1,\\ket2$, detuning $\\delta$) crosses a cavity mode with coupling $g$ and\n$V=-\\hbar\\delta\\hat A_{22}-\\hbar g(\\hat A_{21}\\hat a+\\hat a^\\dagger\\hat A_{12})$. The cavity holds $m$ photons, the atom enters in\n$c\\ket1+d\\ket2$. You want the state when it leaves after $\\tau$.",
"src": "jc-dispersive-route#1"
},
{
"id": "L13-003",
"lec": "L13",
"type": "concept",
"level": 1,
"q": "Which condition justifies $\\Omega_m\\approx\\delta+2g^2(m+1)/\\delta$?",
"choices": [
"$\\delta\\gg g\\sqrt{m+1}$, since the small parameter is $4g^2(m+1)/\\delta^2$",
"$g\\tau\\gg1$, i.e. many vacuum Rabi cycles",
"$\\delta\\gg g$ only, independent of the photon number",
"$\\delta\\ll g$, so that the coupling is strong",
"$m\\gg1$, so that the field is classical"
],
"answer": 0,
"why": "Expand $\\sqrt{\\delta^2+4g^2(m+1)}$ for small $4g^2(m+1)/\\delta^2$; for large photon numbers the condition is stricter than $\\delta\\gg g$ (C). (B) concerns the interaction time, (D) is the opposite limit, (E) is irrelevant to the expansion.",
"t": "Dispersive Jaynes–Cummings — the route from $V$ to a phase · When is the expansion legitimate?",
"s": "An atom (levels $\\ket1,\\ket2$, detuning $\\delta$) crosses a cavity mode with coupling $g$ and\n$V=-\\hbar\\delta\\hat A_{22}-\\hbar g(\\hat A_{21}\\hat a+\\hat a^\\dagger\\hat A_{12})$. The cavity holds $m$ photons, the atom enters in\n$c\\ket1+d\\ket2$. You want the state when it leaves after $\\tau$.",
"src": "jc-dispersive-route#3"
},
{
"id": "L13-004",
"lec": "L13",
"type": "calc",
"level": 2,
"q": "Which expression gives $\\varphi_m$, the relative phase of $\\ket2$ with respect to $\\ket1$ after $\\tau$?",
"choices": [
"$\\varphi_m=\\delta\\tau+\\dfrac{2m\\,g^2\\tau}{\\delta}$",
"$\\varphi_m=\\delta\\tau+\\dfrac{(m+1)\\,g^2\\tau}{\\delta}$",
"$\\varphi_m=\\delta\\tau+\\dfrac{(2m+2)\\,g^2\\tau}{\\delta}$",
"$\\varphi_m=\\delta\\tau-\\dfrac{(2m+1)\\,g^2\\tau}{\\delta}$",
"$\\varphi_m=\\delta\\tau+\\dfrac{(2m+1)\\,g^2\\tau}{\\delta}$"
],
"answer": 4,
"why": "$\\ket2$ acquires $e^{\\ii[\\delta+g^2(m+1)/\\delta]\\tau}$ and $\\ket1$ acquires $e^{-\\ii g^2m\\tau/\\delta}$; the ratio has phase $\\delta\\tau+(2m+1)g^2\\tau/\\delta$. (A), (C) shift the bookkeeping by one photon; (B) forgets the shift of $\\ket1$; (D) has the wrong sign.",
"t": "Phase per photon and light shift · Phase for $m$ photons",
"s": "Rydberg atoms cross a microwave cavity: $g/2\\pi=50$ kHz, $\\delta/2\\pi=300$ kHz, flight time $\\tau=30\\ \\mu$s.\nDispersive limit, $\\delta>0$. The dressed energies are $E^{(+)}_m\\approx-\\hbar\\delta-\\hbar g^2(m+1)/\\delta$ (for $\\ket{2,m}$)\nand $E^{(-)}_m\\approx+\\hbar g^2(m+1)/\\delta$ (for $\\ket{1,m+1}$). Useful: $(g/2\\pi)^2/(\\delta/2\\pi)\\approx8.3$ kHz.",
"src": "jc-phase-per-photon#2"
},
{
"id": "L13-005",
"lec": "L13",
"type": "calc",
"level": 2,
"q": "The flight time is doubled at fixed $\\Delta\\varphi=\\pi$. How must the detuning change?",
"choices": [
"It doubles",
"It stays the same",
"It is divided by 2",
"It is multiplied by 4",
"It is divided by 4"
],
"answer": 0,
"why": "$\\delta_\\pi\\propto g^2\\tau$: a longer interaction needs a larger detuning for the same phase, which also improves the dispersive approximation. (C), (E) have the inverse scaling; (D) squares the dependence on $\\tau$.",
"t": "Which detuning gives a $\\pi$ phase per photon? · Scaling",
"s": "A cavity with $g/2\\pi=50$ kHz is crossed by atoms with $\\tau=40\\ \\mu$s. For a parity-type measurement the phase per\nphoton should be $\\Delta\\varphi=\\pi$ (even and odd photon numbers give opposite Ramsey fringes).",
"src": "jc-pi-detuning#3"
},
{
"id": "L13-006",
"lec": "L13",
"type": "exam",
"level": 3,
"q": "Which statement about the measurement is correct?",
"choices": [
"The interaction $V$ commutes with $\\hat n$ in the dispersive limit, so successive atoms give the same photon number",
"A coherent superposition of photon numbers is left unchanged by the measurement",
"The atom absorbs a photon with probability $\\sim\\sin^2(g\\sqrt{m+1}\\tau)$",
"The phase per photon is independent of the detuning $\\delta$",
"The measurement destroys each photon it counts, which is why the cavity must be refilled"
],
"answer": 0,
"why": "Only a phase is imprinted, so $\\hat n$ is conserved and repeated atoms reproduce the result. (C) is the resonant case, not valid for $\\delta\\gg g$; (B) is false because the atom entangles with $m$ and projects onto a Fock state; (D) contradicts $\\Delta\\varphi\\propto1/\\delta$; (E) is the opposite of QND.",
"t": "Counting photons with Ramsey interferometry · (d) Why QND?",
"s": "A Ramsey interferometer on circular Rydberg atoms: source B prepares $\\ket1$, a $\\pi/2$ pulse R1 creates $(\\ket1+\\ket2)/\\sqrt2$,\nthe atom crosses the cavity C (field in $\\ket m$) for $\\tau=25\\ \\mu$s, a second $\\pi/2$ pulse R2 follows, and the detector D\nreads out $\\ket2$ with probability $P_2=\\frac12\\,[1+\\cos(\\varphi_m-\\varphi_0)]$ (any $m$-independent offset is absorbed in $\\varphi_0$ and\ntuned so that $\\varphi_0=\\varphi_{m=0}$). $g/2\\pi=40$ kHz, $\\delta/2\\pi=400$ kHz $\\gg g$.\nUseful: $(g/2\\pi)^2/(\\delta/2\\pi)=4$ kHz; $\\cos72^\\circ\\approx0.3$.",
"src": "jc-exam-photon-counting#4"
},
{
"id": "L13-007",
"lec": "L13",
"type": "exam",
"level": 3,
"q": "What is $\\ev{\\hat{\\mathcal E}_c}$ in a Fock state $\\ket n$?",
"choices": [
"$\\mathcal E_0\\sqrt n$",
"$\\mathcal E_0\\sqrt{n}/2$",
"$\\mathcal E_0 n/2$",
"Zero for every $n$: the phase is completely undefined",
"Zero only for $n=0$"
],
"answer": 3,
"why": "$\\bra n(\\hat a+\\hat a^\\dagger)\\ket n=0$: a ring in phase space. (A)-(C) would be classical field amplitudes; (E) wrongly restricts the result to the vacuum.",
"t": "Quadratures of a coherent state and phase uncertainty · Fock-state mean field",
"s": "A single mode has $\\hat{\\mathcal E}_c=\\frac{\\mathcal E_0}2(\\hat a+\\hat a^\\dagger)$, $\\hat{\\mathcal E}_s=\\frac{\\mathcal E_0}{2\\ii}(\\hat a-\\hat a^\\dagger)$.\nIt is prepared in the coherent state $\\ket\\alpha$ with $\\alpha=3+4\\ii$ (mean photon number $\\bar n=25$).",
"src": "pe-exam-field-quadratures#1"
},
{
"id": "L13-008",
"lec": "L13",
"type": "exam",
"level": 3,
"q": "Why is a Fock state $\\ket n$ with $n\\gg1$ not a good description of a stabilised single-mode laser?",
"choices": [
"A laser has sharp photon number, which the Fock state cannot reproduce",
"The mean energy of $\\ket n$ is wrong by $\\hbar\\omega/2$",
"Fock states cannot have more than one photon",
"Fock states are only defined for thermal light",
"A laser has a well-defined classical phase and Poissonian number statistics (coherent state); $\\ket n$ has $\\Delta n=0$ but no phase"
],
"answer": 4,
"why": "Phase and number are conjugate; the laser minimises the product $\\Delta n\\,\\Delta\\varphi$ with a phase, the Fock state does not. (A) states the opposite.",
"t": "Quadratures of a coherent state and phase uncertainty · Fock state as a laser?",
"s": "A single mode has $\\hat{\\mathcal E}_c=\\frac{\\mathcal E_0}2(\\hat a+\\hat a^\\dagger)$, $\\hat{\\mathcal E}_s=\\frac{\\mathcal E_0}{2\\ii}(\\hat a-\\hat a^\\dagger)$.\nIt is prepared in the coherent state $\\ket\\alpha$ with $\\alpha=3+4\\ii$ (mean photon number $\\bar n=25$).",
"src": "pe-exam-field-quadratures#3"
},
{
"id": "L13-009",
"lec": "L13",
"type": "exam",
"level": 3,
"q": "How does the standard deviation of $\\hat{\\mathcal E}_c$ in $\\ket\\alpha$ depend on $|\\alpha|$?",
"choices": [
"It is independent of $|\\alpha|$: always the vacuum value $\\mathcal E_0/2$",
"It grows as $\\sqrt{|\\alpha|}$",
"It decreases as $1/|\\alpha|$",
"It equals $\\mathcal E_0|\\alpha|/2$ in phase, $\\mathcal E_0/2$ out of phase",
"It grows as $|\\alpha|$"
],
"answer": 0,
"why": "$\\ket\\alpha=D(\\alpha)\\ket0$ is a displaced vacuum: the noise circle is rigidly shifted. (E), (B), (D) confuse amplitude with width.",
"t": "Quadratures of a coherent state and phase uncertainty · Width of the quadratures",
"s": "A single mode has $\\hat{\\mathcal E}_c=\\frac{\\mathcal E_0}2(\\hat a+\\hat a^\\dagger)$, $\\hat{\\mathcal E}_s=\\frac{\\mathcal E_0}{2\\ii}(\\hat a-\\hat a^\\dagger)$.\nIt is prepared in the coherent state $\\ket\\alpha$ with $\\alpha=3+4\\ii$ (mean photon number $\\bar n=25$).",
"src": "pe-exam-field-quadratures#6"
},
{
"id": "L13-010",
"lec": "L13",
"type": "exam",
"level": 3,
"q": "For $\\alpha(t)=A\\,\\ee^{-\\ii\\omega t}$ which expression is $\\ev{\\hat{\\mathcal E}_c}/\\mathcal E_0$?",
"choices": [
"$A\\sin\\omega t$",
"$\\tfrac12A\\cos\\omega t$",
"$A\\cos(\\omega t/2)$",
"$A\\ee^{-\\ii\\omega t}$",
"$A\\cos\\omega t$"
],
"answer": 4,
"why": "$\\mathrm{Re}\\,\\alpha(t)=A\\cos\\omega t$: the point $(\\ev{\\mathcal E_c},\\ev{\\mathcal E_s})$ circles with radius $\\mathcal E_0A$. (A) is $\\mathcal E_s$, (B) has a wrong factor $\\frac12$, (D) is complex.",
"t": "Quadratures of a coherent state and phase uncertainty · Time-dependent classical field",
"s": "A single mode has $\\hat{\\mathcal E}_c=\\frac{\\mathcal E_0}2(\\hat a+\\hat a^\\dagger)$, $\\hat{\\mathcal E}_s=\\frac{\\mathcal E_0}{2\\ii}(\\hat a-\\hat a^\\dagger)$.\nIt is prepared in the coherent state $\\ket\\alpha$ with $\\alpha=3+4\\ii$ (mean photon number $\\bar n=25$).",
"src": "pe-exam-field-quadratures#7"
},
{
"id": "L13-011",
"lec": "L13",
"type": "exam",
"level": 3,
"q": "Does a Fock state $\\ket n$ have a sharp photon number, and what about $\\ket\\alpha$?",
"choices": [
"Neither is sharp",
"Both are sharp",
"$\\ket n$ is sharp ($\\Delta n=0$); $\\ket\\alpha$ has $\\Delta n=|\\alpha|$",
"$\\ket n$ has $\\Delta n=\\sqrt n$, $\\ket\\alpha$ is sharp",
"$\\ket n$ is sharp; $\\ket\\alpha$ has $\\Delta n=|\\alpha|^2$"
],
"answer": 2,
"why": "$\\hat n\\ket n=n\\ket n$; for $\\ket\\alpha$ the variance equals $|\\alpha|^2$, so the spread is $|\\alpha|$. (E) quotes the variance as the spread.",
"t": "Shot noise of a laser beam — how long must we measure? · Photon number of a Fock state",
"s": "A laser of wavelength $1064$ nm and power $P=10$ mW is a coherent state. We count the photons arriving in $\\tau=1\\,\\mu$s.\nUse $hc\\approx1240$ eV nm, $1\\,\\mathrm{eV}=1.6\\times10^{-19}$ J, i.e. $\\hbar\\omega\\approx1.9\\times10^{-19}$ J per photon.",
"src": "pe-exam-shot-noise#0"
},
{
"id": "L13-012",
"lec": "L13",
"type": "exam",
"level": 3,
"q": "Does a coherent state with $\\bar n\\to\\infty$ turn into a state of sharp photon number?",
"choices": [
"No: only the relative width $1/\\sqrt{\\bar n}$ shrinks, the absolute width $\\sqrt{\\bar n}$ grows and the phase stays defined",
"Yes, because the variance equals the mean",
"No, because the state becomes a thermal state",
"Yes, because $\\Delta n/\\bar n\\to0$",
"Yes, but only for real $\\alpha$"
],
"answer": 0,
"why": "Relative sharpness is not number sharpness. (D) is the classical-limit argument misread.",
"t": "Shot noise of a laser beam — how long must we measure? · Does large $\\bar n$ give a Fock state?",
"s": "A laser of wavelength $1064$ nm and power $P=10$ mW is a coherent state. We count the photons arriving in $\\tau=1\\,\\mu$s.\nUse $hc\\approx1240$ eV nm, $1\\,\\mathrm{eV}=1.6\\times10^{-19}$ J, i.e. $\\hbar\\omega\\approx1.9\\times10^{-19}$ J per photon.",
"src": "pe-exam-shot-noise#1"
},
{
"id": "L13-013",
"lec": "L13",
"type": "concept",
"level": 2,
"q": "Which panel belongs to the coherent state, and why?",
"choices": [
"Panel i: many $\\sqrt{n+1}$ frequencies dephase (collapse) and later rephase (revival)",
"Panel ii: a coherent state is classical, so it gives a clean sinusoid",
"Panel iii: a large mean photon number gives a single fast frequency",
"Panel i: cavity losses damp the oscillation",
"Panel i: a Fock state has an uncertain phase, so its oscillation decays"
],
"answer": 0,
"why": "$P_e=\\sum_n p_n\\cos^2(\\sqrt{n+1}\\,gt)$: a Poisson spread of $n$ gives many incommensurate frequencies. A revival is impossible for irreversible damping; a single Fock state gives one frequency.",
"t": "One atom, three cavity fields · Which panel is coherent?",
"s": "Probability $P_e$ that an atom entering a resonant cavity in $\\ket e$ is still excited after the time $t$ (Jaynes–Cummings, coupling $g$, no losses). The panels belong to three different initial field states: a vacuum, a Fock state $\\ket n$, and a coherent state with $\\bar n\\gg1$.",
"src": "fig-jc-fields#0",
"fig": [
{
"f": "quiz_c_jc_fields.svg",
"w": 343,
"h": 372
}
]
},
{
"id": "L13-014",
"lec": "L13",
"type": "concept",
"level": 2,
"q": "Panel iii oscillates twice as fast as the vacuum panel ii. What is $n$ for the Fock state?",
"choices": [
"1",
"2",
"3",
"4",
"9"
],
"answer": 2,
"why": "The frequency is $2g\\sqrt{n+1}$, so doubling it needs $n+1=4$. $n=4$ forgets the $+1$, $n=1$ gives only $\\sqrt2$, and $n=2$ assumes linear scaling.",
"t": "One atom, three cavity fields · Photon number of iii",
"s": "Probability $P_e$ that an atom entering a resonant cavity in $\\ket e$ is still excited after the time $t$ (Jaynes–Cummings, coupling $g$, no losses). The panels belong to three different initial field states: a vacuum, a Fock state $\\ket n$, and a coherent state with $\\bar n\\gg1$.",
"src": "fig-jc-fields#1",
"fig": [
{
"f": "quiz_c_jc_fields.svg",
"w": 343,
"h": 372
}
]
},
{
"id": "L13-015",
"lec": "L13",
"type": "concept",
"level": 2,
"q": "Why does $P_e$ oscillate in panel ii although the cavity holds no photon?",
"choices": [
"The classical vacuum field drives the atom like a weak laser",
"The atom is excited by thermal photons from the walls",
"$\\ket{e,0}$ and $\\ket{g,1}$ are coupled and degenerate, so the excitation is exchanged reversibly",
"Spontaneous emission into free space is reversible",
"$\\ket{e,0}$ is a stationary dressed state with a beating phase"
],
"answer": 2,
"why": "Vacuum Rabi oscillation: the single mode makes emission coherent and reversible at frequency $2g$. In free space the continuum gives exponential decay; a stationary state would have constant $P_e$.",
"t": "One atom, three cavity fields · Vacuum oscillation",
"s": "Probability $P_e$ that an atom entering a resonant cavity in $\\ket e$ is still excited after the time $t$ (Jaynes–Cummings, coupling $g$, no losses). The panels belong to three different initial field states: a vacuum, a Fock state $\\ket n$, and a coherent state with $\\bar n\\gg1$.",
"src": "fig-jc-fields#2",
"fig": [
{
"f": "quiz_c_jc_fields.svg",
"w": 343,
"h": 372
}
]
},
{
"id": "L13-016",
"lec": "L13",
"type": "concept",
"level": 1,
"q": "The lowest doublet is split by $2\\hbar g$. How large is the splitting X?",
"choices": [
"$2\\hbar g$",
"$2\\sqrt2\\,\\hbar g$",
"$2\\sqrt3\\,\\hbar g$",
"$4\\hbar g$",
"$6\\hbar g$"
],
"answer": 2,
"why": "The doublet $n$ is split by $2\\hbar g\\sqrt n$, and X is at $n=3$. $2\\sqrt2$ is the second doublet; $6\\hbar g$ assumes a linear increase.",
"t": "The Jaynes–Cummings ladder · Size of splitting X",
"s": "Lowest levels of one two-level atom coupled with strength $g$ to one cavity mode (Jaynes–Cummings Hamiltonian).",
"src": "fig-jc-ladder#0",
"fig": [
{
"f": "quiz_c_jc_ladder.svg",
"w": 343,
"h": 343
}
]
},
{
"id": "L13-017",
"lec": "L13",
"type": "concept",
"level": 1,
"q": "A very weak probe is transmitted through the cavity that starts in $\\ket{g,0}$. At which frequencies (measured from $\\omega_c$) does the transmission peak?",
"choices": [
"One peak at $0$",
"Two peaks at $\\pm2g$",
"Two peaks at $\\pm g$",
"Peaks at $\\pm g\\sqrt n$ for all $n$",
"Three peaks at $0$ and $\\pm g$"
],
"answer": 2,
"why": "From $\\ket{g,0}$ a single photon (arrow a) reaches only the $n=1$ doublet at $\\omega_c\\pm g$: vacuum Rabi splitting. The bare-cavity peak at $0$ is gone; higher doublets need more photons.",
"t": "The Jaynes–Cummings ladder · Weak probe from ground",
"s": "Lowest levels of one two-level atom coupled with strength $g$ to one cavity mode (Jaynes–Cummings Hamiltonian).",
"src": "fig-jc-ladder#1",
"fig": [
{
"f": "quiz_c_jc_ladder.svg",
"w": 343,
"h": 343
}
]
},
{
"id": "L13-018",
"lec": "L13",
"type": "concept",
"level": 1,
"q": "After a photon at $\\omega_c+g$ has populated $\\ket{1,+}$, a second photon of the same frequency arrives. Is it resonant with $\\ket{2,+}$?",
"choices": [
"Yes: the ladder is equally spaced",
"No: that step needs $\\omega_c+(\\sqrt2-1)g$, so the second photon is blocked",
"No: that step needs $\\omega_c+\\sqrt2\\,g$",
"No: that step needs $\\omega_c-g$",
"Yes, because $\\Delta n=1$ transitions all have the frequency $\\omega_c+g$"
],
"answer": 1,
"why": "$E_{2,+}-E_{1,+}=\\hbar[\\omega_c+(\\sqrt2-1)g]\\ne\\hbar(\\omega_c+g)$. This anharmonicity (photon blockade) is what a classical pair of coupled oscillators does not have.",
"t": "The Jaynes–Cummings ladder · Second photon",
"s": "Lowest levels of one two-level atom coupled with strength $g$ to one cavity mode (Jaynes–Cummings Hamiltonian).",
"src": "fig-jc-ladder#2",
"fig": [
{
"f": "quiz_c_jc_ladder.svg",
"w": 343,
"h": 343
}
]
},
{
"id": "L14-001",
"lec": "L14",
"type": "concept",
"level": 1,
"q": "Which of these lines from $2s(m_J=-\\frac12)$ is NOT E1-allowed?",
"choices": [
"$2p_{3/2}(+\\frac12)$, slope $+\\frac53\\,\\mu_B/h$",
"$2p_{3/2}(-\\frac32)$, slope $-1\\,\\mu_B/h$",
"$2p_{1/2}(-\\frac12)$, slope $+\\frac23\\,\\mu_B/h$",
"$2p_{1/2}(+\\frac12)$, slope $+\\frac43\\,\\mu_B/h$",
"$2p_{3/2}(+\\frac32)$, slope $+3\\,\\mu_B/h$"
],
"answer": 4,
"why": "$\\Delta m_J=+2$ (last option) is forbidden for a rank-1 operator. The others have $\\Delta m_J=+1,-1,0,+1$ and slopes $\\frac23+1,\\,-2+1,\\,-\\frac13+1,\\,\\frac13+1$ as listed.",
"t": "From a Zeeman diagram to the list of microwave lines · Which line is forbidden?",
"s": "In a Lamb–Retherford-type experiment the metastable atoms populate the sublevel $2s_{1/2}$, $m_J=-\\frac12$.\nA weak magnetic field $B\\hat z$ is applied ($\\mu_BB\\ll$ fine structure) and the microwave electric field is polarised in an arbitrary direction.\nYou want the list of lines $f(B)$ that this sublevel can show and their slopes, with $f=E_{2p}-E_{2s}$.\nWeak-field Zeeman energies are $g_Jm_J\\mu_BB$ with $g_J=2,\\ \\frac23,\\ \\frac43$ for $2s_{1/2},\\,2p_{1/2},\\,2p_{3/2}$.",
"src": "lr-route-lines#2"
},
{
"id": "L14-002",
"lec": "L14",
"type": "calc",
"level": 1,
"q": "What must hold for the metastables to give a current?",
"choices": [
"$E^*>E_{\\rm ion}$",
"$\\frac32k_BT>\\phi$",
"$E^*<\\phi$, so that the atom stays bound",
"$E^*>\\phi$ (and the lifetime exceeds the flight time)",
"$E_{\\rm ion}>2\\phi$ for any atom"
],
"answer": 3,
"why": "Energy conservation at the surface: $E^*>\\phi$ (here $10.2>4.5$ eV for hydrogen on tungsten); no ionisation of the free atom is needed. (A) is the free-atom condition, (B) is thermal emission of ground-state atoms, (C) is reversed.",
"t": "Can a metastable atom eject an electron from a metal? · Condition for a current",
"s": "Metastable helium He$(2\\,{}^3S)$ has an excitation energy $E^*=19.82$ eV; the ionisation energy of ground-state He is $24.59$ eV.\nThe detector foil has a work function $\\phi=5.1$ eV. The beam has temperature $T=1000$ K ($k_B\\approx8.6\\times10^{-5}$ eV/K).\n(Same logic as the metastable $2s$ hydrogen atoms of Sheet 8.)",
"src": "lr-metastable-energy#3"
},
{
"id": "L14-003",
"lec": "L14",
"type": "calc",
"level": 1,
"q": "Why is the line to $2p_{3/2}(m_J=+\\frac32)$ exactly linear in $B$ up to several kG?",
"choices": [
"Because $g_J=\\frac43$ is exact at all fields",
"It is a pure product state $\\ket{m_\\ell=1,m_s=\\frac12}$ and no other $n=2$ state with $m_J=\\frac32$ exists to mix with",
"Because the microwave transition is magnetic dipole",
"Because the Lamb shift vanishes for this state",
"Because the Zeeman energy of $2s$ is exactly zero"
],
"answer": 1,
"why": "Only states with the same $m_J$ repel each other; $m_J=\\frac32$ occurs once in the $n=2$, $\\ell=1$ manifold. (A) is only a weak-field statement; (C) is not relevant; (D), (E) are false.",
"t": "Slope of a Lamb–Retherford line in MHz per gauss · Which line stays straight?",
"s": "The line from $2s_{1/2}(m_J=+\\frac12)$ to $2p_{3/2}(m_J=+\\frac12)$ is measured as $f=E_{2p}-E_{2s}$ in the weak-field regime with\n$g_J(2s_{1/2})=2$, $g_J(2p_{3/2})=\\frac43$, $g_J(2p_{1/2})=\\frac23$ and $E=g_Jm_J\\mu_BB$. Take $B=800$ G and $\\mu_B/h\\approx1.4$ MHz/G.",
"src": "lr-zeeman-slope#4"
},
{
"id": "L14-004",
"lec": "L14",
"type": "exam",
"level": 3,
"q": "How does $\\Gamma_{2p}$ scale with $Z$?",
"choices": [
"$Z^2$",
"$Z^3$",
"$Z^6$",
"$Z^4$",
"$Z^8$"
],
"answer": 3,
"why": "$\\omega_0\\propto Z^2$ and the dipole $d\\propto a_0/Z$, so $\\Gamma\\propto\\omega_0^3d^2\\propto Z^6/Z^2=Z^4$. (C) forgets that the dipole shrinks as $1/Z$; (E) uses $d\\propto Z$.",
"t": "A Lamb–Retherford experiment for a hydrogen-like ion · Scaling of the decay rate",
"s": "You plan to repeat the Lamb–Retherford measurement for a hydrogen-like ion of charge $Z=2$ with metastable $2s$ ions of speed\n$v=20$ km/s crossing a resonator of length $L=1$ cm. Scalings for hydrogen-like ions (infinite nuclear mass, non-relativistic\nscaling of the logarithm neglected): $E_n\\propto Z^2$, fine structure $\\propto Z^4$, $2p$ lifetime from $\\Gamma\\propto\\omega_0^3d^2$.\nHydrogen reference values: $\\Delta E_{\\rm FS}(2p)/h\\approx11$ GHz, $\\Gamma_{2p}=2\\pi\\times100$ MHz ($\\tau=1.6$ ns), Lamb shift $\\approx1058$ MHz, $\\mu_B/h\\approx1.4$ MHz/G.",
"src": "lr-exam-ion#2"
},
{
"id": "L14-005",
"lec": "L14",
"type": "calc",
"level": 1,
"q": "Which expression gives the population decay rate of a two-level transition?",
"choices": [
"$\\Gamma=\\omega_0^2\\abs{d}^2/(3\\pi\\epsilon_0\\hbar c^2)$",
"$\\Gamma=2\\pi\\omega_0\\abs{d}^2/(\\epsilon_0\\hbar c)$",
"$\\Gamma=\\omega_0\\abs{d}^2/(3\\pi\\epsilon_0\\hbar c)$",
"$\\Gamma=\\omega_0^4\\abs{d}^2/(3\\pi\\epsilon_0\\hbar c^4)$",
"$\\Gamma=\\omega_0^3\\abs{d}^2/(3\\pi\\epsilon_0\\hbar c^3)$ with $\\omega_0=2\\pi c/\\lambda$"
],
"answer": 4,
"why": "Golden rule: $\\abs{g}^2\\propto\\omega$, density of modes $\\propto\\omega^2$, hence $\\omega^3$. (A), (C), (D) have the wrong power of $\\omega_0$; (B) is not dimensionally correct.",
"t": "Decay rate from wavelength and dipole moment · Choose the formula",
"s": "A reference transition has $\\lambda=780$ nm and total dipole matrix element $\\abs{\\vb d_{eg}}=3\\,ea_0$ (summed over all components,\n$\\abs{\\vb d_{eg}}^2=\\sum_q\\abs{d_q}^2$ for the given excited sublevel); its decay rate is $\\Gamma/2\\pi\\approx6$ MHz.\nA second transition has $\\lambda=390$ nm and $\\abs{\\vb d_{eg}}=1.5\\,ea_0$.",
"src": "ld-gamma-scaling#0"
},
{
"id": "L14-006",
"lec": "L14",
"type": "calc",
"level": 1,
"q": "The wavelength is doubled at fixed $d$. How does the lifetime change?",
"choices": [
"It doubles",
"It increases by 4",
"It increases by 2$^{3/2}$",
"It increases by 8",
"It is unchanged"
],
"answer": 3,
"why": "$\\Gamma\\propto\\omega_0^3\\propto\\lambda^{-3}$: microwave transitions live for years, optical ones for ns. (A), (B) have the wrong power; (E) ignores the $\\omega^3$ dependence.",
"t": "Decay rate from wavelength and dipole moment · Scaling at fixed dipole",
"s": "A reference transition has $\\lambda=780$ nm and total dipole matrix element $\\abs{\\vb d_{eg}}=3\\,ea_0$ (summed over all components,\n$\\abs{\\vb d_{eg}}^2=\\sum_q\\abs{d_q}^2$ for the given excited sublevel); its decay rate is $\\Gamma/2\\pi\\approx6$ MHz.\nA second transition has $\\lambda=390$ nm and $\\abs{\\vb d_{eg}}=1.5\\,ea_0$.",
"src": "ld-gamma-scaling#3"
},
{
"id": "L14-007",
"lec": "L14",
"type": "concept",
"level": 2,
"q": "The excited atom $\\ket{P_{3/2},m^\\prime=+\\frac12}$ decays. What is the probability to land in $\\ket{S_{1/2},+\\frac12}$ (a $\\pi$ photon)?",
"choices": [
"$\\frac13$",
"$\\frac16$",
"$\\frac12$",
"$1$",
"$\\frac23$"
],
"answer": 4,
"why": "Branching ratios are $\\langle\\frac12m;1,-q|\\frac32m^\\prime\\rangle^2$: $\\frac23$ to $m=+\\frac12$ ($\\pi$) and $\\frac13$ to $m=-\\frac12$ ($\\sigma^+$ photon). (A) is the other branch; (C) assumes equal branching.",
"t": "Zeeman components of an alkali D line from Clebsch–Gordan squares · Branching ratio",
"s": "An alkali atom (nuclear spin neglected) is in $\\ket{nS_{1/2},m_J=-\\frac12}$ and is illuminated with $\\sigma^+$ light (quantisation axis along $\\vb B$)\nresonant with D2 ($nS_{1/2}\\to nP_{3/2}$). Use $\\langle\\frac12m;1q|J^\\prime m^\\prime\\rangle^2$.",
"src": "ld-cg-branching#2"
},
{
"id": "L14-008",
"lec": "L14",
"type": "concept",
"level": 2,
"q": "What is the ratio of the total absorption strength of a ground sublevel (summed over $q,m^\\prime$) for D2 to that for D1, with the same radial integral?",
"choices": [
"$\\frac12$",
"$1$",
"$\\frac32$",
"$3$",
"$2$"
],
"answer": 4,
"why": "Sum rule: $\\sum_{q,m^\\prime}\\mathrm{CG}^2=(2J^\\prime+1)/(2J+1)$: $2$ for D2 and $1$ for D1, ratio $2$. (B) would be equal strengths; (A) inverts.",
"t": "Zeeman components of an alkali D line from Clebsch–Gordan squares · Total strength, D2 over D1",
"s": "An alkali atom (nuclear spin neglected) is in $\\ket{nS_{1/2},m_J=-\\frac12}$ and is illuminated with $\\sigma^+$ light (quantisation axis along $\\vb B$)\nresonant with D2 ($nS_{1/2}\\to nP_{3/2}$). Use $\\langle\\frac12m;1q|J^\\prime m^\\prime\\rangle^2$.",
"src": "ld-cg-branching#3"
},
{
"id": "L14-009",
"lec": "L14",
"type": "concept",
"level": 2,
"q": "$\\sigma^+$ light on D1 ($nS_{1/2}\\to nP_{1/2}$) acting on the sublevel $m=+\\frac12$ gives",
"choices": [
"coupling $\\frac13$",
"coupling $\\frac23$",
"coupling to $m^\\prime=-\\frac12$",
"coupling $1$ (a stretched transition)",
"no coupling ($m^\\prime=+\\frac32$ does not exist in $P_{1/2}$)"
],
"answer": 4,
"why": "$\\sigma^+$ pumps D1 atoms into $m=+\\frac12$, where they are dark: the basis of optical pumping on D1. (A), (B) are the D1 weights for $m=-\\frac12$; (D) is only possible on D2.",
"t": "Zeeman components of an alkali D line from Clebsch–Gordan squares · Same light on D1",
"s": "An alkali atom (nuclear spin neglected) is in $\\ket{nS_{1/2},m_J=-\\frac12}$ and is illuminated with $\\sigma^+$ light (quantisation axis along $\\vb B$)\nresonant with D2 ($nS_{1/2}\\to nP_{3/2}$). Use $\\langle\\frac12m;1q|J^\\prime m^\\prime\\rangle^2$.",
"src": "ld-cg-branching#4"
},
{
"id": "L14-010",
"lec": "L14",
"type": "estimate",
"level": 2,
"q": "Why does the formula apply only to $s$ states?",
"choices": [
"Because $p$ states have no fine structure",
"Because the electron spin must be zero",
"Because $s$ states are the only ones that are stable",
"Because the logarithm diverges for $\\ell>0$",
"It comes from smearing the Coulomb potential by the vacuum jitter, $\\delta V\\propto\\nabla^2V\\propto\\delta^{(3)}(\\vb r)$, so it needs $\\psi(0)\\neq0$"
],
"answer": 4,
"why": "Same contact structure as the Darwin term (Chapter 8): $\\abs{\\psi_{ns}(0)}^2=Z^3/\\pi n^3a_0^3$, $\\psi_{\\ell>0}(0)=0$. (A)–(D) mention properties unrelated to the contact origin.",
"t": "Bethe estimate of the Lamb shift of ns states · Which states move?",
"s": "Bethe's non-relativistic estimate for an $ns$ state of a hydrogen-like ion,\n$\\Delta E=\\frac{4\\alpha(Z\\alpha)^4mc^2}{3\\pi n^3}\\ln\\frac{mc^2}{\\ev{\\Delta E}}$, with the average excitation energy\n$\\ev{\\Delta E}=K\\,Z^2\\,\\mathrm{Ry}$, $K=18$, for $n=2$, $Z=1$. Useful: $\\alpha^5mc^2\\approx10.6\\ \\mu$eV, $mc^2\\approx3.8\\times10^4\\ \\mathrm{Ry}$,\n$\\ln2000\\approx7.6$, $1\\ \\mu\\mathrm{eV}\\approx240$ MHz.",
"src": "ld-bethe-estimate#3"
},
{
"id": "L14-011",
"lec": "L14",
"type": "exam",
"level": 3,
"q": "Why is $3p\\to2p$ not an allowed E1 transition?",
"choices": [
"E1 needs $\\Delta n=1$ exactly",
"The matrix element vanishes for $\\Delta m=0$",
"It violates spin conservation",
"$2p$ is lower in energy than $3s$",
"E1 flips parity; $3p$ and $2p$ have the same parity"
],
"answer": 4,
"why": "$\\Delta l=\\pm1$ is the parity selection rule. (A) is wrong: $3p\\to1s$ has $\\Delta n=2$.",
"t": "Decay cascade of a hydrogen-like $3p$ state — channels, $\\omega^3$, polarisation · $3p\\to2p$",
"s": "A hydrogen-like ion of charge $Z=2$ (He$^+$) is in the state $3p$ (neglect fine structure; energies $-Z^2\\mathrm{Ry}/n^2$).\nFor hydrogen the E1 rates are $A(3p\\to1s)=1.67\\times10^8\\,\\mathrm{s^{-1}}$ and $A(3p\\to2s)=2.2\\times10^7\\,\\mathrm{s^{-1}}$.\nUse $\\mathrm{Ry}\\approx13.6$ eV, $hc\\approx1240$ eV nm.",
"src": "pe-exam-spont-omega3#1"
},
{
"id": "L14-012",
"lec": "L14",
"type": "exam",
"level": 3,
"q": "To which levels can $3p$ decay by E1 (fine structure neglected, same-$n$ lines negligible)?",
"choices": [
"$1s$, $2s$ and $2p$",
"$2p$ only",
"$3s$ and $3d$",
"$1s$ and $2s$",
"$1s$ and $3d$"
],
"answer": 3,
"why": "$\\Delta l=\\pm1$ and $n_f<3$ leave $ns$; $3p\\to3s,3d$ have tiny $\\omega$, so $\\omega^3$ suppresses them.",
"t": "Decay cascade of a hydrogen-like $3p$ state — channels, $\\omega^3$, polarisation · Decay channels",
"s": "A hydrogen-like ion of charge $Z=2$ (He$^+$) is in the state $3p$ (neglect fine structure; energies $-Z^2\\mathrm{Ry}/n^2$).\nFor hydrogen the E1 rates are $A(3p\\to1s)=1.67\\times10^8\\,\\mathrm{s^{-1}}$ and $A(3p\\to2s)=2.2\\times10^7\\,\\mathrm{s^{-1}}$.\nUse $\\mathrm{Ry}\\approx13.6$ eV, $hc\\approx1240$ eV nm.",
"src": "pe-exam-spont-omega3#3"
},
{
"id": "L14-013",
"lec": "L14",
"type": "exam",
"level": 3,
"q": "Why does the decay rate depend on the environment of the atom?",
"choices": [
"The mirrors change the dipole matrix element",
"It does not; the lifetime is an atomic constant",
"The mirrors change the atomic transition frequency by $\\Delta\\omega\\gg\\Gamma$",
"$\\Gamma\\propto|\\bra fH_{\\rm int}\\ket i|^2\\rho(\\omega)$ and boundary conditions change the mode density $\\rho(\\omega)$",
"The mirrors add a classical driving field"
],
"answer": 3,
"why": "The golden rule with a modified $\\rho$. (C) is the (much smaller) Casimir–Polder shift; (B) is the common misconception.",
"t": "Decay between mirrors — $\\omega^3$ and mode suppression for different $\\Delta m$ · Role of the mode density",
"s": "The sodium $3p\\to3s$ line ($\\lambda_1=589$ nm, lifetime $\\tau_1=16.3$ ns) is compared with a second transition of wavelength $\\lambda_2\\approx1180$ nm ($\\approx2\\lambda_1$) and the **same** dipole matrix element.\nSodium atoms are then placed between two plane parallel mirrors separated by $d=250$ nm, with the quantisation axis along the mirror normal.",
"src": "pe-exam-cavity-decay#2"
},
{
"id": "L14-014",
"lec": "L14",
"type": "concept",
"level": 1,
"q": "Which arrows are **not** possible as one-photon electric-dipole decays?",
"choices": [
"2 and 3",
"1 and 4",
"Only 3",
"3 and 5",
"2, 3 and 5"
],
"answer": 3,
"why": "E1 needs $\\Delta\\ell=\\pm1$: arrow 3 is $s\\to s$ ($\\Delta\\ell=0$) and arrow 5 is $d\\to s$ ($\\Delta\\ell=2$). Arrow 2 ($3s\\to2p$) and arrows 1, 4 are allowed; $\\Delta n$ is unrestricted.",
"t": "Which arrows are allowed E1 decays? · Forbidden arrows",
"s": "Numbered arrows between levels of the hydrogen atom.",
"src": "fig-e1-arrows#0",
"fig": [
{
"f": "quiz_c_e1_arrows.svg",
"w": 340,
"h": 324
}
]
},
{
"id": "L14-015",
"lec": "L14",
"type": "concept",
"level": 1,
"q": "An atom is prepared in $3d$. How does it reach $1s$ by E1 decays?",
"choices": [
"Arrow 1, then a $2p\\to1s$ photon: two photons",
"Arrow 5 directly: one photon",
"Arrow 1, then arrow 3",
"Arrow 4 after mixing with $3p$",
"It cannot: $3d$ is metastable"
],
"answer": 0,
"why": "$3d$ can only go to $p$ states below it, here $2p$, which then emits Lyman-$\\alpha$. Arrow 5 violates $\\Delta\\ell=\\pm1$, so a cascade is required.",
"t": "Which arrows are allowed E1 decays? · Way out of 3d",
"s": "Numbered arrows between levels of the hydrogen atom.",
"src": "fig-e1-arrows#1",
"fig": [
{
"f": "quiz_c_e1_arrows.svg",
"w": 340,
"h": 324
}
]
},
{
"id": "L14-016",
"lec": "L14",
"type": "concept",
"level": 1,
"q": "Which upper level of the arrows is metastable?",
"choices": [
"$3s$, the start of arrow 2",
"$3d$, the start of arrows 1 and 5",
"$2s$, the start of arrow 3",
"$3p$, the start of arrow 4",
"None: every excited level has an E1 decay path"
],
"answer": 2,
"why": "Below $2s$ there is only $1s$ (and the degenerate $2p$), so no E1 channel with a sizeable frequency exists: it lives about 0.12 s. $3s$ and $3d$ decay via $2p$.",
"t": "Which arrows are allowed E1 decays? · Longest lifetime",
"s": "Numbered arrows between levels of the hydrogen atom.",
"src": "fig-e1-arrows#2",
"fig": [
{
"f": "quiz_c_e1_arrows.svg",
"w": 340,
"h": 324
}
]
},
{
"id": "L14-017",
"lec": "L14",
"type": "concept",
"level": 1,
"q": "Which pattern belongs to a $\\Delta m=0$ ($\\pi$) transition?",
"choices": [
"Pattern iii, $I\\propto\\sin^2\\theta$",
"Pattern i, $I\\propto1+\\cos^2\\theta$",
"Pattern ii, $I\\propto\\cos^2\\theta$",
"Patterns i and iii, depending on the sign of $m$",
"None: a single $m\\to m$ transition is isotropic"
],
"answer": 0,
"why": "$\\Delta m=0$ is a dipole oscillating along $z$, which does not radiate along its own axis: $\\sin^2\\theta$. Pattern ii would radiate mostly along the dipole, impossible for transverse waves.",
"t": "Dipole radiation patterns · The pi transition",
"s": "Polar plots of the emitted intensity of single atoms versus the direction, with the quantisation axis $z$ (the patterns are rotationally symmetric about $z$).",
"src": "fig-emission-patterns#0",
"fig": [
{
"f": "quiz_c_emission.svg",
"w": 343,
"h": 182
}
]
},
{
"id": "L14-018",
"lec": "L14",
"type": "concept",
"level": 1,
"q": "Which pattern belongs to $\\Delta m=\\pm1$, and what is seen along $+z$?",
"choices": [
"Pattern i; linearly polarised light",
"Pattern iii; circularly polarised light",
"Pattern ii; linearly polarised light",
"Pattern i; unpolarised light from each single photon emitted",
"Pattern i; circularly polarised light"
],
"answer": 4,
"why": "A rotating dipole in the $xy$ plane gives $(1+\\cos^2\\theta)$ and along the axis the field rotates with it: circular polarisation. Seen at $90^\\circ$ it is linear.",
"t": "Dipole radiation patterns · The sigma transition",
"s": "Polar plots of the emitted intensity of single atoms versus the direction, with the quantisation axis $z$ (the patterns are rotationally symmetric about $z$).",
"src": "fig-emission-patterns#1",
"fig": [
{
"f": "quiz_c_emission.svg",
"w": 343,
"h": 182
}
]
},
{
"id": "L14-019",
"lec": "L14",
"type": "concept",
"level": 1,
"q": "A magnetic field along $z$ splits a $J=1\\to0$ line into three. How many components does a detector on the $z$ axis record?",
"choices": [
"Three",
"Two, the $\\sigma^+$ and $\\sigma^-$ lines",
"One, the unshifted $\\pi$ line",
"None",
"Two, one $\\pi$ and one $\\sigma$"
],
"answer": 1,
"why": "The $\\pi$ pattern (iii) has zero intensity at $\\theta=0$, while pattern i is maximal there. So only the two shifted circular components appear (longitudinal Zeeman effect).",
"t": "Dipole radiation patterns · Detector on the axis",
"s": "Polar plots of the emitted intensity of single atoms versus the direction, with the quantisation axis $z$ (the patterns are rotationally symmetric about $z$).",
"src": "fig-emission-patterns#2",
"fig": [
{
"f": "quiz_c_emission.svg",
"w": 343,
"h": 182
}
]
},
{
"id": "L15-001",
"lec": "L15",
"type": "concept",
"level": 1,
"q": "For a slow atom, which function of $x$ plays the role of the potential energy?",
"choices": [
"The bare energy $+\\hbar\\Delta/2$ of $\\ket g$, which does not depend on $x$",
"The average $\\frac12(E_++E_-)$ of the two dressed energies",
"The Rabi energy $\\hbar\\Omega(x)$ itself",
"The eigenvalue $E_\\pm(x)$ of $H(x)$ belonging to the dressed state that the atom follows adiabatically",
"The excited-state energy $-\\hbar\\Delta/2$, shifted by $\\hbar\\Omega(x)/2$"
],
"answer": 3,
"why": "A slow atom stays in the same instantaneous eigenstate, so its potential is $E_\\pm(x)$ and $F=-\\partial_xE_\\pm$. (A) has no gradient, hence no force; (B) is zero for the symmetric $H$; (C) and (E) are not eigenvalues of $H(x)$.",
"t": "From the dressed states to the dipole force — the route · Which energy is the potential?",
"s": "A two-level atom crosses a red- or blue-detuned focused laser beam very slowly. In the rotating frame (RWA, $\\Delta=\\omega_L-\\omega_0$)\n$H(x)=\\frac\\hbar2\\begin{pmatrix}\\Delta&\\Omega(x)\\\\\\Omega(x)&-\\Delta\\end{pmatrix}$ in the basis $(\\ket g,\\ket e)$. You want the force on an atom that starts in $\\ket g$ far outside the beam.",
"src": "dip-dressed-route#0"
},
{
"id": "L15-002",
"lec": "L15",
"type": "concept",
"level": 1,
"q": "In this convention ($\\ket g$ is the first basis state), which dressed state connects to $\\ket g$ for $\\Delta>0$?",
"choices": [
"$\\ket-$, the lower-energy dressed state, as for the ground state of any atom",
"$\\ket+$, with rotating-frame energy $+\\hbar\\Delta/2$ far outside the beam",
"Neither, because $\\ket g$ is an equal superposition of the two far from the beam",
"$\\ket+$ only if $\\Omega<0$",
"$\\ket-$, because for $\\Delta>0$ the roles of $g$ and $e$ are exchanged"
],
"answer": 1,
"why": "Far outside, $\\ket g$ has rotating-frame energy $+\\hbar\\Delta/2>0$ for $\\Delta>0$: that is $E_+$ (for $\\Delta<0$ it is $E_-$). (A) mixes up \"lowest dressed state\" with \"state connected to $\\ket g$\"; (C) is false since $\\Omega\\to0$ gives pure $\\ket g$; (D) the sign of $\\Omega$ does not matter; (E) is not what a detuning change does.",
"t": "From the dressed states to the dipole force — the route · Which branch for blue detuning?",
"s": "A two-level atom crosses a red- or blue-detuned focused laser beam very slowly. In the rotating frame (RWA, $\\Delta=\\omega_L-\\omega_0$)\n$H(x)=\\frac\\hbar2\\begin{pmatrix}\\Delta&\\Omega(x)\\\\\\Omega(x)&-\\Delta\\end{pmatrix}$ in the basis $(\\ket g,\\ket e)$. You want the force on an atom that starts in $\\ket g$ far outside the beam.",
"src": "dip-dressed-route#2"
},
{
"id": "L15-003",
"lec": "L15",
"type": "lab",
"level": 2,
"q": "Why must the molasses beams be red-detuned ($\\Delta<0$) to damp the atomic velocity?",
"choices": [
"An atom moving towards a beam sees it Doppler-shifted towards resonance, so it scatters more from the beam that opposes its motion",
"Red-detuned photons carry less momentum, so the recoil heating is reduced",
"The atom is attracted to the intensity maximum by the dipole force",
"Red detuning prevents the atom from being excited, so it scatters no light at all",
"Spontaneous emission is enhanced for red-detuned light"
],
"answer": 0,
"why": "The Doppler shift $+kv$ brings the opposing beam closer to resonance for $\\Delta<0$, giving net force $-\\alpha v$; for $\\Delta>0$ the sign flips and the atom is heated. (B) the photon momentum is $\\hbar k$ regardless; (C) is the dipole force, not the friction; (D) and (E) are not what sets the sign.",
"t": "Friction coefficient of a caesium molasses · Why red detuning?",
"s": "Cs D2 line ($\\lambda=852.3$ nm, $\\Gamma/2\\pi=5.22$ MHz, $m=132.9$ u), two counter-propagating beams, saturation parameter $s$ **per beam**,\ndetuning $\\Delta/\\Gamma$. The recoil rate is $\\hbar k^2/m\\approx2.6\\times10^4\\ \\mathrm{s^{-1}}$. Use the app (`laser-cooling.html`, atom: Cs) to see $F(v)$.",
"src": "lc-friction-cs#0"
},
{
"id": "L15-004",
"lec": "L15",
"type": "lab",
"level": 2,
"q": "At small $s$ the friction coefficient is largest at $\\Delta=-\\Gamma/(2\\sqrt3)\\approx-0.29\\,\\Gamma$. At which detuning is the Doppler temperature smallest?",
"choices": [
"$\\Delta=-0.29\\,\\Gamma$ as well",
"$\\Delta=-\\Gamma/2$",
"$\\Delta=-\\Gamma$",
"$\\Delta\\to-\\infty$",
"$\\Delta=0$"
],
"answer": 1,
"why": "The temperature is $D_p/\\alpha$, and the momentum diffusion $D_p$ also depends on $\\Delta$: $k_BT\\propto(1+4\\Delta^2/\\Gamma^2)/\\abs\\Delta$ is minimal at $\\Delta=-\\Gamma/2$. (A) would hold if $D_p$ were constant; (E) gives no friction.",
"t": "Friction coefficient of a caesium molasses · Two different optima",
"s": "Cs D2 line ($\\lambda=852.3$ nm, $\\Gamma/2\\pi=5.22$ MHz, $m=132.9$ u), two counter-propagating beams, saturation parameter $s$ **per beam**,\ndetuning $\\Delta/\\Gamma$. The recoil rate is $\\hbar k^2/m\\approx2.6\\times10^4\\ \\mathrm{s^{-1}}$. Use the app (`laser-cooling.html`, atom: Cs) to see $F(v)$.",
"src": "lc-friction-cs#3"
},
{
"id": "L15-005",
"lec": "L15",
"type": "calc",
"level": 2,
"q": "What happens to an atom with $v<v_0$ entering the slower?",
"choices": [
"it is not slowed at all",
"it comes into resonance further along and is slowed from there on (self-sorting)",
"it is accelerated by the field gradient",
"it is reflected at the entrance",
"it is slowed at the entrance to $v_0$ first"
],
"answer": 1,
"why": "It becomes resonant where $B(z)$ matches its Doppler shift and then follows the profile. (A) neglects the field tuning along $z$; (D), (E) have no physical basis.",
"t": "A Zeeman slower for caesium · Slower velocities",
"s": "Cs atoms leave the oven at $v_0=250$ m/s and are to be stopped by a $\\sigma^+$ beam on the stretched transition\n($\\mu_{\\rm eff}=\\mu_B$; $\\lambda=852$ nm). Design the slower for a deceleration $a=\\epsilon\\,a_{\\max}$ with $\\epsilon=0.5$.\nUseful numbers: $a_{\\max}=\\hbar k\\Gamma/2m\\approx6\\times10^4$ m/s², $v_{\\rm rec}\\approx3.5$ mm/s, $v_0/\\lambda\\approx290$ MHz, $\\mu_B/h\\approx1.4$ MHz/G.",
"src": "lc-slower-cs#5"
},
{
"id": "L15-006",
"lec": "L15",
"type": "estimate",
"level": 2,
"q": "At fixed laser power, doubling the waist changes the radial frequency by a factor …",
"choices": [
"$1/2$",
"$1/4$",
"$1/8$",
"$2$",
"$4$"
],
"answer": 1,
"why": "$U_0\\propto P/w_0^2$, so $\\omega_r=\\sqrt{4U_0/mw_0^2}\\propto w_0^{-1}\\cdot w_0^{-1}=w_0^{-2}$: doubling the waist gives $1/4$. (A) forgets that the depth also drops; (C) would be $w_0^{-3}$.",
"t": "Trap frequencies of a focused-beam dipole trap · Scaling with waist",
"s": "$^{87}$Rb in a single-beam trap: $\\lambda=1064$ nm, waist $w_0=40\\ \\mu$m, depth $U_0/k_B\\approx100\\ \\mu$K, i.e. $U_0/m\\approx10^{-2}\\ \\mathrm{m^2/s^2}$.\nNear the focus $U\\simeq-U_0+2U_0r^2/w_0^2+U_0z^2/z_R^2$ with $z_R=\\pi w_0^2/\\lambda$.",
"src": "lc-odt-frequencies#4"
},
{
"id": "L15-007",
"lec": "L15",
"type": "calc",
"level": 2,
"q": "Why does a MOT push atoms back towards the centre?",
"choices": [
"The Zeeman shift grows with $\\abs x$, so the beam pointing to the centre (with the matching circular polarisation) comes closer to resonance and scatters more",
"The magnetic field gradient exerts a force $\\mu\\nabla B$ on the atoms that dominates the light force",
"The intensity of the beams is larger away from the centre",
"The atoms are optically pumped into a dark state at the centre",
"The Doppler shift grows with $\\abs x$ and favours the central beam"
],
"answer": 0,
"why": "The quadrupole field shifts the $m_F$ levels by $\\propto B^\\prime x$; with red detuning and opposite circular polarisations of the two beams, the restoring beam is nearer to resonance. (B) the magnetic force is orders of magnitude smaller; (C), (D) are not the mechanism; (E) the Doppler shift depends on $v$, not $x$.",
"t": "Spring constant and damping of a sodium MOT · Why a restoring force?",
"s": "Na MOT ($m\\approx3.8\\times10^{-26}$ kg, $\\Gamma/2\\pi=9.79$ MHz), $\\mu_{\\rm eff}=\\mu_B$, axial gradient $B^\\prime=15$ G/cm, detuning $\\Delta=-\\Gamma$, $s=1$ per beam.\n1D model $F=-\\alpha v-\\kappa x$ with $\\kappa=\\mu_{\\rm eff}B^\\prime\\alpha/\\hbar k$ and the molasses coefficient\n$\\alpha=8\\hbar k^2s(-\\Delta/\\Gamma)/(1+s+4\\Delta^2/\\Gamma^2)^2$.",
"src": "lc-mot-spring-na#0"
},
{
"id": "L15-008",
"lec": "L15",
"type": "exam",
"level": 3,
"q": "How does the PSD of a gas of $N$ atoms at temperature $T$ in a harmonic trap scale?",
"choices": [
"$\\propto N/T^{3/2}$",
"$\\propto N/T^3$",
"$\\propto NT^3$",
"$\\propto N^{2}/T^{3}$",
"$\\propto T/N$"
],
"answer": 1,
"why": "The peak density is $n\\propto N/T^{3/2}$ (the cloud size $\\propto\\sqrt T$ per direction gives $N/T^{3/2}$) and $\\lambda_T^3\\propto T^{-3/2}$, so $\\mathrm{PSD}\\propto N/T^3$. (A) is the density in a trap of fixed volume (free gas).",
"t": "Exam — from a MOT to quantum degeneracy · Scaling law",
"s": "A $^{87}$Rb MOT has temperature $T=100\\ \\mu$K and density $n=10^{11}$ cm$^{-3}$ ($=10^{17}$ m$^{-3}$). You want to reach BEC, $n\\lambda_T^3=\\zeta(3/2)\\approx2.6$,\nby evaporation in a harmonic trap. For Rb, $\\lambda_T=h/\\sqrt{2\\pi mk_BT}\\approx190\\ \\mathrm{nm}/\\sqrt{T/\\mu\\mathrm{K}}$.",
"src": "lc-exam-psd-path#3"
},
{
"id": "L15-009",
"lec": "L15",
"type": "exam",
"level": 3,
"q": "Why does forced evaporation lower the temperature of the remaining gas?",
"choices": [
"The atoms leaving the trap carry away more than the average energy, and elastic collisions rethermalise the rest at lower $T$",
"The remaining atoms are cooled by scattering more photons",
"The trap is expanded adiabatically without losing atoms",
"The hottest atoms are converted into photons",
"The coldest atoms are removed, which lowers the mean energy"
],
"answer": 0,
"why": "Removing atoms above the average energy and letting the gas rethermalise lowers $T$ at the price of $N$. (E) is backwards; (B) light is switched off in the magnetic or optical trap; (C) adiabatic expansion keeps PSD constant.",
"t": "Exam — from a MOT to quantum degeneracy · Why does evaporation cool?",
"s": "A $^{87}$Rb MOT has temperature $T=100\\ \\mu$K and density $n=10^{11}$ cm$^{-3}$ ($=10^{17}$ m$^{-3}$). You want to reach BEC, $n\\lambda_T^3=\\zeta(3/2)\\approx2.6$,\nby evaporation in a harmonic trap. For Rb, $\\lambda_T=h/\\sqrt{2\\pi mk_BT}\\approx190\\ \\mathrm{nm}/\\sqrt{T/\\mu\\mathrm{K}}$.",
"src": "lc-exam-psd-path#5"
},
{
"id": "L15-010",
"lec": "L15",
"type": "exam",
"level": 3,
"q": "Which statement is NOT a reason why laser cooling (molasses/MOT) stops at $\\mathrm{PSD}\\sim10^{-6}$–$10^{-5}$?",
"choices": [
"Reabsorption of scattered photons gives an effective repulsion that limits the density",
"Light-assisted collisions lead to loss and heating",
"The Doppler limit is far below $T_{\\rm rec}$, so cooling stops at the recoil temperature",
"Each scattered photon heats the atom by one recoil, so the atoms cannot be cooled to arbitrary $T$ while they scatter",
"The Doppler limit of $\\sim100\\ \\mu$K is far above the BEC temperature"
],
"answer": 2,
"why": "For Rb $T_D\\approx150\\ \\mu$K is about 400 times above $T_{\\rm rec}\\approx0.4\\ \\mu$K, so the statement is false; the density limit (reabsorption, light-assisted collisions) together with $T_D\\gg T_c$ stops the PSD.",
"t": "Exam — from a MOT to quantum degeneracy · Which is NOT a limit?",
"s": "A $^{87}$Rb MOT has temperature $T=100\\ \\mu$K and density $n=10^{11}$ cm$^{-3}$ ($=10^{17}$ m$^{-3}$). You want to reach BEC, $n\\lambda_T^3=\\zeta(3/2)\\approx2.6$,\nby evaporation in a harmonic trap. For Rb, $\\lambda_T=h/\\sqrt{2\\pi mk_BT}\\approx190\\ \\mathrm{nm}/\\sqrt{T/\\mu\\mathrm{K}}$.",
"src": "lc-exam-psd-path#6"
},
{
"id": "L15-011",
"lec": "L15",
"type": "exam",
"level": 3,
"q": "Does an optical molasses confine the atoms in space?",
"choices": [
"Yes, with a trap depth of $k_BT_D$",
"Yes, if the detuning is blue",
"No, because the force is zero for all velocities",
"Yes, because the beams are counter-propagating",
"No: the force depends on velocity, not position; a MOT adds a position-dependent force"
],
"answer": 4,
"why": "Friction without a restoring force; atoms diffuse out slowly. (C) is wrong: the force is non-zero away from $v=0$.",
"t": "Laser slowing, Doppler limit and BEC transition — numbers and concepts · Does a molasses confine?",
"s": "Sodium atoms ($m=23$ u) leave an oven with $v_0=600$ m/s and are slowed on the D$_2$ line ($\\lambda=589$ nm, $\\Gamma/2\\pi\\approx9.8$ MHz, $\\Gamma\\approx6\\times10^7\\,\\mathrm{s^{-1}}$).\nThe slowed atoms are later trapped in a harmonic trap of mean frequency $\\bar\\nu=100$ Hz holding $N=10^5$ atoms.\nUse $h\\times1\\,\\mathrm{MHz}/k_B\\approx48\\,\\mu$K, $h\\times100\\,\\mathrm{Hz}/k_B\\approx4.8$ nK, recoil velocity $v_r=\\hbar k/m\\approx3$ cm/s, $\\zeta(3)\\approx1.2$.",
"src": "pe-exam-cooling-bec#0"
},
{
"id": "L15-012",
"lec": "L15",
"type": "exam",
"level": 3,
"q": "How does the Doppler limit $T_D=\\hbar\\Gamma/2k_B$ depend on the mass of the atom?",
"choices": [
"$T_D\\propto m$",
"$T_D\\propto1/m$",
"It does not: $T_D$ is set by $\\Gamma$; the mass cancels between friction and heating",
"$T_D\\propto\\lambda^2$",
"$T_D\\propto\\sqrt m$"
],
"answer": 2,
"why": "Both the friction coefficient and the momentum diffusion carry $\\hbar^2k^2$, and the mass cancels in the equilibrium temperature.",
"t": "Laser slowing, Doppler limit and BEC transition — numbers and concepts · Mass dependence of $T_D$",
"s": "Sodium atoms ($m=23$ u) leave an oven with $v_0=600$ m/s and are slowed on the D$_2$ line ($\\lambda=589$ nm, $\\Gamma/2\\pi\\approx9.8$ MHz, $\\Gamma\\approx6\\times10^7\\,\\mathrm{s^{-1}}$).\nThe slowed atoms are later trapped in a harmonic trap of mean frequency $\\bar\\nu=100$ Hz holding $N=10^5$ atoms.\nUse $h\\times1\\,\\mathrm{MHz}/k_B\\approx48\\,\\mu$K, $h\\times100\\,\\mathrm{Hz}/k_B\\approx4.8$ nK, recoil velocity $v_r=\\hbar k/m\\approx3$ cm/s, $\\zeta(3)\\approx1.2$.",
"src": "pe-exam-cooling-bec#1"
},
{
"id": "L15-013",
"lec": "L15",
"type": "exam",
"level": 3,
"q": "Why do spin-polarised identical fermions not thermalise by $s$-wave collisions at $\\mu$K temperatures?",
"choices": [
"Because the dipole-dipole interaction cancels the $s$-wave one",
"They do thermalise, the rate is only smaller",
"Because their mass is larger than bosons",
"Because fermions do not interact at all",
"$s$-wave scattering is forbidden by antisymmetry; evaporation needs a spin mixture or a second species"
],
"answer": 4,
"why": "Only odd partial waves survive and are frozen out at low $T$. (D) overstates: fermions interact, but not in the $s$ wave.",
"t": "Laser slowing, Doppler limit and BEC transition — numbers and concepts · Identical fermions",
"s": "Sodium atoms ($m=23$ u) leave an oven with $v_0=600$ m/s and are slowed on the D$_2$ line ($\\lambda=589$ nm, $\\Gamma/2\\pi\\approx9.8$ MHz, $\\Gamma\\approx6\\times10^7\\,\\mathrm{s^{-1}}$).\nThe slowed atoms are later trapped in a harmonic trap of mean frequency $\\bar\\nu=100$ Hz holding $N=10^5$ atoms.\nUse $h\\times1\\,\\mathrm{MHz}/k_B\\approx48\\,\\mu$K, $h\\times100\\,\\mathrm{Hz}/k_B\\approx4.8$ nK, recoil velocity $v_r=\\hbar k/m\\approx3$ cm/s, $\\zeta(3)\\approx1.2$.",
"src": "pe-exam-cooling-bec#2"
},
{
"id": "L15-014",
"lec": "L15",
"type": "exam",
"level": 3,
"q": "What is the condensate fraction of an ideal gas in a 3D harmonic trap at $T=T_c/2$?",
"choices": [
"$\\frac12$",
"$(\\frac12)^3=\\frac18$",
"$1-\\frac12=\\frac12$ with a different cause",
"$1-(\\frac12)^3=\\frac78$",
"$1-(\\frac12)^{3/2}\\approx0.65$"
],
"answer": 3,
"why": "$N_0/N=1-(T/T_c)^3$ for the harmonic trap; the exponent $3/2$ (E) is for a uniform gas.",
"t": "Laser slowing, Doppler limit and BEC transition — numbers and concepts · Condensate fraction",
"s": "Sodium atoms ($m=23$ u) leave an oven with $v_0=600$ m/s and are slowed on the D$_2$ line ($\\lambda=589$ nm, $\\Gamma/2\\pi\\approx9.8$ MHz, $\\Gamma\\approx6\\times10^7\\,\\mathrm{s^{-1}}$).\nThe slowed atoms are later trapped in a harmonic trap of mean frequency $\\bar\\nu=100$ Hz holding $N=10^5$ atoms.\nUse $h\\times1\\,\\mathrm{MHz}/k_B\\approx48\\,\\mu$K, $h\\times100\\,\\mathrm{Hz}/k_B\\approx4.8$ nK, recoil velocity $v_r=\\hbar k/m\\approx3$ cm/s, $\\zeta(3)\\approx1.2$.",
"src": "pe-exam-cooling-bec#8"
},
{
"id": "L15-015",
"lec": "L15",
"type": "concept",
"level": 1,
"q": "What is the polarisation at $z=\\lambda/8$ ($kz=\\pi/4$)?",
"choices": [
"Linear, because both circular components have equal weight $\\tfrac12$",
"Pure $\\sigma^-$",
"Circular rotating twice as fast",
"Pure $\\sigma^+$",
"Elliptical with $I_+=3I_-$"
],
"answer": 0,
"why": "$\\cos^2=\\sin^2=\\frac12$, so the two circular components combine into linear polarisation. (D) and (B) are at $z=0$ and $\\lambda/4$; (C) is wrong; (E) would be at $kz=\\pi/6$.",
"t": "Lin⊥lin field in the circular basis · Polarisation at λ/8",
"s": "Two counter-propagating beams with orthogonal linear polarisations give $\\vb E=\\mathrm{Re}\\left[E_0\\left(-\\cos kz\\,\\vb\\epsilon_++\\ii\\sin kz\\,\\vb\\epsilon_-\\right)\\ee^{-\\ii\\omega t}\\right]$,\nwith circular unit vectors $\\vb\\epsilon_\\pm$.",
"src": "t8-circular-basis#2"
},
{
"id": "L15-016",
"lec": "L15",
"type": "concept",
"level": 2,
"q": "Which ground state is dark in pure $\\sigma^+$ light?",
"choices": [
"$g_-$",
"$g_+$",
"Both are bright",
"Both are dark",
"Neither, because $\\pi$ light is always present"
],
"answer": 1,
"why": "$g_+$ has no $\\sigma^+$ partner. (A) is the bright state; (C), (D) are wrong; (E) mixes with the field of the other points.",
"t": "Level scheme of a J=1/2 → J=1/2 transition · Dark state",
"s": "Ground $J_g=\\frac12$ with states $g_\\pm$ ($m=\\pm\\frac12$) and excited $J_e=\\frac12$ with $e_\\pm$. $\\sigma^\\pm$ light changes $m$ by $\\pm1$, $\\pi$ light leaves it unchanged.\nThe squared Clebsch–Gordan coefficients are $\\frac23$ for $g_-\\leftrightarrow e_+$ and $g_+\\leftrightarrow e_-$, and $\\frac13$ for $g_\\pm\\leftrightarrow e_\\pm$ ($\\pi$).",
"src": "t8-level-scheme#1"
},
{
"id": "L15-017",
"lec": "L15",
"type": "concept",
"level": 2,
"q": "For equal light intensity, how do the $\\pi$ and $\\sigma$ Rabi frequencies compare, $\\Omega_\\pi/\\Omega_\\sigma$?",
"choices": [
"$1$",
"$\\sqrt2$",
"$1/2$",
"$\\sqrt{1/2}$ (CG ratio $\\sqrt{1/3}:\\sqrt{2/3}$)",
"$1/4$"
],
"answer": 3,
"why": "The Rabi frequency is proportional to the CG coefficient, so the ratio is $\\sqrt{(1/3)/(2/3)}$. (C) uses the squared ratio; (B) has the inverse; (A) ignores the CG.",
"t": "Level scheme of a J=1/2 → J=1/2 transition · Relative Rabi frequency",
"s": "Ground $J_g=\\frac12$ with states $g_\\pm$ ($m=\\pm\\frac12$) and excited $J_e=\\frac12$ with $e_\\pm$. $\\sigma^\\pm$ light changes $m$ by $\\pm1$, $\\pi$ light leaves it unchanged.\nThe squared Clebsch–Gordan coefficients are $\\frac23$ for $g_-\\leftrightarrow e_+$ and $g_+\\leftrightarrow e_-$, and $\\frac13$ for $g_\\pm\\leftrightarrow e_\\pm$ ($\\pi$).",
"src": "t8-level-scheme#3"
},
{
"id": "L15-018",
"lec": "L15",
"type": "concept",
"level": 2,
"q": "Where is the pumping from $g_+$ most efficient?",
"choices": [
"At $z=0$, where the $\\sigma^+$ light is strongest",
"Everywhere equally",
"At $z=\\lambda/8$ only",
"At $z=\\lambda/4$, where the $\\sigma^-$ light is strongest",
"Nowhere, since $g_+$ is a dark state everywhere"
],
"answer": 3,
"why": "$g_+$ is excited by $\\sigma^-$, which is strongest at $\\lambda/4$. (A) is where $g_+$ is dark; (B) is false; (C) is a middle value; (E) is true only at $z=0$.",
"t": "The Sisyphus cycle in gray molasses · Where is it pumped?",
"s": "Blue detuning ($\\Delta>0$): light shifts of the two ground states along the lattice, amplitude $U_0>0$. An atom starts in $g_+$ near $z=0$ with some kinetic energy.",
"src": "t8-sisyphus-cycle#1",
"fig": [
{
"f": "quiz_c_sisyphus.svg",
"w": 343,
"h": 228
}
]
},
{
"id": "L15-019",
"lec": "L15",
"type": "concept",
"level": 2,
"q": "Where does the energy $U_0$ go?",
"choices": [
"It is carried away by the spontaneously emitted photon, which is blue-shifted relative to the absorbed one",
"Into the atom as heat",
"Into the optical lattice",
"Into the trap",
"It is lost to the magnetic field"
],
"answer": 0,
"why": "The emitted photon has higher energy than the absorbed laser photon by $\\approx U_0$. (B) would be heating; (C) and (D) have no energy reservoir; (E) there is none.",
"t": "The Sisyphus cycle in gray molasses · Where does the energy go?",
"s": "Blue detuning ($\\Delta>0$): light shifts of the two ground states along the lattice, amplitude $U_0>0$. An atom starts in $g_+$ near $z=0$ with some kinetic energy.",
"src": "t8-sisyphus-cycle#3",
"fig": [
{
"f": "quiz_c_sisyphus.svg",
"w": 343,
"h": 228
}
]
},
{
"id": "L15-020",
"lec": "L15",
"type": "concept",
"level": 2,
"q": "Which statement is correct for gray molasses on $J_g=\\frac12\\to J_e=\\frac12$?",
"choices": [
"It cools for red detuning, as in standard Doppler molasses",
"It cools for blue detuning, with atoms accumulating in the weakly coupled states",
"It cools for both signs",
"It heats for blue detuning",
"It cools only for $\\Delta=0$"
],
"answer": 1,
"why": "Blue detuning gives the Sisyphus effect and dark-state accumulation. (A) is Doppler cooling, which is a different mechanism; (E) is wrong; (D) and (C) contradict the result.",
"t": "Blue versus red detuning · Which side cools?",
"s": "In the lin⊥lin geometry the dipole potentials are $U_\\mp\\propto\\frac{\\hbar\\Omega^2}{4\\Delta}\\times\\{\\cos^2kz,\\sin^2kz\\}$ and the pumping is strongest where the light coupling to the state is strongest.",
"src": "t8-detuning-sign#2"
},
{
"id": "L15-021",
"lec": "L15",
"type": "concept",
"level": 2,
"q": "Which curves belong to red detuning $\\Delta<0$?",
"choices": [
"Curve 2 only",
"Curves 1 and 2",
"Curves 2 and 3",
"Curves 1 and 3",
"All three"
],
"answer": 3,
"why": "Cooling means $F$ opposes $v$: negative for $v>0$ (curves 1 and 3). Curve 2 pushes along the velocity, which is heating by blue detuning.",
"t": "Force curves in a 1D optical molasses · Identify the cooling curves",
"s": "Total force on a two-level atom in two counter-propagating beams of equal intensity and frequency, for three detunings (same $s=1$ per beam).",
"src": "fig-doppler-force#0",
"fig": [
{
"f": "quiz_c_doppler_force.svg",
"w": 343,
"h": 267
}
]
},
{
"id": "L15-022",
"lec": "L15",
"type": "concept",
"level": 2,
"q": "Curve 3 has its extrema at $kv\\approx\\pm3\\Gamma$. What is its detuning, and why there?",
"choices": [
"$\\Delta\\approx-\\Gamma/2$: the extrema are set by the linewidth only",
"$\\Delta\\approx-1.5\\Gamma$: both beams shift by $kv$, so only the difference $2kv=3\\Gamma$ counts",
"$\\Delta\\approx-6\\Gamma$: the Doppler shift counts twice",
"$\\Delta\\approx-3\\Gamma$: at $\\abs{kv}=\\abs\\Delta$ the opposing beam is Doppler-shifted into resonance",
"$\\Delta\\approx+3\\Gamma$: the atom runs away from the resonant beam"
],
"answer": 3,
"why": "The atom sees the counter-propagating beam at $\\Delta+kv$, resonant when $kv=-\\Delta$. Each beam shifts by $kv$ only once, and the sign of the force fixes $\\Delta<0$.",
"t": "Force curves in a 1D optical molasses · Detuning of curve 3",
"s": "Total force on a two-level atom in two counter-propagating beams of equal intensity and frequency, for three detunings (same $s=1$ per beam).",
"src": "fig-doppler-force#1",
"fig": [
{
"f": "quiz_c_doppler_force.svg",
"w": 343,
"h": 267
}
]
},
{
"id": "L15-023",
"lec": "L15",
"type": "concept",
"level": 2,
"q": "Which curve cools an already slow atom ($\\abs{kv}\\ll\\Gamma$) fastest?",
"choices": [
"Curve 3: it has the largest maximum force",
"Curve 1: it has the steepest negative slope at $v=0$",
"Curve 2: it has the steepest slope at $v=0$",
"Curves 1 and 3 equally: same intensity",
"Curve 3: it covers the widest velocity range"
],
"answer": 1,
"why": "The damping rate is $-F^\\prime(0)/m$. Curve 3 has a larger capture range and peak force but is almost flat at the origin; curve 2 has the same steepness with the wrong sign.",
"t": "Force curves in a 1D optical molasses · Slow atoms",
"s": "Total force on a two-level atom in two counter-propagating beams of equal intensity and frequency, for three detunings (same $s=1$ per beam).",
"src": "fig-doppler-force#2",
"fig": [
{
"f": "quiz_c_doppler_force.svg",
"w": 343,
"h": 267
}
]
},
{
"id": "L15-024",
"lec": "L15",
"type": "concept",
"level": 1,
"q": "An atom at rest sits at A. Which transition is (nearly) resonant with the laser?",
"choices": [
"$m=0\\to m^\\prime=+1$",
"$m=0\\to m^\\prime=0$",
"All three equally",
"None, since the laser is red-detuned from the field-free line",
"$m=0\\to m^\\prime=-1$"
],
"answer": 4,
"why": "At A the $m^\\prime=-1$ level is pulled down to the laser photon energy (the levels cross the dotted line there). $m^\\prime=+1$ moves away, and $m^\\prime=0$ stays red-detuned.",
"t": "Which beam pushes back in a MOT? · Resonant transition at A",
"s": "Level energies of an atom ($J=0\\to J^\\prime=1$) along the axis of a magneto-optical trap, with two counter-propagating red-detuned beams of opposite circular polarisation. $m^\\prime$ refers to the $+z$ axis.",
"src": "fig-mot-levels#0",
"fig": [
{
"f": "quiz_c_mot.svg",
"w": 343,
"h": 305
}
]
},
{
"id": "L15-025",
"lec": "L15",
"type": "concept",
"level": 1,
"q": "What must be true for the atom at A to be pushed back towards $z=0$?",
"choices": [
"Beam R drives $\\Delta m=-1$ (w.r.t. $+z$)",
"Beam L drives $\\Delta m=-1$ (w.r.t. $+z$)",
"Beam R drives $\\Delta m=+1$ (w.r.t. $+z$)",
"Beam L drives $\\Delta m=+1$, beam R drives $\\Delta m=0$",
"Both beams drive $\\Delta m=-1$"
],
"answer": 0,
"why": "Restoring means absorbing mostly from beam R (momentum towards $-z$), and the only near-resonant transition at A is $\\Delta m=-1$. If L drove it the atom would be expelled; equal couplings give no net force.",
"t": "Which beam pushes back in a MOT? · Required beam",
"s": "Level energies of an atom ($J=0\\to J^\\prime=1$) along the axis of a magneto-optical trap, with two counter-propagating red-detuned beams of opposite circular polarisation. $m^\\prime$ refers to the $+z$ axis.",
"src": "fig-mot-levels#1",
"fig": [
{
"f": "quiz_c_mot.svg",
"w": 343,
"h": 305
}
]
},
{
"id": "L15-026",
"lec": "L15",
"type": "concept",
"level": 1,
"q": "The sign of $b$ is reversed and the beams are not changed. What happens to an atom at A?",
"choices": [
"It is pushed back more strongly",
"Nothing changes, since only $\\abs{B}$ matters",
"It is pushed further outwards",
"No force: all transitions are resonant",
"It is cooled but feels no position-dependent force"
],
"answer": 2,
"why": "Now $m^\\prime=+1$ comes down at A, and that transition is driven by beam L, which pushes towards $+z$. Coil current and polarisations must be matched.",
"t": "Which beam pushes back in a MOT? · Reversed gradient",
"s": "Level energies of an atom ($J=0\\to J^\\prime=1$) along the axis of a magneto-optical trap, with two counter-propagating red-detuned beams of opposite circular polarisation. $m^\\prime$ refers to the $+z$ axis.",
"src": "fig-mot-levels#2",
"fig": [
{
"f": "quiz_c_mot.svg",
"w": 343,
"h": 305
}
]
},
{
"id": "L15-027",
"lec": "L15",
"type": "estimate",
"level": 1,
"q": "Which two clouds have the same temperature?",
"choices": [
"1 and 2",
"1 and 3",
"All three",
"No two of them",
"2 and 3"
],
"answer": 4,
"why": "At long times $\\sigma\\approx v_{\\rm rms}t$, so temperature is the asymptotic slope: curves 2 and 3 become parallel. Curves 1 and 2 share only the initial size, which reflects the trap.",
"t": "Temperature from time of flight · Same temperature",
"s": "Rms radius of three $^{87}$Rb clouds ($m\\approx1.4\\times10^{-25}$ kg, $k_B\\approx1.4\\times10^{-23}$ J/K) after release from the trap.",
"src": "fig-tof-expansion#0",
"fig": [
{
"f": "quiz_c_tof.svg",
"w": 343,
"h": 267
}
]
},
{
"id": "L15-028",
"lec": "L15",
"type": "concept",
"level": 1,
"q": "Which potential belongs to red detuning?",
"choices": [
"Curve 2: minima at the intensity maxima",
"Curve 1: minima at the intensity maxima",
"Curve 2: its energy is higher, like red light has less energy",
"Curve 1: it is negative because red photons are absorbed",
"Both: the sign depends only on the intensity"
],
"answer": 1,
"why": "$U=\\hbar\\Omega^2/4\\Delta$ is negative for $\\Delta<0$, so it follows $-I(x)$. Curve 2 is blue: its minima sit at the nodes.",
"t": "Red and blue optical lattices · Red-detuned curve",
"s": "Intensity of a standing light wave and the dipole potential of a ground-state atom for two laser detunings of equal size.",
"src": "fig-lattice-red-blue#0",
"fig": [
{
"f": "quiz_c_lattice.svg",
"w": 343,
"h": 343
}
]
},
{
"id": "L15-029",
"lec": "L15",
"type": "concept",
"level": 1,
"q": "At equal depth, in which lattice does a trapped, cold atom scatter fewer photons?",
"choices": [
"Curve 1, because it sits where the intensity is maximal",
"Curve 1, because red photons carry less energy",
"Both equally, since $\\abs\\Delta$ and depth are equal",
"Curve 2, because it sits where the intensity vanishes",
"Curve 2, because blue light does not couple to the atom"
],
"answer": 3,
"why": "The scattering rate is proportional to the local intensity: near a node only the zero-point extension samples light. In the red lattice the atom sits at full intensity.",
"t": "Red and blue optical lattices · Least heating",
"s": "Intensity of a standing light wave and the dipole potential of a ground-state atom for two laser detunings of equal size.",
"src": "fig-lattice-red-blue#2",
"fig": [
{
"f": "quiz_c_lattice.svg",
"w": 343,
"h": 343
}
]
},
{
"id": "L15-030",
"lec": "L15",
"type": "concept",
"level": 1,
"q": "How are the temperatures ordered?",
"choices": [
"$T_{\\rm iii}>T_{\\rm i}>T_{\\rm ii}$",
"$T_{\\rm ii}>T_{\\rm i}>T_{\\rm iii}$",
"$T_{\\rm i}>T_{\\rm iii}>T_{\\rm ii}$",
"$T_{\\rm iii}>T_{\\rm ii}>T_{\\rm i}$",
"$T_{\\rm i}>T_{\\rm ii}>T_{\\rm iii}$"
],
"answer": 0,
"why": "iii is a broad Gaussian (thermal, above $T_c$), i is bimodal (condensate peak on thermal wings) and ii is an almost pure condensate. A higher peak means colder, not hotter.",
"t": "Images across the BEC transition · Order by temperature",
"s": "Density profiles after time of flight of three clouds with the same atom number, released from the same trap at different temperatures.",
"src": "fig-bec-bimodal#0",
"fig": [
{
"f": "quiz_c_bec.svg",
"w": 343,
"h": 343
}
]
},
{
"id": "L15-031",
"lec": "L15",
"type": "concept",
"level": 1,
"q": "What are the broad wings and the narrow peak in panel i?",
"choices": [
"Wings: condensate; peak: thermal atoms",
"Both thermal, at two different temperatures",
"Wings: thermal atoms; peak: atoms in the condensate (ground state)",
"Wings: imaging noise; peak: the whole gas",
"Wings: fermions; peak: bosons"
],
"answer": 2,
"why": "Thermal atoms have a large momentum spread and fly far; the condensate expands only slowly with the released interaction energy, giving the inverted-parabola-like peak.",
"t": "Images across the BEC transition · Wings of panel i",
"s": "Density profiles after time of flight of three clouds with the same atom number, released from the same trap at different temperatures.",
"src": "fig-bec-bimodal#1",
"fig": [
{
"f": "quiz_c_bec.svg",
"w": 343,
"h": 343
}
]
},
{
"id": "L16-001",
"lec": "L16",
"type": "concept",
"level": 1,
"q": "What is the difference between screening and penetration for an alkali valence electron?",
"choices": [
"They are two names for the same effect",
"Screening is the reduction of the nuclear charge seen by an electron outside the core; penetration is the part of the orbit inside the core where the charge is hardly screened",
"Screening raises the energy of $s$ states, penetration lowers the energy of $p$ states",
"Penetration is due to the exchange interaction, screening to the direct Coulomb repulsion",
"Screening exists only in Hartree–Fock, penetration only in the Hartree method"
],
"answer": 1,
"why": "Far outside, $Z_{\\rm eff}\\to1$ (full screening by the core); the orbit tail inside the core sees up to $Z_{\\rm eff}\\to Z$. (A) conflates them, the typical mistake; (C), (D), (E) invent a dependence on the method or the sign.",
"t": "Why questions — screening, penetration, Hartree versus Hartree–Fock · Screening versus penetration",
"s": "Conceptual questions in the style of the Christmas quiz (many-electron atoms, alkali spectra, mean-field methods). No numbers: decide by the mechanism.",
"src": "me-why-concepts#2"
},
{
"id": "L16-002",
"lec": "L16",
"type": "concept",
"level": 1,
"q": "Between which electrons does the Hartree–Fock exchange interaction act?",
"choices": [
"between all electrons, independent of their spin",
"only between electrons of parallel spin, which Pauli keeps apart (Fermi hole)",
"only between electrons of opposite spin",
"only between electrons in the same orbital",
"only between valence electrons and the nucleus"
],
"answer": 1,
"why": "The exchange integral carries a spin delta, $\\delta_{m_{s_i}m_{s_j}}$: for parallel spins the antisymmetric spatial function vanishes at $\\vb r_1=\\vb r_2$, lowering the repulsion — the root of Hund’s first rule. (A) and (C) ignore the spin delta; (D) is the direct (self-interaction) term; (E) is not an electron–electron interaction.",
"t": "Why questions — screening, penetration, Hartree versus Hartree–Fock · Who feels the exchange term?",
"s": "Conceptual questions in the style of the Christmas quiz (many-electron atoms, alkali spectra, mean-field methods). No numbers: decide by the mechanism.",
"src": "me-why-concepts#4"
},
{
"id": "L16-003",
"lec": "L16",
"type": "calc",
"level": 1,
"q": "Why can the Hartree equations not simply be solved once?",
"choices": [
"The Schrödinger equation is time dependent",
"The nuclear charge is not known exactly",
"The Pauli principle forbids a one-step solution",
"Spin–orbit coupling must be added at each step",
"The potential felt by electron $i$ is built from the orbitals of the other electrons, which are themselves the unknowns"
],
"answer": 4,
"why": "Input (orbitals → potential) and output (potential → orbitals) must coincide, so the loop runs until they do. (A), (B), (D) are unrelated; (C) the Hartree product ignores antisymmetry altogether.",
"t": "The Hartree self-consistent loop · Why iterate?",
"s": "You want the orbitals $\\phi_i$ of a many-electron atom in the central-field approximation without knowing $V_{\\rm eff}$ in advance.",
"src": "me-hartree-scf-order#0"
},
{
"id": "L16-004",
"lec": "L16",
"type": "calc",
"level": 1,
"q": "Is $E=\\sum_i\\epsilon_i$ the total energy in the Hartree scheme?",
"choices": [
"No, $\\sum\\epsilon_i$ counts every pair interaction twice, so $E=\\sum_i\\epsilon_i-\\frac12\\sum_{i\\neq j}J_{ij}$",
"No, one has to add the spin–orbit energy",
"Yes, the eigenvalues add up",
"No, one has to add the nuclear kinetic energy",
"Yes, but only for closed shells"
],
"answer": 0,
"why": "$\\epsilon_i$ contains the interaction of $i$ with all others, so each pair $(i,j)$ appears in both $\\epsilon_i$ and $\\epsilon_j$ and must be subtracted once. (B), (D) are not part of the electronic problem; (C), (E) double count.",
"t": "The Hartree self-consistent loop · Total energy",
"s": "You want the orbitals $\\phi_i$ of a many-electron atom in the central-field approximation without knowing $V_{\\rm eff}$ in advance.",
"src": "me-hartree-scf-order#2"
},
{
"id": "L16-005",
"lec": "L16",
"type": "debug",
"level": 2,
"q": "Why is the quantum defect $\\delta_\\ell$ labelled by $\\ell$ and not by $n$?",
"choices": [
"$n$ is not conserved in the central field",
"Core penetration depends on the centrifugal barrier, i.e. on $\\ell$, while the core region is nearly independent of $n$",
"Spin–orbit interaction depends on $\\ell$",
"Only $\\ell$ is quantised in a central potential",
"Because $\\delta_\\ell$ is defined from the fine structure"
],
"answer": 1,
"why": "Low $\\ell$ penetrates the core; $\\delta_\\ell$ falls quickly with $\\ell$ and varies only weakly with $n$. (A), (D) are false; (C) and (E) mix in fine structure, which is a different effect.",
"t": "Spot the wrong quantum defect · Why labelled by $\\ell$?",
"s": "A student computes the binding energy of the $4p$ level of sodium ($\\delta_s=1.35$, $\\delta_p=0.86$, $\\delta_d=0.01$; $\\Ry\\approx13.6$ eV). Exactly one line is wrong.\n\n(1) Outside the core the potential is $-\\kappa/r$, so the radial solution is hydrogenic with $E=-\\Ry/{n^*}^2$.\n(2) $n^*=n-\\delta_s=4-1.35=2.65$\n(3) $E_{4p}=-\\Ry/{n^*}^2$\n(4) $E_{4p}=-13.6/2.65^2\\approx-1.94$ eV",
"src": "me-spot-wrong-defect#2"
},
{
"id": "L16-006",
"lec": "L16",
"type": "concept",
"level": 1,
"q": "Which statement is NOT a reason why $4s$ lies below $3d$ in K?",
"choices": [
"The $4s$ orbital has three radial nodes and its inner lobes penetrate the $n\\le3$ core, where $Z_{\\rm eff}$ is large",
"The $4s$ orbital has a smaller average radius than $3d$",
"The $3d$ orbital has no radial node and a large centrifugal barrier, so it stays outside the core where $Z_{\\rm eff}\\approx1$",
"In a pure Coulomb potential the levels would be ordered by $n$ alone, the screening makes $E$ depend on $\\ell$",
"The effective potential deviates from $-\\kappa/r$ at short distance"
],
"answer": 1,
"why": "On average $4s$ is farther out than $3d$; its penetration into the core lowers its energy, so a radius argument is misleading. All other statements are part of the penetration argument.",
"t": "Configurations and the $4s$–$3d$ order · Why is $4s$ below $3d$?",
"s": "Use the central-field picture and the $n+\\ell$ filling rule.",
"src": "me-config-4s-3d#1"
},
{
"id": "L16-007",
"lec": "L16",
"type": "exam",
"level": 3,
"q": "How do the lines of the principal series $3s\\to n\\,p$ behave with increasing $n$?",
"choices": [
"They are equally spaced in wavelength",
"They converge towards the limit at 241 nm with spacing shrinking like $1/{n^*}^3$",
"They move to longer wavelengths without limit",
"Their spacing grows with $n$",
"They converge towards the $3s\\to3p$ line"
],
"answer": 1,
"why": "Rydberg series: $E_b\\propto1/{n^*}^2$, so the spacing in energy shrinks as ${n^*}^{-3}$ and the lines pile up at the ionisation limit. (A), (C), (D) are the opposite; (E) is the first member, not the limit.",
"t": "Sodium principal series · Convergence",
"s": "The ionisation energy of the Na ground state ($3s$) is $E_{\\rm IP}=5.14$ eV. The principal series $3s\\to n\\,p$ contains a line at\n$\\lambda_{4p}=330$ nm ($3s\\to4p$). Use $hc\\approx1240$ eV nm, $\\Ry\\approx13.6$ eV.",
"src": "me-exam-na-principal#5"
},
{
"id": "L16-008",
"lec": "L16",
"type": "quiz",
"level": 1,
"q": "Why is the degeneracy between states of the same $n$ but different $\\ell$ lifted in alkali atoms, even without relativistic corrections?",
"choices": [
"The centrifugal term in the effective radial potential depends on $\\ell$",
"The core makes the valence-electron spin interact with its orbital angular momentum",
"The potential is no longer spherically symmetric",
"The core electrons break the conservation of the orbital angular momentum",
"The valence electron sees a central potential that deviates from a pure $1/r$ Coulomb potential"
],
"answer": 4,
"why": "Core screening/penetration changes $V(r)$ from $-e^2/4\\pi\\epsilon_0r$ at short distance; only for exactly $1/r$ does the hidden symmetry give $\\ell$-degeneracy. The centrifugal term is also present in hydrogen; spin-orbit is a relativistic effect; the central-field potential is still spherical, so $\\ell$ is conserved.",
"t": "Christmas quiz · Q9 — lifting of the $\\ell$ degeneracy in alkalis · Why lifted?",
"s": "Valence electron of an alkali atom in the central-field approximation (no relativistic corrections).",
"src": "qz3-q9-alkali-l-degeneracy#0"
},
{
"id": "L16-009",
"lec": "L16",
"type": "quiz",
"level": 1,
"q": "Why is the $\\ell$ degeneracy of hydrogen not explained by rotational symmetry alone?",
"choices": [
"Rotational symmetry only gives the $(2\\ell+1)$-fold $m$ degeneracy; the $\\ell$ degeneracy follows from the extra Runge–Lenz symmetry of the $1/r$ potential",
"It follows from parity symmetry",
"It follows from time-reversal symmetry",
"Rotational symmetry also gives all $\\ell$ degenerate, but for hydrogen only",
"It follows from the spin of the electron"
],
"answer": 0,
"why": "Isotropy yields $E$ independent of $m$ only. The conserved Runge–Lenz vector (accidental SO(4) symmetry, special to $1/r$) connects different $\\ell$ with the same $n$; any deviation from $1/r$ breaks it. Parity and time reversal do not relate different $\\ell$.",
"t": "Christmas quiz · Q9 — lifting of the $\\ell$ degeneracy in alkalis · Source of degeneracy",
"s": "Valence electron of an alkali atom in the central-field approximation (no relativistic corrections).",
"src": "qz3-q9-alkali-l-degeneracy#3"
},
{
"id": "L16-010",
"lec": "L16",
"type": "quiz",
"level": 1,
"q": "Why is the quantum defect generally larger for $s$ states than for high-$\\ell$ states?",
"choices": [
"The centrifugal barrier increases the overlap of high-$\\ell$ orbitals with the core",
"High-$\\ell$ states feel a stronger nuclear attraction at short distance",
"The $s$ electron penetrates the ionic core more strongly",
"The $s$ electron experiences stronger screening by the core electrons",
"The quantum defect accounts for an orbital kinetic energy that is absent for $s$ states"
],
"answer": 2,
"why": "Penetration: $s$ electrons spend time inside the core where the nuclear charge is less screened, so they are more bound, i.e. a larger $\\delta$. The centrifugal barrier keeps high-$\\ell$ orbitals away from the core (opposite of option 1); inside the core, screening is weaker, not stronger.",
"t": "Christmas quiz · Q10 — quantum defect · Why larger for $s$?",
"s": "Alkali energies $E_{n\\ell}=-\\mathrm{Ry}/(n-\\delta_\\ell)^2$ with quantum defect $\\delta_\\ell$.",
"src": "qz3-q10-quantum-defect#0"
},
{
"id": "L16-011",
"lec": "L16",
"type": "quiz",
"level": 1,
"q": "How does $\\delta_\\ell$ depend on $n$ for a Rydberg series of fixed $\\ell$?",
"choices": [
"It grows linearly with $n$",
"It is zero for large $n$",
"It decreases as $1/n^2$ to $0$",
"It is nearly constant (the core region is probed in the same way)",
"It oscillates with $n$"
],
"answer": 3,
"why": "The penetrating part of the orbit sees the same short-range core potential; only the normalisation $\\propto n^{-3/2}$ changes, which gives the Ritz expansion with a very weak $n$ dependence. Hence the Rydberg formula with constant $\\delta_\\ell$.",
"t": "Christmas quiz · Q10 — quantum defect · Dependence on $n$",
"s": "Alkali energies $E_{n\\ell}=-\\mathrm{Ry}/(n-\\delta_\\ell)^2$ with quantum defect $\\delta_\\ell$.",
"src": "qz3-q10-quantum-defect#3"
},
{
"id": "L16-012",
"lec": "L16",
"type": "quiz",
"level": 1,
"q": "What is the essential improvement of Hartree–Fock over the Hartree product approximation?",
"choices": [
"Each electron experiences the Coulomb field of the others",
"The electron–electron interaction is treated exactly",
"The many-electron wavefunction is antisymmetrised, which introduces exchange",
"Relativistic corrections are included",
"Spin–spin interactions are included"
],
"answer": 2,
"why": "Hartree already includes the mean Coulomb field of the other electrons; HF replaces the product by a Slater determinant, which adds the exchange term. The interaction is still treated in a mean-field way (not exactly), and no relativistic or spin-spin terms are added.",
"t": "Christmas quiz · Q13 — Hartree versus Hartree–Fock · Essential improvement",
"s": "Mean-field methods for many-electron atoms.",
"src": "qz3-q13-hartree-fock#0"
},
{
"id": "L16-013",
"lec": "L16",
"type": "quiz",
"level": 1,
"q": "What does Hartree–Fock still neglect?",
"choices": [
"Correlation: the instantaneous correlation between the electrons beyond the mean field",
"The Pauli principle",
"The direct Coulomb repulsion",
"The kinetic energy",
"Exchange"
],
"answer": 0,
"why": "The correlation energy is by definition $E_{\\rm exact}-E_{\\rm HF}$: each electron moves in the average field of the others and not in response to their instantaneous positions. Exchange and Pauli are built into the determinant.",
"t": "Christmas quiz · Q13 — Hartree versus Hartree–Fock · What is still missing?",
"s": "Mean-field methods for many-electron atoms.",
"src": "qz3-q13-hartree-fock#2"
},
{
"id": "L16-014",
"lec": "L16",
"type": "quiz",
"level": 1,
"q": "How does the Hartree–Fock energy compare with the exact ground-state energy?",
"choices": [
"It is a lower bound",
"It is exactly equal",
"It is an upper bound: $E_{\\rm HF}\\ge E_{\\rm exact}$",
"It can be above or below, depending on the atom",
"It equals the correlation energy"
],
"answer": 2,
"why": "HF minimises the energy within the restricted class of single Slater determinants, so by the variational principle it lies above the exact energy; the difference is the (negative) correlation energy.",
"t": "Christmas quiz · Q13 — Hartree versus Hartree–Fock · Variational property",
"s": "Mean-field methods for many-electron atoms.",
"src": "qz3-q13-hartree-fock#3"
},
{
"id": "L16-015",
"lec": "L16",
"type": "concept",
"level": 1,
"q": "Which orbital gets the largest quantum defect in sodium, and why?",
"choices": [
"ii: it is compact and therefore closest to the nucleus",
"iii: its outer maximum is farthest from the nucleus",
"i: a single node gives the strongest screening",
"ii: its large centrifugal barrier pushes it into the core",
"iii: its inner lobes reach deep into the core, where the nucleus is poorly screened"
],
"answer": 4,
"why": "Penetration lowers the energy: the $s$ orbital has finite weight near the nucleus where $Z_{\\rm eff}>1$. The $d$ orbital is kept outside by the centrifugal barrier, so $\\delta_d\\approx0$.",
"t": "Valence orbitals and the core · Largest quantum defect",
"s": "Hydrogenic radial densities of three orbitals with $n=3$. The shaded region marks the closed-shell core of sodium (schematic).",
"src": "fig-radial-penetration#1",
"fig": [
{
"f": "quiz_c_radial.svg",
"w": 343,
"h": 372
}
]
},
{
"id": "L16-016",
"lec": "L16",
"type": "concept",
"level": 1,
"q": "Which curve is physically correct?",
"choices": [
"Curve 2: 1 at the nucleus, 11 far outside",
"Curve 3: 11 at the nucleus, 0 far outside",
"Curve 4: constant 11",
"Curve 1: 11 at the nucleus, 1 far outside",
"None, since $Z_{\\rm eff}$ must be constant and equal to 1"
],
"answer": 3,
"why": "Inside the core the electron sees the bare nucleus ($Z$); outside, 10 core electrons screen it to $+1$. Zero would require 11 screening electrons, but the valence electron does not screen itself.",
"t": "The effective charge of sodium · Physical curve",
"s": "Candidates for the effective nuclear charge $Z_{\\rm eff}(r)$ felt by the valence electron of a neutral sodium atom ($Z=11$), with $V(r)=-Z_{\\rm eff}(r)/r$ in atomic units.",
"src": "fig-zeff-curves#0",
"fig": [
{
"f": "quiz_c_zeff.svg",
"w": 343,
"h": 257
}
]
},
{
"id": "L16-017",
"lec": "L16",
"type": "concept",
"level": 1,
"q": "If curve 4 applied to the valence electron, which degeneracy and energies would result?",
"choices": [
"Levels split in $\\ell$, at $E_n=-\\mathrm{Ry}/n^2$",
"Levels independent of $\\ell$, at $E_n=-11\\,{\\rm Ry}/n^2$",
"Levels split in $\\ell$, at $E_n=-121\\,{\\rm Ry}/n^2$",
"Levels independent of $\\ell$, at $E_n=-121\\,{\\rm Ry}/n^2$",
"Levels independent of $\\ell$, at $E_n=-\\mathrm{Ry}/n^2$"
],
"answer": 3,
"why": "A constant $Z_{\\rm eff}$ is a pure Coulomb potential: $\\ell$-degenerate with $Z^2\\mathrm{Ry}/n^2$. The splitting in $\\ell$ comes from the $r$ dependence, as in curve 1.",
"t": "The effective charge of sodium · Spectrum if constant",
"s": "Candidates for the effective nuclear charge $Z_{\\rm eff}(r)$ felt by the valence electron of a neutral sodium atom ($Z=11$), with $V(r)=-Z_{\\rm eff}(r)/r$ in atomic units.",
"src": "fig-zeff-curves#1",
"fig": [
{
"f": "quiz_c_zeff.svg",
"w": 343,
"h": 257
}
]
},
{
"id": "L16-018",
"lec": "L16",
"type": "concept",
"level": 1,
"q": "Which levels of sodium follow the hydrogen energies closely with curve 1?",
"choices": [
"$s$ states, which stay where $Z_{\\rm eff}=1$",
"High-$\\ell$ states, which stay where $Z_{\\rm eff}=1$",
"Low-$n$ states of any $\\ell$",
"All states, since $Z_{\\rm eff}\\to1$",
"Only the $3s$ ground state"
],
"answer": 1,
"why": "The centrifugal barrier keeps high-$\\ell$ electrons outside the core ($r\\gtrsim2a_0$), where curve 1 is already 1. Low $\\ell$ and low $n$ sample the region with $Z_{\\rm eff}>1$.",
"t": "The effective charge of sodium · Far from the core",
"s": "Candidates for the effective nuclear charge $Z_{\\rm eff}(r)$ felt by the valence electron of a neutral sodium atom ($Z=11$), with $V(r)=-Z_{\\rm eff}(r)/r$ in atomic units.",
"src": "fig-zeff-curves#2",
"fig": [
{
"f": "quiz_c_zeff.svg",
"w": 343,
"h": 257
}
]
},
{
"id": "L16-019",
"lec": "L16",
"type": "estimate",
"level": 1,
"q": "Which column shows the $s$ levels?",
"choices": [
"X",
"Z",
"H",
"X and Z together",
"Y"
],
"answer": 4,
"why": "$s$ states penetrate the core most and are pulled furthest below hydrogen: column Y, with $3s$ at $-5$ eV. X is practically hydrogenic ($d$), Z is $p$.",
"t": "Reading an alkali level scheme · Which column is s?",
"s": "Lowest valence levels of sodium for three values of $\\ell$ (columns X, Y, Z) next to hydrogen.",
"src": "fig-alkali-columns#0",
"fig": [
{
"f": "quiz_c_alkali_levels.svg",
"w": 343,
"h": 343
}
]
},
{
"id": "L16-020",
"lec": "L16",
"type": "estimate",
"level": 1,
"q": "Which transition gives the sodium D line near 590 nm (2.1 eV)?",
"choices": [
"Lowest level of Z to lowest level of Y",
"Lowest level of X to lowest level of Z",
"Lowest level of X to lowest level of Y",
"Second level of Y to lowest level of Y",
"$n=3$ to $n=2$ in column H"
],
"answer": 0,
"why": "$3p\\to3s$: from $-3.0$ to $-5.0$ eV. $3d\\to3p$ is only 1.5 eV, $3d\\to3s$ and $4s\\to3s$ violate $\\Delta\\ell=\\pm1$, and the H line is 1.9 eV in hydrogen.",
"t": "Reading an alkali level scheme · The yellow D line",
"s": "Lowest valence levels of sodium for three values of $\\ell$ (columns X, Y, Z) next to hydrogen.",
"src": "fig-alkali-columns#2",
"fig": [
{
"f": "quiz_c_alkali_levels.svg",
"w": 343,
"h": 343
}
]
},
{
"id": "L17-001",
"lec": "L17",
"type": "calc",
"level": 2,
"q": "Compare $E^{(0)}+E^{(1)}=-2.75\\,E_h$ and $E_{\\rm var}$ with the exact $-2.90\\,E_h$. Which statement is right?",
"choices": [
"First order is better than the variational value",
"The variational value is lower, hence closer to the exact energy, and obeys $E_{\\rm var}\\ge E_{\\rm exact}$",
"Both are below the exact energy",
"The variational value is higher than the first-order value",
"The variational energy can be below the exact energy for a poor trial function"
],
"answer": 1,
"why": "The variational principle guarantees an upper bound ($-2.85>-2.90$); first-order PT is not a bound but lies here 0.15 $E_h\\approx4$ eV above the exact value. (A), (D) reverse the order; (C), (E) violate the variational principle.",
"t": "Helium-like ions — perturbation theory versus variation · Which is better?",
"s": "Helium ($Z=2$), both electrons in $1s$. $H=h_1+h_2+1/r_{12}$ in atomic units ($E_h\\approx27$ eV). You may use $\\ev{1/r_{12}}=\\frac58Z$ for the unperturbed $1s^2$ state.\nThe exact ground-state energy is $-2.90\\,E_h$.",
"src": "he-first-order-variational#4"
},
{
"id": "L17-002",
"lec": "L17",
"type": "calc",
"level": 2,
"q": "How does $\\mathrm{IE}_{\\rm var}$ compare with the true ionisation energy $\\mathrm{IE}_{\\rm exact}$?",
"choices": [
"$\\mathrm{IE}_{\\rm var}\\ge\\mathrm{IE}_{\\rm exact}$ always",
"No statement is possible",
"$\\mathrm{IE}_{\\rm var}=\\mathrm{IE}_{\\rm exact}$ if $\\zeta$ is optimised",
"$\\mathrm{IE}_{\\rm var}\\le\\mathrm{IE}_{\\rm exact}$, because $E({\\rm ion})$ is exact and $E_{\\rm var}\\ge E_{\\rm exact}$",
"$\\mathrm{IE}_{\\rm var}$ is an upper bound"
],
"answer": 3,
"why": "IE $=E({\\rm ion})-E({\\rm atom})$; an upper bound on $E({\\rm atom})$ gives a lower bound on the IE. (A), (E) have the wrong direction; (C) holds only if the trial family contains the exact state.",
"t": "Ionisation energy from the energy of the atom · Which statement is right?",
"s": "Helium ($Z=2$, two $1s$ electrons). Removing one electron leaves He$^+$ with exact energy $-Z^2E_h/2=-2\\,E_h$. ($E_h\\approx27$ eV; measured IE $=24.6$ eV $\\approx0.90\\,E_h$.)",
"src": "he-ionisation-energy-drill#3"
},
{
"id": "L17-003",
"lec": "L17",
"type": "exam",
"level": 2,
"q": "Which statement about the doubly excited state $2s^2$ of helium is correct?",
"choices": [
"It is stable, since the two electrons are both bound",
"It lies at about 58 eV above the ground state, above the He$^+(1s)+e^-$ threshold at 24.6 eV, and can autoionise through $1/r_{12}$",
"It lies below the first ionisation threshold and decays only radiatively",
"It cannot decay because the ejected electron would have $\\ell=0$",
"It autoionises only by the magnetic spin–orbit coupling"
],
"answer": 1,
"why": "The repulsion $1/r_{12}$ couples the bound state to the continuum $1s\\,\\epsilon\\ell$. (A), (C) ignore the energy; (D) $\\ell=0$ electrons are fine; (E) the coupling is electrostatic.",
"t": "Helium — which statement is true (exam style) · Doubly excited state",
"s": "Statements about helium. Orbitals $\\phi_{n\\ell}$ are hydrogen-like and $P_{12}$ exchanges the two electrons.",
"src": "he-yesno-statements#4"
},
{
"id": "L17-004",
"lec": "L17",
"type": "calc",
"level": 2,
"q": "Which terms arise from $ns\\,np$?",
"choices": [
"$^1S$, $^3P$ and $^1D$",
"$^1P$ and $^3P$",
"$^3S$ and $^1P$",
"$^1P$, $^3P$ and $^1D$",
"$^3P$ only"
],
"answer": 1,
"why": "$L=0\\otimes1=1$, $S=0,1$; no Pauli restriction (different orbitals). (A) is $np^2$; (C) has the wrong $L$–$S$ pairing.",
"t": "LS terms of $nsnp$ and $np^2$ · Terms of $nsnp$",
"s": "Light atom in $LS$ coupling. Compare the non-equivalent configuration $ns\\,np$ (for example Mg $3s3p$, or $1s2p$ in He) with the equivalent configuration $np^2$ (for example C $2p^2$).",
"src": "he-ls-terms#0"
},
{
"id": "L17-005",
"lec": "L17",
"type": "calc",
"level": 2,
"q": "How many states does $ns\\,np$ have in total?",
"choices": [
"$3$",
"$6$",
"$9$",
"$12$",
"$15$"
],
"answer": 3,
"why": "$2\\times6=12$, or $^1P$ (3) $+\\,{}^3P$ (9). (E) is $\\binom62$, the number for $np^2$.",
"t": "LS terms of $nsnp$ and $np^2$ · Number of states in $nsnp$",
"s": "Light atom in $LS$ coupling. Compare the non-equivalent configuration $ns\\,np$ (for example Mg $3s3p$, or $1s2p$ in He) with the equivalent configuration $np^2$ (for example C $2p^2$).",
"src": "he-ls-terms#1"
},
{
"id": "L17-006",
"lec": "L17",
"type": "calc",
"level": 2,
"q": "Which terms survive for two equivalent $p$ electrons?",
"choices": [
"$^1P$, $^3P$",
"$^3S$, $^3P$, $^3D$",
"$^3P$, $^3D$",
"$^1S$, $^1P$, $^1D$, $^3P$",
"$^1S$, $^3P$, $^1D$"
],
"answer": 4,
"why": "Only terms with $L+S$ even survive for equivalent electrons ($^3P$: 1+1; $^1D$: 2+0; $^1S$: 0+0). (A) keeps the $nsnp$ terms; (B) are all triplets, which would need three different $m_\\ell$.",
"t": "LS terms of $nsnp$ and $np^2$ · Terms of $np^2$",
"s": "Light atom in $LS$ coupling. Compare the non-equivalent configuration $ns\\,np$ (for example Mg $3s3p$, or $1s2p$ in He) with the equivalent configuration $np^2$ (for example C $2p^2$).",
"src": "he-ls-terms#2"
},
{
"id": "L17-007",
"lec": "L17",
"type": "calc",
"level": 2,
"q": "Which level of $p^2$ is the lowest (Hund’s rules, shell less than half full)?",
"choices": [
"$^3P_0$",
"$^1D_2$",
"$^3P_2$",
"$^3P_1$",
"$^1S_0$"
],
"answer": 0,
"why": "Maximal $S$, then maximal $L$ among those, and for a shell less than half full the third rule picks the smallest $J=\\abs{L-S}=0$. (C) is the ground level of $p^4$; (B), (E) have the wrong $S$.",
"t": "LS terms of $nsnp$ and $np^2$ · Ground level of $np^2$",
"s": "Light atom in $LS$ coupling. Compare the non-equivalent configuration $ns\\,np$ (for example Mg $3s3p$, or $1s2p$ in He) with the equivalent configuration $np^2$ (for example C $2p^2$).",
"src": "he-ls-terms#5"
},
{
"id": "L17-008",
"lec": "L17",
"type": "calc",
"level": 2,
"q": "Which level of $p^4$ (more than half full, e.g. O $2p^4$) is the lowest?",
"choices": [
"$^3P_0$",
"$^3P_1$",
"$^1D_2$",
"$^1S_0$",
"$^3P_2$"
],
"answer": 4,
"why": "The terms are those of $p^2$ (holes), so $^3P$ again; for more than half full the third rule picks the largest $J=L+S=2$: the fine-structure order is inverted. (A) is the answer for $p^2$.",
"t": "LS terms of $nsnp$ and $np^2$ · Ground level of $np^4$",
"s": "Light atom in $LS$ coupling. Compare the non-equivalent configuration $ns\\,np$ (for example Mg $3s3p$, or $1s2p$ in He) with the equivalent configuration $np^2$ (for example C $2p^2$).",
"src": "he-ls-terms#6"
},
{
"id": "L17-009",
"lec": "L17",
"type": "concept",
"level": 1,
"q": "When is $LS$ (Russell–Saunders) coupling a good description?",
"choices": [
"When spin–orbit coupling is much smaller than the residual electrostatic interaction (light atoms)",
"When spin–orbit coupling is much larger than the electrostatic interaction",
"When the atom has an odd number of electrons",
"When the atom is in a strong magnetic field",
"For all atoms, since $\\vb L$ and $\\vb S$ are always conserved separately"
],
"answer": 0,
"why": "In $LS$ coupling the electrostatic energy first fixes $L,S$; spin–orbit then splits the levels with $J$. (B) is $jj$ coupling; (E) $\\vb L$ and $\\vb S$ are not separately conserved once spin–orbit is included.",
"t": "Why questions — Hund’s rules, $LS$ versus $jj$ coupling · When is $LS$ valid?",
"s": "Conceptual questions on the structure of two-electron (and light many-electron) atoms in the style of the Christmas quiz.",
"src": "he-coupling-concepts#0"
},
{
"id": "L17-010",
"lec": "L17",
"type": "concept",
"level": 1,
"q": "Why do heavy atoms (Hg, Pb) tend towards $jj$ coupling?",
"choices": [
"The electrostatic repulsion decreases with $Z$",
"The spin–orbit coupling grows roughly as $Z^4$ and exceeds the residual electrostatic interaction",
"Heavy atoms have more electrons and thus larger $S$",
"The nuclear spin couples to $\\vb L$",
"The Pauli principle is relaxed for heavy atoms"
],
"answer": 1,
"why": "Each electron first couples $\\vb j_i=\\vb\\ell_i+\\vb s_i$, then $\\vb J=\\vb j_1+\\vb j_2$. (A) is not the reason; (C), (D), (E) are irrelevant.",
"t": "Why questions — Hund’s rules, $LS$ versus $jj$ coupling · When does $jj$ take over?",
"s": "Conceptual questions on the structure of two-electron (and light many-electron) atoms in the style of the Christmas quiz.",
"src": "he-coupling-concepts#1"
},
{
"id": "L17-011",
"lec": "L17",
"type": "concept",
"level": 1,
"q": "Which quantum numbers are good in both the $LS$ and the $jj$ limit?",
"choices": [
"$L$ and $S$",
"$J$ and the parity",
"$j_1$ and $j_2$",
"$M_S$ only",
"$S$ and $J$"
],
"answer": 1,
"why": "The total angular momentum $J$ and the parity are conserved in any coupling scheme; levels of equal $J$ and parity connect smoothly between the two limits. (A) is only $LS$; (C) only $jj$.",
"t": "Why questions — Hund’s rules, $LS$ versus $jj$ coupling · Common quantum number",
"s": "Conceptual questions on the structure of two-electron (and light many-electron) atoms in the style of the Christmas quiz.",
"src": "he-coupling-concepts#2"
},
{
"id": "L17-012",
"lec": "L17",
"type": "concept",
"level": 1,
"q": "In $LS$ coupling the fine-structure splitting is $\\propto J$ between $J$ and $J-1$. What is the ratio $[E(^3P_2)-E(^3P_1)]/[E(^3P_1)-E(^3P_0)]$?",
"choices": [
"$1/2$",
"$1$",
"$2$",
"$3$",
"$3/2$"
],
"answer": 2,
"why": "Interval rule: $E_J-E_{J-1}=AJ$, so the intervals are $2A$ and $A$, ratio 2. (B) would mean equal spacing; deviations from 2 signal departure from $LS$ coupling.",
"t": "Why questions — Hund’s rules, $LS$ versus $jj$ coupling · Landé interval rule",
"s": "Conceptual questions on the structure of two-electron (and light many-electron) atoms in the style of the Christmas quiz.",
"src": "he-coupling-concepts#3"
},
{
"id": "L17-013",
"lec": "L17",
"type": "concept",
"level": 1,
"q": "Why is the Hg line $6\\,{}^1S_0\\to6\\,{}^3P_1$ (254 nm) weak but observed?",
"choices": [
"E1 allows $\\Delta S=\\pm1$ in heavy atoms",
"Strong spin–orbit coupling mixes singlet and triplet character, so $S$ is no longer a good quantum number",
"It is an E2 transition",
"Hyperfine structure flips the electron spin",
"It is a two-photon transition"
],
"answer": 1,
"why": "The E1 operator does not act on spin, so the line is allowed only through the admixture of $^1P_1$ into $^3P_1$ by spin–orbit coupling. (A) is false in general; (C), (E) have the wrong rate; (D) is far too weak.",
"t": "Why questions — Hund’s rules, $LS$ versus $jj$ coupling · Intercombination lines",
"s": "Conceptual questions on the structure of two-electron (and light many-electron) atoms in the style of the Christmas quiz.",
"src": "he-coupling-concepts#4"
},
{
"id": "L17-014",
"lec": "L17",
"type": "concept",
"level": 1,
"q": "For Mg $3s3p$ the $LS$ and $jj$ schemes give the same $J$ values. How many terms have $J=1$?",
"choices": [
"$1$",
"$2$",
"$3$",
"$4$",
"$0$"
],
"answer": 1,
"why": "$LS$: $^1P_1$ and $^3P_1$ ($J=0,1,2$ from $^3P$; $J=1$ from $^1P$). $jj$: $(\\frac12,\\frac12)_1$ and $(\\frac12,\\frac32)_1$. Total $1+2\\cdot3+5=12$ states in both schemes.",
"t": "Why questions — Hund’s rules, $LS$ versus $jj$ coupling · Terms per $J$",
"s": "Conceptual questions on the structure of two-electron (and light many-electron) atoms in the style of the Christmas quiz.",
"src": "he-coupling-concepts#6"
},
{
"id": "L17-015",
"lec": "L17",
"type": "quiz",
"level": 1,
"q": "Why is the triplet generally lower in energy than the singlet?",
"choices": [
"The antisymmetric spatial wavefunction gives a smaller direct Coulomb integral than the singlet",
"The antisymmetric spatial wavefunction reduces the kinetic energy",
"The symmetric spin wavefunction increases the attraction to the nucleus",
"The symmetric spin wavefunction increases the magnetic attraction between the electrons",
"The antisymmetric spatial wavefunction reduces the probability of finding the electrons close to each other, which lowers the Coulomb repulsion"
],
"answer": 4,
"why": "The triplet has an antisymmetric orbital part that vanishes for $\\vb r_1=\\vb r_2$ (exchange hole), so the repulsion is smaller. The direct integral $J$ is the same for both; the kinetic and nuclear terms are identical to this order; the magnetic spin-spin interaction is tiny and spin-dependent forces are neglected here.",
"t": "Christmas quiz · Q12 — triplet below singlet · Why is the triplet lower?",
"s": "Two electrons in two distinct orthonormal spatial orbitals $a\\ne b$ (non-relativistic).",
"src": "qz3-q12-triplet-below-singlet#0"
},
{
"id": "L17-016",
"lec": "L17",
"type": "quiz",
"level": 1,
"q": "In terms of the direct integral $J$ and the exchange integral $K>0$, what is $E_{\\rm singlet}-E_{\\rm triplet}$?",
"choices": [
"$K$",
"$2K$",
"$J-K$",
"$J$",
"$2J$"
],
"answer": 1,
"why": "$E_{\\pm}=\\epsilon_a+\\epsilon_b+J\\pm K$ with $+$ for the singlet and $-$ for the triplet: the difference is $2K$. $J$ is common to both and cancels.",
"t": "Christmas quiz · Q12 — triplet below singlet · Singlet–triplet gap",
"s": "Two electrons in two distinct orthonormal spatial orbitals $a\\ne b$ (non-relativistic).",
"src": "qz3-q12-triplet-below-singlet#1"
},
{
"id": "L17-017",
"lec": "L17",
"type": "exam",
"level": 3,
"q": "Is the E1 transition $1s2p\\,{}^1P_1\\to1s^2\\,{}^1S_0$ allowed?",
"choices": [
"No: $\\Delta J=1$ is forbidden",
"Yes: $\\Delta S=0$, $\\Delta L=1$, $\\Delta J=1$, parity changes",
"No: it needs $\\Delta S=1$",
"No: it changes the electron configuration",
"Only as M1"
],
"answer": 1,
"why": "All E1 rules are satisfied; a single-electron jump is fine.",
"t": "$1s2s$ configuration of a helium-like ion — first-order exchange splitting · $1s2p\\,{}^1P_1\\to1s^2\\,{}^1S_0$",
"s": "For the configuration $1s2s$ of He ($Z=2$) use hydrogenic orbitals and first-order perturbation theory in $1/r_{12}$.\nThe direct and exchange integrals are $J\\approx0.42\\,E_h$ and $K\\approx0.044\\,E_h$ ($E_h\\approx27$ eV); the energies are $E^{(0)}+J\\pm K$.\nThe one-electron ion He$^+$ ($1s$) has energy $-2E_h$.",
"src": "pe-exam-he-excited#0"
},
{
"id": "L17-018",
"lec": "L17",
"type": "exam",
"level": 3,
"q": "Why is the E1 transition $1s2s\\,{}^3S_1\\to1s^2\\,{}^1S_0$ forbidden?",
"choices": [
"$\\Delta J=1$ is forbidden",
"The final state does not exist",
"It would need $\\Delta L=0$ which E1 forbids, but spin is irrelevant",
"Same parity ($s\\to s$) and $\\Delta S=1$; the triplet is metastable",
"It is allowed, but weak"
],
"answer": 3,
"why": "Both the parity rule ($s\\to s$) and $\\Delta S=1$ forbid it, so (C), which blames $\\Delta L$ alone and calls spin irrelevant, is incomplete. Decay is by M1/two-photon/relativistic mixing, very slow.",
"t": "$1s2s$ configuration of a helium-like ion — first-order exchange splitting · $1s2s\\,{}^3S_1\\to1s^2\\,{}^1S_0$",
"s": "For the configuration $1s2s$ of He ($Z=2$) use hydrogenic orbitals and first-order perturbation theory in $1/r_{12}$.\nThe direct and exchange integrals are $J\\approx0.42\\,E_h$ and $K\\approx0.044\\,E_h$ ($E_h\\approx27$ eV); the energies are $E^{(0)}+J\\pm K$.\nThe one-electron ion He$^+$ ($1s$) has energy $-2E_h$.",
"src": "pe-exam-he-excited#1"
},
{
"id": "L17-019",
"lec": "L17",
"type": "concept",
"level": 2,
"q": "Two non-interacting particles sit in a 1D harmonic trap in the product state $\\psi_0(x_1)\\psi_1(x_2)$. Which statement is correct?",
"choices": [
"It is an eigenstate of $\\Pi$ with eigenvalue $-1$ but not of $P_{12}$",
"It is an eigenstate of both $P_{12}$ and $\\Pi$",
"It is an eigenstate of neither",
"It is an eigenstate of $\\Pi$ with eigenvalue $+1$",
"It is an eigenstate of $P_{12}$ with eigenvalue $-1$ but not of $\\Pi$"
],
"answer": 0,
"why": "$P_{12}$ maps it onto $\\psi_0(x_2)\\psi_1(x_1)$, a different state; $\\psi_n(-x)=(-1)^n\\psi_n(x)$ gives $\\Pi=(-1)^{0+1}=-1$.",
"t": "Symmetry table — exchange and parity eigenvalues · Product state of two oscillator particles",
"s": "$P_{12}$ exchanges the particles (coordinates and spins); $\\Pi$ is the total parity ($\\vb r_i\\to-\\vb r_i$ for all particles).",
"src": "pe-symmetry-table#0"
},
{
"id": "L17-020",
"lec": "L17",
"type": "concept",
"level": 2,
"q": "Which of these hydrogen states is not a parity eigenstate?",
"choices": [
"$\\ket{2p,m=0}$",
"$(\\ket{2s}+\\ket{2p_0})/\\sqrt2$",
"$\\ket{1s}$",
"$\\ket{3d,m=1}$",
"$\\ket{2s}$"
],
"answer": 1,
"why": "Parity is $(-1)^l$; the superposition mixes $+1$ and $-1$ (the Stark eigenstates). The others have definite $l$.",
"t": "Symmetry table — exchange and parity eigenvalues · Parity of hydrogen states",
"s": "$P_{12}$ exchanges the particles (coordinates and spins); $\\Pi$ is the total parity ($\\vb r_i\\to-\\vb r_i$ for all particles).",
"src": "pe-symmetry-table#2"
},
{
"id": "L17-021",
"lec": "L17",
"type": "concept",
"level": 2,
"q": "Which statement about parity is correct?",
"choices": [
"$1s2p\\,{}^1P$ and $1s2p\\,{}^3P$ are both odd; $2p^2$ is even",
"$1s2p\\,{}^1P$ is odd, $1s2p\\,{}^3P$ is even",
"$1s2p$ is even for both, $2p^2$ is odd",
"Both $1s2p$ and $2p^2$ are odd",
"Parity depends on the total spin $S$"
],
"answer": 0,
"why": "$\\Pi=(-1)^{l_1+l_2}$ regardless of spin: $(-1)^{0+1}=-1$ and $(-1)^{1+1}=+1$.",
"t": "Symmetry table — exchange and parity eigenvalues · Parity of $1s2p$ and $2p^2$",
"s": "$P_{12}$ exchanges the particles (coordinates and spins); $\\Pi$ is the total parity ($\\vb r_i\\to-\\vb r_i$ for all particles).",
"src": "pe-symmetry-table#4"
},
{
"id": "L17-022",
"lec": "L17",
"type": "concept",
"level": 2,
"q": "What is the probability density of finding both electrons at the same point in the triplet state?",
"choices": [
"Zero, because the spatial function changes sign when $\\vb r_1\\leftrightarrow\\vb r_2$",
"Equal to the singlet",
"It depends on the nuclear charge",
"Zero only for $r>1$ nm",
"Maximal"
],
"answer": 0,
"why": "An antisymmetric spatial function vanishes at $\\vb r_1=\\vb r_2$. (E) is the singlet tendency; (B) is wrong; (D) and (C) are nonsense.",
"t": "Helium 1s2s — why the triplet is lower · Fermi hole",
"s": "Helium configuration $1s2s$ with orthonormal orbitals: $E_{S,T}=E_0+J\\pm K$ with $J,K>0$ (upper sign: singlet). Experimentally $2\\,{}^3S$ lies $0.8$ eV below $2\\,{}^1S$.",
"src": "q3-exchange-singlet-triplet#2"
},
{
"id": "L17-023",
"lec": "L17",
"type": "concept",
"level": 2,
"q": "Why does helium have no $1s^2$ triplet?",
"choices": [
"The $1s^2$ state is too high in energy",
"The spin–orbit coupling forbids it",
"The electrons repel too strongly",
"The triplet would have the wrong parity",
"The antisymmetric space function needs two different orbitals, but $1s^2$ has only one"
],
"answer": 4,
"why": "With identical orbitals the antisymmetric spatial combination vanishes. (A) is false; (B) and (D) are not the reason; (C) is the argument for $K>0$, not for the exclusion.",
"t": "Helium 1s2s — why the triplet is lower · Why not 1s²?",
"s": "Helium configuration $1s2s$ with orthonormal orbitals: $E_{S,T}=E_0+J\\pm K$ with $J,K>0$ (upper sign: singlet). Experimentally $2\\,{}^3S$ lies $0.8$ eV below $2\\,{}^1S$.",
"src": "q3-exchange-singlet-triplet#3"
},
{
"id": "L17-024",
"lec": "L17",
"type": "concept",
"level": 2,
"q": "Which system contains the triplet states, and why?",
"choices": [
"A: parallel spins repel magnetically, raising the energy",
"B: the spin–spin magnetic interaction attracts parallel spins",
"B: its spatially antisymmetric wavefunction keeps the electrons apart, lowering the energy",
"A: triplets have three times the statistical weight and lie higher",
"B: triplet electrons screen the nucleus more strongly"
],
"answer": 2,
"why": "For the same configuration the triplet lies lower ($J-K$ versus $J+K$), an electrostatic effect of exchange symmetry. Magnetic spin–spin energies are thousands of times smaller.",
"t": "Singlet and triplet helium · Which system is which?",
"s": "Lowest singly excited levels of helium, sorted into two systems A and B.",
"src": "fig-he-levels#0",
"fig": [
{
"f": "quiz_c_he_levels.svg",
"w": 343,
"h": 343
}
]
},
{
"id": "L17-025",
"lec": "L17",
"type": "concept",
"level": 2,
"q": "What is the exchange integral $K$ of the $1s2s$ configuration?",
"choices": [
"0.2 eV",
"0.4 eV",
"0.8 eV",
"1.6 eV",
"4 eV"
],
"answer": 1,
"why": "The two $1s2s$ levels differ by $2K\\approx4.77-3.97=0.8$ eV, so $K\\approx0.4$ eV. 0.8 eV forgets the factor 2.",
"t": "Singlet and triplet helium · Read the exchange integral",
"s": "Lowest singly excited levels of helium, sorted into two systems A and B.",
"src": "fig-he-levels#1",
"fig": [
{
"f": "quiz_c_he_levels.svg",
"w": 343,
"h": 343
}
]
},
{
"id": "L17-026",
"lec": "L17",
"type": "concept",
"level": 2,
"q": "Why is the A–B splitting smaller for $1s2p$ than for $1s2s$?",
"choices": [
"The $2p$ electron has a larger spin",
"$K$ vanishes exactly for $\\ell\\ne0$",
"The $2p$ level has a smaller direct integral, which cancels $K$",
"Spin–orbit coupling reduces the gap",
"The $2p$ orbital overlaps less with $1s$, so $K$ is smaller"
],
"answer": 4,
"why": "$K=\\iint\\phi_{1s}^*\\phi_{n\\ell}(1)\\,r_{12}^{-1}\\,\\phi_{n\\ell}^*\\phi_{1s}(2)$ needs overlap; $p$ orbitals avoid the nucleus where $1s$ lives. $J$ shifts both systems equally.",
"t": "Singlet and triplet helium · Smaller for 1s2p",
"s": "Lowest singly excited levels of helium, sorted into two systems A and B.",
"src": "fig-he-levels#2",
"fig": [
{
"f": "quiz_c_he_levels.svg",
"w": 343,
"h": 343
}
]
},
{
"id": "L17-027",
"lec": "L17",
"type": "concept",
"level": 2,
"q": "Which excited level shown is the most long-lived?",
"choices": [
"$1s2s$ of system A",
"$1s2p$ of system B",
"$1s2s$ of system B",
"$1s2p$ of system A",
"$1s3s$ of system B"
],
"answer": 2,
"why": "$2\\,{}^3S_1\\to1\\,{}^1S_0$ needs a spin flip and is $0\\to0$ in $L$: lifetime of hours. $2\\,{}^1S$ decays by two photons in about 20 ms; the others have E1 channels.",
"t": "Singlet and triplet helium · Longest-lived level",
"s": "Lowest singly excited levels of helium, sorted into two systems A and B.",
"src": "fig-he-levels#3",
"fig": [
{
"f": "quiz_c_he_levels.svg",
"w": 343,
"h": 343
}
]
},
{
"id": "L18-001",
"lec": "L18",
"type": "calc",
"level": 1,
"q": "What justifies treating the electrons first, at fixed nuclei?",
"choices": [
"The nuclei carry no charge",
"The electron–electron repulsion is negligible",
"The nuclear kinetic energy is exactly zero",
"The electrons are much lighter ($m/M\\le1/1836$), so they follow the nuclei adiabatically",
"The electronic energies are much smaller than the vibrational ones"
],
"answer": 3,
"why": "The mass ratio gives $E_{\\rm el}:E_{\\rm vib}:E_{\\rm rot}\\approx1:(m/M)^{1/2}:m/M$. (A) and (B) are false; (C) is false, the nuclei move slowly but not at rest; (E) has the opposite ordering.",
"t": "The Born–Oppenheimer procedure · Why can it be separated?",
"s": "You want the vibrational spectrum of a diatomic molecule starting from the full Hamiltonian of nuclei and electrons.",
"src": "mol-bo-order#0"
},
{
"id": "L18-002",
"lec": "L18",
"type": "calc",
"level": 1,
"q": "Roughly how do electronic, vibrational and rotational energies scale with the mass ratio $m/M$?",
"choices": [
"$1:(m/M):(m/M)^{1/2}$",
"$1:(m/M)^{1/2}:(m/M)$",
"$1:(m/M)^{2}:(m/M)$",
"$(m/M)^{1/2}:1:(m/M)$",
"$1:(m/M)^{1/2}:(m/M)^{1/2}$"
],
"answer": 1,
"why": "Vibration $\\hbar\\omega\\propto\\mu^{-1/2}$, rotation $B\\propto\\mu^{-1}$. (A) swaps the last two; (C) squares vibration; (D) puts vibration above the electrons; (E) forgets the $\\mu^{-1}$ of rotation.",
"t": "The Born–Oppenheimer procedure · Energy scales",
"s": "You want the vibrational spectrum of a diatomic molecule starting from the full Hamiltonian of nuclei and electrons.",
"src": "mol-bo-order#3"
},
{
"id": "L18-003",
"lec": "L18",
"type": "concept",
"level": 1,
"q": "Which label belongs to an orbital with four lobes, with one nodal plane containing the axis and one at the midpoint?",
"choices": [
"$\\delta_u$",
"$\\pi_g$",
"$\\sigma_u$",
"$\\pi_u$",
"$\\sigma_g$"
],
"answer": 1,
"why": "One axial nodal plane gives $\\pi$; the product $yz$ is even under inversion, so $g$. (D) has the opposite parity; (A) would need two axial planes.",
"t": "Term symbols of molecular orbitals · Four lobes",
"s": "Orbitals of a homonuclear diatomic (axis $z$, nuclei at $\\pm z$), each holding one electron.",
"src": "mol-term-symbols#2"
},
{
"id": "L18-004",
"lec": "L18",
"type": "quiz",
"level": 1,
"q": "Why is the symmetric combination of two hydrogen $1s$ orbitals energetically favoured over the antisymmetric one?",
"choices": [
"Constructive interference enhances the density between the nuclei and avoids an extra node",
"The symmetric state has a smaller internuclear Coulomb repulsion at fixed separation",
"The symmetric combination attracts to both nuclei, the antisymmetric one does not",
"The antisymmetric state is unfavourable because of the Pauli principle",
"The symmetric combination is more localised around the individual nuclei"
],
"answer": 0,
"why": "The internuclear repulsion is the same at fixed $R$. The antisymmetric state also attracts to both nuclei but has a nodal plane between them (higher kinetic energy, less density in the bond region). Only one electron is present, so Pauli plays no role.",
"t": "Christmas quiz · Q14 — bonding orbital of $\\mathrm{H}_2^+$ · Why is the symmetric combination favoured?",
"s": "$\\mathrm{H}_2^+$ with the LCAO orbitals $\\sigma_g\\propto\\phi_A+\\phi_B$ and $\\sigma_u\\propto\\phi_A-\\phi_B$.",
"src": "qz3-q14-h2plus-bonding#0"
},
{
"id": "L18-005",
"lec": "L18",
"type": "quiz",
"level": 1,
"q": "What is the parity of the orbital drawn as curve 1 under inversion through the midpoint?",
"choices": [
"Odd (ungerade)",
"Even only for $R\\to\\infty$",
"Neither: the two nuclei break parity",
"Even (gerade)",
"Depends on the sign convention of $\\phi_A$"
],
"answer": 3,
"why": "Inversion exchanges $A$ and $B$ and $\\phi_A\\leftrightarrow\\phi_B$ for $1s$ orbitals, so the sum is even ($g$) and the difference odd ($u$). The homonuclear molecule has an inversion centre.",
"t": "Christmas quiz · Q14 — bonding orbital of $\\mathrm{H}_2^+$ · Parity",
"s": "$\\mathrm{H}_2^+$ with the LCAO orbitals $\\sigma_g\\propto\\phi_A+\\phi_B$ and $\\sigma_u\\propto\\phi_A-\\phi_B$.",
"src": "qz3-q14-h2plus-bonding#2",
"fig": [
{
"f": "quiz_c_h2plus_orbitals.svg",
"w": 343,
"h": 219
}
]
},
{
"id": "L18-006",
"lec": "L18",
"type": "quiz",
"level": 1,
"q": "In the united-atom limit $R\\to0$ ($\\mathrm{H}_2^+\\to\\mathrm{He}^+$), the antibonding $\\sigma_u$ from $1s$ correlates with which orbital?",
"choices": [
"$2p\\sigma$ ($2p_z$, one nodal plane)",
"$1s$",
"$2s$",
"$2p_x$",
"$3d$"
],
"answer": 0,
"why": "$\\sigma_g(1s)\\to1s$; the odd $\\sigma_u(1s)$ must go to an odd united-atom state with $m=0$: the lowest is $2p_z$. $2s$ is even and $2p_x$ has $m=\\pm1$ ($\\pi$).",
"t": "Christmas quiz · Q14 — bonding orbital of $\\mathrm{H}_2^+$ · United-atom limit",
"s": "$\\mathrm{H}_2^+$ with the LCAO orbitals $\\sigma_g\\propto\\phi_A+\\phi_B$ and $\\sigma_u\\propto\\phi_A-\\phi_B$.",
"src": "qz3-q14-h2plus-bonding#3"
},
{
"id": "L18-007",
"lec": "L18",
"type": "quiz",
"level": 1,
"q": "What happens when $|E_a-E_b|\\gg|W|$?",
"choices": [
"They acquire definite $g$ and $u$ symmetry",
"They become equal-weight symmetric and antisymmetric superpositions",
"The bonding–antibonding separation tends to zero",
"The eigenstates become increasingly localised on single atoms",
"Both orbitals become localised on the atom with the lower energy"
],
"answer": 3,
"why": "Mixing angle $\\tan2\\theta=2W/(E_a-E_b)\\to0$: each eigenstate is almost a pure atomic orbital. The splitting tends to $|E_a-E_b|$, not zero. $g/u$ symmetry exists only if the molecule has an inversion centre (the equal-weight case $E_a=E_b$).",
"t": "Christmas quiz · Q15 — two-orbital model, $|E_a-E_b|\\gg|W|$ · Large energy difference",
"s": "Two orthonormal orbitals with energies $E_a,E_b$ and coupling $W$: $H=\\begin{pmatrix}E_a&W\\\\W&E_b\\end{pmatrix}$.",
"src": "qz3-q15-heteronuclear-localisation#0"
},
{
"id": "L18-008",
"lec": "L18",
"type": "quiz",
"level": 1,
"q": "What are the eigenstates for $|E_a-E_b|\\ll|W|$?",
"choices": [
"Pure atomic orbitals",
"Equal-weight superpositions $(\\phi_a\\pm\\phi_b)/\\sqrt2$ with splitting $\\approx2|W|$",
"Localised on the atom with the lower energy",
"Equal-weight superpositions with splitting $\\approx|E_a-E_b|$",
"Degenerate"
],
"answer": 1,
"why": "For $E_a=E_b$ the matrix is $W\\sigma_x$ with eigenvalues $\\pm W$ and equal-weight states: this is the homonuclear case. The splitting $\\sqrt{(E_a-E_b)^2+4W^2}\\to2|W|$.",
"t": "Christmas quiz · Q15 — two-orbital model, $|E_a-E_b|\\gg|W|$ · Opposite limit",
"s": "Two orthonormal orbitals with energies $E_a,E_b$ and coupling $W$: $H=\\begin{pmatrix}E_a&W\\\\W&E_b\\end{pmatrix}$.",
"src": "qz3-q15-heteronuclear-localisation#1"
},
{
"id": "L18-009",
"lec": "L18",
"type": "quiz",
"level": 1,
"q": "Read the figure at $E_a-E_b=10|W|$. What is the energy gap between the two eigenstates?",
"choices": [
"About $|W|$",
"About $10|W|$",
"About $20|W|$",
"About $4|W|$",
"About $2|W|$"
],
"answer": 1,
"why": "$\\sqrt{(10W)^2+4W^2}=\\sqrt{104}|W|\\approx10.2|W|$: the gap is dominated by the energy difference, and the coupling only adds $\\approx2W^2/|E_a-E_b|=0.2|W|$.",
"t": "Christmas quiz · Q15 — two-orbital model, $|E_a-E_b|\\gg|W|$ · Energy gap",
"s": "Two orthonormal orbitals with energies $E_a,E_b$ and coupling $W$: $H=\\begin{pmatrix}E_a&W\\\\W&E_b\\end{pmatrix}$.",
"src": "qz3-q15-heteronuclear-localisation#2",
"fig": [
{
"f": "quiz_c_two_level.svg",
"w": 343,
"h": 267
}
]
},
{
"id": "L18-010",
"lec": "L18",
"type": "concept",
"level": 1,
"q": "Which term of the full Hamiltonian is absent from the BO electronic Hamiltonian?",
"choices": [
"The nuclear repulsion $e^2/4\\pi\\epsilon_0R$",
"The electronic kinetic energy",
"The kinetic energies of the two nuclei",
"The electron–nucleus attraction",
"The spin–orbit coupling"
],
"answer": 2,
"why": "The nuclear kinetic energies are dropped ($R$ becomes a parameter); the nuclear repulsion $+e^2/R$ is kept. (A), (B) and (D) are in the formula; (E) is a relativistic correction, never part of $H$ here.",
"t": "Born–Oppenheimer Hamiltonian of HD$^+$ · Which term is missing?",
"s": "The BO electronic Hamiltonian of H$_2^+$ at fixed internuclear distance $R$ is\n$H=-\\frac{\\hbar^2}{2m}\\nabla^2-\\frac{e^2}{4\\pi\\epsilon_0}\\left(\\frac1{r_A}+\\frac1{r_B}-\\frac1R\\right)$.\nConsider HD$^+$ (proton plus deuteron plus one electron) in the same approximation.",
"src": "s10-bo-hamiltonian#0"
},
{
"id": "L18-011",
"lec": "L18",
"type": "calc",
"level": 2,
"q": "Which expression gives the energies $E_{g,u}$?",
"choices": [
"$E_{g,u}=E_{AA}\\pm E_{AB}$",
"$E_{g,u}=(E_{AA}\\mp E_{AB})/(1\\mp S)$",
"$E_{g,u}=(E_{AA}\\pm E_{AB})/(1\\pm S)$",
"$E_{g,u}=(E_{AA}\\pm E_{AB})/\\sqrt{1\\pm S}$",
"$E_{g,u}=(E_{AA}\\pm E_{AB})/(1\\mp S)$"
],
"answer": 2,
"why": "$\\bra\\psi H\\ket\\psi=(2E_{AA}\\pm2E_{AB})/(2\\pm2S)$. (A) neglects the norm; (B) and (E) pair the wrong signs; (D) forgets the square (the norm appears squared).",
"t": "LCAO normalisation with overlap · Energies",
"s": "Trial function $\\psi=c_A\\phi_A+c_B\\phi_B$ for an electron shared by two identical atoms, $\\phi_{A,B}$ real and normalised, $S=\\int\\phi_A\\phi_B$,\n$E_{AA}=E_{BB}=\\bra{\\phi_A}H\\ket{\\phi_A}$, $E_{AB}=E_{BA}=\\bra{\\phi_A}H\\ket{\\phi_B}$.",
"src": "s10-lcao-normalisation#2"
},
{
"id": "L18-012",
"lec": "L18",
"type": "estimate",
"level": 2,
"q": "What does the $\\sigma_u$ curve say about a H$_2^+$ molecule in the $\\sigma_u$ state?",
"choices": [
"It is bound, with a minimum at the same $R$ as $\\sigma_g$",
"It has a minimum at $R=0$",
"It is bound, but more weakly than $\\sigma_g$",
"It is repulsive and dissociates into H$^+$ + H$^+$",
"It is repulsive, so the molecule dissociates into H(1s) + p"
],
"answer": 4,
"why": "The antibonding orbital has a node between the nuclei, no energy gain, and the curve decreases monotonically towards $-1\\,\\Ry$. (A) and (C) assume a minimum; (D) neglects the electron; (B) is absurd.",
"t": "Binding energy and thermal stability from the curve · The σu curve",
"s": "LCAO potential curves of H$_2^+$ (nuclear repulsion included).\nUse $\\Ry\\approx13.6$ eV and $k_B\\cdot300\\,\\mathrm K\\approx0.026$ eV.",
"src": "s10-binding-stability#2",
"fig": [
{
"f": "quiz_c_h2plus_ry.svg",
"w": 343,
"h": 267
}
]
},
{
"id": "L18-013",
"lec": "L18",
"type": "estimate",
"level": 2,
"q": "Which statement about the LCAO curve is correct?",
"choices": [
"It is a lower bound, so the true minimum is shallower",
"It is exact, since the $1s$ orbitals are exact",
"It is a variational upper bound, so the true minimum is deeper than $-1.13\\,\\Ry$ (true $D_e=2.79$ eV)",
"It is exact at the minimum but wrong at large $R$",
"It is exact at large $R$ and the minimum is wrong, so no bound can be given"
],
"answer": 2,
"why": "The LCAO energy is a variational estimate, always above the exact energy; the true $D_e$ is 2.79 eV. (B) and (D) are false; (A) inverts the variational principle; (E) is only partly true, a bound exists.",
"t": "Binding energy and thermal stability from the curve · Is the LCAO curve accurate?",
"s": "LCAO potential curves of H$_2^+$ (nuclear repulsion included).\nUse $\\Ry\\approx13.6$ eV and $k_B\\cdot300\\,\\mathrm K\\approx0.026$ eV.",
"src": "s10-binding-stability#4",
"fig": [
{
"f": "quiz_c_h2plus_ry.svg",
"w": 343,
"h": 267
}
]
},
{
"id": "L18-014",
"lec": "L18",
"type": "concept",
"level": 2,
"q": "How does a variable effective charge $\\zeta$ in $\\phi_A=\\ee^{-\\zeta r}$ improve the result?",
"choices": [
"It introduces nuclear motion",
"It makes the orbitals more diffuse, increasing the overlap",
"It lets the orbitals contract towards the nuclei in the molecule, lowering the energy",
"It adds a second electron",
"It removes the nuclear repulsion"
],
"answer": 2,
"why": "The optimum $\\zeta\\approx1.24$ at $R_e$ (variational), contracting the orbitals. (B) is the opposite; (D), (A) and (E) have nothing to do with it.",
"t": "Improving the LCAO result · Scaled orbitals",
"s": "The simple LCAO ansatz with fixed hydrogen $1s$ orbitals gives $R_e\\approx2.5a_0$ and $D_e\\approx1.8$ eV, versus $R_e=2.0a_0$ and $D_e=2.79$ eV.",
"src": "s10-improve-lcao#0"
},
{
"id": "L18-015",
"lec": "L18",
"type": "concept",
"level": 2,
"q": "Which admixture describes the polarisation of the atomic orbital by the other proton?",
"choices": [
"Adding a second $1s$ orbital on the same centre",
"Adding $3d$ only",
"Adding $2p_x$ perpendicular to the axis",
"Adding $2p_z$ orbitals along the axis to each $1s$",
"Reducing $S$ to zero"
],
"answer": 3,
"why": "A $1s$+$2p_z$ mixture shifts the charge towards the other nucleus, which is the dipole polarisation. (A) is a radial change; (C) would not distort along the axis; (B) is smaller; (E) does not help.",
"t": "Improving the LCAO result · Polarisation",
"s": "The simple LCAO ansatz with fixed hydrogen $1s$ orbitals gives $R_e\\approx2.5a_0$ and $D_e\\approx1.8$ eV, versus $R_e=2.0a_0$ and $D_e=2.79$ eV.",
"src": "s10-improve-lcao#1"
},
{
"id": "L18-016",
"lec": "L18",
"type": "concept",
"level": 1,
"q": "What happens to the energy splitting between $\\phi_A+\\phi_B$ and $\\phi_A-\\phi_B$ as $R\\to\\infty$?",
"choices": [
"It grows",
"It becomes infinite",
"It oscillates",
"It becomes negative",
"It vanishes, as the overlap vanishes and both tend to the atomic energy"
],
"answer": 4,
"why": "$S,E_{AB}\\to0$. (A) and (B) are the small-$R$ trend; (D) would exchange the order; (C) is false.",
"t": "What makes the bonding combination? · Large R",
"s": "Two identical atoms with orbitals $\\phi_A,\\phi_B$ form the combinations $\\phi_A\\pm\\phi_B$.",
"src": "q3-lcao-bonding#2"
},
{
"id": "L18-017",
"lec": "L18",
"type": "concept",
"level": 2,
"q": "Which curve is the exact ground state, and how can one know?",
"choices": [
"Curve 2: LCAO is variational, so the exact ground state lies above it",
"Curve 3: LCAO is variational, so the exact ground state lies below it",
"Curve 1: the exact state has no bond",
"Curve 2: it has the shallower, more realistic minimum",
"Curve 3: the exact energy is always a lower bound of zero"
],
"answer": 1,
"why": "A trial function gives an upper bound at every $R$: of the two bound curves the lower one (3) is exact. Curve 1 is the antibonding LCAO state.",
"t": "Three potential curves of H$_2^+$ · Which curve is exact?",
"s": "Born–Oppenheimer potential curves of H$_2^+$ (nuclear repulsion included): two from the simple LCAO ansatz and one from an exact solution of the electronic problem.",
"src": "fig-h2plus-curves#0",
"fig": [
{
"f": "quiz_c_h2plus_three.svg",
"w": 343,
"h": 286
}
]
},
{
"id": "L19-001",
"lec": "L19",
"type": "concept",
"level": 2,
"q": "Which excited configuration can be mixed with $\\sigma_g^2$ in the ground-state ($^1\\Sigma_g^+$) CI?",
"choices": [
"$\\sigma_g\\sigma_u$, because it has the lowest excitation energy",
"$\\pi_u^2$, because it is always the lowest",
"$\\sigma_u^2$, because it has the same symmetry $^1\\Sigma_g^+$",
"$\\sigma_g\\sigma_u$, because it is a triplet",
"None, because mixing violates Koopmans' theorem"
],
"answer": 2,
"why": "Only states of the same total symmetry mix. $\\sigma_u^2$ is $^1\\Sigma_g^+$, whereas $\\sigma_g\\sigma_u$ is $u$ (parity), (A) and (D) have the wrong parity; (B) is not the relevant partner here; (E) mixes up two different concepts.",
"t": "Restricted Hartree–Fock for H$_2$ and configuration interaction · Which configuration to add?",
"s": "The restricted HF (RHF) ground state of H$_2$ is $\\Psi_1=\\sigma_g(1)\\sigma_g(2)$. Configuration interaction (CI) adds\n$\\Psi_2=\\sigma_u(1)\\sigma_u(2)$, with $\\sigma_{g,u}=(\\phi_A\\pm\\phi_B)/\\sqrt2$ (neglect $S$).",
"src": "mol2-rhf-ci#1"
},
{
"id": "L19-002",
"lec": "L19",
"type": "concept",
"level": 2,
"q": "What does a bond with $E_a\\ne E_b$ imply for the molecule as a whole?",
"choices": [
"No dipole moment, as in homonuclear molecules",
"A permanent dipole moment, with the negative end at the atom with the lower orbital energy",
"A permanent dipole moment, with the negative end at the atom with the higher orbital energy",
"A magnetic moment",
"No bond, because the two atoms are different"
],
"answer": 1,
"why": "The bonding electrons sit more on the lower-energy (more electronegative) atom, which therefore becomes negative. (A) and (E) are the homonuclear case; (C) inverts the sign; (D) is unrelated.",
"t": "Effective two-state model of a bond · Consequence for the molecule",
"s": "One electron in two orbitals $\\ket a,\\ket b$ with energies $E_a,E_b$ and coupling $W$, $H=\\begin{pmatrix}E_a&W\\\\W&E_b\\end{pmatrix}$, $W<0$ (attractive).",
"src": "mol2-two-state-model#4"
},
{
"id": "L19-003",
"lec": "L19",
"type": "calc",
"level": 1,
"q": "Which statement about He$_2$ and He$_2^+$ is correct?",
"choices": [
"He$_2$ has bond order 0 and is unbound, He$_2^+$ ($\\sigma_g^2\\sigma_u^1$) has bond order 1/2 and exists",
"He$_2$ has bond order 1, He$_2^+$ has bond order 1/2",
"He$_2^+$ has bond order 3/2",
"He$_2$ has bond order 2 because it has four electrons",
"Both have bond order 0 and do not exist"
],
"answer": 0,
"why": "He$_2$: $\\sigma_g^2\\sigma_u^2$ gives $(2-2)/2=0$; He$_2^+$: $(2-1)/2=\\frac12$. (E) forgets He$_2^+$; (B) forgets the antibonding electrons; (D) counts all electrons; (C) mixes up bonding and antibonding.",
"t": "Bond order of H$_2^+$, H$_2$, He$_2$, He$_2^+$ · He$_2$ versus He$_2^+$",
"s": "Fill the orbitals $\\sigma_g1s<\\sigma_u1s$ with the available electrons. Bond order = (bonding electrons − antibonding electrons)/2.",
"src": "mol2-homonuclear-bond-order#2"
},
{
"id": "L19-004",
"lec": "L19",
"type": "concept",
"level": 2,
"q": "Why is O$_2$ paramagnetic?",
"choices": [
"Its closed shell $\\sigma_g^2$ carries orbital angular momentum",
"It has an odd number of electrons",
"The two $\\pi_g^*$ electrons occupy different orbitals with parallel spins (Hund), giving $S=1$",
"The bond is ionic, which gives a dipole moment",
"The two $\\pi_g^*$ electrons sit in the same orbital with opposite spins"
],
"answer": 2,
"why": "Two electrons in the doubly degenerate $\\pi_g^*$ orbital: parallel spins in different orbitals lower the energy, giving the term $^3\\Sigma_g^-$. (A) is false; (B) is false, O$_2$ has 16 electrons; (D) is a dipole, not magnetism; (E) would be diamagnetic.",
"t": "Valence MOs of N$_2$ and O$_2$ · Magnetism of O$_2$",
"s": "Valence orbitals in order of increasing energy (N$_2$): $\\sigma_g2s<\\sigma_u^*2s<\\pi_u2p<\\sigma_g2p<\\pi_g^*2p<\\sigma_u^*2p$.\nN$_2$ has 10 valence electrons, O$_2$ has 12.",
"src": "mol2-n2-o2#3"
},
{
"id": "L19-005",
"lec": "L19",
"type": "concept",
"level": 1,
"q": "Which pair of valence MOs formed from $2p$ orbitals are bonding?",
"choices": [
"$\\sigma_u^*$ and $\\pi_g^*$",
"$\\sigma_g2p$ and $\\sigma_u2p$",
"$\\sigma_g2p$ and $\\pi_g2p$",
"$\\sigma_u2p$ and $\\pi_u2p$",
"$\\sigma_g2p$ and $\\pi_u2p$"
],
"answer": 4,
"why": "The in-phase overlap gives $\\sigma_g$ for $p_z$ and $\\pi_u$ for $p_{x,y}$ (the parity pattern flips for $\\pi$ bonds). (A) are the antibonding ones; (C) and (D) misassign the parity; (B) includes an antibonding orbital.",
"t": "σ/π and g/u labels of 2p combinations · Which are bonding?",
"s": "Diatomic with axis $z$, built from $2p$ orbitals on A and B. The $2p_z$ orbitals point along the axis, $2p_x,2p_y$ are perpendicular.",
"src": "mol2-sigma-pi-labels#1"
},
{
"id": "L19-006",
"lec": "L19",
"type": "concept",
"level": 2,
"q": "What is the hybridisation of the carbons in C$_2$H$_2$ and how many $\\pi$ bonds does the molecule have?",
"choices": [
"$sp^3$, no $\\pi$ bond",
"$sp^2$, one $\\pi$ bond",
"$sp$, two $\\pi$ bonds",
"$sp$, one $\\pi$ bond",
"$sp^2$, two $\\pi$ bonds"
],
"answer": 2,
"why": "Two $sp$ hybrids (180$^\\circ$) per carbon leave two $p$ orbitals for two $\\pi$ bonds. (B) is ethylene; (A) ethane; (D) and (E) have the wrong count.",
"t": "Hybridisation sp, sp$^2$, sp$^3$ · Acetylene",
"s": "A hybrid $sp^n$ orbital has $p$ to $s$ weight ratio $n:1$; two such orbitals are orthogonal when $\\cos\\theta=-1/n$.",
"src": "mol2-hybridisation#3"
},
{
"id": "L19-007",
"lec": "L19",
"type": "exam",
"level": 3,
"q": "Which terms arise from the three configurations?",
"choices": [
"$\\sigma_g^2\\to{}^1\\Sigma_g^+$; $\\sigma_g\\sigma_u\\to{}^1\\Sigma_u^+,{}^3\\Sigma_u^+$; $\\sigma_u^2\\to{}^1\\Sigma_g^+$",
"$\\sigma_g^2\\to{}^1\\Sigma_g^+,{}^3\\Sigma_g^+$; $\\sigma_g\\sigma_u\\to{}^1\\Sigma_u^+$; $\\sigma_u^2\\to{}^1\\Sigma_g^+$",
"$\\sigma_g^2\\to{}^1\\Sigma_g^+$; $\\sigma_g\\sigma_u\\to{}^1\\Sigma_g^+,{}^3\\Sigma_g^+$; $\\sigma_u^2\\to{}^1\\Sigma_u^+$",
"All three give only $^1\\Sigma_g^+$",
"$\\sigma_g^2\\to{}^1\\Sigma_u^+$; $\\sigma_g\\sigma_u\\to{}^3\\Sigma_g^+$; $\\sigma_u^2\\to{}^1\\Sigma_u^+$"
],
"answer": 0,
"why": "Pauli: same orbital means singlet; different orbitals give singlet and triplet; $g\\times u=u$ and $u\\times u=g$. (B) allows a triplet in a doubly occupied orbital; (C) and (E) have wrong parities; (D) misses the open-shell states.",
"t": "H$_2$ configurations from σg and σu · States from the configurations",
"s": "Consider the two lowest orbitals $\\sigma_g$ (bonding) and $\\sigma_u$ (antibonding) of H$_2$ and the configurations\n$\\sigma_g^2$, $\\sigma_g\\sigma_u$ and $\\sigma_u^2$ (all with $\\Lambda=0$).",
"src": "mol2-h2-excited-states#0"
},
{
"id": "L19-008",
"lec": "L19",
"type": "exam",
"level": 3,
"q": "Which of these states can be reached from $X\\,{}^1\\Sigma_g^+$ by one-photon electric-dipole absorption?",
"choices": [
"$\\sigma_u^2$ ($^1\\Sigma_g^+$), because it is a singlet",
"$\\sigma_g\\sigma_u$ $^3\\Sigma_u^+$, because the parity changes",
"None of them",
"$\\sigma_g\\sigma_u$ $^1\\Sigma_u^+$, because the parity changes and the spin is unchanged",
"All, because $\\Lambda=0$ throughout"
],
"answer": 3,
"why": "Dipole transitions need $g\\leftrightarrow u$ and $\\Delta S=0$. (A) fails the parity rule; (B) fails the spin rule; (C) and (E) are false.",
"t": "H$_2$ configurations from σg and σu · Selection rule from the ground state",
"s": "Consider the two lowest orbitals $\\sigma_g$ (bonding) and $\\sigma_u$ (antibonding) of H$_2$ and the configurations\n$\\sigma_g^2$, $\\sigma_g\\sigma_u$ and $\\sigma_u^2$ (all with $\\Lambda=0$).",
"src": "mol2-h2-excited-states#2"
},
{
"id": "L19-009",
"lec": "L19",
"type": "quiz",
"level": 1,
"q": "What is the main problem of this description at very large internuclear separation?",
"choices": [
"The wavefunction remains a spin singlet, while the spins should become uncorrelated",
"The wavefunction retains a finite probability to find both electrons on the same atom",
"The density does not recover the spherical symmetry of the atomic orbitals",
"It violates the Pauli principle because both electrons are in the same orbital",
"The density remains equally distributed over the two atoms, while dissociation requires an asymmetric distribution"
],
"answer": 1,
"why": "$\\sigma_g(1)\\sigma_g(2)\\propto\\phi_A\\phi_A+\\phi_B\\phi_B+\\phi_A\\phi_B+\\phi_B\\phi_A$ contains ionic terms ($\\mathrm{H}^-\\mathrm{H}^+$) with 50 % weight even at $R\\to\\infty$, whereas two neutral H atoms have no ionic part. The Pauli principle is satisfied (opposite spins).",
"t": "Christmas quiz · Q16 — restricted Hartree–Fock for $\\mathrm{H}_2$ · The problem at large $R$",
"s": "Restricted HF for $\\mathrm{H}_2$: both electrons in $\\sigma_g\\propto\\phi_A+\\phi_B$ (spin singlet), no spin-dependent interactions.",
"src": "qz3-q16-rhf-dissociation#0"
},
{
"id": "L19-010",
"lec": "L19",
"type": "quiz",
"level": 1,
"q": "Which spatial wavefunction describes two neutral H atoms at large $R$?",
"choices": [
"$\\phi_A(1)\\phi_A(2)+\\phi_B(1)\\phi_B(2)$",
"$[\\phi_A(1)+\\phi_B(1)][\\phi_A(2)+\\phi_B(2)]$",
"$\\phi_A(1)\\phi_B(2)+\\phi_B(1)\\phi_A(2)$ (Heitler–London)",
"$\\phi_A(1)\\phi_A(2)$",
"$[\\phi_A(1)-\\phi_B(1)][\\phi_A(2)-\\phi_B(2)]$"
],
"answer": 2,
"why": "The Heitler–London function has one electron on each atom (purely covalent). The first option is purely ionic, the second is the restricted HF function (50 % ionic), the others are ionic or in the wrong ($\\sigma_u^2$) configuration.",
"t": "Christmas quiz · Q16 — restricted Hartree–Fock for $\\mathrm{H}_2$ · Correct dissociation",
"s": "Restricted HF for $\\mathrm{H}_2$: both electrons in $\\sigma_g\\propto\\phi_A+\\phi_B$ (spin singlet), no spin-dependent interactions.",
"src": "qz3-q16-rhf-dissociation#2"
},
{
"id": "L19-011",
"lec": "L19",
"type": "quiz",
"level": 1,
"q": "Curve 1 is this restricted HF energy, curve 2 the correct behaviour. How can the wrong dissociation limit be repaired?",
"choices": [
"Use a larger basis set for the same single determinant",
"Add relativistic corrections",
"Mix in the doubly excited configuration $\\sigma_u^2$ with a negative sign (CI)",
"Include spin–orbit coupling",
"Make the orbital $\\sigma_g$ more localised on $A$"
],
"answer": 2,
"why": "$\\sigma_g^2-\\lambda\\sigma_u^2$ with $\\lambda\\to1$ cancels the ionic terms and leaves $\\propto\\phi_A\\phi_B+\\phi_B\\phi_A$ (static correlation). A single determinant, however large the basis, keeps the $50\\%$ ionic part.",
"t": "Christmas quiz · Q16 — restricted Hartree–Fock for $\\mathrm{H}_2$ · How to fix it",
"s": "Restricted HF for $\\mathrm{H}_2$: both electrons in $\\sigma_g\\propto\\phi_A+\\phi_B$ (spin singlet), no spin-dependent interactions.",
"src": "qz3-q16-rhf-dissociation#3",
"fig": [
{
"f": "quiz_c_h2_two.svg",
"w": 343,
"h": 286
}
]
},
{
"id": "L19-012",
"lec": "L19",
"type": "concept",
"level": 2,
"q": "For $E_a=E_b$, how does the electron behave when starting on $a$?",
"choices": [
"It stays on $a$",
"It oscillates completely between $a$ and $b$ with period $h/2|W|$",
"It oscillates with a 4 % amplitude",
"It decays to $b$ irreversibly",
"It oscillates with period $h/|W|$"
],
"answer": 1,
"why": "Splitting $2|W|$ gives the period $h/(2|W|)$ with full transfer. (A) is the large-$\\Delta E$ limit; (C) is the example above; (D) there is no dissipation; (E) forgets the 2.",
"t": "Heteronuclear two-level coupling — how localised? · Resonant case",
"s": "An electron starts on atom $a$ of a heteronuclear molecule: orbital energies differ by $\\Delta E=E_a-E_b$, coupling $W$.",
"src": "q3-heteronuclear-transfer#1"
},
{
"id": "L19-013",
"lec": "L19",
"type": "concept",
"level": 2,
"q": "What is the bonding energy gain for $\\Delta E\\gg|W|$ compared with the resonant case?",
"choices": [
"It is larger, $2|W|$ versus $|W|$",
"It is the same",
"It is smaller, $\\approx W^2/\\Delta E$ instead of $|W|$",
"It is infinite",
"It is larger by $\\Delta E/W$"
],
"answer": 2,
"why": "Second-order shift rather than first-order. (A) has it backwards; (B) is false; (D) and (E) are unphysical.",
"t": "Heteronuclear two-level coupling — how localised? · Energy gain",
"s": "An electron starts on atom $a$ of a heteronuclear molecule: orbital energies differ by $\\Delta E=E_a-E_b$, coupling $W$.",
"src": "q3-heteronuclear-transfer#3"
},
{
"id": "L19-014",
"lec": "L19",
"type": "concept",
"level": 1,
"q": "Which curve is restricted Hartree–Fock, and what gives it away?",
"choices": [
"Curve 1: it does not approach two neutral H atoms",
"Curve 2: it approaches two neutral atoms",
"Curve 3: it is repulsive because HF neglects correlation",
"Curve 1: it has no minimum",
"Curve 2: it is the lowest, as a mean field should be"
],
"answer": 0,
"why": "$\\sigma_g^2$ keeps $50\\%$ ionic terms at large $R$, so curve 1 ends several eV too high. Variationally it lies above CI everywhere.",
"t": "Three curves of H$_2$ · Which is restricted HF?",
"s": "Calculated potential curves of H$_2$ in a minimal basis: restricted Hartree–Fock, configuration interaction (CI), and the lowest triplet state.",
"src": "fig-h2-dissociation#0",
"fig": [
{
"f": "quiz_c_h2_three.svg",
"w": 343,
"h": 286
}
]
},
{
"id": "L19-015",
"lec": "L19",
"type": "concept",
"level": 1,
"q": "Which state is curve 3?",
"choices": [
"$\\sigma_g^2$ with parallel spins, ${}^3\\Sigma_g^+$",
"$\\sigma_u^2$, ${}^1\\Sigma_g^+$",
"$\\sigma_g\\sigma_u$ with parallel spins, ${}^3\\Sigma_u^+$",
"$\\sigma_g\\sigma_u$ singlet, ${}^1\\Sigma_u^+$",
"The ionic state H$^+$H$^-$"
],
"answer": 2,
"why": "The lowest triplet is $\\sigma_g\\sigma_u$: one bonding and one antibonding electron, repulsive, ending in two neutral atoms. $\\sigma_g^2$ cannot have parallel spins (Pauli).",
"t": "Three curves of H$_2$ · The repulsive curve",
"s": "Calculated potential curves of H$_2$ in a minimal basis: restricted Hartree–Fock, configuration interaction (CI), and the lowest triplet state.",
"src": "fig-h2-dissociation#1",
"fig": [
{
"f": "quiz_c_h2_three.svg",
"w": 343,
"h": 286
}
]
},
{
"id": "L19-016",
"lec": "L19",
"type": "concept",
"level": 1,
"q": "Why do curves 1 and 2 nearly coincide near the minimum but not at large $R$?",
"choices": [
"$\\sigma_u^2$ is far above $\\sigma_g^2$ near $R_e$ (weak mixing) and becomes degenerate with it at large $R$",
"The electrons stop repelling each other near $R_e$",
"The overlap vanishes near $R_e$",
"$\\sigma_u^2$ has the wrong symmetry near $R_e$ only",
"CI includes the nuclear motion only at large $R$"
],
"answer": 0,
"why": "Mixing is governed by coupling over energy gap. The gap $\\sigma_u^2-\\sigma_g^2$ closes as $R$ grows, giving a 50:50 mixture that cancels the ionic terms.",
"t": "Three curves of H$_2$ · Where CI matters",
"s": "Calculated potential curves of H$_2$ in a minimal basis: restricted Hartree–Fock, configuration interaction (CI), and the lowest triplet state.",
"src": "fig-h2-dissociation#2",
"fig": [
{
"f": "quiz_c_h2_three.svg",
"w": 343,
"h": 286
}
]
},
{
"id": "L19-017",
"lec": "L19",
"type": "concept",
"level": 2,
"q": "Which panel is O$_2$ (6 valence electrons per atom)?",
"choices": [
"Panel ii",
"Panel iii",
"Panel iv",
"None of the panels",
"Panel i"
],
"answer": 4,
"why": "O$_2$ has 12 valence electrons: panel i. Panel ii has 10 (N$_2$), iii has 14 (F$_2$), iv has 6 (B$_2$).",
"t": "Molecular-orbital fillings · Which is O2?",
"s": "Valence molecular orbitals of four homonuclear diatomics of the second period (orbital order kept the same in all panels). Each arrow is one electron.",
"src": "fig-mo-diagrams#0",
"fig": [
{
"f": "quiz_c_mo_diagrams.svg",
"w": 343,
"h": 478
}
]
},
{
"id": "L19-018",
"lec": "L19",
"type": "concept",
"level": 2,
"q": "Which panels are paramagnetic?",
"choices": [
"Only i",
"i and iv",
"ii and iii",
"Only iv",
"iii and i"
],
"answer": 1,
"why": "Unpaired electrons remain where a degenerate $\\pi$ level is half filled (Hund): panels i and iv. In ii and iii all spins are paired.",
"t": "Molecular-orbital fillings · Paramagnetic ones",
"s": "Valence molecular orbitals of four homonuclear diatomics of the second period (orbital order kept the same in all panels). Each arrow is one electron.",
"src": "fig-mo-diagrams#1",
"fig": [
{
"f": "quiz_c_mo_diagrams.svg",
"w": 343,
"h": 478
}
]
},
{
"id": "L19-019",
"lec": "L19",
"type": "concept",
"level": 2,
"q": "What is the largest bond order among the four panels?",
"choices": [
"1",
"1.5",
"2",
"3",
"4"
],
"answer": 3,
"why": "Panel ii: (8 bonding $-$ 2 antibonding)/2 $=3$, the triple bond. i has 2, iii and iv have 1.",
"t": "Molecular-orbital fillings · Highest bond order",
"s": "Valence molecular orbitals of four homonuclear diatomics of the second period (orbital order kept the same in all panels). Each arrow is one electron.",
"src": "fig-mo-diagrams#2",
"fig": [
{
"f": "quiz_c_mo_diagrams.svg",
"w": 343,
"h": 478
}
]
},
{
"id": "L19-020",
"lec": "L19",
"type": "concept",
"level": 2,
"q": "In which of the panels i, ii and iv does removing the highest electron shorten the bond?",
"choices": [
"Panel ii, because the electron leaves a bonding orbital",
"Panel iv, because the electron leaves a bonding orbital",
"All panels, since the positive charge pulls the atoms together",
"Panel i, because the electron leaves an antibonding orbital",
"Panel i, because the electron leaves a bonding orbital"
],
"answer": 3,
"why": "In i (also iii) the top electron sits in $\\pi_g^*$: removing it raises the bond order. In ii and iv it comes from a bonding orbital, which weakens the bond.",
"t": "Molecular-orbital fillings · Ionise the molecule",
"s": "Valence molecular orbitals of four homonuclear diatomics of the second period (orbital order kept the same in all panels). Each arrow is one electron.",
"src": "fig-mo-diagrams#3",
"fig": [
{
"f": "quiz_c_mo_diagrams.svg",
"w": 343,
"h": 478
}
]
},
{
"id": "L19-021",
"lec": "L19",
"type": "concept",
"level": 1,
"q": "In which panel can the molecular orbitals be labelled $g$ and $u$?",
"choices": [
"Only panel iii",
"Panels i and ii",
"All panels",
"Only panel i",
"None"
],
"answer": 3,
"why": "$g/u$ needs inversion symmetry, i.e. identical atoms with $E_a=E_b$. Unequal levels break it.",
"t": "From covalent to ionic · g and u labels",
"s": "Two-orbital model with the same coupling $W$ in all panels: atomic levels a and b (thin), molecular levels (thick). Two electrons form the bond.",
"src": "fig-mo-hetero#0",
"fig": [
{
"f": "quiz_c_hetero.svg",
"w": 343,
"h": 305
}
]
},
{
"id": "L19-022",
"lec": "L19",
"type": "concept",
"level": 1,
"q": "In panel iii, where does the bonding pair sit?",
"choices": [
"Almost entirely on atom b",
"Almost entirely on atom a",
"Equally on both atoms",
"Between the atoms, equally shared",
"One electron on each atom"
],
"answer": 1,
"why": "The lower molecular level lies close to level a, so it is nearly the orbital $\\phi_a$: the bond is ionic, a$^-$b$^+$.",
"t": "From covalent to ionic · Where are the electrons?",
"s": "Two-orbital model with the same coupling $W$ in all panels: atomic levels a and b (thin), molecular levels (thick). Two electrons form the bond.",
"src": "fig-mo-hetero#1",
"fig": [
{
"f": "quiz_c_hetero.svg",
"w": 343,
"h": 305
}
]
},
{
"id": "L19-023",
"lec": "L19",
"type": "concept",
"level": 1,
"q": "In which panel does the coupling lower the occupied level the most below level a?",
"choices": [
"Panel iii",
"Panel ii",
"All the same, since $W$ is the same",
"Panel iii, since its total splitting is largest",
"Panel i"
],
"answer": 4,
"why": "The lowering is $\\abs W$ for equal levels but only $\\approx W^2/(E_b-E_a)$ for distant ones. The large splitting in iii is mostly the atomic energy difference.",
"t": "From covalent to ionic · Gain from coupling",
"s": "Two-orbital model with the same coupling $W$ in all panels: atomic levels a and b (thin), molecular levels (thick). Two electrons form the bond.",
"src": "fig-mo-hetero#2",
"fig": [
{
"f": "quiz_c_hetero.svg",
"w": 343,
"h": 305
}
]
},
{
"id": "L20-001",
"lec": "L20",
"type": "concept",
"level": 2,
"q": "Why does O$_2$ show no one-photon pure rotational absorption?",
"choices": [
"Its rotational levels are too closely spaced to be resolved",
"It is a triplet molecule, so spin forbids the transition",
"Its $J$ levels are all degenerate",
"Only odd $J$ exist because of the nuclear-spin statistics, so $\\Delta J=1$ is impossible",
"It is homonuclear and has no permanent dipole moment"
],
"answer": 4,
"why": "By symmetry a homonuclear molecule has no dipole, so there is nothing for the microwave field to act on (it is also IR-inactive for the same reason). (A) is not the reason; (B) misuses the spin; (C) is false, $E=BJ(J+1)$; (D) is real for $^{16}$O$_2$ (only odd $J$) but then $\\Delta J=\\pm2$ lines would still be allowed if there were a dipole.",
"t": "Molecule YES/NO block (exam style) · Rotational spectrum of O$_2$",
"s": "Typical final-exam concept questions on diatomic molecules (isotopes, selection rules, binding energies). One minute each.",
"src": "mol-yesno-block#4"
},
{
"id": "L20-002",
"lec": "L20",
"type": "concept",
"level": 2,
"q": "Why is there no line $P_0$ in the $v=0\\to1$ absorption band of a $^1\\Sigma$ molecule?",
"choices": [
"It would be the forbidden $\\Delta J=0$ transition",
"It would start from $J=0$ and require $J=-1$ in the upper level",
"It coincides with $R_0$",
"It is suppressed because $J=0$ is not thermally populated",
"It would violate the vibrational selection rule $\\Delta v=\\pm1$"
],
"answer": 1,
"why": "$P_J$ means $J\\to J-1$, so $P_0$ would need $J=-1$. (A) describes the missing band centre ($Q$ branch); (C) is false, $R_0$ lies above the centre; (D) is wrong, $J=0$ is populated; (E) is satisfied by the whole band.",
"t": "Molecule YES/NO block (exam style) · A line P0?",
"s": "Typical final-exam concept questions on diatomic molecules (isotopes, selection rules, binding energies). One minute each.",
"src": "mol-yesno-block#5"
},
{
"id": "L20-003",
"lec": "L20",
"type": "concept",
"level": 2,
"q": "Why is $D_0$ of D$_2$ larger than $D_0$ of H$_2$ although both have the same $D_e$?",
"choices": [
"The heavier D$_2$ has a smaller zero-point energy $\\hbar\\omega/2$, so it starts closer to the bottom",
"The D$_2$ potential is deeper",
"The D$_2$ bond is shorter",
"D$_2$ has fewer rotational levels",
"D$_2$ has a larger reduced mass, so its electrons are bound more strongly"
],
"answer": 0,
"why": "$D_0=D_e-\\hbar\\omega/2$ and $\\omega\\propto\\mu^{-1/2}$ is smaller for D$_2$. (B), (C) and (E) change the BO curve, which is mass independent; (D) is irrelevant for the binding energy.",
"t": "Molecule YES/NO block (exam style) · Binding energy $D_0$ of H$_2$ versus D$_2$",
"s": "Typical final-exam concept questions on diatomic molecules (isotopes, selection rules, binding energies). One minute each.",
"src": "mol-yesno-block#6"
},
{
"id": "L20-004",
"lec": "L20",
"type": "calc",
"level": 1,
"q": "How is the line spacing of a rigid rotor related to the bond length?",
"choices": [
"$\\Delta\\tilde\\nu=\\tilde B/2$ with $\\tilde B=h/(8\\pi^2c\\mu R^2)$",
"$\\Delta\\tilde\\nu=\\tilde B$ with $\\tilde B=h/(8\\pi^2c\\,m_{\\rm H}R^2)$",
"$\\Delta\\tilde\\nu=4\\tilde B$ with $\\tilde B=h/(8\\pi^2c\\mu R^2)$",
"$\\Delta\\tilde\\nu=2\\tilde B$ with $\\tilde B=h/(8\\pi^2c\\,(m_{\\rm H}+m_{\\rm Cl})R^2)$",
"$\\Delta\\tilde\\nu=2\\tilde B$ with $\\tilde B=h/(8\\pi^2c\\mu R^2)$ and the reduced mass $\\mu$"
],
"answer": 4,
"why": "$E_{J+1}-E_J=2B(J+1)$, so neighbouring lines are $2B$ apart, and the rotor uses $\\Theta=\\mu R^2$. (A) and (B) have the wrong factor (and (B) the wrong mass); (D) uses the total mass; (C) is the gap at the band centre, not the line spacing.",
"t": "Bond length from a rotational line spacing · Which formula?",
"s": "Part of the pure rotational absorption spectrum of H$^{35}$Cl.\nUse $\\tilde B\\approx 17\\ \\mathrm{cm^{-1}}/(\\mu[\\mathrm u]\\,R^2[\\text{Å}^2])$ with the reduced mass $\\mu$.",
"src": "mol-bondlength-hcl#0",
"fig": [
{
"f": "quiz_c_rot_hcl.svg",
"w": 343,
"h": 219
}
]
},
{
"id": "L20-005",
"lec": "L20",
"type": "calc",
"level": 2,
"q": "Which statement is correct for D$^{35}$Cl compared with H$^{35}$Cl?",
"choices": [
"$R_e$ shrinks and $D_e$ grows, because D is heavier",
"$\\tilde B\\propto\\mu^{-1/2}$ and $\\tilde\\omega\\propto\\mu^{-1}$",
"$R_e$ and $D_e$ are unchanged, $\\tilde B\\propto\\mu^{-1}$ and $\\tilde\\omega\\propto\\mu^{-1/2}$",
"$R_e$ unchanged, $D_e$ grows because of the lower zero-point energy",
"$\\tilde B$ and $\\tilde\\omega$ are both unchanged, only $D_0$ changes"
],
"answer": 2,
"why": "The BO potential is independent of nuclear mass, $B=\\hbar^2/2\\mu R_e^2h c$, $\\omega=\\sqrt{k/\\mu}$. (A) and (D) change the curve; (B) swaps the powers; (E) forgets that $\\mu$ enters $B$ and $\\omega$.",
"t": "Isotope scaling HCl → DCl · What changes?",
"s": "H$^{35}$Cl has $\\tilde B\\approx10.6\\ \\mathrm{cm^{-1}}$ and $\\tilde\\omega_e\\approx3000\\ \\mathrm{cm^{-1}}$. Replace H by D (same electronic potential);\nthe reduced mass doubles, $\\mu_{\\rm DCl}\\approx2\\mu_{\\rm HCl}$. Use $1\\ \\mathrm{meV}\\approx8\\ \\mathrm{cm^{-1}}$.",
"src": "mol-isotope-dcl#0"
},
{
"id": "L20-006",
"lec": "L20",
"type": "estimate",
"level": 2,
"q": "In a Morse well with the same $\\omega$ but a twice larger $D_e$, how does the number of bound levels change?",
"choices": [
"It is halved",
"It is unchanged",
"It increases by $\\sqrt2$",
"It doubles",
"It increases by 4"
],
"answer": 3,
"why": "$v_{\\max}\\approx2D_e/\\hbar\\omega$ is linear in $D_e$. (C) uses a square root, (E) a square, (B) ignores the depth.",
"t": "How many vibrational levels? · Deeper well",
"s": "A diatomic molecule has dissociation energy $D_e\\approx4.5$ eV and vibrational wavenumber $\\tilde\\omega\\approx4400\\ \\mathrm{cm^{-1}}$\n($\\approx0.55$ eV) near the minimum (H$_2$-like).",
"src": "mol-nlevels-estimate#3"
},
{
"id": "L20-007",
"lec": "L20",
"type": "debug",
"level": 2,
"q": "Why can HD populate both even and odd $J$ in thermal equilibrium, unlike H$_2$?",
"choices": [
"HD is polar, so the dipole connects all $J$",
"HD has a smaller rotational constant",
"HD has a larger reduced mass",
"HD has no exchange symmetry, because the two nuclei are distinguishable",
"HD has zero nuclear spin"
],
"answer": 3,
"why": "Without identical nuclei there is no requirement of exchange symmetry linking nuclear spin and $J$. (A) concerns the transitions, not the populations; (C) and (B) change the spacing only; (E) is false (the proton has $I=1/2$, the deuteron $I=1$).",
"t": "Spot the error — HD populations · Why no ortho/para restriction?",
"s": "Find the temperature at which the levels $J=0$ and $J=1$ of HD are equally populated ($\\tilde B_{\\rm H_2}=60.9\\ \\mathrm{cm^{-1}}$, $k_B\\approx0.7\\ \\mathrm{cm^{-1}/K}$, $\\ln3\\approx1.1$).\nOne line of the solution below is wrong.\n1. HD is heteronuclear, so there is no ortho/para restriction, $N_J\\propto(2J+1)\\,\\ee^{-BJ(J+1)/k_BT}$.\n2. $\\mu_{\\rm HD}=\\frac23m_p$ and $\\mu_{\\rm H_2}=\\frac12m_p$, so $\\tilde B_{\\rm HD}=60.9\\cdot\\frac34=45.7\\ \\mathrm{cm^{-1}}$.\n3. The level energies are $E_0=0$ and $E_1=B$, hence $\\Delta E=\\tilde B=45.7\\ \\mathrm{cm^{-1}}$.\n4. Equal populations need $3\\,\\ee^{-\\Delta E/k_BT}=1$, so $T=\\Delta E/(k_B\\ln3)$.\n5. $T=45.7/(0.7\\cdot1.1)\\approx60$ K.",
"src": "mol-spot-hd-temperature#3"
},
{
"id": "L20-008",
"lec": "L20",
"type": "exam",
"level": 3,
"q": "How do you read the band?",
"choices": [
"$R$ lines are $J\\to J-1$ with spacing $\\tilde B$",
"$R_J$ at $\\tilde\\nu_0+2\\tilde B(J+1)$ and $P_J$ at $\\tilde\\nu_0-2\\tilde BJ$, with a gap $4\\tilde B$ at the centre",
"$P$ and $R$ lines both lie above $\\tilde\\nu_0$",
"$R_J$ at $\\tilde\\nu_0+\\tilde B(J+1)$ and $P_J$ at $\\tilde\\nu_0-\\tilde BJ$, with a gap $2\\tilde B$ at the centre",
"$R_J$ at $\\tilde\\nu_0+2\\tilde BJ$ and $P_J$ at $\\tilde\\nu_0-2\\tilde BJ$, with no gap"
],
"answer": 1,
"why": "$R_0-P_1=4\\tilde B$, centred on $\\tilde\\nu_0$, and the lines are $2\\tilde B$ apart. (A) swaps the direction of $J$; (C) ignores that $P$ means lower frequency; (D) misses the factor 2 from $J(J+1)$; (E) would put a line at $\\tilde\\nu_0$.",
"t": "Ro-vibrational spectrum of HCl · Assign the lines",
"s": "Central part of the $v=0\\to1$ absorption band of H$^{35}$Cl (gas, 300 K); the dashed line marks the band centre $\\tilde\\nu_0\\approx2890\\ \\mathrm{cm^{-1}}$.\nModel: $E(v,J)=\\hbar\\omega(v+\\frac12)+BJ(J+1)$, same $B$ in both levels. $\\mu\\approx1$ u $\\approx1.7\\times10^{-27}$ kg,\n$c=3\\times10^{10}\\ \\mathrm{cm/s}$, $\\tilde B\\approx17\\ \\mathrm{cm^{-1}}/(\\mu[\\mathrm u]R^2[\\text{Å}^2])$, $k_BT(300\\,\\mathrm K)\\approx210\\ \\mathrm{cm^{-1}}$.",
"src": "mol-exam-hcl-spectrum#0",
"fig": [
{
"f": "quiz_c_hcl_band.svg",
"w": 343,
"h": 219
}
]
},
{
"id": "L20-009",
"lec": "L20",
"type": "exam",
"level": 3,
"q": "Why is there no absorption at $\\tilde\\nu_0$ itself?",
"choices": [
"HCl has no dipole moment",
"Because $\\hbar\\omega=0$",
"It is hidden by the $P_1$ and $R_0$ lines",
"Because the $J=0$ level is not populated",
"The $\\Delta J=0$ transition cannot occur for a ${}^1\\Sigma$ molecule, since the photon needs one unit of angular momentum"
],
"answer": 4,
"why": "The photon carries angular momentum 1 and the $\\Lambda=0$ electron cloud cannot compensate, so $\\Delta J=\\pm1$ only. (A) is false, HCl is polar; (B) is nonsense; (D) $J=0$ is populated; (C) the gap is 40 cm$^{-1}$ wide.",
"t": "Ro-vibrational spectrum of HCl · Why is the centre line missing?",
"s": "Central part of the $v=0\\to1$ absorption band of H$^{35}$Cl (gas, 300 K); the dashed line marks the band centre $\\tilde\\nu_0\\approx2890\\ \\mathrm{cm^{-1}}$.\nModel: $E(v,J)=\\hbar\\omega(v+\\frac12)+BJ(J+1)$, same $B$ in both levels. $\\mu\\approx1$ u $\\approx1.7\\times10^{-27}$ kg,\n$c=3\\times10^{10}\\ \\mathrm{cm/s}$, $\\tilde B\\approx17\\ \\mathrm{cm^{-1}}/(\\mu[\\mathrm u]R^2[\\text{Å}^2])$, $k_BT(300\\,\\mathrm K)\\approx210\\ \\mathrm{cm^{-1}}$.",
"src": "mol-exam-hcl-spectrum#2",
"fig": [
{
"f": "quiz_c_hcl_band.svg",
"w": 343,
"h": 219
}
]
},
{
"id": "L20-010",
"lec": "L20",
"type": "estimate",
"level": 2,
"q": "Why do the two atoms not simply form a NaCs molecule by themselves?",
"choices": [
"They repel each other at all distances",
"Because molecules do not exist for heteronuclear pairs",
"Because the trap potential is attractive",
"The binding energy must go somewhere; a two-body collision conserves energy and momentum, so a photon or third body must carry it away",
"Because the Cs atom is heavy"
],
"answer": 3,
"why": "Without a dissipative channel the pair returns to scattering states. (A) is false (the ground curve is bound); (C) is irrelevant; (E) irrelevant; (B) NaCs does exist.",
"t": "Merging Na and Cs in a tweezer · Spontaneous formation",
"s": "One Na atom and one Cs atom are held together in an optical tweezer of waist $w\\approx1\\ \\mu$m. The NaCs bond length is $\\approx4$ Å and its binding energy\n$\\sim5000\\ \\mathrm{cm^{-1}}$; the trap depth is $\\sim1$ mK, i.e. $\\sim1\\ \\mathrm{cm^{-1}}$ ($1$ K $\\approx0.7\\ \\mathrm{cm^{-1}}$ per $10^{-3}$).",
"src": "s10-tweezer-molecule#2"
},
{
"id": "L20-011",
"lec": "L20",
"type": "concept",
"level": 1,
"q": "What energy $D_0$ is needed to dissociate the molecule from its lowest level?",
"choices": [
"0.2 eV",
"0.55 eV",
"1.8 eV",
"2.0 eV",
"2.2 eV"
],
"answer": 2,
"why": "$D_e=2.0$ eV is measured from the bottom of the well, and $v=0$ lies 0.2 eV above it: $D_0=1.8$ eV. 2.2 adds the zero-point energy instead of subtracting it.",
"t": "Reading a potential curve with levels · Dissociation from v=0",
"s": "Potential curve and vibrational levels of a diatomic molecule ($1$ eV $\\approx8066$ cm$^{-1}$).",
"src": "fig-morse-levels#0",
"fig": [
{
"f": "quiz_c_morse.svg",
"w": 343,
"h": 305
}
]
},
{
"id": "L20-012",
"lec": "L20",
"type": "concept",
"level": 1,
"q": "Why do the levels crowd together towards the top?",
"choices": [
"The well widens more than a parabola (anharmonicity), so the spacing shrinks",
"Rotation adds levels near the dissociation limit",
"The reduced mass grows with the bond length",
"The well is narrower than a parabola at large $R$",
"The harmonic oscillator also has this property"
],
"answer": 0,
"why": "For the Morse potential $E_v=\\hbar\\omega_e(v+\\tfrac12)-\\hbar\\omega_ex_e(v+\\tfrac12)^2$: the soft outer wall gives a wider box, hence closer levels. A parabola has equal spacing.",
"t": "Reading a potential curve with levels · Level spacing",
"s": "Potential curve and vibrational levels of a diatomic molecule ($1$ eV $\\approx8066$ cm$^{-1}$).",
"src": "fig-morse-levels#2",
"fig": [
{
"f": "quiz_c_morse.svg",
"w": 343,
"h": 305
}
]
},
{
"id": "L20-013",
"lec": "L20",
"type": "concept",
"level": 1,
"q": "The nuclei are replaced by four times heavier isotopes. What happens to $D_e$ and $D_0$?",
"choices": [
"$D_e$ increases, $D_0$ unchanged",
"Both unchanged",
"$D_e$ unchanged, $D_0$ increases",
"$D_e$ unchanged, $D_0$ decreases",
"Both increase by a factor 2"
],
"answer": 2,
"why": "The BO curve does not depend on nuclear mass; $\\omega\\propto\\mu^{-1/2}$ halves, so the zero-point energy drops from 0.2 to 0.1 eV and $D_0$ rises to about 1.9 eV.",
"t": "Reading a potential curve with levels · Heavier isotope",
"s": "Potential curve and vibrational levels of a diatomic molecule ($1$ eV $\\approx8066$ cm$^{-1}$).",
"src": "fig-morse-levels#3",
"fig": [
{
"f": "quiz_c_morse.svg",
"w": 343,
"h": 305
}
]
},
{
"id": "L20-014",
"lec": "L20",
"type": "estimate",
"level": 2,
"q": "What is $\\tilde B$?",
"choices": [
"1 cm$^{-1}$",
"2 cm$^{-1}$",
"4 cm$^{-1}$",
"8 cm$^{-1}$",
"20 cm$^{-1}$"
],
"answer": 1,
"why": "Neighbouring lines are $2\\tilde B\\approx4$ cm$^{-1}$ apart (the central gap is $4\\tilde B\\approx8$), so $\\tilde B=2$ cm$^{-1}$. 4 takes the spacing and 8 the gap for $B$.",
"t": "Two ro-vibrational bands of one molecule · Rotational constant",
"s": "The same $v=0\\to1$ absorption band of a diatomic molecule at two temperatures (each panel scaled to its strongest line). Model: equal $B$ in both vibrational levels.",
"src": "fig-rovib-temperature#0",
"fig": [
{
"f": "quiz_c_two_bands.svg",
"w": 343,
"h": 324
}
]
},
{
"id": "L20-015",
"lec": "L20",
"type": "estimate",
"level": 2,
"q": "Which spectrum is at the higher temperature, and why?",
"choices": [
"ii: its maxima are closer to the centre, so the lines are stronger",
"i: the lines are farther apart",
"ii: fewer lines appear, as hot molecules dissociate",
"Neither: line positions are the same, so $T$ is the same",
"i: higher $J$ are populated, so the intensity maxima move away from the centre"
],
"answer": 4,
"why": "The strongest line follows $J_{\\max}\\approx\\sqrt{k_BT/2\\tilde B}-\\tfrac12$. Line positions do not depend on $T$; intensities do.",
"t": "Two ro-vibrational bands of one molecule · Which is hotter?",
"s": "The same $v=0\\to1$ absorption band of a diatomic molecule at two temperatures (each panel scaled to its strongest line). Model: equal $B$ in both vibrational levels.",
"src": "fig-rovib-temperature#1",
"fig": [
{
"f": "quiz_c_two_bands.svg",
"w": 343,
"h": 324
}
]
},
{
"id": "L20-016",
"lec": "L20",
"type": "concept",
"level": 1,
"q": "Which spectrum belongs to the curves shown?",
"choices": [
"i",
"iii",
"ii",
"i and iii together",
"None: only $v^\\prime=0$ can be reached"
],
"answer": 2,
"why": "The excited curve is strongly shifted, so the vertical transition from $R_e^{\\prime\\prime}$ hits its inner wall high up: overlap is largest for $v^\\prime\\approx4$. iii would need no shift, i a small one.",
"t": "Franck–Condon patterns · Matching spectrum",
"s": "Top: ground and excited potential curves with the lowest ground-state wavefunction. Bottom: three candidate absorption intensities to the excited levels $v^\\prime$.",
"src": "fig-franck-condon#0",
"fig": [
{
"f": "quiz_c_franck_condon.svg",
"w": 343,
"h": 439
}
]
},
{
"id": "L20-017",
"lec": "L20",
"type": "concept",
"level": 1,
"q": "If $R_e^\\prime=R_e^{\\prime\\prime}$ (equal frequencies), which panel results and why?",
"choices": [
"ii: the electronic transition always excites vibration",
"iii: the two ladders share their eigenfunctions, so only $0\\to0$ overlaps",
"i: the overlap with all $v^\\prime$ is equal",
"iii: the selection rule $\\Delta v=\\pm1$ forbids all others",
"i: the photon momentum excites one or two quanta"
],
"answer": 1,
"why": "Identical wells give orthonormal states, so $\\abs{\\braket{v^\\prime}{0}}^2=\\delta_{v^\\prime0}$. $\\Delta v=\\pm1$ is the infrared rule within one electronic state, not here.",
"t": "Franck–Condon patterns · Unshifted curve",
"s": "Top: ground and excited potential curves with the lowest ground-state wavefunction. Bottom: three candidate absorption intensities to the excited levels $v^\\prime$.",
"src": "fig-franck-condon#1",
"fig": [
{
"f": "quiz_c_franck_condon.svg",
"w": 343,
"h": 439
}
]
},
{
"id": "L20-018",
"lec": "L20",
"type": "concept",
"level": 1,
"q": "Which approximation justifies drawing the transition as a vertical line?",
"choices": [
"The nuclei follow the electrons adiabatically during the jump",
"The photon momentum is absorbed by one nucleus",
"The nuclei are infinitely heavy, so they never vibrate",
"The electron jumps so fast that the nuclear positions and momenta do not change",
"The dipole moment depends strongly on $R$"
],
"answer": 3,
"why": "Franck–Condon principle: electronic rearrangement is much faster than nuclear motion, so the intensity is set by the vibrational overlap (with a roughly constant electronic dipole).",
"t": "Franck–Condon patterns · Why vertical",
"s": "Top: ground and excited potential curves with the lowest ground-state wavefunction. Bottom: three candidate absorption intensities to the excited levels $v^\\prime$.",
"src": "fig-franck-condon#2",
"fig": [
{
"f": "quiz_c_franck_condon.svg",
"w": 343,
"h": 439
}
]
},
{
"id": "L20-019",
"lec": "L20",
"type": "concept",
"level": 2,
"q": "What does the intensity pattern say about the excited state?",
"choices": [
"Its bond length is somewhat shifted from the ground state",
"Its bond length equals that of the ground state",
"It is purely repulsive",
"Its bond length is shifted so far that $0\\to0$ is invisible",
"Its frequency is zero"
],
"answer": 0,
"why": "Several peaks with the maximum at $v^\\prime=1$ mean a small displacement. No shift would give one line; a large shift a broad bell with a weak $0\\to0$; a repulsive state a structureless continuum.",
"t": "A vibrational progression · Geometry change",
"s": "Electronic absorption band of a cold diatomic gas (all molecules initially in $v^{\\prime\\prime}=0$); rotation not resolved. The first peak is the $0\\to0$ line.",
"src": "fig-fc-progression#1",
"fig": [
{
"f": "quiz_c_fc_progression.svg",
"w": 343,
"h": 228
}
]
},
{
"id": "L20-020",
"lec": "L20",
"type": "concept",
"level": 2,
"q": "Which new feature appears if the gas is heated?",
"choices": [
"Weak peaks above, shifted up by the ground-state quantum only",
"All peaks move up by 700 cm$^{-1}$",
"Weak hot bands from $v^{\\prime\\prime}=1$, shifted to lower wavenumber by the ground-state quantum",
"The peak spacing of the main progression doubles",
"The $0\\to0$ line disappears"
],
"answer": 2,
"why": "A molecule that already vibrates needs less photon energy, so new lines start below the $0\\to0$ line at $20000-\\tilde\\omega^{\\prime\\prime}$. Existing line positions do not move.",
"t": "A vibrational progression · Hot gas",
"s": "Electronic absorption band of a cold diatomic gas (all molecules initially in $v^{\\prime\\prime}=0$); rotation not resolved. The first peak is the $0\\to0$ line.",
"src": "fig-fc-progression#2",
"fig": [
{
"f": "quiz_c_fc_progression.svg",
"w": 343,
"h": 228
}
]
},
{
"id": "L20-021",
"lec": "L20",
"type": "concept",
"level": 2,
"q": "Which panel is H$_2$?",
"choices": [
"ii: odd $J$ are enhanced 3 : 1",
"i: even $J$ are enhanced",
"iii: no alternation",
"i: odd $J$ are enhanced 3 : 1",
"ii: even $J$ are enhanced 3 : 1"
],
"answer": 0,
"why": "Protons are fermions: odd $J$ pairs with the three symmetric nuclear-spin states (ortho), even $J$ with the single antisymmetric one.",
"t": "Ortho and para intensity alternation · Find H2",
"s": "Rotational Raman line intensities of H$_2$, D$_2$ and HD (nuclear spin: H $1/2$, D $1$) at room temperature, in unknown order.",
"src": "fig-nuclear-spin-raman#0",
"fig": [
{
"f": "quiz_c_alternation.svg",
"w": 343,
"h": 372
}
]
},
{
"id": "L20-022",
"lec": "L20",
"type": "concept",
"level": 2,
"q": "Where does the 2 : 1 ratio of D$_2$ come from?",
"choices": [
"The deuteron mass is twice the proton mass",
"6 symmetric versus 3 antisymmetric nuclear-spin states of two spin-1 nuclei",
"$2J+1$ degeneracy of even and odd levels",
"3 triplet versus 1 singlet spin state",
"The bond of D$_2$ is twice as stiff"
],
"answer": 1,
"why": "Two $I=1$ nuclei give $(2I+1)^2=9$ states, $I_{\\rm tot}=0,2$ (6, symmetric) and $1$ (3, antisymmetric). Bosons need a total symmetric wavefunction, so even $J$ take the 6.",
"t": "Ortho and para intensity alternation · Origin of the ratio",
"s": "Rotational Raman line intensities of H$_2$, D$_2$ and HD (nuclear spin: H $1/2$, D $1$) at room temperature, in unknown order.",
"src": "fig-nuclear-spin-raman#2",
"fig": [
{
"f": "quiz_c_alternation.svg",
"w": 343,
"h": 372
}
]
}
];
window.LECTURES = [{"id": "L01", "title": "Matter waves in potentials"}, {"id": "L02", "title": "Wave packets, bound states, harmonic oscillator"}, {"id": "L03", "title": "Matrix QM and angular momentum"}, {"id": "L04", "title": "Spin and addition of angular momenta"}, {"id": "L05", "title": "Two-level systems and hydrogen"}, {"id": "L06", "title": "Approximation methods"}, {"id": "L07", "title": "Dirac equation, relativistic corrections"}, {"id": "L08", "title": "Fine structure of hydrogen"}, {"id": "L09", "title": "Hyperfine structure"}, {"id": "L10", "title": "Zeeman effect"}, {"id": "L11", "title": "Stark effect, DC and AC"}, {"id": "L12", "title": "Semi-classical atom-light, optical Bloch eqs"}, {"id": "L13", "title": "Light forces, quantum atom-light"}, {"id": "L14", "title": "Spontaneous emission, Lamb shift, selection rules"}, {"id": "L15", "title": "Laser cooling and trapping"}, {"id": "L16", "title": "Many-electron atoms I: central field, alkalis"}, {"id": "L17", "title": "Many-electron atoms II: two electrons"}, {"id": "L18", "title": "Molecules 1: Born-Oppenheimer"}, {"id": "L19", "title": "Molecules 2: many electrons, H2, MO diagrams"}, {"id": "L20", "title": "Nuclear motion: vibration and rotation"}];
