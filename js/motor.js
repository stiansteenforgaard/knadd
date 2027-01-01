// KNADD: the engine. A real three-dimensional world of clay, a camera you can turn, and the twelve-frames-a-second clock.
'use strict';
const K = window.K = {
  fps: 12, speed: 1, tick: 0, skip: false, inCut: false, man: null, scene: null, actors: [], over: [], waits: [], anims: [], iris: { r: 1, x: .5, y: .5 }, fade: 0, one: [1, 1, 1],
  cam: { yaw: 0, tyaw: 0, pitch: .24, tpitch: .24, zoom: 1, tz: 1, user: 1, shake: 0, x: 0, y: 0, z: 1.2, tx: null, ty: null, tzz: null, rate: 3.2, follow: null },
};
const T = window.T3, V3 = T.Vector3;
const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.floor(Math.random() * a.length)], omg = a => { const k = String(a[0]), i = omg.n[k] = (omg.n[k] ?? -1) + 1; return a[i % a.length]; }, vinkel = a => Math.atan2(Math.sin(a), Math.cos(a)), glatt = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
omg.n = {}; // answers in turn: nobody says the same thing twice running
const lin = v => v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4), hexlin = h => [1, 3, 5].map(i => lin(parseInt(h.slice(i, i + 2), 16) / 255));
K.hexlin = hexlin;

// ---------------------------------------------------------------- the clay itself
const NOISE = `float hs(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }`;
// Whatever stands or hangs free sways, and it sways to the song that is playing: over to one side on the first beat, over to the other on the third.
const SVAI = `uniform vec3 uSv; vec3 svai(vec3 p,float sw){ sw*=uSv.z; if(sw>.01){ float c=cos(uSv.x+p.y*.16+p.x*.10), b=abs(c); p.x+=mix(sin(uT*1.7+p.y*.7+p.x*.35),sign(c)*pow(b+.0001,.55),uSv.y)*sw*.105; p.z+=mix(cos(uT*1.3+p.x*.6)*.03,(.45-b)*.05,uSv.y)*sw; } return p; }
`;
const VS = `
attribute vec4 aN, aC, aP, aL; varying vec3 vN, vP, vM, vNM; varying vec4 vC, vPa, vL; varying float vW; uniform float uT; uniform vec3 uWarp, uEt;
${SVAI}void main(){ vec3 p=position; vM=p; vec3 n=normalize(aN.xyz); vNM=n; vW=aN.w;
#ifndef FIG
 if(uWarp.x>0.){ float h=max(p.z,0.); float b=uWarp.x*(.75+.25*sin(p.x*.6+p.y*.4)); p.z+=h*b*.075; p.xy+=n.xy*min(h,1.)*b*.085; }
 p=svai(p,aL.a);
 if(aN.w>.7){ p.z+=.035*sin(uT*1.4+p.x*1.3+p.y*.8)+.025*sin(uT*1.9-p.x*.7+p.y*1.7); }
#else
 { float h=max(p.z-.35,0.); float vr=uEt.z*min(h*.75,1.2), c=cos(vr), s=sin(vr); p.xy=mat2(c,s,-s,c)*p.xy; n.xy=mat2(c,s,-s,c)*n.xy; p.xy+=uEt.xy*h*h*.5; p.z-=dot(uEt.xy,uEt.xy)*h*h*.25; }
#endif
 vec4 w=modelMatrix*vec4(p,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*n); vC=aC; vPa=aP; vL=aL; gl_Position=projectionMatrix*viewMatrix*w; }`;
