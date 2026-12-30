// KNADD: the places and everything that happens in them.
'use strict';
const at = n => () => K.scene.mark(n);
const nei = (t, v) => K.dottSay(t, { v });
// Holds a thing up in the air, proud as anything.
K.showItem = async function (t, text, v = 'd_aha') {
  const d = K.dott; await K.loadClips(['i_' + t]); d.set('show', { to: 9, loop: false }); K.focus(d, 1.22); const a = d.vil ?? d.yaw, c = Math.cos(a), q = Math.sin(a), l = (K.leirk || 1) * d.scale, f = new Figure('i_' + t, d.x - (.62 * c - .3 * q) * l, d.y - (.62 * q + .3 * c) * l, d.z + 2.42 * l); f.yaw = f.lyaw = a; f.scale = .1; f.vis = false; K.actors.push(f); Lyd.fx('plukk'); await K.wait(.3); f.vis = true; const st = f.step.bind(f); f.step = () => { st(); f.yaw += .16; };
  for (const s of [.4, .9, 1.15, .95, 1]) { f.scale = s * .8; await K.wait(1 / 12); } if (text) await K.dottSay(text, { v, anim: null }); else await K.wait(.8); K.actors = K.actors.filter(a => a !== f); d.stand(); K.unfocus(); UI.give(t);
};
// The first seal: nobody has told Dott what it is for, so he looks at the back of it, and the tower far away clears its throat.
K.segl1 = async function (t) {
  if (S.fl.segl1) return; S.fl.segl1 = 1; K.save(); const d = K.dott;
  await nei(t === 'note' ? 'Den er flat bakpå, som om den har sittet i en vegg. Jeg kjenner ingen som savner en note.' : 'Den er flat bakpå, som om den har sittet i en vegg. Jeg kjenner ingen som savner en måne.', 'd_hmm');
  if (K.scene.name !== 'torg') return; d.vil = Math.PI / 2; await K.film(async () => { K.cam.follow = null; K.cam.rate = 1.5; K.cam.tx = 11.2; K.cam.ty = 1.2; K.cam.tz = 1.22; await K.wait(2.6); for (const v of [.26, .2]) { Lyd.fx('stein', v); K.shake(3); await K.wait(.8); } await K.wait(.5); }); K.unfocus(); await K.wait(.6);
};
// Dott gets flattened, thinks about it, and blows himself up again through his thumb.
K.squash = async function ({ fast = false } = {}) {
  const d = K.dott; d.set('squash', { from: 0, to: 2, loop: false }); Lyd.fx('splatt'); K.shake(26); await K.wait(fast ? .5 : .9); await d.play('squash', { from: 3, to: 11 }); if (fast) await K.wait(.2);
  d.onframe = f => { if (f >= 16 && f <= 25 && (f - 16) % 3 === 0) Lyd.fx('blas', .8, .08); if (f === 28) { Lyd.fx('pop'); Lyd.fx('boing', .5); } }; await d.play('squash', { from: 12 }); d.onframe = null; d.stand();
};
K.climbTo = async function (x, y, z, h = .8) { const d = K.dott, a = [d.x, d.y, d.z]; Lyd.fx('hopp'); d.set('hop', { loop: false }); await K.wait(1 / 12); await K.tween(.42, t => { d.x = lerp(a[0], x, t); d.y = lerp(a[1], y, t); d.z = lerp(a[2], z, t) + Math.sin(t * Math.PI) * h; }); d.x = x; d.y = y; d.z = z; Lyd.fx('klem0', .5); await K.wait(.12); d.stand(); };

