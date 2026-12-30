// Two things that nobody mentions. Some places are quiet the first time, and some of those who only walked past have left something behind.
'use strict';
// ---------------------------------------------------------------- where the first look is all there is: a thing, then the one who sees it. His words come later, if he is left in peace
const STUMT = {
  fyr: { alene: 1, ser: [1.2, 3], fra: [.5, 3.4, 2.75, 3.3, { p: .02, yaw: -.10, tz: .9 }], til: [0, .6, 1.5, 4.2, { p: .16, yaw: .20, tz: 1.10 }], lyd: [['fj_maake', .22, 1.4]] },
  bunn: { ser: [-1, 4], fra: [-1.4, 2.4, 3.3, 2.6, { p: .02, tz: .92 }], til: [.2, 1.2, 2.2, 6.4, { p: .12, tz: 1.12 }], lyd: [['fj_boble', .3, .8], ['fj_boble', .2, 2.2], ['fj_hval', .16, 3.2]] },
  vannet: { ser: [1.3, .6], fra: [1.75, .7, .55, 1.7, { p: .34, tz: .94 }], til: [.4, .4, 1.4, 4.4, { p: .16, tz: 1.10 }], lyd: [['drypp', .35, 1.0], ['drypp', .22, 2.4]] },
  klokke: { ser: [0, 3], fra: [-1.6, 1.4, 4.0, 2.2, { p: -.02, yaw: .10, tz: .92 }], til: [0, .5, 2.2, 5.4, { p: .06, tz: 1.10 }], lyd: [['klokke2', .10, 1.2], ['klokke4', .06, 2.6]] },
  krystall: { ser: [2.6, 1.6], fra: [3.0, 1.5, 1.2, 2.1, { p: .06, tz: .94 }], til: [.3, .5, 1.5, 4.6, { p: .10, tz: 1.10 }], lyd: [['ping4', .16, 1.0], ['ping1', .12, 2.1], ['ping6', .10, 3.4]] },
  rot: { ser: [0, 2], fra: [-1.6, 1.8, 3.0, 2.8, { p: -.02, yaw: -.12, tz: .92 }], til: [0, .7, 1.6, 4.6, { p: .10, tz: 1.10 }], lyd: [['knirk', .22, .9], ['toy', .16, 2.6]] },
  skuff: { ser: [-1, 4], fra: [.25, 3.6, 3.3, 1.9, { p: .10, tz: .92 }], til: [0, .4, 1.1, 4.8, { p: .34, tz: 1.12 }], lyd: [['stein', .10, 1.1], ['stein', .08, 1.5]] },
};
K.STUMT = STUMT;
const SETT = 2; // h_place: 1 has said it, 2 has only looked
for (const n in STUMT) { const D = SC[n], q = STUMT[n]; if (!D || !D.hei) { console.warn('stumt', n); continue; }
  const ar = D.arrive, mus = D.music; D.music = () => S.fl['h_' + n] ? hv(mus) : null;
  D.arrive = async function (s, from) {
    if (S.fl['h_' + n]) return ar.call(this, s, from);
    S.fl['h_' + n] = SETT; const d = K.dott, bort = () => K.scene !== s; q.lyd.forEach(([l, v, t]) => K.wait(t).then(() => !bort() && Lyd.fx(l, v, 0)));
    await K.film(async () => { if (q.alene) d.vis = false; klipp(...q.fra.slice(0, 4), { rate: .22, ...q.fra[4] }); d.mot({ x: q.ser[0], y: q.ser[1] }); await K.wait(3.0); d.vis = true; if (bort()) return; klipp(...q.til.slice(0, 4), { rate: .20, ...q.til[4] }); await K.wait(1.9); if (bort()) return; d.set('show', { loop: false }); await K.wait(.1); d.stand(); d.mot({ x: d.x, y: -6 }); await K.wait(1.5); });
    if (bort()) return; K.utsnitt = null; K.cam.nyaw = K.cam.ntyaw = null; K.cam.snap = true; Lyd.music(hv(mus)); s.stumT = K.tick; await ar.call(this, s, from);
  };
}
// the thought arrives when it has had time to walk
{ const f = K.ontick; K.ontick = function () { f.apply(this, arguments); const s = K.scene; if (!s || K.tick % 6 || S.fl['h_' + s.name] !== SETT || !STUMT[s.name]) return; if (K.mode !== 'gaa' || K.busy || K.near || UI.line || K.menu || K.inCut || K.dott.path || s.under && s.under.G) { s.stumN = 0; return; } s.stumT ??= K.tick - 160; s.stumN = (s.stumN || 0) + 1; if (s.stumN < 6 || K.tick - s.stumT < 200) return; S.fl['h_' + s.name] = 1; K.regelT = K.tick; K.run(() => K.prat(...[].concat(hv(s.def.hei)))); }; }

