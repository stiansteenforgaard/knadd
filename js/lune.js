// Dott's moods: what he does with himself when nobody tells him to, how he crosses ice, glue and rooms where somebody sleeps, and how he stands while he talks.
'use strict';
const LYNNE = {
  bank: { v: 'd_m_undrer', 8: ['dunk', .7], 10: ['dunk', .7] }, nyser: { 3: ['blas2', .3], 6: ['blas2', .4], 10: ['nys', 1], 13: ['plukk', .5], 15: ['drypp', .4], 27: ['klem1', .6], 31: ['splatt', .6], 34: ['pop', .5] }, sitt: { 4: ['splatt', .5] },
  skli: { 1: ['skinne', .5], 3: ['skyv', .6], 6: ['dump', 1], 7: ['klem2', .5] }, fast: { 3: ['klem0', .5], 9: ['knirk', .5], 11: ['knirk', .6], 13: ['knirk', .7], 16: ['pop', 1], 19: ['dunk', .5] },
  strekk: { 4: ['knirk', .4], 7: ['knirk', .5], 12: ['splatt', .6], 17: ['klem1', .5], 21: ['boing', .8], 23: ['klem0', .4] }, holde: { 2: ['klem0', .4], 6: ['klem1', .3] }, ler: { v: 'd_m_ler' }, scratch: { 4: ['klo', .5] }, burp: { v: 'd_uff' }, shrug: {}, liste: {}, synger: {},
};
// Plays one of them with its sounds. Stops the moment he is asked to do something else.
K.lune = async function (c, o = {}) {
  const d = K.dott, Q = LYNNE[c] || {}; await K.loadClips([c]); if (o.hvis && !o.hvis()) return; if (Q.v) Lyd.voice(Q.v); if (c === 'sitt') { d.set('sitt', { to: 6, loop: false }); } else d.set(c, { loop: false }); let f = -1; const til = c === 'sitt' ? 6 : (FI[c] ? FI[c].n - 1 : 0);
  while (d.clip === c && f < til && !K.skip) { if (d.f !== f) { for (let i = f + 1; i <= d.f; i++) if (Q[i]) Lyd.fx(...Q[i]); f = d.f; } await K.wait(1 / 12); }
  if (d.clip !== c) return; if (c === 'sitt') d.set('sitt', { from: 7, to: 22 }); else d.stand();
};
// What he picks when he is left alone. A place can have a habit of its own.
const LUNER = { bjorn: ['holde', 'scratch', 'holde', 'sitt'], hval: ['holde', 'sitt', 'scratch'], arkiv: ['nyser', 'sitt', 'scratch'], hylle: ['nyser', 'bank', 'sitt'], kulisse: ['nyser', 'scratch', 'sitt'], lager: ['nyser', 'sitt', 'shrug'], film: ['nyser', 'bank'], post: ['nyser', 'sitt', 'shrug'], vidde: ['nyser', 'sitt'], topp: ['nyser', 'sitt', 'bank'] }, GLATT = { vannet: .5, isen: .45, vidde: .25, bane: .25, topp: .2, bunn: .15 }, SEIGT = { bord: .3, myr: .3, vev: .2 };
// Every place has one rule, and nobody there finds it strange. Dott says it once: when he has been left alone for a while, or the second time he comes by.
const REGEL = K.REGEL = {
  rom: 'Stolen min har to regler. Den ene er at man sitter. Den andre har den glemt.',
  torg: 'På torget hilser man på alle. Når det bare er ni ansikter og meg, går det fort.',
  dam: 'Dammen er bare åpen når den er våt.',
  tut: 'Hos Tut er det stille mellom fem og halv sju. Resten av døgnet er det trombone.',
  arkiv: 'I arkivet skal alt ligge der det ble glemt.',
  stasjon: 'Toget er alltid i rute. Det er resten av verden som er sent ute.',
  kupe: 'På tog snakker man med dem man ikke kjenner. Dem man kjenner, ser man ut av vinduet med.',
  glenne: 'I Krøllskogen går man bare på den siden av stien som er våken.',
  hule: 'På Lånekontoret kan man låne stillhet. Den er alltid utlånt.',
  krok: 'Her er det så mørkt at man må banke på før man ser.',
  sopp: 'Den av soppene som synger falskt, må stå i skyggen til det blir høst. Det er høst. Nå står alle i skyggen.',
  stubb: 'Kvist og Kvast har delt huset på midten. Døra går på mandag, vinduet på tirsdag.',
  bro: 'Det er bare lov å gå én om gangen her. Nøste har åtte bein og må gå to ganger.',
  tre: 'I dette treet er det bare lov å nyse nedover.',
  myr: 'I myra går man i den rekkefølgen man ble født. Ingen av froskene husker den.',
  mose: 'Det er forbudt å lene seg på Mor Mose mellom klokka to og sommeren.',
  kai: 'Havna har én regel. Ikke synk. Det var visst ikke plass til flere på skiltet.',
  fyr: 'Fyret lyser bare mot høyre. Båter som kommer fra venstre, får et brev.',
  skip: 'På et skip heter venstre babord, og høyre heter styrbord. Midten heter au.',
  lugar: 'I en lugar banker man på skapet før man åpner det. Klærne kan holde på å skifte.',
  bunn: 'På havbunnen er det høflig å synke litt i skoene når noen hilser.',
  tang: 'Tang skal strykes medhårs. Hårene har ikke bestemt seg.',
  skjell: 'I denne butikken er det den som hvisker høyest, som får hjelp først.',
  vrak: 'Alle skip som synker, får ett ønske. Dette ønsket seg en safe.',
  hval: 'Inne i en hval tar man av seg hatten og beholder skoene på. Hva gjør en som ikke har hatt?',
  gate: 'I Skakkby har fortauet forkjørsrett.',
  marked: 'På markedet er det bare lov å angre før man har kjøpt noe.',
  bakeri: 'Alle bollene har navn. Man leser dem ikke høyt mens man spiser.',
  vask: 'Sokker som har mistet makken, får ett minutts stillhet på torsdager.',
  kloakk: 'Her nede bukker man for hvert eneste rør. Taket sørger for det.',
  post: 'Brev uten adresse blir lest høyt for dem som aldri får noen.',
  tak: 'Alt på taket tilhører Skorstein til det faller ned. Da tilhører det noen andre.',
  radio: 'Når radioen sier god natt, må man svare. Ellers spør den om man er sur.',
  teater: 'I teateret klapper man før forestillingen. Da har de noe å leve opp til.',
  bak: 'Bak en scene er det ingen som heter det de heter.',
  bane: 'Taubanen går når den er full. Den er full når det sitter én i den og har det trangt.',
  vidde: 'Snømennene holder vakt etter tur. Den som har vakt, skal stå stille.',
  hytte: 'Den som går sist fra hytta, skal fyre i peisen til den som kommer først. Det brenner ennå. De må ha møttes i døra.',
  isen: 'På blank is skal man alltid være to, selv når man er alene.',
  vannet: 'Det er fiskene som bestemmer når det er nok for i dag.',
  bjorn: 'Man vekker ikke en bjørn. Man lar den tro at den kom på det selv.',
  klokke: 'Klokkene her ble aldri enige. Til slutt valgte de en leder. Den står.',
  obs: 'Den som teller stjerner, får ikke lov til å ønske seg noe. Da må man begynne på nytt.',
  bakke: 'I denne bakken er det den som faller, som har forkjørsrett.',
  topp: 'På toppen av et fjell skal man si noe stort. Jeg sa hei.',
  sjakt: 'Den som finner gull i gruva, må legge det tilbake. Ellers har de ingenting å gjøre i morgen.',
  vogn: 'En tralle har vikeplikt for alt som er tregere. Denne har stått her siden mandag.',
  smie: 'Ambolt tar imot to slags bestillinger. Varme og sinte.',
  krystall: 'Hvis man blunker til en krystall og den blunker tilbake, er man forlovet. Jeg har blunket til elleve.',
  rot: 'Den som kjenner rota, kjenner skogen fra den siden den aldri viser fram.',
  elv: 'På ferja betaler man med å si noe pent om været. Her nede er det ikke noe vær.',
  lager: 'På et lager må alt være stablet før det kan bli borte.',
  dynamo: 'Strømmen er fra i går. Men den har stått kaldt.',
  gang: 'I gangene hilser man på sin egen skygge. Ellers går den en annen vei.',
  dyp: 'Nederst i verden er det bare én regel. Den som hvisker, må mene det.',
  kulisse: 'På Baksiden er det verre å komme for tidlig enn å ikke finnes.',
  bord: 'Det står ingen steder at man ikke skal røre. Det var slik jeg ble til.',
  skuff: 'Den som blir liggende nederst i en skuff, blir til slutt et minne.',
  lys: 'Solnedganger må luftes. Ellers lukter hele kvelden støv.',
  film: 'Alt som er klippet bort, bor her fortsatt. Det betaler husleie i sekunder.',
  skisse: 'Den som er tegnet med blyant, må ikke stå ute i regnet.',
  hylle: 'På denne hylla blir man ferdig etter tur. Køen er eldre enn kølappene.',
  trapp: 'I denne trappa går man stille, også når man står.',
  hage: 'Blomstene her skal vannes med øynene.',
  galleri: 'I galleriet er det forbudt å røre seg mer enn statuene.',
  spise: 'Man begynner med den ytterste gaffelen og jobber seg innover til man er mett av gafler.',
  speil: 'Den som vil se seg i speilet, må vente til de andre er ferdige.',
  glasur: 'Ett dypp er pynt. To er en mening. Tre er en stilling.',
  dor: 'Ovnsdøra skal tiltales med De. Den har ikke svart, og det er slik man merker at den er fornem.',
};
K.regel = async function () { const n = K.scene && K.scene.name, L = S.g.regler = S.g.regler || {}; if (!REGEL[n] || L[n] || K.scene.under && K.scene.under.G || K.busy || K.inCut || K.near || K.robot && !K.robotregel || K.skip || UI.line || K.mode !== 'gaa' || K.tick - (K.regelT || -900) < 420) return false; L[n] = 1; K.regelT = K.tick; await K.run(() => K.dottSay(REGEL[n])); return true; };
let ledigN = 0;
K.ledig = function () { if (K.inCut) return; const n = K.scene.name; if (REGEL[n] && !(S.g.regler || {})[n] && K.mode === 'gaa' && !K.near && !K.busy && !K.robot && K.tick - (K.regelT || -900) >= 420) { K.regel(); return; } const L = LUNER[n] || ['scratch', 'bank', 'burp', 'sitt', 'shrug', 'nyser', 'strekk', 'sitt'], c = L[ledigN++ % L.length]; K.lune(c, { hvis: () => !K.busy && K.dott.clip === 'idle' && !K.dott.path }); };
// He slips where it is slippery, and one boot stays behind where it is sticky. Never when somebody is waiting for him.
let sklidd = -999;
K.framme = function (run) { const n = K.scene && K.scene.name, g = GLATT[n], k = SEIGT[n]; if (!g && !k || K.busy || K.near || K.skip || K.robot || K.tick - sklidd < 260) return; if (Math.random() < (g || k) * (run ? 1.8 : 1)) { sklidd = K.tick; K.lune(g ? 'skli' : 'fast', { hvis: () => !K.busy && !K.dott.path && K.scene.name === n }); } };
// Somebody sleeps here: on his toes, and slowly.
const HYSJ = { mose: () => !S.fl.mosevaaken, bjorn: () => true };
K.hysj = () => { const f = K.scene && HYSJ[K.scene.name]; return !!(f && f() && FI.liste); };
// How he stands while he talks follows what he says.
const gest0 = t => /^(ha|he|hi)[,! ]|kiler/i.test(t) ? 'ler' : /^(uff|nei|æsj|au|å nei|huff|tja|jo,|vel)\b/i.test(t) || /vet ikke|aner ikke|ingen idé/i.test(t) ? 'shrug' : /!$/.test(t) && t.length < 46 ? 'show' : 'talk';
// Seven more ways to hold his arms. The words choose, and he never does the same thing twice in a row.
const ARMER = [[/\b(to|tre|fire|fem|seks|sju|åtte|ni|ti|elleve|tolv|begge|første|andre|hver av|\d+)\b/i, 't_tell'], [/\?$|\b(kanskje|visst|lurer|hvis|nesten|husker|tenk\w*|skulle)\b/i, 't_tenk'], [/\b(der|oppe|nede|bak|ute|borte|bortover|veien|høyre|venstre|under|inne|utenfor)\b/i, 't_pek'], [/^jeg\b|\b(meg|min|mitt|mine|selv)\b/i, 't_bryst']], NED = /\b(ingen|aldri|alene|savner?|trist|tom|tomt|stille|glemt|dessverre|unnskyld|lei|slutt|ensom\w*)\b/i, FASTE = ['t_rygg', 'talk', 't_hofte'];
let armN = 0, armF = [];
K.gest = t => { t = String(t); const c = gest0(t); if (c !== 'talk') return FI[c] ? c : 'talk'; if (!FI.t_hofte) { if (K.man.fig.t_hofte && !K.skip) K.loadClips(['t_hofte']); return 'talk'; } const L = ARMER.filter(([r]) => r.test(t)).map(q => q[1]); if (NED.test(t) || Lyd.humor && Lyd.humor('Dott', t) === 1) L.unshift('t_ned'); L.push(FASTE[armN % 3], FASTE[(armN + 1) % 3], FASTE[(armN + 2) % 3]); armN++; const v = L.find(q => !armF.includes(q)) || 'talk'; armF = [v, armF[0]]; return v; };
// ---------------------------------------------------------------- how he stands when nobody has asked him for anything. It depends on where he is
const HVIL = { stasjon: 'skog', glenne: 'skog', hule: 'skog', krok: 'skog', sopp: 'skog', stubb: 'skog', bro: 'skog', tre: 'skog', myr: 'skog', kupe: 'tog', vogn: 'tog', lugar: 'tog', bakeri: 'inne', vask: 'inne', post: 'inne', radio: 'inne', teater: 'inne', hytte: 'inne', obs: 'inne', galleri: 'inne', spise: 'inne', trapp: 'inne', hage: 'skog', bunn: 'sjo', tang: 'sjo', skjell: 'sjo', torg: 'by', tut: 'inne', arkiv: 'inne', tron: 'inne', taarn: 'by', rom: 'inne', dam: 'skog', kai: 'sjo', skip: 'sjo', fyr: 'sjo', vrak: 'sjo', hval: 'sjo', gate: 'by', marked: 'by', tak: 'by', bak: 'by', bane: 'fjell', vidde: 'fjell', isen: 'fjell', vannet: 'fjell', bakke: 'fjell', topp: 'fjell', klokke: 'fjell', glasur: 'fjell', kloakk: 'under', sjakt: 'under', krystall: 'under', rot: 'under', elv: 'under', lager: 'under', dynamo: 'under', gang: 'under', dyp: 'under', smie: 'ovn', dor: 'ovn', ovn: 'ovn', kulisse: 'bak', bord: 'bak', skuff: 'bak', lys: 'bak', film: 'bak', skisse: 'bak', hylle: 'bak', speil: 'bak' };
{ const ny = K.dottInit; K.dottInit = function () {
  ny.apply(this, arguments); const d = K.dott, st = d.step, se = d.set; let ro = 0, paa = null; d.set = (c, o) => { if (paa) { paa = null; d.takt = undefined; } ro = 0; if (K.alvor && FI.alvor) { if (c === 'idle') c = 'alvor'; else if (c === 'talk' || /^t_(?!alvor)/.test(c)) { c = 't_alvor'; o = undefined; } } return se(c, o); }; // K.alvor: when it is serious he keeps his tooth to himself
  K.alvorlig = async v => { if (v) try { await K.loadClips(['alvor', 't_alvor', 'rekk']); } catch (e) { return; } K.alvor = v ? 1 : 0; const c = K.dott.clip; if (v ? c === 'idle' || c === 'talk' || /^t_/.test(c) : c === 'alvor' || c === 't_alvor') K.dott.set(v ? 'alvor' : 'idle'); };
  d.step = function () {
    const n = K.scene && HVIL[K.scene.name], k = 'hv_' + n, fri = n && d.clip === 'idle' && !d.path && d.vis && K.mode === 'gaa' && !K.near && !K.busy && !K.skip && !K.stikke.on;
    if (!fri) { ro = 0; if (paa) { paa = null; d.takt = undefined; d.k = 'idle'; d.f = d.from = 0; d.to = FI.idle.n - 1; } }
    else if (!paa) { if (++ro > 12) { ro = 0; if (FI[k]) { paa = k; d.takt = false; d.k = k; d.f = d.from = d.cnt = 0; d.to = 2; } else if (K.klippFil(k)) K.loadClips([k]); } }
    else if (d.from === 0 && d.f >= 2) { d.from = 3; d.to = FI[paa].n - 1; if (n !== 'fjell') d.takt = undefined; }
    st.call(d);
  }; }; }