const FSH = `
precision highp float; varying vec3 vN, vP, vM, vNM; varying vec4 vC, vPa, vL; varying float vW;
uniform sampler2D t1, t2, t3, tSh, tSt; uniform mat4 uShM, uStM; uniform vec4 uGo; uniform vec3 uMx, uSk; uniform float uJ; uniform vec3 uRim, uK, uKc, uF, uFc, uA, uSky, uGr, uFog, uPr, uTint, uGlow; uniform vec4 uSe, uMo, uRe, uTo; uniform float uTy, uFin, uT, uFl, uFogD, uFok, uShOn, uAl, uCo, uNr, uHz;
${NOISE}
vec3 neutral(vec3 c){ float x=min(c.r,min(c.g,c.b)); float o=x<.08?x-6.25*x*x:.04; c-=o; float p=max(c.r,max(c.g,c.b)); if(p<.76) return c; float d=.24; float q=1.-d*d/(p+d-.76); c*=q/p; float g=1.-1./(.15*(p-q)+1.); return mix(c,vec3(q),g); }
float sky(vec3 R){ return smoothstep(-.25,.75,R.z); }
float shad(vec3 P, vec3 N){ if(uShOn<.5) return 0.; vec4 q=uShM*vec4(P+N*.03,1.); vec3 s=q.xyz*.5+.5; if(s.x<.01||s.x>.99||s.y<.01||s.y>.99||s.z>1.) return 0.; float a=0.; float b=.0035; vec2 e=vec2(1.6/1024.); float r=hs(gl_FragCoord.xy)*6.28; vec2 d=vec2(cos(r),sin(r))*e;
 a+=step(texture2D(tSh,s.xy+d).r+b,s.z); a+=step(texture2D(tSh,s.xy-d).r+b,s.z); a+=step(texture2D(tSh,s.xy+d.yx*vec2(1.,-1.)*1.7).r+b,s.z); a+=step(texture2D(tSh,s.xy-d.yx*vec2(1.,-1.)*1.7).r+b,s.z); a+=step(texture2D(tSh,s.xy).r+b,s.z); vec2 k=abs(s.xy-.5)*2.; return a/5.*(1.-smoothstep(.8,1.,max(k.x,k.y))); }
float hard(vec3 P, vec3 N){ if(uFin>.5) return 0.; vec4 q=uStM*vec4(P+N*.045,1.); vec3 s=q.xyz*.5+.5; if(s.x<.004||s.x>.996||s.y<.004||s.y>.996||s.z>1.) return 0.; float b=.0016; vec2 e=vec2(1./2048.); float a=step(texture2D(tSt,s.xy+e*vec2(.7,.3)).r+b,s.z)+step(texture2D(tSt,s.xy+e*vec2(-.3,.7)).r+b,s.z)+step(texture2D(tSt,s.xy+e*vec2(-.7,-.3)).r+b,s.z)+step(texture2D(tSt,s.xy+e*vec2(.3,-.7)).r+b,s.z); return a*.25; }
// how each stuff was worked, as a height: 1 snow, with the tips of the fingers. 2 wood, with a fork. 3 stone, with a knife. 4 what is wet, with a wet thumb. 5 what grows, pinched
float rel(vec2 p,float k){
 if(k<1.5){ vec2 q=p*3.6, c=floor(q), f=fract(q)-.5; float h=hs(c), a=length(f-(vec2(hs(c+3.1),hs(c+7.7))-.5)*.42)*(1.+.25*h); return h<.30?0.:-smoothstep(.36,.05,a)*(.55+.45*h)+.30*smoothstep(.10,0.,abs(a-.38)); }
 if(k<2.5){ float b=p.y*1.55+.10*sin(p.x*.9+floor(p.y*1.55)*2.4), c=floor(b), f=fract(b); float s=p.x*.42+hs(vec2(c,2.))*5., e=smoothstep(0.,.05,fract(s))*smoothstep(1.,.90,fract(s)); return -e*smoothstep(.07,.16,f)*smoothstep(.93,.84,f)*(.5+.5*cos((f-.5)*32.7)); }
 if(k<3.5){ vec2 q=mat2(.86,.51,-.51,.86)*p*vec2(1.15,1.9); q.x+=hs(vec2(floor(q.y),1.))*3.; vec2 c=floor(q), f=fract(q); float m=smoothstep(.0,.17,min(min(f.x,1.-f.x),min(f.y,1.-f.y))); return m*((f.x-.5)*(hs(c)-.5)*2.6+(f.y-.5)*(hs(c+5.3)-.5)*2.6+.28); }
 if(k<4.5){ vec2 q=p*vec2(.62,1.7); q.x+=hs(vec2(floor(q.y),4.))*4.; vec2 f=fract(q)*2.-1.; float y=f.y+f.x*f.x*.45-.22; return (.35*exp(-(abs(y)-.62)*(abs(y)-.62)*40.)-exp(-y*y*7.))*smoothstep(1.,.5,abs(f.x))*smoothstep(1.,.72,abs(f.y)); }
 vec2 q=p*4.4, c=floor(q), f=fract(q)-.5; float h=hs(c); return smoothstep(.46,.0,length(f-(vec2(h,hs(c+9.))-.5)*.4))*(.4+.6*h);
}
// what has happened to the floor. 1 the thumb that made it, with lines that go round something not quite in the middle. 2 a cart. 3 somebody with a rolling pin. 4 boots, one after the other. 5 the years
float stor(vec2 p){ vec2 q=(p-uTo.xy); float c=cos(uTo.z), s=sin(uTo.z); q=mat2(c,-s,s,c)*q/uTo.w; if(uTy>1.5){ float en=smoothstep(3.4,2.7,abs(q.x)); if(en<=0.||abs(q.y)>1.7) return 0.;
  if(uTy<2.5){ float y=q.y+.22*sin(q.x*1.1)+.05*sin(q.x*3.1), a=abs(y)-.40, w=a/.075; return en*(-exp(-w*w)*(.72+.28*smoothstep(-.4,.4,sin(q.x*30.+sign(y)*1.3)))+.28*exp(-(abs(a)-.13)*(abs(a)-.13)*700.)); }
  if(uTy<3.5){ float a=abs(q.y+.06*sin(q.x*1.3))-.50, m=smoothstep(.05,-.05,a); return en*(-.42*m*(.75+.25*cos(q.x*11.))+.75*exp(-(a-.05)*(a-.05)*420.)); }
  if(uTy<4.5){ q.y+=.34*sin(q.x*.95); float k=q.x/.46, n=floor(k), d=mod(n,2.)*2.-1.; if(hs(vec2(n,3.))<.10) return 0.; vec2 f=vec2((fract(k)-.5)*.46,q.y-d*.165-.03*(hs(vec2(n,8.))-.5)); float e=length(f/vec2(.185,.088+.022*smoothstep(-.1,.12,f.x))); return en*(-smoothstep(1.,.72,e)*(1.-.85*smoothstep(.026,.008,abs(f.x+.055)))+.32*smoothstep(.34,.0,abs(e-1.14))*step(1.,e)); }
  float t=(q.x+3.2)/6.4, w=.052*(1.-t)+.010, y=q.y+.26*sin(q.x*1.7+.6)+.10*sin(q.x*4.9)+.035*sin(q.x*13.), d=abs(y); if(q.x>-1.1) d=min(d,abs(y-(q.x+1.1)*.52-.05*sin(q.x*9.))+.004); if(q.x>.5) d=min(d,abs(y+(q.x-.5)*.66+.05*sin(q.x*8.))+.008); return en*(-smoothstep(w,w*.35,d)+.22*exp(-(d-w*1.7)*(d-w*1.7)*900.)); }
 float e=length(q*vec2(1.,1.42)); if(e>1.15) return 0.; vec2 k=q-vec2(-.10,.10); float d=length(k*vec2(1.,1.45+.35*k.x)); d+=.05*sin(k.x*5.+k.y*3.); float m=smoothstep(1.02,.80,e); return -.9*smoothstep(1.12,.90,e)+m*.62*(.5+.5*cos(d*41.)); }
float bs(vec2 d){ return smoothstep(-.05,.05,min(d.x,d.y)); }
float gobo(vec3 P){ if(uGo.x<.5) return 1.; vec2 q=(uStM*vec4(P,1.)).xy/uGo.w-uGo.yz; q+=vec2(sin(q.y*5.+1.),cos(q.x*4.))*.018; float g=0.;
 if(uGo.x<1.5){ vec2 d=vec2(.40,.46)-abs(q); g=bs(d)*smoothstep(.022,.05,abs(q.x+.02))*smoothstep(.022,.05,abs(q.y-.03)); }
 else if(uGo.x<2.5){ float r=length(q*vec2(1.,1.12)); g=smoothstep(.56,.50,r); }
 else if(uGo.x<3.5){ vec2 d=vec2(.62,.50)-abs(q); g=bs(d)*smoothstep(-.10,.30,sin(q.y*26.+q.x*3.)); }
 else if(uGo.x<4.5){ vec3 k=texture2D(t2,q*.55+.13).rgb, l=texture2D(t2,q*1.6+.4).rgb; g=smoothstep(.40,.52,k.b*.75+l.b*.25); }
 else { vec2 a=q; a.y=max(0.,a.y-.10); float r=max(length(a*vec2(1.,1.))-.34,-.62-q.y); g=smoothstep(.03,-.03,r); }
 return g; }
void main(){
 vec3 Vv=cameraPosition-vP; float dist=length(Vv); vec3 V=Vv/dist; float g=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715)))); // an even grain, so what comes too close melts instead of crumbling
#ifndef FIG
 if(uSe.w>0.){ vec3 D=uSe.xyz-cameraPosition; float t=dot(vP-cameraPosition,D)/dot(D,D); if(t<.90){ float r=length(vP-(cameraPosition+D*t)); float a=smoothstep(uSe.w*.55,uSe.w,r); a=max(a,smoothstep(.80,.90,t)); if(uNr>.5) a=min(a,smoothstep(.5,.72,t)); if(vN.z>.85&&vP.z<.45) a=1.; if(a<g*.92+.04) discard; } }
 if(dist<2.4&&smoothstep(1.2,2.4,dist)<g) discard;
#else
 if(uAl<.99&&uAl<g) discard;
#endif
 vec3 N=normalize(vN); vec3 Pm=vM, Nm=normalize(vNM); vec3 w=pow(abs(Nm),vec3(5.)); w/=w.x+w.y+w.z; float pr=vC.a;
 vec3 alb=pow(vC.rgb,vec3(2.2)); float ro=vPa.x, me=vPa.y, em=vPa.z, sp=vPa.w; float hv=clamp((uTint.b-1.12)/1.28,0.,1.); vec3 ti=uTint; if(hv>0.&&vM.z>uHz){ hv=0.; ti=vec3(1.); } if(hv>0.){ float lu=dot(alb,vec3(.35,.5,.15)); alb=mix(alb,vec3(.80,.83,.90)*(.30+.70*smoothstep(.0,.16,lu)),hv); ro=mix(ro,.10,hv); sp=mix(sp,1.,hv); pr*=1.-hv*.85; me*=1.-hv; } else alb*=ti; vec3 L; float cav=1.; vec3 N2=N;
 if(vW>.7){ vec2 q=vP.xy; vec3 a=texture2D(t2,q*.11+uT*vec2(.012,.007)).rgb*2.-1., b=texture2D(t2,q*.23-uT*vec2(.008,.013)).rgb*2.-1.; N2=normalize(N+vec3(a.xy+b.xy,0.)*.42); }
 else {
#ifdef FIG
  float q1=.86, q2=.5; float k1=1.0, k3=.34, kc=.75;
#else
  float q1=.300, q2=.105; float k1=1.05, k3=.0, kc=.80; if(uFin>.5){ q1=.62; k1=.70; k3=.42; }
#endif
  vec3 ax=texture2D(t1,Pm.yz*q1+.13).rgb, ay=texture2D(t1,Pm.xz*q1+.37).rgb, az=texture2D(t1,Pm.xy*q1+.71).rgb; vec3 bx=texture2D(t2,Pm.yz*q2+.2).rgb, by=texture2D(t2,Pm.xz*q2).rgb, bz=texture2D(t2,Pm.xy*q2+.5).rgb;
  vec3 a=vec3(0.,ax.xy*2.-1.)*w.x+vec3(ay.x*2.-1.,0.,ay.y*2.-1.)*w.y+vec3(az.xy*2.-1.,0.)*w.z; vec3 b=vec3(0.,bx.xy*2.-1.)*w.x+vec3(by.x*2.-1.,0.,by.y*2.-1.)*w.y+vec3(bz.xy*2.-1.,0.)*w.z; float hh=ax.b*w.x+ay.b*w.y+az.b*w.z, mm=bx.b*w.x+by.b*w.y+bz.b*w.z;
  float fade=1./(1.+dist*dist*.0009); float pq=min(1.,.45+pr*.62)*(1.-hv*.85); vec3 dn=a*pq*k1*fade+b*pq*.34;
  if(k3>0.){ vec3 cx=texture2D(t3,Pm.yz*1.35).rgb, cy=texture2D(t3,Pm.xz*1.35+.37).rgb, cz=texture2D(t3,Pm.xy*1.35+.71).rgb; dn+=(vec3(0.,cx.xy*2.-1.)*w.x+vec3(cy.x*2.-1.,0.,cy.y*2.-1.)*w.y+vec3(cz.xy*2.-1.,0.)*w.z)*k3*pq/(1.+dist*dist*.006); }
#ifndef FIG
  float re=0.;
  if(uFin<.5&&vW<.05&&dist<26.){ float ku=Nm.z>.62?uRe.x:uRe.y, kr=uRe.z; float mx=max(vC.r,max(vC.g,vC.b)), mn=min(vC.r,min(vC.g,vC.b)); if(uRe.w>.5&&mx-mn<.09&&mx>.72&&me<.2){ ku=0.; dn*=.35; } else if(uRe.w<.5&&Nm.z<.62){ if(vC.r>vC.g*1.18&&vC.g>vC.b*1.12&&vC.g>vC.r*.46&&mx<.80) ku=2.; else if(ku>1.5&&ku<2.5&&mx-mn<.13) ku=3.; }
   if(ku>.5){ vec2 q=w.x>.5?Pm.yz:w.y>.5?Pm.xz:Pm.xy; if(ku>1.5&&ku<2.5&&Nm.z<.62) q=q.yx; float ep=.035; float h0=rel(q,ku), h1=rel(q+vec2(ep,0.),ku), h2=rel(q+vec2(0.,ep),ku); vec2 gd=vec2(h1-h0,h2-h0)/ep*.045*kr; if(ku>1.5&&ku<2.5&&Nm.z<.62) gd=gd.yx; float fd=1./(1.+dist*dist*.0035); gd=clamp(gd,-.85,.85)*fd; dn+=w.x>.5?-vec3(0.,gd):w.y>.5?-vec3(gd.x,0.,gd.y):-vec3(gd,0.); re=clamp(h0,-1.,1.)*.16*kr*fd; }
   if(uTo.w>0.&&Nm.z>.80&&vP.z<.75){ float h0=stor(vM.xy); if(h0!=0.){ float ep=.03; vec2 gd=vec2(stor(vM.xy+vec2(ep,0.))-h0,stor(vM.xy+vec2(0.,ep))-h0)/ep*.085; dn-=vec3(clamp(gd,-1.1,1.1),0.); re+=h0*.20; } }
  }
  alb*=1.+re;
#endif
  cav=1.+(hh-.52)*kc*pq*fade; alb*=1.+(mm-.5)*.55*pq; float gr=dot(alb,vec3(.3,.55,.15)); alb=mix(vec3(gr),alb,1.+(hh-.5)*.35*pq); if(ro>.24&&me<.3){ ro=mix(ro,1.,.55); sp*=.42; }
  N2=normalize(N+dn);
 }
 float nk=max(dot(N,uK),0.), nk2=max(dot(N2,uK),0.); float sh=shad(vP,N);
#ifdef FIG
 float ao=.35+.65*vL.a; float hemi=.5+.5*N2.z; float hs0=hard(vP,N), go=gobo(vP); float dag=(1.-hs0)*mix(1.,go,.8); vec3 key=uPr*uKc*nk2*(1.-sh*.85)*mix(.42,1.22,dag); L=(uPr*uA*(.45+.75*hemi)+uPr*uFc*max(dot(N2,uF),0.)*.55)*ao+key*mix(1.,ao,.4); { float ri=pow(1.-max(dot(N,V),0.),2.6)*smoothstep(-.25,.75,dot(N2,normalize(vec3(-uK.x*1.4,.55,.62)))); L+=uPr*uRim*ri*(.35+.65*ao); } float lum=dot(uPr,vec3(.3,.5,.2)); float vis=(1.-sh)*ao;
#else
 L=vL.rgb*vL.rgb*4.*uPr; float rat=(.30+nk2)/(.30+nk); L*=mix(1.,rat,.95); float hs0=hard(vP,N), go=gobo(vP); float dag=(1.-hs0)*go; float lb=dot(L,vec3(.3,.5,.2)); L=mix(L,vec3(lb)*uSk*1.12,uJ)*uMx.x*mix(vec3(1.),uCo*vec3(.46,.46,.56)+(1.-uCo),sh*(1.-dag*.6)); L+=uKc*uPr*uMx.y*nk2*dag*(1.-sh*uCo)*(.30+.70*smoothstep(.0,.35,lb)); float lum=dot(L,vec3(.3,.5,.2)); float vis=clamp(lum*1.3,0.,1.);
#endif
 { float q=uMo.w*smoothstep(0.,3.4,vP.x*uMo.x+vP.z*uMo.y-uMo.z);
#ifdef FIG
  q*=.45;
#endif
  L*=1.-q; }
 vec3 R=reflect(-V,N2); float nv=max(dot(N2,V),0.); float F=.05*sp*2.+(1.-.05*sp)*pow(1.-nv,5.)*(1.-ro)*.8; vec3 H=normalize(V+uK); float ex=mix(260.,9.,sqrt(clamp(ro,0.,1.))); float hl=pow(max(dot(N2,H),0.),ex)*(ex+8.)*.022*sp;
 vec3 env=mix(uGr,uSky,sky(R)); env+=uKc*smoothstep(.90,.96,dot(R,uK))*(1.-ro)*1.6;
 L=mix(L,min(L,vec3(.4)),smoothstep(.12,.4,em)); vec3 c=alb*L*cav*(1.-.62*me); vec3 st=mix(vec3(1.),alb*1.6,me); c+=st*hl*vis*uKc*1.15*(vW>.7?2.2:1.); c+=st*env*(F+me*.42)*(.25+.75*min(1.,lum*1.2))*(vW>.7?1.5:1.); float mk=max(alb.r,max(alb.g,alb.b))+.001; vec3 hu=alb/mk; float ek=em*4.*mk; c+=mix(alb*em*4.,pow(hu,vec3(1.5))*min(ek,1.15),smoothstep(.12,.45,1.-min(hu.r,min(hu.g,hu.b))))*uFl+uGlow*(.45+.55*nv);
 float fg=1.-exp(-max(0.,dist-uFogD)*.022); c=mix(c,uFog,clamp(fg,0.,.62)*step(.01,uFogD));
 c=neutral(c*1.34); c=mix(12.92*c,1.055*pow(max(c,vec3(.0031)),vec3(1./2.4))-.055,step(.0031308,c));
 gl_FragColor=vec4(c, clamp(abs(1./dist-1./uFok)*uFok*1.55-.10,0.,1.));
}`;
const SKYV = `varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }`;
const SKYF = `precision highp float; varying vec3 d; uniform sampler2D t1,t2; uniform vec3 a,b; uniform float inne; void main(){ vec3 n=normalize(d); vec2 q=vec2(atan(n.x,n.y)*1.5,n.z*3.2); vec3 m=texture2D(t2,q*.17).rgb, k=texture2D(t2,q*.41+.3).rgb, p=texture2D(t1,q*1.3).rgb; float h=clamp(n.z*1.5+.12+(m.b-.5)*.9,0.,1.); vec3 c=mix(b,a,smoothstep(.05,.75,h)); c*=.92+.5*(k.b-.5)+(p.x-.5)*.16+(m.x-.5)*.5; c*=inne>.5?.07:1.18; c=mix(12.92*c,1.055*pow(max(c,vec3(.0031)),vec3(1./2.4))-.055,step(.0031308,c)); gl_FragColor=vec4(c,inne>.5?.35:.75); }`;
const QV = `varying vec2 u; void main(){ u=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }`;
const BLUR = `precision highp float; varying vec2 u; uniform sampler2D t; uniform vec2 S; void main(){ vec4 c=texture2D(t,u); float A=c.a, W=1.; vec3 s=c.rgb; for(int i=0;i<14;i++){ float f=float(i)+.5; float r=sqrt(f/14.)*9.; float a=f*2.39996; vec4 q=texture2D(t,u+vec2(cos(a),sin(a))*r/S); float w=q.a*.96+.04; s+=q.rgb*w; W+=w; A+=q.a; } gl_FragColor=vec4(s/W,A/15.); }`;
const FIN = `precision highp float; varying vec2 u; uniform sampler2D t,b; uniform vec4 I; uniform vec2 S; uniform float P,Fk,Ik,Dk; ${NOISE}
void main(){ vec4 c=texture2D(t,u), d=texture2D(b,u); float k=smoothstep(.10,.55,max(c.a,d.a*.8))*Dk; vec3 o=mix(c.rgb,d.rgb,k); vec2 g=floor(u*S/1.7)+P*vec2(17.3,9.1); float n=(hs(g)+hs(g+7.7)-1.)*.030; vec2 q=(u-.5)*vec2(1.,.86); o*=1.-smoothstep(.42,.90,length(q)*1.18)*.26; o=(o+n*(.3+o))*Fk;
 vec2 e=(u-vec2(I.x,1.-I.y))*vec2(S.x/S.y,1.); float a=atan(e.y,e.x); float w=.018*sin(a*5.+Ik)+.012*sin(a*9.-Ik*1.7)+.006*sin(a*17.+Ik*3.); float r=I.z*(1.+w); float h=smoothstep(r-.004,r+.004,length(e)); o=mix(o,smoothstep(r+.05,r+.004,length(e))*.10*vec3(1.,.55,.4),h); gl_FragColor=vec4(o*(1.-I.w),1.); }`;
