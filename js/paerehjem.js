// KNADD: the room inside the light bulb, and the song that is only sung there. The door opens after the ending, for those who seldom asked.
'use strict';
const HJEM = 'paerestue', hjemme = (n, x, y, s, yaw) => () => ({ clip: n + '_idle', x, y, s, yaw });
Object.assign(PSI, {
  trangt: n => [`husk: Vi har fått ${n} klyper av deg. De ligger i gangen, og døra går ikke opp.`, 'glo: Vær nysgjerrig litt til, der ute hos deg. For hver ting du oppdager, bærer vi ut en klype og en deig.', 'skrone: Jeg bærer. De andre teller.'],
  aapent: ['husk: Nå er gangen ryddet. Vi har nitten klyper igjen, og de har fått hylle.', 'glo: Døra er åpen, og lyset er på. Kom når du vil, eller bare gå på.'],
});
const klokt = () => K.klyper() < GJEST_KL;
// Once the story is over, everything new you look at carries a pinch out of the hall
{ const gml = K.rort; K.rort = function (h) { const s = K.scene, L = s && S.sett && S.sett[s.name], ny = s && h && h.id && !(L && L.includes(h.id)); gml.call(K, h); if (ny && S.fl.ferdig2 && !klokt()) S.klg = Math.max(GJEST_KL - 1, Math.ceil(S.klg) - 1); }; }
K.hjem = async function () {
  const f = S.fl, s = K.scene; K.dott.stop(); Lyd.fx('lys', .6); if (!f.hjem1) await K.prat(...PSI.hjem.slice(0, 3)); S.hjemfra = s.name; await K.go(HJEM, s.name);
};
{ const gml = K.hint; K.hint = async function () {
  const f = S.fl; if (!f.ferdig2 || K.busy || K.near || K.flua || !K.scene || K.mode !== 'gaa' || UI.m !== 'spill' || K.paeraAapen()) return gml.call(K); const q = K.scene.name !== HJEM && spSted();
  if (K.scene.name === HJEM) { if (UI.tap()) return; Lyd.fx('klikk'); return K.run(() => K.prat(omg(['husk: Du står inni den. Trykker du på den herfra, blir det bare varmt.', 'skrone: Den pæra? Der bor det ingen. Spøkelser, kanskje.', 'glo: Lytt på orgelet, og ta deg en kopp. Her inne er alle svarene brukt opp.']))); }
  if (klokt() && (!f.hjem1 || !(q && q.id))) { if (UI.tap()) return; if (f.trangt && !f.hjem1) { return K.run(async () => { await K.prat(...PSI.aapent); await K.hjem(); }); } return K.run(() => K.hjem()); }
  if (!klokt() && !(q && q.id) || !klokt() && !f.trangt) { if (UI.tap()) return; Lyd.fx('klikk'); f.trangt = 1; await K.run(() => K.prat(...PSI.trangt(Math.floor(K.klyper())))); if (!(q && q.id)) return K.flue(); return; }
  return gml.call(K);
}; }
// The song. Glo has the tune, Husk remembers, and Skrøne sings two lies in it
const paeresang = async s => {
  const d = K.dott, { glo, husk, skrone } = s.folk, V = K.VERS.paerevise, D = V.del, b = (V.takt[8] - V.takt[0]) / 8; await K.loadClips(['glo_syng', 'husk_syng', 'skrone_syng', 'synger', 'dance', 'talk']); await Lyd.get('m_paerevise');
  await K.film(async () => {
    const c = K.cam, U0 = K.utsnitt, L = [], varm = [1, .9, .7]; await d.walk(.75, -.55); d.mot(glo); await K.wait(.2); Lyd.music('paerevise', { loop: false, fade: .05 }); UI.note('«Lyset på»', 2.4); c.follow = null; const t0 = K.tick, dur = K.man.dur.m_paerevise || 90, T1 = UI.vers('paerevise'); let q = 0;
    const syng = (...N) => { for (const f of [glo, husk, skrone]) { const n = f === glo ? 'glo' : f === husk ? 'husk' : 'skrone'; f.set(n + (N.includes(n) ? '_syng' : '_idle')); } }, gnist = (x, y, z) => { const m = K.klump('#ffd27a', { em: 1.6, ru: .4 }).kule(0, 0, 0, .05, .05, .06, { n: 8 }).mesh(K.dyn); m.position.set(x, y, z); m.x0 = x; m.y0 = y; m.v = rnd(.10, .2); m.f = rnd(0, 6); L.push(m); };
    const Q = [
      [0, () => { syng(); klipp(0, 1.2, 2.2, 6.0, { p: .06, tz: .84, rate: .05 }); }], [D.V1 - .2, () => { syng('glo'); klipp(glo.x + .1, glo.y, 1.25, 2.4, { p: .03, tz: 1.06, rate: .06, yaw: .10 }); }], [D.V1 + 2 * b, () => klipp(-2.3, 1.5, 4.0, 3.0, { p: -.06, tz: 1.05, rate: .06 })], [D.V1 + 4 * b, () => { d.set('shrug', { loop: false }); klipp(d.x, d.y, 1.15, 2.4, { p: .03, tz: 1.08, rate: .06, yaw: -.12 }); }], [D.V1 + 6 * b, () => klipp(glo.x + .1, glo.y, 1.25, 1.9, { p: .03, tz: 1.05, rate: .06, yaw: .10 })],
      [D.R1 - .15, () => { syng('glo', 'husk', 'skrone'); d.set('dance'); klipp(.1, .9, 1.7, 4.9, { p: .05, tz: 1.08, rate: .05 }); }], [D.R1 + 4 * b, () => { d.x = -.2; d.y = -.13; d.z = .78; d.set('synger'); Lyd.fx('hopp', .5); klipp(-.2, -.1, 1.75, 3.0, { p: .02, tz: 1.05, rate: .06, yaw: .12 }); }], [D.R1 + 6 * b, () => { d.set('dance'); klipp(-.2, .3, 1.6, 4.0, { p: .05, tz: .94, rate: .06 }); }],
      [D.V2 - .2, () => { d.x = .75; d.y = -.55; d.z = 0; d.set('idle'); d.mot(husk); syng('husk'); klipp(husk.x + .1, husk.y, 1.3, 2.5, { p: .03, tz: 1.06, rate: .06, yaw: .08 }); }], [D.V2 + 2 * b, () => klipp(4.45, 2.2, 2.65, 1.5, { p: .04, tz: 1.06, rate: .06, yaw: -.18 })],
      [D.V2 + 4 * b, () => { d.mot(skrone); syng('skrone'); klipp(skrone.x - .1, skrone.y, 1.35, 2.4, { p: .03, tz: 1.05, rate: .06, yaw: -.12 }); }], [D.V2 + 6 * b, () => { klipp(-2.2, .85, 1.35, 3.0, { p: .03, tz: 1.03, rate: .06 }); }], [V.tre - .1, () => { syng('glo', 'husk'); K.shake(3); }], [V.tre + .7, () => { klipp(skrone.x - .1, skrone.y, 1.4, 1.7, { p: .03, tz: 1.02, rate: .06, yaw: -.12 }); syng(); }],
      [D.R2 - .15, () => { syng('glo', 'husk', 'skrone'); d.set('dance'); K.dim = .62; for (let i = 0; i < 26; i++) gnist(rnd(-4.6, 4.6), rnd(-.4, 2.2), rnd(.3, 4.6)); klipp(0, 1.0, 2.0, 5.6, { p: .05, tz: 1.05, rate: .05 }); }], [D.R2 + 4 * b, () => { d.set('synger'); klipp(d.x, d.y, 1.25, 2.4, { p: .02, tz: 1.05, rate: .05, yaw: .1 }); }], [D.R2 + 6 * b, () => { klipp(2.3, 2.6, 4.7, 3.2, { p: -.05, tz: 1.0, rate: .05 }); }],
      [D.U, () => { syng(); d.set('wave', { loop: false }); K.dim = .8; klipp(0, 1.1, 2.1, 5.8, { p: .06, tz: 1.12, rate: .05 }); }]].sort((a, z) => a[0] - z[0]);
    try { while (!K.skip) { const t = (K.tick - t0) / K.fps; if (t > dur - .6) break; while (Q[q] && t >= Q[q][0]) Q[q++][1](); T1.t(t); for (const m of L) { m.position.z += m.v / 6; if (m.position.z > 5.2) m.position.z = .2; m.position.x = m.x0 + Math.sin(t + m.f) * .2; } await K.wait(1 / 12); } } finally { T1.slutt(); K.dim = null; L.forEach(K.kast); K.utsnitt = U0 || null; c.nyaw = c.ntyaw = 0; c.snap = true; c.follow = d; c.rate = 3.2; d.x = .75; d.y = -.55; d.z = 0; d.stand(); syng(); K.camera(.02); if (K.skip) Lyd.music(null, { fade: .4 }); UI.clear(); }
  });
  Lyd.music(null, { fade: .6 }); const f = S.fl; if (!f.hjemsang) { f.hjemsang = 1; K.save(); await K.prat('Var det om meg?', 'skrone: Nei. Det var om en annen fyr i for store bukser.', 'husk: Det var om deg. Jeg skrev det ned hver gang du gikk forbi.', 'glo: Når en lampe blunker, og ingen vet hvorfor, så er det vi som vinker, fordi du er så stor.', 'Da skal jeg vinke tilbake. Til alle lamper. For sikkerhets skyld.'); }
};
K.paeresang = () => paeresang(K.scene);
sted(HJEM, {
  music: null, amb: null, clips: ['glo_idle', 'glo_snakk', 'husk_idle', 'husk_snakk', 'skrone_idle', 'skrone_snakk', 'wave', 'shrug'], near: [], inn: { alt: [-4.5, -.6] },
  async enter(s) { K.dott.scale = .74; for (const n of ['glo', 'husk', 'skrone']) s.folk[n].hel = 1.6; },
  folk: { glo: hjemme('glo', -3.3, .75, 1.12, .25), husk: hjemme('husk', -1.35, .95, 1.12, .1), skrone: hjemme('skrone', 3.75, .55, 1.12, -.3) },
  ut: { tilbake: ['ut', { r: [.9, 1.0], async foer() { Lyd.fx('lys', .5); const t = S.hjemfra && SC[S.hjemfra] ? S.hjemfra : 'stasjon'; await K.go(t, HJEM); return false; } }] },
  async arrive(s) { const f = S.fl; if (f.hjem1) { await K.prat(omg(['husk: Du er tilbake! Jeg har husket å ikke rydde.', 'glo: Sett deg ned, sett deg ned. Her går klokka i ring, og aldri i sted.', 'skrone: Å nei. Du igjen. Så forferdelig hyggelig.'])); return; } f.hjem1 = 1; K.save(); await K.dott.walk(-3.9, -.6); await K.prat('Det er så lite her. Og så mye.', ...PSI.hjem.slice(3), 'husk: Koppen din er den blå. Den har stått her siden første gang du trykket på oss.', 'glo: Vi øvde hver kveld når du hadde lagt fra deg skjermen. Nå kan vi hele, og vi kan den fra begynnelsen.', 'skrone: Jeg kan den ikke. Trykk på orgelet, så hører du.'); },
  hint: () => 'Orgelet står til høyre. Jeg tror de venter på at jeg skal be dem.',
  ting: [
    { id: 'tauet', at: [-5.3, -.4, 1.3], r: [.45, 1.1], go: () => [-4.6, -.4], fn: () => K.scene.def.spots.find(h => h.exit).fn() },
    { id: 'orgel', m: 'orgel', r: [1.0, 1.1], go: merke('orgel'), fn: () => K.paeresang() },
    { ...se('seng', [2.4, .75], ['Tre senger. Den midterste har et søkk som en elefant.', 'husk: Jeg er ikke tung. Jeg er full av minner.'], ['Under den gule senga ligger det rim som ikke ble brukt.', 'glo: Hjerte og smerte. Vi skammer oss begge.'], ['På den rosa puta er det en knute.', 'skrone: Den er fra i natt. Jeg drømte at jeg snakket sant.']), m: null, at: [.25, 1.5, .85], r: [.95, .7], naer: 1.1 },
    { id: 'klyper', m: 'hyllep', r: [.75, .5], go: merke('hyllep'), fn: () => { const n = Math.floor(K.klyper()); return K.prat(n ? `Det er meg. ${n === 1 ? 'Én klype' : (TALL[n] ? TALL[n][0].toUpperCase() + TALL[n].slice(1) : n) + ' klyper'}, trillet til små baller.` : 'Hylla er tom.', n ? pick(['husk: Vi bruker dem ikke. Vi har dem bare stående. Det er koselig å ha noen på besøk.', 'skrone: Den bakerste snorker.']) : 'husk: Du har ikke spurt én eneste gang. Vi trodde lenge at pæra var gått.'); } },
    se('bord', .8, ['Et bord av en knapp. Fire kopper. Tre har skår, og den fjerde er ny.', 'Den er blå. Som meg.'], ['Kakaoen er lunken. Den har stått her siden jeg sto opp.', 'husk: Siden før det. Vi er tidlig ute.']),
    se([-2.6, 1.5, 4.7], .55, ['To sokker og et skjørt til tørk på glødetråden.', 'glo: De tørker på et blunk, bokstavelig talt. Skru oss av og på, så er vasken kald.'], ['Den ene sokken har brunt på tåa.', 'skrone: Det er mønster.']),
    se([2.55, 2.8, 4.95], .55, ['Månen, sett gjennom lampeglass. Herfra er det den som er pynt.']),
  ],
  snakk: {
    glo: samtale('hglo', () => ['Hvordan er det å snakke på rim hele tida?', 'glo: Det er som å gå i en trapp, tror jeg nok. Man vet at det kommer et trinn, og så kom det en bok.', 'En bok?', 'glo: Trinnet var tatt.'], ['glo: Jeg slukner litt hver gang et rim blir halt. Det skjer når jeg skal ha appelsin til dessert.'], ['glo: Du spurte så sjelden, og gikk så du svettet. Vi satt her og heiet, og ingen gikk og la seg mette.', 'husk: Den var tynn.', 'glo: Det er sent.']),
    husk: samtale('hhusk', () => { const n = Math.floor(K.klyper()); return ['Husker du alt jeg har gjort?', `husk: Du gikk ${Math.max(2, Math.round((S.tid || 18000) / 3600))} timer på to føtter. Du tok på ${Object.values(S.sett || {}).reduce((a, L) => a + L.length, 0)} ting. Og du spurte oss om ${n ? 'råd for ' + (n === 1 ? 'én klype' : n + ' klyper') : 'ingenting'}.`, 'Det høres mer ut når du sier det.', 'husk: Det er derfor jeg sier det.']; }, ['husk: Bilder tar jeg med snabelen. Derfor er det alltid litt vått i hjørnet.'], ['husk: Det finnes én ting jeg har glemt. Jeg husker ikke hva det er, og det er så deilig.']),
    skrone: samtale('hskrone', () => ['Er det noe du har sagt som var sant?', 'skrone: Jeg sa at en av tre ting stemte. Det stemte.', 'Så da er du ærlig.', 'skrone: Hysj! Her i huset har jeg et rykte.'], ['skrone: Jeg gleder meg til du går.', 'Nesa di.', 'skrone: Den bare strekker på seg.'], ['skrone: Knuten sitter for at nesa ikke skal nå bort til naboen. Han bor i en lommelykt. Der er det smalt.']),
  },
});
SC.paerestue.kam = { ...(SC.paerestue.kam || {}), ...K.KAMERA.paerestue };
