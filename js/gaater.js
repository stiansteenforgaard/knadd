// KNADD: the puzzles seen up close.
'use strict';
const Gaate = K.gaate = {};
K.px = a => K.skjerm(a[0], a[1], a[2] || 0);

// ---------------------------------------------------------------- the pump: turn the pipes until the water gets through
// Directions: 0 right, 1 up, 2 left, 3 down. A quarter turn goes one step up.
const ENDS = { rett: [0, 2], bue: [0, 1], te: [0, 2, 1] };
const ROR = [ // kind, solved turn (or -1 for a piece that does not matter)
  ['rett', 0], ['bue', 2], ['bue', 3], ['rett', 0], ['bue', 2], ['bue', -1],
  ['bue', -1], ['rett', 1], ['rett', 1], ['bue', -1], ['te', 1], ['rett', -1],
  ['te', -1], ['bue', 0], ['te', 0], ['bue', 3], ['bue', 1], ['bue', -1],
  ['bue', -1], ['rett', -1], ['te', -1], ['bue', 0], ['rett', 0], ['rett', 0]];
// The way the water has to go, and which openings each piece on it needs.
const RORVEI = [[0, 0, 2], [1, 2, 3], [7, 1, 3], [13, 0, 1], [14, 1, 2], [8, 1, 3], [2, 0, 3], [3, 0, 2], [4, 2, 3], [10, 1, 3], [16, 1, 2], [15, 0, 3], [21, 0, 1], [22, 0, 2], [23, 0, 2]];
Gaate.ror = {
  music: 'gaate',
  open(N, s) {
    const C = 1.18, kull = {}, pipe = (kind, wet) => {
      const k = K.klump('#d98a5a'), h = C / 2 - .01, r = wet ? .235 : .21, col = wet ? ['#2fb7d6', { ru: .2, pr: .5, em: .10, sp: .8 }] : ['#d98a5a', { ru: .45 }]; k.f(...col); if (kind === 'bue') k.ror([[-0 + h, 0, 0], [h * .5, -.02, .02], [h * .14, -.03, h * .14], [.02, -.02, h * .5], [0, 0, h]], r); else { k.ror([[-h, 0, 0], [0, -.03, 0], [h, 0, 0]], r); if (kind === 'te') k.ror([[0, -.02, 0], [0, 0, h]], r); }
      k.gull(); for (const d of ENDS[kind]) { const a = d * Math.PI / 2, x = Math.cos(a), z = Math.sin(a); k.ror([[x * h * .76, 0, z * h * .76], [x * h * .98, 0, z * h * .98]], r * 1.2, { rett: true }); } return k;
    }; for (const k in ENDS) kull[k] = [pipe(k, false), pipe(k, true)];
    const sv = S.fl.ror; const G = N.G = ROR.map(([k, r], i) => { const n = k === 'rett' ? 2 : 4; let t = sv ? sv[i] : r < 0 ? Math.floor(Math.random() * n) : (r + 1 + Math.floor(Math.random() * (n - 1))) % n; const f = new T.Group(); f.position.set(((i % 6) - 2.5) * C, 0, (1.5 - Math.floor(i / 6)) * C); f.v = kull[k].map(q => q.mesh(f)); Object.assign(f, { i, kind: k, r: t, n, a: t }); f.rotation.y = -t * Math.PI / 2; s.g.add(f); return f; });
    const ends = f => ENDS[f.kind].map(d => (d + f.r) % 4), DX = [1, 0, -1, 0], DY = [0, -1, 0, 1]; let wetN = 0;
    N.flow = quiet => {
      const wet = new Set(); const q = []; if (ends(G[0]).includes(2)) { wet.add(0); q.push(0); }
      while (q.length) { const i = q.pop(), x = i % 6, y = Math.floor(i / 6); for (const d of ends(G[i])) { const a = x + DX[d], b = y + DY[d]; if (a < 0 || b < 0 || a > 5 || b > 3) continue; const j = b * 6 + a; if (!wet.has(j) && ends(G[j]).includes((d + 2) % 4)) { wet.add(j); q.push(j); } } }
      G.forEach((f, i) => { f.v[0].visible = !wet.has(i); f.v[1].visible = wet.has(i); }); if (!quiet && wet.size > wetN) Lyd.fx('drypp', .8); wetN = wet.size; return wet.has(23) && ends(G[23]).includes(0);
    };
    N.solved = N.flow(true); const paa = f => K.skjerm(f.position.x, 0, f.position.z);
    N.tap = async p => {
      if (N.closed || N.solved) return; const f = G.find(f => { const q = paa(f); return Math.abs(q.x - p.x) < C / 2 * q.s && Math.abs(q.y - p.y) < C / 2 * q.s; }); if (!f || f.turning) return; f.turning = true; Lyd.fx('ror', .8); f.a++; const a0 = f.rotation.y; await K.smooth(.16, t => { f.rotation.y = lerp(a0, -f.a * Math.PI / 2, t); }); f.r = (f.r + 1) % f.n; f.turning = false; const ok = N.flow(); S.fl.ror = G.map(g => g.r); K.save();
      if (ok && !N.solved) { N.solved = true; K.run(N.ferdig); }
    };
    N.ferdig = async () => { await K.wait(.4); s.show('nal1'); Lyd.fx('vann'); Lyd.fx('seier', .8); for (let k = 0; k < 10; k++) { K.shake(3); await K.wait(.12); } await K.dottSay('Nå renner det!', { v: 'd_jaa', fig: null }); N.close(true); };
    N.paere = 'ror0'; N.hint = async () => { const w = RORVEI.find(([j, a, b]) => !ends(G[j]).includes(a) || !ends(G[j]).includes(b)), t = w ? w[0] : 0; const q = paa(G[t]); UI.point(q.x, q.y); await K.dottSay('Følg vannet fra den lilla tanken. Dette røret ligger feil vei.', { fig: null }); };
  },
  start: async N => { if (N.solved) return N.ferdig(); if (!S.fl.rorsett) { S.fl.rorsett = 1; await K.dottSay('Rørene ligger hulter til bulter. Jeg må vri dem på plass, fra tanken til krana.', { fig: null }); } },
};