K.u = null;
const nytex = (url, srgb) => new Promise((ok, nei) => { const im = new Image(); let n = 0; im.onload = () => { const t = new T.Texture(im); t.wrapS = t.wrapT = T.RepeatWrapping; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.colorSpace = T.NoColorSpace; t.flipY = false; t.needsUpdate = true; ok(t); }; im.onerror = () => ++n < 4 ? setTimeout(() => { im.src = 'assets/' + url + '?r=' + n; }, 400 * n) : nei(new Error(url)); im.src = 'assets/' + url; });
K.initGL = function (cv) {
  let r; try { const gl = cv.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!K.keepBuffer }); if (!gl) return false; r = new T.WebGLRenderer({ canvas: cv, context: gl }); } catch (e) { return false; }
  K.r = r; K.cv = cv; r.autoClear = false; r.outputColorSpace = T.LinearSRGBColorSpace; r.shadowMap.enabled = false; r.debug.checkShaderErrors = !!K.test;
  const f = v => ({ value: v }), v = (a, b, c) => f(new V3(a, b, c)); const d = new T.DataTexture(new Uint8Array([128, 128, 128, 255]), 1, 1); d.needsUpdate = true;
  const u = K.u = { uSv: f(new T.Vector3(0, 0, 1)), t1: f(d), t2: f(d), t3: f(d), tSh: f(null), tSt: f(null), uShM: f(new T.Matrix4()), uStM: f(new T.Matrix4()), uGo: f(new T.Vector4(0, 0, 0, 1)), uMx: v(.62, .8, 0), uSk: v(1, 1, 1), uJ: f(.2), uFin: f(0), uNr: f(0), uHz: f(99), uRim: v(.5, .6, .8), uK: v(0, -.6, .8), uKc: v(1, 1, 1), uF: v(.6, -.6, .3), uFc: v(.5, .5, .6), uA: v(.5, .5, .55), uSky: v(.6, .7, .9), uGr: v(.3, .2, .2), uFog: v(.5, .5, .6), uFogD: f(0), uRe: f(new T.Vector4()), uTo: f(new T.Vector4()), uTy: f(1), uSe: f(new T.Vector4()), uMo: f(new T.Vector4()), uT: f(0), uFl: f(1), uFok: f(10), uShOn: f(1), uCo: f(1), uWarp: v(0, 0, 0) };
  const own = () => ({ uHz: f(99), uPr: v(1, 1, 1), uTint: v(1, 1, 1), uGlow: v(0, 0, 0), uAl: f(1), uEt: v(0, 0, 0) }); const mk = (def, side) => { const m = new T.ShaderMaterial({ vertexShader: VS, fragmentShader: FSH, defines: def, side }); Object.assign(m.uniforms, u, own()); return m; };
  K.matS = mk({}, T.FrontSide); K.matS2 = mk({}, T.DoubleSide); K.matF = mk({ FIG: 1 }, T.FrontSide); K.matF2 = mk({ FIG: 1 }, T.DoubleSide);
  K.matD = new T.ShaderMaterial({ vertexShader: 'void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'void main(){ gl_FragColor=vec4(1.); }', side: T.DoubleSide, colorWrite: false });
  K.w = new T.Scene(); K.w.matrixWorldAutoUpdate = true; K.dyn = new T.Group(); K.w.add(K.dyn); K.kam = new T.PerspectiveCamera(30, 1.33, .3, 120); K.kam.up.set(0, 0, 1); K.sol = new T.OrthographicCamera(-7, 7, 7, -7, 1, 60); K.sol.up.set(0, 0, 1);
  K.himmel = new T.Mesh(new T.SphereGeometry(50, 32, 20), new T.ShaderMaterial({ vertexShader: SKYV, fragmentShader: SKYF, side: T.BackSide, depthWrite: false, uniforms: { t1: u.t1, t2: u.t2, a: v(.3, .5, .8), b: v(.8, .6, .5), inne: f(0) } })); K.himmel.geometry.rotateX(Math.PI / 2); K.himmel.frustumCulled = false; K.himmel.renderOrder = 10; K.w.add(K.himmel);
  const dt = new T.DepthTexture(1024, 1024); dt.type = T.UnsignedIntType; K.rtS = new T.WebGLRenderTarget(1024, 1024, { depthTexture: dt, depthBuffer: true, minFilter: T.NearestFilter, magFilter: T.NearestFilter }); u.tSh.value = dt; const d2 = new T.DepthTexture(2048, 2048); d2.type = T.UnsignedIntType; K.rtSt = new T.WebGLRenderTarget(2048, 2048, { depthTexture: d2, depthBuffer: true, minFilter: T.NearestFilter, magFilter: T.NearestFilter }); u.tSt.value = d2; K.sol2 = new T.OrthographicCamera(-9, 9, 9, -9, 1, 90); K.sol2.up.set(0, 0, 1); K.matD1 = new T.ShaderMaterial({ vertexShader: K.matD.vertexShader, fragmentShader: K.matD.fragmentShader, side: T.FrontSide, colorWrite: false });
  K.qs = new T.Scene(); K.qc = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); const qg = new T.BufferGeometry(); qg.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)); K.q = new T.Mesh(qg); K.q.frustumCulled = false; K.qs.add(K.q);
  const qm = (fs, un) => new T.ShaderMaterial({ vertexShader: QV, fragmentShader: fs, uniforms: un, depthTest: false, depthWrite: false }); K.mB = qm(BLUR, { t: f(null), S: f(new T.Vector2()) }); K.mE = qm(FIN, { t: f(null), b: f(null), I: f(new T.Vector4(.5, .5, 9, 0)), S: f(new T.Vector2()), P: f(0), Fk: f(1), Ik: f(0), Dk: f(1) });
  // soft light around lamps, sparks and dust
  K.glo = new T.ShaderMaterial({ vertexShader: `attribute vec4 q; varying vec2 u; varying vec3 c; uniform vec3 uC; uniform float uS; void main(){ u=position.xy; c=vec3(1.); vec4 p=viewMatrix*vec4((modelMatrix*vec4(0.,0.,0.,1.)).xyz,1.); p.xy+=position.xy*uS; p.z+=.25; gl_Position=projectionMatrix*p; }`, fragmentShader: `precision highp float; varying vec2 u; uniform vec3 uC; void main(){ float r=1.-min(1.,length(u)); gl_FragColor=vec4(uC*r*r*r,0.); }`, uniforms: { uC: v(1, 1, 1), uS: f(1) }, transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: 201, blendDst: 201, blendSrcAlpha: 200, blendDstAlpha: 201 });
  const gg = K.gloG = new T.BufferGeometry(); gg.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); gg.setIndex([0, 1, 2, 0, 2, 3]);
  // An iPad that runs short of room may take the picture back. What has been done is kept, the picture comes back if it can, and if it does not there is a button.
  let borte = 0; const bort = () => { clearTimeout(borte); borte = 0; const e = document.getElementById('borte'); if (e) e.hidden = true; };
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); K.lost = true; try { K.scene && K.ui && K.ui.m !== 'tittel' && K.save(); } catch (x) {} if (!borte) borte = setTimeout(() => { const b = document.getElementById('borte'); if (b) b.hidden = false; }, 1200); });
  cv.addEventListener('webglcontextrestored', () => { K.lost = false; bort(); K.size(); });
  K.leire = Promise.all([nytex('leire1.webp'), nytex('leire2.webp'), nytex('leire3.webp')]).then(([a, b, c]) => { u.t1.value = a; u.t2.value = b; u.t3.value = c; }); return true;
};
// A soft glow in the air. Returned so that whoever made it can move it, dim it or remove it.
K.glod = function (x, y, z, r, c, a = 1, til = K.dyn) { const m = new T.Mesh(K.gloG, K.glo); m.position.set(x, y, z); m.r = r; m.c = c; m.a = a; m.skygge = false; m.frustumCulled = false; m.renderOrder = 20; m.onBeforeRender = () => { const u = K.glo.uniforms; const q = m.matrixWorld.elements; u.uS.value = m.r * (m.f || 1) * Math.hypot(q[0], q[1], q[2]); u.uC.value.set(m.c[0] * m.a, m.c[1] * m.a, m.c[2] * m.a).multiplyScalar(m.f || 1); K.glo.uniformsNeedUpdate = true; }; til.add(m); return m; };

