// KNADD: the clay remembers who touched it. A tap on a wall, on the grass or on the side of a hill leaves a thumb there, and it is still there when you come back.
// Where the world has been glazed it does not take marks any more. It only says klink.
'use strict';
const MERKMAKS = 9; // so many in one place; after that the oldest one is smoothed out
let merkT = null;
const merkbilde = () => { // half grey means: leave the clay as it is. Darker is the side away from the light, lighter is the side that gets it.
  if (merkT) return merkT; const N = 160, E = 1.32, H = new Float32Array(N * N), D = new Uint8Array(N * N * 4), at = i => (i + .5) / N * 2 * E - E;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) H[j * N + i] = tommel(at(j), at(i), [0, 0, 0, 1], .72, true);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const h = (a, b) => H[clamp(b, 0, N - 1) * N + clamp(a, 0, N - 1)], e = 4 * E / N * 1.7, x = -(h(i + 1, j) - h(i - 1, j)) / e, y = -(h(i, j + 1) - h(i, j - 1)) / e, l = (x * -.34 + y * .60 + .72) / Math.hypot(x, y, 1) / .72;
    const kant = clamp((1.3 - Math.max(Math.abs(at(i)), Math.abs(at(j)))) / .16, 0, 1), v = lerp(1, clamp(l, .52, 1.2) * (1 + Math.min(0, H[j * N + i]) * .42), kant), o = (j * N + i) * 4; D[o] = clamp(v * 1.02, 0, 2) * 127.5; D[o + 1] = v * 127.5; D[o + 2] = clamp(v * (v < 1 ? .97 : 1), 0, 2) * 127.5; D[o + 3] = 255;
  }
  const T = window.T3; merkT = new T.DataTexture(D, N, N, 1023); merkT.minFilter = 1008; merkT.magFilter = 1006; merkT.generateMipmaps = true; merkT.needsUpdate = true; return merkT;
};
const MERKVS = `attribute vec4 aN; attribute float aS; uniform float uT; uniform vec3 uWarp, uC, uX, uY; varying vec3 q, vP;
${SVAI}void main(){ vec3 p=position, n=normalize(aN.xyz), d=p-uC; q=vec3(dot(d,uX),dot(d,uY),dot(d,cross(normalize(uX),normalize(uY)))*length(uX));
 if(uWarp.x>0.){ float h=max(p.z,0.); float b=uWarp.x*(.75+.25*sin(p.x*.6+p.y*.4)); p.z+=h*b*.075; p.xy+=n.xy*min(h,1.)*b*.085; }
 p=svai(p,aS);
 vP=p+n*.004; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`;
const MERKFS = `precision highp float; uniform sampler2D tM; uniform float uD; uniform vec4 uSe; varying vec3 q, vP;
void main(){ if(abs(q.x)>1.||abs(q.y)>1.||abs(q.z)>1.) discard; float k=1.;
 if(uSe.w>0.){ vec3 D=uSe.xyz-cameraPosition; float t=dot(vP-cameraPosition,D)/dot(D,D); if(t<.90){ float r=length(vP-(cameraPosition+D*t)); k=max(smoothstep(uSe.w*.7,uSe.w,r),smoothstep(.80,.90,t)); } }
 vec3 c=texture2D(tM,q.xy*.5+.5).rgb; gl_FragColor=vec4(mix(vec3(.5),c,uD*k*(1.-smoothstep(.45,.95,abs(q.z)))),1.); }`;
