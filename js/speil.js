// KNADD: mirrors that are not in step, a butler who is met at the height of his shoes, and who gets the first close-up.
'use strict';
{
  const naer = () => !(K.robot && !K.robotnaer) && !K.skip, tie = s => K.wait(s);
  // Puts the camera somewhere, and gives back what puts it where it was
  const fast = () => { const c = K.cam, F = c.follow, U0 = K.utsnitt; c.follow = null; return () => { K.utsnitt = U0 || null; c.follow = F || K.dott; c.nyaw = c.ntyaw = null; c.snap = true; }; };

  // ---------------------------------------------------------------- the hall of mirrors
  // Five of him, flat as paint, each a little later than the last. The fifth has not made up his mind
  const SX = [-4.3, -2.15, 0, 2.15, 4.3], SEN = [0, 2, 4, 7, 12], TINT = [.80, .98, .96];
  const sp = SC.speil, inn0 = sp.enter, steg0 = sp.step, ank0 = sp.arrive;
  sp.enter = async function (s, fra) {
    if (inn0) await inn0.call(this, s, fra); const d = K.dott, H = []; s.dotter = SX.map((x, i) => { const f = new K.Figure('idle', x, 2.86, 1.98); f.scale = .70; f.skal = [1, 1, 1]; f.flat = 1; f.takt = false; f.tint = TINT; f.stiv = 1; f.bias = -2; f.step = () => {}; f.nr = i; f.speil = 1; K.actors.push(f); return f; });
    s.etterpaa = H; for (let i = 0; i < 16; i++) H.push([d.k, d.f, d.yaw, d.x, d.vis]);
  };
  sp.step = function (s) {
    if (steg0) steg0.call(this, s); const d = K.dott, H = s.etterpaa; if (!H || !s.dotter) return; H.unshift([d.k, d.f, d.yaw, d.x, d.vis]); H.length = 16;
    for (const f of s.dotter) { const i = f.nr; if (i === 4 && s.trass) { const k = s.trass; f.k = k[0]; f.clip = k[0]; f.f = k[1](); f.yaw = f.lyaw = k[2]; continue; } const h = H[SEN[i]]; f.k = h[0]; f.clip = h[0]; f.f = h[1]; f.yaw = f.lyaw = Math.PI - h[2]; f.vis = h[4]; f.x = f.lx = SX[i] + clamp((h[3] - SX[i]) * .07, -.24, .24); }
  };
  // painted on the glass: as deep as a coat of paint, whichever way he turns
  const tg = K.Figure.prototype.tegn; K.Figure.prototype.tegn = function (a, l) { tg.call(this, a, l); if (!this.flat || !this.o.visible) return; const o = this.o; o.updateMatrix(); o.matrixAutoUpdate = false; const e = o.matrix.elements; for (const k of [1, 5, 9]) e[k] *= .10; o.matrixWorldNeedsUpdate = true; };
  const vink = async d => { d.vil = null; d.laas = 1; await K.tween(.35, t => { d.yaw = lerp(0, Math.PI, t); }, K.ease); await tie(.7); d.set('wave', { loop: false }); d.yaw = Math.PI; await tie(2.6); d.set('idle'); d.yaw = d.lyaw = Math.PI; };
  sp.arrive = async function (s, fra) {
    const ny = !S.fl.speilsen && !S.fl.speillys; if (ank0) await ank0.call(this, s, fra); if (!ny || !naer()) { S.fl.speilsen = 1; return; } S.fl.speilsen = 1; const d = K.dott; await K.loadClips(['wave', 'stum']);
    await d.walk(-2.7, .5); await K.film(async () => { const ut = fast(); try { klipp(.1, 2.2, 2.30, 5.4, { p: .03, tz: 1.05, rate: .12, fov: 32, w: 8.6 }); s.trass = ['idle', () => 0, 0]; await vink(d); await tie(.9); } finally { d.laas = 0; ut(); } });
    d.yaw = d.lyaw = .5; await K.prat('Han der er litt sen.', 'glasur: Han har ikke bestemt seg.'); s.trass = null; K.save();
  };
  // On the way out, with nobody looking, he does
  K.senvink = async function (s) { const f = s.dotter && s.dotter[4]; if (!f || !S.fl.speillys || S.fl.senvink || !naer()) return; S.fl.senvink = 1; await K.loadClips(['wave']); let n = 0; const t0 = K.tick; s.trass = ['wave', () => Math.floor((K.tick - t0) / 1.5) % 14, 0]; await K.film(async () => { const ut = fast(); K.dott.vis = false; try { klipp(4.3, 3, 2.75, 3.3, { p: .02, tz: 1.06, rate: .1, fov: 28 }); await tie(2.6); } finally { ut(); K.dott.vis = true; s.trass = null; } }); };
  for (const h of sp.spots || []) if (h.exit) { const g = h.fn; if (g) h.fn = async function (...a) { await K.senvink(K.scene); return g.apply(this, a); }; }

  // ---------------------------------------------------------------- the butler
  // Heard before he is seen, and seen before he is spoken to
  const tr = SC.trapp, tr0 = tr.arrive; tr.arrive = async function (s, fra) {
    const f = s.folk && s.folk.skaal; if (!S.fl.h_trapp && f) {
      const d = K.dott, p0 = f.pitch, y0 = f.yaw, x1 = d.x < 0 ? -4.6 : 2.4; await K.film(async () => { const ut = fast(); f.laas = 1; f.vil = null; f.pitch = 0; try {
        const gaa = d.walk(x1 + .1, .2); klipp(x1, .2, .42, 1.5, { p: .02, tz: 1.0, rate: .1, fov: 30 }); await gaa; d.stand(); await tie(.7); await K.prat('Skoene mine lager lyd.');
        f.yaw = f.lyaw = 0; f.set('skaal_idle'); klipp(f.x, f.y, (f.hel || 2.6) * .80, 2.3, { p: .05, tz: 1.05, rate: .06, fov: 26 }); await tie(1.1);
        const til = x1 < f.x ? -.62 : .62; await K.tween(.4, t => { f.yaw = til * t; f.pitch = .30 * t; }, K.ease); await tie(.8); await K.tween(.3, t => { f.pitch = .30 + .12 * t; f.yaw = til * (1 - t * .7); }, K.ease); await tie(.6); await K.tween(.4, t => { f.pitch = .42 * (1 - t); f.yaw = til * (.3 + .7 * t); }, K.ease); await tie(.5);
        await K.prat('skaal: Man går helst ikke.'); klipp(x1, .2, 1.45, 2.4, { p: .05, tz: 1.04, rate: .06, fov: 26, yaw: x1 < f.x ? .3 : -.3 }); d.vil = null; d.yaw = d.lyaw = x1 < f.x ? .85 : -.85; await K.prat('Hvordan kom du hit, da?'); klipp(f.x, f.y, (f.hel || 2.6) * .80, 2.1, { p: .05, tz: 1.04, rate: .06, fov: 26 }); await K.prat('skaal: Man ble satt.'); await tie(.7);
      } finally { f.laas = 0; f.pitch = p0; f.yaw = f.lyaw = y0; ut(); } });
    } if (tr0) return tr0.call(this, s, fra);
  };

  // ---------------------------------------------------------------- three snowmen, one sentence
  const vi = SC.vidde, vi0 = vi.arrive; vi.arrive = async function (s, fra) {
    if (!S.fl.h_vidde && s.mark('s0')) {
      const d = K.dott; S.fl.h_vidde = 1; await d.walk(-1.5, -1.35); d.vil = null; d.yaw = d.lyaw = .3; await K.prat('Vidda. Tre snømenn, et skilt og veldig mye ingenting.', 'Høyt der oppe ligger det en bre med ansikt. Den holder på å si noe, men det går sakte.');
      await K.film(async () => { const ut = fast(), paa = (n, dx, yaw) => { const m = s.mark(n); klipp(m[0] + dx, m[1], 1.42, 1.9, { p: .04, tz: 1.05, rate: .07, fov: 26, yaw }); }; d.vis = false; try { paa('s0', .1, .22); await K.prat('sno: Han har holdt på med den vitsen'); paa('s1', 0, -.2); await K.prat('sno: i tre hundre år.'); paa('s2', 0, 0); Lyd.fx('sno', .3); await tie(2.0); d.vis = true; klipp(d.x, d.y, 1.45, 2.3, { p: .05, tz: 1.04, rate: .06, fov: 26, yaw: -.2 }); d.yaw = d.lyaw = .55; await K.prat('Er den god?'); d.vis = false; paa('s0', .1, .22); await K.prat('sno: Vi vet ikke.'); paa('s1', 0, -.2); await K.prat('sno: Han er for kald til å komme til poenget.'); paa('s2', 0, 0); await tie(1.4); } finally { d.vis = true; ut(); } });
    } if (vi0) return vi0.call(this, s, fra);
  };

  // ---------------------------------------------------------------- what is outside
  // A cave goes on being rock where the picture ends, and a wall is plywood once one has got round it
  const HULE = { krystall: '#241a5c', hval: '#8e1c3a' }, FINER = { trapp: '#b98a52', skuff: '#a8662e' };
  // the dark round a room has the colour of the room's own walls, a long way into the shade
  const rundt = s => { const u = K.himmel.material.uniforms; let c = HULE[s.name] ? lin3(HULE[s.name]).map(q => q * 5) : null; if (!c) { const v = s.deler['+v'] || s.deler['+h']; if (!v || !v.d.C) return; const C = v.d.C, n = C.length / (v.d.P.length / 3), S_ = [0, 0, 0]; let m = 0; for (let i = 0; i < v.d.P.length / 3; i += 7) { for (let k = 0; k < 3; k++) S_[k] += Math.pow(C[i * n + k] / 255, 2.2); m++; } c = S_.map(q => q / m * 3.4); } u.a.value.set(...c); u.b.value.set(...c.map(q => q * .7)); };
  const finer = (s, farge) => {
    const R = s.m.rom; if (!R) return; for (const v of [-1, 1]) { const X = v < 0 ? R[0] - .12 : R[1] + .12, g = pgr(K.dyn, X, R[2] - .02, 0), W = 9; pdel(g, farge, k => { k.lu = .02; k.f(farge, { ru: .9, sp: .1, pr: .9 }); for (let i = 0; i < 7; i++) k.boks(v * (1.1 + i * 2.2), 0, 7, 2.17, .10, 24, .03); k.f('#8a5a30', { ru: .85 }).boks(v * .16, -.10, 2, .30, .16, 15, .04).boks(v * W / 2, -.10, 4.6, W, .14, .34, .05).boks(v * W / 2, -.10, .2, W, .14, .34, .05); k.f('#e8dcb8', { ru: .6 }).boks(v * .9, -.17, 3.1, 1.3, .02, .26, .01).boks(v * .8, -.17, 1.6, 1.1, .02, .22, .01); k.f('#3a2418', { ru: .8 }).tekst('DENNE SIDEN', v * 2.2, -.20, 3.75, .34, { pl: 'xz', maks: 3.4 }).tekst('SES IKKE', v * 2.0, -.20, 3.25, .34, { pl: 'xz', maks: 3 }); }); }
  };
  const pf1 = K.paafunn; K.paafunn = s => { pf1 && pf1(s); if (!s.m.ute && s.m.rom) rundt(s); if (FINER[s.name]) finer(s, FINER[s.name]); };

  // ---------------------------------------------------------------- the sun has a switch
  // It hears what happened to Tut, closes its eyes, and is nothing but a dark plate on a string
  K.solav = () => {
    const X = -4.6, Y = 10.35, Z = 5.8, g = pgr(K.dyn, X, Y, Z), k = K.klump('#2b3350', { ru: .9, sp: .1, pr: 1 }); k.lu = .03; k.kule(0, 0, 0, .98, .34, .98, { n: 28 }); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; k.ror([[Math.cos(a) * .95, 0, Math.sin(a) * .95], [Math.cos(a) * 1.32, 0, Math.sin(a) * 1.32], [Math.cos(a) * 1.62, 0, Math.sin(a) * 1.62]], u => .24 - .12 * u, { n: 8 }); }
    k.f('#141a30', { ru: .9, sp: 0 }); for (const q of [-1, 1]) k.ror([-1, -.5, 0, .5, 1].map(t => [q * .27 + t * .17, -.36, .16 - .07 * (1 - t * t)]), .035, { n: 6 }); k.ror([-1, -.5, 0, .5, 1].map(t => [t * .20, -.36, -.26 + .02 * t]), .035, { n: 6 }); k.mesh(g); g.visible = false;
    const sn = pgr(K.dyn, X + 1.05, Y - .3, Z - .75); pdel(sn, '#e8dcb8', q => q.f('#e8dcb8', { ru: .7 }).ror([[0, 0, 0], [0, 0, -.7], [0, 0, -1.4]], .028, { n: 6 }).f('#c8443a', { ru: .4 }).kule(0, 0, -1.52, .12, .12, .15, { n: 12 })); sn.visible = false; let paa = 0;
    return {
      av() { g.visible = sn.visible = true; Lyd.fx('snor', .8); const t0 = K.tick; K.until(() => { const u = (K.tick - t0) / K.fps; sn.rotation.y = .75 * Math.exp(-u * .32) * Math.sin(u * 3.1); g.rotation.y = .10 * Math.exp(-u * .5) * Math.sin(u * 2.3); return paa || !sn.parent; }, 1e9); },
      paa() { if (paa) return; paa = 1; Lyd.fx('bryter', .7, .02); K.kast(g); K.kast(sn); },
    };
  };

  // ---------------------------------------------------------------- sticky fingers
  // He asks, both of them look, and it is left at that. Then he is stamped
  K.klebrig = async () => {
    const s = K.scene, d = K.dott, f = s.folk && s.folk.laan; if (!f || !naer() || K.near || K.inCut) return; await K.loadClips(['show', 'stum']); const v0 = d.vil;
    await K.film(async () => { const ut = fast(); try { d.vil = null; d.laas = 1; d.yaw = d.lyaw = .25; d.set('show', { from: 0, to: 5, loop: false }); klipp(d.x + .05, d.y, d.z + 1.36, 1.9, { p: .10, tz: 1.05, rate: .06, fov: 26, yaw: .1 }); await tie(1.5); f.laas = 1; const y0 = f.yaw; klipp(f.x, f.y, f.z + (f.hel || 1.9) * .66, 1.35, { p: .03, tz: 1.06, rate: .08, fov: 26 }); const w = d.x < f.x ? -.4 : .4; await K.tween(.3, t => { f.yaw = lerp(y0, w, t); f.pitch = .22 * t; }, K.ease); await tie(1.0); await K.tween(.25, t => { f.pitch = .22 * (1 - t); }, K.ease); await tie(.5); f.yaw = y0; f.pitch = 0; f.laas = 0; } finally { d.laas = 0; d.vil = v0; d.stand(); ut(); } });
    await K.stempelnese();
  };

  // With Halvor nobody grins
  { const pr = K.prat; K.prat = async (...A) => { if (K.alvor || K.inCut || K.near || !naer() || !A.flat().some(l => /^halvor: /.test(l))) return pr(...A); await K.alvorlig(1); try { return await pr(...A); } finally { await K.alvorlig(0); } }; }

  // He stamps a sheet with nothing on it. And when he has said where the lamp is, we see the cupboard, which says nothing
  K.stempeltomt = async () => {
    const s = K.scene, f = s.folk && s.folk.laan; if (!f || !naer() || K.near || K.inCut) return;
    await K.film(async () => { const ut = fast(); try { f.laas = 1; const y0 = f.yaw; klipp(f.x, f.y, f.z + (f.hel || 1.9) * .60, 1.75, { p: .10, tz: 1.05, rate: .06, fov: 26 }); await tie(.7); for (let i = 0; i < 2; i++) { await K.tween(.16, t => { f.pitch = .20 * t; }, K.ease); Lyd.fx('dump', .7 - i * .2, .05); Lyd.fx('papir', .3); await K.tween(.22, t => { f.pitch = .20 * (1 - t); }, K.ease); await tie(.55); } f.yaw = y0; f.pitch = 0; f.laas = 0; } finally { ut(); } });
  };
  K.skapbilde = async () => {
    const s = K.scene, m = s.mark && s.mark('skap'); if (!m || !naer() || K.near || K.inCut) return;
    await K.film(async () => { const ut = fast(); try { klipp(m[0], m[1], (m[2] || 0) + .95, 2.3, { p: .06, tz: 1.10, rate: .10, fov: 26, yaw: -.18 }); await tie(1.1); Lyd.fx('tikk', .35); await tie(.9); } finally { ut(); } });
  };

  // ---------------------------------------------------------------- whoever is new gets the first close-up
  const nl = K.naerlinjer; K.naerlinjer = L => {
    const Q = nl(L); if (!naer() || K.mode !== 'gaa' || K.near || K.inCut || K.utsnitt) return Q; const sett = new Set(), F = [], S0 = K.scene || {};
    L.forEach((l, i) => { const m = /^(\w+): /.exec(l), n = m && m[1]; if (!n || n === 'dott' || !FOLK[n] || sett.has(n)) return; sett.add(n); if (S.mott && S.mott[n]) return; const f = S0.folk && S0.folk[n] || S0[n]; if (!f || !f.vis || f.stiv || !f.hel) return; F.push(i); });
    return [...F, ...Q.filter(q => !F.some(i => Math.abs(i - q) < 2))].sort((a, b) => a - b);
  };

  // ---------------------------------------------------------------- somebody has hung something up to dry
  // On the plateau three socks that gave up on the thought in 1994, and on the hill a ski that has come back by itself
  const bakom = (n, fn) => { const k = KAMERA[n], f0 = k && k.foran; if (k) k.foran = function (s, q) { f0 && f0.call(this, s, q); fn(s, q); }; };
  bakom('vidde', (s, k) => rammen(s, k, (G, H, W, R0) => {
    const lin = t => R0(7.2, lerp(-W * 1.1, W * .12, t), .98 - .22 * Math.sin(t * Math.PI)), sn = [...Array(12)].map((_, i) => lin(i / 11)); pdel(G, '#e8dcc0', q => q.f('#e8dcc0', { ru: .8 }).ror(sn, .018, { n: 6 }));
    [['#c8443a', '#f2e4c8', .30], ['#e0a53a', '#7a4a90', .50], ['#3f8f8a', '#f2c14e', .70]].forEach(([c, c2, t], i) => { const g = pgr(G, ...lin(t)), v = i - 1; pdel(g, c, q => { q.f(c, { ru: .95, sp: .1, pr: 1 }).ror([[0, 0, -.02], [0, 0, -.32], [.01, 0, -.56], [.12, 0, -.70], [.34, 0, -.72]], u => .125 - .02 * u, { n: 12 }).f(c2, { ru: .95 }).ror([[0, 0, .0], [0, 0, -.07]], .135, { n: 12 }).ror([[0, 0, -.22], [0, 0, -.27]], .132, { n: 12 }).ror([[0, 0, -.38], [0, 0, -.43]], .130, { n: 12 }).kule(.36, 0, -.72, .12, .12, .11).f('#f6faff', { ru: .4, sp: .8 }).kule(.02, 0, .045, .15, .13, .05).kule(.30, 0, -.60, .13, .10, .035).f('#cfe6ff', { ru: .1, sp: 1 }).ror([[.33, 0, -.82], [.33, 0, -1.02]], u => .035 * (1 - u) + .004, { n: 6 }).f('#b98a52').boks(-.06, -.02, .06, .05, .06, .20, .01); }); g.rotation.z = -.25; (s.gyng = s.gyng || []).push(t => { g.rotation.y = v * .05 + .055 * Math.sin(t * .11 + i * 1.7); }); });
  }));
  // In the clearing one crooked tree has caught another one that was about to fall, years ago, and has not dared to let go. On the square a flower wants to see who it is
  for (const n of ['glenne', 'torg']) { if (!KAMERA[n]) KAMERA[n] = {}; }
  const hel = (s, k) => ({ d: 11.6, fov: 32, p: 0, yaw: 0, z: 0, ...(s.def && s.def.kam || {}), ...k });
  const svinge = (s, fn) => (s.gyng = s.gyng || []).push(fn);
  bakom('glenne', (s, k) => rammen(s, hel(s, k), (G, H, W, R0) => {
    const g = pgr(G, ...R0(3.9, -W * 1.02, -1.12)), rille = (q, sti, r, c) => { q.f(c, { ru: .7, pr: .9 }); for (const [dx, dy] of [[-.12, -.22], [.05, -.25], [.19, -.18]]) q.ror(sti.map(([x, y, z]) => [x + dx, y + dy, z]), r, { n: 6 }); };
    const st = [[-.06, 0, -.3], [.02, 0, .35], [-.05, 0, .95], [.10, 0, 1.55], [.30, 0, 2.35]];
    pdel(g, '#5a1f58', q => { q.f('#5a1f58', { ru: .75, pr: 1 }).ror(st, u => .30 - .10 * u, { n: 14 }); rille(q, st, .022, '#3a1040'); q.f('#5a1f58', { ru: .75, pr: 1 }).ror([[-.1, -.05, -.25], [.36, -.12, -.12], [.62, -.10, -.26]], u => .15 - .07 * u, { n: 10 }); });
    const arm = pgr(g, .12, -.05, 1.38); pdel(arm, '#5a1f58', q => { q.f('#5a1f58', { ru: .75, pr: 1 }).ror([[-.05, 0, -.05], [.28, -.05, .10], [.50, -.06, .30]], u => .115 - .035 * u, { n: 10 }); q.f('#6d2a68', { ru: .7, pr: 1 }).kule(.53, -.07, .36, .125, .11, .12); for (const [x, z] of [[.44, .47], [.53, .50], [.62, .47]]) q.ror([[x, -.09, z - .06], [x + (x - .53) * .4, -.17, z + .03]], .040, { n: 7 }); q.ror([[.44, -.12, .33], [.40, -.19, .42]], .042, { n: 7 }); });
    const faller = pgr(g, .58, .02, 1.88); faller.scale.setScalar(.74); const L = [[-.95, 0, .20], [-.2, 0, .04], [.6, 0, .03], [1.35, 0, .16], [1.75, 0, .10], [1.88, 0, -.10], [1.74, 0, -.26], [1.56, 0, -.20], [1.56, 0, -.06], [1.66, 0, -.05]];
    pdel(faller, '#8a3a24', q => { q.f('#8a3a24', { ru: .8, pr: 1 }).ror(L, u => .105 - .055 * u, { n: 11 }); q.f('#5e2416', { ru: .8 }).ror(L.slice(0, 4).map(([x, y, z]) => [x, y - .09, z + .02]), .014, { n: 6 }); q.f('#8a3a24', { ru: .8, pr: 1 }).ror([[.9, 0, .06], [1.02, -.02, -.12], [.94, -.02, -.22]], u => .045 - .02 * u, { n: 8 }); });
    const F = [[.25, .30, '#f0a02c', .13], [.94, .16, '#e23c50', .15], [1.42, .26, '#f0702c', .11]].map(([x, l, c, r], i) => { const h = pgr(faller, x, -.02, i === 1 ? -.20 : .02); pdel(h, c, q => { q.f('#5e2416', { ru: .8 }).ror([[0, 0, 0], [.01, 0, -l]], .012, { n: 5 }); q.f(c, { ru: .4, sp: .9, pr: .8 }).kule(0, 0, -l - r * .8, r, r, r * .92); q.f('#ffe2a0', { ru: .5 }); for (const v of [-.5, 0, .5]) q.ror([[-Math.sin(v) * r * .3 + v * r, -r * .80, -l - r * 1.45], [v * r * 1.5, -r * 1.0 + Math.abs(v) * r * .5, -l - r * .8], [-Math.sin(v) * r * .3 + v * r, -r * .80, -l - r * .15]], .012, { n: 5 }); }); return h; });
    svinge(s, t => { faller.rotation.y = .018 * Math.sin(t * .05) + (t % 230 < 10 ? .02 * Math.sin((t % 230) * 1.9) : 0); arm.rotation.y = faller.rotation.y * 1.6; F.forEach((h, i) => { h.rotation.y = .10 * Math.sin(t * .09 + i * 1.7); }); });
  }));
  bakom('torg', (s, k) => rammen(s, hel(s, k), (G, H, W, R0) => {
    const g = pgr(G, ...R0(3.7, W * 1.0, -1.15)), h = pgr(g, -.24, -.04, 1.30); h.scale.setScalar(.80);
    pdel(g, '#4f8f3c', q => { q.f('#4f8f3c', { ru: .7, pr: .9 }).ror([[.06, 0, -.3], [-.03, 0, .45], [.10, 0, 1.05], [-.02, 0, 1.44], [-.22, 0, 1.33]], u => .075 - .02 * u, { n: 10 }); q.f('#5fa348', { ru: .7, pr: 1 }).kule(-.26, -.05, .34, .28, .05, .11).kule(.26, .02, .62, .26, .05, .10); q.f('#3f7a30', { ru: .7 }).ror([[-.02, -.10, .36], [-.28, -.11, .34], [-.48, -.10, .34]], .012, { n: 5 }); });
    pdel(h, '#e2477a', q => { for (let i = 0; i < 9; i++) { const v = i / 9 * Math.PI * 2 + .2, r = .27 + .02 * (i % 2); q.f(i % 3 ? '#e2477a' : '#f06a94', { ru: .6, sp: .5, pr: 1 }).kule(Math.cos(v) * r, .03 + .02 * (i % 2), Math.sin(v) * r, .135, .055, .135); } q.f('#f2b632', { ru: .7, pr: 1 }).kule(0, -.03, 0, .20, .10, .20); psma(q, 0, -.125, .035, .042); q.f('#7a3a10', { ru: .7 }).ror([[-.05, -.128, -.065], [.0, -.135, -.085], [.055, -.128, -.06]], .011, { n: 6 }); });
    svinge(s, t => { const v = clamp((K.dott.x || 0) * .05, -.25, .25), b = t % 260; h.rotation.y = .10 * Math.sin(t * .06) + v; h.position.z = 1.30 + .02 * Math.sin(t * .11); h.rotation.x = b < 14 ? .16 * Math.sin(b / 14 * Math.PI) : 0; g.rotation.y = .02 * Math.sin(t * .06 + .8); });
  }));
  bakom('bakke', (s, k) => rammen(s, k, (G, H, W, R0) => {
    const g = pgr(G, ...R0(6.6, W * .70, -1.05)); let sm = null; pdel(g, '#c8443a', q => { q.f('#c8443a', { ru: .35, sp: .8, pr: .7 }).ror([[0, 0, -.4], [.02, 0, .6], [.05, 0, 1.5], [.06, 0, 1.98], [.0, -.05, 2.22], [-.14, -.16, 2.36]], u => .155 - .05 * u * u, { n: 12 }).f('#f2e4c8', { ru: .6 }).ror([[.0, -.13, .2], [.03, -.14, .9], [.05, -.13, 1.5]], .022, { n: 6 }).f('#5a3a24', { ru: .8 }).boks(.02, -.15, .62, .30, .10, .10, .03).boks(.02, -.19, .80, .24, .08, .07, .02); psma(q, -.03, -.13, 1.86, .085); psma(q, .15, -.12, 1.84, .075); q.f('#f6faff', { ru: .5 }).kule(-.06, -.06, 2.40, .15, .10, .05); });
    pdel(g, '#3a1410', q => q.f('#3a1410', { ru: .8 }).ror([[-.05, -.17, 1.60], [.05, -.19, 1.56], [.15, -.17, 1.61]], .020, { n: 6 })); g.rotation.y = -.16; g.rotation.z = -.2; (s.gyng = s.gyng || []).push(t => { g.rotation.y = -.16 + .035 * Math.sin(t * .07) + (t % 190 < 8 ? .05 * Math.sin((t % 190) * 1.6) : 0); });
  }));

  // ---------------------------------------------------------------- whoever stands still for long enough begins to hum along
  const ps = K.pfSteg; let nt = 0, nyn = 0; K.pfSteg = s => {
    ps(s); const d = K.dott, kan = Lyd.nynner && d && d.vis && !K.busy && !K.near && !K.inCut && !d.path && K.mode === 'gaa' && !K.robot;
    if (nyn) { if (!kan || d.clip !== 'synger') { nyn = 0; if (d && d.clip === 'synger') d.stand(); } return; }
    nt = kan && d.clip === 'idle' ? nt + 1 : 0; if (nt > 20) { nt = 0; nyn = 1; d.set('synger'); }
  };

  // One of the trees behind the camera at the tower had come round in front of it
  const pt = K.paafunn; K.paafunn = s => {
    pt(s); if (s.name !== 'taarn' || s.felt) return; s.felt = 1; const m = s.deler[''], P = m.d.P; let n = 0; m.traverse(o => { const q = o.geometry && o.geometry.index; if (!q || o.felt) return; o.felt = 1; const I = q.array, A = o.geometry.attributes.position; if (A.count * 3 !== P.length) return; for (let i = 0; i < I.length; i += 3) { const v = I[i] * 3; if (P[v] > -1.4 && P[v] < 3.4 && P[v + 1] > -15.4 && P[v + 1] < -12 && P[v + 2] > .9) { I[i + 1] = I[i + 2] = I[i]; n++; } } q.needsUpdate = true; });
  };

  // ---------------------------------------------------------------- what stands closest to us ducks when somebody comes by behind it
  const dukk = (n, a, b, z) => { const k = KAMERA[n], f0 = k && k.foran; if (!f0) return; k.foran = function (s, q) { const N = K.dyn.children.length; f0.call(this, s, q); const M = K.dyn.children.slice(N).flatMap(o => o.rmm ? o.children : [o]).map(o => [o, o.position.z]); let u = 0; (s.gyng = s.gyng || []).push(() => { const d = K.dott, p = d && d.vis && K.skjerm(d.x, d.y, 1), t = p && !p.bak && p.x > K.css.w * a && p.x < K.css.w * b ? 1 : 0; u += (t - u) * .14; for (const [o, z0] of M) o.position.z = z0 + z * u; }); }; if (SC[n] && SC[n].kam) SC[n].kam.foran = k.foran; };
  dukk('hage', .18, .46, -2.6); dukk('bord', .74, 1.1, -2.8);
}