// ---------------------------------------------------------------- files
const filer = new Map();
const tett = s => { const n = (s.length - 2) >> 1, N = (n * 13 >> 3) - +s[1], a = new Uint8Array(N); let k = 0, m = 0, w = 0; for (let i = 2; w < N; i += 2) { const p = s.charCodeAt(i), q = s.charCodeAt(i + 1); k |= ((p > 92 ? p - 36 : p - 35) + 91 * (q > 92 ? q - 36 : q - 35)) << m; m += 13; while (m >= 8 && w < N) { a[w++] = k & 255; k >>>= 8; m -= 8; } } return a.buffer; }; // thirteen bits in two signs; tools/tekst.py writes it
// Text to bytes. The 3D files and the short sounds travel as text, which every reader of the page is allowed to fetch.
K.raa = s => { if (s[0] === '~') return tett(s); if (Uint8Array.fromBase64) return Uint8Array.fromBase64(s).buffer; const b = atob(s), n = b.length, a = new Uint8Array(n); for (let i = 0; i < n; i++) a[i] = b.charCodeAt(i); return a.buffer; };
// A download that has gone quiet is dropped and asked for again. While the player waits for it, the page says so.
K.nett = (u, hode = 14000, kropp = 90000) => { const a = new AbortController(); let t = setTimeout(() => a.abort(), hode); return fetch(u, { signal: a.signal }).then(r => { clearTimeout(t); t = setTimeout(() => a.abort(), kropp); return r; }, e => { clearTimeout(t); throw e; }); };
const strev = new Set(), melde = () => { const e = document.getElementById('vent'); if (!e) return; if (strev.size && K.busy) { e.hidden = false; e.textContent = 'Får ikke hentet leira. Prøver igjen.'; e.strev = 1; } else if (e.strev) { e.strev = 0; e.hidden = true; e.textContent = 'Henter leire …'; } };
K.hent = function (url) { let p = filer.get(url); if (p) return p; const APP = window.KNADD_APP, go = n => K.nett('assets/' + (APP ? url : url.replace(/\.bin$/, '.json')) + (n ? '?r=' + n : ''), 14000 + 4000 * Math.min(n, 4)).then(r => { if (!r.ok) throw Object.assign(new Error(url + ' ' + r.status), { mangler: r.status === 404 }); return !APP && /\.bin$/.test(url) ? r.json().then(K.raa) : r.arrayBuffer(); }).catch(e => { if (n >= (K.begun && !e.mangler ? 60 : 4)) throw e; if (n > 0 && K.begun) { strev.add(url); melde(); } return new Promise(ok => setTimeout(ok, Math.min(3000, 350 * (n + 1)))).then(() => go(n + 1)); }); p = go(0).finally(() => { if (strev.delete(url)) melde(); }); filer.set(url, p); p.catch(() => { filer.delete(url); K.failed = (K.failed || 0) + 1; }); return p; };
K.slipp = u => filer.delete(u);
class Leser {
  constructor(buf) { this.b = T.inflateSync(new Uint8Array(buf)); const n = new DataView(this.b.buffer, this.b.byteOffset).getUint32(0, true); this.h = JSON.parse(new TextDecoder().decode(this.b.subarray(4, 4 + n))); this.p = 4 + n; }
  by(n) { const r = this.b.subarray(this.p, this.p + n); this.p += n; return r; }
  zz(n) { const a = this.by(n), b = this.by(n), o = new Int32Array(n); let s = 0; for (let i = 0; i < n; i++) { const v = a[i] | b[i] << 8; s += (v >>> 1) ^ -(v & 1); o[i] = s; } return o; }
  zr(n) { const a = this.by(n), b = this.by(n), o = new Int16Array(n); for (let i = 0; i < n; i++) { const v = a[i] | b[i] << 8; o[i] = (v >>> 1) ^ -(v & 1); } return o; }
  d8(n) { const a = this.by(n), o = new Uint8Array(n); let s = 0; for (let i = 0; i < n; i++) o[i] = s = (s + a[i]) & 255; return o; }
  tri(t) { const n = t * 3, a = this.by(n), b = this.by(n), c = this.by(n), o = new Uint32Array(n); let h = 0; for (let i = 0; i < n; i++) { const v = h - (a[i] | b[i] << 8 | c[i] << 16); o[i] = v; if (v >= h) h = v + 1; } return o; }
  // one mesh: points, colours, what the clay is like, baked light, triangles
  mesh(h) { const n = h.n, q = h.sp / ((1 << h.bits) - 1), X = this.zz(n), Y = this.zz(n), Z = this.zz(n), P = new Float32Array(n * 3), C = new Uint8Array(n * 4), M = new Uint8Array(n * 4), L = new Uint8Array(n * 4); for (let i = 0; i < n; i++) { P[i * 3] = h.lo[0] + X[i] * q; P[i * 3 + 1] = h.lo[1] + Y[i] * q; P[i * 3 + 2] = h.lo[2] + Z[i] * q; } const put = (A, k) => { const v = this.d8(n); for (let i = 0; i < n; i++) A[i * 4 + k] = v[i]; }; put(C, 0); put(C, 1); put(C, 2); put(M, 0); put(M, 1); put(M, 2); put(C, 3); put(M, 3); put(L, 3); const W = this.d8(n); if (h.l) { put(L, 0); put(L, 1); put(L, 2); } return { P, C, M, L, W, I: this.tri(h.t) }; }
}
K.Leser = Leser;
// What is outside a room is not black. It is the same wall, going on into the dark.
const kantfarge = s => { const R = s.m.rom; if (!R || R.length < 4) return null; const S = [0, 0, 0]; let n = 0; for (const k in s.deler) { const g = s.deler[k].geometry, P = g && g.getAttribute('position'), C = g && g.getAttribute('aC'), L = g && g.getAttribute('aL'); if (!P || !C) continue; for (let i = 0; i < P.count; i += 3) { const x = P.getX(i), z = P.getZ(i); if (P.getY(i) > -2.5 || z < .4 || z > 5 || Math.min(Math.abs(x - R[0]), Math.abs(x - R[1])) > .7) continue; for (let c = 0; c < 3; c++) S[c] += Math.pow(C.getComponent(i, c), 2.2) * (L ? L.getComponent(i, c) : .5); n++; } } return n > 20 ? S.map(v => v / n) : null; };
function normaler(P, I, W, n = P.length / 3) {
  const N = new Float32Array(n * 3), o = new Int8Array(n * 4); for (let i = 0; i < I.length; i += 3) { const a = I[i] * 3, b = I[i + 1] * 3, c = I[i + 2] * 3, ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2], x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx; for (const k of [a, b, c]) { N[k] += x; N[k + 1] += y; N[k + 2] += z; } }
  for (let i = 0; i < n; i++) { const x = N[i * 3], y = N[i * 3 + 1], z = N[i * 3 + 2], l = 127 / (Math.hypot(x, y, z) || 1); o[i * 4] = x * l; o[i * 4 + 1] = y * l; o[i * 4 + 2] = z * l; o[i * 4 + 3] = W ? W[i] >> 1 : 0; } return o;
}
K.normaler = normaler;
K.geo = function (d, N) { const g = new T.BufferGeometry(), a = (n, v, k, no) => g.setAttribute(n, v.isBufferAttribute ? v : new T.BufferAttribute(v, k, no)); a('position', d.P, 3); a('aN', N || normaler(d.P, d.I, d.W), 4, true); a('aC', d.C, 4, true); a('aP', d.M, 4, true); a('aL', d.L, 4, true); g.setIndex(d.I.isBufferAttribute ? d.I : new T.BufferAttribute(d.I, 1)); return g; };

// ---------------------------------------------------------------- the camera the places were first drawn for; still used to say where things are
K.proj = function (p, sc = K.scene) { const m = sc.m, a = m.pitch * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), vy = p[1] + m.D * c, vz = p[2] - m.D * s, dep = vy * c - vz * s, up = vy * s + vz * c, f = m.ppu * m.D; return { x: m.W / 2 + m.ox + f * p[0] / dep, y: m.H * m.floor - f * up / dep, s: m.D / dep * m.ppu }; };
K.strale0 = function (sx, sy, m) { const a = m.pitch * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), f = m.ppu * m.D, X = (sx - m.W / 2 - m.ox) / f, Y = (m.H * m.floor - sy) / f; return { o: [0, -m.D * c, m.D * s], d: [X, c + Y * s, -s + Y * c] }; };
// First triangle along a line. Plain and quick enough for one tap.
K.straal = function (o, d, geos, skin) {
  let best = Infinity, hit = null; for (const g of geos) { const P = g.P, I = g.I; for (let i = 0; i < I.length; i += 3) { const a = I[i] * 3, b = I[i + 1] * 3, c = I[i + 2] * 3, e1x = P[b] - P[a], e1y = P[b + 1] - P[a + 1], e1z = P[b + 2] - P[a + 2], e2x = P[c] - P[a], e2y = P[c + 1] - P[a + 1], e2z = P[c + 2] - P[a + 2], px = d[1] * e2z - d[2] * e2y, py = d[2] * e2x - d[0] * e2z, pz = d[0] * e2y - d[1] * e2x, det = e1x * px + e1y * py + e1z * pz; if (det < 1e-9) continue; const tx = o[0] - P[a], ty = o[1] - P[a + 1], tz = o[2] - P[a + 2], u = tx * px + ty * py + tz * pz; if (u < 0 || u > det) continue; const qx = ty * e1z - tz * e1y, qy = tz * e1x - tx * e1z, qz = tx * e1y - ty * e1x, v = d[0] * qx + d[1] * qy + d[2] * qz; if (v < 0 || u + v > det) continue; const t = (e2x * qx + e2y * qy + e2z * qz) / det; if (t > 1e-3 && t < best) { best = t; hit = { t, g, n: [e1y * e2z - e1z * e2y, e1z * e2x - e1x * e2z, e1x * e2y - e1y * e2x] }; } } }
  if (hit) hit.p = [0, 1, 2].map(k => o[k] + d[k] * best); return hit;
};

