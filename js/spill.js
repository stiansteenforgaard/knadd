// KNADD: walking about in the world. Dott, the camera in your fingers, the things you can touch, and moving between places.
'use strict';
let ventnr = 1;
const SC = K.SC = {};
const V = .235, VR = .43, DEG = Math.PI / 180;
K.busy = false; K.stikke = { x: 0, y: 0, on: false };

// ---------------------------------------------------------------- finding a way
K.fri = function (s, x, y) { const f = s.def && s.def.fri; if (f) { const v = f(x, y); if (v !== undefined) return v; } return s.hoyde(x, y) != null; };
const trang = s => { if (s.tr) return s.tr; const n = s.m.nett, G = s.G, t = s.tr = new Uint8Array(n.nx * n.ny); for (let j = 0; j < n.ny; j++) for (let i = 0; i < n.nx; i++) { let c = 0; for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) { const x = i + a, y = j + b; if (x < 0 || y < 0 || x >= n.nx || y >= n.ny || G[y * n.nx + x] === 255) c = Math.max(c, Math.abs(a) <= 1 && Math.abs(b) <= 1 ? 2 : 1); } t[j * n.nx + i] = c; } return t; };
// Best way over the floor. If the goal cannot be reached, the way leads as close as it gets.
K.vei = function (s, x0, y0, x1, y1) {
  const n = s.m.nett, N = n.nx * n.ny, tr = trang(s), ci = x => clamp(Math.round((x - n.x) / n.h), 0, n.nx - 1), cj = y => clamp(Math.round((y - n.y) / n.h), 0, n.ny - 1), px = i => n.x + i * n.h, py = j => n.y + j * n.h, fr = (i, j) => K.fri(s, px(i), py(j)), hz = s.ground ? (i, j) => { const v = s.hoyde(px(i), py(j)); return v == null ? 255 : (v + 1) * 62.5; } : (i, j) => s.G[j * n.nx + i];
  x1 = clamp(x1, px(0) - n.h / 2, px(n.nx - 1) + n.h / 2); y1 = clamp(y1, py(0) - n.h / 2, py(n.ny - 1) + n.h / 2); // a finger may point beyond the edge of the map, the feet may not
  let si = ci(x0), sj = cj(y0); if (!fr(si, sj)) { let b = 1e9, q = null; for (let j = -7; j <= 7; j++) for (let i = -7; i <= 7; i++) { const a = si + i, c = sj + j; if (a < 0 || c < 0 || a >= n.nx || c >= n.ny || !fr(a, c)) continue; const d = i * i + j * j; if (d < b) { b = d; q = [a, c]; } } if (!q) { for (let j = 0; j < n.ny; j++) for (let i = 0; i < n.nx; i++) if (fr(i, j)) { const d = (px(i) - x0) ** 2 + (py(j) - y0) ** 2; if (d < b) { b = d; q = [i, j]; } } if (!q) return [[x0, y0]]; } [si, sj] = q; }
  const gi = ci(x1), gj = cj(y1), g = new Float32Array(N).fill(1e9), fra = new Int32Array(N).fill(-1), lukk = new Uint8Array(N), H = [], h = (i, j) => { const a = Math.abs(i - gi), b = Math.abs(j - gj); return Math.max(a, b) + .414 * Math.min(a, b); }, opp = (k, v) => { let c = H.length; H.push([v, k]); while (c) { const p = c - 1 >> 1; if (H[p][0] <= v) break; H[c] = H[p]; c = p; } H[c] = [v, k]; }, ned = () => { const r = H[0], e = H.pop(); if (H.length) { let c = 0; for (;;) { let l = 2 * c + 1; if (l >= H.length) break; if (l + 1 < H.length && H[l + 1][0] < H[l][0]) l++; if (H[l][0] >= e[0]) break; H[c] = H[l]; c = l; } H[c] = e; } return r[1]; };
  const st = sj * n.nx + si; g[st] = 0; opp(st, h(si, sj)); let best = st, bh = h(si, sj); while (H.length) { const k = ned(); if (lukk[k]) continue; lukk[k] = 1; const i = k % n.nx, j = (k - i) / n.nx, hk = h(i, j); if (hk < bh) { bh = hk; best = k; } if (i === gi && j === gj) break; const z = hz(i, j); for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { if (!a && !b) continue; const x = i + a, y = j + b; if (x < 0 || y < 0 || x >= n.nx || y >= n.ny) continue; const q = y * n.nx + x; if (lukk[q] || !fr(x, y) || a && b && (!fr(x, j) || !fr(i, y))) continue; { const w = hz(x, y); if (z !== 255 && w !== 255 && Math.abs(w - z) > 30) continue; } const c = g[k] + (a && b ? 1.414 : 1) * (1 + tr[q] * .7); if (c < g[q]) { g[q] = c; fra[q] = k; opp(q, c + h(x, y)); } } }
  const P = []; for (let k = best; k >= 0; k = fra[k]) { const i = k % n.nx; P.push([px(i), py((k - i) / n.nx)]); } P.reverse(); if (best === gj * n.nx + gi) { if (P.length > 1) P[P.length - 1] = [x1, y1]; else P.push([x1, y1]); }
  const syn = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.ceil(L / (n.h * .5)); let pz = s.hoyde(a[0], a[1]); for (let q = 1; q <= m; q++) { const x = lerp(a[0], b[0], q / m), y = lerp(a[1], b[1], q / m); if (!K.fri(s, x, y)) return false; const z = s.hoyde(x, y); if (z != null && pz != null && Math.abs(z - pz) > .3) return false; pz = z; const i = ci(x), j = cj(y); if (tr[j * n.nx + i] > 1 && q > 2 && q < m - 1) return false; } return true; };
  const R = [[x0, y0]]; let a = 0; while (a < P.length - 1) { let b = P.length - 1; while (b > a + 1 && !syn(a ? P[a] : [x0, y0], P[b])) b = b - a > 12 ? b - 4 : b - 1; a = b; R.push(P[a]); } R.shift(); if (!R.length) R.push(P[0] || [x0, y0]); R.naer = bh; return R;
};

