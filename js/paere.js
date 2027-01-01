// KNADD: three people live in the light bulb. They know a good deal, they never say it straight out, and they are paid in clay.
'use strict';
Object.assign(FOLK, { glo: ['Glo', '#ffd24a', null, 0], husk: ['Husk', '#a9c4ea', null, 0], skrone: ['Skrøne', '#f08ab8', null, 0] });
for (const n of ['glo', 'husk', 'skrone']) FARGE[FOLK[n][0]] = FOLK[n][1];

// ---------------------------------------------------------------- how much there is of him
const KLF = 8, KLMIN = .60, GJEST_KL = 20; // full, smallest size, and how few pinches it takes to be asked home
const kl = () => S.kl == null ? KLF : S.kl, kld = () => clamp(kl() / KLF, 0, 1);
K.leirk = 1; K.klyper = () => S.klg || 0;
K.leirmal = () => { const s = K.scene; return !s || UI.m === 'tittel' || /^(tittel|film\d|slutt|paerehus)$/.test(s.name) ? 1 : lerp(KLMIN, 1, kld()); };
K.skritt = () => lerp(.72, 1, kld()); K.lyst = () => lerp(1.06, 1, kld());
let krympN = 0, puls = 0;
// He grows by being curious. A little for each new thing he looks at, and a lot for a knøtt.
K.leir = function (n) { if (kl() >= KLF) return; const a = Math.floor(kl() + .001); S.kl = Math.min(KLF, kl() + n); const b = Math.floor(S.kl + .001); if (b > a) { puls = 7; Lyd.fx('klem' + b % 3, .7); Lyd.fx('pop', .35); const vn = S.fl.voksn || 0; if (vn < PSI.voks.length) { const t = PSI.voks[vn]; S.fl.voksn = vn + 1; K.until(() => !K.busy && !UI.line && !K.near, 12 * 40).then(() => { if (!K.busy && !UI.line && K.mode === 'gaa') K.run(() => K.dottSay(t)); }); } K.save(); } };
K.rort = function (h) { const s = K.scene; if (!s || !h || !h.id) return; const A = S.sett || (S.sett = {}), L = A[s.name] || (A[s.name] = []); if (L.includes(h.id)) return; L.push(h.id); if (h.lek || /^(se_|folk_|pf)/.test(h.id)) K.leir(.34); };
K.paereSteg = function () {
  if (puls > 0) puls--; const m = K.leirmal() * (puls ? 1 + Math.sin(puls * .9) * .05 : 1); K.leirk = Math.abs(m - K.leirk) < .004 ? m : lerp(K.leirk, m, .35);
  if (!K.menu && K.mode === 'gaa' && !K.busy && kl() < KLF && K.tick - (K.sistInn || 0) < 120 * K.fps) { S.kl = Math.min(KLF, kl() + 1 / (360 * K.fps)); }
};
{ const f = K.step; K.step = function () { f.apply(this, arguments); K.paereSteg(); }; }