// ---------------------------------------------------------------- places
// Floor that lay hidden under a lump when the light was baked is pitch black. Where it peeps out it takes the light of the floor around it.
const lysne = d => { const n = d.P.length / 3, B = new Map(), nr = i => Math.floor(d.P[i * 3] / 1.2) * 4096 + Math.floor(d.P[i * 3 + 1] / 1.2), lum = i => d.L[i * 4] + d.L[i * 4 + 1] + d.L[i * 4 + 2]; const G = []; for (let i = 0; i < n; i++) { const z = d.P[i * 3 + 2]; if (z > .28 || z < -1.6) continue; const k = nr(i); let b = B.get(k); if (!b) B.set(k, b = []); b.push(i); G.push(i); } const S1 = new Map(); for (const [k, b] of B) { b.sort((x, y) => lum(x) - lum(y)); const a = b.slice(Math.floor(b.length * .6), Math.max(1, Math.floor(b.length * .85))), o = [0, 0, 0, 0]; for (const i of a) for (let j = 0; j < 4; j++) o[j] += d.L[i * 4 + j] / a.length; S1.set(k, o); } for (const i of G) { let m = S1.get(nr(i)), l = m[0] + m[1] + m[2]; for (const q of [4096, -4096, 1, -1]) { const e = S1.get(nr(i) + q); if (e && e[0] + e[1] + e[2] > l * 1.6) { m = e; l = e[0] + e[1] + e[2]; } } if (lum(i) < l * .42) for (let j = 0; j < 4; j++) d.L[i * 4 + j] = Math.max(d.L[i * 4 + j], m[j] * .62); } };
class Scene {
  constructor(name) { this.name = name; this.on = new Set(); this.g = new T.Group(); this.deler = {}; this.lamper = []; }
  async load() {
    const L = new Leser(await K.hent('tre/s_' + this.name + '.bin')); await 0; const h = this.m = L.h; this.marks = h.marks; for (const q of h.m) { const d = L.mesh(q); if (this.name === 'vannet' && d.W) d.W.fill(0); if (K.farge2) K.farge2(this.name, d, q.g && q.g !== 'g' && q.g[0] !== '+'); if (!q.g || q.g === 'g') lysne(d); const g = K.geo(d), me = new T.Mesh(g, '+f+v+h'.includes(q.g) && q.g ? K.matS : K.matS2); me.frustumCulled = false; me.matrixAutoUpdate = false; me.d = d; this.g.add(me); this.deler[q.g] = me; }
    const n = h.nett; this.G = L.by(n.nx * n.ny); this.pr = L.by(h.pr[0] * h.pr[1] * 3); this.alle = Object.values(this.deler); this.underlag(); this.oppdater(); return this;
  }
  // a thin sheet just under the floor, in the floor's own colours, so the seams between lumps never show the dark behind
  underlag() {
    const n = this.m.nett, h = .32, X0 = n.x - 1, Y0 = n.y - 1, w = Math.ceil((n.nx * n.h + 2) / h), v = Math.ceil((n.ny * n.h + 2) / h), N = w * v; if (!(N > 0 && N < 60000)) return; const zm = new Float32Array(N).fill(9), hv = new Int32Array(N).fill(-1), hd = [], bd = new Float32Array(N).fill(9);
    for (const q in this.deler) { if (q && q !== 'g') continue; const d = this.deler[q].d, a = d.N0 || (d.N0 = this.deler[q].geometry.getAttribute('aN').array); hd.push(d); const di = hd.length - 1; for (let i = 0; i < d.P.length / 3; i++) { const z = d.P[i * 3 + 2]; if (z > .3 || z < -1.6 || a[i * 4 + 2] < 70) continue; const x = (d.P[i * 3] - X0) / h, y = (d.P[i * 3 + 1] - Y0) / h, c = Math.round(x), r = Math.round(y); if (c < 0 || r < 0 || c >= w || r >= v) continue; const k = r * w + c, e = Math.hypot(x - c, y - r) + Math.max(0, z) * 2; if (z < zm[k]) zm[k] = z; if (e < bd[k]) { bd[k] = e; hv[k] = di * 1e7 + i; } } }
    for (let g = 0; g < 2; g++) { const h1 = hv.slice(), z1 = zm.slice(); for (let r = 0; r < v; r++) for (let c = 0; c < w; c++) { const k = r * w + c; if (h1[k] >= 0) continue; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const x = c + a, y = r + b; if (x < 0 || y < 0 || x >= w || y >= v || h1[y * w + x] < 0) continue; hv[k] = h1[y * w + x]; zm[k] = Math.min(zm[k], z1[y * w + x]); } } }
    const id = new Int32Array(N).fill(-1), P = [], C = [], M = [], L = [], W = [], I = []; let m = 0; for (let k = 0; k < N; k++) { if (hv[k] < 0) continue; const d = hd[Math.floor(hv[k] / 1e7)], i = hv[k] % 1e7, c = k % w, r = Math.floor(k / w); let z = zm[k]; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const x = c + a, y = r + b; if (x >= 0 && y >= 0 && x < w && y < v && hv[y * w + x] >= 0) z = Math.min(z, zm[y * w + x]); } id[k] = m++; P.push(X0 + c * h, Y0 + r * h, z - .05); for (let j = 0; j < 4; j++) { C.push(d.C[i * 4 + j]); M.push(d.M[i * 4 + j]); L.push(d.L[i * 4 + j]); } W.push(0); }
    for (let r = 0; r < v - 1; r++) for (let c = 0; c < w - 1; c++) { const a = id[r * w + c], b = id[r * w + c + 1], e = id[(r + 1) * w + c + 1], f = id[(r + 1) * w + c]; const flat = (q, s, t) => q >= 0 && s >= 0 && t >= 0 && Math.max(P[q * 3 + 2], P[s * 3 + 2], P[t * 3 + 2]) - Math.min(P[q * 3 + 2], P[s * 3 + 2], P[t * 3 + 2]) < .3; if (flat(a, b, e)) I.push(a, b, e); if (flat(a, e, f)) I.push(a, e, f); } if (!I.length) return;
    const me = this.und = new T.Mesh(K.geo({ P: new Float32Array(P), C: new Uint8Array(C), M: new Uint8Array(M), L: new Uint8Array(L), W: new Uint8Array(W), I: new Uint32Array(I) }), K.matS); me.frustumCulled = false; me.matrixAutoUpdate = false; this.g.add(me);
  }
  free() { for (const m of this.alle || []) { for (const q of m.children) q.geometry && q.geometry.dispose(); m.geometry.dispose(); } this.und && this.und.geometry.dispose(); this.g.removeFromParent(); for (const l of this.lamper) l.removeFromParent(); }
  mark(n) { return this.m.marks[n]; }
  show(n, v = true) { v ? this.on.add(n) : this.on.delete(n); this.oppdater(); }
  oppdater() { if (!this.alle) return; const vis = {}; for (const n in this.deler) vis[n] = !this.m.skjult.includes(n); for (const n in this.m.bytte) if (this.on.has(n)) { for (const g of this.m.bytte[n][0]) vis[g] = true; for (const g of this.m.bytte[n][1]) vis[g] = false; } for (const n of this.on) if (n in vis && !(n in this.m.bytte)) vis[n] = true; for (const n of this.off || []) vis[n] = false; for (const n in vis) if (this.deler[n]) this.deler[n].visible = vis[n]; }
  // walls and furniture between the camera and the room step aside
  vegger(p) { const r = this.m.rom; if (!r) return; for (const n in this.deler) if (n[0] === '+' && 'fvh'.includes(n[1]) && n.length < 4) this.deler[n].visible = n[1] === 'f' ? p.y > r[2] + .3 : n[1] === 'v' ? p.x > r[0] + .3 : p.x < r[1] - .3; }
  // moves or stretches one loose part of the place: up by dz, and k times as tall, measured from its top
  ror(n, dz = 0, k = 1) { const m = this.deler[n]; if (!m) return; if (m.topp == null) { let t = -99; for (let i = 2; i < m.d.P.length; i += 3) t = Math.max(t, m.d.P[i]); m.topp = t; } m.matrix.makeScale(1, 1, k); m.matrix.setPosition(0, 0, dz + m.topp * (1 - k)); m.matrixWorldNeedsUpdate = true; }
  synlige(alt) { return this.alle.filter(m => m.visible && (alt || !m.geometry.x)).map(m => m.d); }
  // floor under a point: height, or null where nothing can stand
  hoyde(x, y) { const gr = this.ground && this.ground(x, y); if (gr != null) return gr; const n = this.m.nett, i = Math.round((x - n.x) / n.h), j = Math.round((y - n.y) / n.h); if (i < 0 || j < 0 || i >= n.nx || j >= n.ny) return null; const v = this.G[j * n.nx + i]; return v === 255 ? null : v / 62.5 - 1; }
  gulv(x, y) { const gr = this.ground && this.ground(x, y); if (gr != null) return gr; const n = this.m.nett, a = clamp((x - n.x) / n.h, 0, n.nx - 1.001), b = clamp((y - n.y) / n.h, 0, n.ny - 1.001), i = Math.floor(a), j = Math.floor(b), u = a - i, v = b - j; let s = 0, w = 0; for (const [p, q, k] of [[0, 0, (1 - u) * (1 - v)], [1, 0, u * (1 - v)], [0, 1, (1 - u) * v], [1, 1, u * v]]) { const g = this.G[(j + q) * n.nx + i + p]; if (g !== 255) { s += (g / 62.5 - 1) * k; w += k; } } return w > .01 ? s / w : 0; }
  lysVed(x, y) { const n = this.m.nett, [w, h] = this.m.pr, a = clamp((x - n.x) / (n.h * 3), 0, w - 1.001), b = clamp((y - n.y) / (n.h * 3), 0, h - 1.001), i = Math.floor(a), j = Math.floor(b), u = a - i, v = b - j, o = [0, 0, 0]; for (let c = 0; c < 3; c++) { const g = (p, q) => { const t = this.pr[((j + q) * w + i + p) * 3 + c] / 255; return t * t * 4; }; o[c] = lerp(lerp(g(0, 0), g(1, 0), u), lerp(g(0, 1), g(1, 1), u), v); } return o; }
  // puts this place's own light into the clay
  tenn() {
    const sv = K.stiv ? K.stiv(this.name) : 0; for (const m of [K.matS, K.matS2]) { m.uniforms.uTint.value.set(1, 1, sv > 0 ? 1.12 + 1.28 * sv : 1); m.uniformsNeedUpdate = true; }
    const h = this.m, u = K.u, n = (p, t) => new V3(p[0] - t[0], p[1] - t[1], p[2] - t[2]).normalize(), k = h.key || { p: [-4, -6, 7], t: [0, 0, 1], c: [1, .9, .8] }, mx = c => { const m = Math.max(...c, .01); return c.map(v => v / m); }; u.uK.value.copy(n(k.p, k.t)); const ku = K.KUNST && K.kunst(this.name) || {}; u.uKc.value.set(...mx(ku.n ? hexlin(ku.n) : k.c.map(v => .62 * v + .38))).multiplyScalar(.95); const sk = ku.s ? hexlin(ku.s) : null, sm = sk ? Math.max(...sk) : 1; u.uSk.value.set(...(sk ? sk.map(v => .35 + .65 * v / sm) : [1, 1, 1])); u.uJ.value = ku.f ? .75 : ku.s ? .45 : .2; const f = h.fyll || { p: [7, -5, 4], c: [.5, .5, .8] }; u.uF.value.copy(n(f.p, [0, 0, 1])); u.uFc.value.set(...mx(f.c)); const am = mx(h.amb), hi = ku.h ? ku.h.map(hexlin) : h.himmel; u.uA.value.set(...am.map(v => .42 + .30 * v)); u.uSky.value.set(...hi[0].map((v, i) => h.ute ? v * .9 : .32 + am[i] * .35)); u.uGr.value.set(...hi[1].map(v => h.ute ? v * .4 : .10)); u.uFog.value.set(...hi[1].map((v, i) => lerp(v, hi[0][i], .3))); u.uFogD.value = h.ute ? 17 : 0; const q = K.himmel.material.uniforms; q.a.value.set(...hi[0]); q.b.value.set(...hi[1]); q.inne.value = h.ute ? 0 : 1; if (!h.ute) { const k = this.kantf || (this.kantf = kantfarge(this)); if (k) { q.a.value.set(...k.map(v => v * 8)); q.b.value.set(...k.map(v => v * 4)); } }
    if (!this.lamper.length) for (const p of h.punkt || []) this.lamper.push(K.glod(p.p[0], p.p[1], p.p[2], clamp(Math.sqrt(p.e) * .11, .5, 1.7), mx(p.c), .22, this.g));
  }
}
K.Scene = Scene;

