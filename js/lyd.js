// KNADD: sound. Everything goes through Web Audio, so loops are seamless and the mix can be turned down under speech.
'use strict';
// the snowmen and the voices on the radio share a mouth
const SOM = { 'Den første': 'Snømann', 'Den andre': 'Snømann', 'Den tredje': 'Snømann', 'Den fjerde': 'Snømann', 'Den femte': 'Snømann' }, STEM = { 'Den første': 1, 'Den andre': 1.05, 'Den tredje': .96, 'Den fjerde': 1.09, 'Den femte': .92 };
const Lyd = K.lyd = {
  ctx: null, buf: new Map(), raw: new Map(), song: null, songName: null, amb: null, ambName: null, vol: { m: .92, s: .95, v: 1.05 }, set: { m: 1, s: 1, v: 1 }, on: true,
  PAD: .12,
  // Phones have a switch on the side that silences this kind of sound. A quiet, looping media element tells the phone that this is playback, like a film, and then the switch no longer applies.
  unlock() { try { if (!this.el) { const e = this.el = new Audio('assets/lyd/stille.mp3'); e.loop = true; e.preload = 'auto'; e.setAttribute('playsinline', ''); e.volume = .01; } if (this.el.paused) { const p = this.el.play(); p && p.catch && p.catch(() => {}); } } catch (e) {} },
  level(k, v) { this.set[k] = v; if (this.ctx) { const t = this.ctx.currentTime, g = this[k].gain; g.cancelScheduledValues(t); g.setTargetAtTime(this.vol[k] * v, t, .04); if (k === 's') this.l.gain.setTargetAtTime(.5 * v, t, .04); } try { localStorage.setItem('knadd-styrke', JSON.stringify(this.set)); } catch (e) {} },
  // How loud the game is right now, 0 to 1. Used by the little meter in the menu.
  meter() { if (!this.an) return 0; const d = this.anD; this.an.getFloatTimeDomainData(d); let s = 0; for (let i = 0; i < d.length; i += 4) s += d[i] * d[i]; return Math.min(1, Math.sqrt(s / (d.length / 4)) * 4.2); },
  init() {
    if (this.ctx) return; const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
    const c = this.ctx = new A(); this.master = c.createGain(); const cm = c.createDynamicsCompressor(); cm.threshold.value = -7; cm.knee.value = 8; cm.ratio.value = 9; cm.attack.value = .003; cm.release.value = .16; this.master.connect(cm); this.an = c.createAnalyser(); this.an.fftSize = 2048; this.anD = new Float32Array(2048); cm.connect(this.an); cm.connect(c.destination);
    try { Object.assign(this.set, JSON.parse(localStorage.getItem('knadd-styrke')) || {}); } catch (e) {}
    for (const b of ['m', 's', 'v', 'l']) { this[b] = c.createGain(); this[b].connect(this.master); }
    for (const b of ['m', 's', 'v']) this[b].gain.value = this.vol[b] * this.set[b]; this.l.gain.value = .5 * this.set.s;
    // small speakers swallow the bass, so the middle of the music is lifted a little
    const q = c.createBiquadFilter(); q.type = 'peaking'; q.frequency.value = 900; q.Q.value = .6; q.gain.value = 3; this.m.disconnect(); this.m.connect(q); q.connect(this.master);
    // the voices were recorded in a cupboard: a little less chest, a little more teeth
    { const L = [['lowshelf', 230, .7, -4.5], ['peaking', 1500, .7, 2], ['highshelf', 2500, .7, 5.5]].map(([t, f, Q, g]) => { const e = c.createBiquadFilter(); e.type = t; e.frequency.value = f; if (t === 'peaking') e.Q.value = Q; e.gain.value = g; return e; }), w = c.createGain(); w.gain.value = 1.14; this.v.disconnect(); this.v.connect(L[0]); L[0].connect(L[1]); L[1].connect(L[2]); L[2].connect(w); w.connect(this.master); }
    this.master.gain.value = this.on ? 1 : 0;
  },
  // Must run inside a tap: phones only allow sound after one.
  wake() { this.init(); this.unlock(); const c = this.ctx; if (!c) return; if (c.state !== 'running') c.resume().catch(() => {}); const s = c.createBufferSource(); s.buffer = c.createBuffer(1, 1, 22050); s.connect(c.destination); s.start(0); },
  mute(v) { this.on = !v; if (this.ctx) this.master.gain.setTargetAtTime(v ? 0 : 1, this.ctx.currentTime, .05); },
  has(n) { return K.man.lyd.includes(n); },
  // Short sounds come in two bundles: what the first room needs, and the rest. Songs and places are files of their own.
  pakke(i) { const P = this.pk || (this.pk = {}); const go = n => K.nett('assets/lyd/pakke' + i + '.json' + (n ? '?r=' + n : '')).then(r => { if (!r.ok) throw new Error('pakke' + i + ' ' + r.status); return r.json(); }).catch(e => n < 3 ? new Promise(ok => setTimeout(ok, 400 * (n + 1))).then(() => go(n + 1)) : Promise.reject(e)); return P[i] || (P[i] = go(0).catch(() => { delete P[i]; return {}; })); },
  fetch(n) { if (!this.raw.has(n)) this.raw.set(n, n[0] === 'm' || n[0] === 'l' ? K.nett('assets/lyd/' + n + '.mp3').then(r => r.ok ? r.arrayBuffer() : null).catch(() => null) : this.pakke((K.man.senere || []).includes(n) ? 2 : 1).then(o => o[n] ? K.raa(o[n]) : null)); return this.raw.get(n); },
  async get(n) {
    if (this.buf.has(n)) return this.buf.get(n); if (!this.ctx || !this.has(n)) return null; const a = await this.fetch(n); if (!a) { this.raw.delete(n); return null; } if (this.buf.has(n)) return this.buf.get(n);
    let b = null; try { b = await new Promise((ok, no) => { const p = this.ctx.decodeAudioData(a.slice(0), ok, no); p && p.catch && p.catch(no); }); } catch (e) {} if (b) this.buf.set(n, b); if (n[0] !== 'm') this.raw.delete(n); return b;
  },
  preload(list, prog) { let n = 0; return Promise.all(list.map(x => this.fetch(x).then(() => prog && prog(++n / list.length)))); },
  decode(list) { return Promise.all(list.map(x => this.get(x))); },
  // where in the picture the next sounds come from. K.fra(thing, fn) sets it while fn runs
  hvor: 0,
  play(n, { vol = 1, rate = 1, bus = 's', pan = bus === 's' && n[0] === 's' ? this.hvor : 0, when = 0 } = {}) {
    if (!this.ctx || K.skip || !this.on) return null; const go = b => { if (!b) return null; const c = this.ctx, s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.playbackRate.value = rate; g.gain.value = vol; s.connect(g); if (pan && c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = pan; g.connect(p); p.connect(this[bus]); } else g.connect(this[bus]); s.start(when ? c.currentTime + when : 0); s.g = g; return s; };
    const b = this.buf.get(n); if (b) return go(b); this.get(n).then(go); return null;
  },
  // Sound effect with a little variation, so that footsteps and pops never repeat exactly.
  fx(n, vol = 1, vary = .05) { if (n === 'feil' && K.near && K.near.B && K.near.B.ryk) K.near.B.ryk(); return this.play('s_' + n, { vol, rate: 1 + rnd(-vary, vary) }); },
  // What people say, said out loud. Every line lies in a bundle for its land; until the bundle is here, the little voices do the job.
  taleinn() { return this.tp || (this.tp = fetch('assets/tale.json').then(r => r.ok ? r.json() : null).then(j => (this.tj = j)).catch(() => (this.tp = null))); },
  taledeler(g) { const n = this.tj && this.tj.d && this.tj.d[g]; return n ? Array.from({ length: n }, (_, i) => `tale_${g}_${i}.mp3`) : [`tale_${g}.mp3`]; }, // the thickest bundles are cut into slices; tools/tale.py says how many
  talepakke(g) { const T_ = this.tb || (this.tb = {}); return T_[g] || (T_[g] = Promise.all(this.taledeler(g).map(f => K.nett('assets/lyd/' + f).then(r => r.ok ? r.arrayBuffer() : Promise.reject()))).then(L => { if (L.length < 2) return L[0]; const b = new Uint8Array(L.reduce((n, q) => n + q.byteLength, 0)); let i = 0; for (const q of L) { b.set(new Uint8Array(q), i); i += q.byteLength; } return b.buffer; }).then(b => (T_[g].b = b)).catch(() => { delete T_[g]; return null; })); },
  talenr(who, t) { const s = (who || '') + '|' + t; let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0; return h.toString(36); },
  // how a line is meant to be said, so the body can do the same: 1 low, 2 to the whole room, 3 a sentence that stops half way
  humor(who, t) { const J = this.tj, h = J && J.h; return h ? h[this.talenr(SOM[who] || who, t.trim())] || 0 : 0; },
  taleord(who, t) { const J = this.tj; if (!J) return null; t = t.trim(); const w = SOM[who] || who, f = x => J.i[this.talenr(w, x)]; const q = f(t); if (q) return [q]; const S_ = t.split(/(?<=[.!?…»])\s+/).map(x => f(x) || x.length); return S_.length > 1 && S_.some(Array.isArray) ? S_ : null; },
  taleklar(st) { if (!this.tj) { this.taleinn(); return; } const m = /^land(\d)$/.exec(st || ''); for (const g of ['start', 'land', ...(m ? [m[0]] : []), ...(S.fl && S.fl.del2 ? ['mer'] : [])]) if (this.tj.p.includes(g)) this.talepakke(g); },
  // Some bodies are heard before the mouth is: [sound, how loud, how much of it is over before the first word]
  KROPP: { 'Jøkul': ['kr_jokul', .5, .62], 'Formann Murstein': ['kr_mur', .5, .22], 'Herr Skål': ['kr_skaal', .32, .34], 'Kaptein Kork': ['kr_kork', .34, .30], 'Baron Kjevle': ['kr_kjevle', .42, .40], 'Fru Glasur': ['kr_glasur', .34, .38], 'Mor Mose': ['kr_mose', .42, .44], 'Åre': ['kr_aare', .4, .36], 'Halvor': ['kr_halvor', .5, .70], 'Stempel': ['kr_stempel', .5, .18] },
  forlyd(who, ut, rate) { // when somebody takes the floor, and after that now and then
    const q = this.KROPP[who], sist = this.sagtav; this.sagtav = who; if (!q) return 0; const n = this.fln = (this.fln || 0) + 1, N = (this.flt = this.flt || {})[who] = (sist === who ? (this.flt || {})[who] || 0 : -1) + 1; if (sist === who ? N % 4 : n % 2 && K.tick - (this.flk || -999) < 200) return 0;
    this.flk = K.tick; this.play('s_' + q[0], { vol: q[1], rate: rnd(.92, 1.1) }); return q[2] + (this.buf.has('s_' + q[0]) ? 0 : .12);
  },
  // Only the radio still speaks clay. What it means stands underneath, for those who can read
  LEIRSKE: new Set(['Radioen']),
  tale(who, t) { // says it, and returns how long it takes; 0 when there is no such recording
    if (!this.ctx || !this.on || K.skip) return 0; const O = this.taleord(who, t); if (!O) return 0; const g = this.tj.p[O.find(Array.isArray)[0]], P = this.talepakke(g); let tot = 0; const D = []; for (const q of O) { if (Array.isArray(q)) { D.push([q, tot]); tot += q[3] + (O.length > 1 ? .26 : 0); } else tot += q * .06 + .15; }
    if (!P.b) return 0; this.hush(); const nr = this.tnr, foer = this.forlyd(who), t0 = this.ctx.currentTime + foer, rate = (STEM[who] || 1) * (who === 'Dott' ? K.lyst() : 1), mine = this.tnoder = [], ut = this.munn(this.kilde || (who === 'Dott' ? K.dott : null)); for (const [q, naar] of D) new Promise((ok, no) => { const p = this.ctx.decodeAudioData(P.b.slice(q[1], q[1] + q[2]), ok, no); p && p.catch && p.catch(no); }).then(b => { if (this.tnr !== nr) return; if (this.leirsk || this.LEIRSKE.has(who)) b = this.tilleirsk(b, q[4]); const s = this.ctx.createBufferSource(); s.buffer = b; s.playbackRate.value = rate; s.connect(ut); s.start(Math.max(this.ctx.currentTime, t0 + naar / rate)); mine.push(s); }).catch(() => {});
    this.sist = D.length === 1 && O.length === 1 ? { p: [...(foer ? [[0, Math.max(.3, foer)]] : []), ...(D[0][0][4] || []).map(q => [q[0] / rate + foer, q[1] / rate + foer])], v: (D[0][0][5] || []).map(q => [q[0], q[1] / rate + foer]) } : null; this.duck(this.humor(who, t) === 1 ? .2 : .42, foer + tot / rate + .15); return foer + tot / rate + .06;
  },
  // Leirsk: the same mouth, the same breath and the same tune, but the syllables have been put back in the wrong order. The last one stays, so a question still asks
  leirsk: (() => { try { return localStorage.getItem('knadd-sprak') === 'leirsk'; } catch (e) { return false; } })(),
  tilleirsk(b, P) {
    const sr = b.sampleRate, N = b.length, x = b.getChannelData(0), ut = this.ctx.createBuffer(1, N, sr), y = ut.getChannelData(0); y.set(x); const H = Math.round(sr * .008), X = Math.round(sr * .007); let fro = 7 + N % 97; const slump = () => (fro = fro * 16807 % 2147483647) / 2147483647;
    const ord = []; { let f = 0; for (const [a, e] of P || []) { ord.push([f, a]); f = e; } ord.push([f, N / sr]); } // P is where nothing is said
    for (const [a, e] of ord) {
      const i0 = Math.max(0, Math.floor(a * sr)), i1 = Math.min(N, Math.floor(e * sr)), n = Math.floor((i1 - i0) / H); if (n < 40) continue; const E = new Float32Array(n), M = new Float32Array(n); for (let i = 0; i < n; i++) { let s = 0; for (let j = 0, k = i0 + i * H; j < H; j++) s += x[k + j] * x[k + j]; E[i] = Math.sqrt(s / H); } for (let i = 0; i < n; i++) { let s = 0, m = 0; for (let j = Math.max(0, i - 2); j <= Math.min(n - 1, i + 2); j++) { s += E[j]; m++; } M[i] = s / m; }
      const K_ = [0]; let i = 14; while (i < n - 12) { let best = -1, v = 1e9; for (let j = i; j < Math.min(n - 12, i + 21); j++) if (M[j] < v) { v = M[j]; best = j; } if (best < 0) break; K_.push(best); i = best + 14; } K_.push(n); const S_ = K_.slice(1).map((q, k) => [i0 + K_[k] * H, i0 + q * H]); S_[S_.length - 1][1] = i1; if (S_.length < 3) continue;
      const sist = S_.pop(), O = S_.map((_, k) => k); for (let k = O.length - 1; k > 0; k--) { const j = Math.floor(slump() * k); [O[k], O[j]] = [O[j], O[k]]; } // every one of them ends up somewhere else
      let w = i0; const legg = ([p, q], siste) => { const L = q - p; for (let j = -X; j < L; j++) { const k = w + j; if (k < i0) continue; const s = p + j < 0 ? 0 : x[p + j]; if (j < 0) { const u = (j + X) / X; y[k] = y[k] * (1 - u) + s * u; } else y[k] = w === i0 && j < X ? s * j / X : s; } w += L; }; for (const k of O) legg(S_[k]); legg(sist);
    }
    return ut;
  },
  // A mouth is somewhere. The voice comes from that side of the picture, and it loses a little of its top when the mouth is far away
  munn(f) {
    const c = this.ctx; if (!f || f.x == null || !K.kam || !K.css || !c.createStereoPanner) return this.v; const q = K.skjerm(f.x, f.y, (f.z || 0) + (f.hel ? f.hel * (f.scale || 1) * .8 : 1.4)); if (q.bak || !isFinite(q.x)) return this.v;
    const p = c.createStereoPanner(), b = c.createBiquadFilter(), g = c.createGain(), naer = clamp(q.s / K.css.h * 7, 0, 1); p.pan.value = clamp((q.x / K.css.w * 2 - 1) * .7, -.55, .55); b.type = 'lowpass'; b.frequency.value = 4200 + 14000 * naer; g.gain.value = .70 + .30 * naer; b.connect(p); p.connect(g); g.connect(this.v); if (this.rs) { const w = c.createGain(); w.gain.value = (1 - naer) * 1.1; p.connect(w); w.connect(this.rs); } return b;
  },
  voice(n) { this.hush(); if (this.talk) { try { this.talk.stop(); } catch (e) {} } this.talk = this.play('v_' + n, { bus: 'v', rate: n.startsWith('d_') && K.lyst ? K.lyst() : 1 }); this.duck(.5, (K.man.dur['v_' + n] || 1) + .1); return (K.man.dur['v_' + n] || 1); },
  hush() { this.tnr = (this.tnr || 0) + 1; for (const s of this.tnoder || []) try { s.stop(); } catch (e) {} this.tnoder = []; if (this.talk) { try { this.talk.g.gain.setTargetAtTime(0, this.ctx.currentTime, .02); this.talk.stop(this.ctx.currentTime + .1); } catch (e) {} this.talk = null; } },
  duck(v, sec) { if (!this.ctx) return; const g = this.m.gain, t = this.ctx.currentTime, m = this.vol.m * this.set.m; g.cancelScheduledValues(t); g.setTargetAtTime(m * v, t, .08); g.setTargetAtTime(m, t + sec, .35); },
  // Every song is brought up to the same loudness, whatever it was recorded at.
  gainOf(n) { const l = (K.man.loud || {})['m_' + n]; return l == null ? 1 : clamp(Math.pow(10, (-13.5 - l) / 20), .5, 2.6); },
  // A few odd rooms have a short tune that is played once. Then it is quiet, and after a while it comes again.
  SMAA: new Set(['hittegods', 'vaskedag', 'fyrvakt', 'postgang', 'strom', 'munnmusikk']),
  async music(n, { fade = 1.1, loop = !this.SMAA.has(n), at = 0 } = {}) {
    if (!this.ctx || this.songName === n) return; this.songName = n; clearTimeout(this.pause); clearTimeout(this.vakt); this.nynner = 0; this.stopNode(this.song, fade); for (const q of this.neste || []) this.stopNode(q, fade); this.neste = []; this.song = null; if (!n) return; const b = await this.get('m_' + n); if (this.songName !== n) return; if (!b) { this.songName = null; const sc = K.scene; this.pause = setTimeout(() => { if (!this.songName && K.scene === sc && loop) this.music(n); }, 5000); return; }
    const lv = this.gainOf(n), c = this.ctx, s = c.createBufferSource(), g = c.createGain(); s.buffer = b; if (loop) { s.loop = true; s.loopStart = this.PAD; s.loopEnd = b.duration - this.PAD; } g.gain.value = 0; g.gain.setTargetAtTime(lv, c.currentTime + .02, loop ? fade / 3 : .02); s.connect(g); g.connect(this.m); s.start(0, loop ? this.PAD + at : at); s.g = g; this.song = s; this.songT = c.currentTime - at; this.songD = b.duration; if (loop && this.RUNDE[n]) this.bli(n, s, b, lv, at); if (this.SMAA.has(n)) s.onended = () => { if (this.song !== s) return; this.song = null; this.pause = setTimeout(() => { if (this.songName !== n) return; this.songName = null; this.music(n); }, 9000 + Math.random() * 9000); };
    for (const k of [...this.buf.keys()]) if (k[0] === 'm' && k !== 'm_' + n && k !== 'm_gaate') this.buf.delete(k);
  },
  // Whoever stays gets to hear the tune go round differently: the drummer goes out for air and one of the others takes it alone, and then only the bass
  // is left, and somebody who is humming. Then everybody comes back in. Where: length of that round, and how far into it the humming starts
  RUNDE: { skog: [34.2857, 17.143], sjo: [29.5385, 14.769], by: [27.0423, 13.521], byinne: [31.4754, 15.738], fjell: [30.9677, 15.484], under: [35.5556, 17.778], bak: [39.1837, 19.592], hav: [38.4, 19.2], skognatt: [42.8571, 28.571], ovn: [48, 32], fjellinne: [36, 24], underinne: [38.4, 19.2] },
  VENT: 24,
  bli(n, s, b, lv, at) {
    const c = this.ctx, [l, ny] = this.RUNDE[n], len = b.duration - 2 * this.PAD, t0 = c.currentTime - at; let g = t0 + len; while (g - c.currentTime < this.VENT) g += len;
    const mens = (x, fn) => { this.vakt = setTimeout(() => this.songName === n && fn(), Math.max(60, Math.min(x, 6) * 1000)); };
    const vent = () => mens(g - c.currentTime - 2.4, async () => {
      if (g - c.currentTime > 2.6) return vent(); const b2 = await this.get('m_' + n + '2'); if (this.songName !== n || !b2) return; if (g - c.currentTime < .08) { g += len; return vent(); }
      const lag = (bf, t, lp) => { const q = c.createBufferSource(), h = c.createGain(); q.buffer = bf; if (lp) { q.loop = true; q.loopStart = this.PAD; q.loopEnd = bf.duration - this.PAD; } h.gain.value = lv; q.connect(h); h.connect(this.m); q.start(t, this.PAD); q.g = h; return q; };
      const t1 = g, t2 = g + l, q = lag(b2, t1, false), r = lag(b, t2, true); this.neste = [s, q, r]; s.g.gain.cancelScheduledValues(c.currentTime); s.g.gain.setValueAtTime(lv, c.currentTime); s.g.gain.setTargetAtTime(0, t1 - .01, .012); s.stop(t1 + .15);
      const naar = (t, fn) => { const v = () => { if (this.songName !== n) return; const d = t - c.currentTime; if (d > .02) this.vakt = setTimeout(v, Math.max(20, Math.min(d, 6) * 1000)); else fn(); }; v(); };
      naar(t1, () => { this.song = q; this.songT = t1 - this.PAD; this.songD = b2.duration; naar(t1 + ny, () => { this.nynner = 1; naar(t2, () => { this.nynner = 0; this.song = r; this.songT = t2; this.songD = b.duration; this.neste = [q]; this.bli(n, r, b, lv, 0); }); }); });
    }); vent();
  },
  stopNode(s, f = .8) { if (!s) return; const t = this.ctx.currentTime; try { s.g.gain.cancelScheduledValues(t); s.g.gain.setTargetAtTime(0, t, f / 4); s.stop(t + f * 1.5); } catch (e) {} },
  // How far into the loop the song has come, so that it can go on from there.
  sted() { const l = this.songD - 2 * this.PAD; return this.ctx && this.song && this.song.loop && l > 0 ? Math.max(0, this.now()) % l : 0; },
  now() { return this.ctx && this.song ? this.ctx.currentTime - this.songT : 0; },
  async ambience(n) {
    if (!this.ctx || this.ambName === n) return; this.ambName = n; this.stopNode(this.amb, 1); this.amb = null; if (!n) return; const b = await this.get('l_' + n); if (!b || this.ambName !== n) return; const c = this.ctx, s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.loop = true; s.loopStart = this.PAD; s.loopEnd = b.duration - this.PAD; g.gain.value = 0; g.gain.setTargetAtTime(1, c.currentTime, .5); s.connect(g); g.connect(this.l); s.start(0, this.PAD); s.g = g; this.amb = s;
  },
};
document.addEventListener('visibilitychange', () => { const c = Lyd.ctx; K.paused = document.hidden; if (!c) return; if (document.hidden) { c.suspend().catch(() => {}); if (Lyd.el) Lyd.el.pause(); } else { c.resume().catch(() => {}); if (K.begun) Lyd.unlock(); } });

// Which side of the picture this is, for the ear. Nothing on a puzzle table or a title card has a side
K.side = p => { if (!p || !K.kam || !K.scene || K.near || !K.css) return 0; const q = K.skjerm(p.x ?? p[0], p.y ?? p[1], (p.z ?? p[2] ?? 0) + .5); return q.bak || !isFinite(q.x) ? 0 : clamp((q.x / K.css.w * 2 - 1) * .85, -.75, .75); };
K.fra = (p, fn) => { const f = Lyd.hvor; Lyd.hvor = K.side(p); try { return fn(); } finally { Lyd.hvor = f; } };