// ---------------------------------------------------------------- Dott
Figure.prototype.mot = function (p, naa) { const dx = p.x - this.x, dy = p.y - this.y; if (Math.hypot(dx, dy) < .05) return; const a = Math.atan2(dx, -dy); if (naa) this.yaw = a; this.vil = a; };
Figure.prototype.kikk = function (naa) { const a = K.near && K.near.kam ? 0 : K.cam.tyaw + (K.scene && K.scene.def && K.scene.def.kam && K.scene.def.kam.yaw || 0); if (naa) this.yaw = a; this.vil = a; };
// While somebody talks, nobody turns their back on the reader: a quarter turn towards the other one, and the rest is done with the eyes.
K.kamyaw = () => K.cam.tyaw + (K.scene && K.scene.def && K.scene.def.kam && K.scene.def.kam.yaw || 0);
Figure.prototype.motHalvt = function (p, m = .92) { const v0 = this.vil; this.vil = null; this.mot(p); if (this.vil == null) { this.vil = v0; return; } const k = K.kamyaw(); let v = vinkel(this.vil - k); if (Math.abs(v) > 2.9) v = Math.sign(this.siden || -this.x || 1) * m; this.vil = k + clamp(v, -m, m); };
// Seen from where we stand, is Dott in front of the one he is talking to? Then he takes a step to the side.
K.tilside = async function (f) {
  const d = K.dott, s = K.scene; if (!f || f.stiv || !f.vis || !d.vis || K.mode !== 'gaa' || K.near || K.inCut || K.utsnitt || K.skip || K.robot || !K.actors.includes(d)) return; const k = K.kamyaw(), c = Math.cos(k), n = Math.sin(k), ux = d.x - f.x, uy = d.y - f.y, a = ux * c + uy * n, b = -ux * n + uy * c, br = Math.max(1.25, .75 + (f.vid || .6) * (f.scale || 1) * .8); if (b > .25 || b < -6 || Math.abs(a) > br - .25) return;
  for (const g of [Math.sign(a) || 1, -(Math.sign(a) || 1)]) for (const q of [Math.max(b, -1.6), b, -.5]) { const x = f.x + g * br * c - q * n, y = f.y + g * br * n + q * c; if (K.fri(s, x, y) && Math.abs((s.hoyde(x, y) || 0) - d.z) < .4) { d.siden = -g; await d.walk(x, y); return; } }
};
// Two who talk: as near as both of them fit, with their feet above the words, and leaning towards whoever has the word.
K.tofok = function (f, w = .5) {
  const c = K.cam, d = K.dott, D = K.scene.def && K.scene.def.kam || {}, vh = K.kamAvstand() * Math.tan((D.fov || 32) * Math.PI / 360) * 2, k = K.kamyaw(), a = Math.abs((f.x - d.x) * Math.cos(k) + (f.y - d.y) * Math.sin(k)), lav = K.css.h < 520, bz = Math.min(d.z, f.z), z = bz + (lav ? .95 : 1.15), topp = Math.max(d.z + 2.35 * (d.scale || 1), f.z + (f.hel || 1.9) * (f.scale || 1)) - z + .2;
  if (K.fok !== 2) { K.focus(f, 1.2); K.fokz = clamp(Math.min(vh * .5 / topp, vh * K.css.w / K.css.h * .74 / (a + 2.3)), 1.05, 1.46) * (D.tett || 1); K.fok = 2; } K.fokf = f; c.tz = K.fokz; c.tzz = z; c.tx = lerp(d.x, f.x, w); c.ty = lerp(d.y, f.y, w) * .8; c.rate = 2.0;
};
K.sving = (f, m = .7) => { if (f.vil == null) return; const d = vinkel(f.vil - f.yaw); if (Math.abs(d) < .03) { f.yaw = f.vil; f.vil = null; } else f.yaw += clamp(d * .6, -m, m); };
const SER = { bank: 1, ler: 1, synger: 1, strekk: 1, nyser: 1, holde: 1, sitt: 1, show: 1, wave: 1, shrug: 1, dance: 1, squash: 1, burp: 1, scared: 1, scratch: 1 };
K.dottInit = function () {
  const d = K.dott = new Figure('idle'); d.isDott = true; d.path = null; d.idleT = 0;
  const st = d.step.bind(d), se = d.set.bind(d);
  d.set = (c, o) => { if (SER[c] && !d.path) d.kikk(); return se(c, o); };
  d.step = function () { K.sving(d, d.path ? .9 : .6); d.move(); st(); };
  d.stand = () => { d.flip = false; if (d.clip !== 'idle') d.set('idle'); };
  const ned = () => { const s = K.scene; d.z = s.gulv(d.x, d.y); }; const gang = () => { const c = K.hysj() ? 'liste' : 'walkR'; if (d.clip !== c) se(c); }, steg = run => { if (d.f % 4 === 1) K.trinn((d.clip === 'liste' ? .12 : run ? .5 : .36) * (K.scene.stepv || 1)); };
  d.move = function () {
    const p = d.path, S0 = K.stikke;
    if (!p) {
      if (S0.on && !K.busy && !K.near && K.mode === 'gaa' && d.vis) return d.styr(S0); if (d.gikk) { d.gikk = 0; d.stand(); }
      if (!K.busy && d.clip === 'idle' && d.vis && K.mode === 'gaa' && !K.near) { const a = vinkel(d.yaw - K.cam.yaw); if (++d.idleT > 14 && Math.abs(a) > .96 && d.vil == null) d.vil = K.cam.yaw + Math.sign(a) * .8; if (d.idleT > 170) { d.idleT = 0; K.ledig(); } } return;
    }
    d.idleT = 0; if (K.skip) { const e = p.pts[p.pts.length - 1]; d.x = e[0]; d.y = e[1]; return d.arrive(true); }
    let v = (K.hysj() ? V * .62 : p.run ? VR : V) * K.skritt(); while (v > 0 && p.i < p.pts.length) { const q = p.pts[p.i], dx = q[0] - d.x, dy = q[1] - d.y, L = Math.hypot(dx, dy); if (L > .02) d.vil = Math.atan2(dx, -dy); if (L <= v) { d.x = q[0]; d.y = q[1]; v -= L; p.i++; } else { d.x += dx / L * v; d.y += dy / L * v; v = 0; } } ned(); steg(p.run); K.naerKnott(); if (p.i >= p.pts.length) d.arrive(true);
  };
  // steering with the thumb
  d.styr = function (q) {
    const l = Math.hypot(q.x, q.y); if (l < .12) { if (d.gikk) { d.gikk = 0; d.stand(); } return; } const y = K.cam.yaw + (K.scene.def.kam && K.scene.def.kam.yaw || 0), wx = q.x * Math.cos(y) - q.y * Math.sin(y), wy = q.x * Math.sin(y) + q.y * Math.cos(y), a = Math.atan2(wy, wx), run = l > .86, v = (run ? VR : lerp(.12, V, Math.min(1, l / .7))) * K.skritt(); d.idleT = 0; d.vil = Math.atan2(wx, -wy); if (d.clip !== 'walkR' && d.clip !== 'liste' || !d.gikk) { gang(); d.gikk = 1; }
    const z0 = K.scene.hoyde(d.x, d.y); let ok = false; for (const o of [0, .35, -.35, .7, -.7, 1.1, -1.1]) { const x = d.x + Math.cos(a + o) * v * Math.cos(o), yy = d.y + Math.sin(a + o) * v * Math.cos(o); if (!K.fri(K.scene, x, yy)) continue; const z = K.scene.hoyde(x, yy); if (z != null && z0 != null && Math.abs(z - z0) > .5) continue; d.x = x; d.y = yy; ok = true; break; }
    if (!ok && z0 == null && !K.fri(K.scene, d.x, d.y)) { const p = K.vei(K.scene, d.x, d.y, d.x, d.y)[0]; d.x = lerp(d.x, p[0], .3); d.y = lerp(d.y, p[1], .3); } ned(); if (ok) steg(run); K.naerKnott(); if (Math.abs(q.x) > .5 && K.scene.m.ute) K.cam.tyaw += vinkel(Math.atan2(-wx, wy) * 1 - K.cam.tyaw) * .012;
    // walking into a way out takes it
    for (const h of spots()) if (h.exit && !(h.locked && h.locked())) { const p = K.plass(h), g = K.gaaTil(h); if (!p || !g) continue; const e = Math.hypot(g[0] - d.x, g[1] - d.y), f = Math.hypot(p.x - d.x, p.y - d.y); if ((e < .55 || f < .8) && (p.x - d.x) * wx + (p.y - d.y) * wy > .25 * f * l) { q.on = false; UI.stikke(null); d.gikk = 0; d.stand(); return void K.run(() => h.fn(true)); } }
  };
  d.arrive = function (ok) { const p = d.path; d.path = null; if (!p) return; d.stand(); p.ok(ok); };
  d.stop = () => { if (d.path) d.arrive(false); };
  // Goes to a floor point. Resolves to false if the player changed their mind on the way.
  d.walk = function (x, y, run = false) {
    if (d.path) { const o = d.path; d.path = null; o.ok(false); } d.gikk = 0; if (Math.hypot(x - d.x, y - d.y) < .08) return Promise.resolve(true); const s = K.scene; let pts;
    if (!s.G) pts = [[x, y]]; else { pts = K.vei(s, d.x, d.y, x, y); const e = pts[pts.length - 1]; if (K.busy && Math.hypot(e[0] - x, e[1] - y) > .1) pts.push([x, y]); if (!K.busy && pts.length === 1 && Math.hypot(e[0] - d.x, e[1] - d.y) < .12) return Promise.resolve(true); }
    return new Promise(ok => { d.path = { pts, i: 0, run, ok }; gang(); });
  };
  // Plays a clip once, then stands still again.
  d.act = async function (c, o) { await d.play(c, o); if (d.clip === c) d.stand(); };
};
// Reaching out for something: turns towards it first.
K.ta = async function (fn, p) { const d = K.dott; if (p) d.mot(Array.isArray(p) ? { x: p[0], y: p[1] } : p); await d.play('use', { to: 5 }); fn && await fn(); await d.play('use', { from: 5 }); d.stand(); };