// ---------------------------------------------------------------- figures: every pose is a shape of its own, swapped twelve times a second
const FI = K.FI = {}; // clip -> { fr: [geometry], n }
K.figFil = function (fil) {
  if (FI['#' + fil]) return FI['#' + fil]; return FI['#' + fil] = K.hent('tre/f_' + fil + '.bin').then(async b => {
    const L = new Leser(b), h = L.h, tops = h.top.map(t => { const d = L.mesh(t); return { d, at: { aC: new T.BufferAttribute(d.C, 4, true), aP: new T.BufferAttribute(d.M, 4, true), aL: new T.BufferAttribute(new Uint8Array(d.L.length).map((_, i) => d.L[i]), 4, true) }, ix: new T.BufferAttribute(d.I, 1) }; }), q = h.sp / 4095; let nn = 0;
    for (const c in h.klipp) { const prev = {}, fr = []; for (const t of h.klipp[c]) { const n = h.top[t].n, dx = L.zr(n), dy = L.zr(n), dz = L.zr(n); let B = prev[t]; if (!B) { B = prev[t] = new Int32Array(n * 3); const P = tops[t].d.P; for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) B[i * 3 + k] = Math.round((P[i * 3 + k] - h.lo[k]) / q); } for (let i = 0; i < n; i++) { B[i * 3] += dx[i]; B[i * 3 + 1] += dy[i]; B[i * 3 + 2] += dz[i]; } fr.push({ t, B: Int16Array.from(B), g: null }); if (++nn % 24 === 0) await new Promise(r => setTimeout(r)); }
      FI[c] = { fr, tops, lo: h.lo, q, fil, n: fr.length }; }
  }).catch(e => { delete FI['#' + fil]; throw e; });
};
const ramme = function (c, i) { const f = c.fr[clamp(i, 0, c.fr.length - 1)]; if (!f.g) { const t = c.tops[f.t], n = f.B.length / 3, P = new Float32Array(n * 3); for (let k = 0; k < n; k++) for (let a = 0; a < 3; a++) P[k * 3 + a] = c.lo[a] + f.B[k * 3 + a] * c.q; const g = f.g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('aN', new T.BufferAttribute(normaler(P, t.d.I, null), 4, true)); for (const a in t.at) g.setAttribute(a, t.at[a]); g.setIndex(t.ix); let r = 0, zz = 0; for (let k = 0; k < P.length; k += 3) { r = Math.max(r, Math.abs(P[k])); zz = Math.max(zz, P[k + 2]); } g.hel = zz; g.vid = r; f.B = null; } return f.g; };
K.slippFig = f => { K.slipp('tre/f_' + f + '.bin'); delete FI['#' + f]; for (const c in FI) if (FI[c].fil === f) { for (const q of FI[c].fr) q.g && q.g.dispose(); delete FI[c]; } };
K.klippFil = n => K.man.fig[n];
K.loadClips = names => Promise.all([...new Set(names.map(K.klippFil).filter(Boolean))].map(K.figFil));
K.clipFiles = () => [];
K.nyMesh = function (g, two) { const m = new T.Mesh(g, two ? K.matF2 : K.matF); m.frustumCulled = false; m.pr = [1, 1, 1]; m.hz = 99; m.tint = K.one; m.glow = null; m.al = 1; m.onBeforeRender = () => { const u = m.material.uniforms; u.uPr.value.set(...m.pr); u.uTint.value.set(...(m.tint || K.one)); m.glow ? u.uGlow.value.set(...m.glow) : u.uGlow.value.set(0, 0, 0); u.uAl.value = m.al; u.uHz.value = m.hz; m.et ? u.uEt.value.set(m.et[0], m.et[1], m.et[2]) : u.uEt.value.set(0, 0, 0); m.material.uniformsNeedUpdate = true; }; return m; };
// Some of the first clips were made facing one way. Here they all face the reader, and the engine turns them.
const ALIAS = { walkL: 'walkR', away: 'walkR', toward: 'walkR', turnR: 'walkR', turnL: 'walkR' }, VEI = { walkR: Math.PI / 2, walkL: -Math.PI / 2, away: Math.PI, toward: 0, turnR: .8, turnL: -.8 };
const clip_n = f => f.clip.startsWith('turn') ? Math.min(1, FI[f.k].n - 1) : FI[f.k].n - 1;
class Figure {
  constructor(clip, x = 0, y = 0, z = 0) { Object.assign(this, { x, y, z, yaw: 0, vis: true, scale: 1, tint: null, alpha: 1, rot: 0, dx: 0, dy: 0, bias: 0 }); this.o = new T.Group(); this.o.fig = this; this.m = null; this.set(clip); this.lx = x; this.ly = y; this.lz = z; this.lyaw = 0; }
  set(clip, { from = 0, to = null, loop = true, step = 1 } = {}) { this.clip = clip; if (clip in VEI && this.isDott) this.yaw = VEI[clip] + (clip in ALIAS || clip === 'walkR' ? 0 : 0); this.k = ALIAS[clip] || clip; this.f = from; this.from = from; const c = FI[this.k]; this.to = to == null ? (c ? c.n - 1 : 0) : to; this.venter = !c && to == null; if (!c && K.man && K.klippFil(this.k)) K.loadClips([this.k]); if (clip.startsWith('turn')) this.to = Math.min(1, this.to); this.loop = loop; this.stepn = step; this.cnt = 0; const d = this.done; this.done = null; d && d(); return this; }
  play(clip, o = {}) { this.set(clip, { loop: false, ...o }); return new Promise(ok => { this.done = ok; }); }
  step() { if (this.venter && FI[this.k]) { this.venter = false; this.to = clip_n(this); } if (!FI[this.k]) { if (this.done && ++this.cnt > 8) { const r = this.done; this.done = null; r(); } return; } if (K.skip && !this.loop) this.f = this.to; if (++this.cnt < this.stepn) return; this.cnt = 0; if (this.loop && K.slag != null && this.pust(K.slag)) return; const d = this.to >= this.from ? 1 : -1; if (this.f === this.to) { if (this.loop) this.f = this.from; else if (this.done) { const r = this.done; this.done = null; r(); } } else { this.f += d; this.onframe && this.onframe(this.f); } }
  // Standing still is done in time with the song. Whoever was in the middle of a breath gets there a picture at a time.
  pust(b) { if (this.takt === false || !/^(idle|\w+_idle)$/.test(this.clip) || this.to <= this.from || this.stiv) return false; const n = this.to - this.from + 1, L = Math.max(2, 2 * Math.round(n * (this.stepn || 1) / K.fps / K.slagT / 2)), m = Math.floor(((b / L) % 1 + 1) % 1 * n), v = this.f - this.from; let d = m - v; if (d > n / 2) d -= n; if (d < -n / 2) d += n; const s = d > 3 ? 2 : d > 0 ? 1 : d < -3 ? 1 : 0; if (!s) return true; this.f = this.from + (v + s) % n; this.onframe && this.onframe(this.f); return true; }
  husk() { this.lx = this.x; this.ly = this.y; this.lz = this.z; this.lyaw = this.yaw; this.slep(); }
  // Clay is heavier at the top. The feet stop first and the rest arrives afterwards, goes a little too far, and comes back.
  slep() {
    const e = this.et || (this.et = { x: 0, y: 0, v: 0, dx: 0, dy: 0, dv: 0, px: this.x, py: this.y, pv: this.yaw, vx: 0, vy: 0, vv: 0 }); let vx = this.x - e.px, vy = this.y - e.py, vv = vinkel(this.yaw - e.pv); e.px = this.x; e.py = this.y; e.pv = this.yaw; if (Math.hypot(vx, vy) > .8 || this.stiv || this.pitch || K.skip) { e.x = e.y = e.v = e.dx = e.dy = e.dv = 0; e.vx = e.vy = e.vv = 0; return; }
    const ax = clamp(vx - e.vx, -.16, .16), ay = clamp(vy - e.vy, -.16, .16), av = clamp(vv, -1.2, 1.2); e.vx = vx; e.vy = vy; e.dx = (e.dx - ax * .85 - e.x * .34) * .70; e.dy = (e.dy - ay * .85 - e.y * .34) * .70; e.dv = (e.dv - e.v * .36) * .62; e.x = clamp(e.x + e.dx, -.22, .22); e.y = clamp(e.y + e.dy, -.22, .22); e.v = clamp(e.v + e.dv - av * .42, -.6, .6); if (Math.abs(e.x) + Math.abs(e.y) + Math.abs(e.v) < .002) e.x = e.y = e.v = 0;
  }
  // where it is right now, between two pictures
  naa(a) { if (K.hakk !== false && !this.glatt) a = 1; return this.glid(a); }
  glid(a) { const j = Math.hypot(this.x - this.lx, this.y - this.ly, this.z - this.lz) > 1.3 || K.skip ? 1 : a; return [lerp(this.lx, this.x, j), lerp(this.ly, this.y, j), lerp(this.lz, this.z, j)]; }
  // until a new clip has arrived, the last pose stands
  tegn(a, lys) {
    const c = FI[this.k]; if (!this.vis || !c && !this.m) { this.o.visible = false; return; } const g = c ? ramme(c, this.f) : this.m.geometry; if (!this.m) { this.m = K.nyMesh(g); this.o.add(this.m); } if (this.m.geometry !== g) this.m.geometry = g; this.hel = g.hel; this.vid = g.vid; const p = this.naa(a), o = this.o; o.visible = true; o.position.set(p[0], p[1], p[2]); const st = this.scale * (this.isDott ? K.leirk || 1 : 1); o.scale.set(this.flip ? -st : st, st, st); this.m.material = this.flip ? K.matF2 : K.matF; const dy = vinkel(this.yaw - this.lyaw); o.rotation.set(this.pitch || 0, -(this.rot || 0), this.lyaw + dy * a, 'ZXY'); if (this.dx || this.dy) { const k = 1 / 180; o.position.x += Math.cos(K.cam.yaw) * this.dx * k; o.position.y += Math.sin(K.cam.yaw) * this.dx * k; o.position.z -= this.dy * k; } this.m.pr = this.eget || lys || (K.scene && K.scene.pr ? K.scene.lysVed(p[0], p[1]).map(v => Math.max(v, .34)) : K.one); this.m.tint = this.tint || K.one; this.m.al = this.alpha; this.m.hz = this.hz ?? 99; { const e = this.et; if (e && (e.x || e.y || e.v)) { const w = o.rotation.z, c = Math.cos(w), q = Math.sin(w), t = this.m.et || (this.m.et = [0, 0, 0]); t[0] = (e.x * c + e.y * q) * (this.flip ? -1 : 1); t[1] = -e.x * q + e.y * c; t[2] = this.flip ? -e.v : e.v; } else this.m.et = null; } this.m.glow = this.glow || null; if (o.parent !== K.dyn) K.dyn.add(o);
  }
  bort() { this.o.removeFromParent(); }
}
K.Figure = Figure;

// Where in the song we are, counted in beats. Songs without a steady beat leave the world to the wind.
K.slag = null; K.slagT = .5; { let sv = 0, inn = 0, sist = -1, myk = 1; K.iTakt = function () { if (K.tick === sist || typeof Lyd === 'undefined') return; sist = K.tick; const q = (K.TAKT || {})[Lyd.songName]; if (q && Lyd.song && Lyd.ctx && Lyd.ctx.state === 'running') { K.slagT = q[0]; K.slag = ((Lyd.song.loop ? Lyd.PAD + Lyd.sted() : Lyd.now()) - q[1]) / q[0]; } else K.slag = null; inn = clamp(inn + (K.slag == null ? -.05 : .05), 0, 1); if (K.slag != null) sv = (K.slag % 4 + 4) % 4 * Math.PI / 2; else sv += .14; myk += ((K.herdet && K.scene && K.herdet(K.scene.name) ? 0 : 1) - myk) * .08; K.u.uSv.value.set(sv, inn, myk); }; }

// ---------------------------------------------------------------- waiting
let hoppet = 0; // a film that is being skipped may hurry, but it has to come up for air: a loop that never waits would stop the whole page
K.wait = sec => new Promise(ok => { if (K.skip && ++hoppet < 600) return ok(); K.waits.push({ n: Math.max(1, Math.round(sec * K.fps)), ok }); });
K.until = (fn, max = 1e9) => new Promise(ok => K.waits.push({ fn, n: max, ok }));
K.tween = async (sec, fn, ease = t => t) => { const n = Math.max(1, Math.round(sec * K.fps)); for (let i = 1; i <= n; i++) { fn(ease(i / n)); if (!K.skip || ++hoppet >= 600) await K.wait(1 / K.fps); } };
K.ease = t => t * t * (3 - 2 * t); K.easeIn = t => t * t; K.easeOut = t => 1 - (1 - t) * (1 - t);
K.shake = a => { K.cam.shake = Math.max(K.cam.shake, a / 100); };
// Smooth version for the iris, fades and anything that should run at full screen rate.
K.smooth = (sec, fn) => new Promise(ok => { if (K.skip && ++hoppet < 600) { fn(1); return ok(); } K.anims.push({ t: 0, d: sec, fn, ok }); });

