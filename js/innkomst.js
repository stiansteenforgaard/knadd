// innkomst.js: how he comes in, the first time. Nobody says anything. The room does it to him, each in the way it is built.
'use strict';
(function () {
  const TAU = Math.PI * 2, vent = K.wait, inn = t => t * t, ut = t => 1 - (1 - t) * (1 - t), beg = t => t * t * (3 - 2 * t);
  const fx = (n, v = .6, w) => Lyd.fx(n, v, w), smell = (v = .8, r = 10) => { fx('dump', v); K.shake(r); };
  // wide, thin or flat: clay does not mind
  const tg = K.Figure.prototype.tegn; K.Figure.prototype.tegn = function (a, l) { tg.call(this, a, l); const k = this.skal; if (k) { const o = this.o.scale; o.set(o.x * k[0], o.y * k[1], o.z * k[2]); } };
  const se = (d, v, s = .25) => { const a = d.yaw, b = vinkel(v - a); d.vil = null; return K.tween(s, t => { d.yaw = a + b * t; }, beg).then(() => { d.vil = null; }); };
  const pose = (d, c, f, y) => { d.set(c, { from: f, to: f, loop: false }); d.vil = null; if (y != null) d.yaw = y; };
  const klang = (n, st, v = .4) => { const q = (K.TAKT || {})[Lyd.songName], g = q ? (q[2] > 6 ? q[2] - 12 : q[2]) : 0; Lyd.play('s_' + n, { vol: v, rate: 2 ** ((g + st) / 12) }); };
  const drysse = (x, y, z, c, n = 12, r = .8, h0 = .3) => { for (let i = 0; i < n; i++) { const m = K.klump(c, { ru: 1 }).kule(0, 0, 0, rnd(.04, .11), rnd(.04, .11), rnd(.04, .09), { n: 7 }).mesh(K.dyn), a = rnd(0, TAU), q = rnd(.3, 1) * r, h = rnd(h0, h0 * 3), g = Math.max(.03, K.scene.gulv(x + Math.cos(a) * q, y + Math.sin(a) * q * .6)); K.tween(rnd(.4, .8), t => m.position.set(x + Math.cos(a) * q * t, y + Math.sin(a) * q * .6 * t, lerp(z, g, t * t) + Math.sin(t * Math.PI) * h)).then(() => K.smooth(.5, t => m.scale.setScalar(Math.max(.01, 1 - t)))).then(() => K.kast(m)); } };
  const kam = (x, y, z, h, w, p = .07) => klipp(x, y, z, h, { p, tz: 1.03, rate: .05, fov: 30, w: w || h * 1.5 });
  const INN = {
    // a pipe is a swing, if one comes in from the side
    kloakk: { async spill(s, d, x, y) {
      const X = [x, -3.2, 1.7, -2.6, .7, -1.7, -.6, -1.0]; kam(0, -1.2, 1.55, 4.3, 9.2); d.set('skli', { to: 6, loop: false }); d.yaw = -1.3;
      for (let i = 0; i < X.length - 1; i++) { const a = X[i], b = X[i + 1], L = Math.abs(b - a); if (L > .8) fx('skli', .12 + L * .06, .15); await K.tween(.34 + L * .075, t => { const u = i ? (1 - Math.cos(t * Math.PI)) / 2 : ut(t); d.x = lerp(a, b, u); d.y = lerp(d.y, -1.35, .12); d.z = s.gulv(d.x, d.y); }); }
      kam(0, -1.35, 1.2, 2.9, 4.4); await vent(.9); fx('drypp', .9); await vent(.35); const p = K.klump('#8fd0c8', { ru: .1, sp: .8 }).kule(0, 0, 0, .08, .08, .12, { n: 8 }).mesh(K.dyn); await K.tween(.35, t => p.position.set(d.x, d.y - .1, lerp(6, .7, inn(t)))); K.kast(p); fx('plask', .3); d.stand(); await vent(.3); d.set('scared', { to: 3, loop: false }); await vent(.6); d.stand(); await vent(.3);
    } },
    // he had himself delivered. The crate has other plans for the day
    lager: { gjem: 1, async spill(s, d, x, y) {
      const X = -.2, Y = -1.0, g = pgr(K.dyn, X, Y, 9), B = 1.5, H = 1.12, c = '#c8843c', c2 = '#8a4e22'; pdel(g, c, k => { k.f(c, { ru: .85, pr: 1.2 }); for (const q of [-1, 1]) { for (let i = 0; i < 3; i++) k.boks(0, q * .62, .2 + i * .36, B, .10, .32, .03).boks(q * .72, 0, .2 + i * .36, .10, 1.2, .32, .03); } k.boks(0, 0, .06, B - .1, 1.2, .1, .03).f(c2, { ru: .9 }); for (const a of [-1, 1]) for (const b of [-1, 1]) k.boks(a * .72, b * .64, H / 2, .14, .10, H + .04, .03); k.f('#f3e6c8', { ru: 1 }).boks(.1, -.69, .60, .62, .03, .34, .02).f('#c8443a', { ru: .8 }).ror([[-.12, -.71, .50], [.02, -.71, .66], [.16, -.71, .50]], .025).ror([[.14, -.71, .52], [.28, -.71, .68], [.42, -.71, .52]], .025); });
      const bein = [-1, 1].map(q => { const b = pgr(g, q * .42, -.1, 0); pdel(b, c2, k => k.f(c2).ror([[0, 0, .1], [0, 0, -.30]], .07).kule(0, -.08, -.34, .12, .20, .08)); b.visible = false; return b; });
      const lokk = pgr(K.dyn, X, Y, 9 + H); pdel(lokk, c, k => { k.f(c, { ru: .85, pr: 1.2 }); for (let i = 0; i < 4; i++) k.boks(-.57 + i * .38, 0, .05, .35, 1.4, .10, .03); k.f(c2).boks(0, 0, .13, 1.4, .16, .07, .03); });
      kam(.2, -1, 1.7, 4.4, 8); const ned = h => { g.position.z = h; lokk.position.z = h + H; }; try {
        fx('fall', .35); await K.tween(.7, t => ned(9 * (1 - inn(t)))); fx('pf_kasse', .8); smell(1, 16); drysse(X, Y, .1, '#d8b080', 12, 1.6, .2); for (const h of [.22, .07]) { await K.tween(.2, t => { ned(Math.sin(t * Math.PI) * h); g.rotation.y = lokk.rotation.y = Math.sin(t * TAU) * h * .3; }); fx('dunk', h * 2); } await vent(1.1);
        // the lid first
        d.x = X; d.y = Y + .05; d.stand(); d.yaw = 0; const nede = -1.42; d.z = nede; d.vis = true; d.husk(); const opp = async (a, b, sek) => K.tween(sek, t => { d.z = lerp(a, b, t); lokk.position.z = Math.max(H, d.z + 1.86); }, beg); fx('knirk', .5); await opp(nede, -.98, .5); await vent(.5); await se(d, -.9, .2); await vent(.45); await se(d, .9, .3); await vent(.45); await se(d, 0, .2); await vent(.2); fx('pop', .8); await opp(-.98, .06, .3); await vent(.5);
        fx('skli', .3); await K.tween(.45, t => { lokk.position.set(X - 1.1 * t, Y, lerp(1.9, H * .3, inn(t))); lokk.rotation.y = -1.3 * t; }); fx('klapp', .6); await vent(.3); fx('hopp', .7); await K.tween(.5, t => { d.x = lerp(X, X + 1.9, t); d.y = lerp(Y, Y - .5, t); d.z = .06 * (1 - t) + Math.sin(t * Math.PI) * 1.0; }); d.z = s.gulv(d.x, d.y); smell(.4, 5); await vent(.5);
        // and it gets up
        bein.forEach(b => { b.visible = true; }); fx('knirk', .6); await K.tween(.35, t => { g.position.z = .36 * t; }); await se(d, -1.3, .15); await vent(.4); await K.tween(.35, t => { lokk.position.set(lerp(X - 1.1, X, t), Y, lerp(H * .3, H + .36, ut(t)) + Math.sin(t * Math.PI) * .5); lokk.rotation.y = -1.3 * (1 - t); }); fx('klapp', .5); await vent(.3);
        const n = 20; for (let i = 0; i < n; i++) { if (i % 2 === 0) fx('st_tre' + i % 3, .4); const x0 = g.position.x; await K.tween(.14, t => { const q = i % 2 ? 1 : -1; g.position.x = lokk.position.x = x0 - .46 * t; g.position.z = .36 + Math.sin(t * Math.PI) * .10; lokk.position.z = g.position.z + H; g.rotation.y = lokk.rotation.y = q * .07 * Math.sin(t * Math.PI); bein[q > 0 ? 1 : 0].position.z = .16 * Math.sin(t * Math.PI); }); if (i === 9) await se(d, 0, .2); } await vent(.4);
      } finally { K.kast(g); K.kast(lokk); d.x = X + 1.9; d.y = Y - .5; }
    } },
    // he came by post
    post: { gjem: 1, async spill(s, d) {
      const X = .4, Y = -1.0, FL = .10; d.stand(); d.yaw = 0; d.vis = true; d.skal = [1, FL, 1]; d.x = X; d.y = Y; const z0 = 8.6; d.z = z0; d.husk(); fx('papir', .5);
      await K.tween(3.0, t => { const a = t * TAU * 2.25, q = 1 - t * .45; d.x = X + Math.sin(a) * 2.1 * q * (1 - t * t * .9); d.z = lerp(z0, .05, t) + Math.abs(Math.cos(a)) * .5 * (1 - t); d.pitch = -1.35 - .30 * Math.cos(a); d.rot = Math.cos(a) * .55 * q; if (Math.abs(Math.sin(a)) > .97) fx('papir', .12, .3); }); d.pitch = -Math.PI / 2; d.rot = 0; d.x = X; d.z = .07; fx('klapp', .5); await vent(.5); kam(X, Y, .95, 2.7, 4.2, .24); await vent(.8);
      // on edge, he is a line
      kam(X, Y, 1.05, 2.7, 4.2, .06); fx('papir', .5); await K.tween(.5, t => { d.pitch = -Math.PI / 2 * (1 - t); d.z = s.gulv(X, Y); }, beg); d.pitch = 0; await vent(.5); await se(d, Math.PI / 2, .35); await vent(.7); await se(d, 0, .3); await vent(.3);
      d.set('blow', { loop: false }); await vent(.5); for (const [v, k] of [[.34, .9], [.62, 1.05], [1.28, 1.2]]) { fx('blas', .3); const a = d.skal[1]; await K.tween(.22, t => { d.skal = [1 + (v - .1) * .05, lerp(a, v, t), 1]; }, ut); klang('ribb2', k * 5, .35); await vent(.18); } fx('pop', 1); await K.tween(.2, t => { d.skal = [1 + .06 * (1 - t), lerp(1.28, 1, t), 1]; }); d.skal = null; d.stand(); await vent(.5);
    } },
    // he has been through the whole programme
    vask: { gjem: 1, async spill(s, d, x, y) {
      const X = .5, Y = -.9; d.stand(); d.vis = true; d.scale = .52; kam(1.6, -.5, 1.5, 4.3, 8.6); d.x = x; d.y = y; d.husk(); fx('ror', .4); let v = 0; await K.tween(1.5, t => { d.x = lerp(x, X, ut(t)) + Math.sin(t * 9) * .5 * (1 - t); d.y = lerp(y, Y, beg(t)); d.z = s.gulv(d.x, d.y) + Math.abs(Math.sin(t * 14)) * .5 * (1 - t); v += 1.5 * (1 - t * .75); d.yaw = v; if (Math.random() < .5) drysse(d.x, d.y, .5, '#f4f8ff', 1, .7, .2); }); fx('plask', .6);
      await K.tween(.9, t => { v += .5 * (1 - t); d.yaw = v; d.rot = Math.sin(t * 13) * .16 * (1 - t); }); await se(d, 0, .15); d.rot = 0; kam(X, Y, 1.05, 2.8, 4.2); await vent(.8);
      // it has shrunk
      await se(d, -.7, .15); await vent(.3); await se(d, 0, .15); d.set('shrug', { loop: false }); await vent(.9); d.stand(); await vent(.3); const S = [.52, .68, .84, (s.def.stor || 1)]; for (let i = 0; i < 3; i++) { for (let q = 0; q < 4; q++) { d.yaw = q % 2 ? .35 : -.35; await vent(.05); } d.yaw = 0; drysse(d.x, d.y, .8 * S[i + 1], '#f4f8ff', 5, .9, .25); Lyd.play('s_pop', { vol: .8, rate: 1.5 - i * .25 }); await K.tween(.2, t => { d.scale = lerp(S[i], S[i + 1], t) + Math.sin(t * Math.PI) * .10; }); d.scale = S[i + 1]; await vent(.28); } await vent(.3);
    } },
    // the sky lies on the floor here. So he does what one does in the sky
    obs: { async spill(s, d, x, y) {
      kam(-2.2, -1.1, 2.35, 5.4, 9.6, .02); await d.walk(-3.6, -.9); d.vil = null; d.set('walkR'); let f = 0; const X = -1.7, Y = -1.2; await K.tween(2.9, t => { d.x = lerp(-3.6, X, t); d.y = lerp(-.9, Y, t); d.z = 2.9 * beg(t) + Math.sin(t * 9) * .06; d.rot = TAU * beg(Math.max(0, (t - .3) / .7)); if (f++ % 7 === 0) klang('ping2', [0, 4, 7, 11, 14, 19][f / 7 | 0] || 0, .22); });
      d.rot = 0; await vent(.25); d.stand(); await se(d, 0, .2); await vent(.6); d.set('scared', { to: 3, loop: false }); await vent(.55); const z = d.z; fx('fall', .4); await K.tween(.38, t => { d.z = lerp(z, s.gulv(X, Y), inn(t)); }); smell(.9, 14); for (let i = 0; i < 6; i++) klang('ping3', [19, 14, 12, 7, 4, 0][i], .1); d.skal = [1.25, 1.25, .6]; await vent(.45); await K.tween(.35, t => { const q = 1 + Math.sin(t * Math.PI) * .12; d.skal = [lerp(1.25, 1, t), lerp(1.25, 1, t), lerp(.6, 1, t) * q]; }); d.skal = null; d.stand(); await vent(.3);
    } },
    // whatever he does, the mountain does once more
    krystall: { async spill(s, d, x, y) {
      const T0 = [0, 2, 4, 7, 9, 12], P = i => [-2.9 + i * .72, -1.2 - Math.sin(i * .9) * .12]; [d.x, d.y] = P(0); d.stand(); d.yaw = Math.PI / 2; d.husk(); kam(-1.0, -1.2, 1.35, 3.6, 7.2); await vent(.6); let i = 0;
      const steg = async (k, sek = .3) => { const a = [d.x, d.y], b = P(++i); d.set('walkR'); d.yaw = Math.PI / 2; await K.tween(sek, t => { d.x = lerp(a[0], b[0], t); d.y = lerp(a[1], b[1], t); d.z = s.gulv(d.x, d.y) + Math.sin(t * Math.PI) * .10; }); d.stand(); d.yaw = Math.PI / 2; klang('klokke2', T0[k], .45); }, GL = [K.glod(0, 1.3, .9, 2.4, [1, 1, 1], 0), K.glod(0, 1.3, .9, .9, [1, 1, 1], 0)], KR = [[-4.0, '#58c8ff'], [-2.3, '#ff7ac8'], [-.6, '#9a7aff'], [1.2, '#58ffb0'], [2.5, '#ffc040'], [3.8, '#58c8ff']], svar = async L => { for (const [st, v] of L) { klang('klokke4', st, v || .22); const q = KR[Math.max(0, T0.indexOf(st)) % KR.length], C = new T.Color(q[1]); GL.forEach((m, i) => { m.position.x = q[0]; m.c = [C.r, C.g, C.b]; m.a = (i ? .9 : .7) * ((v || .22) / .22); }); K.tween(.24, t => GL.forEach((m, i) => { m.a = (i ? .9 : .7) * (1 - t); })); await vent(.26); } };
      for (let k = 0; k < 4; k++) { await steg(k); await vent(.16); } await vent(.35); await svar([[0], [2], [4], [7]]); await vent(.3); await se(d, .2, .2); await vent(.6); await steg(4); await vent(.5); await svar([[9], [12, .28]]); await se(d, -.6, .2); await vent(.7);
      // it is not his turn
      d.yaw = Math.PI / 2; pose(d, 'walkR', 3, Math.PI / 2); await vent(.35); await svar([[14]]); await vent(.5); d.stand(); d.yaw = .3; await vent(.5); await svar([[12, .16]]); await vent(.7); fx('hopp', .5); const z = d.z; await K.tween(.42, t => { d.z = z + Math.sin(t * Math.PI) * .8; }); [0, 4, 7, 12].forEach(q => klang('klokke2', q, .24)); K.shake(6); await vent(.55); [0, 4, 7, 12, 16].forEach(q => klang('klokke4', q, .16)); await vent(1.1);
    } },
    // the floor goes the other way
    dynamo: { async spill(s, d) {
      const X = 0, Y = -1.2, R = 1.5; d.x = X; d.y = Y - R; d.set('walkR'); d.yaw = Math.PI / 2; d.z = s.gulv(d.x, d.y); d.husk(); kam(0, -1.6, 1.3, 4.2, 7.6, .16); const h = () => s.hjul || (s.hjul = { a: 0, v: 0, t: K.tick + 60 }); let e = 0; fx('stein', .3); let n = 0;
      await K.tween(2.0, t => { e -= .035 + .07 * t; h().e = e; h().t = K.tick + 60; d.x = X + Math.sin(t * 11) * .10; if (n++ % 4 === 1) K.trinn(.5); }); d.x = X; await vent(.05); d.stand(); d.yaw = 0;
      // so he lets it. Once round, with his face to the front
      let a0 = -Math.PI / 2, v = -.105; fx('stein', .2); const T0 = 3.6; await K.tween(T0, t => { v = -.115 * (1 - beg(Math.max(0, (t - .62) / .38))); e += v; a0 += v; h().e = e; h().t = K.tick + 60; d.x = X + Math.cos(a0) * R; d.y = Y + Math.sin(a0) * R; d.z = s.gulv(d.x, d.y); d.yaw = t < .5 ? 0 : d.yaw + v * .3; }); fx('knirk', .6); smell(.3, 4); d.rot = -.14; await vent(.12); d.rot = .08; await vent(.12); d.rot = 0; await se(d, 0, .2); await vent(.5); h().e = 0; const m = Math.round(e / TAU) * TAU; h().e = m; await vent(.2);
    }, etter(s) { if (s.hjul) s.hjul.e = 0; } },
    // everything is heard in an ear
    gang: { async spill(s, d, x, y) {
      const p = [[-2.4, -1.75], [-1.75, -1.7], [-1.15, -1.65], [-.5, -1.55], [0, -1.4]]; [d.x, d.y] = p[0]; d.stand(); d.yaw = Math.PI / 2; d.husk(); kam(-1.1, -1.5, 1.45, 3.7, 7); await vent(.7);
      const steg = async (i, sek, opp, c) => { const a = p[i - 1], b = p[i]; d.set(c); d.yaw = Math.PI / 2; await K.tween(sek, t => { d.x = lerp(a[0], b[0], t); d.y = lerp(a[1], b[1], t); d.z = s.gulv(d.x, d.y) + Math.sin(t * Math.PI) * opp; }); pose(d, c, d.f, Math.PI / 2); }, bom = (v, r) => { Lyd.play('s_dump', { vol: 1.2, rate: .55 }); fx('hell', v * .3); K.shake(r); drysse(d.x + rnd(-2, 2), d.y + .6, 4.5, '#e8b23a', 5, .6, .02); };
      await steg(1, .4, .08, 'walkR'); bom(.8, 14); d.set('scared', { to: 3, loop: false }); await vent(.9); await steg(2, .8, .12, 'liste'); bom(1, 20); d.set('scared', { to: 3, loop: false }); await vent(1.0);
      // one more, so slowly that it cannot possibly be heard
      await steg(3, 2.0, .16, 'liste'); await vent(.9); d.stand(); d.yaw = 0; await vent(.4); await steg(4, 1.0, .12, 'liste'); await vent(.4); d.stand(); await se(d, 0, .2); await vent(.4); Lyd.munn && fx('klem0', .3); d.skal = [1.05, 1.05, .95]; await vent(.2); d.skal = null; bom(1.2, 30); await vent(.5); d.set('scared', { to: 3, loop: false }); await vent(.6); d.stand(); await vent(.2);
    } },
    // down the chimney, in black
    smie: { gjem: 1, async spill(s, d, x, y) {
      const X = -.1, Y = -1.6, SOT = [.07, .055, .07]; d.stand(); d.yaw = 0; d.tint = SOT; d.x = X; d.y = Y; fx('fj_ras', .4); kam(.6, -1.6, 1.6, 4.0, 7.2, .12); for (let i = 0; i < 3; i++) { drysse(X + rnd(-.3, .3), Y, 5, '#1c161c', 5, .8, .05); await vent(.22); } d.z = 8.5; d.vis = true; d.husk(); fx('fall', .3); await K.tween(.42, t => { d.z = lerp(8.5, .04, inn(t)); }); fx('klirr', .8); smell(1, 16); drysse(X, Y, .5, '#1c161c', 18, 1.7, .3); d.skal = [1.3, 1.3, .55]; await vent(.3); await K.tween(.3, t => { d.skal = [lerp(1.3, 1, t), lerp(1.3, 1, t), lerp(.55, 1, t) + Math.sin(t * Math.PI) * .15]; }); d.skal = null; await vent(1.0);
      // it is a grate, and there is something under it
      fx('fj_brumm', .3); await vent(.5); const hopp = async (dx, dy, h, sek) => { fx('hopp', .5); fx('sluk', .15); const a = [d.x, d.y]; await K.tween(sek, t => { d.x = a[0] + dx * t; d.y = a[1] + dy * t; d.z = s.gulv(d.x, d.y) + Math.sin(t * Math.PI) * h; d.rot = Math.sin(t * Math.PI) * (dx < 0 ? -.2 : .2); }); d.rot = 0; }; d.set('scared', { to: 3, loop: false }); for (const [a, h] of [[-.22, .5], [.24, .65], [-.2, .8]]) await hopp(a, 0, h, .26); await hopp(2.6, -.15, 1.5, .5); smell(.4, 5); d.stand(); await vent(.6);
      for (let q = 0; q < 12; q++) { d.yaw = q % 2 ? .4 : -.4; if (q % 3 === 0) { drysse(d.x, d.y, 1.1, '#1c161c', 7, 1.0, .25); fx('papir', .3); } const t = (q + 1) / 12; d.tint = SOT.map(v => lerp(v, 1, t * t)); await vent(.07); } d.tint = null; d.yaw = 0; await vent(.5);
    } },
    // he is on another station
    radio: { gjem: 1, async spill(s, d, x, y) {
      const X = 0, Y = -1.1, stoy = v => { fx('fj_taakelur', v * .5, .4); }, naal = m => { if (s.viser) { s.viser.m = m; s.viser.t = K.tick + 40; } }, kanal = async (m, x, clip, o, lyd, sek) => { naal(m); fx('klikk', .7); d.x = x; d.y = Y; d.z = s.gulv(x, Y) + (o.z || 0); d.skal = o.k || null; d.rot = o.r || 0; d.flip = !!o.f; d.tint = o.t || null; d.vis = true; d.set(clip); d.husk(); lyd(); const n = Math.round(sek * 12); for (let i = 0; i < n; i++) { d.dx = rnd(-7, 7); d.vis = Math.random() > .12; await vent(1 / 12); } d.vis = false; fx('blas', .5, .4); await vent(.16); };
      await vent(.3); await kanal(-1.0, -1.5, 'dance', { k: [1.7, 1, .55], t: [1.5, .6, .7] }, () => fx('fj_jodl', .5), .85); await kanal(-.4, 2.0, 'synger', { r: Math.PI, z: 2.0, t: [.6, .8, 1.6] }, () => fx('kvekk1', .6), .75); await kanal(.9, -1.0, 'walkR', { k: [.35, .35, 1.75], t: [1.4, 1.3, .5] }, () => fx('fj_ugle', .5), .75); await kanal(.3, 1.1, 'burp', { k: [1, .1, 1], f: 1, t: [.6, 1.5, .8] }, () => fx('fj_jodl', .35, .5), .6);
      naal(0); d.x = X; d.y = Y; d.z = s.gulv(X, Y); d.skal = null; d.rot = 0; d.flip = false; d.tint = null; d.dx = 0; d.stand(); d.yaw = 0; d.vis = true; d.husk(); kam(X, Y, 1.2, 3.0, 4.6); fx('klikk', 1); [0, 4, 7].forEach((q, i) => Lyd.play('s_ribb1', { vol: .3, rate: 2 ** (q / 12), when: i * .09 })); await vent(.8); await se(d, -.8, .2); await vent(.35); await se(d, .8, .3); await vent(.35); await se(d, 0, .2); d.dx = 9; await vent(.1); d.dx = 0; await vent(.6);
    }, etter(s, d) { d.flip = false; d.dx = 0; } },
    // swallowed. He has swallowed somebody too
    hval: { gjem: 1, async spill(s, d, x, y) {
      const X = -.6, Y = -1.3; fx('sluk', 1); K.shake(14); await vent(.4); d.set('skli', { loop: false }); d.yaw = 1.3; d.x = -8.2; d.y = Y; d.vis = true; d.husk(); fx('skli', .7); fx('vann', .5); await K.tween(1.0, t => { d.x = lerp(-8.2, X, ut(t)); d.z = s.gulv(d.x, d.y) + Math.abs(Math.sin(t * 8)) * .5 * (1 - t); if (Math.random() < .6) drysse(d.x - .5, d.y, .3, '#8fd0c8', 2, .6, .25); }); fx('splatt', .7); K.shake(9); await vent(.6); kam(X + .5, Y, 1.1, 3.1, 5.2); await vent(.4); d.stand(); await se(d, 0, .2); await vent(.5);
      const f = pgr(K.dyn, X, Y, 1.2), hale = pgr(f, -.24, 0, 0); pdel(f, '#f08a2c', k => k.f('#f08a2c', { ru: .4, sp: .6 }).kule(0, 0, 0, .27, .11, .16, { n: 18 }).f('#ffd23a').kule(0, 0, .13, .13, .04, .09).f('#fff').kule(.17, -.09, .05, .05).f('#1a1016').kule(.18, -.135, .05, .022)); pdel(hale, '#ffd23a', k => k.f('#ffd23a').kule(-.09, 0, .07, .11, .04, .06).kule(-.09, 0, -.07, .11, .04, .06)); f.visible = false; let slaa = true; const paa = { step() { hale.rotation.z = Math.sin(K.tick * 2.4) * .7; } }; K.over.push(paa);
      try {
        d.skal = [1.12, 1.12, 1]; fx('fj_boble', .5); await vent(.7); d.skal = null; d.set('burp', { loop: false }); await vent(.45); fx('kr_kork', .6); fx('pop', .8); f.visible = true; const F = [X + 1.45, Y - .25]; await K.tween(.55, t => { f.position.set(lerp(X, F[0], t), lerp(Y - .3, F[1], t), lerp(1.25, .16, t) + Math.sin(t * Math.PI) * .9); f.rotation.y = t * TAU; }); fx('splatt', .5); await vent(.2); d.stand(); await se(d, .9, .2); for (let i = 0; i < 3; i++) { fx('plask', .25); await K.tween(.26, t => { f.position.z = .16 + Math.sin(t * Math.PI) * .32; f.rotation.y = Math.sin(t * Math.PI) * (i % 2 ? .6 : -.6); }); await vent(.12); }
        // it looks round, and prefers where it was
        await vent(.7); f.rotation.z = Math.PI; await vent(.6); d.yaw = .5; fx('hopp', .8); await K.tween(.5, t => { f.position.set(lerp(F[0], X + .1, t), lerp(F[1], Y - .32, t), lerp(.16, 1.22, t) + Math.sin(t * Math.PI) * 1.0); f.scale.setScalar(t > .85 ? Math.max(.1, (1 - t) / .15) : 1); }); f.visible = false; fx('sluk', 1); d.skal = [1.1, 1.1, .92]; await vent(.18); d.skal = null; d.stand(); await vent(.7); await se(d, 0, .2); d.set('shrug', { loop: false }); await vent(.9); d.stand(); await vent(.2);
      } finally { K.over = K.over.filter(q => q !== paa); K.kast(f); }
    } },
    // the ship leans. He does not, and then he does
    vrak: { async spill(s, d, x, y) {
      const Y = -1.0, lav = 4.6; kam(.7, Y + .3, 1.85, 5.1, 10.2); K.utsnitt.hell = .15; await d.walk(-1.6, Y); d.vil = null; const rutsj = async (a, b, sek, c = 'pull') => { pose(d, c, 2, -1.2); fx('skli', .6); await K.tween(sek, t => { d.x = lerp(a, b, inn(t)); d.z = s.gulv(d.x, d.y); }); smell(.8, 11); fx('fj_skrog', .5); d.skal = [.7, 1, 1.12]; await vent(.16); d.skal = null; await vent(.35); };
      d.stand(); await se(d, 0, .2); await vent(.4); await rutsj(-1.6, lav, .9); d.stand(); await se(d, -Math.PI / 2, .2); await vent(.3); d.set('walkR'); d.yaw = -Math.PI / 2; await K.tween(1.7, t => { d.x = lerp(lav, .2, ut(t)) + Math.sin(t * 20) * .05; d.z = s.gulv(d.x, d.y); }); await rutsj(.2, lav, .6);
      // if one leans the same way as the ship, the ship is straight
      d.stand(); await se(d, 0, .2); await vent(.7); await K.tween(.4, t => { d.rot = -.42 * t; }, beg); fx('knirk', .5); await vent(.5); d.set('walkR'); d.yaw = -Math.PI / 2; d.rot = -.42; await K.tween(1.9, t => { d.x = lerp(lav, -.4, t); d.z = s.gulv(d.x, d.y); }); d.stand(); await se(d, 0, .2); await vent(.4); await K.tween(.3, t => { d.rot = -.42 * (1 - t); }); await vent(.3);
    } },
  };
  K.INNKOMST = INN;
  const klar = (n, fra) => !S.fl['h_' + n] && !S.fl['inn_' + n] && fra !== n && !(K.herdet && K.herdet(n)) && !K.uteninn;
  K.innkomst = async function (n) {
    const s = K.scene, q = INN[n], d = K.dott, c = K.cam; if (!s || s.name !== n) return; const x0 = d.x, y0 = d.y, U0 = K.utsnitt; if (!K.skip) await K.loadClips(['skli', 'scared', 'shrug', 'blow', 'burp', 'dance', 'synger', 'liste', 'pull']);
    await K.film(async () => { const F = c.follow; c.follow = null; try { await q.spill(s, d, x0, y0); } finally { q.etter && q.etter(s, d); Object.assign(d, { vis: true, skal: null, rot: 0, pitch: 0, tint: null, scale: s.def.stor || 1, vil: null }); if (!K.fri(s, d.x, d.y)) { d.x = x0; d.y = y0; } d.z = s.gulv(d.x, d.y); d.stand(); d.husk(); K.utsnitt = U0 || null; c.follow = F || d; } });
  };
  for (const n in INN) {
    const D = SC[n], en = D && D.enter, ar = D && D.arrive; if (!D) { console.error('innkomst: ' + n); continue; }
    const min = D.arrive = async function (s, fra) { if (klar(n, fra)) { S.fl['inn_' + n] = 1; K.dott.vis = !INN[n].gjem; await K.innkomst(n); } if (ar) return ar.call(this, s, fra); };
    D.enter = async function (s, fra) { if (en) await en.call(this, s, fra); if (INN[n].gjem && D.arrive === min && klar(n, fra)) K.dott.vis = false; };
  }
})();
// ---------------------------------------------------------------- those who are as big as the place they are in
// A mountain has no body to give a close-up, so it gets a fixed one: the whole face, and somebody small with his back to us at the bottom of it. The mouth moves for as long as there is a voice.
{
  const snokappe = s => { // snow that has settled over a mouth nobody has seen in use
    if (s.snokap || S.fl.t4) return; const k = K.klump('#f6f9ff', { ru: .85, pr: .7 }); k.lu = .03; k.kule(-.62, 2.44, 1.60, .46, .30, .20, { n: 16 }).kule(-.12, 2.36, 1.66, .56, .34, .25, { n: 18 }).kule(.48, 2.42, 1.60, .50, .30, .21, { n: 16 }).kule(.10, 2.40, 1.46, .72, .26, .17, { n: 16 }); s.snokap = k.mesh(K.dyn);
  };
  const snoav = async s => { if (!s.snokap) return; const m = s.snokap; s.snokap = null; Lyd.fx('jord', .5); for (let i = 0; i < 16; i++) flyr(ball6(pick(['#ffffff', '#e8efff', '#d8e4fa']), rnd(.05, .15), [rnd(-1, 1), 2.1, rnd(1.45, 1.8)]), [rnd(-.6, .6), rnd(-1.6, -.4), rnd(-.4, 1)], rnd(.8, 1.5)); await K.smooth(.30, t => { m.position.z = -1.2 * t * t; m.position.y = -.25 * t; m.scale.setScalar(1 - .25 * t); }); K.kast(m); };
  const FJ = {
    jokul: { i: 'topp', kam: [0, 1.9, 2.28, 4.5, .02], hakk: 4, foer: snoav, munn: (s, v) => K.jmunn(s).gap(v ? .07 + .26 * v : S.fl.t4 ? .07 : .045) },
    mose: { i: 'mose', kam: [0, 1.7, 2.45, 5.0, .03], hakk: 3, munn: (s, v) => { if (!S.fl.mosevaaken) return; s.show('munn1', v < .5); s.show('munn2', v >= .5); } },
    halvor: { i: 'hval', kam: [0, 1.4, 2.75, 5.4, 0], hakk: 3, munn: (s, v) => { const n = Math.floor(K.tick / 3); for (let i = 0; i < 7; i++) s.show(`r${i}_1`, v > 0 && (n + i * 2) % 7 < 2); } }, // he has no face in here, so he talks with his ribs
  };
  K.fjellkam = (q, d) => { // the picture itself. Gives back what puts everything where it was
    const c = K.cam, def = K.scene.def.kam || {}, g = { tx: c.tx, ty: c.ty, tzz: c.tzz, tz: c.tz, rate: c.rate, follow: c.follow, tpitch: c.tpitch, tyaw: c.tyaw }, o = { x: d.x, y: d.y, z: d.z, vil: d.vil, laas: d.laas, yaw: d.yaw, lyaw: d.lyaw }, fov = Math.tan((def.fov || 32) * Math.PI / 360) * 2, [x, y, z, vil, p] = q.kam, sd = d.x < x ? -1 : 1;
    c.tx = x; c.ty = y; c.tzz = z; c.tz = K.kamAvstand() * fov / vil / c.user; c.rate = 9; c.tpitch = p - (def.pitch || 0); c.tyaw = 0; c.snap = true; const W = vil * K.css.w / K.css.h / 2; d.x = x + sd * Math.min(W * .62, 2.9); d.y = -1.1; d.z = K.scene.gulv(d.x, d.y); d.laas = 1; d.vil = null; d.yaw = d.lyaw = Math.PI + sd * .5; K.camera(.02);
    return () => { Object.assign(d, o); Object.assign(c, g); c.snap = true; };
  };
  const si0 = K.si;
  K.si = async function (n, t, o = {}) {
    const q = FJ[n], s = K.scene, d = K.dott; if (!q || !s || s.name !== q.i || o.fig) return si0(n, t, o); if (q.foer) await q.foer(s);
    const nært = !(K.robot && !K.robotnaer) && K.mode === 'gaa' && !K.near && !K.inCut && !K.utsnitt && !K.skip && d.vis, ut = nært ? K.fjellkam(q, d) : null, t0 = K.tick; let paa = 1, i = 0;
    const lengde = Math.max(.6, t.length * .085); K.until(() => { if (!paa || K.scene !== s) return true; const u = (K.tick - t0) / K.fps, P = Lyd.sist && Lyd.sist.p || [], still = u > lengde || P.some(([a, b]) => u >= a && u < b); if (K.tick % q.hakk === 0 || still) { i++; q.munn(s, still ? 0 : [.9, .35, .75, .2, 1, .5, .3][i % 7]); } return false; });
    try { return await si0(n, t, o); } finally { paa = 0; if (K.scene === s) q.munn(s, 0); if (ut) ut(); }
  };
  // The first thing he says takes four seconds longer than one is used to
  const topp = SC.topp, inn0 = topp.enter; topp.enter = s => { inn0(s); K.jmunn(s).gap(S.fl.t4 ? .09 : .045); if (!S.fl.t4 && !S.fl.mott_jokul) snokappe(s); };
  // Close to Dott's face while something small happens to his nose. fn gets the figure and where the tip of the nose is; what it gives back stays there for a while
  K.paanesa = async fn => {
    const d = K.dott, s = K.scene; if (K.robot && !K.robotnaer || K.skip || !d.vis || K.near || K.inCut) return; const c = K.cam, def = s.def.kam || {}, g = { tx: c.tx, ty: c.ty, tzz: c.tzz, tz: c.tz, rate: c.rate, follow: c.follow, tpitch: c.tpitch, tyaw: c.tyaw }, v0 = d.vil, fov = Math.tan((def.fov || 32) * Math.PI / 360) * 2; let m;
    try {
      d.stand(); c.tx = d.x; c.ty = d.y; c.tzz = d.z + 1.72 * d.scale; c.tz = K.kamAvstand() * fov / (1.9 * d.scale) / c.user; c.rate = 9; c.tpitch = .04 - (def.pitch || 0); c.snap = true; K.camera(.02); d.laas = 1; d.vil = null; d.yaw = d.lyaw = K.kamyaw(); m = await fn(d, K.nesepkt(d), s);
    } finally { d.laas = 0; d.vil = v0; Object.assign(c, g); c.snap = true; }
    if (m) { m.t0 = K.tick; K.until(() => { if (K.scene !== s || K.tick - m.t0 > K.fps * 60) { K.kast(m); return true; } { const P = K.nesepkt(d), q = m.dz || [0, 0, 0]; m.position.set(P[0] + q[0], P[1] + q[1], P[2] + q[2]); } m.visible = d.vis && d.clip !== 'sitt'; return false; }, 1e9); }
  };
  K.snoenese = () => K.paanesa(async (d, N) => { // one flake, on its way to the only warm place for miles
    const f = K.klump('#ffffff', { ru: .7, em: .12 }); f.lu = .01; for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3; f.ror([[-Math.cos(a) * .062, 0, -Math.sin(a) * .062], [Math.cos(a) * .062, 0, Math.sin(a) * .062]], .013, { n: 6 }); } f.kule(0, 0, 0, .025, .02, .025); const m = f.mesh(K.dyn);
    await K.smooth(2.5, t => { m.position.set(N[0] + Math.sin(t * 9) * .34 * (1 - t), N[1] - .02, N[2] + 1.35 * (1 - t)); m.rotation.y = t * 5; }); Lyd.fx('ping7', .16); m.position.set(...N); await K.wait(1.5); return m;
  });
  K.stempelnese = () => K.paanesa(async (d, N, s) => { N[2] -= .03; N[0] -= .06; // everything that comes in over the counter is stamped
    const k = K.klump('#8a4e28', { ru: .7, pr: .8 }); k.lu = .01; k.ror([[0, -.10, 0], [0, -.24, 0], [0, -.40, 0]], u => .055 + .035 * Math.sin(u * 3.1), { n: 12 }).kule(0, -.46, 0, .085, .085, .085, { n: 14 }).f('#c8443a', { ru: .8 }).kule(0, -.05, 0, .115, .055, .115, { n: 18 }).f('#2a3a9a', { ru: .5 }).kule(0, -.012, 0, .10, .022, .10, { n: 18 }); const st = k.mesh(K.dyn), fra = [N[0] + 1.5, N[1] - .5, N[2] + .45], sett = (u, y = 0) => st.position.set(lerp(fra[0], N[0], u), lerp(fra[1], N[1] - .02, u) - y, lerp(fra[2], N[2], u) + .25 * Math.sin(u * Math.PI));
    await K.smooth(.55, t => sett(K.ease(t), .26)); await K.wait(.35); await K.smooth(.10, t => sett(1, .26 * (1 - t))); Lyd.fx('dunk', .7); K.shake(5); d.squash = .94; const b = K.klump('#2f3fa8', { ru: .6, pr: .5 }); b.lu = .004; b.ror(Array.from({ length: 16 }, (_, i) => [Math.cos(i / 16 * 6.283) * .062, 0, Math.sin(i / 16 * 6.283) * .062]), .011, { lukk: true, n: 6 }).ror([[-.032, 0, .012], [.032, 0, .012]], .009, { n: 6 }).ror([[-.032, 0, -.016], [.018, 0, -.016]], .009, { n: 6 }); const m = b.mesh(K.dyn); m.position.set(...N);
    await K.wait(.22); await K.smooth(.45, t => sett(1 - K.ease(t), .05)); K.kast(st); await K.wait(1.1); m.dz = [-.06, 0, -.03]; return m;
  });
  // The Captain sees to it that he still floats
  K.korkbotte = async () => {
    const s = K.scene, f = s && s.folk && s.folk.kork, d = K.dott; if (!f || S.fl.korkbotte || K.robot && !K.robotnaer || K.skip) return; S.fl.korkbotte = 1; const h = (f.hel || 1.9) * (f.scale || 1), bx = f.x + 1.35, by = f.y - .35, z0 = s.gulv(bx, by), x0 = f.x, y0 = f.y, f0 = f.z;
    const k = K.klump('#5a86b0', { ru: .55, me: .35, pr: .7 }); k.dreie([[0, 0], [.52, 0], [.56, .06], [.70, .72], [.76, .78], [.70, .80], [.62, .72], [0, .70]], 0, 0, 0, { n: 28 }).f('#e8b85a', { ru: .5, me: .4 }).ror(Array.from({ length: 20 }, (_, i) => [Math.cos(i * .314) * .74, Math.sin(i * .314) * .74, .79]), .035, { lukk: true, n: 7 }); const bo = k.mesh(K.dyn), v = K.klump('#5fc0d8', { ru: .12, sp: 1, pr: .3 }).kule(0, 0, 0, .64, .64, .05, { n: 24 }).mesh(bo); v.position.z = .70; bo.position.set(bx, by, z0 + 2.4);
    await K.smooth(.35, t => { bo.position.z = z0 + 2.4 * (1 - t * t); }); Lyd.fx('dunk', .7); K.shake(4); await K.wait(.5); Lyd.fx('hopp', .5); f.laas = 1; let st = 0;
    await K.smooth(.55, t => { f.x = lerp(x0, bx, t); f.y = lerp(y0, by + .02, t); f.z = f0 + Math.sin(t * Math.PI) * 1.1 + .62 * t; }); Lyd.fx('plask', .6); for (let i = 0; i < 9; i++) flyr(ball6('#7fd0e4', rnd(.04, .09), [bx + rnd(-.5, .5), by, z0 + .9]), [rnd(-1, 1), rnd(-1.4, -.2), rnd(1, 2.4)], rnd(.7, 1.1));
    await K.smooth(2.6, t => { const u = t * 2.6; f.z = f0 + .62 - .34 * Math.exp(-u * 1.3) * Math.cos(u * 7) + .035 * Math.sin(u * 5); f.rotz = 0; f.rot = .10 * Math.exp(-u * .5) * Math.sin(u * 6); v.scale.setScalar(1 - .03 * Math.sin(u * 14) * Math.exp(-u)); if (u > 1.5 && !st) { st = 1; f.yaw = f.lyaw = K.kamyaw(); } }); f.rot = 0;
    Lyd.fx('hopp', .4); await K.smooth(.5, t => { f.x = lerp(bx, x0, t); f.y = lerp(by, y0, t); f.z = lerp(f0 + .62, f0, t) + Math.sin(t * Math.PI) * .9; }); f.x = x0; f.y = y0; f.z = f0; f.laas = 0; Lyd.fx('steg1', .5); await K.wait(.35); await K.smooth(.5, t => { bo.position.x = bx + 0 * t; bo.position.z = z0 - 1.0 * t * t; }); K.kast(bo);
  };
  K.GJOR = { 'laan: Klebrige fingre?': () => K.klebrig(), 'laan: Mor Mose. Hun har aldri klart å si nei.': () => K.stempeltomt(), 'laan: Det ligger i Krokveien, og der er det mørkt. Lykta mi står i skapet, og skapet åpner seg for den som vet hvor sent det er.': () => K.skapbilde(), 'kork: Hvis du faller uti, så hold i meg.': () => K.korkbotte() };
  K.nesepkt = d => { const a = d.yaw || 0, r = .52 * d.scale; return [d.x + Math.sin(a) * r, d.y - Math.cos(a) * r, d.z + 1.82 * d.scale]; };
  topp.hei = null; const ank = topp.arrive; topp.arrive = async function (s, from) {
    if (S.fl.h_topp) return ank && ank(s, from); S.fl.h_topp = 1; await K.wait(.3); await K.prat('jokul: Og.', 'Unnskyld?'); await K.snoenese(); await K.prat('jokul: Så.', 'Skal jeg komme tilbake i morgen?', 'jokul: Nei.', 'Det siste gikk fort.', 'jokul: Brr.'); if (ank) await ank(s, from);
  };
}
