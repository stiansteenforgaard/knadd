'use strict';
// bakside.js: what the four rooms on the far side do by themselves.
{
  const STEG = {}, flat = [.030, .020, .050];
  // A shadow is him, pressed flat against something. It gets its poses from what he did a moment ago
  const skygge = (s, farge) => { const f = new K.Figure('idle', 0, 0, 0); f.isDott = true; f.stiv = true; f.takt = false; f.eget = [1, 1, 1]; f.tint = [0, 0, 0]; f.glow = farge; f.vis = false; f.flatt = 1; f.o.fig = null; return f; };
  const kle = (f, h, x, y, z, sc, tykk = .02) => { f.k = h.k; f.clip = h.clip; f.f = h.f; f.x = x; f.y = y; f.z = z; f.lx = x; f.ly = y; f.lz = z; f.yaw = f.lyaw = h.yaw; f.scale = sc; f.vis = h.vis; f.dybde = tykk; };
  const tg = K.Figure.prototype.tegn; K.Figure.prototype.tegn = function (a, l) { tg.call(this, a, l); if (this.flatt && this.o.visible) { const o = this.o; o.updateMatrix(); o.matrixAutoUpdate = false; const e = o.matrix.elements, y = o.position.y; for (const i of [1, 5, 9]) e[i] *= this.dybde; e[13] = y; o.matrixWorldNeedsUpdate = true; if (this.m) this.m.skygge = false; } };
  const naa = d => ({ k: d.k, clip: d.clip, f: d.f, yaw: d.yaw, x: d.x, y: d.y, z: d.z, vis: d.vis });
  // ---- the cinema: the lamp throws him on the sheet, twice as big, and the shadow is a little late for everything
  STEG.film = s => {
    const d = K.dott; if (!s.sk) { s.sk = skygge(s, flat); s.skh = []; } s.skh.push(naa(d)); if (s.skh.length > 8) s.skh.shift(); const h = s.skh[0], paa = !K.near && !K.inCut && h.vis && h.y > -3.4; if (!paa) { s.sk.vis = false; s.sk.tegn(1); return; }
    const u = clamp((h.x + 3.6) / 9.2, 0, 1), sc = lerp(2.15, 1.25, u); if (s.solo) { const q = s.solo; s.sk.step(); Object.assign(h, { k: s.sk.k, clip: s.sk.clip, f: s.sk.f, yaw: s.sk.yaw }); if (++q.t > q.n) s.solo = null; } kle(s.sk, h, lerp(-.9, 5.0, u), 2.84, .30 + .25 * u, sc, .015); s.sk.tegn(1); // the nearer the lamp, the more there is of him
  };
  // Touch the sheet and the shadow does something he has not done. He looks at it. It looks at him
  let nr = 0; K.skyggelek = async s => {
    const L = [['wave', 14], ['dance', 26], ['blow', 16], ['shrug', 14], ['squash', 16]], [c, n] = L[nr++ % L.length]; if (!s.sk || !s.sk.vis || s.solo) return; await K.loadClips(['dott_b', 'dott_c'].filter(k => !0)).catch(() => {}); s.sk.set(c, { loop: false }); s.sk.yaw = 0; Lyd.play('s_toy', { vol: .25, rate: .7 }); s.solo = { t: 0, n };
    await K.wait(n / 12 * .8); K.dott.mot && K.dott.mot({ x: 3, y: 3 }); await K.wait(.5);
  };
  // ---- the light loft: dark until the lamps have been mended. Then he has got three shadows, one of each
  let mk = null, mx = null; const FA = [[1, .54, .23], [.44, .85, .42], [.78, .42, 1]], pk = { x: null, y: null };
  addEventListener('pointerdown', e => { if (K.toScene && STEG.lys && K.scene && K.scene.name === 'lys') { const p = K.toScene(e); pk.x = p.x; pk.y = p.y; } }, true);
  addEventListener('pointermove', e => { if (K.toScene && K.scene && K.scene.name === 'lys') { const p = K.toScene(e); pk.x = p.x; pk.y = p.y; } }, true);
  const morke = n => {
    if (!mk) { mk = document.createElement('canvas'); mk.id = 'morke'; mk.setAttribute('aria-hidden', 'true'); $('bilde').after(mk); mx = mk.getContext('2d'); }
    mk.hidden = !n; if (!n) return; const W = 192, H = Math.max(40, Math.round(W * K.css.h / K.css.w)); if (mk.width !== W || mk.height !== H) { mk.width = W; mk.height = H; } const k = W / K.css.w, d = K.dott; mx.globalCompositeOperation = 'source-over'; mx.clearRect(0, 0, W, H); mx.fillStyle = `rgba(7,3,16,${n})`; mx.fillRect(0, 0, W, H); mx.globalCompositeOperation = 'destination-out';
    const hull = (x, y, r, a) => { const g = mx.createRadialGradient(x, y, r * .25, x, y, r); g.addColorStop(0, `rgba(0,0,0,${a})`); g.addColorStop(.55, `rgba(0,0,0,${a * .72})`); g.addColorStop(1, 'rgba(0,0,0,0)'); mx.fillStyle = g; mx.beginPath(); mx.arc(x, y, r, 0, 7); mx.fill(); };
    if (d.vis) { const q = K.skjerm(d.x, d.y, d.z + 1.3); hull(q.x * k, q.y * k, H * .34, .62); } if (pk.x == null) { pk.x = K.css.w * .56; pk.y = K.css.h * .46; } if (pk.gx == null) { pk.gx = pk.x; pk.gy = pk.y; } pk.gx += (pk.x - pk.gx) * .45; pk.gy += (pk.y - pk.gy) * .45; const v = 1 + .03 * Math.sin(K.tick * 1.7) + .02 * Math.sin(K.tick * .6); hull(pk.gx * k, pk.gy * k, H * .52 * v, 1);
  };
  K.morke = morke;
  STEG.lys = s => {
    const n = K.klart('farger6') ? 3 : (S.g.farger6 || { n: 0 }).n, d = K.dott; morke(K.near || K.inCut ? 0 : [.90, .66, .36, 0][n]); if (!s.sk3) s.sk3 = FA.map(c => skygge(s, c.map(v => v * .34)));
    if (!s.lm) s.lm = [0, 1, 2].map(i => { const a = s.mark('m' + i); return a ? K.glod(a[0], a[1] - 2.4, a[2] + .8, 6.6, FA[i], 0) : null; }); s.lm.forEach((g, i) => { if (!g) return; g.a = n > i ? .34 + .05 * Math.sin(K.tick * .13 + i * 2) : 0; g.visible = g.a > 0; });
    const h = naa(d); s.sk3.forEach((f, i) => { const paa = n > i && h.vis && !K.near && !K.inCut; if (!paa) { f.vis = false; f.tegn(1); return; } const lx = [-4.2, -2.35, 3.1][i], v = Math.atan2(h.x - lx, h.y - 2.3), L = 1.5; f.k = h.k; f.clip = h.clip; f.f = h.f; f.yaw = f.lyaw = h.yaw; f.vis = true; f.scale = 1; f.gulvsk = [h.x, h.y, h.z + .055 + i * .010, Math.sin(v) * .72 * L, Math.cos(v) * .72 * L]; f.x = f.lx = h.x; f.y = f.ly = h.y; f.z = f.lz = h.z; f.tegn(1); });
  };
  // laid along the floor: what was up is now away from the lamp
  { const t1 = K.Figure.prototype.tegn; K.Figure.prototype.tegn = function (a, l) { t1.call(this, a, l); const q = this.gulvsk; if (!q || !this.o.visible) return; const o = this.o, w = this.yaw, c = Math.cos(w), n = Math.sin(w); o.matrixAutoUpdate = false; o.matrix.set(c, -n, q[3] * .62, q[0], n, c, q[4] * .62, q[1], 0, 0, .004, q[2], 0, 0, 0, 1); o.matrixWorldNeedsUpdate = true; if (this.m) this.m.skygge = false; }; }
  // ---- the drawing: wherever he goes on the paper, somebody draws it
  STEG.skisse = s => {
    const d = K.dott; if (K.near || !d.vis) return; if (!s.blyant) { const lag = (r, n) => { const k = K.klump('#4a4458', { ru: .9, sp: .05, pr: .4 }); k.lu = .004; k.ror([[-.12, 0, 0], [0, r, 0], [.12, 0, 0]], .024, { n: 5 }); return k.mesh(K.dyn); }; s.blyant = [...Array(64)].map((_, i) => { const m = lag(rnd(-.02, .02)); m.visible = false; m.skygge = false; return m; }); s.bn = 0; s.bp = [d.x, d.y]; }
    const [px, py] = s.bp, dx = d.x - px, dy = d.y - py, l = Math.hypot(dx, dy); if (l > 2) { s.bp = [d.x, d.y]; return; } if (l < .24) return; const m = s.blyant[s.bn++ % s.blyant.length]; m.visible = true; m.position.set((d.x + px) / 2 + rnd(-.015, .015), (d.y + py) / 2, s.gulv((d.x + px) / 2, (d.y + py) / 2) + .022); m.rotation.z = Math.atan2(dy, dx); m.scale.set(l / .22, 1, 1); s.bp = [d.x, d.y]; if (s.bn % 2 && !K.inCut) Lyd.fx('pf_pensel', .07);
  };
  // the row of attempts has seen that this one can walk
  const ps = K.pfSteg; K.pfSteg = s => { ps(s); if (s && STEG[s.name] && s.deler) STEG[s.name](s); if (mk && !mk.hidden && (!s || s.name !== 'lys')) mk.hidden = true; };
  const go = K.go; K.go = function (n) { if (mk) mk.hidden = true; pk.x = pk.gx = null; return go.apply(this, arguments); };
}