// ================================================================ Dott's room
SC.rom = {
  music: () => 'rom', near: ['torg'],
  async enter(s, from) {
    const d = K.dott, f = S.fl; if (f.lodd) s.show('lodd'); if (f.kule) s.show('kule_borte'); if (f.dor) s.show('dor_kule'); if (f.apen) { s.on.delete('dor_kule'); s.show('dor_apen'); }
    if (from === 'torg') { d.x = 4.7; d.y = .35; } else if (from === 'ny') { d.x = -.9; d.y = -.75; d.set('wake', { from: 0, to: 7 }); } else { d.x = .2; d.y = -.45; }
  },
  async arrive(s, from) {
    const d = K.dott; if (from !== 'ny') { if (K.has('tommel') && !S.fl.hjemme) { S.fl.hjemme = 1; await nei('Nå skal vi se på den hånda, Knadd.', 'd_hei'); } return; }
    await K.film(async () => { for (let i = 0; i < 2; i++) { Lyd.fx('snork1', .5); await K.wait(1.3); } await d.play('wake', { from: 8 }); d.stand(); await K.wait(.3); await nei('Au. Hvem har flyttet gulvet?', 'd_au'); }); d.stand(); S.fl.vaaken = 1;
  },
  hint: () => { const f = S.fl; if (K.has('tommel')) return 'Jeg har en tommel som ikke er min. Den skal på hånda til Knadd, og han ligger på gulvet.'; if (f.apen) return 'Døra står åpen, og rett utenfor begynner resten av verden.'; if (K.has('kule')) return 'Døra mangler en knott. Jeg har en knott.'; if (f.lodd) return 'Nå er det litt kortere opp til hylla.'; return 'Døra mangler en knott. På hylla ligger det en. Fra taket henger det en snor og later som ingenting.'; },
  spots: [
    { id: 'snor', box: [1140, 60, 1268, 585], go: [1.42, .1], fn: () => K.pullRoom() },
    { id: 'hylle', box: [1290, 150, 1590, 370], go: () => S.fl.lodd ? [1.75, .3] : [2.4, .3], async fn() {
      const d = K.dott, s = K.scene; if (S.fl.kule) return nei('Et krus og to bøker. Den lilla har jeg lest til den ble myk.');
      if (!S.fl.lodd) { for (let i = 0; i < 2; i++) { Lyd.fx('hopp'); d.set('hop', { loop: false }); await K.tween(.5, t => { d.z = Math.sin(t * Math.PI) * .55; }); d.z = 0; Lyd.fx('klem0', .5); } d.stand(); return nei('Dørknotten ligger der oppe. Jeg er her nede.', 'd_hmm'); }
      await K.climbTo(2.45, .85, 1.42, .7); await K.wait(.15); d.set('show', { to: 5, loop: false }); await K.wait(.4); s.show('kule_borte'); S.fl.kule = 1; Lyd.fx('plukk'); await K.wait(.25); d.stand(); await K.climbTo(1.7, .2, 0, .5); await K.showItem('kule', 'En dørknott. Rund som et lite ja.');
    } },
    { id: 'lodd', if: () => S.fl.lodd && !S.fl.kule, box: [1310, 580, 1600, 880], go: [1.75, .3], fn: () => SC.rom.spots[1].fn() },
    { id: 'lodd2', if: () => S.fl.lodd && S.fl.kule, box: [1310, 580, 1600, 880], go: [1.75, .3], fn: () => nei('Ti tonn. Jeg veier 400 gram.') },
    { id: 'dor', exit: 'torg', locked: () => !S.fl.apen, box: [1600, 250, 1925, 840], go: () => [S.fl.apen ? 4.72 : 4.05, S.fl.apen ? .55 : .5], async fn(fast) {
      const d = K.dott, s = K.scene;
      if (!S.fl.apen) {
        await d.play('use', { to: 5 }); if (!K.has('kule')) { Lyd.fx('klikk'); await d.play('use', { from: 5 }); d.stand(); S.fl.dorsett = 1; return nei('Der knotten skulle ha sittet, er det bare et hull. Det trekker litt fra resten av verden.', 'd_hmm'); }
        s.show('dor_kule'); S.fl.dor = 1; UI.take('kule'); Lyd.fx('klem0'); await K.wait(.5); Lyd.fx('klikk'); await K.wait(.35); s.show('dor_kule', false); s.show('dor_apen'); S.fl.apen = 1; Lyd.fx('dor'); K.save(); await d.play('use', { from: 5 }); d.stand(); await nei('Sånn. Ut!', 'd_jaa');
      }
      if (!fast) await d.walk(4.72, 2.1); return K.go('torg', 'rom');
    } },
    { id: 'teppe', box: [205, 800, 1420, 912], big: 1, go: [-1.15, -.62], async fn() { if (!S.fl.teppe) { S.fl.teppe = 1; await nei('Teppet har skjegg. I skjegget sitter det smuler fra et måltid jeg ikke var med på.', 'd_hmm'); await K.si('knadd', 'Tmmln mn! Fnn tmmln! Bls!'); await nei('Det snakker! Men det har ikke luft nok til vokaler. Tommel og blås, tror jeg det sa.', 'd_oi'); } const v = await K.closeup('teppe', Gaate.teppe); if (v) await K.finale(); } },
    { id: 'vindu', box: [575, 110, 925, 440], go: [-1.6, .5], fn: () => { S.fl.vindu = (S.fl.vindu || 0) + 1; return nei(S.fl.vindu % 2 ? 'Noen har holdt i den skyen, og avtrykket av tommelen sitter der ennå.' : 'Den lukter plastelina. Det gjør alt som er godt.'); } },
    { id: 'bilde', box: [975, 100, 1145, 318], go: [.2, .5], fn: () => nei('Baron Kjevle. Bildet fulgte med rammen.', 'd_nei') },
    { id: 'lampe', box: [465, 580, 600, 840], go: [-2.6, .3], fn: () => { Lyd.fx('klikk'); return nei('Lampa har stått på siden mandag. Jeg finner ikke bryteren.'); } },
    { id: 'seng', box: [0, 620, 470, 850], go: [-3.7, .3], async fn() { await K.dott.act('burp'); return nei('Senga husker formen min. Hvorfor våknet jeg da på gulvet?', 'd_gjesp'); } },
  ],
};
K.pullRoom = async function () {
  const d = K.dott, s = K.scene; d.mot({ x: s.mark('snor')[0] + .3, y: 1.6 }); await K.wait(.2); const drag = v => s.ror('snor', 0, 1 + v / 700);
  d.onframe = f => { const dy = { 4: 38, 5: 92, 6: 98, 7: 96, 8: 60, 9: -14, 10: 10, 11: -5 }[f]; if (dy != null || f > 11) drag(dy || 0); if (f === 4) Lyd.fx('snor'); }; await d.play('pull', { to: 9 }); if (S.fl.lodd) { await d.play('pull', { from: 9 }); d.onframe = null; drag(0); d.stand(); return nei(pick(['Én gang var nok.', 'Tomt for lodd der oppe, heldigvis.'])); }
  await K.film(async () => {
    await d.play('pull', { from: 9 }); d.set('pull', { from: 13, to: 13 }); d.onframe = null; drag(0); await K.wait(.5); Lyd.fx('fall'); const w = new Figure('lodd', d.x, d.y - .05, 9); w.bias = 1; K.actors.push(w); await K.wait(.45); await K.tween(.5, t => { w.z = 9 - 8.95 * t; }, K.easeIn); w.z = .05; Lyd.fx('kraesj'); Lyd.fx('dump'); K.shake(44); d.set('squash', { from: 0, to: 0 }); await K.wait(1.5);
    // the weight tips over to the right and rolls in under the shelf
    Lyd.fx('rull', .8); const x0 = w.x; await K.tween(.75, t => { w.set('lodd_velt', { from: Math.min(3, Math.floor(t * 3.99)), to: Math.min(3, Math.floor(t * 3.99)) }); w.x = lerp(x0, 2.5, t); w.y = lerp(d.y - .05, 1.1, t); w.z = .02; }); K.actors = K.actors.filter(a => a !== w); s.show('lodd'); S.fl.lodd = 1; Lyd.fx('dump'); K.shake(14); await K.wait(.6);
    await K.squash(); await nei('Det så lettere ut på avstand.', 'd_uff');
  });
  S.fl.lodd = 1; s.show('lodd'); drag(0); K.actors = K.actors.filter(a => a.clip !== 'lodd' && a.clip !== 'lodd_velt'); d.stand(); K.save();
};