// ---------------------------------------------------------------- what is left of those who walked past. It grows while he is somewhere else
const alder = n => { const v = S.g.under && S.g.under[n]; return v ? clamp(((S.tid || 0) - (v > 1 ? v : 0)) / 60, .5, 90) : 0; }; // minutes
const RESTER = {
  // the apple measured how far from the tree it was. Then it stayed there
  tre: { av: 'tre', lag(s, m) {
    const h = lerp(.28, 1.25, clamp(m / 45, 0, 1) ** .6), g = pgr(K.dyn, -1.05, 1.15, s.gulv(-1.05, 1.15) || 0), k = pgr(g); pdel(k, '#8a5a34', q => q.f('#8a5a34').ror([[0, 0, 0], [.04 * h, 0, h * .5], [-.02, 0, h]], t => (.035 + .03 * h) * (1.1 - t * .7)).f('#5a3a26').kule(0, 0, 0, .13, .11, .05));
    const n = 2 + Math.round(h * 7); for (let i = 0; i < n; i++) { const a = i * 2.4, z = h * (.45 + .58 * (i + 1) / n), r = .10 + .16 * h; pdel(k, '#6fae3a', q => q.f(i % 2 ? '#7cbc42' : '#5f9a3f').kule(Math.cos(a) * r, Math.sin(a) * r * .8, z, .06 + .09 * h, .05 + .07 * h, .03 + .03 * h)); }
    if (m > 25) { const e = pgr(k, .2 * h, -.16, h * .72); pdel(e, '#d9283a', q => q.f('#e0283c', { ru: .3, sp: .9 }).kule(0, 0, -.08, .10, .09, .10).f('#8a5230').ror([[0, 0, 0], [.01, 0, .06]], .012)); if (m > 40) { s.spOyne = oyne(e, 0, -.085, -.07, .028); } }
    return t => { k.rotation.y = Math.sin(t * 1.1) * .03; }; } },
  // it was as big as a fist when it left. The lemming has not been able to get off
  bakke: { av: 'vidde', lag(s, m) { return snoball(s, .4, 9.2, lerp(.8, 2.5, clamp(m / 40, 0, 1)), m); } },
  vannet: { av: 'vidde', lag(s, m) { return snoball(s, 2.6, 6.4, lerp(.4, 1.25, clamp(m / 40, 0, 1)), m); } },
  // somebody put a stamp on him in the end
  stasjon: { av: 'post', lag(s, m) {
    const x = 3.05, y = 1.25, g = pgr(K.dyn, x, y, s.gulv(x, y) || 0), k = pgr(g); pdel(k, '#b98a54', q => q.f('#c0925a', { ru: .8 }).boks(0, 0, .62, .86, .62, 1.2, .07).f('#7a5230').ror([[-.44, -.33, .62], [0, -.35, .64], [.44, -.33, .62]], .025).ror([[0, -.33, .03], [.01, -.35, .6], [0, -.33, 1.2]], .025).f('#f4ead2').boks(.24, -.33, .98, .24, .02, .28, .02).f('#d9422e').kule(.24, -.35, .99, .07, .012, .08));
    const sk = pgr(k, -.05, -.32, .66); pdel(sk, '#8a4a26', q => { q.f('#a85a2c', { ru: .8 }); for (let i = 0; i < 9; i++) { const a = (i - 4) * .055; q.ror([[a, 0, .02], [a * 1.7, -.10, -.22], [a * 2.1 + Math.sin(i * 2) * .04, -.07, -.52 + Math.abs(i - 4) * .035]], t => .055 * (1.15 - t * .75)); } }); const sp = pdel(k, '#1a1220', q => q.f('#1a1220', { ru: .9, sp: 0 }).boks(-.05, -.315, .82, .46, .02, .13, .02)); void sp;
    const o = pgr(k, -.05, -.31, .82), ho = oyne(o, 0, 0, 0, .055); let naer = 0; return t => { const d = K.dott, n = Math.hypot(d.x - x, d.y - y) < 1.7 && K.mode === 'gaa'; if (n && !naer) { naer = 1; Lyd.fx('snor', .14, .2); } if (!n) naer = 0; const u = Math.sin(t * .7) * .5 + .5; o.scale.z = (t % 4.3) < .14 ? .1 : 1; ho.position.x = clamp((d.x - x) * .05, -.10, .10); sk.rotation.x = naer ? Math.sin(t * 9) * .10 : Math.sin(t * 1.6) * .03 * u; k.scale.set(1 + .008 * Math.sin(t * 1.6), 1, 1 - .008 * Math.sin(t * 1.6)); }; } },
  // the uncle. He was carried home in May, and it was a long walk
  vidde: { naar: () => K.klart('gjest_jokul'), lag(s) {
    const a = s.mark('s2'), x = a[0] + .95, y = a[1] - 1.35, g = pgr(K.dyn, x, y, s.gulv(x, y) || 0);
    pdel(g, '#c8443a', q => q.f('#c8443a', { ru: .45, sp: .8 }).dreie([[.24, 0], [.27, .04], [.34, .46], [.37, .50], [.36, .53], [.32, .50], [.31, .44]], 0, 0, 0, { n: 24 }).f('#8f939c', { me: .7, ru: .35 }).ror([...Array(9)].map((_, i) => [Math.cos(i * .3927) * .36, -.06 - Math.sin(i * .3927) * .12, .50 - Math.sin(i * .3927) * .16]), .022));
    pdel(g, '#8cc4e6', q => q.f('#8cc4e6', { ru: .06, sp: 1, pr: .05 }).rull(0, 0, .38, .315, .07, { e: .02 }));
    const n = pgr(g, 0, 0, .465); pdel(n, '#1a1420', q => q.f('#1a1420').kule(-.10, -.03, 0, .042, .042, .03).kule(.09, -.05, 0, .046, .046, .03).f('#e8832a', { pr: .5 }).ror([[0, -.07, .005], [.03, -.17, .015], [.05, -.25, .01]], t => .036 * (1.15 - t)).f('#7a5230').ror([[-.24, .10, .01], [.02, .16, .02], [.20, .10, .0]], .014));
    return t => { const v = clamp(Math.atan2(K.dott.x - x, -(K.dott.y - y)), -1.3, 1.3); n.rotation.z += clamp(v - n.rotation.z, -.02, .02); n.position.z = .465 + Math.sin(t * 1.3) * .006; n.rotation.x = Math.sin(t * .9) * .03; }; } },
};
const snoball = (s, x, y, r, m) => {
  const g = pgr(K.dyn, x, y, (s.gulv(clamp(x, -6, 6), Math.min(y, 5)) || 0) + r * .86), b = pgr(g); pdel(b, HV, q => { q.f('#f4f6ff', { ru: .55 }).kule(0, 0, 0, r, r, r, { n: 22 }); for (let i = 0; i < 9; i++) { const a = i * 2.4, v = Math.acos(1 - 2 * (i + .5) / 9); q.f('#dfe6f8').kule(Math.cos(a) * Math.sin(v) * r * .9, Math.sin(a) * Math.sin(v) * r * .9, Math.cos(v) * r * .9, r * .2, r * .2, r * .2); } });
  // what it has met on the way
  if (m > 6) pdel(b, '#d9422e', q => q.f('#d9422e').ror([[-r * 1.05, -r * .3, -r * .1], [r * .2, -r * 1.0, r * .35], [r * 1.0, -r * .6, r * .62]], .045)); if (m > 14) pdel(b, '#2f6fb8', q => q.f('#2f6fb8').kule(r * .55, -r * .72, -r * .42, .20, .20, .16).f('#fff8ec').kule(r * .55, -r * .72 - .16, -r * .42, .07)); if (m > 22) pdel(b, '#e0a53a', q => q.f('#b9793f').boks(-r * .5, -r * .86, r * .3, .62, .08, .32, .04).f('#8a5a34').ror([[-r * .5, -r * .84, r * .3], [-r * .42, -r * .95, -r * .4]], .04));
  const l = pgr(g, 0, -.05, r * 1.02), c = pgr(l); pdel(c, '#c98a4a', q => q.f('#c98a4a').kule(0, 0, .17, .20, .17, .19).f('#f4ddb0').kule(0, -.09, .14, .13, .10, .13).f('#5a3a26').kule(0, .05, .27, .13, .13, .10).f('#e88a8a').kule(0, -.18, .20, .03).f('#c98a4a').kule(-.14, -.02, .02, .06, .08, .04).kule(.14, -.02, .02, .06, .08, .04)); const o = oyne(c, 0, -.14, .27, .045);
  return t => { const u = Math.sin(t * .23), v = u * 1.1; g.position.x = x + v; b.rotation.y = v / r; const ut = Math.cos(t * .23); c.rotation.z = clamp((K.dott.x - g.position.x) * .12, -.7, .7); c.position.z = Math.abs(Math.sin(t * 3.4 * (.3 + Math.abs(ut)))) * .07; c.rotation.y = -ut * .16; o.scale.z = (t % 3.7) < .14 ? .1 : 1; };
};
{ const f = K.folkInn; K.folkInn = function (s) { f.apply(this, arguments); s.spor = null; const q = RESTER[s.name], m = !q ? 0 : q.naar ? (q.naar() ? 1 : 0) : alder(q.av); if (m) try { s.spor = q.lag(s, m); } catch (e) { console.error('spor', s.name, e); } };
  const g = K.ontick; K.ontick = function () { g.apply(this, arguments); const s = K.scene; if (s && s.spor) s.spor(K.tick / 12); }; }