// ---------------------------------------------------------------- the wall that cannot sleep
const NABO = [...Array(9)].map((_, i) => [i, ...[[1, 0], [-1, 0], [0, 1], [0, -1]].map(([a, b]) => [i % 3 + a, Math.floor(i / 3) + b]).filter(([a, b]) => a >= 0 && b >= 0 && a < 3 && b < 3).map(([a, b]) => b * 3 + a)]);
Gaate.fjesLos = sov => { let best = null; for (let m = 0; m < 512; m++) { const s = [...sov]; let n = 0; for (let i = 0; i < 9; i++) if (m >> i & 1) { n++; NABO[i].forEach(j => s[j] = !s[j]); } if (s.every(Boolean) && (!best || n < best.length)) best = [...Array(9).keys()].filter(i => m >> i & 1); } return best; };
Gaate.fjes = {
  music: 'gaate',
  open(N, s) {
    const sov = N.sov = (S.fl.fjessov || Array(9).fill(0)).map(Boolean), half = Array(9).fill(0), look = Array(9).fill(0); let t = 0, sn = 0;
    N.step = () => { t++; for (let i = 0; i < 9; i++) { for (const k of ['se', 'halv', 'sov', 'sno']) s.on.delete(k + i); if (half[i] > 0) { half[i]--; s.on.add('halv' + i); } else if (sov[i]) s.on.add((Math.floor((t + i * 5) / 11) % 2 ? 'sno' : 'sov') + i); else { if (look[i] > 0) look[i]--; else if (Math.random() < .012) look[i] = 14; if (look[i] > 0) s.on.add('se' + i); } } if (sov.some(Boolean) && ++sn % 26 === 0) Lyd.fx('snork' + Math.floor(Math.random() * 3), .16 + .04 * sov.filter(Boolean).length, .1); };
    N.step();
    N.tap = p => {
      if (N.closed || N.solved) return; let b = -1, bd = 1.05; for (let i = 0; i < 9; i++) { const q = K.px(s.mark('f' + i)), d = Math.hypot(q.x - p.x, q.y - p.y) / q.s; if (d < bd) { bd = d; b = i; } } if (b < 0) return; Lyd.fx('pop', .7);
      NABO[b].forEach((j, k) => { sov[j] = !sov[j]; half[j] = 1 + k % 2; if (!sov[j] && k < 3) Lyd.play('v_f_' + j, { bus: 'v', vol: .65, when: k * .13 }); }); if (sov.some(Boolean)) Lyd.fx('snork' + b % 3, .3); S.fl.fjessov = sov.map(Number); K.save();
      if (sov.every(Boolean)) { N.solved = true; K.run(N.ferdig); }
    };
    N.ferdig = async () => { N.solved = true; await K.wait(1.2); Lyd.fx('seier', .7); await K.wait(1.1); await K.say(null, null, 'Ni ansikter snorker i takt.', { min: 2.2 }); N.close(true); }; N.loest = () => sov.every(Boolean);  // somebody may have closed the game in the very second they fell asleep
    N.paere = 'fjes'; N.hint = async () => { const l = Gaate.fjesLos(sov); if (l && l.length) { const q = K.px(s.mark('f' + l[0])); UI.point(q.x, q.y); } await K.dottSay(sov.some(Boolean) ? 'Den der, tror jeg. Alle ni må sove samtidig.' : 'Hver gang jeg klapper én, merker naboene det. Jeg begynner i et hjørne.', { fig: null }); };
  },
  start: async N => { if (N.loest()) return N.ferdig(); if (!S.fl.fjessett) { S.fl.fjessett = 1; await K.say('Ansiktene', 'f_2', 'Hysj! Vi prøver å sove.'); await K.say('Ansiktene', 'f_7', 'Men når én sovner, merker naboene det. Da er det gjort.'); await K.dottSay('Jeg kan klappe dem på nesa. Kanskje det hjelper.', { fig: null }); } },
};

