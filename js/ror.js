// ror.js: a telephone made of clay. It has left home, it stands in the strangest places, and it is always for Berit.
'use strict';
Object.assign(FOLK, { ror: ['Stemmen i røret', '#ffc9a0', 'a_s', 4], berit: ['Berit', '#ffe58a', 'lo_s', 4] });
FARGE['Stemmen i røret'] = '#ffc9a0'; FARGE['Berit'] = '#ffe58a';
(function () {
  // where it stands, its colour, which way it is turned, and what Dott says when he sees it
  const TLF = {
    krok: { p: [-2.5, -1.7], c: '#d8402e', si: 'En telefon med bein. Den må ha gått hjemmefra.' },
    bunn: { p: [-3.3, -1.6], c: '#f2703a', si: 'Den ringer under vann. Da er det vel viktig.' },
    tak: { p: [-1.6, -.9], c: '#e8862a', si: 'En telefon på et tak. Den har sikkert klatret etter dekning.' },
    vidde: { p: [-5.0, -1.9], c: '#d8402e', si: 'Midt på vidda. Så langt har ingen gått for å slå feil nummer.' },
    rot: { p: [2.2, -1.5], c: '#8a5ac8', si: 'Her er det røtter overalt. En av dem er en ledning.' },
    kulisse: { p: [-.9, -1.5], c: '#f0c22e', si: 'En telefon til. Denne er gul.' },
  };
  // The calls come in this order, whichever way he walks. After the last word, sometimes, one of his own
  const SAMT = [
    [['ror: Hallo? Er det Berit?', 'Nei. Det er Dott.', 'ror: Da har jeg slått feil.', 'Det gjør ikke noe.', 'ror: Litt gjør det jo.'], 'Stemmen la på forsiktig, som om noen sov.'],
    [['ror: Berit?', 'Fortsatt Dott.', 'ror: Så rart. Denne gangen snudde jeg nummeret på hodet.', 'Hva er nummeret?', 'ror: Åtte, åtte, åtte, åtte.'], null],
    [['ror: Jeg vet at det ikke er Berit.', 'Nei.', 'ror: Jeg tenkte at hun kanskje hadde kommet innom.', 'Hvordan ser hun ut?', 'ror: Det vet jeg ikke. Hun ringte meg en gang. Det var feil nummer.'], 'Vi var stille sammen en stund. Det er sikkert dyrt.'],
    [['Hallo. Hun er ikke her.', 'ror: Nei. Hvordan er været?', 'Det er mest over meg.', 'ror: Her er det ledning så langt jeg kan se.', 'Er du alene?', 'ror: Ikke akkurat nå.'], null],
    [['ror: Det er bare meg.', 'Berit er fortsatt ikke her.', 'ror: Det var ikke henne jeg ringte til.', 'Hvem ringte du til?', 'ror: Den som pleier å si at hun ikke er her.'], 'Røret var varmt etterpå. Jeg vet ikke hvem av oss det kom fra.'],
  ];
  const GANG = ['', 'Ja. Én gang.', 'Ja. To ganger.', 'Ja. Tre ganger.', 'Ja. Fire ganger.', 'Ja. Fem ganger.'];
  const TOMT = ['Summetone. Den holder en god tone.', 'Jeg ringte til meg selv. Det var opptatt.', 'Jeg sa hallo til ingen. For en gangs skyld var det riktig nummer.'];
  const H0 = .42;  // how long its legs are
  // the note of the ring lies in the key of the song that is playing
  const tone = (n, i, v, w = 0) => { const q = (K.TAKT || {})[Lyd.songName], gr = q ? (q[2] > 6 ? q[2] - 12 : q[2]) : 0; Lyd.play(n, { vol: v, when: w, rate: 2 ** ((gr + [0, 2, 4, 7, 9][(i % 5 + 5) % 5] + 12 * Math.floor(i / 5)) / 12) }); };
  // the telephone itself. The receiver lives in the world, so that it can leave
  const bygg = (s, x, y, z, farge, vri = 0, ST = 1.2) => {
    const g = new T.Group(); g.position.set(x, y, z); g.rotation.z = vri; g.scale.setScalar(ST); K.dyn.add(g); const kr = pgr(g, 0, 0, H0), mork = '#3a2430';
    const kropp = pdel(kr, farge, k => { k.f(farge, { ru: .55, sp: .5, pr: .5 }).boks(0, 0, .10, .66, .50, .20, .08).boks(0, .04, .27, .46, .36, .22, .09); for (const i of [-1, 1]) k.boks(i * .17, .04, .42, .07, .20, .12, .03); });
    const sk = pgr(kr, 0, -.235, .235); sk.rotation.x = Math.PI / 2 - .42; pdel(sk, '#fbf0dc', k => { k.f('#fbf0dc', { ru: .5, pr: .3 }).kule(0, 0, 0, .185, .185, .045, { n: 20 }); for (let i = 0; i < 9; i++) { const a = -.5 + i * .62; k.f(mork, { ru: .8 }).kule(Math.cos(a) * .125, Math.sin(a) * .125, .036, .026, .026, .012); } k.f(farge).kule(0, 0, .04, .055, .055, .02); });
    const O = [-1, 1].map(i => poye(kr, i * .105, -.155, .455, .075, farge, '#5a3a7a')); O.forEach(o => o.aapne(1));
    const B = ben(g, { h: H0 + .04, b: .17, r: .045, c: mork, sko: farge }), R = new T.Group(); K.dyn.add(R); R.scale.setScalar(ST);
    pdel(R, farge, k => { k.f(farge, { ru: .55, sp: .5, pr: .5 }).ror([[-.33, 0, .01], [-.24, 0, .085], [0, 0, .11], [.24, 0, .085], [.33, 0, .01]], .055).kule(-.33, 0, -.03, .11, .11, .085).kule(.33, 0, -.03, .11, .11, .085).f(mork, { ru: .9 }).kule(-.33, 0, -.095, .07, .07, .03).kule(.33, 0, -.095, .07, .07, .03); });
    const P = [...Array(15)].map((_, i) => pdel(K.dyn, i % 2 ? farge : mork, k => k.f(i % 2 ? farge : mork, { ru: .7 }).kule(0, 0, 0, .042, .042, .042, { n: 8 }))), v = new T.Vector3(), a = new T.Vector3(), b = new T.Vector3();
    const t = { s, g, kr, sk, O, R, P, B, farge, vri, ende: 1, oppe: 0, rist: 0, neste: K.tick + 30, hvil() { v.set(0, .04, .56); kr.localToWorld(v); return v; },
      ledn() { g.updateMatrixWorld(true); R.updateMatrix(); const en = t.ende; a.set(.31 * en, .06, .08); kr.localToWorld(a); b.set(.33 * en, 0, -.10).applyMatrix4(R.matrix); const L = a.distanceTo(b), h = Math.max(.10, 1.05 - L * .55); P.forEach((m, i) => { const q = i / 14; m.position.set(lerp(a.x, b.x, q) + Math.sin(q * 3.14) * .16 * en, lerp(a.y, b.y, q) - Math.sin(q * 3.14) * .10, Math.max(z + .05, lerp(a.z, b.z, q) - Math.sin(q * 3.14) * h * .55)); }); },
      steg() {
        const r = t.rist > 0 ? t.rist : 0; if (r) t.rist = Math.max(0, r - 1 / 12); kr.rotation.y = r ? Math.sin(K.tick * 2.6) * .09 : Math.sin(K.tick * .07 + x) * .018; kr.position.z = H0 + (r ? Math.abs(Math.sin(K.tick * 1.9)) * .07 : 0) + (t.taa || 0);
        if (!t.oppe) { const h = t.hvil(); R.position.copy(h); R.position.z += r ? Math.abs(Math.sin(K.tick * 2.6 + .5)) * .13 : 0; R.rotation.set(0, kr.rotation.y + (r ? Math.sin(K.tick * 2.6 + 1) * .12 : 0), g.rotation.z); }
        const d = t.ser || K.dott; if ((K.tick + Math.round(x * 7)) % 47 === 0) O.forEach(o => o.blunk()); O.forEach(o => o.se(clamp((d.x - g.position.x) * .5, -1, 1), t.ser ? 0 : .35)); t.ledn(); },
      ring(v = .6) { t.rist = 1.15; K.fra([g.position.x, g.position.y, g.position.z + 1], () => tone('s_ring', 0, v)); },
      async gaa(x1, f = 1.7) { const x0 = g.position.x, n = Math.max(1, Math.ceil(Math.abs(x1 - x0) / f * 12)), r = Math.sign(x1 - x0); for (let i = 1; i <= n; i++) { g.position.x = lerp(x0, x1, i / n); g.rotation.z = r * .75; B(i * .9); if (i % 4 === 1) K.fra(g.position.toArray(), () => Lyd.fx('steg' + (i >> 2) % 4, .3)); await K.wait(1 / 12); } B(0); await K.smooth(.25, q => { g.rotation.z = r * .75 * (1 - q) + vri * q; }); },
      // the receiver goes for a walk of its own
      async til(p, ro, tid = .5, bue = .25) { t.oppe = 1; const p0 = R.position.clone(), r0 = R.rotation.clone(); await K.smooth(tid, q => { const e = K.ease(q); R.position.set(lerp(p0.x, p[0], e), lerp(p0.y, p[1], e), lerp(p0.z, p[2], e) + Math.sin(q * Math.PI) * bue); R.rotation.set(lerp(r0.x, ro[0], e), lerp(r0.y, ro[1], e), lerp(r0.z, ro[2], e)); }); R.position.set(...p); R.rotation.set(...ro); },
      async legg() { const h = t.hvil().clone(); await t.til(h.toArray(), [0, 0, g.rotation.z], .4, .3); t.oppe = 0; Lyd.fx('klem1', .5); K.fra(g.position.toArray(), () => tone('s_ring', 0, .12)); await K.smooth(.2, q => { kr.scale.z = 1 - Math.sin(q * Math.PI) * .14; }); kr.scale.z = 1; },
      vekk() { K.kast(g); K.kast(R); P.forEach(K.kast); } };
    B(0); t.steg(); return t;
  };
  // the receiver against his cheek, standing on end
  const oere = (d, sd) => { const k = d.scale || 1; return [[d.x + sd * .47 * k, d.y - .20 * k, d.z + 1.56 * k], [0, sd * 1.36, 0]]; };
  // they talk: his face when he says something, the dial when it is the other one
  const snakk = async (s, t, L, sd) => {
    const d = K.dott, k = d.scale || 1, x = t.g.position.x, y = t.g.position.y, z = t.g.position.z; let i = 0; for (const l of L) {
      const m = /^(ror|berit): (.*)$/s.exec(l); if (!i) klipp((d.x + x) / 2, y, z + 1.12 * k, 2.75 * k, { p: .05, tz: 1.05, rate: .04 }); else if (m) klipp(x - sd * .22, y, z + .95, 1.55, { p: .10, tz: 1.05, rate: .05, yaw: sd * .10 }); else klipp(d.x + sd * .16, d.y, d.z + 1.50 * k, 1.75 * k, { p: .03, tz: 1.04, rate: .04, yaw: -sd * .10 }); i++;
      if (m) { t.prater = 1; try { await K.si(m[1], m[2]); } finally { t.prater = 0; } } else await K.dottSay(l); }
  };
  // while somebody is speaking in there, the dial shakes a little, like a mouth that is not used to it
  const munnen = t => { if (t.prater && UI.line) { const a = Math.sin(K.tick * 2.1) * .30 + Math.sin(K.tick * 3.7) * .16; t.sk.rotation.z = a; t.R.position.z += Math.sin(K.tick * 2.3) * .012; t.kr.scale.x = 1 + Math.sin(K.tick * 1.9) * .025; } else { t.sk.rotation.z *= .6; t.kr.scale.x = 1; } };
  const ta = async (s, t, fn) => {
    const d = K.dott, x = t.g.position.x, y = t.g.position.y, sd = d.x < x ? 1 : -1, c = K.cam, U0 = K.utsnitt; t.rist = 0; await K.film(async () => {
      let gx = x - sd * 1.12; if (!K.fri(s, gx, y - .05)) gx = x + sd * 1.12; if (Math.hypot(gx - d.x, y - .05 - d.y) > .12) await d.walk(gx, y - .05); const e = gx < x ? 1 : -1; t.ende = e; try {  // the thread hangs from the end he speaks into
         d.stand(); d.motHalvt(t.g.position, .28); await fn(e, d); } finally { K.utsnitt = U0 || null; c.nyaw = c.ntyaw = 0; c.snap = true; t.taa = 0; t.prater = 0; } }); K.unfocus(); };
  const loeft = async (t, sd, d) => { Lyd.fx('klem2', .4); K.smooth(.45, q => { t.taa = .16 * K.ease(q); }).catch(() => {}); await t.til(...oere(d, sd), .5, .35); await K.wait(.25); };
  // one of the five
  const feil = async (s, t) => ta(s, t, async (sd, d) => {
    const n = Math.min(S.fl.ringt || 0, 4), [L, etter] = SAMT[n]; klipp((d.x + t.g.position.x) / 2, t.g.position.y, t.g.position.z + 1.12, 3.2, { p: .06, tz: 1.03, rate: .04 }); await K.dottSay(TLF[s.name].si); await loeft(t, sd, d); await snakk(s, t, L, sd); await K.wait(n === 3 ? 1.6 : .5); await t.legg(); S.fl.ringt = n + 1; S.fl['ror_' + s.name] = 1; K.save(); if (etter) { klipp(d.x + sd * .16, d.y, d.z + 1.50, 1.9, { p: .03, tz: 1.04, rate: .04 }); await K.wait(.4); await K.dottSay(etter); } await K.wait(.3); });
  // behind the scenery. She has a telephone of her own, and somebody has walked a long way
  const berit = async (s, t) => ta(s, t, async (sd, d) => {
    const n = Math.min(S.fl.ringt || 0, 5), X = t.g.position.x, Y = t.g.position.y, Z = t.g.position.z; klipp((d.x + X) / 2, Y, Z + 1.12, 3.2, { p: .06, tz: 1.03, rate: .04 }); if (!s.berit0) await K.dottSay(TLF.kulisse.si); s.berit0 = 1; await loeft(t, sd, d);
    await snakk(s, t, ['berit: Hallo? Det er Berit.', 'Det er Dott.', 'berit: Å. Da har jeg slått feil igjen.', 'Nei. Nå ble det riktig.', 'berit: Er det noen som har spurt etter meg?'], sd);
    klipp(d.x + sd * .16, d.y, d.z + 1.5, 1.75, { p: .03, tz: 1.04, rate: .04, yaw: -sd * .1 }); if (!n) { await K.dottSay('Nei. Men jeg har gått mye ute.'); await K.wait(.4); await snakk(s, t, ['berit: Da prøver jeg en annen gang.'], sd); await t.legg(); s.berit1 = 1; return; }
    await K.dottSay(GANG[n]); await K.wait(.5); const r = s.tlf2 = bygg(s, X + sd * 5.6, Y - .02, Z, '#d8402e', -t.vri); r.ser = { x: X, y: Y }; r.oppe = 0; r.ring(.35); await K.wait(.5); klipp(X + sd * .8, Y, Z + 1.1, 4.4, { p: .05, tz: 1.02, rate: .03 }); d.motHalvt(r.g.position, .5); r.ring(.5); await r.gaa(X + sd * 1.32, 2.1); await K.wait(.6); r.ring(.6); await K.wait(1.2);
    klipp((d.x + X) / 2, Y, Z + 1.3, 2.6, { p: .03, tz: 1.04, rate: .04 }); await K.dottSay('Et øyeblikk, Berit. Det er til deg.'); t.taa = 0; t.ser = r.g.position; klipp(X + sd * .66, Y, Z + 1.0, 2.5, { p: .06, tz: 1.08, rate: .025 }); await sammen(t, r, sd); d.motHalvt({ x: d.x - sd * 3, y: d.y }, .5);
    await mumle(t, r, 5); klipp(X - sd * .5, Y, Z + 1.35, 3.6, { p: .05, tz: 1.03, rate: .03 }); mumle(t, r, 4).catch(() => {}); await K.wait(1.2); await K.dottSay('Jeg hørte ikke hva de sa. De sa det lenge.'); S.fl.ror_par = 1; K.save(); await K.wait(.6);
  });
  // two receivers head to foot, so that both have something to say and something to listen to
  const sammen = async (t, r, sd, fort) => { const X = (t.g.position.x + r.g.position.x) / 2, Y = t.g.position.y - .12, Z = t.g.position.z + 1.42 * t.g.scale.x / 1.2, q0 = .16 * t.g.scale.x / 1.2, a = [X - sd * q0, Y, Z], b = [X + sd * q0, Y, Z]; t.ser = r.g.position; r.ser = t.g.position; if (fort) { for (const [q, p, v] of [[t, a, -1], [r, b, 1]]) { q.oppe = 1; q.R.position.set(...p); q.R.rotation.set(0, sd * v * 1.5, 0); q.O.forEach(o => o.aapne(.62)); q.steg(); } return; } r.til([X + sd * .5, Y, Z + .1], [0, sd * 1.5, 0], .5, .3).catch(() => {}); await t.til([X - sd * .5, Y, Z + .1], [0, -sd * 1.5, 0], .5, .3); await K.wait(.35); r.til(b, [0, sd * 1.5, 0], .3, 0).catch(() => {}); await t.til(a, [0, -sd * 1.5, 0], .3, 0); for (const q of [t, r]) q.O.forEach(o => o.aapne(.62)); Lyd.fx('klem0', .4); tone('s_leire', 2, .3); tone('s_leire', 4, .25, .12); };
  const mumle = async (t, r, n) => { for (let i = 0; i < n; i++) { const q = i % 2 ? r : t; q.prater = 1; q.mumler = 1; K.fra(q.g.position.toArray(), () => Lyd.voice(i % 2 ? 'a_s' + i % 4 : 'lo_s' + (i + 1) % 4, { vol: .35 })); await K.smooth(.55, u => { q.sk.rotation.z = Math.sin(u * 19) * .3; q.kr.position.y = Math.sin(u * 9) * .02; }); q.prater = 0; await K.wait(.18 + Math.random() * .3); } };
  // ---------------------------------------------------------------- it stands there from the moment he comes in
  const pf0 = K.paafunn; K.paafunn = s => {
    pf0(s); const q = TLF[s.name]; s.tlf = s.tlf2 = null; if (!q || !S.fl.del2 || S.fl.ferdig2 && !S.fl.ringt) return; const [x, y] = q.p, z = s.gulv(x, y) || 0; const t = s.tlf = bygg(s, x, y, z, q.c, x > 0 ? -.22 : .22); s.ekstra = s.ekstra || [];
    if (s.name === 'kulisse' && S.fl.ror_par) { const sd = 1; t.vri = 0; const r = s.tlf2 = bygg(s, x + sd * 1.32, y - .02, z, '#d8402e', 0); sammen(t, r, sd, 1); }
    s.ekstra.push({ id: 'telefon', at: [x, y, z + .75], r: [.5, .72], foran: .3, go: null, fn: () => bruk(s) });
  };
  const venter = s => s.name === 'kulisse' ? !S.fl.ror_par && !s.berit1 : !S.fl['ror_' + s.name];
  const bruk = async s => {
    const t = s.tlf; if (!t) return; if (venter(s) && !(K.herdet && K.herdet(s.name))) return s.name === 'kulisse' ? berit(s, t) : feil(s, t); K.dott.mot(t.g.position);
    if (s.name === 'kulisse' && S.fl.ror_par) { for (let i = 0; i < 3; i++) K.fra(t.g.position.toArray(), () => tone('s_leire', 5, .3, i * .42)); await K.wait(.9); const n = s.optN = (s.optN || 0) + 1; return K.prat(n % 2 ? 'Opptatt.' : 'De sier ikke så mye lenger. De lar bare være å legge på.'); }
    if (K.herdet && K.herdet(s.name)) { Lyd.play('s_porselen', { vol: .4 }); return; } t.oppe = 0; Lyd.fx('klem1', .4); await K.smooth(.35, q => { t.kr.scale.z = 1 - Math.sin(q * Math.PI) * .16; }); tone('s_leire', 0, .22); tone('s_leire', 2, .16, .02); await K.wait(.5); const n = S.fl.ror_t = (S.fl.ror_t || 0) + 1; return K.prat(TOMT[(n - 1) % TOMT.length]);
  };
  const ps0 = K.pfSteg; K.pfSteg = s => {
    ps0(s); if (!s) return; for (const t of [s.tlf, s.tlf2]) if (t) { t.steg(); munnen(t); }
    const t = s.tlf; if (!t || K.robot) return; const ledig = K.mode === 'gaa' && !K.busy && !K.near && !UI.line && !K.inCut; if (s.name === 'kulisse' && S.fl.ror_par) { if (ledig && K.tick % 160 === 0) mumle(t, s.tlf2, 2).catch(() => {}); return; }
    if (venter(s) && !(K.herdet && K.herdet(s.name)) && ledig && K.tick >= t.neste) { const L = Math.abs(K.dott.x - t.g.position.x); t.ring(clamp(.62 - L * .035, .22, .6)); t.ganger = (t.ganger || 0) + 1; t.neste = K.tick + 12 * Math.min(26, 5 + t.ganger * 3); }  // it does not give up, but it is polite about it
  };
  // they are asked to the party like everybody else, and they come together
  const gi0 = K.gjesterInn; if (gi0) K.gjesterInn = function (s) { const J = gi0.call(this, s); if (S.fl.ror_par) { const a = s.tlf = bygg(s, 1.75, -2.35, 0, '#f0c22e', 0, .66), b = s.tlf2 = bygg(s, 2.42, -2.37, 0, '#d8402e', 0, .66); sammen(a, b, 1, 1); } return J; };
  const gs0 = K.gjesterSteg; if (gs0) K.gjesterSteg = function (s) { gs0.call(this, s); if (s.tlf && s.tlf2 && s.name !== 'kulisse') { const b = K.tick * .55; for (const t of [s.tlf, s.tlf2]) { t.steg(); t.kr.position.z = H0 + Math.abs(Math.sin(b)) * .06; } } };
  K.TLF = TLF;
})();
