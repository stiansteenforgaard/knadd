// KNADD: words, buttons, the things in your pocket and the save file.
'use strict';
const $ = id => document.getElementById(id);
const FARGE = { Dott: '#7fe0d2', Ansiktene: '#ffb27a' };
const TING = {};
const S = K.S = { sc: 'rom', fl: {}, inv: [], kn: [], at: 0, tid: 0, seed: 1 + Math.floor(Math.random() * 1e6), g: {} };
K.fl = (k, v) => { if (v === undefined) return S.fl[k]; S.fl[k] = v; K.save(); return v; };
K.has = t => S.inv.includes(t);

const UI = K.ui = {
  line: null,
  // One spoken line. Shows the words, plays the voice, and moves on when both are done or the player taps.
  async say(who, voice, text, { anim, fig, min = 0 } = {}) {
    if (K.skip) return; const el = $('tekst'); el.textContent = '';
    if (who) { const b = document.createElement('b'); b.textContent = who; b.style.color = FARGE[who] || '#ffc53d'; el.append(b); }
    Lyd.kilde = fig; let d = Lyd.tale(who, text); Lyd.kilde = null; const T = d && Lyd.sist, vent = []; // words that come after a long silence are not shown before they are said
    if (T && T.v.length) { let k = 0; const del = (x, naar) => { const q = document.createElement('span'); q.textContent = x; if (naar) { q.style.opacity = 0; vent.push([q, naar]); } el.append(q); }; let forr = 0; for (const [p, naar] of T.v) { del(text.slice(k, p), forr); k = p; forr = naar; } del(text.slice(k), forr); } else el.append(text); el.classList.add('paa', 'sier');
    if (d) { if (voice && voice.startsWith('s_')) Lyd.play(voice, { vol: .5, when: d + .05 }); } else if (voice) d = voice.startsWith('s_') ? (Lyd.play(voice), Math.min(2.4, .5 + text.length * .03)) : Lyd.voice(voice, text);
    const arm = anim && anim.startsWith('t_'), gang = arm ? { from: 1, to: 6 } : anim && /_(lav|stopp)$/.test(anim) ? { step: 2, loop: !anim.endsWith('stopp') } : {}, old = fig && anim ? { c: fig.clip, l: fig.loop } : null; if (old) { if (arm) await K.loadClips([anim]); fig.set(anim, arm ? { from: 0, to: 0, loop: false } : gang); }
    const read = .9 + text.length * .052, rolig = UI.tempo ? 1.55 : 1, n = Math.round(Math.max(d + .15 + (UI.tempo ? .5 : 0), read * rolig, min) * K.fps), staa = UI.tempo === 2 && !K.inCut && K.mode !== 'film'; let i = 0; this.tapped = false; const me = this.line = { who, t: text };
    await K.until(() => { i++; const t = i / K.fps; if (arm && i === 1 && old && fig.clip === anim) fig.set(anim, gang); for (const q of vent) if (q[1] && t >= q[1]) { q[0].style.opacity = 1; q[1] = 0; }
      if (old && T) for (const [a, b] of T.p) if (b - a >= .3 && gang.loop !== false) { if (fig.clip === anim && t >= a && t < b - .1) { if (!arm) fig.set(old.c); else if (fig.from !== 5) fig.set(anim, { from: 5, to: 5, loop: false }); } else if (arm && fig.clip === anim && fig.from === 5 && t >= b - .1 && t < b + .2) fig.set(anim, gang); else if (fig.clip === old.c && t >= b - .1 && t < b + .2) fig.set(anim, gang); } // the mouth is still when nothing is said
      if (i === Math.round(d * K.fps) + 1 && old && fig.clip === anim) fig.set(old.c); if (staa && i === n) el.classList.add('venter'); return K.skip || i >= n && !staa || (this.tapped && i > 2); }); el.classList.remove('venter');
    if (this.tapped) Lyd.hush(); this.tapped = false; if (old && fig.clip === anim) fig.set(old.c); if (this.line === me) { this.line = null; el.classList.remove('paa'); }
  },
  note(text, sec = 5) { const el = $('tekst'); el.textContent = text; el.classList.add('paa'); el.classList.remove('sier'); const me = this.line = { soft: true }; K.until(() => this.line !== me || K.tick > me.t, 1e9).then(() => { if (this.line === me) { this.line = null; el.classList.remove('paa'); } }); me.t = K.tick + sec * K.fps; },
  // how big the words are and how long they stay: 0 goes by itself, 1 takes its time, 2 waits to be touched
  tempo: 0, stor: 1,
  lestekst() { try { const q = JSON.parse(localStorage.getItem('knadd-tekst')) || {}; this.tempo = clamp(q.tempo | 0, 0, 2); this.stor = q.stor == null ? 1 : clamp(q.stor | 0, 0, 2); } catch (e) {} this.settekst(); },
  settekst() { $('spill').style.setProperty('--tk', [.9, 1, 1.28][this.stor]); try { localStorage.setItem('knadd-tekst', JSON.stringify({ tempo: this.tempo, stor: this.stor })); } catch (e) {} },
  clear() { this.line = null; $('tekst').classList.remove('paa'); },
  inv() {
    const el = $('ting'), have = [...el.children].map(b => b.dataset.t); for (const b of [...el.children]) if (!S.inv.includes(b.dataset.t)) b.remove();
    for (const t of S.inv) if (!have.includes(t)) { const b = document.createElement('button'); b.dataset.t = t; b.setAttribute('aria-label', TING[t]); const im = new Image(); im.src = 'assets/ui/i_' + t + '.webp'; im.alt = ''; b.append(im); b.onclick = () => { if (K.busy || UI.line && !UI.line.soft) return UI.tap(); Lyd.fx('pop'); if (K.near && K.near.bruk && K.near.bruk(t)) return; K.run(() => K.bruk && K.bruk[t] ? K.bruk[t]() : K.dottSay(TING[t])); }; el.append(b); }
    el.classList.toggle('mange', S.inv.length > 6);
  },
  tap() { if (this.line && !this.line.soft) { this.tapped = true; return true; } return false; },
  give(t) { if (!S.inv.includes(t)) S.inv.push(t); this.inv(); K.save(); },
  take(t) { S.inv = S.inv.filter(x => x !== t); this.inv(); K.save(); },
  count() { const el = $('knott'); el.textContent = `Knøtter ${S.kn.length} av ${K.KNOTT.length}`; el.classList.add('paa'); clearTimeout(this.kt); this.kt = setTimeout(() => el.classList.remove('paa'), 3200); },
  choose(list, nede, stil) { return new Promise(ok => { const el = $('valg'); el.textContent = ''; el.classList.toggle('nede', !!nede); el.classList.toggle('stov', stil === 'stov'); list.forEach((t, i) => { const b = document.createElement('button'); b.className = 'leire' + (i ? ' to' : ''); b.textContent = t; b.onclick = e => { e.stopPropagation(); el.hidden = true; Lyd.fx('knapp'); ok(i); }; el.append(b); }); el.hidden = false; }); },
  ring(x, y) { const p = document.createElement('i'); p.className = 'prikk'; p.style.left = x + 'px'; p.style.top = y + 'px'; $('ring').append(p); setTimeout(() => p.remove(), 520); },
  point(x, y) { if (!(x > -40 && x < K.css.w + 40)) return; const p = document.createElement('i'); p.className = 'pek'; p.style.left = x + 'px'; p.style.top = y + 'px'; $('ring').append(p); setTimeout(() => p.remove(), 2450); },
  // The thumb stick: shows up where the thumb is put down.
  stikke(p) { const e = $('stikke'); if (!p) { e.hidden = true; return; } e.hidden = false; e.style.width = e.style.height = p.r * 2 + 'px'; e.style.left = p.x - p.r + 'px'; e.style.top = p.y - p.r + 'px'; e.firstElementChild.style.transform = `translate(${p.dx}px,${p.dy}px)`; },
  // Small buttons that belong to the puzzle on the table: [['Angre', fn], ...], and a line saying how far along we are.
  verkt(list, lapp) { const e = $('verkt'); e.textContent = ''; e.hidden = !list; if (!list) return; if (lapp) { const q = document.createElement('span'); q.textContent = lapp; e.append(q); } for (const [t, fn] of list) { const b = document.createElement('button'); b.className = 'leire to'; b.textContent = t; b.onclick = ev => { ev.stopPropagation(); Lyd.wake(); K.sistInn = K.tick; if (UI.tap() || K.busy) return; Lyd.fx('klikk'); fn(); }; e.append(b); } },
  // What is on screen besides the picture.
  mode(m) { this.m = m; const g = m === 'spill' || m === 'naer'; $('bmeny').hidden = !g; $('bhint').hidden = !g; $('ting').hidden = !g || (m === 'naer' && !(K.near && K.near.ting)); $('ting').classList.toggle('side', m === 'naer'); $('btilbake').hidden = m !== 'naer'; $('bhopp').hidden = m !== 'film' || !K.inCut; $('start').hidden = m !== 'tittel'; if (!g) $('knott').classList.remove('paa'); },
};
K.say = UI.say.bind(UI);
let dv = 0; K.dottSay = (t, o = {}) => K.say('Dott', o.v || 'd_s' + (dv++ % 3), t, { anim: o.anim === undefined ? K.gest(t) : o.anim, fig: K.dott, ...o, ...(K.near && K.near.B && K.near.B.vf && K.near.B.vf.dott ? { fig: K.near.B.vf.dott } : {}) });

