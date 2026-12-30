// kropp.js: six things that happen to a body. Nobody says a word, and each of them has one rule and keeps to it.
'use strict';
(function () {
  const TAU = Math.PI * 2, stopp = () => K.skip, vent = K.wait;
  const smell = (v = .8, r = 10) => { Lyd.fx('dump', v); K.shake(r); };
  // something goes from here to there in an arc
  const bue = (o, a, b, h, sek, fn) => K.tween(sek, t => { o.position.set(lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t) + Math.sin(t * Math.PI) * h); fn && fn(t); });
  const drysse = (x, y, z, c, n = 12, r = .8) => { for (let i = 0; i < n; i++) { const m = K.klump(c, { ru: 1 }).kule(0, 0, 0, rnd(.05, .12), rnd(.05, .12), rnd(.04, .10), { n: 7 }).mesh(K.dyn), a = rnd(0, TAU), q = rnd(.3, 1) * r, h = rnd(.3, .9); bue(m, [x, y, z], [x + Math.cos(a) * q, y + Math.sin(a) * q * .6, Math.max(.02, z - 1)], h, rnd(.4, .8)).then(() => K.smooth(.5, t => m.scale.setScalar(Math.max(.01, 1 - t)))).then(() => K.kast(m)); } };
  const se = (d, v, s = .25) => { const a = d.yaw, b = vinkel(v - a); d.vil = null; return K.tween(s, t => { d.yaw = a + b * t; }, K.ease).then(() => { d.vil = null; }); };
  // for most things he turns to us first. Not when there is something he has to reach
  const FAST = { bank: 1, use: 1, strekk: 1, pull: 1 }, sett = (d, c, o) => { d.set(c, o); if (FAST[c]) d.vil = null; }, spill1 = (d, c, o) => { const r = d.play(c, o); if (FAST[c]) d.vil = null; return r; };
  const G = {
    // ------------------------------------------------ the chair that is softer than he is, and goes along
    glenne: { p: [-4.3, -1.75], r: [.75, .8], h: .7, si: 'En stol i skogen. Den har satt seg.',
      lag(s, x, y, z) {
        const g = pgr(K.dyn, x, y, z), ben_ = pdel(g, '#8a4a2a', k => { k.f('#8a4a2a', { ru: .8, pr: 1.1 }); for (const [a, b] of [[-.48, -.34], [.48, -.34], [-.48, .40], [.48, .40]]) k.ror([[a, b, .0], [a * .94, b * .94, .46]], .075); k.boks(0, .03, .45, 1.16, .92, .10, .05).ror([[-.48, .44, .4], [-.52, .52, 1.55]], .07).ror([[.48, .44, .4], [.52, .52, 1.55]], .07); for (const q of [1.0, 1.28, 1.52]) k.ror([[-.5, .49, q], [0, .55, q + .05], [.5, .49, q]], .06); });
        const pute = pdel(g, '#e8b23a', k => { k.f('#e8b23a', { ru: .85, pr: 1.3 }).kule(0, 0, 0, .62, .50, .22, { n: 26 }).f('#c8443a').kule(0, 0, .21, .07, .07, .04, { n: 10 }); }); pute.position.set(0, 0, .66); return { g, ben_, pute };
      },
      async spill(s, P, d, x, y, z) {
        const pu = P.pute; klipp(x + .2, y, 1.15, 3.5, { p: .10, tz: 1.05, rate: .05, fov: 28, w: 4.8 }); await d.walk(x + 1.5, y - .35); await se(d, -1.1); await vent(.6); await d.walk(x, y - .75); await se(d, 0); await vent(.3);
        d.y = y - .1; d.z = z + .58; d.set('sitt', { to: 6, loop: false }); Lyd.fx('klem0', .6); await vent(.7);
        // down, a little at a time
        for (const [h, v] of [[.46, .5], [.32, .6], [.16, .7], [.02, .8]]) { Lyd.fx('klem1', v); const a = d.z, b0 = pu.scale.x; await K.tween(.3, t => { d.z = lerp(a, z + h, K.easeOut(t)); pu.scale.set(lerp(b0, 1.05 + (.58 - h) * .55, t), lerp(b0, 1.05 + (.58 - h) * .55, t), 1 + (.58 - h) * .75); }); await vent(.22); } Lyd.fx('splatt', .5);
        await vent(.8); await se(d, -.7, .2); await vent(.35); await se(d, .7, .3); await vent(.35); await se(d, 0, .2); await vent(.3);
        for (const h of [.16, .24]) { Lyd.fx('knirk', .6); const a = d.z; await K.tween(.25, t => { d.z = a + h * t; }); await K.tween(.14, t => { d.z = a + h * (1 - t); }); Lyd.fx('klem0', .5); await vent(.2); }
        // and out. Not alone
        Lyd.fx('pop', 1); const a = d.z; d.stand(); await K.tween(.42, t => { d.z = lerp(a, z, t) + Math.sin(t * Math.PI) * 1.3; d.y = lerp(y - .1, y - 1.05, t); }); d.z = z; smell(.6, 8); pu.removeFromParent(); K.dyn.add(pu); let fest = true; pu.scale.setScalar(.92); const paa = { step() { if (!fest) return; const c = Math.sin(d.yaw), q = Math.cos(d.yaw), r = .34 * d.scale; pu.position.set(d.x - c * r, d.y + q * r, (d.z || 0) + .72 * d.scale); pu.rotation.set(Math.PI / 2 * q, 0, 0); pu.rotation.z = d.yaw; } }; pu.rotation.order = 'ZXY'; K.over.push(paa);
        try {
          await vent(.7); await se(d, 1.5, .25); await vent(.45); await se(d, 2.9, .3); await vent(.7); Lyd.fx('klem0', .3); await se(d, 0, .4); await vent(.3); // who took the seat?
          for (let i = 0; i < 2; i++) { const a0 = d.yaw; Lyd.fx('skli', .4); await K.tween(.55, t => { d.yaw = a0 + TAU * t; }); d.yaw = a0; } await spill1(d, 'scratch'); d.stand(); await vent(.4);
          await K.tween(.35, t => { d.y = lerp(y - 1.05, y - .1, t); d.z = z + Math.sin(t * Math.PI) * .7 + .58 * t; }); d.set('sitt', { from: 6, to: 6, loop: false }); fest = false; pu.rotation.set(0, 0, 0); pu.position.set(x, y, z + .66); pu.scale.set(1.1, 1.1, .7); Lyd.fx('klem2', .8); await vent(.8); d.stand(); d.y = y - .85; d.z = z; pu.scale.setScalar(1); Lyd.fx('pop', .5); await vent(.5); await d.walk(x + 1.3, y - .9); await se(d, -1.2); for (let i = 0; i < 2; i++) { Lyd.fx('klem0', .4); await K.tween(.3, t => pu.scale.set(1 + .1 * Math.sin(t * Math.PI), 1 + .1 * Math.sin(t * Math.PI), 1 + .3 * Math.sin(t * Math.PI))); } await vent(.5);
        } finally { fest = false; K.over = K.over.filter(q => q !== paa); pu.removeFromParent(); P.g.add(pu); pu.rotation.set(0, 0, 0); pu.position.set(0, 0, .66); pu.scale.setScalar(1); if (Math.hypot(d.x - x, d.y - y) < .8) { d.x = x + 1.3; d.y = y - .6; } }
      } },
    // ------------------------------------------------ the door that is brought up to shake hands
    gate: { p: [-2.85, -1.75], r: [.8, 1.0], h: 1.1, si: 'En dør uten hus. Den er på vei et sted.',
      lag(s, x, y, z) {
        const g = pgr(K.dyn, x, y, z); g.rotation.z = .62; const kar = pdel(g, '#e8b23a', k => { k.f('#e8b23a', { ru: .7, pr: 1.1 }).boks(-.62, 0, 1.12, .17, .26, 2.24, .06).boks(.62, 0, 1.12, .17, .26, 2.24, .06).boks(0, 0, 2.28, 1.46, .30, .19, .06); k.f('#5a2a6a').kule(-.66, -.12, .07, .20, .28, .10).kule(.66, -.12, .07, .20, .28, .10); }), h = pgr(g, -.53, 0, 0);
        const blad = pdel(h, '#2f8fa0', k => { k.f('#2f8fa0', { ru: .75, pr: 1.2 }).boks(.53, 0, 1.12, 1.05, .12, 2.12, .05).f('#257586').boks(.53, -.05, 1.58, .72, .06, .72, .04).boks(.53, -.05, .62, .72, .06, .78, .04); }), hk = pgr(h, .90, -.10, 1.05); pdel(hk, '#e0a53a', k => { k.gull().ror([[0, 0, 0], [0, -.12, 0], [-.10, -.16, 0], [-.30, -.16, 0]], .055).kule(-.31, -.16, 0, .07); }); return { g, h, hk, blad };
      },
      async spill(s, P, d, x, y, z) {
        const { g, h, hk } = P, x1 = x + 1.42, y1 = y - .62; klipp(x + .55, y - .2, 1.25, 3.7, { p: .08, tz: 1.05, rate: .05, fov: 28, w: 6.6 }); await d.walk(x1 + .9, y1 - .1); await se(d, -1.25); await vent(.5); await d.walk(x1, y1); await se(d, -1.25); await vent(.5); d.yaw = -2.75; await spill1(d, 'bank'); d.stand(); d.yaw = -1.25; await vent(.7);
        // the handle turns by itself, comes out a little, and waits
        Lyd.fx('klikk', .8); await K.tween(.3, t => { hk.rotation.y = -.5 * Math.sin(t * Math.PI); }); await vent(.4); Lyd.fx('knirk', .4); const o = [.90, -.10, 1.05]; const arm = K.klump('#e0a53a', { ru: .3, me: .55, sp: .9 }).ror([[0, 0, 0], [0, .62, 0]], .045).mesh(hk); await K.tween(.6, t => { hk.position.set(o[0], o[1] - .62 * K.ease(t), o[2]); }); await vent(.7);
        d.yaw = -1.95; sett(d, 'use', { to: 5, loop: false }); await vent(.7); Lyd.fx('klem0', .5); await vent(.3);
        // how do you do. How do you do. How do you do
        const riste = async (n, hh, sek, v) => { for (let i = 0; i < n && !stopp(); i++) { Lyd.fx(i % 2 ? 'dunk' : 'boing', v, .1); await K.tween(sek, t => { const q = Math.sin(t * TAU); hk.position.z = o[2] + q * hh; d.z = z + Math.max(0, q) * hh * 1.7; g.rotation.x = q * .03; }); } d.z = z; hk.position.z = o[2]; }; await riste(3, .16, .42, .25); await vent(.35); await riste(4, .34, .34, .4); await vent(.2); d.yaw = -1.0;
        sett(d, 'strekk', { to: 12, loop: false }); Lyd.fx('knirk', .6); await vent(1.0); await riste(5, .5, .25, .5);
        Lyd.fx('pop', .8); hk.position.set(...o); arm.visible = false; const x0 = d.x; sett(d, 'skli', { loop: false }); await K.tween(.5, t => { d.x = x0 + 1.05 * K.easeOut(t); d.z = z + Math.sin(t * Math.PI) * .4; }); d.z = z; smell(.8, 12); await vent(1.2); d.stand(); await se(d, -1.25); await vent(.4);
        // it bows and lets him in. There is nothing in there, and he comes out again
        await K.tween(.5, t => { g.rotation.x = .16 * Math.sin(t * Math.PI); }); await vent(.3); Lyd.fx('dor', .7); await K.tween(.7, t => { h.rotation.z = 1.9 * K.ease(t); }); await vent(.4); await d.walk(x - .5, y + .55); await vent(.7); await se(d, 1.4); await vent(.6); await d.walk(x1, y1); await se(d, -1.2); await spill1(d, 'wave'); d.stand(); await vent(.2); Lyd.fx('dorlukk', .8); await K.tween(.35, t => { h.rotation.z = 1.9 * (1 - K.easeIn(t)); }); K.shake(6); await vent(.7);
      }, etter(P) { P.h.rotation.z = 0; P.g.rotation.x = 0; P.hk.position.set(.90, -.10, 1.05); P.hk.rotation.y = 0; if (P.hk.children[1]) K.kast(P.hk.children[1]); } },
    // ------------------------------------------------ he sneezes himself out of his boots, and they are the ones who are offended
    isen: { p: [3.5, -1.65], r: [.9, .55], h: .4, si: 'En snøhaug. Den venter på noen.',
      lag(s, x, y, z) { const g = pgr(K.dyn, x, y, z); const h = pdel(g, '#f4f8ff', k => { k.f('#f4f8ff', { ru: .95, pr: 1.5 }).kule(0, 0, .08, 1.12, .80, .74, { n: 30 }).kule(-.72, -.2, .05, .52, .46, .34).kule(.70, -.15, .04, .56, .5, .38); }); return { g, h }; },
      async spill(s, P, d, x, y, z) {
        const x0 = -.9, y0 = -1.7, z0 = s.gulv(x0, y0) || 0; klipp((x + x0) / 2, y0, 1.35, 4.3, { p: .10, tz: 1.03, rate: .05, fov: 30, w: 6.4 }); await d.walk(x0, y0); await se(d, .2); await vent(.4);
        let bar = null; const sk = [-1, 1].map(q => { const g = pgr(K.dyn, x0 + q * .17, y0, z0); pdel(g, '#6e1e1a', k => { k.f('#6e1e1a', { ru: .6, pr: 1.1 }).kule(0, -.12, .12, .17, .28, .13).rull(0, .05, .10, .13, .22).f('#e0a53a').rull(0, .05, .28, .155, .07).f('#241a26', { ru: 1, sp: 0 }).rull(0, .05, .34, .105, .02, { e: .01 }); }); g.visible = false; return g; });
        try {
          sett(d, 'nyser', { to: 10, loop: false }); await K.until(() => stopp() || d.f >= 10, 60); Lyd.fx('nys', 1); K.shake(16); drysse(x0, y0, .7, '#f4f8ff', 14, 1.4); sk.forEach(g => { g.visible = true; }); Lyd.fx('pop', .8); bar = pgr(d.o); for (const q of [-1, 1]) pdel(bar, '#1c6f84', k => { k.f('#1c6f84', { ru: .7, pr: 1.2 }).kule(q * .19, -.13, .15, .21, .36, .20); for (let i = 0; i < 4; i++) k.kule(q * .19 + (i - 1.5) * .105, -.47, .13, .065, .08, .075); }).position.z = -.02;
          await K.tween(.62, t => { d.x = lerp(x0, x, t); d.y = lerp(y0, y + .05, t); d.z = z0 + Math.sin(t * Math.PI * .86) * 2.5 + .55 * t * (1 - t) - 1.05 * Math.max(0, t - .8) * 5; d.rot = -TAU * t; }); d.rot = 0; bar && (bar.visible = false); d.stand(); d.z = z - 1.02 * d.scale; d.y = y + .06; Lyd.fx('fj_ras', .3); Lyd.fx('splatt', .8); smell(.8, 14); drysse(x, y - .2, 1.0, '#f4f8ff', 16, 1.6); await vent(1.1); await se(d, -.6, .3); await vent(.8);
          // the boots have a look at each other
          await K.tween(.25, t => { sk[0].rotation.z = .9 * t; }); await vent(.25); await K.tween(.25, t => { sk[1].rotation.z = -.9 * t; }); await vent(.6); await K.tween(.3, t => { sk[0].rotation.z = lerp(.9, 1.45, t); sk[1].rotation.z = lerp(-.9, 1.45, t); });
          const xs = x - 1.35, N = 13; for (let i = 0; i < N && !stopp(); i++) { const g = sk[i % 2], a = g.position.x, b = Math.min(xs + (i % 2 ? .30 : 0), a + .62); Lyd.fx('st_sno' + i % 3, .8); await K.tween(i > 7 ? .16 : .25, t => { g.position.x = lerp(a, b, t); g.position.z = z0 + Math.sin(t * Math.PI) * .26; g.rotation.x = -.35 * Math.sin(t * Math.PI); }); if (a + .02 >= b && i > 8) break; }
          await vent(.4); for (let i = 0; i < 4 && !stopp(); i++) { await K.tween(.2, t => { sk[1].rotation.x = .5 * Math.sin(t * Math.PI); }); Lyd.fx('dunk', .4); await vent(.12); } await se(d, -1.1, .25); await vent(.7);
          for (const g of sk) { const a = g.position.x; Lyd.fx('hopp', .5); await bue(g, [a, y0, z0], [x - .1, y, z + .2], 1.35, .45, t => { g.rotation.x = -TAU * t; }); g.visible = false; Lyd.fx('klem1', .7); drysse(x, y - .2, .8, '#f4f8ff', 5, .7); await K.tween(.16, t => { P.h.scale.set(1 + .06 * Math.sin(t * Math.PI), 1, 1 - .1 * Math.sin(t * Math.PI)); }); }
          await vent(.6); Lyd.fx('pop', 1); const a = d.z; await K.tween(.5, t => { d.z = lerp(a, z0, t) + Math.sin(t * Math.PI) * 1.9; d.x = lerp(x, x - 1.75, t); d.y = lerp(y + .06, y0, t); }); d.z = z0; smell(.6, 8);
          const lue = K.klump('#f4f8ff', { ru: .95, pr: 1.4 }).kule(0, 0, 0, .30, .28, .20).kule(.1, 0, .12, .16, .15, .12).mesh(K.dyn); const lz = 2.06 * d.scale; lue.position.set(d.x, d.y, z0 + lz); await vent(1.0); await se(d, .1, .2); sett(d, 'shrug', { loop: false }); await vent(.6); bue(lue, [d.x, d.y, z0 + lz], [d.x + .7, d.y - .3, z0 + .05], .25, .45).then(() => { Lyd.fx('splatt', .5); }); await vent(1.3); d.stand(); K.kast(lue);
        } finally { sk.forEach(K.kast); if (bar) K.kast(bar); d.rot = 0; d.z = z0; if (Math.abs(d.x - x) < 1.3) { d.x = x - 1.75; d.y = y0; } P.h.scale.setScalar(1); }
      } },
    // ------------------------------------------------ the sea does not want it. The sea has manners
    kai: { p: [2.35, -1.55], r: [.5, .4], h: .2, si: 'Fine steiner å kaste. Noen har lagt dem tilbake.',
      lag(s, x, y, z) { const g = pgr(K.dyn, x, y, z), c = ['#8a8f9e', '#a59a92', '#6f7a8c', '#9aa6b0', '#7c7280']; c.forEach((h, i) => pdel(g, h, k => k.f(h, { ru: .7, pr: 1.1 }).kule(0, 0, 0, .15, .13, .10)).position.set([-.22, .06, .30, -.06, .14][i], [0, -.06, .04, .02, 0][i], [.09, .09, .09, .24, .25][i])); return { g }; },
      async spill(s, P, d, x, y, z) {
        const x0 = x - 1.5, hav = [x0 + 1.5, y - 2.35, -.5], st = P.g.children[4]; klipp(x0 + .55, y - .3, 1.0, 3.6, { p: .12, tz: 1.0, rate: .05, fov: 28, w: 5.0 }); await d.walk(x - .55, y + .05); await se(d, 1.0); await spill1(d, 'pick'); st.visible = false; await d.walk(x0, y); await se(d, .35); await vent(.4);
        const lag1 = (sloyfe) => { const g = pgr(K.dyn); pdel(g, '#7c7280', k => { k.f('#7c7280', { ru: .7, pr: 1.1 }).kule(0, 0, 0, .19, .16, .13); if (sloyfe) k.f('#e0453a', { ru: .5 }).ror([[-.19, 0, .02], [0, 0, .14], [.19, 0, .02]], .03).ror([[0, -.16, 0], [0, 0, .14], [0, .16, 0]], .03).kule(-.09, -.02, .20, .10, .04, .07).kule(.09, -.02, .20, .10, .04, .07).kule(0, -.03, .19, .04, .04, .04); }); return g; };
        const plask = v => { Lyd.fx('plask', v); for (let i = 0; i < 9; i++) { const m = K.klump('#bfe2ee', { ru: .3, sp: .9 }).kule(0, 0, 0, .06, .05, .08, { n: 7 }).mesh(K.dyn), a = i / 9 * TAU; bue(m, hav, [hav[0] + Math.cos(a) * .7, hav[1] + Math.sin(a) * .4, hav[2] - .1], .9 * v, .5).then(() => K.kast(m)); } };
        const kast = async (g, h, v) => { sett(d, 'wave', { loop: false }); await vent(.45); Lyd.fx('hopp', .5); await bue(g, [d.x + .3, d.y - .1, z + 1.3], hav, h, .75, t => { g.rotation.x = t * 9; }); d.stand(); g.visible = false; plask(v); }, igjen = async (g, h) => { g.visible = true; plask(.6); await bue(g, hav, [x0 + .55, y - .35, z + .12], h, .8, t => { g.rotation.x = -t * TAU; }); g.rotation.x = 0; Lyd.fx('dunk', .9); K.shake(4); await K.tween(.2, t => { g.position.z = z + .12 + Math.sin(t * Math.PI) * .14; }); };
        const a = lag1(false), b = lag1(true); a.visible = b.visible = false;
        try {
          a.visible = true; await kast(a, 1.6, .8); await vent(1.3); await igjen(a, 2.2); await vent(.5); await se(d, .75, .3); await vent(.8); await se(d, .2, .2);
          await spill1(d, 'pick'); a.visible = true; await kast(a, 3.2, 1); await vent(.4); await se(d, 0); await vent(1.5); await d.walk(x0 - .6, y + .1); await vent(.2); await igjen(b, 3.4); await vent(.4); await se(d, 1.0, .3); await vent(.9); await d.walk(x0 + .12, y - .1); await se(d, .9); await vent(.5); await spill1(d, 'pick'); b.visible = false; Lyd.fx('plukk', .6); await vent(.4); await se(d, .3); await K.tween(.6, t => { d.rot = 0; }); sett(d, 'wave', { loop: false }); await vent(1.0);
          // and somebody down there waves back
          const h = pgr(K.dyn, hav[0], hav[1] + .5, hav[2] - .6); pdel(h, '#4a78b8', k => { k.f('#4a78b8', { ru: .4, sp: .8, pr: .9 }).ror([[0, 0, 0], [.02, 0, .5]], .12).ror([[0, 0, .45], [-.18, 0, .72], [-.44, 0, .80]], t => .15 - .10 * t, { fl: .5 }).ror([[.02, 0, .45], [.22, 0, .72], [.46, 0, .78]], t => .15 - .10 * t, { fl: .5 }); }); Lyd.fx('fj_boble', .6); await K.tween(.3, t => { h.position.z = hav[2] - .6 + 1.05 * t; }); await K.tween(1.0, t => { h.rotation.y = Math.sin(t * TAU * 2) * .3; }); Lyd.fx('plask', .4); await K.tween(.25, t => { h.position.z = hav[2] + .45 - 1.2 * t; }); K.kast(h); await vent(.6);
        } finally { K.kast(a); K.kast(b); st.visible = true; }
      } },
    // ------------------------------------------------ a house comes down, and he happens to be standing in the window
    kulisse: { p: [3.55, -.75], r: [.3, .75], h: 1.5, si: 'Et tau med håndtak. Det pleier å være noe i den andre enden.',
      lag(s, x, y, z) { const g = pgr(K.dyn, x, y, z), tau = pdel(g, '#d8b070', k => { k.f('#d8b070', { ru: .95, pr: 1.1 }).ror([[0, 0, 7], [.02, 0, 4], [0, 0, 1.62]], .04).f('#d9422e', { ru: .45 }).ror(sirk(0, 0, .17, 10).split(' ').map(q => { const [a, b] = q.split(',').map(Number); return [a, 0, 1.45 + b]; }), .055); }); return { g, tau }; },
      async spill(s, P, d, x, y, z) {
        const x0 = 1.35, y0 = -1.45, D = 2.05, H = 4.35, hus = pgr(K.dyn, x0, y0 + D, 6.5);
        pdel(hus, '#e8a03a', k => { const B = 1.72; k.f('#e8a03a', { ru: .8, pr: 1.2 }).boks(0, 0, .70, 2 * B, .12, 1.40, .04).boks(-(B + .68) / 2, 0, 2.35, B - .68, .12, 1.94, .04).boks((B + .68) / 2, 0, 2.35, B - .68, .12, 1.94, .04).boks(0, 0, 3.52, 2 * B, .12, .44, .04).f('#c8443a', { ru: .7 }).ror([[-B - .2, -.02, 3.70], [0, -.02, H + .35], [B + .2, -.02, 3.70]], .15, { rett: true }).boks(0, 0, 3.95, 2.0, .10, .5, .04); k.f('#f6efe0').boks(-.74, -.06, 2.35, .14, .16, 2.0, .04).boks(.74, -.06, 2.35, .14, .16, 2.0, .04).boks(0, -.06, 3.34, 1.62, .16, .14, .04).boks(0, -.08, 1.36, 1.74, .22, .14, .04); k.f('#2f8f6a').boks(-1.16, -.06, .62, .58, .06, 1.1, .04).f('#e0a53a').kule(-.98, -.12, .62, .05); k.f('#d9422e').boks(.62, -.10, .95, 1.4, .2, .22, .05); for (let i = 0; i < 5; i++) k.f(['#f6c12f', '#f08ab0', '#f6efe0'][i % 3]).kule(.1 + i * .26, -.14, 1.13, .10, .09, .10); k.f('#7a4a2a').ror([[-1.5, .1, .1], [1.5, .1, 3.4]], .06).ror([[1.5, .1, .1], [-1.5, .1, 3.4]], .06); });
        klipp(x0 + .1, y0 - .2, 1.75, 4.9, { p: .10, tz: 1.0, rate: .05, fov: 30, w: 6.4 }); await d.walk(x - .55, y - .25); await se(d, 1.2); sett(d, 'pull', { loop: false }); await vent(.35); Lyd.fx('snor', .8); await K.tween(.3, t => { P.tau.position.z = -.25 * Math.sin(t * Math.PI); }); await vent(.5); d.stand(); await d.walk(x0, y0); await se(d, 0);
        try {
          await vent(.3); Lyd.fx('fall', .5); await K.tween(.9, t => { hus.position.z = lerp(6.5, 0, K.easeIn(t)); }); smell(1, 26); await vent(.5); await se(d, .8, .2); await vent(.5); await se(d, 0, .25); await vent(.6); // it stands. He nods at us
          Lyd.fx('knirk', .7); await K.tween(.5, t => { hus.rotation.x = .05 * t; }); await vent(.6); Lyd.fx('knirk', 1); await K.tween(.9, t => { hus.rotation.x = .05 + (Math.PI / 2 - .05) * t * t * t; }); hus.position.z = .07; Lyd.fx('kraesj', .9); Lyd.fx('fj_smell', .6); smell(1, 60); for (let i = 0; i < 4; i++) drysse(x0 + (i - 1.5) * 1.1, y0 - .6 + (i % 2), .4, '#d8b090', 7, 1.4);
          await vent(1.9); await se(d, -.7, .3); await vent(.5); await se(d, .7, .4); await vent(.5); await se(d, 0, .3); await vent(.5); // nothing has happened to him, and it takes a while to find out
          sett(d, 'scared', { loop: false }); await vent(1.4); d.stand(); await vent(.3); await K.tween(.45, t => { d.y = lerp(y0, y0 + .05, t); d.x = lerp(x0, x0 - 2.35, t); d.z = Math.sin(t * Math.PI) * .75; }); d.z = 0; d.y = y0 + .05; Lyd.fx('steg1', .5); await se(d, 1.3, .3); await vent(.6); await spill1(d, 'bank'); d.stand(); await vent(.6); // and then the door in it opens, for politeness
          Lyd.fx('dor', .5); await vent(.5); Lyd.fx('heis', .6); d.vil = 1.2; await K.tween(1.2, t => { hus.rotation.x = Math.PI / 2 * (1 - K.ease(t)); }); await K.tween(1.0, t => { hus.position.z = 7.5 * K.easeIn(t); }); await vent(.4);
        } finally { K.kast(hus); d.z = 0; }
      } },
    // ------------------------------------------------ in through one and out of the other, but it is never the same Dott that comes up
    kloakk: { p: [-3.0, -1.65], r: [.62, .62], h: .6, si: 'Et rør opp av gulvet. Der borte står det ett til. De snakker nok sammen.',
      lag(s, x, y, z) { const R = (u, c) => pdel(pgr(K.dyn, u, y, z), c, k => { k.f(c, { ru: .5, me: .25, pr: 1.1, sp: .7 }).dreie([[.60, 0], [.62, .06], [.60, .80], [.74, .84], [.77, .92], [.74, 1.02], [.60, 1.04], [.56, .9], [.55, .5]], 0, 0, 0, { n: 30 }).f('#04100a', { ru: 1, sp: 0, pr: 0 }).rull(0, 0, .60, .565, .03, { e: .01 }); }); return { a: R(x, '#a9762c'), b: R(3.0, '#a9762c'), g: null, x2: 3.0 }; },
      async spill(s, P, d, x, y, z) {
        const S0 = d.scale, X = [x, P.x2], ned = -2.6; klipp(0, y, 1.25, 4.2, { p: .09, tz: 1.04, rate: .05, fov: 30, w: 8.4 }); const veggen = (i, b) => K.tween(.22, t => { const m = [P.a, P.b][i]; m.scale.set(1 + b * Math.sin(t * Math.PI), 1 + b * Math.sin(t * Math.PI), 1 - b * Math.sin(t * Math.PI)); });
        const opp = async (i, sc, rot, hh) => { d.scale = S0 * sc; d.rot = rot; d.x = X[i]; d.y = y + (sc > 1 ? .13 : .03); const topp = rot ? 2.05 * sc : .62; veggen(i, .14); Lyd.fx('pop', .9); const m = rot ? topp + .9 : hh; await K.tween(.3, t => { d.z = z + lerp(ned * sc, m, K.easeOut(t)); }); }, dykk = async i => { const a = d.z; Lyd.fx('sluk', .8); await K.tween(.26, t => { d.z = lerp(a, z + ned * Math.max(1, d.scale / S0), K.easeIn(t)); }); veggen(i, .1); }, reis = async i => { Lyd.play('s_rull', { vol: .4, rate: 1.7 }); await vent(.75); };
        try {
          await d.walk(x + 1.25, y - .25); await se(d, -1.3); await vent(.6); await se(d, .2, .2); await vent(.3); const xa = d.x, ya = d.y; await K.tween(.45, t => { d.x = lerp(xa, x, t); d.y = lerp(ya, y + .03, t); d.z = z + Math.sin(t * Math.PI * .75) * 1.75; }); await dykk(0); await reis(0);
          await opp(1, .5, 0, .72); await vent(.5); await se(d, -.8, .2); await vent(.45); await se(d, .6, .25); await vent(.4); sett(d, 'shrug', { loop: false }); await vent(.7); d.stand(); await dykk(1); await reis(1);
          await opp(0, 1.5, 0, .34); K.shake(14); await vent(.6); await se(d, .9, .3); await vent(.7); Lyd.fx('knirk', .7); await dykk(0); smell(.5, 8); await reis(0);
          await opp(1, 1, Math.PI, 0); await vent(.5); sett(d, 'scared', { loop: false }); await vent(1.1); d.stand(); await vent(.3); await dykk(1); await reis(1); await vent(.6);
          // both of them think about it for a moment
          await veggen(0, .06); await vent(.3); await veggen(1, .06); await vent(.5); d.rot = 0; await opp(1, 1, 0, .75); await vent(.4); await se(d, -1.0, .25); await vent(.5); const zb = d.z; await K.tween(.45, t => { d.x = lerp(X[1], X[1] - 1.4, t); d.y = lerp(y + .03, y - .2, t); d.z = lerp(zb, z, t) + Math.sin(t * Math.PI) * .9; }); d.z = z; smell(.4, 5); await se(d, 0, .2); await vent(.4); await spill1(d, 'burp'); d.stand(); Lyd.fx('fj_boble', .6); await vent(.4);
        } finally { d.scale = S0; d.rot = 0; d.z = z; if (Math.abs(d.x - X[0]) < .9 || Math.abs(d.x - X[1]) < .9) { d.x = X[1] - 1.4; d.y = y - .2; } P.a.scale.setScalar(1); P.b.scale.setScalar(1); }
      } },
  };
  { const h = (K.PLASS.isen || []).find(q => q[0] === 'snohaug'); if (h) h[1][0] = -3.5; } // two heaps of snow should not be the same heap of snow
  K.KROPP = G;
  K.kropp = async function () {
    const s = K.scene, P = s && s.kropp, q = P && G[s.name]; if (!P || P.gaar) return; P.gaar = 1; const f = 'kr_' + s.name, d = K.dott, c = K.cam, U0 = K.utsnitt, n = S.fl[f] || 0; S.fl[f] = n + 1; K.save();
    if (!n) await K.dottSay(q.si); await K.loadClips(['bank', 'strekk', 'skli', 'nyser', 'shrug', 'scared', 'wave', 'pick', 'pull', 'sitt', 'scratch', 'burp']);
    await K.film(async () => { const F = c.follow; c.follow = null; const bort = v => { if (s.name === 'kulisse') for (const t of [s.tlf, s.tlf2]) if (t) [t.g, t.R, ...(t.P || [])].forEach(o => { o.visible = v; }); }; bort(false); try { Lyd.duck && Lyd.duck(.45, 14); await q.spill(s, P, d, q.p[0], q.p[1], s.gulv(...q.p) || 0); } finally { q.etter && q.etter(P); d.rot = 0; d.stand(); d.vil = null; d.husk(); K.utsnitt = U0 || null; c.nyaw = c.ntyaw = 0; c.follow = F || d; c.snap = true; P.gaar = 0; bort(true); } });
  };
  const pf0 = K.paafunn; K.paafunn = s => {
    pf0(s); const q = G[s.name]; s.kropp = null; if (!q || S.fl.ferdig2 && s.name === 'gate') return; const [x, y] = q.p, z = s.gulv(x, y) || 0; s.kropp = q.lag(s, x, y, z); s.kroppT = K.tick; (s.ekstra = s.ekstra || []).push({ id: 'kropp', at: [x, y, z + q.h], r: q.r, foran: .5, go: null, fn: () => K.kropp() });
  };
  // Left alone for a while, he finds it by himself. Once.
  const L0 = K.ledig; K.ledig = function () { const s = K.scene; if (s && s.kropp && !S.fl['kr_' + s.name] && !K.robot && K.mode === 'gaa' && !K.near && !K.busy && !UI.line && K.tick - s.kroppT > 240) return void K.run(() => K.kropp()); return L0.apply(this, arguments); };
})();
