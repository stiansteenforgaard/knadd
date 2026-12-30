// KNADD: what the oven has done to a country while Dott was away. The ground goes pale, the first room says so once, and one of the people there stands still.
'use strict';
const LANDROM = { 1: 'glenne hule krok sopp stubb bro tre myr mose', 2: 'kai fyr skip lugar bunn tang skjell vrak hval', 3: 'gate marked bakeri vask kloakk post tak radio teater', 4: 'bane vidde hytte isen vannet klokke obs bakke topp', 5: 'sjakt vogn smie krystall rot elv lager dynamo gang dyp' };
const ROMLAND = {}; for (const k in LANDROM) for (const n of LANDROM[k].split(' ')) ROMLAND[n] = +k;
// A country is spared until the player has been somewhere else and come back
const herdet = n => { const f = S.fl, k = ROMLAND[n]; return !!k && !f.ferdig2 && !!f['t' + k] && f.sist !== k && toner() >= 2; };
K.herdet = herdet;
{ const gml = K.stiv; K.stiv = n => herdet(n) ? [0, 0, .2, .3, .42, .55, .7][toner()] * (ROMLAND[n] === 4 ? .35 : /^(mose|hval|teater|topp|dyp)$/.test(n) ? .4 : 1) : gml(n); }
{ const gml = K.tone; K.tone = async function (i, ...a) { S.fl.sist = i; return gml.call(this, i, ...a); }; }
// The first room you come to
const KOMST = {
  glenne: ['Bjørkene klirrer. Vinden har fått et nytt instrument som den ikke kan spille på.'],
  kai: ['Bølgene er blitt hvite i kanten. De skvulper ikke lenger. De klinker.'],
  gate: ['Noen av vinduene henger ikke skeivt lenger. Det er det verste jeg har sett.'],
  bane: ['Snøen knirket sist jeg var her. Nå høres den ut som en tallerken.'],
  sjakt: ['Det drypper ennå. Men dråpene går i stykker når de lander.'],
};
// Who stands still, in which pose, what is seen the first time, what comes from a poke, and what they say when they are clay again
const STILLE = {
  stubb: { n: 'kvast', b: 4, inn: ['kvist: Kvast svarer ikke. Det har aldri skjedd før.', 'kvist: Vi kranglet om hvem av oss som er eldst. Kvast sa «jeg», og så sa det klirr.', 'kvist: Så nå har Kvast fått siste ordet. Det er en forferdelig måte å vinne på.', 'Jeg skal skynde meg.', 'kvist: Jeg feier så lenge. Jeg er dårlig på det, men her skal det ikke stå stille.'],
    ta: ['Busten til Kvast sier pling når jeg drar i den.', 'Kvast er kald helt inn. Jeg varmer én kvist med hånda. Den blir kald igjen.'], etter: ['kvast: Jeg hørte alt! Du feier som en pinne.', 'kvist: Jeg er en pinne.', 'kvast: Der ja. Nå er alt som det skal være.'],
    andre: { kvist: ['kvist: Jeg sa noe dumt med vilje i går. Ingen sa imot.', 'kvist: Hver kveld sier jeg god natt to ganger. Én for meg, og én med Kvasts stemme.'] } },
  skjell: { n: 'skall', b: 3, inn: ['Frøken Skall? Er butikken åpen?', 'Hånda er strakt fram, som om hun skal gi meg noe tilbake.', 'Fiskene har lagt småstein foran disken. De har stilt seg i kø.', 'Køen går ikke framover, men ingen vil ut av den.'],
    ta: ['Hun er blank og kald. Nå er det ingen som sier at jeg ikke må puste på varene.', 'Jeg legger øret mot henne. Det suser. Det er ikke havet, det er en ovn.'], etter: ['skall: Hvem har lagt stein på disken min?', 'Fiskene. De ventet på deg.', 'skall: Alle sammen? Da skal hver stein ha silkepapir. Det fine.'] },
  bakeri: { n: 'gjaer', b: 4, inn: ['Gjær? Du som aldri står stille?', 'Skjeen peker rett opp. Gjær også.', 'Men deigen på benken hever ennå. Ingen har sagt til den at den skal slutte.'],
    ta: ['Gjær lukter fortsatt av boller. Bare svakere, som fra et vindu man har gått forbi.', 'Jeg legger øret inntil. Langt der inne sier det blopp.'], etter: ['gjaer: Hvem har passet deigen?', 'Den passet seg selv.', 'gjaer: Da er den ferdig utlært. Jeg må finne et forkle til den.'] },
  obs: { n: 'kikk', b: 4, inn: ['Kikk? Hvor langt har du kommet?', 'Ikke engang et hysj.', 'Kikk har stoppet midt i et tall. Det ligger en stjerne igjen i kikkerten som ingen har telt.', 'Den kan jeg ta. Fem tusen og én.'],
    ta: ['Fem tusen og to. Fem tusen og tre. Jeg holder plassen din.', 'Øyet til Kikk er hvitt helt inn. Hele himmelen speiler seg i det.'], etter: ['kikk: Hysj! Jeg var på … Hvor var jeg?', 'Fem tusen og tre.', 'kikk: Du telte for meg. Hele tida.', 'kikk: Nå må jeg pusse glasset. Det har kommet noe i det.'] },
  smie: { n: 'ambolt', b: 5, inn: ['Her pleier det å si klang.', 'Ambolt holdt på å si det. Munnen har formen klar.', 'Jeg venter litt. Kanskje den bare er forsinket.', 'Klang. Unnskyld. Det bare kom.'],
    ta: ['Jeg banker på. Nå vet Ambolt i hvert fall at jeg er hjemme.', 'Det sier klirr. Ambolt ville skammet seg over den lyden.'], etter: ['ambolt: KLANG! Der kom den. Den har sittet fast i halsen lenge.', 'Velkommen tilbake.', 'ambolt: Hvem sa klang mens jeg var borte?', 'Det bare kom.'] },
};
// small wordless things that show how long it has been: stones on a counter, and dough that has not been told to stop
const HTEGN = {
  skjell(s) { const a = s.folk.skall, k = K.klump(); for (let i = 0; i < 7; i++) k.f(['#d8c8a8', '#8fa3a8', 'rosa', 'krem', 'turkis', '#c8a07a', 'gul'][i], { ru: .5 }).kule(a.x - .75 + (i % 4) * .33 + (i > 3 ? .12 : 0), a.y - 1.15 - (i > 3 ? .28 : 0), .1, .13, .11, .1); k.mesh(K.dyn); },
  bakeri(s) { const a = s.folk.gjaer, n = S.fl.deig = (S.fl.deig || 0) + 1, m = K.klump('krem', { ru: .8, pr: .9 }).kule(0, 0, .34, .62, .5, .42).kule(.34, -.1, .22, .36, .34, .28).kule(-.36, -.06, .2, .34, .36, .26).mesh(K.dyn), st = Math.min(1.7, .8 + n * .18); m.position.set(a.x - 1.55, a.y - .75, s.gulv(a.x - 1.55, a.y - .75)); s.deig = [m, st]; m.scale.setScalar(st); },
};
for (const n in STILLE) {
  const Q = STILLE[n], D = SC[n], en = D.enter, ar = D.arrive, st = D.step, mu = D.music, sn = D.snakk[Q.n];
  D.enter = async function (s, from) {
    en && await en.call(this, s, from); if (!herdet(n)) return; const f = s.folk[Q.n], c = Q.n + '_vane'; if (K.man.fig[c]) { await K.loadClips([c]); f.set(c); } f.f = Q.b; f.stepn = 1e9; f.stiv = true; f.tint = HVIT; f.hvit = 1; if (HTEGN[n]) HTEGN[n](s);
  };
  D.music = () => herdet(n) ? null : hv(mu);
  D.step = function (s) { st && st.call(this, s); if (s.deig && K.tick % 2 === 0) { const [m, q] = s.deig, t = Math.sin(K.tick / 14); m.scale.set(q * (1 - t * .03), q * (1 - t * .03), q * (1 + t * .07)); if (K.tick % 88 === 0) Lyd.fx('pop', .12); } };
  D.arrive = async function (s, from) {
    if (ar) await ar.call(this, s, from); const f = S.fl; if (herdet(n) && !f['st_' + n]) { f['st_' + n] = 1; K.save(); await K.wait(.7); Lyd.fx('klirr', .5); K.focus(s.folk[Q.n], 1.2); await K.wait(.5); await K.prat(...Q.inn); }
    else if (f.ferdig2 && f['st_' + n] === 1) { f['st_' + n] = 2; K.save(); await K.wait(.4); await K.prat(...Q.etter); }
  };
  D.snakk[Q.n] = async (...a) => { if (!herdet(n)) return sn(...a); const f = K.scene.folk[Q.n], i = f.pek = (f.pek ?? -1) + 1; Lyd.fx('klirr', .7); return K.prat(Q.ta[i % Q.ta.length]); };
  for (const q in Q.andre || {}) { const g = D.snakk[q]; let i = 0; D.snakk[q] = async (...a) => herdet(n) ? K.prat(Q.andre[q][i++ % Q.andre[q].length]) : g(...a); }
}
for (const n in KOMST) { const D = SC[n], ar = D.arrive; D.arrive = async function (s, from) { if (ar) await ar.call(this, s, from); if (herdet(n) && !S.fl['ko_' + n]) { S.fl['ko_' + n] = 1; await K.wait(.5); await K.prat(...KOMST[n]); } }; }
for (const n in ROMLAND) { const D = SC[n]; if (!D) { console.error('herdet: ' + n); continue; } const st = D.step; D.step = function (s) { st && st.call(this, s); if (K.dott.path && K.dott.f % 4 === 1 && K.stiv(n) > .25) Lyd.fx('klirr', .05 + K.stiv(n) * .12, .2); }; }