// Runs a piece of story with the controls off.
K.run = async function (fn) { if (K.busy) return; K.busy = true; K.stikke.on = false; UI.stikke(null); K.dott.gikk = 0; $('ting').style.opacity = .55; try { await fn(); } catch (e) { console.error(e); K.feil = (K.feil || 0) + 1; } K.busy = false; $('ting').style.opacity = 1; K.dott.idleT = 0; if (K.dott.clip !== 'idle' && !K.dott.path && K.mode === 'gaa' && K.dott.vis) K.dott.stand(); if (K.fok) K.unfocus(); };
// The same, with a skip button.
// A film inside a film belongs to the outer one: one press skips all of it, and only the outer one gives the buttons back.
K.filmer = 0; let filmgen = 0;
// Back to the title, or into another save: whatever was being shown is over, and must not come back and take the buttons away.
K.filmslutt = () => { filmgen++; K.filmer = 0; K.skip = false; K.inCut = false; };
K.film = async function (fn, hold) { const m = UI.m, ytre = K.inCut, gen = filmgen; K.filmer++; K.inCut = true; UI.mode('film'); try { await fn(); } catch (e) { console.error(e); K.feil = (K.feil || 0) + 1; } if (gen !== filmgen) return; K.filmer--; if (ytre) return UI.mode('film'); K.skip = false; K.inCut = false; UI.mode(hold ? 'film' : m === 'tittel' ? 'tom' : m); };