// ================================================================ the square
SC.torg = {
  music: 'torg', amb: 'ute', near: ['dam', 'tut'],
  async enter(s, from) { const d = K.dott; if (S.fl.fjes) s.show('sover'); const p = { rom: [2.7, .45], tut: [-3.6, .45], dam: [11, -.3], heis: [5.0, -.2] }[from] || [2.7, -.1]; d.x = p[0]; d.y = p[1]; if (from === 'rom' || from === 'tut') d.set('toward', { from: 2, to: 2 }); },
  async arrive(s, from) {
    const d = K.dott; if (from === 'rom') await d.walk(2.7, -.1); if (from === 'tut') { await d.walk(-3.6, -.1); if (S.fl.del2) await d.walk(-4.7, -.2); } if (from === 'dam') await d.walk(10, -.3); if (from === 'heis') { await nei('Heisen går visst rett hjem. Praktisk.', 'd_aha'); return; }
    if (!S.fl.ute) { S.fl.ute = 1; await K.dott.act('wave'); await nei('Hei, sol!', 'd_hei'); await K.wait(.3); await K.prat('Alt her ute har et tommelmerke et sted. Skyen har ett. Bakken har to.', 'Det jeg har på magen, har jeg laget selv. Jeg tror ikke at det teller.', 'Så jeg leter etter det ordentlige. Jeg har sett på begge knærne og under den ene foten.'); }
  },
  hint: () => { const f = S.fl; if (K.has('tommel')) return 'Knadd ligger på gulvet i det hvite huset og venter på tommelen sin. Han er flink til å ligge.'; if (!f.fjes) return 'Ni hoder i en vegg, og de gjesper på ulike tidspunkt. Noen burde ordne det.'; if (!f.sang) return 'Det bor en Tut i det røde huset, det hører jeg på tutingen.'; return 'Veien går mot dammen og har ingen andre planer.'; },
  step(s) { if (S.fl.fjes && K.tick % 40 === 0 && K.dott.x < -4) Lyd.fx('snork' + Math.floor(Math.random() * 3), .14); if (s.tunge > 0 && --s.tunge === 0) s.show('tunge', false); },
  spots: [
    { id: 'hjem', exit: 'rom', box: [2380, 455, 2630, 850], go: [2.7, .45], async fn(f) { if (!f) { Lyd.fx('dor', .6); await K.dott.walk(2.7, 1.1); } return K.go('rom', 'torg'); } },
    { id: 'tut', exit: 'tut', box: [1300, 455, 1575, 835], go: [-3.6, .45], async fn(f) { if (!f) { Lyd.fx('dor', .6); await K.dott.walk(-3.6, 1.2); } return K.go('tut', 'torg'); } },
    { id: 'mur', box: [180, 120, 960, 790], big: 1, go: [-8.3, .1], async fn() {
      if (S.fl.fjes) return nei('Hysj. De sover endelig.'); const v = await K.closeup('fjes', Gaate.fjes); if (!v) return; K.scene.show('sover'); S.fl.fjes = 1; await K.wait(.5); const f = new Figure('i_maane', -9, .9, 2.2); f.scale = .3; K.actors.push(f); Lyd.fx('blas'); await K.wait(.2); Lyd.fx('pop'); const d = K.dott; await K.tween(.7, t => { f.scale = .3 + .5 * t; f.x = lerp(-9, d.x - .3, t); f.y = lerp(.9, -.2, t); f.z = 2.2 + Math.sin(t * Math.PI) * 1.2 - t * 1.9; f.rot = t * 6; }); f.rot = 0; Lyd.fx('klem0', .6); d.mot(f); await K.wait(.35); await d.play('pick', { to: 5 }); K.actors = K.actors.filter(a => a !== f); await d.play('pick', { from: 6 }); await K.showItem('maane', 'Den i midten snorket ut en måne.'); await K.segl1('maane');
    } },
    { id: 'skilt', at: [-1.95, 1, 1.35], r: [.62, .95], go: [-.9, .25], fn: () => nei('Tut bor til venstre, dammen ligger til høyre, og bak den igjen ligger det flate, som blir litt større for hver dag.') },
    { id: 'post', box: [2890, 520, 3080, 850], go: [4.75, .2], async fn() { const s = K.scene; S.fl.post = (S.fl.post || 0) + 1; await K.dott.play('use', { to: 5 }); if (S.fl.post === 1) { Lyd.fx('klikk'); await K.dott.play('use', { from: 5 }); K.dott.stand(); return nei('Post til meg! Nei. Den er til postkassa.', 'd_nei'); } s.show('tunge'); s.tunge = 26; Lyd.fx('blas2'); await K.dott.act('scared'); return S.fl.post === 2 ? nei('Den er i dårlig humør på mandager.') : null; } },
    { id: 'sol', box: [2700, 0, 3100, 130], quiet: 1, fn: async () => { Lyd.fx('lys'); return nei('Sola henger i en tråd. Den er heldigvis ganske tykk.'); } },
    { id: 'taarn', box: [3700, 80, 4080, 560], quiet: 1, fn: () => nei('Der bor Baron Kjevle. Han liker ikke runde ting. Jeg er ganske rund.', 'd_uff') },
    { id: 'dam', exit: 'dam', at: [11.9, -.3, .6], r: [.9, 1.2], go: [11.4, -.3], fn: () => K.go('dam', 'torg') },
  ],
};

