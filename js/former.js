'use strict';
// Rooms with their own idea of what a room is. The shapes are built in tools/form.py; here is what they do.
{
  const Y = new T.Vector3(0, 1, 0), q = new T.Quaternion();
  // how far the ground leans where one stands, seen from the front. The wreck lies on its side, the sewer goes round
  const HELL = {
    kloakk: x => { const W = 2.9, R = 3.94, u = Math.abs(x) - W; return u <= 0 ? 0 : Math.sign(x) * Math.asin(Math.min(.95, u / R)); },
  };
  const tg = K.Figure.prototype.tegn; K.Figure.prototype.tegn = function (a, l) {
    tg.call(this, a, l); const s = K.scene, o = this.o; if (!s || !o.visible || this.o.parent !== K.dyn) return; const kd = s.def && s.def.kam, h = HELL[s.name]; let v = h ? -h(o.position.x) : 0; if (kd && kd.hell && !K.near) v -= kd.hell * (this.loddrett ?? 1); if (v) o.quaternion.premultiply(q.setFromAxisAngle(Y, v));
  };
  const m4 = new T.Matrix4(), snu = (m, x, y, a) => { m.matrixAutoUpdate = false; m.matrix.makeRotationZ(a); const c = Math.cos(a), n = Math.sin(a); m.matrix.setPosition(x - x * c + y * n, y - x * n - y * c, 0); m.matrixWorldNeedsUpdate = true; };
  const STEG = {
    // the little oven breathes in for three beats and out for one
    bakeri(s) { const o = s.ovnluke; if (!o) return; const u = (K.tick / 12 * .42) % 1, p = u < .72 ? Math.sin(u / .72 * 1.5708) : 1 - (u - .72) / .28; o.inn.scale.set(1, .94 + .07 * p, .92 + .10 * p); o.l.a = .24 + .42 * p + rnd(-.02, .02); },
    // the needle looks for something to listen to, and stops when the music is good
    radio(s) { const v = s.viser; if (!v) return; if (!v.t || K.tick > v.t) { v.t = K.tick + 20 + rnd(0, 70); v.m = clamp(v.m + rnd(-.8, .8), -1.15, 1.15); } const d = clamp((v.m - v.a) * .22, -.09, .09); v.a += d + (Math.abs(d) < .004 && K.slag != null ? Math.sin(K.slag * Math.PI) * .006 : 0); const W = K.css.w / K.css.h, r = 1 / Math.hypot(Math.sin(v.a) / W * 1.8 / .98, Math.cos(v.a)); v.g.rotation.y = v.a; v.g.scale.z = r; },
    // before the power comes the floor tries, one tooth at a time, and gives up. Afterwards nobody can stop it
    dynamo(s) { const m = s.deler.hjulgolv; if (!m) return; const h = s.hjul || (s.hjul = { a: 0, v: 0, t: K.tick + 60 }); if (S.fl.strom5) { h.v = Math.min(.020, h.v + .0006); h.a += h.v; } else { const u = K.tick - h.t; if (u === 0 && !K.inCut) Lyd.fx('stein', .22); if (u >= 0 && u < 26) h.a = .115 * (u < 5 ? u / 5 : u < 14 ? 1 + .06 * Math.sin(u * 2.4) : Math.max(0, 1 - (u - 14) / 9)); if (u > 26) { h.a = 0; h.t = K.tick + 90 + Math.floor(rnd(0, 120)); } } snu(m, 0, -1.2, h.a + (h.e || 0)); },
  };
  // letters without an address come down the tower all day. They are in no hurry, and neither is the post
  const vei = P => ({ getPoint(u) { const n = P.length - 1, f = clamp(u, 0, .9999) * n, i = Math.floor(f), t = f - i, g = k => P[clamp(k, 0, n)], [A, B, C, D] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; return new T.Vector3(...[0, 1, 2].map(k => .5 * (2 * B[k] + (C[k] - A[k]) * t + (2 * A[k] - 5 * B[k] + 4 * C[k] - D[k]) * t * t + (3 * B[k] - A[k] - 3 * C[k] + D[k]) * t * t * t))); } });
  const ROR = [[[-5.6, 1.9, 13], [-5.9, .6, 9.5], [-4.6, 2.55, 6.9], [-1, 2.55, 6.2], [2.2, 2.55, 6.6], [4.6, 2.3, 5.4], [3.6, 2.35, 4.2], [3.2, 2.3, 3.3]], [[5.8, .2, 13.5], [5.4, 2, 10.5], [1.6, 2.55, 9.2], [-2.6, 2.5, 8.6], [-5.5, 1.6, 7.2], [-5.7, 1.5, 4.6], [-4.95, 2.35, 3]]].map(vei);
  const LAG = {
    post(s) { s.brevn = [...Array(7)].map((_, i) => { const g = pgr(K.dyn); pdel(g, ['#f6ead0', '#f7d9d0', '#d8e8e0'][i % 3], k => k.f(['#f6ead0', '#f7d9d0', '#d8e8e0'][i % 3], { ru: .85 }).boks(0, 0, 0, .46, .30, .03, .012).f('#b98a6a').ror([[-.21, -.13, .02], [0, .03, .024], [.21, -.13, .02]], .008, { n: 4 }).f('#c8443a').kule(0, .02, .02, .035, .035, .015)); g.b = { x: rnd(-5.4, 5.4), y: rnd(-2.6, 1.6), z: 3 + i * 1.5, f: rnd(0, 6), v: rnd(.028, .045), l: 0 }; return g; }); s.puls = ROR.map((c, i) => { const g = pgr(K.dyn); pdel(g, i ? '#e2574a' : '#4fb0e0', k => k.f(i ? '#e2574a' : '#4fb0e0', { ru: .5 }).kule(0, 0, 0, i ? .36 : .42, i ? .36 : .42, i ? .30 : .34, { n: 14 })); g.visible = false; g.u = -1; g.t = K.tick + 40 + i * 90; return g; }); },
    lager(s) { s.oyne = [[-13.4, -2.0, .2, .30], [9.5, -1.8, 5.5, .22], [13.6, -2.0, 3.6, .26]].map(([x, y, z, r], i) => { const g = pgr(K.dyn, x, y, z), P = []; for (const e of [-1, 1]) { pdel(g, '#fbf4e6', k => k.f('#fbf4e6', { ru: .4 }).kule(e * r * .72, 0, 0, r * .62, r * .4, r * .66, { n: 12 })); const p = pgr(g, e * r * .72, -r * .36, 0); pdel(p, '#1a1018', k => k.f('#1a1018', { ru: .4 }).kule(0, 0, 0, r * .28, r * .14, r * .30, { n: 10 })); P.push(p); } g.P = P; g.r = r; g.n = 40 + i * 37; return g; }); },
  };
  STEG.post = s => {
    if (s.brevn) for (const g of s.brevn) { const b = g.b; if (b.l > 0) { if (--b.l === 0) { b.z = 12 + rnd(0, 3); b.x = rnd(-5.4, 5.4); b.y = rnd(-2.6, 1.6); } } else { b.z -= b.v; b.f += .11; const gz = .05; if (b.z < gz) { b.z = gz; b.l = 50 + Math.floor(rnd(0, 70)); } } const u = b.l ? 0 : 1; g.position.set(b.x + Math.sin(b.f) * .55, b.y, b.z); g.rotation.set(u * Math.cos(b.f) * .5 + (b.l ? 0 : .5), u * Math.sin(b.f + .8) * .55, b.f * .22 * 1); }
    if (s.puls) s.puls.forEach((g, i) => { if (g.u < 0) { if (K.tick > g.t) { g.u = 0; g.visible = true; if (!K.inCut && K.lydHer !== 0) Lyd.fx('sluk', .14); } return; } g.u += .020; if (g.u >= 1) { g.u = -1; g.visible = false; g.t = K.tick + 80 + rnd(0, 160); if (!K.inCut) Lyd.fx('pop', .25); return; } g.position.copy(ROR[i].getPoint(g.u)); const p = 1 + .10 * Math.sin(K.tick * 1.9); g.scale.set(p, p, 2 - p); });
  };
  // seen from inside a machine that has been told to wait
  STEG.vask = s => { if (!s.sokker) return; for (const o of s.sokker) { o.v += o.d; if (rnd(0, 1) < .006) o.d = -o.d; const e = 1.0 - .05 * Math.abs(Math.sin(o.v * 2)), p = o.P(3.72, Math.cos(o.v) * o.W * .985 * e, Math.sin(o.v) * 1.02 * e); o.g.position.set(...p); o.g.rotation.y = -o.v + Math.sin(K.tick * .2 + o.i) * .25; } };
  // under the grate somebody has left the light on
  // behind the scenery the picture goes along with him: whichever way he walks, he sees round the next corner
  STEG.kulisse = s => { if (K.near || K.utsnitt || K.inCut) return; K.cam.tyaw = -.44 * K.ease(clamp((K.dott.x + 4.2) / 8.4, 0, 1)) + .22 + .22 * (1 - K.ease(clamp((K.dott.x + 4.2) / 8.4, 0, 1))); };
  STEG.smie = s => { if (!s.glo0) s.glo0 = [K.glod(0, -1.25, -.2, 1.9, [1, .42, .10], .5), K.glod(0, -1.25, .05, .9, [1, .78, .34], .5)]; const f = .5 + .5 * Math.sin(K.tick * .21) * Math.sin(K.tick * .083); s.glo0.forEach((m, i) => m.a = (i ? .45 : .5) + (i ? .3 : .22) * f); };
  STEG.lager = s => { if (!s.oyne) return; for (const g of s.oyne) { const d = K.dott, dx = d.x - g.position.x, dz = d.z + 1.4 - g.position.z, l = Math.hypot(dx, dz) || 1; for (const p of g.P) { p.position.x += ((p.x0 ?? (p.x0 = p.position.x)) + dx / l * g.r * .24 - p.position.x) * .3; p.position.z += (dz / l * g.r * .24 - p.position.z) * .3; } if (--g.n < 0) g.n = 50 + Math.floor(rnd(0, 90)); g.scale.z = g.n < 2 ? .12 : 1; } };
  const pf = K.paafunn; K.paafunn = s => { s.rammer = null; s.viser = s.hjul = s.brevn = s.puls = s.oyne = s.glo0 = null; pf(s); if (LAG[s.name]) LAG[s.name](s); };
  const ps = K.pfSteg; K.pfSteg = s => { ps(s); if (s && s.name && STEG[s.name] && s.deler) STEG[s.name](s); };
}
