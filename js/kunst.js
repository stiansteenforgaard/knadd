// KNADD: the art direction. Every place has its own colours, its own lamp and its own way of being looked at.
'use strict';
// f: 'old>new' for the big surfaces. lys: g what the light falls through (0 open, 1 window, 2 round, 3 slats, 4 leaves, 5 door), x y s where and how big, k strong light, a light everywhere. n: colour of the lamp. s: colour in the shadows. kam: how far away, from which side.
K.KUNST = {
  tittel: { bare: 1, f: '#899746>#4a4378 #929a48>#50477e #6d9754>#383f70 #8dab5b>#3a4478 #a4b567>#5a4a80 #6d983e>#2f6a68 #5f7f80>#3a3f6a #758a68>#40406c #bfa464>#4a4474 #f1ede1>#5a4c84', h: ['#0c0a26', '#7a2f4a'], lys: { g: 2, x: 0, y: .06, s: .92, k: 1.5, a: .52 }, n: '#ffd9a0', s: '#8a7ae0' },
  torg: { f: '#8d9b4b>#7c7a2a #78aba1>#2f6f78 #afbe9c>#8a8a4a #80a17e>#4f7a52 #dfc898>#d8a860', h: ['#0f3a4a', '#d8963a'], lys: { g: 4, x: .05, y: .1, s: 1.1, k: 1.35, a: .62 }, n: '#ffdf9a', s: '#6a86b8', kam: { yaw: -.07 } },
  dam: { f: '#91994c>#6f7230 #c2b67f>#b08a4a #cc9e58>#b8763a #71598e>#5c4488', h: ['#3a1f4a', '#e07a3a'], lys: { g: 4, x: -.1, y: .05, s: 1, k: 1.4, a: .6 }, n: '#ffcf8a', s: '#7a6ab8', kam: { yaw: .08 } },
  kai: { f: '#328e9e>#1c5f74 #ac7f51>#9a6a3c', h: ['#123c52', '#e8a052'], lys: { g: 5, x: -.05, y: .1, s: 1, k: 1.35, a: .62 }, n: '#ffd48a', s: '#5a86b0' },
  skip: { f: '#318d9e>#174e66 #b58756>#a06c3e', h: ['#2a1f4a', '#d8705a'], lys: { g: 3, x: .1, y: .1, s: 1, k: 1.35, a: .6 }, n: '#ffc890', s: '#6070b0' },
  taarn: { f: '#b2a1af>#8a6f9a #e0d3c0>#d8b890', h: ['#241a3a', '#b85a6a'], lys: { g: 2, x: .1, y: .1, s: .9, k: 1.4, a: .55 }, n: '#ffd8a8', s: '#8a70c8' },
  bunn: { f: '#c8bb8d>#8aa088 #919a8f>#4a7a82', h: ['#04202e', '#1c6a72'], lys: { g: 4, s: 1, k: 1.4, a: .55 }, n: '#d8ffe0', s: '#3a80a0' },
  tang: { f: '#8aa677>#4a8a6a #62846d>#2f6a5a', h: ['#04241f', '#1f6a4a'], lys: { g: 3, s: 1, k: 1.4, a: .52 }, n: '#e0ffc0', s: '#2f7a80' },
  hage: { f: '#d2dbdc>#93a6b8', h: ['#1c2a4a', '#8a86b0'], lys: { g: 4, x: .05, y: .1, s: .9, k: 1.25, a: .5 }, n: '#eef0ff', s: '#6a80c0' },
  rom: { f: '#b84a30>#c4402c #3b5d6d>#6f2a3c #89482d>#7c2f34', lys: { g: 1, x: .05, y: .12, s: .62 }, n: '#ffe2b8', s: '#a07ab8', kam: { yaw: .10 } },
  tut: { f: '#a6612e>#3d3a86 #7e3050>#2b2a66 #404e8b>#3a3f94', lys: { g: 2, x: 0, y: .1, s: .85 }, n: '#ffd9a0', s: '#8088e0', kam: { yaw: -.08 } },
  arkiv: { f: '#dccaa2>#b9a0cc #455c73>#4c2f6c #755684>#7a4a94', lys: { g: 3, s: 1 }, n: '#fff0c8', s: '#9a80d0' },
  tron: { f: '#cbbdab>#c9a08a', lys: { g: 5, s: .9 }, n: '#ffd0a0', s: '#b06a80' },
  vogn: { f: '#6b5c68>#2f6c6a #7a4f2f>#8a5a2a', lys: { g: 3, s: .8 }, n: '#ffd9a0', s: '#6fb0b8' },
  kupe: { f: '#8b503b>#a83e34', lys: { g: 1, x: -.1, y: .1, s: .55 }, n: '#ffe0b0', s: '#a86a90' },
  lager: { f: '#6a5866>#9a7e34 #8b5b36>#6a4a26', lys: { g: 5, s: .7 }, n: '#fff0c0', s: '#a08a60' },
  gang: { f: '#6f5c6a>#b8603a', lys: { g: 3, s: .7 }, n: '#ffe6c0', s: '#905a70' },
  rot: { f: '#8d6146>#6f6a34 #5c4034>#55602f', lys: { g: 4, s: .7 }, n: '#fff2b8', s: '#80a070' },
  stubb: { f: '#b28151>#cf9a3e #854f2e>#a8602a', lys: { g: 2, x: .1, y: .1, s: .7 }, n: '#ffedb0', s: '#c08a60' },
  hule: { f: '#845234>#7c4226', lys: { g: 5, s: .8 }, n: '#ffdca0', s: '#9a7ab0' },
  lugar: { f: '#885833>#2e5a78 #3d6989>#2f6f94', lys: { g: 2, x: -.1, y: .15, s: .5 }, n: '#ffe8b8', s: '#70a0d0' },
  vrak: { f: '#515444>#28585e', lys: { g: 4, s: .8 }, n: '#c8fff0', s: '#50a0b0' },
  skjell: { f: '#f0c7a7>#f0a08a #f19384>#f08074', lys: { g: 2, s: .8 }, n: '#fff0d8', s: '#d088c0' },
  hval: { lys: { g: 2, y: .2, s: .7 }, n: '#ffd8b8', s: '#b060a0' },
  fyr: { f: '#608c9b>#2f7a94 #eaddc4>#74b8cc', lys: { g: 1, x: .1, y: .1, s: .6 }, n: '#fff2d0', s: '#70a8d8' },
  knottehull: { lys: { g: 3, s: .85 }, n: '#ffd9a0', s: '#7a5ac0' },
  paerestue: { lys: { g: 3, s: .8 }, n: '#ffe2a8', s: '#8068c8' },
  hylle: { f: '#8c8791>#3d7f70 #b58758>#6a5a34 #d5b480>#7cc0a4', lys: { g: 3, s: .9 }, n: '#fff6d8', s: '#70b0a8' },
  skuff: { f: '#8c8791>#b4622e #d5b480>#eaa04c #875833>#8a4a26', lys: { g: 5, s: .8 }, n: '#fff0d0', s: '#c08070' },
  post: { f: '#885935>#b87828 #dda548>#e8b23c', lys: { g: 1, x: .1, y: .12, s: .6 }, n: '#fff4d0', s: '#b090a0' },
  radio: { f: '#805032>#2a4a78 #537098>#3a68a8', lys: { g: 3, s: .75 }, n: '#ffe2b0', s: '#7090e0' },
  klokke: { f: '#837894>#5b4896 #b3a3c3>#957cc8', lys: { g: 2, x: .15, y: .15, s: .75 }, n: '#ffe8d0', s: '#8080e0' },
  bakeri: { f: '#eee1ca>#f4b4ac #c68857>#cc5c60 #e29aa2>#f08c9c', lys: { g: 1, x: .05, y: .1, s: .6 }, n: '#fff0d8', s: '#d080b0' },
  teater: { f: '#935534>#5c1c2a #7d2131>#8c1f30', lys: { g: 2, x: 0, y: .05, s: .62, k: 1.5, a: .4 }, n: '#fff0d0', s: '#904080' },
  hytte: { f: '#99623b>#8c5426', lys: { g: 1, x: .1, y: .1, s: .5 }, n: '#fff0d0', s: '#7088c0' },
  bjorn: { f: '#97613a>#4c5a8c', lys: { g: 5, x: -.05, s: .8 }, n: '#ffd8a0', s: '#7080d0' },
  isen: { f: '#b7dbf3>#94bfe4 #73abe0>#4d86cc', lys: { g: 4, s: .9 }, n: '#ffe6c0', s: '#5a86e8' },
  bane: { f: '#dddfee>#b9c3e2 #acbce7>#7a90d0', h: ['#2f4a86', '#f0a878'], lys: { g: 4, x: .05, y: .1, s: 1.05, k: 1.35, a: .6 }, n: '#ffd8a0', s: '#5a78d0' },
  vidde: { f: '#dddfef>#b4a8d4 #abbce6>#7a74b8', h: ['#352a6a', '#f08a8a'], lys: { g: 0, s: 1.1, k: 1.3, a: .6 }, n: '#ffc0a0', s: '#5a5ac0' },
  vannet: { f: '#dce0ef>#a9c4dc #abbce6>#6a94bc', h: ['#1f4a6a', '#f2c890'], lys: { g: 3, s: 1.1, k: 1.35, a: .6 }, n: '#ffe0a8', s: '#4a80c0' },
  bakke: { f: '#dedfee>#b2c4e8 #abbce6>#6f88cc', h: ['#26407a', '#ffd08a'], lys: { g: 4, x: -.1, y: .1, s: 1.1, k: 1.4, a: .58 }, n: '#ffe09a', s: '#4a6cd0' },
  obs: { lys: { g: 2, x: .1, y: .2, s: .7, k: 1.2 }, n: '#dfe8ff', s: '#7070d0' },
  krystall: { lys: { g: 4, s: .8 }, n: '#e0e0ff', s: '#9070e0' },
  sjakt: { f: '#6b5a68>#a06a28', lys: { g: 5, s: .8 }, n: '#fff0c0', s: '#a07060' },
  elv: { f: '#6c5966>#2c5c8a', lys: { g: 4, s: .9 }, n: '#ffe0b0', s: '#6090e0' },
  dyp: { f: '#6d5a68>#50409a', lys: { g: 2, y: .2, s: .7 }, n: '#ffd8b8', s: '#7060e0' },
  kloakk: { f: '#566664>#38805a', lys: { g: 3, s: .7 }, n: '#f0ffc0', s: '#50a090' },
  dynamo: { f: '#6e5e6b>#34708e', lys: { g: 3, s: .9 }, n: '#fff0a8', s: '#60a0d0' },
  smie: { f: '#685867>#842c28', lys: { g: 5, s: .8 }, n: '#ffd090', s: '#a04070' },
  film: { lys: { g: 2, s: .7 }, n: '#fff4e0', s: '#6060b8' },
  kulisse: { lys: { g: 5, s: .8 }, n: '#ffe8c0', s: '#6a68b0' },
  skisse: { lys: { g: 1, x: 0, y: .1, s: .7 }, n: '#fffaf0', s: '#a8a8c0' },
  lys: { n: '#ffe0b8', s: '#6a50b0' },
  opptak: { f: '#8c8791>#3c1a28 #d4b37f>#642434 #b68758>#50202c' },
  bord: { f: '#8c8791>#3c6048 #d4b37e>#78a05c #bc8651>#8a6a34', lys: { g: 2, s: .75 }, n: '#fff2c8', s: '#80a080' },
  bak: { lys: { g: 2, s: .6, k: 1.3 }, n: '#ffe8c0', s: '#8060b0' },
  dor: { f: '#cdd5e3>#8aa0d0 #f2f0ed>#d4dcf0', lys: { g: 5, s: 1 }, n: '#fff4e0', s: '#90a8e8' },
  trapp: { f: '#cdd4e3>#6f97b8 #f2f1ed>#bfd4e6', lys: { g: 1, y: .1, s: .8 }, n: '#fff4e0', s: '#90b8e0' },
  speil: { h: ['#00323e', '#00222c'], f: '#ced5e3>#5f9fa6 #f2f2f0>#b2d6d4', lys: { g: 2, s: .8 }, n: '#fff4e0', s: '#80c0d0' },
  galleri: { f: '#cdd4e2>#c07c8c #f2f1ef>#e8c4c0', lys: { g: 3, s: 1 }, n: '#fff4e0', s: '#c090c0' },
  glasur: { lys: { g: 5, s: 1 }, n: '#ffffff', s: '#90b0f0' },
  spise: { h: ['#1a0440', '#10022a'], f: '#cdd4e2>#9478c0 #f2f1ee>#d2c6e8', lys: { g: 1, y: .1, s: .75 }, n: '#fff4e0', s: '#a898e0' },
  vask: { lys: { g: 1, x: .1, y: .1, s: .6 }, n: '#fff8e8', s: '#80c0e0' },
  ovn: { f: '#b8583f>#4a1424 #a04a36>#3a0e1c #c4664a>#581a2c #a8503a>#1c0710 #8a3f34>#1c0710 #7a4038>#33101e #6a3630>#280c18 #8a4a3e>#3e1626 #f2f0ed>#3a1020', h: ['#0a0206', '#3a0a14'], lys: { g: 2, x: 0, y: .16, s: .42, k: 1.75, a: .34 }, n: '#e6eeff', s: '#5a2040' },
  badstu: { f: '#b8583f>#c07a3c #a04a36>#a8642c #c4664a>#d29048 #a8503a>#6a3c1c #8a3f34>#6a3c1c #7a4038>#a86a34 #6a3630>#8e5628 #8a4a3e>#ba7c40', h: ['#5a2a14', '#e8a050'], lys: { g: 1, x: 0, y: .12, s: .8, k: 1.2, a: .62 }, n: '#ffe0a8', s: '#c08060' },
  gate: { f: '#817598>#5c58a4 #bf8788>#c06a80', n: '#ffc890', s: '#7070d0' }, tak: { f: '#7e7397>#50549c', n: '#ffc890', s: '#7070d0' }, marked: { f: '#7f7496>#6c54a0', n: '#ffd098', s: '#8070d0' },
};
K.kunst = n => K.KUNST[n === 'ovn' && S.fl && S.fl.ferdig2 ? 'badstu' : n];
K.farge2 = function (navn, d, losdel) {
  const k = K.kunst(navn); if (!k || !k.f || losdel && k.bare) return; const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), M = k.f.split(' ').map(q => { const [a, b] = q.split('>'); const A = rgb(a), B = rgb(b); return { A, B, k: Math.min(1.25, Math.max(.55, (B[0] + B[1] + B[2]) / (A[0] + A[1] + A[2]))) }; }), C = d.C, r0 = losdel ? 16 : 26, r1 = losdel ? 26 : 46;
  for (let i = 0; i < C.length; i += 4) { let best = null, bd = 1e9; for (const m of M) { const e = Math.max(Math.abs(C[i] - m.A[0]), Math.abs(C[i + 1] - m.A[1]), Math.abs(C[i + 2] - m.A[2])); if (e < bd) { bd = e; best = m; } } if (bd > r1) continue; const w = bd < r0 ? 1 : 1 - (bd - r0) / (r1 - r0); for (let c = 0; c < 3; c++) { const v = best.B[c] + (C[i + c] - best.A[c]) * best.k; C[i + c] = Math.max(0, Math.min(255, C[i + c] + (v - C[i + c]) * w)); } }
};
// What the hand did to each place: [floor, walls, how hard, the house of porcelain]. 1 the tips of the fingers, 2 a fork, 3 a knife, 4 a wet thumb, 5 pinched. The numbers are the ones in motor.js
{
  const R = {}, sett = (navn, ...v) => navn.split(' ').forEach(n => { R[n] = v; });
  sett('bane vidde bakke topp', 1, 1, 1); sett('isen', 1, 4, .9); sett('vannet', 4, 1, .9); sett('hytte', 2, 2, .9); sett('obs', 2, 3, .9); sett('klokke bjorn', 3, 3, 1);
  sett('stasjon glenne sopp stubb myr krok bro tre', 5, 2, .8); sett('mose', 5, 5, .8); sett('hule', 5, 3, .9); sett('kai skip lugar vrak', 2, 2, .9); sett('fyr', 2, 4, .9); sett('bunn', 1, 4, .9); sett('tang skjell hval', 4, 4, .8);
  sett('gate marked', 3, 4, 1); sett('bakeri vask', 3, 4, .85); sett('post tak radio teater', 2, 4, .8); sett('kloakk dynamo smie sjakt krystall gang', 3, 3, 1); sett('elv dyp', 4, 3, .9); sett('rot', 5, 2, .9); sett('lager vogn', 2, 3, .9);
  sett('kulisse skuff hylle', 2, 2, .85); sett('bord lys film', 2, 4, .8); sett('rom tut kupe', 2, 4, .75); sett('torg dam', 5, 4, .7); sett('ovn', 3, 3, .9); sett('badstu', 2, 2, .9); sett('trapp hage galleri spise speil dor glasur', 0, 0, .8, 1);
// what the floor has been through: 1 a thumb (only where somebody made something by hand), 2 a cart, 3 a rolling pin, 5 a crack. Everywhere else, boots
const SPOR_ = { rom: 1, ovn: 1, slutt: 1, tittel: 1, skisse: 1, krok: 1, knottehull: 1, hylle: 1, frimerke: 1, film: 1, film1: 1, film2: 1, film3: 1, torg: 2, gate: 2, vogn: 2, tron: 2, smie: 2, lager: 2, bane: 2, marked: 2, kulisse: 2, stasjon: 2, kupe: 2, skip: 2, lugar: 2, radio: 2, dynamo: 2, trapp: 3, galleri: 3, bakke: 3, gang: 3, klokke: 3, hage: 3, skjell: 3, speil: 3, glenne: 3, sjakt: 3, tak: 3, spise: 3, teater: 3, teppe: 3, glasur: 3, kloakk: 5, rot: 5, bunn: 5, elv: 5, krystall: 5, hule: 5, obs: 5, fyr: 5, arkiv: 5, heis: 5, myr: 5, taarn: 5, tre: 5, topp: 5, dyp: 5, kai: 5 };
  const T_ = { smie: [3.1, -3.4, .4, 1.2], dynamo: 0, lager: [-3.4, -1.5, .3, .9], kloakk: 0, skisse: 0, bord: 0, kupe: 0, topp: 0, hval: 0, kai: 0, elv: 0, skip: [2.2, -1.2, .5, 1.3], tron: [-2.4, -1.7, -.4, 1.5], trapp: [2.2, -2.3, .12, .9], ovn: [2.6, -1.5, .3, 1.3] }, tall = n => { let h = 7; for (const c of n) h = (h * 31 + c.charCodeAt(0)) % 9973; return h; };
  K.RELIEFF = R; K.TOMMEL = T_;
  K.relieff = s => { const n = s.name === 'ovn' && S.fl && S.fl.ferdig2 ? 'badstu' : s.name, q = R[n] || [0, 0, 0, 0], h = tall(n), t = T_[n] === 0 ? [0, 0, 0, 0] : T_[n] || [(h % 41) / 10 - 2, -1.15 - (h % 7) * .11, (h % 13) / 13 * 2 - 1, 1.35 + (h % 5) * .08]; K.u.uRe.value.set(q[0], q[1], q[2], q[3] || 0); K.u.uTo.value.set(...t); K.u.uTy.value = SPOR_[n] || 4; };
}