// ================================================================ Tut's house
SC.tut = {
  music: 'tut', clips: ['tut_idle', 'tut_snakk', 'tut_dirigere', 'tut_dans'], near: [],
  async enter(s) { const d = K.dott; d.x = -5.6; d.y = -.1; const m = s.mark('tutp'), t = s.tut = new Figure('tut_idle', m[0], m[1], m[2]); t.yaw = t.lyaw = -.5; K.actors.push(t); },
  async arrive(s, from) { const d = K.dott; if (from !== 'lagret') await d.walk(-4.6, -.4); if (S.fl.tuthei) return; await d.walk(1.7, -.35); S.fl.tuthei = 1; K.focus(s.tut, 1.15); const t = (v, x) => K.say('Tut', 's_tut' + v, x, { anim: 'tut_snakk', fig: s.tut }); await t(0, 'Endelig! En tilhører med ører.'); await nei('Jeg har ikke ører.', 'd_nei'); await t(1, 'Da får du stå nærmere.'); await t(4, 'Koret har glemt sangen, og konserten begynner klokka sju. Det gjorde den i går også. Jeg spiller, og så trykker du på hodene i samme rekkefølge.'); K.unfocus(); await SC.tut.sing(s); },
  async sing(s) {
    const d = K.dott; await d.walk(2.3, -.45); const v = await Gaate.kor(s, s.tut); if (!v) return; S.fl.sang = 1; K.save();
    await K.film(async () => {
      await K.say('Tut', 's_tut4', 'De husker den! Alle sammen!', { anim: 'tut_snakk', fig: s.tut }); Lyd.music('kor', { loop: false, fade: .3 }); s.tut.set('tut_dans'); d.dir = 1; d.set('dance'); const b = 60 / 116, t0 = K.tick; let alt = 0; const N = s.kor = { on: true };
      K.cam.tz = 1.14; const hx = K.kol(760), tx = K.kol(1330); SC.tut.step = sc => { const beat = Math.floor((K.tick - t0) / 12 / b * 2); for (let h = 0; h < 5; h++) for (const k of [1, 2, 3]) sc.on.delete(`h${h}_${k}`); if (!N.on) return; for (let h = 0; h < 5; h++) { const q = (beat * 7 + h * 3) % 5; sc.on.add(`h${h}_${q < 2 ? 2 : q < 4 ? 1 : 3}`); } };
      K.cam.follow = null; K.cam.tx = hx; K.cam.ty = .6; K.cam.tyaw = -.35; K.cam.rate = .7; for (let i = 0; i < 4; i++) { await K.wait(8.2); K.cam.tx = i % 2 ? hx : tx; K.cam.tyaw = i % 2 ? -.35 : .4; } N.on = false; SC.tut.step(s); SC.tut.step = null; K.cam.tz = 1; K.cam.rate = 3.2; K.cam.follow = d; s.tut.set('tut_idle'); d.stand();
    });
    SC.tut.step = null; for (let h = 0; h < 5; h++) for (const k of [1, 2, 3]) s.on.delete(`h${h}_${k}`); K.cam.tz = 1; K.cam.rate = 3.2; K.cam.tx = K.cam.ty = null; K.cam.tyaw = 0; K.cam.follow = d; s.tut.set('tut_idle'); d.stand(); Lyd.music('tut');
    await K.say('Tut', 's_tut3', 'Så vakkert. Ta denne. Den har sittet fast i trombonen siden i fjor. Jeg trodde det var høsten.', { anim: 'tut_snakk', fig: s.tut }); await K.showItem('note', 'Et segl med en note på!', 'd_jaa'); await K.segl1('note');
  },
  hint: () => S.fl.sang ? 'Her er vi ferdige. Koret øver videre.' : 'Tut spiller en melodi, og jeg må trykke på hodene i samme rekkefølge.',
  spots: [
    { id: 'ut', exit: 'torg', box: [10, 340, 235, 830], go: [-5.6, -.1], fn: () => { Lyd.fx('dor', .6); return K.go('torg', 'tut'); } },
    { id: 'tut', fig: () => K.scene.tut, go: [2.3, -.45], async fn() { const s = K.scene; if (S.fl.sang) return K.say('Tut', 's_tut2', pick(['Vi øver på torsdager. Og alle andre dager.', 'Har du vurdert å spille bass? Du har kroppen til det.']), { anim: 'tut_snakk', fig: s.tut }); return SC.tut.sing(s); } },
    { id: 'hoder', box: [240, 380, 1330, 700], big: 1, go: [-1.4, -.35], async fn() { const s = K.scene; if (!S.fl.sang) return SC.tut.sing(s); const h = Math.floor(Math.random() * 5); s.show(`h${h}_2`); Lyd.play('s_h' + h); await K.wait(.6); s.show(`h${h}_2`, false); } },
    { id: 'tromme', box: [1890, 680, 2048, 860], go: [3.2, -.5], async fn() { await K.dott.play('use', { to: 5 }); Lyd.fx('dump'); await K.dott.play('use', { from: 5 }); K.dott.stand(); return S.fl.dunk ? null : (S.fl.dunk = 1, K.say('Tut', 's_tut2', 'Jeg ble glad da du kom. Klokka var ti over to.', { anim: 'tut_snakk', fig: K.scene.tut })); } },
  ],
};