// ---------------------------------------------------------------- people
// Everyone Dott can talk to: how they are written, the colour of the name and the voice.
const FOLK = K.FOLK = {};
K.folkInn = function (s) { s.folk = {}; const F = s.def.folk || {}; for (const n in F) { const q = typeof F[n] === 'function' ? F[n]() : F[n]; if (!q) continue; K.sett1(s, n, q); const F2 = FOLK[n]; if (F2 && F2[2]) for (let i = 0; i < F2[3]; i++) Lyd.get('v_' + F2[2] + i); } };
K.sett1 = function (s, n, q) { const f = new Figure((q.clip || n + '_idle'), q.x, q.y, q.z ?? s.gulv(q.x, q.y)); f.scale = q.s || 1; f.yaw = f.lyaw = f.grunn = q.yaw || 0; f.navn = n; f.f = Math.floor(Math.random() * 6); f.stiv = q.stiv; s.folk[n] = f; K.actors.push(f); return f; };
let sv0 = 0;
K.si = async function (n, t, o = {}) {
  const s = K.scene || {}, f = o.fig || K.near && K.near.B && K.near.B.vf && K.near.B.vf[n] || s.folk && s.folk[n], F = FOLK[n] || [n, '#ffc53d', null], a = o.anim || (f && K.man.fig[f.clip.replace('_idle', '') + '_snakk'] ? f.clip.replace('_idle', '') + '_snakk' : n + '_snakk'); if (f && !f.stiv && K.dott.vis && !K.near) { if (!f.laas) f.mot(K.dott); if (Math.hypot(f.x - K.dott.x, f.y - K.dott.y) < 9) K.mode === 'gaa' && !K.inCut && !K.utsnitt || K.dott.halvt ? K.dott.motHalvt(f, K.dott.halvt || .92) : K.dott.mot(f); if ((!K.fok || K.fok === 2) && !K.inCut) { const c = K.cam, { tx, ty, tzz, tz, rate, follow } = c; K.tofok(f, .66); if (K.tett) Object.assign(c, { tx, ty, tzz, tz, rate, follow }); } }
  let b = a; if (f && !f.stiv && K.man.fig[a]) { const h = Lyd.humor(F[0], t), q = h && a.replace('_snakk', ['', '_lav', '_stor', '_stopp'][h]); if (q && K.man.fig[q]) { await K.loadClips([q]); b = q; } }
  return K.say(F[0], o.v || (F[2] ? F[2] + (sv0++ % (F[3] || 4)) : null), t, { fig: f, ...o, anim: K.man.fig[b] ? b : null });
};
// One line in every talk is seen from close by: a cut in, the line, a cut back. Which one: the last thing they say before Dott answers short, or simply the last.
// how much of the height the picture takes in, for those whose face is a small part of them
const NAERV = { ambolt: 1.5, kork: 1.3, laan: 1.3, ekko: 1.9, lola: 1.55, kvist: 1.65 };
const NAERT = { ekko: .56, kvast: .50, kj: .72, murstein: .74, ambolt: .945, noste: .72, arne: .9, lola: .66, kork: .79, laan: .79, kvist: .64, knadd: .80, katt: .72, kikk: .8, gjaer: .6, sno: .74, skaal: .8 };
K.naerlinje = function (L) {
  if (K.robot && !K.robotnaer || !L.length || K.mode !== 'gaa' || K.near || K.inCut || K.utsnitt || K.skip) return -1; let best = -1, p = 0;
  const kort = L.length < 4; for (let i = kort ? 0 : 1; i < L.length; i++) { const m = /^(\w+): (.*)$/s.exec(L[i]); if (!m || m[1] === 'dott' || !FOLK[m[1]] || kort && S.mott && S.mott[m[1]]) continue; const S0 = K.scene || {}, f = S0.folk && S0.folk[m[1]] || S0[m[1]]; if (!f || !f.vis || f.stiv || !f.hel) continue; const n = m[2].length, neste = L[i + 1]; let q = L.length < 2 ? 1 : i / L.length; if (n >= 16 && n <= 90) q += 1; if (n > 130) q -= 1; if (/\.\.\.|\?$/.test(m[2])) q -= .3; if (neste && !/^\w+: /.test(neste) && neste.length < 40) q += .8; if (i === L.length - 1) q += .5; if (q > p) { p = q; best = i; } }
  return best;
};
// A long talk gets a second look from close by, at somebody else or a good bit away from the first
K.naerlinjer = function (L) {
  { const Q = naerlinjer(L), S0 = K.scene || {}, I = L.map((l, i) => i).filter(i => { if (!BILDE[L[i]]) return; const m = /^(\w+): /.exec(L[i])[1], f = S0.folk && S0.folk[m] || S0[m]; return f && f.vis && !f.stiv && f.hel; }); return Q.length && I.length ? [...Q.filter(q => !I.some(i => Math.abs(q - i) < 2)), ...I].sort((a, b) => a - b) : Q; }
};
const naerlinjer = function (L) {
  const q = K.naerlinje(L); if (q < 0 || L.length < 5) return q < 0 ? [] : [q]; const hv = i => (/^(\w+): /.exec(L[i]) || [])[1]; let to = -1, p = 0;
  for (let i = 1; i < L.length; i++) { const n = hv(i); if (!n || n === 'dott' || !FOLK[n] || Math.abs(i - q) < 2 || L[i].length > 110) continue; const S0 = K.scene || {}, f = S0.folk && S0.folk[n] || S0[n]; if (!f || !f.vis || f.stiv || !f.hel) continue; const v = 1 + (n !== hv(q) ? 1.2 : 0) + Math.min(3, Math.abs(i - q)) * .3; if (v > p) { p = v; to = i; } }
  return to < 0 ? [q] : [q, to];
};
// What one does after the driest thing anybody has said today: nothing, and it is seen from close by.
const STUM = new Set(['kork: Jeg er laget av kork. Jeg får det ikke til.', 'kvast: Kvist teller vedskiene. Jeg teller Kvist. Det blir én hver gang.', 'kvast: Kvist sier at vi tenker det samme. Jeg har tenkt på noe annet hele tida.', 'kvast: Og jeg har den når det brenner noe.', 'noste: Jeg har åtte bein og ingen ører. Jeg hører med føttene.', 'flaks: Utsikten er gratis. Det er nedturen man må spare til.', 'fisk: Vi er knuten.', 'halvor: Jeg har spist en. Det er nesten det samme. Takk, Dott.', 'gjaer: Vet du hva jeg liker best med deig? Den tar imot.', 'stempel: Du kan skyve dem, men ikke dra. Det er regelen. Jeg skrev den selv.', 'stempel: Trekk kølapp!', 'katt: Du forstyrrer ikke i det hele tatt. Det er det som forstyrrer.', 'katt: Jeg kunne ha hjulpet deg. Jeg sier bare at jeg kunne.', 'katt: Jeg ser deg best bakfra. Det er ikke et kompliment. Jo.', 'lola: Den satt i halsen i hele høst, skatt. Ta den. Jeg har to til.', 'sno: Takk. Da vet vi det.', 'sno: Nei da. Litt i kantene.', 'bjorn: Å. Ja. Fisk.', 'kikk: Du er for nær. Jeg ser ingenting som er nærmere enn en dal.', 'kikk: Da står du feil. Alle står feil i begynnelsen.', 'jokul: Jeg vet det. Jeg har gledet meg i tre hundre år.', 'murstein: Hjelm på! Nei. Hår av leire. Holder.', 'murstein: Nei. Men ingen vei tilbake. Derfor spørsmålet to ganger. Alltid to.', 'ambolt: Hver bulk er en jobb. Jeg har fire tusen.', 'aare: Jeg heter Åre. Jeg er åra.', 'ekko: Rop noe, så sier jeg det tilbake. Men bare hvis jeg er enig.', 'uf2: Med sangen!', 'skaal: God kveld. Tørk dem. Og beina. Og resten.', 'skaal: Sa jeg det? Så uoppdragent av meg.', 'skaal: Alle andre har gjort det.', 'arne: Den i midten er litt bløt.', 'kj: Smal. Jeg var smal.', 'kj: Jeg svarte at det går over.', 'kj: Jeg var baron. Nå er jeg i kollektivtrafikken. Se på rullen min.', 'kj: Hittil ingen.', 'kj: Neste gang tenker jeg lenger.', 'lola: Jeg har fortsatt lakris på stemmen etter i går. Det skal være slik.', 'uf1: Folk kommer til å se at vi mangler ting.']);
K.stumt = async function (n) {
  const c = K.cam, d = K.dott, s = K.scene || {}, f = s.folk && s.folk[n] || s[n]; if (K.robot && !K.robotnaer || K.mode !== 'gaa' || K.near || K.inCut || K.utsnitt || K.skip || !d.vis || !d.hel) return;
  const g = { tx: c.tx, ty: c.ty, tzz: c.tzz, tz: c.tz, rate: c.rate, follow: c.follow, tpitch: c.tpitch, tyaw: c.tyaw }, v0 = d.vil, fov = Math.tan(((s.def && s.def.kam && s.def.kam.fov) || 32) * Math.PI / 360) * 2, vf = f && f.vis; await K.loadClips(['stum']); d.set('stum', { loop: false }); if (f) d.motHalvt(f, .62); if (f && Math.hypot(f.x - d.x, f.y - d.y) < 1.5) f.vis = false;
  try { c.tx = d.x; c.ty = d.y; c.tzz = d.z + 1.62 * d.scale; c.tz = K.kamAvstand() * fov / (1.62 * d.scale) / c.user; c.rate = 9; c.tpitch = .04 - ((s.def && s.def.kam && s.def.kam.pitch) || 0); c.snap = true; K.camera(.02); await K.wait(.5); d.vil = K.kamyaw(); await K.wait(1.0); } finally { d.stand(); if (f) f.vis = vf; d.vil = v0; Object.assign(c, g); c.snap = true; }
};
// Four of them are met with the camera somewhere in particular: v how much height, z how far up them, p from above or (less than nothing) from below
const BILDE = { 'ekko: Aaaaaaaaaaa.': { v: 1.80, z: .525, p: .0, dx: -.10 }, 'skaal: God kveld. Tørk dem. Og beina. Og resten.': { v: 1.92, z: .70, p: -.34 }, 'kork: Jeg er laget av kork. Jeg får det ikke til.': { v: .84, p: .02 }, 'laan: Klebrige fingre?': { v: 1.12, z: .755, p: .02, dx: -.12 }, 'laan: Mor Mose. Hun har aldri klart å si nei.': { v: 1.20, p: .05, dx: -.08 } };
K.naert = async function (n, f, fn, tekst) {
  const c = K.cam, d = K.dott, g = { tx: c.tx, ty: c.ty, tzz: c.tzz, tz: c.tz, rate: c.rate, follow: c.follow, tpitch: c.tpitch, tyaw: c.tyaw }, y0 = f.yaw, l0 = f.laas, v0 = d.vis, sk = f.scale || 1, h = (n === 'noste' ? 2.0 : f.hel || 1.9) * sk, fov = Math.tan(((K.scene.def && K.scene.def.kam && K.scene.def.kam.fov) || 32) * Math.PI / 360) * 2, lang = tekst && tekst.length > (K.css.h < 520 ? 34 : 46) ? 1 : 0, vil = ((BILDE[n + ': ' + tekst] || {}).v || NAERV[n] || clamp(h * .92, 1.25, 2.9)) * (1 + .12 * lang), B0 = BILDE[n + ': ' + tekst] || {}, hode = f.z + h * (B0.z || NAERT[n] || .74), ky = K.scene.def && K.scene.def.kam && K.scene.def.kam.yaw || 0;
  f.laas = 1; f.yaw = f.lyaw = clamp(vinkel(f.vil ?? f.yaw), -.46, .46) + (K.cam.tyaw + ky) * .6; f.vil = null; if (Math.abs(d.x - f.x) < Math.max(1.5, K.css.w / K.css.h * .72) * vil) d.vis = false; c.tx = f.x - Math.sign(d.x - f.x || 1) * -vil * .10 + (B0.dx || 0); c.ty = f.y - (n === 'ambolt' ? .8 * sk : 0); c.tzz = hode - vil * (lang ? .20 : .10); // two lines of words: the face moves up out of their way
  c.tz = K.kamAvstand() * fov / vil / c.user; c.rate = 9; c.tpitch = (B0.p ?? (n === 'kj' ? .30 : .05)) - ((K.scene.def && K.scene.def.kam && K.scene.def.kam.pitch) || 0); if (n === 'noste') c.tyaw = .34; c.snap = true; K.camera(.02);
  K.tett = 1; try { await fn(); } finally { K.tett = 0; f.yaw = f.lyaw = y0; f.laas = l0; d.vis = v0; Object.assign(c, g); c.snap = true; }
};
// A talk written as a list: 'name: words' or 'words' for Dott.
// While Dott talks, the one he is talking to listens, each in their own way.
K.lytter = async function (L, i, fn) {
  const s = K.scene || {}, hvem = l => { const m = /^(\w+): /.exec(l || ''); return m && m[1] !== 'dott' ? m[1] : null; }; let n = null; for (let j = i - 1; j >= 0 && !n; j--) n = hvem(L[j]); for (let j = i + 1; j < L.length && !n; j++) n = hvem(L[j]);
  const f = n && (s.folk && s.folk[n] || s[n]), c = f && f.set && f.clip, k = c && (/_idle$/.test(c) ? c.replace('_idle', '_lytt') : c + '_lytt'); if (!f || f.stiv || !f.vis || !K.man.fig[k]) return fn();
  await K.loadClips([k]); if (f.clip === c) f.set(k); try { return await fn(); } finally { if (f.clip === k) f.set(c); }
};
K.prat = async function (...A) { const L = A.flat(), Q = K.naerlinjer(L); { const m = L.map(l => /^(\w+): /.exec(l)).find(m => m && m[1] !== 'dott' && FOLK[m[1]]); if (m && K.scene) { const f = K.scene.folk && K.scene.folk[m[1]]; await K.tilside(f); if (f && !f.stiv && f.vis && K.dott.vis && K.mode === 'gaa' && !K.near && !K.inCut && !K.utsnitt) K.dott.motHalvt(f); } } for (const [i, l] of L.entries()) { const m = /^(\w+): (.*)$/s.exec(l); if (K.fok === 2 && K.fokf && !K.inCut && K.mode === 'gaa' && (!m || m[1] === 'dott')) K.tofok(K.fokf, .36); if (m && m[1] === 'dott') await K.lytter(L, i, () => K.dottSay(m[2])); else if (m && FOLK[m[1]]) { const f = Q.includes(i) && K.scene && (K.scene.folk && K.scene.folk[m[1]] || K.scene[m[1]]); if (f) (S.mott = S.mott || {})[m[1]] = 1; if (f) await K.naert(m[1], f, () => K.si(m[1], m[2], { fig: f }), m[2]); else await K.si(m[1], m[2]); if (STUM.has(l)) await K.stumt(m[1]); if (K.GJOR && K.GJOR[l]) await K.GJOR[l](); } else await K.lytter(L, i, () => K.dottSay(l)); } };