// ---------------------------------------------------------------- the lift with a password
const KNAPP = ['maane', 'sol', 'tre', 'hus', 'hand', 'oye', 'fisk', 'spiral'], KODE = ['sol', 'fisk', 'hus', 'spiral', 'hand'];
Gaate.heis = {
  music: 'gaate',
  open(N, s) {
    let inn = [], press = -1, pt = 0; const talk = n => { N.mouth = n; };
    N.step = () => { if (press >= 0 && --pt <= 0) { s.on.delete('pa' + press); press = -1; } if (N.mouth > 0) { N.mouth--; s.show('munn1', K.tick % 4 < 2); } else s.show('munn1', false); };
    N.say = async (v, t) => { talk(Math.round((K.man.dur['v_' + v] || 1) * 12)); await K.say('Baron Kjevle', v, t); N.mouth = 0; };
    N.tap = p => {
      if (N.closed || N.solved) return; const i = KNAPP.findIndex((_, k) => { const q = K.px(s.mark('k' + k)); return Math.hypot(q.x - p.x, q.y - p.y) < .74 * q.s; }); if (i < 0) { const q = K.px([2.35, 0, 1.42]); if (Math.hypot(q.x - p.x, q.y - p.y) < 1.05 * q.s) K.run(() => N.say('k_s2', 'Ikke ta på barten.')); return; }
      if (press >= 0) s.on.delete('pa' + press); press = i; pt = 3; s.on.add('pa' + i); Lyd.fx('knapp'); s.on.add('lys' + inn.length); inn.push(KNAPP[i]); if (inn.length < 5) return;
      const ok = inn.every((k, j) => k === KODE[j]);
      K.run(async () => {
        await K.wait(.45);
        if (ok) { N.solved = true; Lyd.fx('lys'); for (let q = 0; q < 3; q++) { for (let j = 0; j < 5; j++) s.on.delete('lys' + j); await K.wait(.17); for (let j = 0; j < 5; j++) s.on.add('lys' + j); await K.wait(.17); } await N.say('k_oi', 'Hva? Hvem har fortalt deg det?'); N.close(true); }
        else { for (let j = 0; j < 5; j++) { s.on.delete('lys' + j); s.on.add('feil' + j); } Lyd.fx('feil'); await K.wait(.5); await N.say('k_le', pick(['Ha ha! Feil, og rund attpåtil!', 'Nei! Prøv igjen, kule.', 'Helt feil. Nå koser jeg meg.'])); for (let j = 0; j < 5; j++) s.on.delete('feil' + j); inn = []; }
      });
    };
    N.paere = 'heis'; N.hint = async () => { const n = [0, 1, 2, 3, 4].filter(q => S.fl['sy' + q]).length; if (n < 5) return K.dottSay('Fem tegn, i riktig rekkefølge. I arkivet står det søyler med tegn og prikker på.', { fig: null }); const k = KNAPP.indexOf(KODE[inn.length] || KODE[0]), q = K.px(s.mark('k' + k)); UI.point(q.x, q.y); await K.dottSay('Én prikk først, så to, og så videre. Nå er det denne.', { fig: null }); };
  },
  start: async N => { if (!S.fl.heissett) { S.fl.heissett = 1; await N.say('k_s1', 'Stopp! Hva er koden? Fem tegn. Jeg har skrevet den opp på et lurt sted.'); } },
};