// ---------------------------------------------------------------- the clock
// One thing that goes wrong must not take everything else with it: whoever is waiting is still let go
const uhell = e => { console.error(e); K.feil = (K.feil || 0) + 1; };
// The skip button is there exactly as long as there is something to skip
let inCut = false, rester = 0; Object.defineProperty(K, 'inCut', { get: () => inCut, set(v) { inCut = !!v; const e = document.getElementById('bhopp'); if (e && K.ui) e.hidden = !inCut || K.ui.m !== 'film'; } });
// He can walk, nothing is going on, and the picture still thinks it is a film: then it is over
const rydd = () => { if (K.filmer || K.busy || K.near || K.mode !== 'gaa' || !(K.skip || inCut || K.ui.m === 'film')) { rester = 0; return; } if (++rester > 18) { rester = 0; console.warn('film uten slutt', K.scene && K.scene.name); K.rester = (K.rester || 0) + 1; K.skip = false; K.inCut = false; if (K.ui.m === 'film') K.ui.mode('spill'); } };
K.step = function () {
  K.tick++; hoppet = 0; if (K.ui) rydd(); for (const f of [...K.actors, ...K.over]) try { f.husk && f.husk(); f.step && f.step(); } catch (e) { uhell(e); } try { K.ontick && K.ontick(); } catch (e) { uhell(e); }
  const run = K.waits; K.waits = []; for (const w of run) { let ferdig = false; try { ferdig = K.skip && !w.fn || (w.fn && w.fn()) || --w.n <= 0; } catch (e) { uhell(e); ferdig = true; } if (ferdig) w.ok(); else K.waits.push(w); }
  K.flick = 1 + rnd(-.010, .010); K.lampf = 1 + rnd(-.10, .06); const c = K.cam; if (c.shake > .004) { K.jx = rnd(-1, 1) * c.shake; K.jy = rnd(-1, 1) * c.shake; c.shake *= .74; } else { c.shake = 0; K.jx = K.jy = 0; }
};
let last = 0, acc = 0, treg = 0;
K.loop = function (now) {
  requestAnimationFrame(K.loop); if (K.lost) return; const raw = (now - last) / 1000 || 0; let dt = Math.min(.25, raw); last = now; if (K.paused) dt = 0;
  acc += dt * K.speed; let g = 0; while (acc >= 1 / K.fps && g++ < 40) { acc -= 1 / K.fps; K.step(); } if (g >= 40) acc = 0;
  const an = K.anims; K.anims = []; for (const a of an) { a.t += dt * K.speed; let q = K.skip ? 1 : Math.min(1, a.t / a.d); try { a.fn(q); } catch (e) { uhell(e); q = 1; } if (q >= 1) a.ok(); else K.anims.push(a); }
  K.a = clamp(acc * K.fps, 0, 1); K.camera(dt); if (!K.blind) K.render(dt);
  // a slow machine gets fewer dots instead of fewer pictures
  if (raw > .001 && raw < .5 && !K.paused) { treg = lerp(treg, raw > 1 / 34 ? 1 : 0, .02); if (treg > .72 && K.kval > .5) { K.kval = Math.max(.5, K.kval - .15); treg = 0; K.size(true); } }
};
K.kval = 1;