// ================================================================ the pond
const vannZ = x => { const a = -5.05, b = 4.95; if (x <= a || x >= b) return 0; return Math.max(0, .06 + .42 * Math.pow(Math.max(0, Math.sin((x - a) / (b - a) * Math.PI)), .7) + .05 * Math.sin(2.2 * x)); };
SC.dam = {
  music: 'dam', amb: 'ute', clips: ['arne_torr', 'arne_torr_snakk', 'arne_vat', 'arne_vat_snakk'], near: ['taarn', 'arkiv'],
  fri: (x, y) => { if (Math.abs(x + .05) < 5.02) return !!S.fl.vann && y < .75 && y > -1.2; },
  ground: (x, y) => S.fl.vann && y > -1.2 && y < 1.2 ? vannZ(x) : null,
  async enter(s, from) { const d = K.dott, p = { torg: [-10.6, -.3], arkiv: [7, .35], taarn: [11.3, -.3] }[from] || [-7, -.3]; d.x = p[0]; d.y = p[1]; if (S.fl.vann) s.show('vann'); SC.dam.wet(s); SC.dam.arne(s); if (from === 'arkiv') d.set('toward', { from: 2, to: 2 }); },
  wet() {},
  arne(s) { K.actors = K.actors.filter(a => !a.arne); const a = s.arne = S.fl.vann ? new Figure('arne_vat', 4.75, .75, 0) : new Figure('arne_torr', -.6, .9, -1.5); a.arne = true; K.actors.push(a); },
  async arrive(s, from) { const d = K.dott; if (from === 'torg') { await d.walk(-9.6, -.3); if (!S.fl.arnehei) { S.fl.arnehei = 1; await d.walk(-5.2, -.35); await SC.dam.talk(s); } } if (from === 'arkiv') await d.walk(7, -.2); if (from === 'taarn') await d.walk(10.3, -.3); },
  async talk(s) {
    const a = (v, x) => K.say('Arne', v, x, { anim: S.fl.vann ? 'arne_vat_snakk' : 'arne_torr_snakk', fig: s.arne });
    if (S.fl.vann) return a('a_s3', pick(['Bare gå over. Jeg er nesten bare rygg.', 'Du kiler litt. Det er greit.', 'Sprutvått. Akkurat som jeg vil ha det.', 'Jeg har telt bølgene. Det er elleve. Den ene er deg.', 'En fisk spurte om veien i går. Jeg sa at det bare er én, og at den går rundt.', 'Den ryggen der har båret en hel symaskin. Den skulle bare over.']));
    if (!S.fl.arne1) { S.fl.arne1 = 1; K.focus([-2.7, .3], 1.12); await a('a_s0', 'Å. Hei. Du har ikke sett en dam?'); await nei('Den pleide å være der du ligger.', 'd_hmm'); await a('a_s1', 'Kjevle skrudde av vannet. Han sa at bølger er for runde.'); await a('a_s3', 'Pumpa står der borte. Jeg har ikke armer, så jeg får ikke gjort så mye.'); K.unfocus(); return; }
    return a('a_s1', pick(['Pumpa står borte ved rørene. Jeg blir her så lenge. Det er det jeg er best til.', 'Jeg har prøvd å gråte en ny dam. Det ble et glass. Jeg drakk det.', 'Det går fint å være tørr. Jeg knirker litt når jeg tenker, men det gjør jeg sjelden etter klokka fire.', 'Jeg husker dammen godt. Den var våt hele veien.']));
  },
  hint: () => { const f = S.fl; if (!f.vann) return 'Dammen er tom. Pumpa har noen rør som peker feil vei. Alle later som om det er naboen.'; if (!f.segl) return 'Det står ARKIV over den store munnen. Jeg tror den er snill.'; return 'Tårnet ser rett på meg, så det er nok dit jeg skal.'; },
  step(s) { if (S.fl.vann && K.tick % 50 === 0 && Math.random() < .5) Lyd.fx('drypp', .25, .2); },
  spots: [
    { id: 'pumpe', box: [420, 420, 820, 860], go: [-8.2, .1], async fn() {
      const s = K.scene, d = K.dott; if (S.fl.vann) return nei('Den går som en klokke som er falt i badekaret.'); const v = await K.closeup('ror', Gaate.ror); if (!v) return;
      await K.film(async () => { K.cam.follow = null; K.cam.tx = 0; K.cam.ty = 0; K.cam.tpitch = .5; K.cam.rate = 1.4; await K.wait(1.1); Lyd.fx('vann'); K.shake(8); s.ror('vann', -1.5); s.show('vann'); await K.tween(2.8, t => { s.ror('vann', -1.5 * (1 - t)); s.arne.z = lerp(-1.5, -.35, t); s.arne.alpha = t > .7 ? 1 - (t - .7) / .3 : 1; }); });
      s.ror('vann', 0); K.cam.tpitch = .24;
      S.fl.vann = 1; s.show('vann'); SC.dam.arne(s); K.cam.rate = 3.2; K.focus([4.2, .3], 1.12); Lyd.fx('seier', .6); await K.say('Arne', 'a_s2', 'Ahh! Sprutvått! Hopp opp på ryggen min, du, så kommer du over.', { anim: 'arne_vat_snakk', fig: s.arne }); K.unfocus();
    } },
    { id: 'arne', fig: () => K.scene.arne, go: () => S.fl.vann ? [3.7, -.05] : [K.dott.x < 0 ? -5.1 : 5.1, -.3], fn: () => SC.dam.talk(K.scene) },
    { id: 'hule', exit: 'arkiv', locked: () => !S.fl.vann && K.dott.x < 0, box: [3020, 440, 3470, 850], go: () => S.fl.vann || K.dott.x > 0 ? [7, .35] : [-5.0, -.3], async fn(f) { if (K.dott.x < 0) return nei('Dammen er tom. Å hoppe over den går ikke, så bred er den.', 'd_uff'); if (!f) await K.dott.walk(7, 1.3); Lyd.fx('klem1'); return K.go('arkiv', 'dam'); } },
    { id: 'grop', if: () => !S.fl.vann, box: [1280, 800, 2820, 1152], big: 1, quiet: 1, go: () => [K.dott.x < 0 ? -5.0 : 5.0, -.35], fn: () => nei('Det er langt ned. Og langt over.') },
    { id: 'skilt', box: [3690, 460, 4030, 860], go: [9.9, .2], fn: () => nei('«Flatt», står det. Skiltet er veldig fornøyd med seg selv.') },
    { id: 'torg', exit: 'torg', at: [-11.9, -.3, .6], r: [.9, 1.2], go: [-10.8, -.3], fn: () => K.go('torg', 'dam') },
    { id: 'taarn', exit: 'taarn', locked: () => !S.fl.vann && K.dott.x < 0, at: [11.9, -.3, .6], r: [.9, 1.2], go: () => S.fl.vann || K.dott.x > 0 ? [11.5, -.3] : [-5.0, -.3], fn: () => K.dott.x < 0 ? nei('Først må jeg over dammen.') : K.go('taarn', 'dam') },
  ],
};

