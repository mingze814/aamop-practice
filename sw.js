const CACHE_VERSION = "41f9adef2a0d";
const PRECACHE = ["./", "index.html", "style.css", "app.js", "manifest.webmanifest", "apple-touch-icon.png", "icon-512.png", "data/questions.js", "vendor/katex/katex.min.js", "vendor/katex/katex.min.css", "vendor/katex/fonts/KaTeX_AMS-Regular.woff2", "vendor/katex/fonts/KaTeX_Caligraphic-Bold.woff2", "vendor/katex/fonts/KaTeX_Caligraphic-Regular.woff2", "vendor/katex/fonts/KaTeX_Fraktur-Bold.woff2", "vendor/katex/fonts/KaTeX_Fraktur-Regular.woff2", "vendor/katex/fonts/KaTeX_Main-Bold.woff2", "vendor/katex/fonts/KaTeX_Main-BoldItalic.woff2", "vendor/katex/fonts/KaTeX_Main-Italic.woff2", "vendor/katex/fonts/KaTeX_Main-Regular.woff2", "vendor/katex/fonts/KaTeX_Math-BoldItalic.woff2", "vendor/katex/fonts/KaTeX_Math-Italic.woff2", "vendor/katex/fonts/KaTeX_SansSerif-Bold.woff2", "vendor/katex/fonts/KaTeX_SansSerif-Italic.woff2", "vendor/katex/fonts/KaTeX_SansSerif-Regular.woff2", "vendor/katex/fonts/KaTeX_Script-Regular.woff2", "vendor/katex/fonts/KaTeX_Size1-Regular.woff2", "vendor/katex/fonts/KaTeX_Size2-Regular.woff2", "vendor/katex/fonts/KaTeX_Size3-Regular.woff2", "vendor/katex/fonts/KaTeX_Size4-Regular.woff2", "vendor/katex/fonts/KaTeX_Typewriter-Regular.woff2", "figures/quiz_avoided_crossing.svg", "figures/quiz_axis_arrows.svg", "figures/quiz_beam_shift.svg", "figures/quiz_bloch_axes.svg", "figures/quiz_bloch_paths.svg", "figures/quiz_bloch_points.svg", "figures/quiz_br_clock.svg", "figures/quiz_br_rb87.svg", "figures/quiz_br_rb87_low.svg", "figures/quiz_c_alkali_levels.svg", "figures/quiz_c_alternation.svg", "figures/quiz_c_bec.svg", "figures/quiz_c_doppler_force.svg", "figures/quiz_c_e1_arrows.svg", "figures/quiz_c_emission.svg", "figures/quiz_c_fc_progression.svg", "figures/quiz_c_franck_condon.svg", "figures/quiz_c_h2_three.svg", "figures/quiz_c_h2_two.svg", "figures/quiz_c_h2plus_angstrom.svg", "figures/quiz_c_h2plus_orbitals.svg", "figures/quiz_c_h2plus_ry.svg", "figures/quiz_c_h2plus_three.svg", "figures/quiz_c_hcl_band.svg", "figures/quiz_c_he_levels.svg", "figures/quiz_c_hetero.svg", "figures/quiz_c_jc_fields.svg", "figures/quiz_c_jc_ladder.svg", "figures/quiz_c_lattice.svg", "figures/quiz_c_mo_diagrams.svg", "figures/quiz_c_morse.svg", "figures/quiz_c_mot.svg", "figures/quiz_c_polarisability.svg", "figures/quiz_c_power_broadening.svg", "figures/quiz_c_rabi_damping.svg", "figures/quiz_c_radial.svg", "figures/quiz_c_rot_hcl.svg", "figures/quiz_c_sisyphus.svg", "figures/quiz_c_tof.svg", "figures/quiz_c_two_bands.svg", "figures/quiz_c_two_level.svg", "figures/quiz_c_zeff.svg", "figures/quiz_density_bound.svg", "figures/quiz_diffraction_panels.svg", "figures/quiz_dirac_bands.svg", "figures/quiz_farfield_orders.svg", "figures/quiz_fs_halpha.svg", "figures/quiz_fs_n2_steps.svg", "figures/quiz_fs_n3_sketches.svg", "figures/quiz_fs_zeeman_ion.svg", "figures/quiz_h_radial_four.svg", "figures/quiz_h_u3.svg", "figures/quiz_h_veff.svg", "figures/quiz_hfs_ladder.svg", "figures/quiz_level_ladders.svg", "figures/quiz_lightshift_detuning.svg", "figures/quiz_lm_phase_sketches.svg", "figures/quiz_multiplets.svg", "figures/quiz_packet.svg", "figures/quiz_packet_later.svg", "figures/quiz_polar_cuts.svg", "figures/quiz_pt_levels_lambda.svg", "figures/quiz_pt_shifted_parabola.svg", "figures/quiz_rabi_traces.svg", "figures/quiz_radial_densities.svg", "figures/quiz_ramp_potential.svg", "figures/quiz_scatter_density.svg", "figures/quiz_sg_chain_angle.svg", "figures/quiz_sg_chain_block.svg", "figures/quiz_sg_chain_open.svg", "figures/quiz_sg_gradient.svg", "figures/quiz_sg_times.svg", "figures/quiz_spin_sweep.svg", "figures/quiz_st_n123_sketches.svg", "figures/quiz_stark_lamb.svg", "figures/quiz_stark_n2_lines.svg", "figures/quiz_transmission.svg", "figures/quiz_transmission_widths.svg", "figures/quiz_var_gauss_h.svg", "figures/quiz_var_gauss_z2.svg", "figures/quiz_well_candidates.svg", "figures/quiz_well_potential.svg", "figures/quiz_ylm_four.webp", "figures/quiz_ylm_single.webp", "figures/quiz_zeeman_patterns.svg", "figures/quiz_zm_3p_sketches.svg"];
const CACHE = "aamop-drill-" + CACHE_VERSION;

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k.startsWith("aamop-drill-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    caches.open(CACHE).then((c) =>
      c.match(req, { ignoreSearch: true }).then((hit) =>
        hit || fetch(req).then((res) => {
          if (res && res.ok) c.put(req, res.clone());
          return res;
        }).catch(() => (req.mode === "navigate" ? c.match("index.html") : Response.error()))
      )
    )
  );
});