const kryss = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], enh = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); };
// The mark is laid on the very triangles that were touched, so it bends with the clay it sits in.
const merklapp = (s, m, dybde = 1) => {
  const T = window.T3, [x, y, z, nx, ny, nz, a, st] = m, C = [x, y, z], n = enh([nx, ny, nz]), R = 1.32 * st, opp = Math.abs(n[2]) < .72 ? [0, 0, 1] : [0, n[2] > 0 ? 1 : -1, 0], pr = opp[0] * n[0] + opp[1] * n[1] + opp[2] * n[2], B0 = enh(opp.map((v, i) => v - n[i] * pr)), X0 = kryss(B0, n), c = Math.cos(a), q = Math.sin(a), X = X0.map((v, i) => (v * c + B0[i] * q) / R), Y = B0.map((v, i) => (v * c - X0[i] * q) / R);
  const P = [], Q = [], W = [], I = []; for (const me of s.alle) { if (!me.visible || me.geometry.x) continue; const d = me.d, p = d.P, J = d.I, N = me.geometry.attributes.aN.array, nr = new Map(); for (let i = 0; i < J.length; i += 3) { const o = [J[i] * 3, J[i + 1] * 3, J[i + 2] * 3]; let ut = false; for (let k = 0; k < 3 && !ut; k++) { const u = p[o[0] + k], v = p[o[1] + k], w = p[o[2] + k], K1 = R * 1.45; ut = u < C[k] - K1 && v < C[k] - K1 && w < C[k] - K1 || u > C[k] + K1 && v > C[k] + K1 && w > C[k] + K1; } if (ut) continue; const e = [0, 1, 2].map(k => p[o[1] + k] - p[o[0] + k]), g = [0, 1, 2].map(k => p[o[2] + k] - p[o[0] + k]), f = enh(kryss(e, g)); if (f[0] * n[0] + f[1] * n[1] + f[2] * n[2] < .12) continue; for (let k = 0; k < 3; k++) { const v = J[i + k]; let r = nr.get(v); if (r == null) { nr.set(v, r = P.length / 3); P.push(p[v * 3], p[v * 3 + 1], p[v * 3 + 2]); Q.push(N[v * 4], N[v * 4 + 1], N[v * 4 + 2], N[v * 4 + 3]); W.push(d.L[v * 4 + 3] / 255); } I.push(r); } } }
  if (!I.length) return null; const G = new T.BufferGeometry(); G.setAttribute('position', new T.BufferAttribute(new Float32Array(P), 3)); G.setAttribute('aN', new T.BufferAttribute(new Int8Array(Q), 4, true)); G.setAttribute('aS', new T.BufferAttribute(new Float32Array(W), 1)); G.setIndex(I);
  const M = new T.ShaderMaterial({ vertexShader: MERKVS, fragmentShader: MERKFS, uniforms: { tM: { value: merkbilde() }, uD: { value: dybde }, uT: K.u.uT, uSv: K.u.uSv, uWarp: K.u.uWarp, uSe: K.u.uSe, uC: { value: new T.Vector3(...C) }, uX: { value: new T.Vector3(...X) }, uY: { value: new T.Vector3(...Y) } }, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1.5, polygonOffsetUnits: -6, side: 2, blending: 5, blendEquation: 100, blendSrc: 208, blendDst: 202, blendSrcAlpha: 200, blendDstAlpha: 201 });
  const me = new T.Mesh(G, M); me.frustumCulled = false; me.renderOrder = 6; me.skygge = false; me.merke = m; s.g.add(me); return me;
};
const merkbort = me => { if (!me) return; me.removeFromParent(); me.geometry.dispose(); me.material.dispose(); };
const merker = n => (S.g.mk = S.g.mk || {})[n] || (S.g.mk[n] = []);
// Clay has notes in it, the high ones at the top. They keep to the scale of the song that is playing, and they wait for the next half beat.
const spilt = [];
const leiretone = (h, gaar, pan) => {
  const q = (K.TAKT || {})[Lyd.songName], gr = q ? (q[2] > 6 ? q[2] - 12 : q[2]) : 0, i = clamp(Math.round(h * 12) - 1, 0, 11), b = K.slag; let vent = 0;
  if (q && b != null) { vent = (Math.ceil(b * 2 + .12) / 2 - b) * q[0]; if (vent < 0 || vent > .42) vent = 0; }
  Lyd.play('s_leire', { vol: (gaar ? .13 : .34) * (i > 8 ? .8 : 1), rate: 2 ** ((gr - 12 + [0, 2, 4, 7, 9][i % 5] + 12 * Math.floor(i / 5)) / 12), pan, when: vent }); K.sisteTone = [i, vent]; if (!gaar) { spilt.push([K.tick, i]); if (spilt.length > 6) spilt.shift(); }
};
// A tap that met nothing but clay. Water splashes, porcelain says klink, everything else gives way.
K.merk = function (hit, gaar) {
  const s = K.scene, d = hit && hit.g; if (!d || K.robot || K.skip || !s) return; const p = hit.p, n = enh(hit.n), me = s.alle.find(m => m.d === d); let b = -1, bd = 9; for (let i = 0, k = d.P.length; i < k; i += 3) { const e = (d.P[i] - p[0]) ** 2 + (d.P[i + 1] - p[1]) ** 2 + (d.P[i + 2] - p[2]) ** 2; if (e < bd) { bd = e; b = i / 3; } } if (b < 0 || !me) return;
  const pan = clamp((K.skjerm(...p).x / K.css.w - .5) * 1.2, -.7, .7), vann = me.geometry.attributes.aN.array[b * 4 + 3] > 88; if (vann) { Lyd.play('s_plask', { vol: .14, rate: 1.5 + rnd(-.2, .2), pan }); return; }
  if (K.herdet && K.herdet(s.name)) { Lyd.play('s_porselen', { vol: .30, rate: 1 + rnd(-.12, .16), pan }); if (!S.fl.mk_klink && !gaar) { S.fl.mk_klink = 1; K.run(() => K.dottSay('Den tar ikke imot meg lenger. Den sier bare klink.')); } return; }
  Lyd.play('s_klem' + Math.floor(Math.random() * 3), { vol: gaar ? .10 : .20, rate: 1.25 + rnd(-.15, .15), pan }); const q = K.skjerm(...p); if (!q.bak) leiretone(1 - q.y / K.css.h, gaar, pan); if (q.bak) return; const st = clamp(27 / q.s, .09, .5), L = merker(s.name), r2 = v => Math.round(v * 100) / 100, m = [...p.map(r2), ...n.map(r2), r2(rnd(-.5, .5)), Math.round(st * 1000) / 1000]; s.mkM = s.mkM || [];
  const naer = L.findIndex(o => Math.hypot(o[0] - p[0], o[1] - p[1], o[2] - p[2]) < st * .7), fjern = naer >= 0 ? naer : L.length >= MERKMAKS ? 0 : -1; if (fjern >= 0) { const g = L.splice(fjern, 1)[0], i = s.mkM.findIndex(e => e && e.merke === g); if (i >= 0) merkbort(s.mkM.splice(i, 1)[0]); }
  L.push(m); S.g.mkn = (S.g.mkn || 0) + 1; const ny = merklapp(s, m, .3); if (ny) { ny.vokser = 1; s.mkM.push(ny); } s.mkL = L.length;
};
{ // when a door opens or a cloth is pulled away, the marks have to look for their clay again
  const P = K.Scene.prototype, o = P.oppdater, fri = P.free; const ser = t => (t.alle || []).map(m => m.visible ? 1 : 0).join(''); P.oppdater = function () { if (!this.mkM || !this.mkM.length) return o.apply(this, arguments); const v = ser(this), r = o.apply(this, arguments); if (v !== ser(this)) { this.mkM.forEach(merkbort); this.mkM = null; this.mkNei = null; } return r; }; P.free = function () { if (this.mkM) { this.mkM.forEach(merkbort); this.mkM = null; } return fri.apply(this, arguments); };
  let innS = null, innT = 0; const f = K.ontick; K.ontick = function () {
    f.apply(this, arguments); const s = K.scene; if (!s || !s.alle) return; const L = (S.g.mk || {})[s.name]; if (innS !== s) { innS = s; innT = K.tick; s.mkFoer = L ? L.length : 0; } if (!S.g.mk) return;
    if (L && L.length && !K.near) { s.mkM = s.mkM || []; for (const e of s.mkM) if (e && e.vokser && e.material.uniforms.uD.value < 1) e.material.uniforms.uD.value = Math.min(1, e.material.uniforms.uD.value + .35); const m = L.find(q => !s.mkM.some(e => e && e.merke === q) && !(s.mkNei || []).includes(q)); if (m) { const e = merklapp(s, m); if (e) s.mkM.push(e); else (s.mkNei = s.mkNei || []).push(m); } } // one for every frame, so that nobody notices
    if (!S.fl.mk4 && spilt.length > 3 && K.tick - spilt[0][0] < 14 * K.fps && K.tick - spilt[spilt.length - 1][0] > 8 && new Set(spilt.map(q => q[1])).size > 2 && K.mode === 'gaa' && !K.busy && !K.near && !UI.line && !K.skip && !K.dott.path) { S.fl.mk4 = 1; K.regelT = K.tick; K.run(() => K.dottSay('Det er toner i leira. De høye bor øverst, og de lave har fått kjelleren.')); }
    // Dott sees them too, once in a while
    if (s.mkFoer >= 2 && K.tick - innT > 40 && K.tick % 6 === 0 && K.mode === 'gaa' && !K.busy && !K.near && !UI.line && !K.robot && !K.skip && !K.dott.path && !(s.under && s.under.G) && K.tick - (K.regelT || -900) > 240) {
      const n = S.g.mkn || 0, k = !S.fl.mk1 ? 1 : n > 26 && !S.fl.mk2 ? 2 : n > 60 && S.fl.mk2 && toner() >= 4 && !S.fl.mk3 ? 3 : 0; s.mkFoer = 0; if (!k) return; S.fl['mk' + k] = 1; const e = L && L[0]; K.regelT = K.tick; if (e) K.dott.mot({ x: e[0], y: e[1] });
      K.run(() => K.prat(...[null, ['Det er kommet merker i leira siden sist. De er større enn min tommel.', 'Jeg har målt.'], ['Den samme tommelen igjen. Den går visst dit jeg går.', 'Jeg har begynt å vente litt på den i dørene.'], ['Noen har holdt i denne verden hele veien, uten å si noe.', 'Det er fint. Jeg vet ikke hvem jeg skal takke.']][k]));
    }
  };
}
{ const f = K.forbi; K.forbi = function () { f(); const n = S.g.mkn || 0, e = $('rmerker'); e.innerHTML = n ? `<h2>I leira</h2><p>${n === 1 ? 'Noen satte ett merke underveis. Det får bli der.' : `Noen satte ${n < 13 ? TALL[n] || n : n} merker underveis. De får bli der.`}</p>` : ''; }; }