// ---------------------------------------------------------------- going places
const sist = [];
K.go = async function (name, from, opt = {}) {
  const def = SC[name], d = K.dott, was = K.busy; K.busy = true; UI.clear(); K.mode = null; K.stikke.on = false; UI.stikke(null); d.gikk = 0;
  if (K.scene && !opt.cut) await K.irisTo(0, d.vis && K.actors.includes(d) ? d : null, .5); else { K.iris.r = opt.cut ? K.iris.r : 0; }
  const old = K.scene; K.scene = null; K.actors.forEach(a => a.bort && a.bort()); K.actors = []; K.over = []; K.tomt(); if (old && old.def && old.def.leave) old.def.leave(old); if (old && old.name !== name) old.free();
  let slow = setTimeout(() => { $('vent').hidden = false; }, 700); const s = old && old.name === name ? old : new K.Scene(name); s.def = def; s.on.clear(); s.rydd = 0; const folk = Object.keys(def.folk || {}).flatMap(n => [n + '_idle', n + '_snakk']).filter(n => K.man.fig[n]);
  for (;;) { try { await Promise.all([s.alle ? 0 : s.load(), K.loadClips(['idle', 'wake', 'dance', ...(name === 'mose' || name === 'bjorn' ? ['liste'] : []), ...(def.clips || []), ...folk, ...K.knottKlipp(name)])]); break; } catch (e) { console.warn(e); $('vent').hidden = false; $('vent').textContent = 'Får ikke hentet leira. Prøver igjen.'; await new Promise(r => setTimeout(r, 2500)); } } clearTimeout(slow); $('vent').hidden = true; $('vent').textContent = ['Henter leire', 'Ruller ut gulvet', 'Heiser opp himmelen', 'Stiller opp folk', 'Retter på trærne', 'Sier fra at du kommer'][ventnr++ % 6] + ' …';
  { const h = S.g && S.g.hvor, L = K.LAND && K.LAND[h]; Lyd.taleklar(h === 'ovn' ? 'land7' : L && L.t ? 'land' + L.t : ''); }
  sist.push(name); while (sist.length > 7) { const u = sist.shift(); if (!sist.includes(u)) K.slipp('tre/s_' + u + '.bin'); } K.glem([...(def.clips || []), ...folk]);
  s.stepv = def.stepv; s.ground = def.ground || null; s.tr = null; K.lysn = 1; K.scene = s; K.w.add(s.g); s.tenn(); K.utsnitt = null; K.cam.nyaw = K.cam.ntyaw = null; K.cam.zoom = K.cam.tz = 1; K.cam.rate = 3.2; K.cam.tx = null; K.fok = 0; K.cam.tyaw = K.cam.yaw = 0; K.cam.tpitch = K.cam.pitch = def.kam && def.kam.p || .24; Object.assign(d, { vis: true, scale: def.stor || 1, z: 0, flip: false, alpha: 1, rot: 0, pitch: 0, dx: 0, dy: 0, bias: 0, path: null, vil: null, glow: null, tint: null }); d.stand();
  K.actors = [d]; K.knottIn(name); K.cam.follow = d; S.sc = opt.nosave ? S.sc : name; K.mode = 'gaa'; UI.mode('spill');
  if (def.music && !opt.keepMusic) Lyd.music(typeof def.music === 'function' ? def.music() : def.music); Lyd.ambience(typeof def.amb === 'function' ? def.amb() : def.amb || null); K.klang(name);
  // stand by the way we came in
  const inn = def.inn && (def.inn[from] || def.inn.alt), hx = inn || (() => { const h = (def.spots || []).find(h => h.exit === from); const g = h && K.gaaTil(h); return g && [g[0] * .93, g[1]]; })(); if (hx) { const q = !inn && Math.abs(hx[0]) < 1 && val(def.start); d.x = q ? q[0] : hx[0]; d.y = hx[1]; if (hx[2] != null) K.cam.tyaw = hx[2]; } else { const q = val(def.start) || [0, -.3]; d.x = q[0]; d.y = q[1]; } if (!K.fri(s, d.x, d.y)) { const p = K.vei(s, d.x, d.y, d.x, d.y)[0]; if (p) { d.x = p[0]; d.y = p[1]; } } d.yaw = Math.atan2(-d.x, .01 + Math.abs(d.y) + 1);
  K.folkInn(s); if (def.enter) await def.enter(s, from); { const P = from === 'lagret' && !/^(tron|ovn|rom)$/.test(name) && S.p; if (P && P[0] === name && K.fri(s, P[1], P[2])) { d.x = P[1]; d.y = P[2]; } } if (K.paafunn) K.paafunn(s); s.oppdater(); d.z = s.gulv(d.x, d.y); d.husk(); K.cam.snap = true; K.camera(.016); K.save(); K.ledd(s);
  if (!opt.dark) await K.irisTo(1, d, .5);
  K.busy = was; if (def.arrive) { if (was) await def.arrive(s, from); else await K.run(() => def.arrive(s, from)); } K.stille = 0; (def.near || (def.spots || []).filter(h => h.exit && !(h.locked && h.locked())).map(h => h.exit)).forEach(n => K.prefetch(n)); return s;
};
K.prefetch = n => { if (K.man.steder[n] && typeof n === 'string') { K.hent('tre/s_' + n + '.bin').catch(() => {}); sist.unshift(n); K.loadClips(Object.keys(SC[n] && SC[n].folk || {}).flatMap(q => [q + '_idle', q + '_snakk'])).catch(() => {}); } };
// Throws away people who have not been seen for a while.
let runde = 0; const sett0 = new Map();
K.glem = hold => { runde++; for (const c of hold) { const f = K.man.fig[c]; if (f) sett0.set(f, runde); } for (const [f, r] of [...sett0]) if (runde - r > 5 && !/^(dott|knott|ting)/.test(f)) { sett0.delete(f); K.slippFig(f); } };