// ================================================================ the archive, which is long
const PAN = ['Bilde én. En klump. Den er ingen ennå.', 'Bilde to. Den samme klumpen, med hender på. Nå er den noen.', 'Bilde tre. Verden. Sola kom først. Så fisken.', 'Bilde fire. Knadd, og en liten en ved siden av. Den lille er meg. Jeg ser så sikker ut. Den ene hånda hans er bak ryggen min.', 'Bilde fem. Baron Kjevle. Ingen på bildet ser på ham.', 'Bilde seks. Baronen ruller over Knadd. Det var en tirsdag.', 'Bilde sju. Et teppe. Ser det kjent ut?', 'Bilde åtte. Tommelen tok han med seg. Uten den kan ingen blåse Knadd opp igjen.'];
const SYM = [['spiral', 4, 'Fire prikker og en spiral. Jeg ble litt svimmel.'], ['sol', 1, 'Én prikk og en sol. Noen har øvd på strålene.'], ['hand', 5, 'Fem prikker og en hånd. Jeg vinker tilbake.'], ['fisk', 2, 'To prikker og en fisk. Den ser på meg.'], ['hus', 3, 'Tre prikker og et hus. Ingen hjemme.']];
SC.arkiv = {
  music: 'arkiv', amb: 'vind', near: [], stepv: 1.5,
  async enter(s, from) { const d = K.dott; d.x = -15.9; d.y = -.1; if (S.fl.segl) { s.show('segl_borte'); return; }
    // gold rays round the seal at the far end, or nobody would find a brown eye on a brown disc
    const p = s.mark('segl'), g = s.glans = new T.Group(); g.position.set(p[0], p[1] - .12, p[2]); K.dyn.add(g); for (let i = 0; i < 11; i++) { const a = -.35 + i / 10 * (Math.PI + .7), c = Math.cos(a), q = Math.sin(a); K.klump('#ffd23a', { ru: .5, em: .55 }).ror([[c * .62, 0, q * .62], [c * (i % 2 ? .82 : .96), 0, q * (i % 2 ? .82 : .96)]], .042).mesh(g); } },
  async arrive(s, from) { if (from !== 'lagret') await K.dott.walk(-15, -.2); if (!S.fl.arkhei) { S.fl.arkhei = 1; Lyd.fx('klem2', .5); await nei('Hallo? Hallo? Hallo?', 'd_hei'); await nei('Det er visst bare én av meg her.'); } },
  step(s) { if (s.glans) { s.glans.visible = !S.fl.segl; const v = K.tick % 40; s.glans.scale.setScalar(v < 10 ? 1 + .16 * Math.sin(v / 10 * Math.PI) : 1); if (v === 0 && !S.fl.segl && !K.near && K.dott && K.dott.x > 5) Lyd.fx('lys', .12); }
    if (K.busy || !K.dott) return; const k = [0, 1, 2, 3, 4, 5, 6, 7].find(i => Math.abs(s.mark('p' + i)[0] - K.dott.x) < 1.1 && !S.fl['pa' + i]); if (k !== undefined && !UI.line) { S.fl['pa' + k] = 1; UI.voiceOver('p' + k, PAN[k]); } },
  hint: () => S.fl.segl ? 'Døra ut er like langt unna som da jeg kom. Er det rettferdig, når jeg har gått hele veien?' : 'Bildene forteller hva som skjedde. Og på søylene er det tegn med prikker under. Seglet er helt i enden.',
  spots: [
    ...PAN.map((t, i) => ({ id: 'p' + i, bare: 1, at: at('p' + i), r: 190, go: () => [K.scene.mark('p' + i)[0], .3], fn: () => { S.fl['pa' + i] = 1; UI.clear(); return K.say(null, 'p' + i, t); } })),
    ...SYM.map(([, n, t], i) => ({ id: 's' + i, bare: 1, box: () => { const p = K.proj(K.scene.mark('s' + i)); return [p.x - 105, p.y - 110, p.x + 105, p.y + 480]; }, go: () => [K.scene.mark('s' + i)[0] - .7, .3], fn: () => { S.fl['sy' + i] = 1; UI.clear(); return nei(t, 'd_hmm'); } })),
    { id: 'segl', if: () => !S.fl.segl, at: at('segl'), r: 150, go: [13.5, .2], async fn() { await K.dott.play('use', { to: 5 }); K.scene.show('segl_borte'); S.fl.segl = 1; await K.dott.play('use', { from: 5 }); await K.showItem('oye', 'Det øyet blunket til meg.', 'd_oi'); if (!S.fl.arklang) { S.fl.arklang = 1; await nei('Og så hele veien tilbake. Fint.', 'd_uff'); } } },
    { id: 'halvveis', bare: 1, box: () => { const p = K.proj([.4, .9, .88]); return [p.x - 130, p.y - 50, p.x + 130, p.y + 60]; }, go: [.4, .1], fn: () => nei('Halvveis. Takk for det.') },
    { id: 'nesten', bare: 1, box: () => { const p = K.proj([7.7, .9, .88]); return [p.x - 130, p.y - 50, p.x + 130, p.y + 60]; }, go: [7.7, .1], fn: () => nei('Skiltet lyver litt.') },
    { id: 'ut', exit: 'dam', box: () => { const p = K.proj(K.scene.mark('ut')); return [0, p.y - 300, p.x + 190, p.y + 330]; }, go: [-16.2, .3], fn: () => K.go('dam', 'arkiv') },
  ],
};

