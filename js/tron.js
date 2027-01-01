// KNADD: the throne room and Baron Kjevle, who is a rolling pin and has opinions about round things.
'use strict';
const KX = -.9;
SC.tron = {
  music: () => S.fl.flat ? 'taarn' : S.fl.kjhei ? 'tron' : null, near: ['torg'],
  clips: ['kj_idle', 'kj_snakk', 'kj_le', 'kj_hoppR', 'kj_hoppL', 'kj_tipp', 'kj_rull', 'kj_flat', 'kj_sjokk', 'kj_medalje', 'lodd', 'i_medalje'],
  async enter(s, from) {
    const d = K.dott; d.x = -7; d.y = -.2; if (S.fl.kuppel) s.show('tommel_borte'); const k = s.kj = new Figure('kj_idle', 3.5, .25, 0); k.mode = 'fri'; K.actors.push(k); if (!S.fl.flat && !S.fl.kjhei) k.vis = false;
    if (S.fl.flat) { s.show('lodd_borte'); k.x = KX; k.y = .1; k.set('kj_flat', { from: 2 }); k.mode = 'flat'; SC.tron.weightDown(s); }
    if (from === 'frimerke') { d.x = -3.2; }
  },
  weightDown(s) { const w = s.vekt = new Figure('lodd', KX + 1.75, .75, .02); w.bias = -.1; K.actors.push(w); },
  async arrive(s, from) {
    const d = K.dott, k = s.kj; if (from === 'frimerke') { await SC.tron.k('k_s3', 'Ombestemt deg? Da må jeg flate deg på vanlig måte.'); SC.tron.loop(s); return; }
    await d.walk(-5.9, -.4); if (S.fl.flat) return;
    if (!S.fl.kjhei) {
      S.fl.kjhei = 1; await K.film(async () => { await SC.tron.entre(s); Lyd.music('tron', { fade: 1.5 }); K.focus([(k.x + d.x) / 2 - .4, 0, 1.7], 1.05); await nei('Jeg er Dott. Jeg skal bare hente en tommel.', 'd_hei'); K.focus(k, 1.15); await SC.tron.k('k_s1', 'Tommelen er min. Uten den blir Knadd liggende der han ligger, flat og fin.'); await SC.tron.k('k_s0', 'Rør du den, så ruller jeg over deg. Jeg er ganske flink til det.'); }); K.unfocus(); K.save();
    }
    SC.tron.loop(s);
  },
  // A red floor with nobody on it. Something heavy is rolling somewhere. It stops. It rolls again, nearer.
  async entre(s) {
    const d = K.dott, k = s.kj, c = K.cam, U0 = K.utsnitt, rulle = (v, sek, r = .8) => { Lyd.play('s_rull', { vol: v, rate: r, pan: .7 }); return K.tween(sek, () => K.shake(v * 5)); }; k.vis = false; k.laas = 1; d.stand(); d.vil = 1.2;
    const sk = K.klump('#12030c', { ru: 1, sp: 0, pr: 0, var: 0 }); sk.lu = .004; sk.boks(0, 0, 0, 3.6, 1.05, .012, .005).kule(-1.95, 0, 0, .34, .52, .012).kule(-2.45, 0, 0, .36, .26, .012); const sm = sk.mesh(K.dyn); sm.al = .55; sm.skygge = false; sm.position.set(9, d.y - .1, .03);
    // and the same shadow up the wall, moustache and all
    const vs = K.klump('#12030c', { ru: 1, sp: 0, pr: 0, var: 0 }); vs.lu = .01; vs.boks(0, 0, 1.75, 2.5, .012, 2.7, .005).boks(0, 0, 3.2, 2.9, .012, .42, .005).kule(0, 0, 3.75, .42, .012, .46).ror([[-1.2, 0, 1.75], [-1.75, 0, 1.62], [-2.05, 0, 1.95], [-1.9, 0, 2.2]], t => .17 - .12 * t, { fl: .05 }).ror([[1.2, 0, 1.75], [1.75, 0, 1.62], [2.05, 0, 1.95], [1.9, 0, 2.2]], t => .17 - .12 * t, { fl: .05 }); const vm = vs.mesh(K.dyn); vm.al = .5; vm.skygge = false; vm.position.set(9, 1.75, 0);
    try {
      klipp(-.6, .4, 1.9, 6.4, { p: .10, tz: 1.03, rate: .03, fov: 30 }); await K.wait(1.7); await rulle(.30, .9, .62); await K.wait(1.1); d.vil = .9; await rulle(.5, 1.0, .7); await K.wait(1.3);
      klipp(d.x + .5, d.y, 1.15, 2.9, { p: .09, tz: 1.05, rate: .05, fov: 26 }); await K.wait(.6); Lyd.play('s_rull', { vol: .8, rate: .78, pan: .5 }); await K.tween(1.5, t => { sm.position.x = lerp(7.5, d.x + 2.0, K.easeOut(t)); vm.position.x = lerp(3.5, d.x + .9, K.easeOut(t)); const q = clamp((t - .55) / .35, 0, 1); d.tint = [lerp(1, .36, q), lerp(1, .26, q), lerp(1, .34, q)]; K.shake(4); }); await K.wait(.5); d.set('scared', { loop: false }); await K.wait(1.0);
      klipp(1.1, .2, 1.45, 4.0, { p: .05, tz: 1.02, rate: .04, fov: 28 }); d.tint = null; K.kast(sm); K.kast(vm); k.vis = true; k.yaw = k.lyaw = -.36; k.y = .1; k.x = 6.2; k.bias = 0; k.set('kj_rull'); k.step && k.step(); Lyd.play('s_rull', { vol: 1, rate: .85 }); await K.tween(1.3, t => { k.x = lerp(6.2, 1.1, K.easeOut(t)); K.shake(5); }); await K.wait(.3); await k.play('kj_tipp', { from: 4, to: 0 }); Lyd.fx('dump', .9); K.shake(24); k.set('kj_idle'); await K.wait(1.0);
      klipp(k.x + .05, k.y, 1.50, .95, { p: .02, tz: 1.05, rate: .03, fov: 22 }); await K.wait(1.0); await SC.tron.k('k_oi', 'Nei! Hvem har sluppet inn en kule?'); await K.wait(.4);
      klipp(d.x + .3, d.y, 1.45, 2.3, { p: .04, tz: 1.04, rate: .04, fov: 26 }); d.stand(); d.vil = .7; await K.wait(.5); await nei('Døra sto på gløtt.', 'd_hei'); await K.wait(.3);
      klipp(k.x + .05, k.y, 1.35, 1.8, { p: .03, tz: 1.06, rate: .03, fov: 24 }); await K.wait(.4); await SC.tron.k('k_s0', 'Den står ikke. Ingenting står her. Det er det som er så fint.'); await K.wait(.9);
    } finally { d.tint = null; d.stand(); K.kast(sm); K.kast(vm); k.vis = true; k.bias = 0; k.x = 1.1; k.y = .25; k.laas = 0; k.yaw = 0; k.set('kj_idle'); K.utsnitt = U0 || null; c.nyaw = c.ntyaw = 0; c.snap = true; }
  },
  k: (v, t, clip = 'kj_snakk') => K.say('Baron Kjevle', v, t, { anim: clip, fig: K.scene.kj }),
  // The baron's rounds: from the throne to his cross on the floor and back again.
  async loop(s) {
    const k = s.kj, on = () => K.scene === s && k.mode === 'fri'; if (k.going) return; k.going = true;
    const hop = async x => { while (on() && Math.abs(k.x - x) > .16) { const dir = x > k.x ? 1 : -1, st = Math.min(.95, Math.abs(k.x - x)), x0 = k.x; k.vil = dir > 0 ? .9 : -.9; k.set(dir > 0 ? 'kj_hoppR' : 'kj_hoppL', { loop: false }); for (let i = 1; i <= 6; i++) { await K.wait(1 / 12); if (!on()) return; const t = clamp((i - 1) / 4, 0, 1); k.x = x0 + dir * st * t; if (i === 5) { Lyd.fx('dump', .35, .1); K.shake(3); } } } if (on()) { k.set('kj_idle'); k.vil = 0; } };
    let n = 0; while (on()) {
      await K.wait(1.3); if (!on()) break; await hop(KX); if (!on()) break; const said = ['Her skal jeg stå når de tar bilde av meg.', 'Et fint kryss. Flatt og alt.', 'Jeg står stille nå. Beundre meg.']; if (!K.busy && !UI.line) { UI.voiceOver('k_s2', said[n % 3]); k.set('kj_snakk'); await K.wait(1.6); if (!on()) break; k.set('kj_idle'); } else await K.wait(1.2); n++;
      await K.wait(1.7); if (!on()) break; await hop(3.5); await K.wait(1.2);
    } k.going = false;
  },
  hint: () => { const f = S.fl; if (K.has('tommel') || f.kuppel) return 'Jeg har tommelen. Heisen er til venstre.'; if (f.flat) return 'Nå er veien fri. Tommelen står på sokkelen.'; return f.rullet ? 'Det henger noe tungt over krysset på gulvet, og fra det går det en snor. Noen har tenkt på dette før meg.' : 'Baronen går fram og tilbake. Han stopper alltid på krysset.'; },
  spots: [
    { id: 'heis', exit: 'torg', box: [0, 110, 268, 850], go: [-6.9, -.15], fn: () => K.scene.def.lift() },
    { id: 'snor', box: [325, 0, 450, 600], go: [-4.58, -.15], fn: () => K.scene.def.pull() },
    { id: 'kryss', if: () => !S.fl.flat, box: [1020, 850, 1220, 930], go: [-2.3, -.6], fn: () => nei('Et kryss. Rett over det henger det noe stort.', 'd_hmm') },
    { id: 'sokkel', if: () => !S.fl.kuppel, box: [1540, 340, 1830, 870], go: () => S.fl.flat ? [1.45, -.05] : null, fn: () => K.scene.def.grab() },
    { id: 'sokkel2', if: () => S.fl.kuppel, box: [1540, 340, 1830, 870], go: [1.45, -.05], fn: () => nei('Tom sokkel. Den kledde det.') },
    { id: 'kj', fig: () => K.scene.kj, go: () => S.fl.flat ? [KX - 1.6, -.5] : null, async fn() { if (S.fl.flat) { S.fl.kjprat = (S.fl.kjprat || 0) + 1; return K.say('Baron Kjevle', 'k_flat', S.fl.kjprat % 2 ? 'Jeg har aldri sett taket mitt før. Det er stygt.' : 'Er det slik det er å være flat? Ingen har sagt at det trekker.'); } return SC.tron.k('k_s0', pick(['Ikke stå så rundt.', 'Du har form som en potet.', 'Se, men ikke rør.'])); } },
    { id: 'klokke', box: [905, 40, 1170, 340], go: [-1.7, -.15], quiet: 1, fn: () => nei('Klokka er flat. Fordi tida ikke får plass i den, viser den fire hele dagen.') },
    { id: 'fisk', box: [400, 90, 660, 400], quiet: 1, go: [-4.9, -.2], fn: () => nei('En flat fisk i ramme. Den ser ut som om noen sa «se her» rett før.') },
    { id: 'trone', box: [1960, 60, 2330, 850], go: [4.2, -.3], fn: () => nei('En trone for en som ikke kan sitte.') },
  ],
  async lift() { const f = S.fl; if (K.has('tommel') || f.kuppel) { const d = K.dott; await d.walk(-7.2, -.15); d.vis = false; await K.irisTo(0, null, .4); Lyd.fx('heis'); await K.wait(2.6); return K.go('torg', 'heis', { cut: true }); } return nei('Jeg går ikke uten tommelen.', 'd_nei'); },
  // Going for the thumb while the baron is on his feet.
  async grab() {
    const s = K.scene, d = K.dott, k = s.kj;
    if (S.fl.flat) { await d.play('use', { to: 5 }); s.show('kuppel_borte'); Lyd.fx('plukk', .5); await K.wait(.35); s.show('kuppel_borte', false); s.show('tommel_borte'); S.fl.kuppel = 1; await d.play('use', { from: 5 }); await K.showItem('tommel', 'Tommelen til Knadd! Den er varm ennå.', 'd_jaa'); return; }
    k.mode = 'rull'; const dir = d.x < k.x ? -1 : 1; const stopX = k.x + dir * 1.9; await d.walk(clamp(stopX, -4, 5.4), -.2, true); await SC.tron.k('k_s0', S.fl.rullet ? 'Fingrene vekk!' : 'Hva sa jeg? Fingrene vekk!');
    d.set('scared', { loop: false }); await k.play('kj_tipp'); k.set('kj_rull'); k.bias = 1.5; Lyd.fx('rull'); const x0 = k.x, y0 = k.y, x1 = d.x + (d.x < k.x ? -2.6 : 2.6); let hit = false;
    await K.tween(1.25, t => { k.x = lerp(x0, x1, t); k.y = lerp(y0, d.y - .1, Math.min(1, t * 3)); K.shake(5); if (!hit && Math.abs(k.x - d.x) < .5) { hit = true; d.set('squash', { from: 1, to: 1 }); Lyd.fx('splatt'); } }); await k.play('kj_tipp', { from: 4, to: 0 }); k.bias = 0; k.y = .25; k.set('kj_le'); Lyd.voice('k_le'); await K.wait(1.4); k.set('kj_idle'); await d.play('squash', { from: 3, to: 11 });
    S.fl.rullet = (S.fl.rullet || 0) + 1; let gone = false;
    if (S.fl.rullet === 1 || S.fl.rullet % 3 === 0) gone = await SC.tron.offer(s); if (gone) return;
    d.onframe = f => { if (f >= 16 && f <= 25 && (f - 16) % 3 === 0) Lyd.fx('blas', .8, .08); if (f === 28) { Lyd.fx('pop'); Lyd.fx('boing', .5); } }; await d.play('squash', { from: 12 }); d.onframe = null; d.stand(); if (S.fl.rullet === 1) await nei('Jeg må få ham til å stå stille. Under noe tungt.', 'd_hmm'); K.save(); k.mode = 'fri'; if (!k.going) SC.tron.loop(s); else K.until(() => !k.going, 60).then(() => SC.tron.loop(s));
  },
  async offer(s) {
    const k = s.kj, m = new Figure('i_medalje', k.x - .72, k.y - .75, 1.62); m.scale = .62; await SC.tron.k('k_s2', 'Se der, ja. Du er jo et naturtalent.'); k.set('kj_medalje'); K.actors.push(m); Lyd.fx('plukk', .6); await K.say('Baron Kjevle', 'k_s3', 'Bli liggende. Da får du medalje for årets flateste.');
    const v = await UI.choose(['Nei takk', 'Ja takk']); K.actors = K.actors.filter(a => a !== m); if (v === 0) { await SC.tron.k('k_s0', 'Utakknemlige klump!'); k.set('kj_idle'); return false; } await K.frimerke(); return true;
  },
  // The cord. The weight comes down on the cross, whoever happens to be there.
  async pull() {
    const s = K.scene, d = K.dott, k = s.kj; if (S.fl.flat) { await d.act('pull'); return nei('Den har gjort jobben sin.'); }
    d.mot({ x: -4.9, y: 1 }, true); d.onframe = f => { if (f === 4) Lyd.fx('snor'); }; await d.play('pull', { to: 6 }); d.onframe = null; const rest = d.play('pull', { from: 7 }); K.cam.follow = null; K.cam.tx = KX; K.cam.ty = .2; K.cam.tyaw = 0; K.cam.rate = 5; s.show('lodd_borte'); const w = new Figure('lodd', KX, .1, 4.75); w.bias = .6; K.actors.push(w); Lyd.fx('fall', .9);
    let hit = false; const n = 8; for (let i = 1; i <= n; i++) { await K.wait(1 / 12); w.z = 4.75 * (1 - (i / n) ** 2) + .03; if (i === 2 && k.mode === 'fri' && Math.abs(k.x - KX) < .55) { hit = true; k.mode = 'flat'; UI.clear(); k.set('kj_sjokk', { loop: false }); Lyd.voice('k_oi'); } }
    Lyd.fx('kraesj'); Lyd.fx('dump'); K.shake(50); if (hit) { Lyd.fx('splatt'); k.x = KX; k.y = .1; k.vis = false; await K.wait(1.5); }
    if (!hit) { await K.wait(.7); await rest; d.stand(); k.mode = 'ler'; await SC.tron.k('k_le', pick(['Bom! Ha ha ha!', 'Der står jeg jo ikke engang!', 'For tidlig, kula mi.']), 'kj_le'); Lyd.fx('heis', .6); await K.tween(1.4, t => { w.z = 4.75 * t; }); K.actors = K.actors.filter(a => a !== w); s.show('lodd_borte', false); K.cam.tx = K.cam.ty = null; K.cam.follow = d; K.cam.rate = 3.2; k.set('kj_idle'); k.mode = 'fri'; if (!k.going) SC.tron.loop(s); else K.until(() => !k.going, 60).then(() => SC.tron.loop(s)); S.fl.bom = 1; return S.fl.bomsagt ? null : (S.fl.bomsagt = 1, nei('Jeg må vente til han står på krysset.', 'd_aha')); }
    S.fl.flat = 1; K.save(); await rest; d.stand(); await K.wait(.5); Lyd.music(null); Lyd.fx('rull', .6); k.vis = true; k.set('kj_flat', { from: 0, to: 1, loop: false }); await K.tween(.7, t => { w.x = lerp(KX, KX + 1.75, t); w.y = lerp(.1, .75, t); w.rot = Math.sin(t * Math.PI) * .12; }); w.bias = -.1; w.z = .02; w.rot = 0; s.vekt = w; Lyd.fx('dump'); await K.wait(.3); k.set('kj_flat', { from: 2 }); await K.wait(1.1); await K.say('Baron Kjevle', 'k_flat', 'Å. Slik, ja.'); await K.say('Baron Kjevle', 'k_flat', 'Det er ganske rolig her nede.'); Lyd.music('taarn'); K.cam.tx = K.cam.ty = null; K.cam.follow = d; K.cam.rate = 3.2; await nei('Nå er veien fri!', 'd_jaa');
  },
};
// The other ending: a stamp.
K.frimerke = async function () {
  await K.film(async () => {
    const d = K.dott, s0 = K.scene; await SC.tron.k('k_glad', 'Endelig en med vett! Ligg helt stille.'); await K.irisTo(0, d, .7); Lyd.music(null); const s = await K.shot('frimerke'); K.utsnitt.tz = 1.12; await K.wait(.3); Lyd.fx('frimerke'); K.shake(20); K.iris.x = K.iris.y = .5; await K.irisTo(1, null, .4); await K.wait(.8); await K.say(null, 'b1', 'Dott ble et frimerke. Han ble sendt til Drammen.', { min: 3.4 }); await K.wait(.5);
    K.skip = false; $('bhopp').hidden = true; await UI.choose(['Angre'], true); await K.irisTo(0, null, .5); s.free(); K.scene = null; K.utsnitt = null;
  });
  K.dott.onframe = null; return K.go('tron', 'frimerke', { cut: true });
};