// ---------------------------------------------------------------- the page with the bulb
const PE = {}; let aapen = null; // what the page is made of, and the question it is open for
const lagE = (tag, cls, til, t) => { const e = document.createElement(tag); if (cls) e.className = cls; if (t != null) e.textContent = t; if (til) til.append(e); return e; };
const HVEM = ['glo', 'husk', 'skrone'];
const bygg = () => {
  if (PE.e) return; const e = PE.e = lagE('div'); e.id = 'paera'; e.hidden = true; $('lag').insertBefore(e, $('tekst'));
  const v = PE.hus = lagE('div', 'hus', e); PE.fig = {}; for (const n of HVEM) { const b = lagE('button', 'hvem ' + n, v); b.setAttribute('aria-label', FOLK[n][0]); const f = lagE('i', '', b); const l = lagE('span', 'pris', b); PE.fig[n] = { b, f, l, bilde: Math.floor(Math.random() * 6), snakk: 0 }; b.onclick = ev => { ev.stopPropagation(); velgHvem(n); }; }
  PE.alle = lagE('button', 'leire alle', v, 'Alle tre'); PE.alle.onclick = ev => { ev.stopPropagation(); velgHvem('alle'); };
  const dl = lagE('div', 'dl', e); PE.dott = lagE('i', '', dl); PE.dl = dl; PE.kl = lagE('div', 'klr', e); PE.kl.setAttribute('role', 'img');
  PE.ark = lagE('div', 'svar', e); PE.flue = lagE('button', 'flueb', e); PE.flue.setAttribute('aria-label', 'Slipp ut ildflua'); lagE('i', '', PE.flue); lagE('span', '', PE.flue, 'Ildflua'); PE.flue.onclick = ev => { ev.stopPropagation(); if (UI.tap() || PE.opptatt) return; lukkPaera(); K.flue(); };
  PE.ut = lagE('button', 'knapp put', e); PE.ut.setAttribute('aria-label', 'Tilbake til Dott'); const im = new Image(); im.src = 'assets/ui/u_tilbake.webp'; im.alt = ''; PE.ut.append(im); PE.ut.onclick = ev => { ev.stopPropagation(); if (PE.opptatt) { UI.tap(); return; } Lyd.fx('klikk'); lukkPaera(); };
  e.onclick = () => UI.tap(); PE.st = 0;
};
const SPR = 13; // pictures in each strip
const tikkP = () => {
  if (!aapen) return; PE.st++; for (const n of HVEM) { const q = PE.fig[n]; if (PE.st % 2 === 0) { if (q.snakk) q.bilde = q.snakk === 2 ? 10 + PE.st / 2 % 3 : 6 + PE.st / 2 % 4; else { if (q.bilde > 5) q.bilde = 0; if (PE.st % 6 === 0) q.bilde = q.bilde === 4 ? 5 : q.bilde === 3 ? (Math.random() < .4 ? 4 : 5) : (q.bilde + 1) % 6; } q.f.style.backgroundPosition = `${q.bilde / (SPR - 1) * 100}% 0`; } }
  setTimeout(tikkP, 83);
};
const visKl = au => { const n = Math.floor(kl() + .001); PE.kl.textContent = ''; PE.kl.setAttribute('aria-label', `Dott har ${n} av ${KLF} klyper å gi bort`); for (let i = 0; i < KLF; i++) lagE('i', i < n ? 'har' : '', PE.kl); PE.dott.style.transform = `scale(${lerp(KLMIN, 1, kld())})`; if (au) { PE.dott.classList.add('au'); setTimeout(() => PE.dott.classList.remove('au'), 700); } };
// Says a line on the page. 'glo: words' or just words for Dott.
const tal = async (l, { nese, blir } = {}) => { const m = /^(\w+): (.*)$/s.exec(l), n = m && FOLK[m[1]] ? m[1] : 'dott', t = m && (FOLK[m[1]] || m[1] === 'dott') ? m[2] : l, q = PE.fig[n]; if (q) { q.snakk = nese ? 2 : 1; q.b.classList.add('naa'); } try { await K.say(n === 'dott' ? 'Dott' : FOLK[n][0], null, t, { min: blir || 0 }); } finally { if (q) { q.snakk = 0; q.b.classList.remove('naa'); } } };
const talAlle = async L => { for (const l of L) { if (!aapen) return; await tal(l); } };
const nestePsi = k => { const i = S.fl['psi_' + k] || 0, L = PSI[k]; S.fl['psi_' + k] = (i + 1) % L.length; return L[i % L.length]; };