// ---------------------------------------------------------------- saving
const KEY = 'knadd-1';
K.save = function () {
  if (K.noSave) return; S.at = Date.now(); if (!K.busy && !K.near && !K.inCut && K.mode === 'gaa' && K.scene && K.scene.name === S.sc && K.dott.vis) S.p = [S.sc, +K.dott.x.toFixed(2), +K.dott.y.toFixed(2)]; const j = JSON.stringify(S); try { localStorage.setItem(KEY, j); } catch (e) {}
  clearTimeout(K.st); K.st = setTimeout(() => K.cloud && K.cloud.put(JSON.parse(JSON.stringify(S))), 2500);
};
K.readSave = function () { try { return ok(JSON.parse(localStorage.getItem(KEY))); } catch (e) { return null; } };
const ok = d => d && typeof d === 'object' && typeof d.sc === 'string' && Array.isArray(d.inv) && Array.isArray(d.kn) && d.fl && typeof d.fl === 'object' && K.man.steder[d.sc] ? d : null;
K.useSave = function (d) { S.sc = d.sc; S.fl = { ...d.fl }; S.tid = +d.tid || 0; S.seed = d.seed || S.seed; S.g = d.g && typeof d.g === 'object' ? { ...d.g } : {}; S.inv = d.inv.filter(t => TING[t]); S.kn = d.kn.filter(Number.isInteger); S.at = d.at || 0; S.p = Array.isArray(d.p) ? d.p : null; S.pf = d.pf || S.pf; for (const k of ['kl', 'klg', 'klt', 'pa', 'sett']) { delete S[k]; if (d[k] != null && typeof d[k] === (k === 'kl' || k === 'klg' ? 'number' : 'object')) S[k] = d[k]; } mend(); UI.inv(); };
// A game closed in the middle of a scene must never lose a thing the player has earned.
const mend = () => { K.mend && K.mend(); const f = S.fl; if (f.slutt || f.del2) return; const has = (t, on) => { if (on && !S.inv.includes(t)) S.inv.push(t); }; if (f.dor) f.apen = 1; if (f.kor >= 3 && !f.sang) f.kor = 2; has('kule', f.kule && !f.apen); has('note', f.sang && !f.s_note); has('maane', f.fjes && !f.s_maane); has('oye', f.segl && !f.s_oye); if (f.s_note && f.s_maane && f.s_oye) f.taarn = 1; has('tommel', f.kuppel); };
K.newGame = function () { K.filmslutt && K.filmslutt(); S.sc = 'rom'; S.p = null; S.fl = {}; S.inv = []; S.tid = 0; S.g = {}; for (const k of ['kl', 'klg', 'klt', 'pa', 'sett']) delete S[k]; S.seed = 1 + Math.floor(Math.random() * 1e6); if (S.kn.length >= K.KNOTT.length) S.kn = []; UI.inv(); K.save(); };
// The same save on every device the player is signed in on, where the page is allowed to keep one.
K.initCloud = async function () {
  try {
    if (!window.claude || !window.claude.use) return; const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]); if (!db || !user) return; const id = await user.id(); if (!id) return;
    const doc = db.doc('data/users/' + id + '/knadd'); let busy = false, next = null;
    K.cloud = { async put(d) { if (busy) { next = d; return; } busy = true; try { await doc.set({ save: JSON.stringify(d), at: d.at }); } catch (e) {} busy = false; if (next) { const n = next; next = null; this.put(n); } } };
    const s = await doc.get(); if (s.exists) { const d = ok(JSON.parse(s.data().save)); const mine = K.readSave(); if (d && (!mine || d.at > mine.at)) { K.cloudSave = d; K.oncloud && K.oncloud(); } }
  } catch (e) {}
};