// ---------------------------------------------------------------- the things you can touch
const spots = () => { const s = K.scene, D = s.def; return [...(D.spots || []), ...(s.ekstra || []), ...(s.folkS || (s.folkS = Object.keys(D.folk || {}).filter(n => D.snakk && D.snakk[n]).map(n => ({ id: 'folk_' + n, fig: () => s.folk[n], naer: 1.5, fn: () => D.snakk[n](s) }))))].filter(h => !h.if || h.if()); };
const val = f => typeof f === 'function' ? f() : f;
// Where a thing is and how big it is, in the world.
K.plass = function (h) {
  if (h.fig) { const f = h.fig(); if (!f || !f.vis) return null; const H = (f.hel || 1.6) * f.scale; return { x: f.x, y: f.y, z: (f.z || 0) + H / 2, rx: Math.min(1.6, (f.vid || .6) * f.scale * .85), rz: H / 2 }; }
  if (h._p && h._s === K.scene && !h.lev) return h._p; const s = K.scene, m = s.m; let p = null; h._s = s;
  // whatever stands in front of the picture, a tree or a beam, is not the thing itself
  if (h.box) { const b = val(h.box), r = K.strale0((b[0] + b[2]) / 2, (b[1] + b[3]) / 2, m), L = Math.hypot(...r.d), dd = r.d.map(v => v / L), S_ = s.synlige(true); let t = K.straal(r.o, dd, S_); for (let i = 0; t && t.p[1] < -2.2 && i < 9; i++) t = K.straal(t.p.map((v, j) => v + dd[j] * .3), dd, S_); let q; if (t) q = t.p; else { const k = (1.4 - r.o[1]) / (dd[1] || 1e-3); q = r.o.map((v, i) => v + dd[i] * k); } const px = K.proj(q, s).s; p = { x: q[0], y: q[1], z: q[2], rx: (b[2] - b[0]) / 2 / px, rz: (b[3] - b[1]) / 2 / px }; }
  else { const a = h.m ? s.mark(h.m) : val(h.at), r = h.r || .8, R = r > 9 ? r / 180 : r; if (!a) return null; p = { x: a[0], y: a[1], z: a[2] ?? 1, rx: Array.isArray(h.r) ? h.r[0] : R, rz: Array.isArray(h.r) ? h.r[1] : R }; } return h._p = p;
};
// Where Dott goes to use it.
K.gaaTil = function (h) { let g = val(h.go); if (g) return g; if (h.go === null || h.go !== undefined && !g) return null; const s = K.scene; if (h.m && s.mark(h.m + 'g')) return s.mark(h.m + 'g'); const p = K.plass(h); if (!p) return null; if (h.naer) { const d = K.dott, a = Math.atan2(d.y - p.y, d.x - p.x), n = h.naer + p.rx * .3; if (h.fig) { const k = K.kamyaw(), c = Math.cos(k), e = Math.sin(k), u = (d.x - p.x) * c + (d.y - p.y) * e, w = -(d.x - p.x) * e + (d.y - p.y) * c, g = Math.sign(u) || 1; if (Math.hypot(u, w) < n + .5 && Math.abs(u) > .95) return [d.x, d.y]; const disk = !K.fri(s, p.x + n * .8 * e, p.y - n * .8 * c); for (const m of disk ? [n * 1.1, n * 1.4, n * 1.7, n] : [n]) for (const s0 of [g, -g]) for (const v of disk ? m > n ? [-.85, -1.05] : [-.6, -.3, 0] : [-.3, -.6, 0, -.9]) { const q = [p.x + s0 * Math.cos(v) * m * c - Math.sin(v) * m * e, p.y + s0 * Math.cos(v) * m * e + Math.sin(v) * m * c]; if (K.fri(s, q[0], q[1])) return q; } } if (Math.hypot(d.x - p.x, d.y - p.y) < n + .5) return [d.x, d.y]; for (const o of [0, .5, -.5, 1, -1, 1.6, -1.6, 2.3, -2.3, 3.1]) { const q = [p.x + Math.cos(a + o) * n, p.y + Math.sin(a + o) * n]; if (K.fri(s, q[0], q[1])) return q; } } return [p.x, p.y]; };
// What stands close to the lens, or between the lens and Dott, has been painted away (motor.js, main). A finger goes through it too, just like the eye
K.gjennom = (p, n) => {
  const c = K.kam.position, x = p[0] - c.x, y = p[1] - c.y, z = p[2] - c.z, S_ = (a, b, v) => { const q = clamp((v - a) / (b - a), 0, 1); return q * q * (3 - 2 * q); }; if (Math.hypot(x, y, z) < 1.8) return true; const se = K.u.uSe.value; if (!(se.w > 0)) return false; if (p[2] < .45 && n && n[2] > .85 * Math.hypot(...n)) return false;
  const X = se.x - c.x, Y = se.y - c.y, Z = se.z - c.z, t = (x * X + y * Y + z * Z) / (X * X + Y * Y + Z * Z); if (t >= .9) return false; const r = Math.hypot(x - X * t, y - Y * t, z - Z * t); let a = Math.max(S_(se.w * .55, se.w, r), S_(.8, .9, t)); if (K.u.uNr.value > .5) a = Math.min(a, S_(.5, .72, t)); return a < .5;
};
K.straalSe = function (o, d, S_) { let p = o, L = 0; for (let i = 0; i < 16; i++) { const h = K.straal(p, d, S_); if (!h) return null; L += h.t; if (!K.gjennom(h.p, h.n)) { h.t = L; return h; } p = h.p.map((v, j) => v + d[j] * .05); L += .05; } return null; };
K.hit = function (x, y) {
  const r = K.linje(x, y), s = K.scene, hit = K.straalSe(r.o, r.d, s.synlige()), T = hit ? hit.t : 1e9; let best = null, ba = 1e9; const let_ = m => { for (const h of spots()) { const p = K.plass(h); if (!p) continue; const q = K.skjerm(p.x, p.y, p.z); if (q.bak) continue; const a = Math.max(22, p.rx * q.s + 8) + m, b = Math.max(22, p.rz * q.s + 8) + m, u = (x - q.x) / a, v = (y - q.y) / b; if (Math.max(Math.abs(u), Math.abs(v)) > 1 || u * u + v * v > 1.7) continue; const D = Math.hypot(p.x - r.o[0], p.y - r.o[1], p.z - r.o[2]); if (D > T + 1.4 + Math.max(p.rx, p.rz) * 1.2) continue; const w = a * b * (h.big ? 5 : h.foran || 1) * (1 + (u * u + v * v) * .4); if (w < ba) { ba = w; best = h; } } }; let_(0); if (!best && hit && hit.p[2] > .3) let_(14);
  if (best && /^(pf|se_)/.test(best.id || '')) { const b = K.plass(best), D = Math.hypot(b.x - r.o[0], b.y - r.o[1]); for (const h of spots()) { const f = h.fig && (typeof h.fig === 'function' ? h.fig() : h.fig); if (f && f !== K.dott && f.figur !== 0 && f.hel && Math.hypot(f.x - r.o[0], f.y - r.o[1]) < D - .5 && K.figTreff(f, x, y)) { best = h; break; } } } // whoever stands in front of a thing is asked before the thing
  return { h: best, hit, r };  // a thumb is not a pencil: next to a thing on the wall counts, next to a thing on the floor is floor
};
K.figTreff = (f, x, y, k = 1) => { if (!f.vis || !f.hel) return false; const H = f.hel * f.scale * (f.isDott ? K.leirk : 1), q = K.skjerm(f.x, f.y, (f.z || 0) + H / 2 - (f.dy || 0) / 180); return !q.bak && Math.abs(x - q.x) < Math.max(20, (f.vid || .5) * f.scale * q.s * k) && Math.abs(y - q.y) < Math.max(20, H / 2 * q.s * k * 1.05); };
let lastTap = { t: 0, x: 0, y: 0 }, forbi = null;
K.tap = async function (p) {
  if (K.pekpaa) { const w = K.pekpaa, q = K.skjerm(w.f.x, w.f.y, (w.f.z || 0) + w.f.h); if (Math.hypot(p.x - q.x, p.y - q.y) < Math.max(46, w.r * q.s)) { Lyd.fx('knapp', .4); w.ok(); } else UI.ring(p.x, p.y); return; }
  if (K.busy || !K.scene) return; if (UI.line && UI.line.soft) UI.line.t = Math.min(UI.line.t, K.tick + 8); K.sistInn = K.tick;
  if (K.near) { K.near.tap && K.near.tap(p); return; } if (UI.m === 'tittel') return K.titleTap(p); if (K.mode !== 'gaa') return;
  const now = performance.now(), dbl = now - lastTap.t < 420 && Math.hypot(p.x - lastTap.x, p.y - lastTap.y) < 60; lastTap = { t: now, x: p.x, y: p.y }; const d = K.dott; d.idleT = 0; const me = K.want = {}; K.laer && K.laer('trykk');
  const kn = K.actors.find(a => a.knott != null && K.figTreff(a, p.x, p.y, 1.25)); if (kn) return K.catchKnott(kn); if (K.underTrykk && K.underTrykk(p.x, p.y)) return;
  UI.ring(p.x, p.y); let { h, hit, r } = K.hit(p.x, p.y);
  // Something that has only a remark to offer, tapped again from where Dott already stands beside it: the player wants past it, so past it he goes.
  const bredt = K.scene.m.rom ? K.scene.m.rom[1] - K.scene.m.rom[0] > 9 : true, ds = K.skjerm(d.x, d.y, (d.z || 0) + 1), til = p.x - ds.x;
  const videre = () => { const L = K.scene.m.rom, v = Math.sign(til), a = K.cam.yaw || 0, x = d.x + v * 5.5 * Math.cos(a); return d.walk(L ? clamp(x, L[0] + .6, L[1] - .6) : x, Math.min(d.y, -.6) + v * 5.5 * Math.sin(a), dbl).then(ok => ok && K.want === me && K.framme(false)); };
  if (h && bredt && forbi && forbi.h === h && K.tick - forbi.t < 30 * K.fps && forbi.n >= (h.bare ? 1 : 3) && !/^pf/.test(h.id) && Math.abs(til) > (h.bare ? 14 : K.css.w * .05) && Math.hypot(d.x - forbi.x, d.y - forbi.y) < .8) { forbi = null; videre(); return; }
  if (!h && !dbl && !d.path && K.figTreff(d, p.x, p.y, .7)) return K.run(K.tickle);
  if (h) {
    if (dbl && h.exit && !(h.locked && h.locked())) { d.stop(); K.busy = true; await K.wait(.1); K.busy = false; return K.run(() => h.fn(true)); }
    const g = K.gaaTil(h); if (g) { const ok = await d.walk(g[0], g[1], dbl || Math.hypot(g[0] - d.x, g[1] - d.y) > 9); if (!ok || K.want !== me || K.busy) return; const q = K.plass(h); if (q && Math.hypot(q.x - d.x, q.y - d.y) > .3) d.mot(q); } else { const q = K.plass(h); d.stop(); if (q && bredt && /^pf/.test(h.id)) { const e = q.x - d.x, v = Math.sign(e), om = forbi && forbi.h === h, L = K.scene.m.rom, x = om ? q.x + v * 1.6 : q.x - v * 1.1; if (Math.abs(e) > (om ? 1.3 : 3)) d.walk(L ? clamp(x, L[0] + .6, L[1] - .6) : x, Math.min(q.y - 1, d.y)); } }  // the small thing answers at once, and Dott comes over to look
    K.rort(h); return K.run(() => h.fn(false)).then(() => { if (h.bare || /^(se_|pf)/.test(h.id)) forbi = { h, n: forbi && forbi.h === h ? forbi.n + 1 : 1, x: d.x, y: d.y, t: K.tick }; });
  }
  if (!hit && Math.abs(til) > K.css.w * .14) return videre();
  let x, y; if (hit && (hit.p[2] < 2.4 || K.scene.m.rom)) { x = hit.p[0]; y = hit.p[1]; const n = hit.n; if (n && Math.abs(n[2]) < .6 * Math.hypot(n[0], n[1], n[2]) && hit.p[2] > .12) { const l = Math.hypot(n[0], n[1]) || 1; x += n[0] / l * .75; y += n[1] / l * .75; } } else { const k = -r.o[2] / (r.d[2] || -1e-3); if (k > 0 && k < 40) { x = r.o[0] + r.d[0] * k; y = r.o[1] + r.d[1] * k; } else if (hit) { x = hit.p[0]; y = hit.p[1]; } else { x = d.x + r.d[0] * 6; y = d.y + r.d[1] * 6; } } const mx = K.scene.def.maks; if (mx) { const e = Math.hypot(x - d.x, y - d.y); if (e > mx) { x = d.x + (x - d.x) * mx / e; y = d.y + (y - d.y) * mx / e; } } const fx = d.x, fy = d.y; d.walk(x, y, dbl).then(ok => { if (!ok || K.want !== me) return; if (Math.hypot(d.x - fx, d.y - fy) < .4 && Math.hypot(x - fx, y - fy) > 1.5 && Math.abs(til) > K.css.w * .14) return videre(); K.framme(dbl); });  // a finger on a far wall or the sky still points somewhere
  K.merk && K.merk(hit, hit && hit.n[2] > .6 * Math.hypot(...hit.n) && hit.p[2] < 1.2);
};
// Poke Dott himself, and he has something to say about it.
let pokes = 0;
K.tickle = async function () {
  const d = K.dott, n = pokes++ % 9; if (n === 0) { Lyd.voice('d_oi'); await d.act('scared'); } else if (n === 1) { await K.lune('ler'); await K.dottSay('Det kiler.', { v: 'd_s1' }); } else if (n === 2) { Lyd.voice('d_uff'); await d.act('burp'); } else if (n === 3) { await K.lune('bank'); await K.dottSay('Jeg er ikke helt tørr ennå. Du setter merker.', { v: 'd_s2' }); } else if (n === 4) { Lyd.voice('d_jaa'); await d.play('dance'); await d.act('dance'); } else if (n === 5) await K.dottSay('Du kan snu verden også. Dra i lufta.', { v: 'd_s0' }); else if (n === 6) await K.lune('nyser'); else if (n === 7) await K.lune('strekk'); else { Lyd.voice('d_hei'); await d.act('wave'); }
};
// ---------------------------------------------------------------- fingers and keys
K.fingre = function (cv) {
  const F = new Map(); let mod = null, st = null, p0 = 0, z0 = 1;
  const pos = e => K.toScene(e), kan = () => K.scene && !K.near && K.mode === 'gaa' && UI.m === 'spill';
  cv.addEventListener('pointerdown', e => {
    e.preventDefault(); Lyd.wake(); K.onanytap && K.onanytap(); try { cv.setPointerCapture(e.pointerId); } catch (x) {} const p = pos(e); K.sistInn = K.tick; F.set(e.pointerId, { ...p, x0: p.x, y0: p.y, t: performance.now() }); if (F.size === 1) { if (UI.tap()) { mod = 'ord'; return; } mod = 'trykk'; st = e.pointerId; if (K.near && K.near.ned && !K.busy) { mod = 'gaate'; K.near.ned(p); } else if (kan() && e.pointerType !== 'mouse' && p.x < K.css.w * .36 && p.y > K.css.h * .42) mod = 'kanskje'; }
    else if (F.size === 2 && (kan() || mod === 'spak')) { if (mod === 'spak') return; const [a, b] = [...F.values()]; p0 = Math.hypot(a.x - b.x, a.y - b.y); z0 = K.cam.user; mod = 'klyp'; }
  });
  cv.addEventListener('pointermove', e => {
    const f = F.get(e.pointerId); if (!f) return; const p = pos(e), dx = p.x - f.x, dy = p.y - f.y; f.x = p.x; f.y = p.y; K.sistInn = K.tick; const far = Math.hypot(p.x - f.x0, p.y - f.y0);
    if (mod === 'gaate') { K.near && K.near.flytt && K.near.flytt(p, far); return; } if (mod === 'ord') return;
    if (mod === 'klyp') { const [a, b] = [...F.values()]; if (b) K.cam.user = clamp(z0 * Math.hypot(a.x - b.x, a.y - b.y) / (p0 || 1), .62, 1.9); return; }
    if (mod === 'kanskje' && far > 12) { if (K.busy) { mod = 'dra'; } else { mod = 'spak'; st = e.pointerId; K.dott.stop(); K.want = null; } } if (mod === 'spak') { if (e.pointerId !== st) { K.dreiKam(dx, dy); return; } const R = K.css.h * .13, x = p.x - f.x0, y = p.y - f.y0, l = Math.hypot(x, y) || 1, k = Math.min(1, l / R); K.stikke.x = x / l * k; K.stikke.y = -y / l * k; K.stikke.on = !K.busy; UI.stikke(K.busy ? null : { x: f.x0, y: f.y0, dx: x / l * k * R, dy: y / l * k * R, r: R }); return; }
    if (mod === 'trykk' && far > 9) mod = 'dra'; if (mod === 'dra') K.dreiKam(dx, dy);
  });
  const opp = e => { const f = F.get(e.pointerId); if (!f) return; F.delete(e.pointerId); const p = pos(e); if (mod === 'gaate') { if (K.near && K.near.opp) K.near.opp(p, Math.hypot(p.x - f.x0, p.y - f.y0) < 12); } else if (mod === 'spak' && e.pointerId === st) { K.stikke.on = false; UI.stikke(null); } else if ((mod === 'trykk' || mod === 'kanskje') && e.type === 'pointerup') K.tap(p); if (!F.size) mod = null; else if (mod === 'klyp') mod = 'dra'; };
  cv.addEventListener('pointerup', opp); cv.addEventListener('pointercancel', opp);
  cv.addEventListener('wheel', e => { e.preventDefault(); if (kan()) K.cam.user = clamp(K.cam.user * Math.exp(-e.deltaY * .0012), .62, 1.9); }, { passive: false });
  const T0 = new Set(), KART = { ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0], ArrowUp: [0, 1], KeyW: [0, 1], ArrowDown: [0, -1], KeyS: [0, -1] }; const upd = () => { let x = 0, y = 0; for (const k of T0) if (KART[k]) { x += KART[k][0]; y += KART[k][1]; } const l = Math.hypot(x, y); if (!l) { if (!F.size) K.stikke.on = false; return; } const k = T0.has('ShiftLeft') || T0.has('ShiftRight') ? 1 : .7; K.stikke.x = x / l * k; K.stikke.y = y / l * k; K.stikke.on = !K.busy; }; K.tasterOpp = upd;
  addEventListener('keydown', e => { if (e.metaKey || e.ctrlKey) return; K.sistInn = K.tick; if (KART[e.code] || e.code.startsWith('Shift')) { if (K.near && K.near.tast && KART[e.code] && !e.repeat) { K.near.tast(KART[e.code]); e.preventDefault(); return; } T0.add(e.code); if (KART[e.code]) { e.preventDefault(); if (kan() && !K.busy) { K.dott.stop(); K.want = null; } } upd(); } if (e.code === 'KeyQ') { K.cam.tyaw -= .5; K.kamGrense(); } if (e.code === 'KeyE') { K.cam.tyaw += .5; K.kamGrense(); } });
  addEventListener('keyup', e => { T0.delete(e.code); upd(); }); addEventListener('blur', () => { T0.clear(); K.stikke.on = false; });
};
K.dreiKam = function (dx, dy) { const c = K.cam, n = K.near; if (n && n.kam) { c.ntyaw = clamp((c.ntyaw || 0) - dx * .004, -.6, .6); return; } if (UI.m === 'tittel' || !K.scene || K.mode !== 'gaa') return; c.tyaw -= dx * .0062; c.tpitch = clamp(c.tpitch + dy * .0042, .03, 1.15); K.kamGrense(); };
// Nobody has painted the backs of the houses. Only in the clearing can one walk all the way round, for the sign has something on its back
const LIM = { glenne: 0, gate: 1.2, marked: 1.3, torg: 1.5 }; K.kamGrense = () => { const c = K.cam, s = K.scene; if (!s || !s.m) return; const L = s.def && s.def.kam && s.def.kam.lim || (LIM[s.name] ?? 1.95); if (L) c.tyaw = clamp(c.tyaw, -L, L); };