// ---------------------------------------------------------------- what is being asked
const psak = k => { const A = S.pa || (S.pa = {}); return A[k] || (A[k] = {}); };
const hentSted = () => { const s = K.scene, t = s.def.hint && s.def.hint(); if (!t) return null; const L = PSTED[s.name] || []; const r = L.find(([q]) => t.startsWith(q)); let k = r && r[1]; if (typeof k === 'function') k = k(); return { t, k: k || null }; };
K.paereNokkel = hentSted; K.paereProve = { sted: () => spSted(), brett: () => spBrett(), mal: (q, x) => malHusk(q, x) };
// {id: what is paid for, glo, skr: [3], bilde(canvas) paints what Husk remembers, rett() says it straight out}
const spSted = () => { const q = hentSted(); if (!q || !q.k) return q; const o = PO[q.k], h = typeof o.h === 'function' ? o.h() : o.h; return { t: q.t, id: q.k, gid: q.k, sid: q.k, hid: q.k + (h ? '.' + h.join('.') : '.' + fnv(q.t)), n: q.k, glo: o.g, skr: o.s, maal: h, rett: () => q.t }; };
const fnv = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0; return h.toString(36); };
// Asks the puzzle for its own next step without showing it.
const lytt1 = async fn => { const P = [], L = [], a = UI.point, b = K.dottSay; UI.point = (x, y) => { P.push([x, y]); }; K.dottSay = async t => { L.push(t); }; try { await fn(); } catch (e) { console.error(e); } finally { UI.point = a; K.dottSay = b; } return { P, t: L.join(' ') }; };
const knips = () => { K.render(0); const c = $('bilde'), k = document.createElement('canvas'); k.width = 1100; k.height = Math.round(1100 * c.height / c.width); k.getContext('2d').drawImage(c, 0, 0, k.width, k.height); return k; };
const spBrett = async () => {
  const N = K.near, B = N.B, ty = N.paere || B && (B.p.rad || B.p.t || B.o.t), o = PGT[ty]; if (!o) return null; const nr = B ? B.id + '.' + B.st.n : ty, tilst = B ? JSON.stringify(B.G.s) : ''; let r;
  if (B) { const h = B.G.hint && await B.G.hint(); r = { P: h ? [h.p, h.p2].filter(Boolean).map(p => { const q = K.skjerm(...p); return [q.x, q.y]; }) : [], t: h && h.t || B.G.regel || '' }; } else r = await lytt1(N.hint);
  const foto = r.P.length ? knips() : null; return { t: r.t, id: nr, gid: 't.' + ty, sid: 't.' + ty, hid: 'b.' + nr + '.' + fnv(tilst + r.t + r.P.map(p => p.map(Math.round))), n: 'b.' + nr, glo: o.g, skr: o.s, foto, P: r.P, rett: () => r.t, brett: true };
};