// ================================================================ the tower
SC.taarn = {
  music: 'taarn', amb: 'vind', near: ['tron'],
  async enter(s, from) { const d = K.dott; const p = from === 'tron' ? [2.6, .4] : [-6.4, -.3]; d.x = p[0]; d.y = p[1]; for (const n of ['note', 'maane', 'oye']) if (S.fl['s_' + n]) s.show('segl_' + n); if (S.fl.taarn) { s.on.clear(); s.show('dor_apen'); } },
  async arrive(s, from) {
    const ny = !S.fl.taarnhei && from !== 'tron';
    if (ny) { K.dott.vis = false; await K.film(async () => { klipp(2.6, 1.5, 5.15, 3.3, { p: -.16, yaw: .10, tz: .93, rate: .16, fov: 34 }); await K.wait(.5); for (const v of [.30, .22]) { Lyd.fx('stein', v); K.shake(5); await K.wait(.9); } await K.wait(.7); }); K.dott.vis = true; if (K.scene !== s) return; K.utsnitt = null; K.cam.nyaw = K.cam.ntyaw = null; K.cam.snap = true; }
    if (from !== 'tron' && from !== 'lagret') await K.dott.walk(-5.2, -.3); if (!S.fl.taarnhei) { S.fl.taarnhei = 1; await nei('Så flatt det er her. Selv ekkoet ligger nede.', 'd_uff'); await nei('Det er bare tårnet som har fått lov til å stå.', 'd_hmm'); }
  },
  hint: () => { const f = S.fl; if (f.taarn) return 'Døra er åpen, og heisen er der inne.'; const m = [['note', 'Tut har den med noten på.'], ['maane', 'De ni i veggen på torget har månen.'], ['oye', 'Øyet ligger innerst i arkivet.']].filter(([k]) => !f['s_' + k] && !K.has(k)); return m.length ? 'Døra trenger tre segl. ' + m[0][1] : 'Nå har jeg alle seglene, og de skal i hullene over døra.'; },
  spots: [
    { id: 'dor', exit: 'tron', locked: () => !S.fl.taarn, box: [1440, 30, 2010, 850], go: [2.6, .35], async fn() {
      const s = K.scene, d = K.dott;
      if (!S.fl.taarn) {
        const h = ['note', 'maane', 'oye'].filter(K.has); if (!h.length) { const n = ['note', 'maane', 'oye'].filter(k => S.fl['s_' + k]).length; return nei(n ? `${['', 'Ett', 'To'][n]} på plass. ${n === 1 ? 'To' : 'Ett'} igjen.` : 'Tre hull over døra. En note, en måne og et øye.', 'd_hmm'); }
        for (const k of h) { await d.play('use', { to: 5 }); S.fl['s_' + k] = 1; UI.take(k); s.show('segl_' + k); Lyd.fx('klem0'); Lyd.fx('lys', .6); await d.play('use', { from: 5 }); d.stand(); await K.wait(.2); } K.save();
        const n = ['note', 'maane', 'oye'].filter(k => S.fl['s_' + k]).length; if (n < 3) return nei(n === 1 ? 'Ett på plass. To igjen.' : 'To på plass. Ett igjen.', 'd_aha');
        await K.wait(.5); Lyd.fx('seier'); K.shake(10); await K.wait(.9); Lyd.fx('dor'); s.on.clear(); s.show('dor_apen'); S.fl.taarn = 1; K.save(); await nei('Åpent!', 'd_jaa');
      }
      await d.walk(2.6, 1.2); d.vis = false; const v = S.fl.heis ? true : await K.closeup('heis', Gaate.heis); if (!v) { d.vis = true; d.y = 1.2; await d.walk(2.6, .3); return; } S.fl.heis = 1; K.save(); await K.irisTo(0, null, .4); Lyd.fx('heis'); await K.wait(3.1); return K.go('tron', 'taarn', { cut: true });
    } },
    { id: 'skilt', box: [820, 480, 1160, 860], go: [-2.4, .3], fn: () => nei('«Alt skal flates.» Noen har brukt lang tid på det skiltet.') },
    { id: 'katt', box: () => { const p = K.proj(K.scene.mark('katt')); return [p.x - 150, p.y - 70, p.x + 330, p.y + 60]; }, go: () => [Math.max(-6.4, K.scene.mark('katt')[0] - 1.5), .2], async fn() { Lyd.play('s_snork0', { rate: 1.9, vol: .5 }); return nei('En flat katt. Den maler fortsatt.', 'd_oi'); } },
    { id: 'dam', exit: 'dam', at: [-7.2, -.3, .6], r: [.8, 1.2], go: [-6.6, -.3], fn: () => K.go('dam', 'taarn') },
  ],
};
UI.voiceOver = function (v, t) { if (K.skip) return; const el = $('tekst'); el.textContent = t; el.classList.add('paa'); const d = Lyd.tale(v[0] === 'k' ? 'Baron Kjevle' : null, t) || Lyd.voice(v); const me = this.line = { soft: true }; me.t = K.tick + Math.max(2.4, d + .8) * K.fps; K.until(() => this.line !== me || K.tick > me.t).then(() => { if (this.line === me) { this.line = null; el.classList.remove('paa'); } }); };