// ---------------------------------------------------------------- the camera
const cs = { p: new V3(), t: new V3() };
K.kamAvstand = function () { const as = K.css ? K.css.w / K.css.h : 1.5, d = K.scene && K.scene.def && K.scene.def.kam; return (d && d.d || (K.scene && K.scene.m && K.scene.m.ute ? 11.6 : 11.2)) * clamp(1.62 / as, .94, d && d.mx || 1.16); };
K.camera = function (dt) {
  const c = K.cam, s = K.scene; if (!s || !s.m) return; const kd = s.def && s.def.kam || K.KUNST && K.kunst(s.name) && K.kunst(s.name).kam || {}, a = K.a || 0, f = c.follow; let tx, ty, tz, opp = 0;
  const ut = K.near && K.near.kam || K.utsnitt; if (ut) { const n = ut; n.zoom = n.zoom || 1; n.zoom += ((n.tz || 1) - n.zoom) * (1 - Math.exp(-dt * (n.rate || .9))); K.kam.fov = n.fov || 30; const as = K.css.w / K.css.h, H = n.h || 8.6, W = n.w || 12.4, k = Math.tan(K.kam.fov * Math.PI / 360); let D = Math.max(H / 2 / k, W / 2 / k / as) / n.zoom; const pi = n.pitch ?? .5, y = (c.nyaw || 0); cs.t.set(n.x || 0, n.y || 0, n.z || 0); cs.p.set(cs.t.x + Math.sin(y) * Math.cos(pi) * D, cs.t.y - Math.cos(y) * Math.cos(pi) * D, cs.t.z + Math.sin(pi) * D); K.avst = D; opp = 0; if (n.hs) { const bu = n.bunn || (as < 1.7 ? Math.min(.13, 74 / K.css.h) : 0), to = n.topp || .25; if (bu || n.topp > .25) { const V = Math.max(2 * k * D * n.zoom, (n.hs + to) / (1 - bu)); D = V / 2 / k / n.zoom; opp = .5 - ((1 - bu) - (n.hs + to) / V) / 2 - (to + n.hs / 2) / V; cs.p.set(cs.t.x + Math.sin(y) * Math.cos(pi) * D, cs.t.y - Math.cos(y) * Math.cos(pi) * D, cs.t.z + Math.sin(pi) * D); K.avst = D; } } c.nyaw = lerp(c.nyaw || 0, c.ntyaw || 0, 1 - Math.exp(-dt * 6)); }
  else {
    if (c.tx != null) { tx = c.tx; ty = c.ty ?? 0; tz = c.tzz ?? 1.25; } else if (f) { const p = f.glid ? f.glid(a) : f.naa ? f.naa(a) : [f.x, f.y, f.z || 0]; const ute = s.m.ute; tx = kd.x != null ? lerp(kd.x, p[0], kd.f ?? .25) : p[0] * (ute ? .94 : .80); ty = p[1] * (ute ? .8 : .45) + (kd.y || 0); tz = p[2] * .8 + (kd.z ?? 1.55); const N = s.m.nett;
      if (f === K.dott && N && !kd.midt) { // he walks into the picture, and the picture makes room in front of him
        if (c.framS !== s) { c.framS = s; c.framv = Math.abs(p[0]) > 1 ? -Math.sign(p[0]) : 1; c.fram = null; } if (f.x - f.lx > .03) c.framv = 1; else if (f.x - f.lx < -.03) c.framv = -1;
        const v = c.framv, kant = v > 0 ? N.x + N.nx * N.h : N.x, plass = clamp((kant - p[0]) * v / 5.5, 0, 1), hw = Math.tan((kd.fov || 32) * Math.PI / 360) * K.kamAvstand() * K.css.w / K.css.h, m = v * plass * Math.min(2.3, hw * .28) * (kd.fram ?? 1) * clamp((Math.abs(p[0] - (v > 0 ? N.x : N.x + N.nx * N.h)) - .6) / 3.6, 0, 1); /* the door right behind his back stays in the picture */ c.fram = c.fram == null || c.snap ? m : lerp(c.fram, m, 1 - Math.exp(-dt * 1.1)); tx += c.fram;
      } if (!ute && N && !kd.yaw && kd.x == null) { const hw = Math.max(0, K.kamAvstand() / c.tz / c.user * Math.cos(c.pitch + (kd.pitch || 0)) - 5.6 - ty) * Math.tan((kd.fov || 32) * Math.PI / 360) * K.css.w / K.css.h, L = N.x - .42 + hw + (kd.inn ?? (K.css.w / K.css.h < 1.64 ? .75 : .55)), R = N.x + N.nx * N.h + .28 - hw - (kd.inn ?? (K.css.w / K.css.h < 1.64 ? .75 : .55)); tx = L > R ? (L + R) / 2 : clamp(tx, L, R); } } else { tx = c.x; ty = c.y; tz = c.z; }
    const RO = s.m.rom; if (!s.m.ute && RO && RO.length > 3 && (kd.yaw || kd.x != null || c.tx != null)) { // seen from the side, the room must still fill the picture: neither edge may pass the front end of a wall
      const y = c.tyaw + (kd.yaw || 0), P = Math.cos(c.tpitch + (kd.pitch || 0)), D = K.kamAvstand() / c.tz / c.user, h = Math.atan(Math.tan((kd.fov || 32) * Math.PI / 360) * K.css.w / K.css.h / P), dy = Math.max(0, RO[2] + .25 - (ty - Math.cos(y) * P * D)), sx = Math.sin(y) * P * D, Mk = (K.css.w / K.css.h < 1.64 ? kd.kantS : null) ?? kd.kant ?? .5, L = RO[0] + Mk + dy * Math.tan(clamp(h + y, -1.3, 1.3)) - sx, R = RO[1] - Mk - dy * Math.tan(clamp(h - y, -1.3, 1.3)) - sx; tx = L > R ? (L + R) / 2 : clamp(tx, L, R);
    }
    const e = c.snap ? 1 : 1 - Math.exp(-dt * (c.rate || 3.2)), r = c.snap ? 1 : 1 - Math.exp(-dt * 5); c.x = lerp(c.x, tx, e); c.y = lerp(c.y, ty, e); c.z = lerp(c.z, tz, e); if (c.snap) { c.zoom = c.tz; c.yaw = c.tyaw; c.pitch = c.tpitch; c.snap = false; } c.zoom += (c.tz - c.zoom) * (1 - Math.exp(-dt * 2.4)); c.yaw += vinkel(c.tyaw - c.yaw) * r; c.pitch = lerp(c.pitch, c.tpitch, r);
    const D = K.kamAvstand() / c.zoom / c.user, y = c.yaw + (kd.yaw || 0), p = c.pitch + (kd.pitch || 0); cs.t.set(c.x, c.y, c.z); cs.p.set(c.x + Math.sin(y) * Math.cos(p) * D, c.y - Math.cos(y) * Math.cos(p) * D, c.z + Math.sin(p) * D); const g = s.m.ute ? (s.gulv ? .5 : 0) : .35; if (cs.p.z < g) cs.p.z = g; K.kam.fov = kd.fov || 32; K.avst = D;
    // a tall picture is a picture of the floor. While he is just walking about, it looks a little higher instead
    const lo = c.tx == null && f && K.css.h > 520 ? -clamp((1.64 - K.css.w / K.css.h) * .5, 0, .10) : 0; c.gopp = lerp(c.gopp ?? lo, lo, e); opp = Math.abs(c.gopp) < .0005 ? 0 : c.gopp;
  }
  const jx = K.jx || 0, jy = K.jy || 0; K.kam.position.set(cs.p.x + jx, cs.p.y, cs.p.z + jy); K.kam.lookAt(cs.t.x + jx * .4, cs.t.y, cs.t.z + jy * .4); if (ut && ut.hell) K.kam.rotateZ(ut.hell); if (!ut && (kd.rull || K.tilt || kd.hell)) K.kam.rotateZ((kd.hell || 0) + Math.sin((K.tick + (K.a || 0)) * (kd.fart || .045)) * (kd.rull || 0) + (K.tilt || 0)); K.kam.aspect = K.css.w / K.css.h; if (opp) K.kam.setViewOffset(K.css.w, K.css.h, 0, opp * K.css.h, K.css.w, K.css.h); else { if (K.kam.view && K.kam.view.enabled) K.kam.clearViewOffset(); K.kam.updateProjectionMatrix(); } K.kam.updateMatrixWorld();
};
// ---------------------------------------------------------------- the hard light: the whole room seen from the lamp, drawn again only when something in it has moved
K.skygger = function (s) {
  const d = K.KUNST && K.kunst(s.name) && K.kunst(s.name).lys || {}, g = d.g ?? (s.m.ute ? 0 : s.m.rom ? 5 : 0); K.u.uGo.value.set(g, d.x || 0, d.y || 0, d.s || .8); if (K.relieff) K.relieff(s); const LY = K.lysn ?? 1, mo = d.mo || (s.m.rom ? [K.u.uK.value.x > 0 ? -.55 : .55, .5, 2.9, .42] : [0, 0, 0, 0]); K.u.uMo.value.set(...mo); K.u.uMx.value.set((d.a ?? (s.m.ute ? .62 : .50)) * (.35 + .65 * LY), (d.k ?? (s.m.ute ? .80 : 1.25)) * LY, 0);
  let id = s.name + (s.loesT || ''); for (const n in s.deler) { const m = s.deler[n]; id += m.visible && !(n[0] === '+') ? 1 : 0; if (m.topp != null) id += m.matrix.elements[14].toFixed(2) + m.matrix.elements[10].toFixed(2); } if (K.skId === id) return; K.skId = id;
  const r = K.r, so = K.sol2, u = K.u, rom = s.m.rom, w = clamp(rom ? Math.max(rom[1] - rom[0], 9) * .75 : 13, 8, 15), cx = rom ? (rom[0] + rom[1]) / 2 : 0, cy = rom ? 1 : 1.5; so.left = so.bottom = -w; so.right = so.top = w; so.position.set(cx, cy, 1.5).addScaledVector(u.uK.value, 45); so.lookAt(cx, cy, 1.5); so.updateProjectionMatrix(); so.updateMatrixWorld(); u.uStM.value.multiplyMatrices(so.projectionMatrix, so.matrixWorldInverse); K.solW = w;
  const vis = []; for (const n in s.deler) if (n[0] === '+' && s.deler[n].visible) { s.deler[n].visible = false; vis.push(s.deler[n]); } const hid = K.dyn.visible, hh = K.himmel.visible; K.dyn.visible = false; K.himmel.visible = false; const gl = []; for (const l of s.lamper) if (l.visible) { l.visible = false; gl.push(l); }
  K.w.overrideMaterial = K.matD1; r.setRenderTarget(K.rtSt); r.clear(); r.render(K.w, so); K.w.overrideMaterial = null; for (const m of [...vis, ...gl]) m.visible = true; K.dyn.visible = hid; K.himmel.visible = hh;
};
// A puzzle on the table gets one lamp straight above it, and the edges fall away into the dark.
K.naerlys = function (t) { const so = K.sol2, u = K.u, w = 9; so.left = so.bottom = -w; so.right = so.top = w; so.position.copy(t).addScaledVector(u.uK.value, 45); so.lookAt(t); so.updateProjectionMatrix(); so.updateMatrixWorld(); u.uStM.value.multiplyMatrices(so.projectionMatrix, so.matrixWorldInverse); u.uGo.value.set(2, 0, 0, 1.36); const q = K.near && K.near.mx; u.uMo.value.w = 0; if (q && q[2]) u.uGo.value.w = q[2]; u.uMx.value.set(q ? q[0] : .72, q ? q[1] : .80, 0); K.skId = null; };
// ---------------------------------------------------------------- one picture
K.render = function (dt) {
  const r = K.r, s = K.scene, u = K.u, E = K.mE.uniforms, I = K.iris; if (!s) { r.setRenderTarget(null); r.setClearColor(0, 1); r.clear(); return; }
  const t = K.tick / K.fps; u.uT.value = t; K.iTakt(); u.uFl.value = K.lampf || 1; const near = K.near && K.near.g; s.g.visible = !near; if (near) { K.near.g.visible = true; if (K.near.rom) s.g.visible = true; }
  const live = new Set(); for (const f of near ? K.over : [...K.actors, ...K.over]) if (f.tegn) { f.tegn(K.a || 0, near ? K.near.lys : null); live.add(f.o); } for (const o of [...K.dyn.children]) if (o.fig && !live.has(o)) K.dyn.remove(o);
  s.vegger(near && K.near.rom ? K.near.rom.inn(cs.p) : cs.p); for (const l of s.lamper) l.f = K.lampf; if (!near && s.oppd) s.oppd(dt);
  // the shadows of everything that moves
  const c = near ? cs.t : K.dott && K.actors.includes(K.dott) ? K.dott.o.position : cs.t, so = K.sol, w = near ? 8.5 : 6.5; so.left = so.bottom = -w; so.right = so.top = w; so.position.set(c.x, c.y, c.z + (near ? 0 : 1)).addScaledVector(u.uK.value, 24); so.lookAt(c.x, c.y, c.z + (near ? 0 : 1)); so.updateProjectionMatrix(); so.updateMatrixWorld(); u.uShM.value.multiplyMatrices(so.projectionMatrix, so.matrixWorldInverse);
  K.w.overrideMaterial = K.matD; const hid = []; s.g.visible = false; K.himmel.visible = false; K.dyn.traverse(o => { if (o.skygge === false && o.visible) { o.visible = false; hid.push(o); } }); if (near) K.near.g.traverse(o => { if (o.skygge === false && o.visible) { o.visible = false; hid.push(o); } }); r.setRenderTarget(K.rtS); r.clear(); r.render(K.w, so); K.w.overrideMaterial = null; for (const o of hid) o.visible = true; s.g.visible = !near || !!K.near.rom; K.himmel.visible = !(near && !K.near.rom && K.still.T && K.near.B);
  if (near) K.naerlys(cs.t); else K.skygger(s);
  u.uFin.value = near ? 1 : 0;
  const se = u.uSe.value; if (!near && !K.paaScenen && K.dott && K.actors.includes(K.dott) && K.dott.vis) { const p = K.dott.o.position; se.set(p.x, p.y, p.z + 1, 1.25); } else se.w = 0; u.uNr.value = K.scene && K.scene.def && K.scene.def.gate2 ? 1 : 0; const dp = K.dott && K.actors.includes(K.dott) && K.dott.vis && !K.utsnitt && (K.cam.tx == null || K.cam.skarp === 'dott') ? K.dott.o.position : null; u.uFok.value = near || !dp ? Math.max(near ? 0 : 3, cs.p.distanceTo(cs.t)) : Math.max(2.4, Math.hypot(cs.p.x - dp.x, cs.p.y - dp.y, cs.p.z - dp.z - 1.3));
  // whoever walks past in front is meant to be seen too, so the lens settles between the two of them
  { const G = K.forbiG, m = !near && dp && G && G.parent === K.dyn && G.children.find(g => g.isGroup && g.visible); let til = 1; if (m) { const f = u.uFok.value, e = Math.max(2.4, cs.p.distanceTo(m.position)); til = clamp(2 * e / (e + f), .55, 1.2); } K.fokm = lerp(K.fokm || 1, til, .12); if (dp) u.uFok.value *= K.fokm; }
  K.matS.uniforms.uPr.value.setScalar(s.blend ?? 1); K.matS2.uniforms.uPr.value.setScalar(s.blend ?? 1);
  r.setRenderTarget(K.rt); r.setClearColor(0, 1); r.clear(); r.render(K.w, K.kam);
  if (K.uskarp !== false) { K.q.material = K.mB; K.mB.uniforms.t.value = K.rt.texture; r.setRenderTarget(K.rtB); r.render(K.qs, K.qc); }
  K.q.material = K.mE; E.t.value = K.rt.texture; E.b.value = K.rtB.texture; E.Dk.value = K.uskarp === false ? 0 : near ? .55 : .85; E.I.value.set(I.x, I.y, I.r >= 1 ? 9 : I.r < .01 ? -1 : I.r * I.r * 2.1, K.fade); E.P.value = K.tick % 97; E.Fk.value = (K.flick || 1) * (K.near ? 1 : K.dim ?? (.5 + .5 * (K.lysn ?? 1))); E.Ik.value = K.tick; r.setRenderTarget(null); r.render(K.qs, K.qc);
};
// Moves the camera a little closer while people talk. Takes a figure, a point, or one of the old picture columns.
K.kol = px => { const m = K.scene.m; return (px - m.W / 2 - m.ox) / m.ppu; };
K.focus = function (x, z = 1.1) { const c = K.cam; c.tz = z; c.rate = 2.2; if (typeof x === 'number') { const m = K.scene.m; c.tx = (x - m.W / 2 - m.ox) / m.ppu; c.ty = .3; } else if (Array.isArray(x)) { c.tx = x[0]; c.ty = x[1]; c.tzz = x[2] ?? null; } else if (x) { const d = K.dott; c.tx = (x.x + d.x) / 2; c.ty = (x.y + d.y) / 2 * .8; c.tzz = 1.35; } };
K.unfocus = function () { const c = K.cam; K.fok = 0; c.tx = c.ty = c.tzz = null; c.follow = K.dott; c.tz = 1; c.rate = 3.2; };
// Where on the screen is this point? In css pixels.
const sv = new V3();
K.skjerm = function (x, y, z) { sv.set(x, y, z).project(K.kam); return { x: (sv.x * .5 + .5) * K.css.w, y: (.5 - sv.y * .5) * K.css.h, bak: sv.z > 1, s: K.css.h / 2 / Math.tan(K.kam.fov * Math.PI / 360) / Math.max(.1, K.kam.position.distanceTo({ x, y, z })) }; };
// The line into the world from a point on the screen.
K.linje = function (x, y) { sv.set(x / K.css.w * 2 - 1, 1 - y / K.css.h * 2, .5).unproject(K.kam); const o = K.kam.position, d = [sv.x - o.x, sv.y - o.y, sv.z - o.z], l = Math.hypot(...d); return { o: [o.x, o.y, o.z], d: d.map(v => v / l) }; };
K.irisTo = function (r, at, sec = .55) { const i = K.iris; if (!at) i.x = i.y = .5; else { const p = K.skjerm(at.x, at.y, (at.z || 0) + .9); i.x = clamp(p.x / K.css.w, .1, .9); i.y = clamp(p.y / K.css.h, .15, .85); } const a = i.r; return K.smooth(sec, t => { i.r = lerp(a, r, K.ease(t)); }); };
K.fadeTo = (v, sec = .5) => { const a = K.fade; return K.smooth(sec, t => { K.fade = lerp(a, v, t); }); };

// ---------------------------------------------------------------- screen size
K.size = function () {
  const r = document.getElementById('spill'), W = window.innerWidth, H = window.innerHeight, touch = matchMedia('(pointer:coarse)').matches; K.rot = H > W && touch; r.classList.toggle('snudd', K.rot); const w = K.rot ? H : W, h = K.rot ? W : H; for (const [k, v] of [['--bh', h], ['--w', w], ['--h', h]]) r.style.setProperty(k, v + 'px'); r.style.setProperty('--fs', clamp(h / 30, 14, 30) + 'px'); r.style.setProperty('--u', h / 1152 + 'px'); K.css = { w, h }; r.classList.toggle('bred', w / h < 1.7);
  const px = Math.min(window.devicePixelRatio || 1, 2) * K.kval, mx = 2.6e6, k = Math.min(px, Math.sqrt(mx / (w * h)) * Math.min(1, K.kval + .15)), cw = Math.max(2, Math.round(w * k)), ch = Math.max(2, Math.round(h * k)); if (!K.rt || K.rt.width !== cw || K.rt.height !== ch) { K.r.setPixelRatio(1); K.r.setSize(cw, ch, false); K.rt && K.rt.dispose(); K.rtB && K.rtB.dispose(); const o = { minFilter: T.LinearFilter, magFilter: T.LinearFilter, type: T.UnsignedByteType, format: T.RGBAFormat, colorSpace: T.NoColorSpace }; K.rt = new T.WebGLRenderTarget(cw, ch, { ...o, depthBuffer: true, samples: K.kval > .8 ? 4 : 0 }); K.rtB = new T.WebGLRenderTarget(cw >> 1, ch >> 1, { ...o, depthBuffer: false }); K.mB.uniforms.S.value.set(cw * .5 * 1152 / 1152, ch * .5).multiplyScalar(1152 / ch / 1.0 * .5 + .0).set(1152 * w / h * .5, 1152 * .5); K.mE.uniforms.S.value.set(cw, ch); } K.onsize && K.onsize();
};
// Screen point inside the game, also when the picture is turned on its side.
K.toScene = function (e) { const r = K.cv.getBoundingClientRect(); let x = e.clientX - r.left, y = e.clientY - r.top; if (K.rot) { const t = x; x = y; y = r.width - t; } return { x, y, vx: x, vy: y }; };
K.toCss = (x, y) => ({ x, y });