// ---------------------------------------------------------------- pressing the bulb
K.hint = async function () {
  if (K.busy || aapen || UI.tap() || K.flua) return; Lyd.fx('klikk'); if (K.near) { const N = K.near, B = N.B; if (N.solved || !N.hint) return; const ty = N.paere || B && (B.p.rad || B.p.t || B.o.t); if (!PGT[ty]) return K.run(() => N.hint()); if (B && !B.hn && B.G.regel) { B.hn = 1; return K.run(() => K.dottSay(B.G.regel, { fig: null })); } return K.run(async () => aapnePaera(await spBrett())); }
  if (!K.scene || K.mode !== 'gaa') return; K.dott.stop(); const q = spSted(); if (!q) return K.flue(); if (!q.id) return K.run(() => K.dottSay(q.t)); return K.run(() => aapnePaera(q));
};
const aapnePaera = async q => {
  bygg(); for (const g of ['paere', 'paere2']) if (Lyd.tj && Lyd.tj.p.includes(g)) Lyd.talepakke(g); aapen = q; PE.opptatt = true; PE.ark.textContent = ''; PE.ark.className = 'svar'; visKl(); priser(); PE.flue.hidden = !!q.brett; PE.e.hidden = false; $('spill').classList.add('ipaera'); Lyd.fx('lys', .6); Lyd.duck(.55, 2); tikkP(); await K.wait(.25); K.blind = true; // the room stands still behind the page, so nothing needs to be drawn
  try { if (!S.fl.paere1) { await talAlle(PSI.hilsen); S.fl.paere1 = 1; K.save(); } else if ((S.klg || 0) && Math.random() < .3 && !psak(q.id).t0) await tal(nestePsi('mas')); } catch (e) { console.error(e); }
  PE.opptatt = false; if (aapen) await new Promise(ok => { PE.ferdig = ok; });
};
const lukkPaera = () => { if (!aapen) return; aapen = null; K.blind = false; PE.e.hidden = true; $('spill').classList.remove('ipaera'); Lyd.hush(); UI.clear(); K.save(); const f = PE.ferdig; PE.ferdig = null; f && f(); };
K.paeraAapen = () => !!aapen; K.paeraOpptatt = () => !!(aapen && PE.opptatt);
const PR0 = { glo: 1, husk: 2, skrone: 1 };
const pris = n => { const q = aapen, a = psak(q.n), id = { glo: q.gid, skrone: q.sid }[n]; if (n !== 'husk' && psak(id)[n]) return 0; if (n === 'husk') { const h = psak(q.hid); if (h.maks && !huskTom(h)) return 0; return h.maks ? 1 + Math.min(2, h.ganger - 1) : PR0.husk + Math.min(1, a.g || 0); } return PR0[n] + Math.min(2, a.g || 0); };
const klarAlle = () => { const a = psak(aapen.n); return a.glo && a.husk && a.skrone && (S.tid || 0) - (a.t0 || 0) > 240; };
const priser = () => { if (!aapen) return; for (const n of HVEM) { const p = pris(n), l = PE.fig[n].l; l.textContent = ''; lagE('b', '', l, FOLK[n][0]); const r = lagE('em', '', l); if (p) for (let i = 0; i < p; i++) lagE('i', 'har', r); else r.textContent = 'betalt'; l.classList.toggle('dyr', p > Math.floor(kl() + .001)); PE.fig[n].b.setAttribute('aria-label', `${FOLK[n][0]}, ${p ? p + (p === 1 ? ' klype' : ' klyper') : 'betalt'}`); } PE.alle.hidden = !klarAlle(); };
// A pinch of Dott flies over to the one he asked.
const betal = async (n, p) => { for (let i = 0; i < p; i++) { const a = PE.dott.getBoundingClientRect(), b = PE.fig[n].b.getBoundingClientRect(), o = PE.e.getBoundingClientRect(), k = lagE('i', 'klype', PE.e), snu = $('spill').classList.contains('snudd'); const pt = r => snu ? [r.top + r.height / 2 - o.top, o.right - (r.left + r.width / 2)] : [r.left + r.width / 2 - o.left, r.top + r.height / 2 - o.top], A = pt(a), Bp = pt(b); S.kl = Math.max(0, kl() - 1); S.klg = (S.klg || 0) + 1; const kt = S.klt || (S.klt = {}); kt[n] = (kt[n] || 0) + 1; Lyd.fx('klem' + i % 3, .9); visKl(true); for (let j = 0; j <= 6; j++) { const t = j / 6; k.style.left = lerp(A[0], Bp[0], t) + 'px'; k.style.top = lerp(A[1], Bp[1], t) - Math.sin(t * Math.PI) * 60 + 'px'; await K.wait(1 / 12); } k.remove(); Lyd.fx('pop', .5); } priser(); if (krympN < PSI.krymp.length && !S.fl['krymp' + krympN]) { S.fl['krymp' + krympN] = 1; await tal(PSI.krymp[krympN]); } krympN++; };
const velgHvem = async n => {
  if (!aapen || UI.tap() || PE.opptatt) return; PE.opptatt = true; const q = aapen, a = psak(q.n); try {
    if (n === 'alle') { if (!klarAlle()) return; await alleTre(q); return; } const p = pris(n); Lyd.fx('klikk');
    if (p > Math.floor(kl() + .001)) { await tal(PSI.liten[{ husk: 0, glo: 1, skrone: 2 }[n]]); return; }
    if (p) { await betal(n, p); a.g = (a.g || 0) + 1; a.t0 = a.t0 || S.tid || .1; a[n] = 1; } if (!aapen) return; if (n === 'glo') await gloSvar(q, p); if (n === 'skrone') await skroneSvar(q, p); if (n === 'husk') await huskSvar(q, p); K.save();
  } catch (e) { console.error(e); } finally { PE.opptatt = false; priser(); }
};
const tomt1 = c => { const e = PE.ark; e.textContent = ''; e.className = 'svar ' + c; return e; };
const gloSvar = async (q, p) => { psak(q.gid).glo = 1; await tal(p ? nestePsi('glo_inn') : PSI.gratis[0]); if (!aapen) return; const e = tomt1('rim'); for (const l of q.glo.split('\n')) lagE('p', '', e, l); Lyd.fx('ping' + (q.glo.length % 8), .35); document.body.classList.add('rimer'); try { await tal('glo: ' + q.glo.replace('\n', ' '), { blir: 2 }); } finally { document.body.classList.remove('rimer'); } };
// The first of the three is the true one. They come in an order of their own, and his nose moves when he should have kept quiet.
const skroneSvar = async (q, p) => { psak(q.sid).skrone = 1; await tal(p ? nestePsi('skrone_inn') : PSI.gratis[2]); if (!aapen) return; const o = stokk([0, 1, 2], rng(S.seed + parseInt(fnv(q.sid), 36) % 9973)), e = tomt1('lapper'); for (const i of o) { if (!aapen) return; const b = lagE('button', 'lapp', e, q.skr[i]); b.onclick = ev => { ev.stopPropagation(); if (UI.tap() || PE.opptatt) return; [...e.children].forEach(x => x.classList.toggle('valgt', x === b)); PE.opptatt = true; Lyd.fx('papir', .5); tal(nestePsi('tror')).finally(() => { PE.opptatt = false; }); }; Lyd.fx('papir', .5); await tal('skrone: ' + q.skr[i], { nese: i > 0 }); } };