// ---------------------------------------------------------------- close-ups (puzzles)
// The first close-ups are small places of their own, seen the way they were made.
K.naerKam = m => { const h = m.H / m.ppu; return { x: -m.ox / m.ppu, y: 0, z: (m.floor - .5) * h, w: Math.min(m.W / m.ppu, h * 1.52), h: h * .985, pitch: m.pitch * DEG, fov: 2 * Math.atan(m.H / 2 / (m.ppu * m.D)) / DEG }; };
K.closeup = async function (name, def) {
  const back = K.scene, d = K.dott, keep = { a: K.actors, o: K.over, f: K.cam.follow, m: K.mode, y: K.cam.tyaw }; const b = K.busy; K.busy = true; UI.clear(); const s = name && new K.Scene(name); const pr = Promise.all([s && s.load(), K.loadClips(def.clips || [])]); await K.irisTo(0, d.vis ? d : null, .35); await pr; K.actors.forEach(a => a.bort && a.bort());
  let done; const p = new Promise(ok => done = ok); const N = K.near = { s, tap: null, hint: null, close: v => { if (N.closed) return; N.closed = true; done(v); } }; back.g.visible = false; if (!s && def.rundt) K.rundt(N, back, def.rundt); const gjemt = K.dyn.children.filter(o => !o.fig && o.visible); gjemt.forEach(o => { o.visible = false; }); if (s) { s.def = def; K.scene = s; K.w.add(s.g); N.kam = K.naerKam(s.m); s.tenn(); } else { N.g = new T.Group(); K.w.add(N.g); } K.actors = []; K.over = []; K.cam.nyaw = K.cam.ntyaw = 0; UI.mode('naer'); const byttet = def.music != null; if (byttet) { keep.song = Lyd.songName; keep.at = Lyd.sted(); Lyd.music(def.music || null, { fade: def.music ? 1.1 : .4 }); }
  await def.open(N, s); N.step && N.step(); (s || back).oppdater(); K.camera(.02); K.iris.x = K.iris.y = .5; await K.irisTo(1, null, .35); K.busy = false; $('ting').style.opacity = 1; if (def.start) K.run(() => def.start(N, s));
  const v = await p; while (K.busy && !N.force) await K.wait(.1); K.busy = true; UI.clear(); await K.irisTo(0, null, .35); N.slutt && N.slutt(); K.near = null; K.actors.forEach(a => a.bort && a.bort()); K.over.forEach(a => a.bort && a.bort()); if (N.rom) N.rom.ut(); gjemt.forEach(o => { o.visible = true; }); if (s) s.free(); else K.kast(N.g); UI.verkt(null); K.scene = back; back.g.visible = true; back.tenn(); K.actors = keep.a; K.over = keep.o; K.cam.follow = keep.f; K.mode = keep.m; K.cam.zoom = K.cam.tz = 1; K.cam.tx = null; K.cam.snap = true; if (byttet && Lyd.songName === (def.music || null)) Lyd.music(keep.song, { at: keep.at || 0 }); UI.mode(K.inCut ? 'film' : 'spill'); K.camera(.02); await K.irisTo(1, null, .35); K.busy = b; return v;
};
K.ontick = () => {
  if (K.near && K.near.step) K.near.step(); const s = K.scene; if (!s) return; if (s.def && s.def.step && !(K.near && K.near.kam)) s.def.step(s); s.oppdater();
  if (K.mode === 'gaa' && !K.near && s.folk) for (const n in s.folk) { const f = s.folk[n]; if (f.stiv || f.laas || !f.vis) continue; f.grunn = f.grunn ?? f.yaw; const D = Math.hypot(f.x - K.dott.x, f.y - K.dott.y); if (D < 5 && f.vil == null && !K.busy) { const a = vinkel(Math.atan2(K.dott.x - f.x, -(K.dott.y - f.y)) - f.grunn); f.vil = f.grunn + clamp(a, -1.1, 1.1); } K.sving(f, .3); }
  // the oven's clock: only time somebody is playing counts
  if (!K.menu && K.begun && UI.m !== 'tittel' && (K.tick - (K.sistInn || 0) < 120 * K.fps || s.name === 'dor') && !S.fl.ferdig) { S.tid = (S.tid || 0) + 1 / K.fps; if (K.tick % 240 === 0) K.save(); }
};