// ---------------------------------------------------------------- the rug
Gaate.teppe = {
  open(N, s) {
    let blink = 0; N.awake = false;
    N.step = () => { if (N.awake) { blink++; s.show('vaken', !(blink % 34 === 0 || blink % 34 === 1)); } };
    N.tap = p => {
      if (N.closed || N.solved) return; const f = K.px(s.mark('ansikt')), h = K.px(s.mark('tommel')); const onHand = Math.hypot(h.x - p.x, h.y - p.y) < .85 * h.s, onFace = Math.hypot(f.x - p.x, f.y - p.y) < 1.1 * f.s;
      if (K.has('tommel') && (onHand || onFace)) { N.solved = true; return K.run(async () => { UI.take('tommel'); s.show('tommel'); Lyd.fx('klem0'); Lyd.fx('plukk', .7); await K.wait(.9); N.awake = true; s.show('vaken'); Lyd.fx('pop'); await K.wait(1.2); await K.dottSay('Den passer. Den har visst vært her før.', { fig: null, v: 'd_aha' }); N.close(true); }); }
      if (onHand) return K.run(() => K.dottSay('Denne hånda mangler tommelen. Den andre har sin.', { fig: null, v: 'd_hmm' }).then(() => K.fl('hand', 1)));
      if (onFace) return K.run(async () => { Lyd.fx('pop'); N.awake = true; blink = 1; s.show('vaken'); await K.wait(1.1); await K.dottSay(S.fl.teppe2 ? 'Han sier ingenting. Han er ganske flat.' : 'Oi! Teppet ser på meg.', { fig: null, v: 'd_oi' }); S.fl.teppe2 = 1; await K.wait(.4); N.awake = false; s.show('vaken', false); Lyd.fx('klem1', .5); });
      Lyd.fx('klem' + Math.floor(Math.random() * 3), .6);
    };
    N.hint = async () => { const h = K.px(s.mark('tommel')); UI.point(h.x, h.y); await K.dottSay(K.has('tommel') ? 'Tommelen skal på hånda.' : 'Det er noe som mangler på den ene hånda.', { fig: null }); };
  },
};

// ---------------------------------------------------------------- Tut's choir: hear it, then play it back
const SANG = [[0, 2, 2], [0, 2, 2, 3, 4], [4, 3, 2, 1, 0]];
Gaate.kor = async function (s, tut) {
  let round = S.fl.kor || 0, ready = false, pos = 0, over; const end = new Promise(ok => over = ok); const mouth = Array(5).fill(0); const N = K.near = { closed: false, close: v => { if (!N.closed) { N.closed = true; over(v); } } }; UI.mode('naer'); K.cam.follow = null; K.cam.tx = K.kol(1012); K.cam.ty = .5; K.cam.tyaw = 0;
  const sing = h => { mouth[h] = 5; Lyd.play('s_h' + h, { vol: 1 }); };
  N.step = () => { for (let h = 0; h < 5; h++) { s.on.delete(`h${h}_1`); s.on.delete(`h${h}_2`); if (mouth[h] > 0) { mouth[h]--; s.on.add(`h${h}_${mouth[h] === 4 || mouth[h] === 0 ? 1 : 2}`); } } };
  const playIt = async () => { ready = false; tut.set('tut_dirigere'); await K.wait(.4); for (const h of SANG[round]) { if (N.closed) break; sing(h); await K.wait(.62); } tut.set('tut_idle'); pos = 0; ready = true; };
  N.paere = 'tutsang'; N.hint = async () => { const h = SANG[round][pos] ?? SANG[round][0]; const m = s.mark('h' + h), q = K.px(m); await playIt(); UI.point(q.x, q.y - 20); };
  N.tap = async p => {
    if (!ready || N.closed) return; let b = -1, bd = .85; for (let h = 0; h < 5; h++) { const q = K.px(s.mark('h' + h)), d = Math.hypot(q.x - p.x, (q.y - p.y) * .72) / q.s; if (d < bd) { bd = d; b = h; } } if (b < 0) { if (K.figTreff(tut, p.x, p.y, 1.2)) K.run(playIt); return; }
    sing(b); if (b !== SANG[round][pos]) { ready = false; return K.run(async () => { await K.wait(.35); Lyd.fx('feil', .7); await K.wait(.5); await K.say('Tut', 's_tut5', pick(['Det der var en annen sang.', 'Nesten. En av tonene tilhører naboen.', 'Å nei. Hør en gang til.']), { anim: 'tut_snakk', fig: tut }); await playIt(); }); }
    if (++pos < SANG[round].length) return; ready = false; round++; S.fl.kor = round; K.save();
    K.run(async () => { await K.wait(.7); Lyd.fx('lys', .8); if (round < SANG.length) { await K.say('Tut', 's_tut3', round === 1 ? 'Ja! Så litt til.' : 'Nydelig. Nå kommer svaret.', { anim: 'tut_snakk', fig: tut }); await playIt(); } else { N.close(true); } });
  };
  K.busy = false; K.run(playIt); const v = await end; while (K.busy) await K.wait(.1); K.busy = true; K.near = null; for (let h = 0; h < 5; h++) for (const k of [1, 2, 3]) s.on.delete(`h${h}_${k}`); UI.mode('spill'); K.cam.tx = K.cam.ty = null; K.cam.follow = K.dott; tut.set('tut_idle'); return v;
};