// ---------------------------------------------------------------- Husk: a picture with clay on it
const HW = 480, HH = 330, RUB = 620; let leirb = null; // the size of the picture, and how far one may rub for a pinch
const bildeInn = src => new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });
const huskTom = h => (h.brukt || 0) >= (h.maks || 0);
const lapptekst = (x, t) => { x.fillStyle = '#f7edd6'; x.fillRect(0, 0, HW, HH); x.fillStyle = '#e4d4ae'; for (let i = 0; i < 8; i++) x.fillRect(18, 44 + i * 37, HW - 36, 2); x.fillStyle = '#3a2030'; let px = 34, L; do { px -= 2; x.font = `800 ${px}px Grandstander, sans-serif`; L = []; let l = ''; for (const o of t.split(' ')) { if (x.measureText(l + ' ' + o).width > HW - 56 && l) { L.push(l); l = o; } else l = l ? l + ' ' + o : o; } L.push(l); } while (L.length * px * 1.2 > HH - 40 && px > 14); x.textAlign = 'center'; x.textBaseline = 'middle'; L.forEach((l, i) => x.fillText(l, HW / 2, HH / 2 + (i - (L.length - 1) / 2) * px * 1.2)); };
const malHusk = async (q, x) => {
  if (q.maal) { const im = await bildeInn(`assets/ui/h_${q.maal.join('_')}.webp`); if (im) return x.drawImage(im, 0, 0, HW, HH); }
  if (q.foto && q.P.length) { const F = q.foto, k = F.width / K.css.w, r = rng(parseInt(q.hid.slice(-5), 36) || 3), P = q.P.map(p => [p[0] * k, p[1] * k]), w = Math.min(F.width, Math.max(F.width * .42, P[1] ? Math.abs(P[0][0] - P[1][0]) * 1.5 : 0, P[1] ? Math.abs(P[0][1] - P[1][1]) * 1.5 * HW / HH : 0)), h = Math.min(F.height, w * HH / HW), mx = P.reduce((a, p) => a + p[0], 0) / P.length + (r() - .5) * w * .34, my = P.reduce((a, p) => a + p[1], 0) / P.length + (r() - .5) * h * .34, sx = clamp(mx - w / 2, 0, F.width - w), sy = clamp(my - h / 2, 0, F.height - h), z = HW / w; x.drawImage(F, sx, sy, w, h, 0, 0, HW, HH);
    x.lineCap = 'round'; const R = P.map(p => [(p[0] - sx) * z, (p[1] - sy) * z]); const ring = (a, c, s) => { for (const [b, f] of [[11, '#2b1226'], [6, c]]) { x.lineWidth = b; x.strokeStyle = f; x.beginPath(); x.ellipse(a[0], a[1], s, s * .92, .2, 0, 6.3); x.stroke(); } }; if (R[1]) { const a = Math.atan2(R[1][1] - R[0][1], R[1][0] - R[0][0]), e = [R[1][0] - Math.cos(a) * 30, R[1][1] - Math.sin(a) * 30]; if (Math.hypot(R[1][0] - R[0][0], R[1][1] - R[0][1]) > 60) for (const [b, f] of [[13, '#2b1226'], [7, '#ffc53d']]) { x.lineWidth = b; x.strokeStyle = f; x.beginPath(); x.moveTo(R[0][0] + Math.cos(a) * 26, R[0][1] + Math.sin(a) * 26); x.lineTo(...e); x.moveTo(e[0] - Math.cos(a - .5) * 20, e[1] - Math.sin(a - .5) * 20); x.lineTo(...e); x.lineTo(e[0] - Math.cos(a + .5) * 20, e[1] - Math.sin(a + .5) * 20); x.stroke(); } } ring(R[0], '#ffc53d', 24); if (R[1]) ring(R[1], '#7fe0d2', 24);
    return; }
  lapptekst(x, q.t);
};
const huskSvar = async (q, p) => {
  const h = psak(q.hid); if (p) { h.maks = (h.maks || 0) + (h.maks ? RUB : RUB * 2); h.ganger = (h.ganger || 0) + 1; } h.r = h.r || []; await tal(p && h.ganger > 1 ? 'husk: ' + 'Litt til, da. Ikke gni hull på det.' : p ? nestePsi('husk_inn') : PSI.gratis[1]); if (!aapen) return;
  const e = tomt1('bilde'), ra = lagE('div', 'polaroid', e), un = lagE('canvas', '', ra), ov = lagE('canvas', 'over', ra); for (const c of [un, ov]) { c.width = HW; c.height = HH; } await malHusk(q, un.getContext('2d')); leirb = leirb || await bildeInn('assets/ui/p_leire.webp'); const x = ov.getContext('2d'); x.fillStyle = '#b97a5c'; x.fillRect(0, 0, HW, HH); if (leirb) x.drawImage(leirb, 0, 0, HW, HH);
  const vis = lagE('div', 'rest', e), st = lagE('i', '', vis), viss = () => { st.style.width = Math.round(100 * (1 - (h.brukt || 0) / h.maks)) + '%'; }; viss(); x.globalCompositeOperation = 'destination-out';
  const gni = (a, b) => { for (let i = 0; i < 7; i++) { const v = i * 2.4 + a * .13, r = i ? 10 + (i * 5 + Math.round(a + b)) % 8 : 24, d = i ? 16 : 0; x.beginPath(); x.ellipse(a + Math.cos(v) * d, b + Math.sin(v) * d, r, r * .86, v, 0, 6.3); x.fill(); } }; for (let i = 0; i < h.r.length; i += 2) gni(h.r[i], h.r[i + 1]);
  let f = null, lyd = 0; const pt = ev => { const r = ov.getBoundingClientRect(), snu = $('spill').classList.contains('snudd'); return snu ? [(ev.clientY - r.top) / r.height * HW, (r.right - ev.clientX) / r.width * HH] : [(ev.clientX - r.left) / r.width * HW, (ev.clientY - r.top) / r.height * HH]; };
  const flytt = ev => { if (!f || huskTom(h) || ev.pointerId !== f.id) return; ev.preventDefault(); const q2 = pt(ev), L = Math.hypot(q2[0] - f.p[0], q2[1] - f.p[1]); if (L < 5) return; const n = Math.max(1, Math.round(L / 13)); for (let i = 1; i <= n; i++) { if (huskTom(h)) break; const a = Math.round(lerp(f.p[0], q2[0], i / n)), b = Math.round(lerp(f.p[1], q2[1], i / n)); gni(a, b); h.r.push(a, b); h.brukt = (h.brukt || 0) + L / n; } f.p = q2; if (K.tick - lyd > 2) { lyd = K.tick; Lyd.fx('klem' + K.tick % 3, .22, .2); } viss(); if (huskTom(h)) { f = null; ov.classList.add('tom'); K.save(); priser(); if (!PE.opptatt) { PE.opptatt = true; tal(nestePsi('husk_tom')).finally(() => { PE.opptatt = false; }); } } };
  ov.onpointerdown = ev => { ev.stopPropagation(); ev.preventDefault(); if (huskTom(h)) return; try { ov.setPointerCapture(ev.pointerId); } catch (e2) {} f = { id: ev.pointerId, p: pt(ev) }; }; ov.onpointermove = flytt; ov.onpointerup = ov.onpointercancel = () => { f = null; K.save(); }; ov.onclick = ev => ev.stopPropagation(); ov.classList.toggle('tom', huskTom(h)); PE.ov = ov;
};
// ---------------------------------------------------------------- when nothing else has helped
const alleTre = async q => { const a = psak(q.n); await talAlle(PSI.alle); if (!aapen) return; const n = Math.floor(kl() + .001); if (n) { S.klg = (S.klg || 0) + n; S.kl = 0; Lyd.fx('sluk', .8); visKl(true); } a.t0 = S.tid || .1; for (const v of HVEM) PE.fig[v].snakk = 1; const d = Lyd.has('s_paeretrio') ? (Lyd.duck(.2, 6), Lyd.fx('paeretrio', 1, 0), K.man.dur && K.man.dur.s_paeretrio || 5) : ([0, 2, 4].forEach((h, i) => setTimeout(() => Lyd.fx('h' + h, .7, 0), i * 260)), 1.4); await K.wait(d); for (const v of HVEM) PE.fig[v].snakk = 0; if (!aapen) return; const e = tomt1('rim rett'); lagE('p', '', e, q.t); await K.wait(.2); await K.dottSay(q.t, { fig: null, min: 3 }); if (q.brett && q.P) { lukkPaera(); q.P.forEach((p, i) => setTimeout(() => UI.point(...p), 300 + i * 700)); } };