// ---------------------------------------------------------------- knøtter: the small ones who hide
K.KNOTT = [];
K.knottKlipp = name => K.KNOTT.map((k, i) => k.sc === name && !S.kn.includes(i) ? 'knott' + i % 6 : null).filter(Boolean);
K.knottIn = function (name) { K.KNOTT.forEach((k, i) => { if (k.sc !== name || S.kn.includes(i)) return; const f = new Figure('knott' + (i % 6), k.x, k.y, k.z ?? K.scene.gulv(k.x, k.y)); f.scale = k.s || .8; f.knott = i; f.yaw = f.lyaw = k.yaw || 0; f.stepn = 2; K.actors.push(f); }); };
K.naerKnott = () => { const d = K.dott; for (const a of K.actors) if (a.knott != null && Math.hypot(a.x - d.x, a.y - d.y) < .75 && Math.abs((a.z || 0) - d.z) < 1.2) { K.catchKnott(a); break; } };
K.catchKnott = async function (f) {
  if (f.knott == null || S.kn.includes(f.knott)) return; S.kn.push(f.knott); K.leir(2); K.save(); f.knott = null; Lyd.fx('knott' + Math.floor(Math.random() * 4), 1, .12); Lyd.fx('plukk', .6); UI.count(); const z0 = f.z, v = rnd(-.05, .05); f.stepn = 1;
  for (let i = 0; i < 20; i++) { f.z = z0 + .15 * i - .0088 * i * i; f.x += v; f.yaw += .6; f.scale *= i > 14 ? .8 : 1; await K.wait(1 / K.fps); } f.vis = false; f.bort(); K.actors = K.actors.filter(a => a !== f); const n = S.kn.length, N = K.KNOTT.length;
  const L = K.knottSier(n); if (L) K.run(async () => { for (const q of L) await K.dottSay(q, q === L[0] ? { v: n === 1 ? 'd_oi' : 'd_jaa' } : {}); });
};
K.ledd = () => {};
