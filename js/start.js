// KNADD: how to play. A page before the first film, and a clay finger that shows the first moves in Dott's room.
'use strict';
const KORT_ = [
  ['gaa', 'Trykk på gulvet, så går Dott dit. Trykk to ganger, så løper han.', { x: 30, y: 58, a: 'trykk' }],
  ['bruk', 'Trykk på ting for å bruke dem, og på folk for å snakke med dem.', { x: 46, y: 55, a: 'trykk' }],
  ['snu', 'Dra i lufta for å snu verden. Spre to fingre for å komme nærmere.', { x: 34, y: 34, a: 'dra' }],
  ['ting', 'Det du finner, legger seg øverst. Dott bruker det når det trengs.', { x: 34, y: 38, a: 'trykk' }],
  ['pare', 'Står du fast, trykk på lyspæra. De som bor der, tar betalt i leire.', null],
  ['knott', 'Femti knøtter gjemmer seg her og der. Finner du en, vokser Dott.', { x: 56, y: 40, a: 'trykk' }],
];
// Shows the page and waits until somebody has had enough of it.
K.instruks = (knapp = 'Da begynner vi') => new Promise(ok => {
  const e = document.createElement('div'); e.id = 'instruks'; const h = document.createElement('h1'); h.textContent = 'Slik spiller du'; const g = document.createElement('div'); g.className = 'kort';
  for (const [n, t, f] of KORT_) { const c = document.createElement('div'), b = document.createElement('div'), p = document.createElement('p'); b.className = 'bilde b_' + n; p.textContent = t; b.style.backgroundImage = `url(assets/ui/ins_${n}.webp)`; if (n === 'snu') { const i = new Image(); i.src = 'assets/ui/ins_snu2.webp'; i.className = 'bk snur'; i.alt = ''; b.append(i); } if (f) { const i = new Image(); i.src = 'assets/ui/p_finger.webp'; i.alt = ''; i.className = 'fing ' + f.a; i.style.left = f.x + '%'; i.style.top = f.y + '%'; b.append(i); } c.append(b, p); g.append(c); }
  const s = document.createElement('p'); s.className = 'smaa'; s.textContent = 'Vil du heller styre med spak, legger du venstre tommel nederst til venstre og drar. Spillet er langt, passer fra 12 år og lagrer av seg selv.'; const k = document.createElement('button'); k.className = 'leire'; k.textContent = knapp; k.onclick = ev => { ev.stopPropagation(); Lyd.wake(); Lyd.fx('knapp'); e.classList.add('bort'); setTimeout(() => { e.remove(); }, 400); ok(); }; e.append(h, g, s, k); $('lag').append(e);
});

// ---------------------------------------------------------------- the finger
// Each move waits until it can be done, shows itself, and goes away when the player has done it.
const LAER = [
  { id: 'gulv', t: 'Trykk på gulvet, så går Dott dit.', kan: () => S.sc === 'rom', p: () => K.skjerm(3.3, .3, 0), a: 'trykk', ok: m => { const d = K.dott; return Math.hypot(d.x - m.x, d.y - m.y) > .5; } },
  { id: 'ting', t: 'Trykk på snora og se hva den gjør.', kan: () => S.sc === 'rom' && !S.fl.lodd, p: () => { const h = spots().find(h => h.id === 'snor'), q = h && K.plass(h); return q ? K.skjerm(q.x, q.y, q.z) : null; }, a: 'trykk', ok: () => S.fl.lodd || ((S.sett || {}).rom || []).length > 0 },
  { id: 'snu', t: 'Dra i lufta for å snu deg rundt i rommet.', kan: () => S.sc === 'rom', p: () => ({ x: K.css.w * .42, y: K.css.h * .3 }), a: 'dra', ok: m => Math.abs(K.cam.tyaw - m.yaw) > .3 },
  { id: 'knapp', t: 'Det du finner, legger seg her oppe.', kan: () => S.inv.length > 0, p: () => midt($('ting').firstElementChild), a: 'trykk', tid: 6 },
  { id: 'pare', t: 'Står du fast, bor det noen i lyspæra. De tar betalt i leire.', kan: () => (S.tid || 0) > 75 || S.fl.apen, p: () => midt($('bhint')), a: 'trykk', tid: 9, ok: () => S.fl.paere1 },
];
const midt = b => { if (!b) return null; const r = b.getBoundingClientRect(), o = $('spill').getBoundingClientRect(); return $('spill').classList.contains('snudd') ? { x: r.top + r.height / 2 - o.top, y: o.right - r.left - r.width * .2 } : { x: r.left + r.width / 2 - o.left, y: r.top + r.height * .8 - o.top }; };
let naaL = null; // the move on show
K.laerAv = () => { if (!naaL) return; const e = naaL.e; naaL = null; e.style.opacity = 0; setTimeout(() => e.remove(), 400); if (UI.line && UI.line.soft) UI.clear(); };
K.laerSteg = function () {
  if (K.test && !K.laerPaa) return; const fri = K.mode === 'gaa' && !K.near && !K.busy && !K.menu && !K.inCut && UI.m === 'spill' && !(K.paeraAapen && K.paeraAapen()) && !K.flua;
  if (naaL) { const { l, m, e } = naaL; if (!fri) return K.laerAv(); naaL.n++; if (l.ok && l.ok(m) || l.tid && naaL.n > l.tid * K.fps) { S.fl['laer_' + l.id] = 1; Lyd.fx('ping' + LAER.indexOf(l), .25); K.save(); return K.laerAv(); } if (!UI.line) UI.note(l.t, 600); const q = l.p(); if (!q || q.bak) return; const c = naaL.n % 16, r = l.a === 'dra' ? [(Math.cos(naaL.n * .2) - 0) * 70, 0, 1] : c < 3 ? [0, 0, .9] : [0, 10 + Math.sin(c * .4) * 6, 1]; e.style.transform = `translate(${(q.x + r[0]).toFixed(1)}px,${(q.y + r[1]).toFixed(1)}px) rotate(-8deg) scale(${r[2]})`; if (c === 0 && l.a === 'trykk') UI.ring(q.x, q.y); return; }
  if (!fri || UI.line || K.tick % 6 || S.fl.del2 || S.fl.slutt) return; const l = LAER.find(l => !S.fl['laer_' + l.id] && l.kan()); if (!l) return; if (l.id !== 'gulv' && l.ok && l.ok({ x: 1e9, y: 0, yaw: K.cam.tyaw })) { S.fl['laer_' + l.id] = 1; return; } const e = new Image(); e.src = 'assets/ui/p_finger.webp'; e.alt = ''; e.className = 'lfing'; $('ring').append(e); naaL = { l, e, n: 0, m: { x: K.dott.x, y: K.dott.y, yaw: K.cam.tyaw } }; UI.note(l.t, 600);
};
{ const f = K.ontick; K.ontick = function () { f.apply(this, arguments); K.laerSteg(); }; }