// ---------------------------------------------------------------- the firefly. It knows nothing, but it sits down on things
K.fluemaal = () => { const s = K.scene, L = S.sett && S.sett[s.name] || []; const A = spots().filter(h => !h.quiet && !h.exit && h.id && !L.includes(h.id)).map(h => ({ h, p: K.plass(h) })).filter(q => q.p); return A.length ? pick(A) : null; };
K.flue = async function () {
  if (K.flua || !K.scene || K.mode !== 'gaa') return; const m = K.fluemaal(), e = lagE('div', 'flue', $('ring')), s = K.scene, b = $('bhint').getBoundingClientRect(), o = $('spill').getBoundingClientRect(), snu = $('spill').classList.contains('snudd'); lagE('i', '', e); let x = snu ? b.top + b.height / 2 - o.top : b.left + b.width / 2 - o.left, y = snu ? o.right - b.left - b.width / 2 : b.top + b.height / 2 - o.top; K.flua = e; Lyd.fx('h4', .35, .02);
  if (!S.fl.flue1) { S.fl.flue1 = 1; } const maal = () => { if (m) { const q = K.skjerm(m.p.x, m.p.y, m.p.z); return q; } const d = K.dott; return K.skjerm(d.x, d.y - .3, (d.z || 0) + 2.05 * K.leirk); }; let t = 0, inne = false;
  await new Promise(ok => { const g = () => { if (K.scene !== s || K.near || UI.m !== 'spill' || t > 60 * 9) return ok(); t++; const q = maal(), r = inne ? 5 : 26, u = q.bak ? { x: K.css.w / 2, y: 0 } : { x: clamp(q.x, 26, K.css.w - 26), y: clamp(q.y, 26, K.css.h - 26) }, k = Math.min(1, .018 + t * .0005); x = lerp(x, u.x + Math.sin(t * .09) * r, k); y = lerp(y, u.y + Math.cos(t * .13) * r * .7, k); if (!inne && Math.hypot(x - u.x, y - u.y) < 34) { inne = true; e.classList.add('sitter'); Lyd.fx('h2', .3, .02); } e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; requestAnimationFrame(g); }; g(); if (!m) setTimeout(() => { if (!K.busy && K.scene === s) K.run(() => K.dottSay(PSI.flue_tom)); }, 2600); });
  e.classList.add('bort'); setTimeout(() => e.remove(), 600); K.flua = null;
};
