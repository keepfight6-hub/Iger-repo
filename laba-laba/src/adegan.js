/* =====================================================================
   gaya.md — "Laba-laba Zombie" (racikan)
   - Dunia & kamera: Sejarah 3D Sinematik — three.js, lensa 40°, kamera
     rendah, satu matahari pagi rendah dari belakang-kiri (backlight),
     kabut berlapis, debu cahaya, bloom 2 tingkat, god-ray, ACES,
     split-tone teal/hangat, tilt-shift, vinyet, grain.
   - Palet: kanopi #1F3A30 · kabut #A9C2A6 · daun #4E7A3A · sinar #FFD08A
     · benang jaring #FFF1CF · aksen dingin #9FE8FF
   - Tokoh: Kartun Cutout Deadpan — papan kertas 2D di dalam dunia 3D,
     garis cokelat #3A2516 tebal, cel 1–2 tingkat, mata titik, wajah datar,
     sendi kaki berputar. Kena rim light hangat dari matahari.
   - Laba-laba: Leucauge/Plesiometa argyra (perut perak bergaris).
     Larva: krem putih, mata setengah tutup, pegang stik game berantena.
   - Teks: tanpa subtitle. Hanya 1 label (titik + garis siku + Gloock).
   - Transisi: potong ganti sudut kamera + whoosh, adegan baru masuk
     dengan "punch" kecil.
   - Suara: VO user + SFX sintesis sendiri (Web Audio, tanpa ElevenLabs).
   - Tanda tangan gerak: tiap tombol stik ditekan, kaki laba-laba
     tersentak serempak + jaring bergetar "tweng".
   ===================================================================== */

/* ==== [0] WAKTU (detik dari VO) */
const WAKTU = {
  potA: 1.72, potB: 3.6, potC: 6.12, dur: 54.3,
  s4: {mulai:29.72, suntik:30.85, dorong:[31.05,31.7], kimia:[31.35,32.7], potA:32.71, stik:32.95, tekan:[33.45,33.95,34.45,34.95,35.45], potong:[33.5,35.8]},
  s5: {mulai:35.95, potA:38.6, potB:40.6, bangun:[36.1,41.1], hujan:[40.45,43.5], payung:40.75},
  s6: {mulai:42.32, potA:43.7, kurus:[43.75,44.85], jatuh:[44.9,45.7], potB:45.7, keKepompong:[45.75,46.25], kepompong:[46.1,47.9], fajar:[46.6,49.6]},
  s7: {mulai:50.17, hati:50.42, turun:51.28, darat:51.72},
  s3: {mulai:17.72, bangun:[18.2,19.4], tetas:20.0, potA:20.98, lalatKena:21.18, kejar:[21.2,21.65], bungkus:[21.65,22.35], potB:22.95, potC:24.92, potD:26.55, sedot:[27.3,28.2,29.0]},
  s2: {mulai:8.6, datang:9.5, potA:10.38, serang:11.0, potB:12.3, sengat:13.0, lepasSengat:13.6, lumpuh:[13.45,14.7], potC:15.45, pindah:15.6, telur:16.72, pergi:17.05},
  stikMuncul: 4.02,
  tekan: [6.5, 6.8, 7.06, 7.32],
  label: 7.55, tawon: 7.95
};
const KATA = [
  {w:'coba',t0:.08,t1:.3},{w:'perhatiin',t0:.32,t1:.85},{w:'laba-laba',t0:.88,t1:1.25},{w:'ini',t0:1.27,t1:1.5},
  {w:'masih',t0:1.9,t1:2.2},{w:'hidup',t0:2.22,t1:2.5},{w:'dan',t0:2.52,t1:2.65},{w:'bikin',t0:2.66,t1:2.95},{w:'jaring',t0:2.97,t1:3.45},
  {w:'tapi',t0:3.78,t1:4.0},{w:'sebenarnya',t0:4.02,t1:4.86},{w:'seluruh',t0:4.95,t1:5.65},{w:'tindakannya',t0:5.68,t1:6.1},
  {w:'udah',t0:6.15,t1:6.45},{w:'dikendaliin',t0:6.48,t1:7.3},{w:'oleh',t0:7.32,t1:7.52},{w:'larva',t0:7.55,t1:7.76},{w:'tawon',t0:7.8,t1:8.32},
  {w:'semuanya',t0:8.8,t1:9.4},{w:'dimulai',t0:9.4,t1:9.85},{w:'waktu',t0:9.95,t1:10.2},{w:'seekor',t0:10.25,t1:10.5},{w:'tawon',t0:10.5,t1:10.95},
  {w:'nyerang',t0:10.95,t1:11.3},{w:'dia',t0:11.3,t1:11.45},{w:'di',t0:11.5,t1:11.6},{w:'tengah',t0:11.6,t1:11.8},{w:'jaringnya',t0:11.8,t1:12.15},
  {w:'tawon',t0:12.5,t1:12.7},{w:'itu',t0:12.7,t1:12.85},{w:'nyengat',t0:12.9,t1:13.35},{w:'sampai',t0:13.55,t1:13.8},{w:'laba-labanya',t0:13.8,t1:14.4},{w:'lumpuh',t0:14.45,t1:14.7},{w:'sebentar',t0:14.75,t1:15.3},
  {w:'terus',t0:15.6,t1:15.8},{w:'naruh',t0:15.95,t1:16.3},{w:'satu',t0:16.4,t1:16.6},{w:'telur',t0:16.65,t1:16.9},{w:'di',t0:16.95,t1:17.05},{w:'perutnya',t0:17.05,t1:17.45}
];

/* ==== [1] PERKAKAS */
const W = 1080, H = 1920;
const AMAN = {atas:180, bawah:1620, kiri:70, kanan:930};
const lerp=(a,b,k)=>a+(b-a)*k, clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const seg=(t,a,b)=>clamp((t-a)/(b-a));
const sstep=(a,b,t)=>{const k=seg(t,a,b);return k*k*(3-2*k);};
const E={in:k=>k*k*k, out:k=>1-(1-k)**3, io:k=>k<.5?4*k*k*k:1-((-2*k+2)**3)/2,
  s:k=>k*k*k*(k*(k*6-15)+10), back:k=>{const c=1.70158;return 1+(c+1)*((k-1)**3)+c*((k-1)**2);}};
const hash=n=>{n=Math.sin(n*127.1+311.7)*43758.5453;return n-Math.floor(n);};
const rng=s=>()=>((s=(s*1664525+1013904223)>>>0)/4294967296);
const nz=(t,b=0)=>{const i=Math.floor(t),f=t-i,u=f*f*(3-2*f);return lerp(hash(i+b*57)*2-1,hash(i+1+b*57)*2-1,u);};
const kanvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
const C=h=>new THREE.Color(h).convertSRGBToLinear();
const V3=(x,y,z)=>new THREE.Vector3(x,y,z);

const PAL = {kanopi:'#1F3A30', kabut:'#A9C2A6', daun:'#4E7A3A', daunT:'#7FA552', sinar:'#FFD08A',
  benang:'#FFF1CF', tinta:'#3A2516', krem:'#F3EAD6', dingin:'#9FE8FF'};
const MATAHARI = V3(-.22,.34,-.91).normalize();

/* ==== [2] RENDERER + PASCA */
const REN = new THREE.WebGLRenderer({antialias:false, preserveDrawingBuffer:true, alpha:false});
REN.setPixelRatio(1); REN.setSize(W,H,false);
REN.outputEncoding = THREE.LinearEncoding; REN.toneMapping = THREE.NoToneMapping;
REN.shadowMap.enabled = true; REN.shadowMap.type = THREE.PCFSoftShadowMap;
const S = new THREE.Scene();
const CAM = new THREE.PerspectiveCamera(40, W/H, .05, 3000);

const rtOpt = {type:THREE.HalfFloatType, format:THREE.RGBAFormat, minFilter:THREE.LinearFilter, magFilter:THREE.LinearFilter};
const RT = REN.capabilities.isWebGL2 && THREE.WebGLMultisampleRenderTarget
  ? Object.assign(new THREE.WebGLMultisampleRenderTarget(W,H,rtOpt),{samples:4})
  : new THREE.WebGLRenderTarget(W,H,rtOpt);
const mkRT=(w,h)=>new THREE.WebGLRenderTarget(w,h,rtOpt);
const B1a=mkRT(W/4,H/4), B1b=mkRT(W/4,H/4), B2a=mkRT(W/8,H/8), B2b=mkRT(W/8,H/8), TSa=mkRT(W/2,H/2), TSb=mkRT(W/2,H/2);
const QS = new THREE.Scene(), QC = new THREE.OrthographicCamera(-1,1,1,-1,0,1);
const QUAD = new THREE.Mesh(new THREE.PlaneGeometry(2,2)); QS.add(QUAD);
const VSQ = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const SH = {
  terang: new THREE.ShaderMaterial({uniforms:{tex:{value:null},amb:{value:1.0}},vertexShader:VSQ,fragmentShader:`
    uniform sampler2D tex;uniform float amb;varying vec2 vUv;
    void main(){vec3 c=vec3(0.);vec2 px=vec2(1.)/vec2(${W}.,${H}.);
      for(int i=0;i<4;i++){vec2 o=vec2(float(i/2),float(i-(i/2)*2))*1.5-0.75;c+=max(texture2D(tex,vUv+o*px*2.).rgb,0.);}
      c*=.25;float l=max(c.r,max(c.g,c.b));float k=max(l-amb,0.)/max(l,1e-4);gl_FragColor=vec4(c*k,1.);}`}),
  turun: new THREE.ShaderMaterial({uniforms:{tex:{value:null}},vertexShader:VSQ,fragmentShader:`
    uniform sampler2D tex;varying vec2 vUv;void main(){gl_FragColor=vec4(max(texture2D(tex,vUv).rgb,0.),1.);}`}),
  blur: new THREE.ShaderMaterial({uniforms:{tex:{value:null},arah:{value:new THREE.Vector2()}},vertexShader:VSQ,fragmentShader:`
    uniform sampler2D tex;uniform vec2 arah;varying vec2 vUv;
    void main(){vec3 c=texture2D(tex,vUv).rgb*.227;
      c+=(texture2D(tex,vUv+arah*1.384).rgb+texture2D(tex,vUv-arah*1.384).rgb)*.316;
      c+=(texture2D(tex,vUv+arah*3.230).rgb+texture2D(tex,vUv-arah*3.230).rgb)*.070;
      gl_FragColor=vec4(c,1.);}`}),
  akhir: new THREE.ShaderMaterial({uniforms:{
      sc:{value:null},b1:{value:null},b2:{value:null},ts:{value:null},
      surya:{value:new THREE.Vector2(.3,.8)},suryaA:{value:1},tilt:{value:.45},fokusY:{value:.5},
      exposure:{value:.95},kilat:{value:0}},vertexShader:VSQ,fragmentShader:`
    uniform sampler2D sc,b1,b2,ts;uniform vec2 surya;uniform float suryaA,tilt,fokusY,exposure,kilat;varying vec2 vUv;
    vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
    void main(){
      vec2 d=vUv-.5;float ca=.0018*length(d)*2.;
      vec3 c=vec3(texture2D(sc,vUv+d*ca).r,texture2D(sc,vUv).g,texture2D(sc,vUv-d*ca).b);
      c=max(c,0.);
      float m=smoothstep(.0,.42,abs(vUv.y-fokusY))*tilt;
      c=mix(c,texture2D(ts,vUv).rgb,clamp(m,0.,1.));
      c+=texture2D(b1,vUv).rgb*.55+texture2D(b2,vUv).rgb*.75;
      vec3 gr=vec3(0.);vec2 st=(surya-vUv)/28.;vec2 p=vUv;float w=1.;
      for(int i=0;i<28;i++){p+=st;gr+=texture2D(b2,p).rgb*w;w*=.94;}
      c+=gr*.085*suryaA*vec3(1.,.86,.6);
      c*=exposure;
      float L=dot(c,vec3(.2126,.7152,.0722));
      c+=mix(vec3(-.012,.01,.03),vec3(.03,.012,-.02),smoothstep(.05,.6,L));
      c=aces(c);
      c=pow(c,vec3(1./2.2));
      float v=smoothstep(.95,.32,length(d*vec2(1.,.78)));c*=mix(.58,1.,v);
      c=mix(c,vec3(1.,.97,.9),kilat);
      gl_FragColor=vec4(c,1.);}`})
};
function pass(mat, out, set){Object.assign(mat.uniforms, {}); set&&set(mat.uniforms); QUAD.material=mat; REN.setRenderTarget(out); REN.render(QS,QC);}
function pasca(sun2, sunA, tilt, fy, kilat){
  pass(SH.terang,B1a,u=>{u.tex.value=RT.texture;u.amb.value=.92;});
  pass(SH.blur,B1b,u=>{u.tex.value=B1a.texture;u.arah.value.set(4/W,0);});
  pass(SH.blur,B1a,u=>{u.tex.value=B1b.texture;u.arah.value.set(0,4/H);});
  pass(SH.turun,B2a,u=>{u.tex.value=B1a.texture;});
  pass(SH.blur,B2b,u=>{u.tex.value=B2a.texture;u.arah.value.set(8/W,0);});
  pass(SH.blur,B2a,u=>{u.tex.value=B2b.texture;u.arah.value.set(0,8/H);});
  pass(SH.turun,TSa,u=>{u.tex.value=RT.texture;});
  pass(SH.blur,TSb,u=>{u.tex.value=TSa.texture;u.arah.value.set(3/W,0);});
  pass(SH.blur,TSa,u=>{u.tex.value=TSb.texture;u.arah.value.set(0,3/H);});
  pass(SH.akhir,null,u=>{u.sc.value=RT.texture;u.b1.value=B1a.texture;u.b2.value=B2a.texture;u.ts.value=TSa.texture;
    u.surya.value.copy(sun2);u.suryaA.value=sunA;u.tilt.value=tilt;u.fokusY.value=fy;u.kilat.value=kilat;});
}

/* ==== [3] TEKSTUR KANVAS (dipanggang sekali) */
function texDaun(seed, warna, warnaT){
  const c=kanvas(512,512), x=c.getContext('2d'), r=rng(seed);
  const daun=new Path2D('M256 500 C 120 420 40 300 60 170 C 80 80 170 20 256 10 C 342 20 432 80 452 170 C 472 300 392 420 256 500 Z');
  const g=x.createLinearGradient(80,60,430,470); g.addColorStop(0,warnaT); g.addColorStop(1,warna);
  x.fillStyle=g; x.fill(daun); x.save(); x.clip(daun);
  for(let i=0;i<260;i++){x.fillStyle=`rgba(${r()<.5?'20,40,10':'200,230,140'},${.04+r()*.06})`;x.beginPath();x.arc(r()*512,r()*512,2+r()*14,0,7);x.fill();}
  x.strokeStyle='rgba(235,245,190,.5)'; x.lineWidth=7; x.beginPath(); x.moveTo(256,500); x.quadraticCurveTo(250,250,256,18); x.stroke();
  x.lineWidth=3; x.strokeStyle='rgba(225,240,180,.35)';
  for(let i=0;i<9;i++){const y=440-i*46; x.beginPath(); x.moveTo(254,y); x.quadraticCurveTo(160,y-40,80+i*6,y-70-i*4); x.moveTo(258,y); x.quadraticCurveTo(352,y-40,432-i*6,y-70-i*4); x.stroke();}
  for(let i=0;i<14;i++){x.fillStyle='rgba(90,60,20,.18)';x.beginPath();x.arc(r()*512,r()*512,3+r()*9,0,7);x.fill();}
  x.restore();
  const t=new THREE.CanvasTexture(c); t.encoding=THREE.sRGBEncoding; t.anisotropy=4; return t;
}
function texKulit(){
  const c=kanvas(256,512), x=c.getContext('2d'), r=rng(7);
  x.fillStyle='#4a3a2a'; x.fillRect(0,0,256,512);
  for(let i=0;i<70;i++){x.strokeStyle=`rgba(${r()<.5?'20,14,8':'120,100,70'},${.25+r()*.3})`;x.lineWidth=2+r()*6;
    const xx=r()*256;x.beginPath();x.moveTo(xx,0);x.bezierCurveTo(xx+r()*30-15,170,xx+r()*30-15,340,xx+r()*20-10,512);x.stroke();}
  for(let i=0;i<40;i++){x.fillStyle=`rgba(110,140,70,${.2+r()*.3})`;x.beginPath();x.ellipse(r()*256,r()*512,6+r()*20,4+r()*10,0,0,7);x.fill();}
  const t=new THREE.CanvasTexture(c); t.encoding=THREE.sRGBEncoding; t.wrapS=t.wrapT=THREE.RepeatWrapping; return t;
}
function texLembut(){
  const c=kanvas(256,256), x=c.getContext('2d'), r=rng(3);
  for(let i=0;i<26;i++){const px=60+r()*136,py=70+r()*116,rr=30+r()*60;
    const g=x.createRadialGradient(px,py,0,px,py,rr); g.addColorStop(0,'rgba(255,255,255,.22)'); g.addColorStop(1,'rgba(255,255,255,0)');
    x.fillStyle=g; x.fillRect(0,0,256,256);}
  return new THREE.CanvasTexture(c);
}
function texTitik(){
  const c=kanvas(64,64), x=c.getContext('2d'); const g=x.createRadialGradient(32,32,0,32,32,32);
  g.addColorStop(0,'rgba(255,255,255,1)'); g.addColorStop(.35,'rgba(255,255,255,.5)'); g.addColorStop(1,'rgba(255,255,255,0)');
  x.fillStyle=g; x.fillRect(0,0,64,64); return new THREE.CanvasTexture(c);
}

/* ==== [4] LANGIT & CAHAYA */
const LANGIT = new THREE.Mesh(new THREE.SphereGeometry(1500,32,16), new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,
  uniforms:{surya:{value:MATAHARI},atas:{value:C('#0E211B')},tengah:{value:C('#5F8468')},hangat:{value:C('#FFC98A')}},
  vertexShader:'varying vec3 vD;void main(){vD=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`uniform vec3 surya,atas,tengah,hangat;varying vec3 vD;
    void main(){float h=vD.y;vec3 c=mix(tengah,atas,smoothstep(.0,.75,h));c=mix(c,tengah*.7,smoothstep(.0,-.4,h));
      float s=max(dot(vD,surya),0.);c+=hangat*(pow(s,6.)*.9+pow(s,60.)*2.5)+vec3(5.,4.2,3.)*smoothstep(.9985,.9993,s);
      gl_FragColor=vec4(c,1.);}`}));
S.add(LANGIT);
S.fog = new THREE.FogExp2(new THREE.Color('#6E8F6A').convertSRGBToLinear(), .0042);
const LMT = new THREE.DirectionalLight(C('#FFD7A0'), 4.2);
LMT.position.copy(MATAHARI).multiplyScalar(80); LMT.target.position.set(0,18,0);
LMT.castShadow = true; LMT.shadow.mapSize.set(2048,2048);
Object.assign(LMT.shadow.camera,{left:-40,right:40,top:40,bottom:-40,near:1,far:220}); LMT.shadow.bias=-.0006;
S.add(LMT, LMT.target);
const HEMI=new THREE.HemisphereLight(C('#8FB48A'), C('#1E2A16'), .26); S.add(HEMI);
const ISI = new THREE.DirectionalLight(C('#7FA8D8'), .7); ISI.position.set(30,10,40); S.add(ISI);

/* suasana: 0 = pagi, 1 = malam (untuk time-lapse) */
const SUASANA0={atas:C('#0E211B'),tengah:C('#5F8468'),hangat:C('#FFC98A'),kabut:new THREE.Color('#6E8F6A').convertSRGBToLinear(),lmt:C('#FFD7A0')};
const SUASANA1={atas:C('#03060F'),tengah:C('#18263E'),hangat:C('#7088C0'),kabut:new THREE.Color('#0E1828').convertSRGBToLinear(),lmt:C('#8FA8E0')};
let MALAM=0;
function setSuasana(n){ MALAM=n; const u=LANGIT.material.uniforms, A=SUASANA0, B=SUASANA1;
  u.atas.value.copy(A.atas).lerp(B.atas,n); u.tengah.value.copy(A.tengah).lerp(B.tengah,n); u.hangat.value.copy(A.hangat).lerp(B.hangat,n*.9);
  S.fog.color.copy(A.kabut).lerp(B.kabut,n); LMT.color.copy(A.lmt).lerp(B.lmt,n); LMT.intensity=lerp(4.2,.7,n); HEMI.intensity=lerp(.26,.14,n);
  SH.akhir.uniforms.exposure.value=lerp(.95,.85,n);
  const tint=new THREE.Color(1,1,1).lerp(new THREE.Color(.42,.5,.78),n);
  [LB,LV,TW,LL,KP].forEach(pp=>pp&&pp.g.children.forEach(m=>m.material&&m.material.color.copy(tint)));
  jaringMat.color.setRGB(lerp(2.4,1.1,n),lerp(2.15,1.25,n),lerp(1.6,1.7,n)); }
/* ==== [5] DUNIA HUTAN */
const PUSAT = V3(0,20,0);              /* pusat jaring (1 satuan = 1 cm) */
const TK = texKulit();
const bhnKayu = new THREE.MeshStandardMaterial({map:TK, bumpMap:TK, bumpScale:.4, roughness:.95, color:C('#c8b8a0')});
const bhnBatang = new THREE.MeshStandardMaterial({map:TK, roughness:1, color:C('#3a3428')});
function ranting(titik, r0, r1){
  const kurva=new THREE.CatmullRomCurve3(titik.map(p=>V3(...p)));
  const g=new THREE.TubeGeometry(kurva,40,1,10,false); const pos=g.attributes.position, n=g.attributes.normal;
  const tmp=V3(0,0,0);
  for(let i=0;i<pos.count;i++){const u=Math.floor(i/11)/40; const rr=lerp(r0,r1,u);
    const c=kurva.getPointAt(Math.min(u,1)); tmp.set(pos.getX(i),pos.getY(i),pos.getZ(i)).sub(c).multiplyScalar(rr).add(c); pos.setXYZ(i,tmp.x,tmp.y,tmp.z);}
  g.computeVertexNormals();
  const m=new THREE.Mesh(g,bhnKayu); m.castShadow=m.receiveShadow=true; S.add(m); return kurva;
}
ranting([[-60,42,-3],[-25,37,-1],[0,36.5,0],[30,38,1],[70,46,-4]],1.4,.9);    /* ranting atas */
ranting([[-19,-30,-2],[-18,5,0],[-17.5,25,.5],[-19,44,-1]],1.3,.8);             /* batang kiri */
ranting([[-17.5,24,.5],[-26,31,2],[-34,33,6]],.5,.25);

const daunMat = [texDaun(11,'#33582a','#86ad5a'), texDaun(23,'#2b4a24','#6f9a48'), texDaun(37,'#3d6a2c','#a3c46a')]
  .map(t=>new THREE.MeshStandardMaterial({map:t, emissiveMap:t, emissive:C('#B8D86A'), emissiveIntensity:.42, alphaTest:.5, side:THREE.DoubleSide, roughness:.6, metalness:0}));
const DAUN = [];
function daun(x,y,z,s,rx,ry,rz,k=0,goyang=1){
  const m=new THREE.Mesh(new THREE.PlaneGeometry(s,s,1,1), daunMat[k%3]); m.position.set(x,y,z); m.rotation.set(rx,ry,rz);
  m.castShadow=true; m.receiveShadow=true; S.add(m); DAUN.push({m,rx,ry,rz,b:DAUN.length,goyang}); return m;
}
/* daun penahan jaring (kanan) + daun tengah */
daun(19,17,-1,15,-.2,-.5,.9,0,.4); daun(23,26,-4,13,.2,-.8,.4,2,.4); daun(16,8,2,10,-.6,.3,1.6,1,.5);
daun(-24,30,1,10,.1,.5,-.7,2,.6); daun(-22,12,-3,12,-.3,.7,-1.2,0,.5);
/* lapisan depan (kabur karena tilt-shift) */
daun(9,2,24,16,-1.0,.25,.5,1,1.2); daun(-6,-1,30,18,-1.1,-.3,-.4,0,1.2); daun(14,6,16,9,-.5,-.6,1.1,2,1);
daun(-13,8,19,11,-.7,.6,-.9,1,1);
/* lapisan tengah-belakang */
{const r=rng(99); for(let i=0;i<70;i++){const z=-15-r()*120, x=(r()-.5)*(80+(-z)*1.6), y=r()*60-5;
  daun(x,y,z,10+r()*16,r()*1.2-.6,r()*2-1,r()*6,i,.6);} }
/* batang pohon jauh */
{const r=rng(5); const geo=new THREE.CylinderGeometry(1,1.25,1,10,1,true);
  for(let i=0;i<70;i++){const jauh=i>8, z=jauh?-110-r()*420:-55-r()*30, x=jauh?(r()-.5)*(160+(-z)*1.5):(r()<.5?-1:1)*(28+r()*30), rr=jauh?2+r()*6:5+r()*4;
    const m=new THREE.Mesh(geo,bhnBatang); m.scale.set(rr,420,rr); m.position.set(x,150,z); S.add(m);} }
/* sulur menggantung */
{const r=rng(17); for(let i=0;i<14;i++){const x=(r()-.5)*120,z=-20-r()*90,y0=70; const pts=[];
  for(let k=0;k<6;k++)pts.push([x+(r()-.5)*4,y0-k*9,z+(r()-.5)*3]); ranting(pts,.35,.25);} }

/* kabut billboard 3 lapis */
const TL = texLembut(); const KABUT=[];
{const r=rng(41); for(let i=0;i<26;i++){const z=i<6?lerp(-4,-10,r()):(i<16?-25-r()*40:-110-r()*160);
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:TL,color:C(i<6?'#FFE6C0':'#DCE8D2'),transparent:true,opacity:i<6?.07:.22,depthWrite:false,fog:true}));
  const s=i<6?30+r()*20:(i<16?60+r()*50:150+r()*120); sp.scale.set(s,s*.45,1);
  sp.position.set((r()-.5)*(i<6?50:220),i<6?r()*30:r()*70-10,z); S.add(sp); KABUT.push({sp,x0:sp.position.x,v:.4+r()*1.2});}}
/* debu cahaya */
const DEBU_N=420; const debuG=new THREE.BufferGeometry(); const debuP=new Float32Array(DEBU_N*3); const DEBU0=[];
{const r=rng(77); for(let i=0;i<DEBU_N;i++)DEBU0.push([(r()-.5)*70,r()*50-4,(r()-.5)*50+4,r(),r()]);}
debuG.setAttribute('position',new THREE.BufferAttribute(debuP,3));
const DEBU=new THREE.Points(debuG,new THREE.PointsMaterial({map:texTitik(),size:.13,color:new THREE.Color(1.8,1.45,.9),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));
S.add(DEBU);

/* ==== [6] JARING */
const JR = {rad:[], N:30};
{const r=rng(13); for(let i=0;i<JR.N;i++){const a=i/JR.N*Math.PI*2+(r()-.5)*.08; JR.rad.push({a, R:12+r()*2.2-(Math.sin(a)<-.5?1.5:0)});}}
const jaringMat = new THREE.LineBasicMaterial({color:new THREE.Color(2.4,2.15,1.6), transparent:true, opacity:.75, fog:false});
const jaringTipis = new THREE.LineBasicMaterial({color:new THREE.Color(1.3,1.2,.95), transparent:true, opacity:.5, fog:false});
const JRG = new THREE.Group(); JRG.position.copy(PUSAT); S.add(JRG);
{ const p=[]; JR.rad.forEach(k=>{p.push(Math.cos(k.a)*.5,Math.sin(k.a)*.5,0,Math.cos(k.a)*k.R,Math.sin(k.a)*k.R,0);});
  for(let i=0;i<JR.N;i++){const a=JR.rad[i],b=JR.rad[(i+1)%JR.N];p.push(Math.cos(a.a)*a.R,Math.sin(a.a)*a.R,0,Math.cos(b.a)*b.R,Math.sin(b.a)*b.R,0);}
  /* tali penambat ke ranting & daun */
  const tam=[[0,13,16.5,0],[7,9,16.6,0],[-7,10,14,0],[-12,2,-17.4,4],[-10,-7,-17.6,-9],[12,-3,15,-5],[3,-13,10,-19],[-4,-13,-14,-24]];
  tam.forEach(([x0,y0,x1,y1])=>p.push(x0,y0,0,x1,y1,0));
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(p,3)); JRG.add(new THREE.LineSegments(g,jaringMat)); }
/* spiral lengket (dari luar ke dalam) */
const SPIR = {belok:11, n:900, r0:11.6, r1:2.2};
const spirTitik = u=>{const f=u*SPIR.belok*Math.PI*2, rr=lerp(SPIR.r0,SPIR.r1,u); return [Math.cos(f)*rr, Math.sin(f)*rr];};
const spirG = new THREE.BufferGeometry();
{ const p=[]; for(let i=0;i<SPIR.n;i++){const a=spirTitik(i/SPIR.n),b=spirTitik((i+1)/SPIR.n);p.push(a[0],a[1],0,b[0],b[1],0);}
  spirG.setAttribute('position',new THREE.Float32BufferAttribute(p,3)); }
const SPIRAL = new THREE.LineSegments(spirG, jaringTipis); JRG.add(SPIRAL);
/* embun */
const EMB_N=160; const EMB=new THREE.InstancedMesh(new THREE.SphereGeometry(.05,8,6), new THREE.MeshBasicMaterial({color:0xffffff,fog:false}), EMB_N);
{const r=rng(55), o=new THREE.Object3D(); for(let i=0;i<EMB_N;i++){const k=JR.rad[Math.floor(r()*JR.N)], d=1+r()*(k.R-1.2);
  o.position.set(Math.cos(k.a)*d,Math.sin(k.a)*d,0); const s=.6+r()*1.4; o.scale.set(s,s,s); o.updateMatrix(); EMB.setMatrixAt(i,o.matrix);
  EMB.setColorAt(i,new THREE.Color(1,1,1).multiplyScalar(.4+r()*1.1));}}
JRG.add(EMB);

/* ==== [7] TOKOH CUTOUT (papan kertas) */
const TINTA=PAL.tinta;
function papan(ukuran, px){
  const cv=kanvas(px,px), cvB=kanvas(px,px);
  const tx=new THREE.CanvasTexture(cv); tx.encoding=THREE.sRGBEncoding; tx.anisotropy=8;
  const txB=new THREE.CanvasTexture(cvB); txB.encoding=THREE.sRGBEncoding;
  const g=new THREE.Group();
  const depan=new THREE.Mesh(new THREE.PlaneGeometry(ukuran,ukuran), new THREE.MeshBasicMaterial({map:tx,transparent:true,alphaTest:.5,side:THREE.FrontSide,fog:false}));
  const blk=new THREE.Mesh(new THREE.PlaneGeometry(ukuran,ukuran), new THREE.MeshBasicMaterial({map:txB,transparent:true,alphaTest:.5,side:THREE.DoubleSide,fog:false}));
  blk.position.z=-.035; g.add(blk, depan); return {g,cv,cvB,tx,txB,ctx:cv.getContext('2d'),u:px/ukuran};
}
function perbaruiPunggung(p){const b=p.cvB.getContext('2d'); b.clearRect(0,0,p.cvB.width,p.cvB.height); b.drawImage(p.cv,0,0);
  b.globalCompositeOperation='source-in'; b.fillStyle='#E4D3B4'; b.fillRect(0,0,p.cvB.width,p.cvB.height); b.globalCompositeOperation='source-over'; p.txB.needsUpdate=true;}
function bentuk(x, path, isi, bayang, lw=14){
  x.fillStyle=isi; x.fill(path);
  if(bayang){x.save(); x.clip(path); bayang(); x.restore();}
  x.lineWidth=lw; x.strokeStyle=TINTA; x.lineJoin='round'; x.stroke(path);
}
const elips=(cx,cy,rx,ry,rot=0)=>{const p=new Path2D(); p.ellipse(cx,cy,rx,ry,rot,0,Math.PI*2); return p;};

const LB = papan(7.4, 1024);      /* laba-laba: 1024 px untuk 7,4 cm */
const LV = papan(2.6, 640);       /* larva + stik */
S.add(LB.g); LB.g.add(LV.g); LV.g.position.set(.08,1.05,.16); LV.g.scale.setScalar(.82);

/* kaki: [x pinggul, y pinggul, sudut paha, sudut betis] dalam px kanvas, sisi kiri; kanan dicerminkan */
const KAKI0 = [[-40,-10,-2.3,-.55],[-46,10,-2.75,-1.05],[-46,30,2.85,1.9],[-38,48,2.35,1.55]];
function gambarLabaLaba(t, k){
  /* Plesiometa argyra asli, gaya kertas cutout: kepala di bawah (posisi istirahat di jaring),
     sefalotoraks kecil, perut perak lonjong bergaris, 8 kaki panjang kurus 3 ruas */
  const x=LB.ctx, c=LB.cv; x.setTransform(1,0,0,1,0,0); x.clearRect(0,0,c.width,c.height);
  x.translate(512,450); x.lineCap='round'; x.lineJoin='round';
  /* kaki: [pinggul x,y (px), sudut ruas1, tekuk2, tekuk3, panjang ruas] — sudut 0 = ke kanan, +y = ke bawah (arah kepala) */
  const KK=[[16,150, 1.05, .32, .18,[150,165,150]],   /* I: panjang, menjulur ke bawah-depan */
            [22,135, .45, .55, .3, [130,140,120]],    /* II */
            [24,112, -.25,-.7,-.3, [70,75,70]],       /* III: pendek, ke samping-atas */
            [18,98,  -.95,-.32,-.12,[130,150,140]]];  /* IV: panjang, ke atas (ke arah perut) */
  for(const sisi of [-1,1]) KK.forEach((kk,i)=>{
    const [hx,hy,a0,b0,c0,L]=kk; const fase=t*7+i*1.7+(sisi>0?Math.PI:0);
    const sen=(k.sentak[i%2]||0)*(i<2?-.5:.45)*sisi*-1;
    let a=a0+Math.sin(fase)*.12*k.jalan+sen, b=b0+Math.max(0,Math.cos(fase))*.2*k.jalan+(k.sentak[(i+1)%2]||0)*.3, cc=c0;
    {const Lp=k.lumpuh||0, sg=Math.sign(a0)||1; a=lerp(a,a0*.55,Lp); b+=Lp*1.2*sg; cc+=Lp*.9*sg;}
    const ar=(ang)=>[Math.cos(ang)*sisi, Math.sin(ang)];
    const p0=[hx*sisi,hy]; const d1=ar(a), p1=[p0[0]+d1[0]*L[0],p0[1]+d1[1]*L[0]];
    const d2=ar(a+b), p2=[p1[0]+d2[0]*L[1],p1[1]+d2[1]*L[1]]; const d3=ar(a+b+cc), p3=[p2[0]+d3[0]*L[2],p2[1]+d3[1]*L[2]];
    const garis=(w,col,pts)=>{x.strokeStyle=col;x.lineWidth=w;x.beginPath();x.moveTo(...pts[0]);pts.slice(1).forEach(p=>x.lineTo(...p));x.stroke();};
    garis(17,TINTA,[p0,p1,p2,p3]);
    garis(8,'#D3CC8C',[p0,p1,p2,p3]);
    garis(8,'#A79A4E',[[lerp(p0[0],p1[0],.75),lerp(p0[1],p1[1],.75)],p1]);
    garis(8,'#5B4A2A',[[lerp(p2[0],p3[0],.7),lerp(p2[1],p3[1],.7)],p3]);
    /* bulu halus kaki */
    x.strokeStyle='rgba(58,37,22,.6)'; x.lineWidth=2;
    for(let j=1;j<4;j++){const q=[lerp(p1[0],p2[0],j/4),lerp(p1[1],p2[1],j/4)]; x.beginPath(); x.moveTo(...q); x.lineTo(q[0]-d2[1]*10*sisi*-1,q[1]+d2[0]*10*sisi); x.stroke();}
  });
  /* perut perak lonjong (di atas, karena kepala di bawah) */
  const ku=k.kurus||0; const perut=elips(0,-95,82*(1-ku*.12),168*(1-ku*.05));
  bentuk(x,perut,'#E3E6DF',()=>{
    x.fillStyle='#BFC3BB'; x.beginPath(); x.ellipse(38,-80,70,175,0,0,7); x.fill();
    x.fillStyle='#2E3324'; x.beginPath(); x.ellipse(0,-120,15,120,0,0,7); x.fill();         /* garis tengah gelap */
    x.strokeStyle='#3D4A26'; x.lineWidth=9;
    for(const s of [-1,1]){x.beginPath(); x.moveTo(s*30,-230); x.quadraticCurveTo(s*62,-110,s*34,20); x.stroke();}
    x.fillStyle='#E8A23A'; [[-22,-250],[22,-250],[0,-215]].forEach(([px,py])=>{x.beginPath();x.ellipse(px,py,9,13,0,0,7);x.fill();});
    x.fillStyle='rgba(255,255,255,.7)'; x.beginPath(); x.ellipse(-42,-150,12,46,-.1,0,7); x.fill();
  },12);
  if((k.telur||0)>.01){const s=k.telur; const tl=elips(8,-70,22*s,34*s,.15); bentuk(x,tl,'#FFF6DE',()=>{x.fillStyle='#E9DBB8'; x.beginPath(); x.ellipse(18,-60,18*s,30*s,.15,0,7); x.fill();},8);
    x.fillStyle='rgba(255,255,255,.9)'; x.beginPath(); x.ellipse(0,-84,5*s,9*s,.15,0,7); x.fill();}
  /* sefalotoraks kecil + kelisera */
  const sef=elips(0,108,52,62);
  bentuk(x,sef,'#C9B66A',()=>{x.fillStyle='#A08E48'; x.beginPath(); x.ellipse(24,118,46,62,0,0,7); x.fill();
    x.fillStyle='#8A7438'; x.beginPath(); x.ellipse(0,92,7,26,0,0,7); x.fill();},11);
  for(const s of [-1,1]){const kl=elips(s*16,180,15,22,s*-.25); bentuk(x,kl,'#9A7E3E',null,8);}
  if((k.mangsa||0)>.01){const m=k.mangsa; x.save(); x.translate(0,250); x.rotate(Math.sin(t*2)*.08); x.scale(m,m);
    const bd=elips(0,0,34,48); bentuk(x,bd,'#F2EFE6',()=>{x.strokeStyle='rgba(150,140,120,.6)'; x.lineWidth=3; for(let i=-3;i<=3;i++){x.beginPath(); x.moveTo(-40,i*14-10); x.quadraticCurveTo(0,i*14+6,40,i*14-6); x.stroke();}},8);
    x.restore();}
  /* 8 mata kecil (2 baris) */
  x.fillStyle='#151515';
  [[-15,150,6],[15,150,6],[-7,142,5],[7,142,5],[-28,146,4.5],[28,146,4.5],[-30,138,4],[30,138,4]].forEach(([ex,ey,r])=>{x.beginPath();x.arc(ex,ey,r,0,7);x.fill();});
  x.fillStyle='rgba(255,255,255,.8)'; [[-16,148],[14,148]].forEach(([ex,ey])=>{x.beginPath();x.arc(ex,ey,1.8,0,7);x.fill();});
  /* pedipalpus */
  for(const s of [-1,1]){x.strokeStyle=TINTA;x.lineWidth=12;x.beginPath();x.moveTo(s*26,162);x.lineTo(s*40,196);x.lineTo(s*34,214);x.stroke();
    x.strokeStyle='#C9B66A';x.lineWidth=5;x.stroke();}
  /* rim hangat + tint */
  x.setTransform(1,0,0,1,0,0); x.globalCompositeOperation='source-atop';
  if((k.kimia||0)>.01){x.fillStyle=`rgba(168,84,255,${.42*k.kimia})`; x.fillRect(0,0,1024,1024);}
  if((k.pucat||0)>.01){x.fillStyle=`rgba(190,190,180,${.55*k.pucat})`; x.fillRect(0,0,1024,1024);}
  const g=x.createLinearGradient(200,80,760,860); g.addColorStop(0,'rgba(255,214,150,.4)'); g.addColorStop(.45,'rgba(255,214,150,0)'); g.addColorStop(1,'rgba(40,70,60,.22)');
  x.fillStyle=g; x.fillRect(0,0,1024,1024); x.globalCompositeOperation='source-over';
  LB.tx.needsUpdate=true; perbaruiPunggung(LB);
}
function gambarLarva(t, k){
  const x=LV.ctx, c=LV.cv; x.setTransform(1,0,0,1,0,0); x.clearRect(0,0,c.width,c.height);
  x.translate(320,330); x.lineCap='round'; x.lineJoin='round';
  /* stik game (muncul pop) */
  const sp=k.stik;
  if(sp>0.01){ x.save(); x.translate(40,95); x.scale(sp,sp); x.rotate(-.12+(k.tekan||0)*.06);
    /* antena + gelombang sinyal */
    x.strokeStyle=TINTA; x.lineWidth=10; x.beginPath(); x.moveTo(70,-48); x.lineTo(112,-140); x.stroke();
    x.fillStyle='#E8463A'; x.beginPath(); x.arc(112,-140,16,0,7); x.fill(); x.lineWidth=7; x.stroke();
    if(k.sinyal>0){x.strokeStyle=`rgba(159,232,255,${k.sinyal})`; x.lineWidth=8;
      for(let i=1;i<=3;i++){x.beginPath(); x.arc(112,-140,20+i*22,-1.2,-.1); x.stroke(); x.beginPath(); x.arc(112,-140,20+i*22,Math.PI+.1,Math.PI+1.2); x.stroke();}}
    const bd=new Path2D('M -120 -40 Q -150 -50 -165 20 Q -175 80 -130 85 Q -100 85 -75 45 L 75 45 Q 100 85 130 85 Q 175 80 165 20 Q 150 -50 120 -40 Z');
    bentuk(x,bd,'#7C8790',()=>{x.fillStyle='#5D6770'; x.fillRect(-180,20,360,80);},12);
    x.fillStyle='#2C3238'; x.beginPath(); x.arc(-95,5,24,0,7); x.fill();
    [['#E8463A',95,-12],['#3FA2E8',125,12],['#F2C230',65,12],['#5BC46A',95,36]].forEach(([w,bx,by],i)=>{
      const ditekan=(k.tombol===i)?1:0; x.fillStyle=w; x.beginPath(); x.arc(bx,by+ditekan*3,13-ditekan*2,0,7); x.fill(); x.lineWidth=5; x.strokeStyle=TINTA; x.stroke();});
    x.restore(); }
  if((k.payung||0)>.01){const py=k.payung; x.save(); x.translate(60,-40); x.rotate(-.18+Math.sin(t*3)*.05); x.scale(py,py);
    x.strokeStyle=TINTA; x.lineWidth=12; x.beginPath(); x.moveTo(0,40); x.lineTo(0,-200); x.stroke(); x.strokeStyle='#8A6A3A'; x.lineWidth=5; x.stroke();
    const dp=new Path2D('M -170 -170 Q -150 -300 0 -305 Q 150 -300 170 -170 Q 130 -195 85 -172 Q 40 -200 0 -172 Q -40 -200 -85 -172 Q -130 -195 -170 -170 Z');
    bentuk(x,dp,'#5E9A3A',()=>{x.fillStyle='#467A2A'; x.fillRect(0,-320,200,160); x.strokeStyle='rgba(230,245,190,.6)'; x.lineWidth=5; x.beginPath(); x.moveTo(0,-300); x.lineTo(0,-175); x.moveTo(0,-260); x.lineTo(-90,-190); x.moveTo(0,-260); x.lineTo(90,-190); x.stroke();},11);
    x.restore();}
  /* badan larva bersegmen, melengkung */
  const p=new Path2D('M -190 40 C -210 -40 -150 -120 -40 -125 C 60 -130 150 -110 175 -40 C 195 20 160 70 90 75 C 20 82 -60 92 -120 90 C -165 88 -185 70 -190 40 Z');
  bentuk(x,p,'#F4EBD2',()=>{x.fillStyle='#DCCCA6'; x.beginPath(); x.ellipse(20,60,230,70,0,0,7); x.fill();
    x.strokeStyle='rgba(58,37,22,.55)'; x.lineWidth=7; for(let i=0;i<5;i++){const sx=-120+i*58; x.beginPath(); x.moveTo(sx,-110+i*2); x.quadraticCurveTo(sx+18,-10,sx-4,95); x.stroke();}
    x.fillStyle='rgba(255,255,255,.6)'; x.beginPath(); x.ellipse(-60,-90,50,14,-.15,0,7); x.fill();},13);
  /* kepala kecil kecokelatan */
  const kp=elips(150,-60,62,56);
  bentuk(x,kp,'#E9C98E',()=>{x.fillStyle='#C9A066'; x.beginPath(); x.ellipse(175,-30,60,55,0,0,7); x.fill();},12);
  /* mata setengah tertutup — puas, licik */
  const wink=k.kedip||0;
  for(const s of [0,1]){const mx=128+s*48, my=-72; x.fillStyle='#fff'; x.beginPath(); x.ellipse(mx,my,15,15,0,0,7); x.fill(); x.lineWidth=6; x.strokeStyle=TINTA; x.stroke();
    if(s===1&&wink>.5){x.fillStyle='#E9C98E'; x.beginPath(); x.ellipse(mx,my,18,18,0,0,7); x.fill(); x.strokeStyle=TINTA; x.lineWidth=7; x.beginPath(); x.moveTo(mx-15,my+2); x.quadraticCurveTo(mx,my-12,mx+15,my+2); x.stroke(); continue;}
    x.fillStyle='#111'; x.beginPath(); x.arc(mx+4,my+4,5.5,0,7); x.fill();
    const tutup=(s===1?Math.max(.55,wink):.55); x.fillStyle='#E9C98E'; x.beginPath(); x.ellipse(mx,my-15+30*tutup*.5,17,15*tutup,0,Math.PI,0); x.fill();
    x.strokeStyle=TINTA; x.lineWidth=6; x.beginPath(); x.moveTo(mx-16,my-15+30*tutup*.5); x.lineTo(mx+16,my-15+30*tutup*.5-(s?4:-4)); x.stroke(); }
  if((k.sedotan||0)>.01){
    const sd=k.sedotan, jalur=[[182,-26],[240,-14],[250,56],[150,128]];
    const ruas=(pts,w,col,dash)=>{x.setLineDash(dash||[]); x.strokeStyle=col; x.lineWidth=w; x.beginPath(); x.moveTo(...pts[0]); pts.slice(1).forEach(p=>x.lineTo(...p)); x.stroke(); x.setLineDash([]);};
    x.save(); x.globalAlpha=sd;
    ruas(jalur,30,TINTA); ruas(jalur,20,'#FFFFFF'); ruas(jalur,20,'#E8463A',[14,14]);
    const n=6; for(let i=0;i<n;i++){const f=((t*.9*(k.aliran||0)+i/n)%1), seg_=f*3, si=Math.min(2,Math.floor(seg_)), lf=seg_-si;
      const a=jalur[3-si], b=jalur[2-si], px=lerp(a[0],b[0],lf), py=lerp(a[1],b[1],lf);
      x.fillStyle='rgba(176,210,120,.95)'; x.beginPath(); x.arc(px,py,7*(k.aliran||0),0,7); x.fill();}
    x.restore();
  }
  if((k.pipi||0)>.01){x.fillStyle=`rgba(240,150,140,${.5*k.pipi})`; x.beginPath(); x.ellipse(196,-22,16+10*k.pipi,12+8*k.pipi,0,0,7); x.fill();}
  /* senyum miring */
  x.lineWidth=7; x.beginPath(); x.moveTo(135,-30); x.quadraticCurveTo(160,-18+(k.senyum||0)*-6,185,-36); x.stroke();
  if((k.suntik||0)>.01){const su=k.suntik, dr=k.dorong||0; x.save(); x.globalAlpha=su; x.translate(-30,40); x.rotate(.15);
    const tb=new Path2D(); tb.roundRect(-22,0,44,120,8); bentuk(x,tb,'rgba(235,245,255,.9)',()=>{x.fillStyle='#A854FF'; x.fillRect(-22,lerp(10,100,dr),44,120);},7);
    x.strokeStyle=TINTA; x.lineWidth=7; x.beginPath(); x.moveTo(0,120); x.lineTo(0,190); x.stroke();
    x.lineWidth=10; x.beginPath(); x.moveTo(0,lerp(-70,0,dr)); x.lineTo(0,lerp(10,90,dr)); x.moveTo(-28,lerp(-70,0,dr)); x.lineTo(28,lerp(-70,0,dr)); x.stroke();
    x.restore();
    x.strokeStyle=TINTA; x.lineWidth=16; x.beginPath(); x.moveTo(20,40); x.lineTo(-10,40); x.stroke(); x.strokeStyle='#F4EBD2'; x.lineWidth=6; x.stroke();}
  /* tangan mungil (cartoon) memegang stik */
  if(sp>0.01){x.strokeStyle=TINTA; x.lineWidth=16; x.beginPath(); x.moveTo(60,40); x.lineTo(lerp(60,-30,sp),lerp(40,95,sp)); x.moveTo(120,30); x.lineTo(lerp(120,150,sp),lerp(30,100,sp)); x.stroke();
    x.strokeStyle='#F4EBD2'; x.lineWidth=6; x.stroke();}
  x.setTransform(1,0,0,1,0,0); x.globalCompositeOperation='source-atop';
  const g=x.createLinearGradient(80,60,560,600); g.addColorStop(0,'rgba(255,214,150,.38)'); g.addColorStop(.5,'rgba(255,214,150,0)'); g.addColorStop(1,'rgba(40,70,60,.2)');
  x.fillStyle=g; x.fillRect(0,0,640,640); x.globalCompositeOperation='source-over';
  LV.tx.needsUpdate=true; perbaruiPunggung(LV);
}

/* ==== [7b] TAWON Hymenoepimecis (kertas cutout, tampak samping, proporsi nyata) */
const TW = papan(6.4, 1024); S.add(TW.g);
const TW_U = 6.4/1024;                 /* satuan dunia per px kanvas */
const TW_PUSAT=[512,470];
/* rantai perut: 6 ruas dari pinggang, melengkung ke bawah-depan sesuai 'tekuk' (0..1) */
function rantaiPerut(tekuk){
  const pts=[[10,30]]; let a=Math.PI-.18;
  const L=[60,62,60,56,50,44];
  for(let i=0;i<6;i++){a-=tekuk*.52+(i>3?tekuk*.08:0); const p=pts[i]; pts.push([p[0]+Math.cos(a)*L[i], p[1]+Math.sin(a)*L[i]]);}
  const ujung=pts[6], arah=a; return {pts, ujung:[ujung[0]+Math.cos(arah)*34, ujung[1]+Math.sin(arah)*34], arah};
}
function ujungTawonDunia(tekuk){const r=rantaiPerut(tekuk); return [r.ujung[0]*TW_U, -r.ujung[1]*TW_U];}
function gambarTawon(t, k){
  const x=TW.ctx, c=TW.cv; x.setTransform(1,0,0,1,0,0); x.clearRect(0,0,c.width,c.height);
  x.translate(...TW_PUSAT); x.lineCap='round'; x.lineJoin='round';
  const garis=(w,col,pts)=>{x.strokeStyle=col;x.lineWidth=w;x.beginPath();x.moveTo(...pts[0]);pts.slice(1).forEach(p=>x.lineTo(...p));x.stroke();};
  /* sayap belakang (di balik badan) */
  const sayap=(ang,pjg,lebar,alpha)=>{x.save(); x.translate(120,-48); x.rotate(ang);
    const p=new Path2D(); p.moveTo(0,0); p.bezierCurveTo(-pjg*.3,-lebar,-pjg*.85,-lebar*.9,-pjg,-lebar*.15); p.bezierCurveTo(-pjg*.8,lebar*.35,-pjg*.3,lebar*.3,0,0);
    x.globalAlpha=alpha; x.fillStyle='rgba(74,53,38,.55)'; x.fill(p); x.fillStyle='rgba(40,24,14,.5)';
    x.save(); x.clip(p); x.beginPath(); x.ellipse(-pjg*.92,-lebar*.15,pjg*.16,lebar,0,0,7); x.fill(); x.restore();
    x.strokeStyle='rgba(40,24,14,.6)'; x.lineWidth=3; x.beginPath(); x.moveTo(0,0); x.lineTo(-pjg*.95,-lebar*.3); x.moveTo(-pjg*.35,-lebar*.5); x.lineTo(-pjg*.6,lebar*.2); x.stroke();
    x.lineWidth=7; x.strokeStyle=TINTA; x.stroke(p); x.restore(); x.globalAlpha=1;};
  const kepak=k.terbang?Math.sin(t*160):0;
  const sudutSayap=k.terbang?(-.9+kepak*.55):-.02;
  if(k.terbang){[-.5,0,.5].forEach((d,i)=>sayap(sudutSayap+d*.5,300,64,i===1?.85:.28));}
  else sayap(sudutSayap,300,58,.9);
  /* kaki: 3 pasang dari dada, sisi jauh dulu (lebih gelap) */
  const KAKI=[[150,30, 1.2,.9,.5,[70,95,90]],[115,36, 1.45,.5,.2,[85,110,95]],[85,34, 1.9,-.4,-.2,[100,130,110]]];
  for(const jauh of [1,0]) KAKI.forEach((kk,i)=>{
    const [hx,hy,a0,b0,c0,L]=kk; const g=(k.genggam||0), gy=Math.sin(t*20+i*2+jauh)*.15*(k.berontak||0);
    let a=a0+(k.terbang?.55+Math.sin(t*6+i)*.08:0)-g*.25+gy+jauh*.12, b=b0-g*.3, cc=c0;
    const p0=[hx-jauh*14,hy], d1=[Math.cos(a),Math.sin(a)], p1=[p0[0]+d1[0]*L[0],p0[1]+d1[1]*L[0]];
    const d2=[Math.cos(a+b),Math.sin(a+b)], p2=[p1[0]+d2[0]*L[1],p1[1]+d2[1]*L[1]];
    const d3=[Math.cos(a+b+cc),Math.sin(a+b+cc)], p3=[p2[0]+d3[0]*L[2],p2[1]+d3[1]*L[2]];
    garis(16,TINTA,[p0,p1,p2,p3]); garis(7,jauh?'#8E3F1E':'#D9622B',[p0,p1,p2]); garis(7,jauh?'#2a2018':'#4a3a2c',[p2,p3]);
  });
  /* perut bersegmen: oranye-hitam */
  const r=rantaiPerut(k.tekuk||0);
  const tebal=[34,40,44,42,36,28];
  for(let i=5;i>=0;i--){const a=r.pts[i], b=r.pts[i+1], cx=(a[0]+b[0])/2, cy=(a[1]+b[1])/2, ang=Math.atan2(b[1]-a[1],b[0]-a[0]);
    const pp=elips(cx,cy,36,tebal[i],ang);
    bentuk(x,pp,i%2?'#E0702F':'#D25A26',()=>{x.fillStyle='#22180f'; x.beginPath(); x.ellipse(b[0],b[1],14,tebal[i]+4,ang,0,7); x.fill();
      x.fillStyle='rgba(255,220,170,.35)'; x.beginPath(); x.ellipse(cx,cy-tebal[i]*.45,20,7,ang,0,7); x.fill();},10);}
  /* ovipositor / sengat */
  garis(9,TINTA,[r.pts[6],r.ujung]); garis(3,'#6a4a2a',[r.pts[6],r.ujung]);
  /* pinggang ramping */
  garis(18,TINTA,[[10,30],[48,12]]); garis(8,'#D25A26',[[10,30],[48,12]]);
  /* dada */
  const dada=elips(118,0,78,56,-.12);
  bentuk(x,dada,'#D9622B',()=>{x.fillStyle='#A8461C'; x.beginPath(); x.ellipse(130,30,80,40,-.12,0,7); x.fill();
    x.fillStyle='#22180f'; x.beginPath(); x.ellipse(118,-44,40,14,-.12,0,7); x.fill();},12);
  /* kepala hitam + mata majemuk */
  const kep=elips(222,-18,46,50);
  bentuk(x,kep,'#2A2118',()=>{x.fillStyle='#120c08'; x.beginPath(); x.ellipse(236,4,40,40,0,0,7); x.fill();},11);
  x.fillStyle='#4A4038'; x.beginPath(); x.ellipse(232,-24,22,30,.2,0,7); x.fill();
  x.fillStyle='rgba(255,255,255,.55)'; x.beginPath(); x.ellipse(226,-36,7,10,.2,0,7); x.fill();
  garis(9,TINTA,[[250,18],[270,34]]); garis(9,TINTA,[[244,24],[262,42]]);
  /* antena panjang melengkung, bergoyang */
  for(const s of [0,1]){const sw=Math.sin(t*5+s)*.08+(k.terbang?.15:0);
    x.strokeStyle=TINTA; x.lineWidth=7; x.beginPath(); x.moveTo(242,-58); x.quadraticCurveTo(300,-170-s*20,380+s*10,-120+sw*200-s*30); x.stroke();
    x.strokeStyle='#E0702F'; x.lineWidth=3; x.beginPath(); x.moveTo(330,-150); x.quadraticCurveTo(360,-140,380+s*10,-120+sw*200-s*30); x.stroke();}
  /* rim hangat */
  x.setTransform(1,0,0,1,0,0); x.globalCompositeOperation='source-atop';
  const gg=x.createLinearGradient(160,80,760,860); gg.addColorStop(0,'rgba(255,214,150,.4)'); gg.addColorStop(.5,'rgba(255,214,150,0)'); gg.addColorStop(1,'rgba(30,50,40,.25)');
  x.fillStyle=gg; x.fillRect(0,0,1024,1024); x.globalCompositeOperation='source-over';
  TW.tx.needsUpdate=true; perbaruiPunggung(TW);
}
/* jalur tawon di dunia (adegan 2) */
const HUB=V3(PUSAT.x,PUSAT.y,PUSAT.z+.12);
function posTawon(t){
  const W2=WAKTU.s2;
  if(t<W2.datang) return {p:V3(-80,60,-200), vis:false, terbang:true, tekuk:0};
  const tk = t<W2.sengat-.5?0 : (t<W2.lepasSengat? E.io(seg(t,W2.sengat-.5,W2.sengat-.05)) : (t<W2.telur-.9? 1-E.io(seg(t,W2.lepasSengat,W2.lepasSengat+.5))*.45 : lerp(.55,.42,E.io(seg(t,W2.telur-.9,W2.telur-.2)))));
  /* titik genggam: sengat ke sefalotoraks, lalu telur ke perut */
  const sasaranSengat=V3(HUB.x,HUB.y-.8,0), sasaranTelur=V3(HUB.x+.05,HUB.y+.55,0);
  const uj=ujungTawonDunia(tk);
  const tSeng=V3(sasaranSengat.x-uj[0],sasaranSengat.y-uj[1],HUB.z+.28);
  const tTel=V3(sasaranTelur.x-uj[0],sasaranTelur.y-uj[1],HUB.z+.28);
  const diam = t<W2.pindah? tSeng : tSeng.clone().lerp(tTel,E.io(seg(t,W2.pindah,W2.pindah+.8)));
  if(t<W2.serang){
    const k=E.s(seg(t,W2.datang,W2.serang));
    const a=V3(-14,30,-70), b=V3(-14,32,10), c=diam;
    const p=a.clone().multiplyScalar((1-k)**2).add(b.clone().multiplyScalar(2*k*(1-k))).add(c.clone().multiplyScalar(k*k));
    return {p, vis:true, terbang:true, tekuk:0, arah:1};
  }
  if(t>W2.pergi){const k=E.in(seg(t,W2.pergi,W2.pergi+.8));
    return {p:diam.clone().add(V3(k*14,k*9,k*7)), vis:true, terbang:true, tekuk:lerp(tk,0,k)};}
  const bero=t<W2.sengat-.3?1:0;
  return {p:diam.clone().add(V3(nz(t*8,3)*.12*bero,nz(t*9,4)*.1*bero,0)), vis:true, terbang:false, tekuk:tk, genggam:1, berontak:bero};
}

/* ==== [7c] LALAT (mangsa) tampak atas */
const LL = papan(1.7, 512); S.add(LL.g); LL.g.visible=false;
function gambarLalat(t,k){
  const x=LL.ctx; x.setTransform(1,0,0,1,0,0); x.clearRect(0,0,512,512); x.translate(256,256); x.rotate(k.rot||0); x.lineCap='round'; x.lineJoin='round';
  const kp=k.terbang?Math.sin(t*170):Math.sin(t*40)*.3*(k.ronta||0);
  for(const s of [-1,1]){x.save(); x.rotate(s*(.5+kp*.35));
    const sy=new Path2D(); sy.ellipse(s*70,-30,72,30,s*.3,0,7); x.fillStyle='rgba(220,235,245,.55)'; x.fill(sy); x.strokeStyle=TINTA; x.lineWidth=6; x.stroke(sy);
    x.strokeStyle='rgba(58,37,22,.5)'; x.lineWidth=2; x.beginPath(); x.moveTo(s*10,-20); x.lineTo(s*130,-40); x.moveTo(s*50,-10); x.lineTo(s*110,-55); x.stroke(); x.restore();}
  for(const s of [-1,1])for(let i=0;i<3;i++){x.strokeStyle=TINTA; x.lineWidth=8; const a=(-.6+i*.6)+Math.sin(t*30+i)*.25*(k.ronta||0);
    x.beginPath(); x.moveTo(s*20,i*20-10); x.lineTo(s*(20+Math.cos(a)*50),i*20-10+Math.sin(a)*50); x.lineTo(s*(30+Math.cos(a)*80),i*20+Math.sin(a)*70); x.stroke();}
  bentuk(x,elips(0,60,34,58),'#4A4A44',()=>{x.fillStyle='#2E2E2A'; x.fillRect(-40,40,80,10); x.fillRect(-40,70,80,10);},8);
  bentuk(x,elips(0,0,40,40),'#5E5E56',()=>{x.fillStyle='#3A3A34'; x.fillRect(-18,-40,8,80); x.fillRect(10,-40,8,80);},8);
  bentuk(x,elips(0,-52,34,26),'#3A3A34',null,8);
  for(const s of [-1,1]){bentuk(x,elips(s*22,-58,20,22),'#B0302A',()=>{x.fillStyle='rgba(255,255,255,.5)'; x.beginPath(); x.arc(s*18,-66,5,0,7); x.fill();},6);}
  if((k.bungkus||0)>.01){const b=k.bungkus; x.globalAlpha=Math.min(1,b*1.4);
    bentuk(x,elips(0,10,lerp(60,70,b),lerp(80,110,b)),'#F2EFE6',()=>{x.strokeStyle='rgba(150,140,120,.6)'; x.lineWidth=3; for(let i=-5;i<=5;i++){x.beginPath(); x.moveTo(-80,i*18); x.quadraticCurveTo(0,i*18+14,80,i*18-8); x.stroke();}},8);
    x.globalAlpha=1;}
  LL.tx.needsUpdate=true; perbaruiPunggung(LL);
}
const LALAT_DI=V3(HUB.x+4.2,HUB.y-2.6,HUB.z+.05);
/* posisi laba-laba adegan 3 */
function posLaba3(t){
  const W3=WAKTU.s3;
  if(t<W3.kejar[0]) return {u:1,x:HUB.x,y:HUB.y,jalan:0};
  if(t<W3.potB){const k=E.io(seg(t,W3.kejar[0],W3.kejar[1])); return {u:1,x:lerp(HUB.x,LALAT_DI.x-.2,k),y:lerp(HUB.y,LALAT_DI.y+.9,k),jalan:k>0&&k<1?2.2:(t<W3.bungkus[1]?1.2:0)};}
  if(t<W3.potC){const k=seg(t,W3.potB,W3.potC); const u=.15+((k*2.2)%1)*.85; const p=spirTitik(u); return {u, x:PUSAT.x+p[0], y:PUSAT.y+p[1], jalan:2.5};}
  return {u:1,x:HUB.x,y:HUB.y,jalan:0};
}
/* ==== [7d] ADEGAN 4-7: tenda, hujan, kepompong */
/* salinan larva di dunia (setelah laba-laba jatuh) — berbagi tekstur dengan LV */
const LV2=new THREE.Group(); LV.g.children.forEach(m=>LV2.add(m.clone())); S.add(LV2); LV2.visible=false;
/* kepompong */
const KP = papan(3.4, 512); S.add(KP.g); KP.g.visible=false;
function gambarKepompong(t,k){
  const x=KP.ctx; x.setTransform(1,0,0,1,0,0); x.clearRect(0,0,512,512); x.translate(256,256); x.lineCap='round'; x.lineJoin='round';
  const j=k.jadi||0, r=rng(5);
  x.strokeStyle='rgba(255,248,230,.95)'; x.lineWidth=4; x.beginPath(); x.moveTo(0,-256); x.lineTo(0,-200); x.stroke();
  const bd=elips(0,10,lerp(40,96,Math.min(1,j*1.6)),lerp(60,210,Math.min(1,j*1.3)));
  x.globalAlpha=clamp(j*1.5);
  bentuk(x,bd,'#C8874A',()=>{x.fillStyle='#A96A34'; x.beginPath(); x.ellipse(40,40,90,210,0,0,7); x.fill();
    x.strokeStyle='rgba(255,235,200,.45)'; x.lineWidth=3; for(let i=0;i<26;i++){const y=-200+i*16; x.beginPath(); x.moveTo(-110,y+r()*10); x.quadraticCurveTo(0,y+20+r()*14,110,y+r()*10); x.stroke();}
    x.fillStyle='rgba(255,255,255,.35)'; x.beginPath(); x.ellipse(-40,-80,14,70,-.1,0,7); x.fill();},10);
  x.globalAlpha=1;
  if((k.intip||0)>.01){const ii=k.intip; x.save(); x.translate(0,-170+ (1-ii)*40);
    bentuk(x,elips(0,0,44,36),'#E9C98E',null,8);
    x.strokeStyle=TINTA; x.lineWidth=5; for(const s of [-1,1]){x.beginPath(); x.moveTo(s*16-9,-4); x.quadraticCurveTo(s*16,4,s*16+9,-4); x.stroke();}
    x.beginPath(); x.moveTo(-8,16); x.quadraticCurveTo(0,20,10,14); x.stroke(); x.restore();
    x.fillStyle='rgba(255,250,235,.95)'; x.beginPath(); x.ellipse(0,-150,92,30,0,0,Math.PI); x.fill();}
  KP.tx.needsUpdate=true; perbaruiPunggung(KP);
}
/* tenda: kabel tebal dari pusat, ditebalkan berulang (gerakan yang sama) */
const TENDA_K=12, TENDA_P=7, TENDA_C=10;
const TKAB=[]; {const r=rng(321); for(let c=0;c<TENDA_K;c++){const a=c/TENDA_K*Math.PI*2+(r()-.5)*.25, rr=5.2+r()*3; TKAB.push({a,rr});}}
const tendaUrut=[];
{ const p=[], r=rng(88);
  for(let j=0;j<TENDA_P;j++){
    for(let c=0;c<TENDA_K;c++){const k=TKAB[c], ox=-Math.sin(k.a)*(j-3)*.035, oy=Math.cos(k.a)*(j-3)*.035;
      p.push(Math.cos(k.a)*.3+ox,Math.sin(k.a)*.3+oy,0, Math.cos(k.a)*k.rr+ox,Math.sin(k.a)*k.rr+oy,0); tendaUrut.push(c);}
    for(let c=0;c<TENDA_C;c++){const a1=r()*7,a2=a1+1.5+r()*2,r1=.3+r()*1.3,r2=.3+r()*1.3; p.push(Math.cos(a1)*r1,Math.sin(a1)*r1,0,Math.cos(a2)*r2,Math.sin(a2)*r2,0); tendaUrut.push(-1);}
  }
  var tendaG=new THREE.BufferGeometry(); tendaG.setAttribute('position',new THREE.Float32BufferAttribute(p,3)); }
const TENDA=new THREE.LineSegments(tendaG,new THREE.LineBasicMaterial({color:new THREE.Color(2.8,2.6,2.2),transparent:true,opacity:.92,fog:false}));
JRG.add(TENDA); TENDA.geometry.setDrawRange(0,0);
/* hujan */
const HUJ_N=700, hujG=new THREE.BufferGeometry(), hujP=new Float32Array(HUJ_N*6), HUJ0=[];
{const r=rng(61); for(let i=0;i<HUJ_N;i++)HUJ0.push([(r()-.5)*40, r()*40, (r()-.5)*26+2, .7+r()*.6]);}
hujG.setAttribute('position',new THREE.BufferAttribute(hujP,3));
const HUJAN=new THREE.LineSegments(hujG,new THREE.LineBasicMaterial({color:new THREE.Color(1.1,1.25,1.6),transparent:true,opacity:0,fog:false,depthWrite:false}));
S.add(HUJAN);
function aturHujan(t,a){HUJAN.visible=a>0; HUJAN.material.opacity=.55*a; if(a<=0)return;
  HUJ0.forEach((d,i)=>{const y=HUB.y+22-((t*28*d[3]+d[1])%40); hujP.set([d[0]-.15,y,d[2], d[0]+.15,y-1.4*d[3],d[2]],i*6);}); hujG.attributes.position.needsUpdate=true;}
/* benang laba-laba yang turun (adegan 7) */
const benG=new THREE.BufferGeometry(); benG.setAttribute('position',new THREE.Float32BufferAttribute([0,0,0,0,1,0],3));
const BENANG=new THREE.LineSegments(benG,new THREE.LineBasicMaterial({color:new THREE.Color(2,1.9,1.6),transparent:true,opacity:.9,fog:false})); S.add(BENANG); BENANG.visible=false;
const TENDA_N=TENDA_P*(TENDA_K+TENDA_C);
function tendaProg(t){const W5=WAKTU.s5; return t<W5.mulai?0:Math.pow(seg(t,W5.bangun[0],W5.bangun[1]),1.7);}
function posLaba4(t){
  const W4=WAKTU.s4, W5=WAKTU.s5;
  if(t<W5.mulai) return {u:t<W4.potong[0]?1:1-seg(t,W4.potong[0],W4.potong[1]), x:HUB.x, y:HUB.y, jalan:0};
  if(t<WAKTU.s6.mulai){const pr=tendaProg(t)*TENDA_N, si=Math.min(TENDA_N-1,Math.floor(pr)), f=pr-si, c=tendaUrut[si];
    if(c<0||t>=W5.bangun[1]) return {u:0,x:HUB.x,y:HUB.y,jalan:t<W5.bangun[1]?1:0,f};
    const k=TKAB[c], d=Math.sin(Math.PI*f)*k.rr*.85; return {u:0,x:HUB.x+Math.cos(k.a)*d,y:HUB.y+Math.sin(k.a)*d,jalan:2.4,f};}
  return {u:0,x:HUB.x,y:HUB.y,jalan:0};
}
/* emoji laba-laba (flat, digambar sendiri) turun dari atas di benang */
function emojiLaba(c,t,a,d){
  if(t<a-.05) return;
  const tt=t-d, turun=E.in(seg(t,a,d));
  const yA=H*.7, y=t<d?lerp(-260,yA,turun):yA+70*Math.exp(-tt*4)*Math.cos(tt*10);
  const x=W/2+150, s=1.6, goy=t>d?Math.sin(t*14):0;
  c.save();
  c.strokeStyle='rgba(255,250,235,.95)'; c.lineWidth=4; c.beginPath(); c.moveTo(x,-10); c.lineTo(x,y-70*s); c.stroke();
  c.translate(x,y); c.scale(s,s); c.rotate(Math.sin(t*2.2)*.06);
  c.lineCap='round'; c.lineJoin='round';
  /* 8 kaki tertekuk */
  const KK=[[-.55,-1.0],[-.2,-.35],[.2,.35],[.55,1.0]];
  for(const sisi of [-1,1]) KK.forEach(([a0,b0],i)=>{const ang=a0+goy*.12*(i%2?1:-1);
    const p0=[sisi*30,-8+i*12], p1=[p0[0]+sisi*Math.cos(ang)*70, p0[1]+Math.sin(ang)*70-34], p2=[p1[0]+sisi*Math.cos(ang+b0*.25)*48, p1[1]+60];
    c.strokeStyle='#1F1F22'; c.lineWidth=12; c.beginPath(); c.moveTo(...p0); c.lineTo(...p1); c.lineTo(...p2); c.stroke();});
  /* perut & kepala bulat */
  const g=c.createRadialGradient(-22,-40,6,0,-10,80); g.addColorStop(0,'#5A5A60'); g.addColorStop(1,'#1F1F22');
  c.fillStyle=g; c.beginPath(); c.ellipse(0,-14,56,62,0,0,7); c.fill();
  c.fillStyle='#2A2A2E'; c.beginPath(); c.ellipse(0,52,34,30,0,0,7); c.fill();
  c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(-20,-44,14,22,-.5,0,7); c.fill();
  /* mata kecil */
  c.fillStyle='#fff'; [[-11,58],[11,58]].forEach(([ex,ey])=>{c.beginPath(); c.arc(ex,ey,7,0,7); c.fill();});
  c.fillStyle='#111'; [[-11,60],[11,60]].forEach(([ex,ey])=>{c.beginPath(); c.arc(ex,ey,3.5,0,7); c.fill();});
  c.restore();
}
/* ikon hati (gambar, bukan teks) */
function hati(c,t,a){const k=seg(t,a,a+1.0); if(k<=0||k>=1)return; const sk=E.back(seg(t,a,a+.3))*(1+.05*Math.sin(t*14)), al=1-sstep(.7,1,k);
  c.save(); c.translate(W/2,H*.62); c.scale(sk*1.6,sk*1.6); c.globalAlpha=al;
  const p=new Path2D('M 0 40 C -60 0 -90 -30 -70 -62 C -52 -90 -12 -84 0 -56 C 12 -84 52 -90 70 -62 C 90 -30 60 0 0 40 Z');
  c.fillStyle='#3A2516'; c.translate(5,8); c.fill(p); c.translate(-5,-8);
  c.fillStyle='#E8463A'; c.fill(p); c.lineWidth=9; c.strokeStyle='#3A2516'; c.lineJoin='round'; c.stroke(p);
  c.fillStyle='rgba(255,255,255,.7)'; c.beginPath(); c.ellipse(-42,-52,12,18,-.6,0,7); c.fill(); c.restore();}
/* ==== [8] KAMERA (tiap sudut = satu shot; transisi = potong ganti sudut) */
function posLaba(t){
  if(t>=WAKTU.s4.mulai) return posLaba4(t);
  if(t>=WAKTU.s3.mulai) return posLaba3(t);
  if(t>=WAKTU.s2.mulai) return {u:1, x:PUSAT.x, y:PUSAT.y};
  const u = .55 + .02*Math.min(t,5.9) + .004*Math.max(0,t-5.9);
  const p=spirTitik(u); return {u, x:PUSAT.x+p[0], y:PUSAT.y+p[1]};
}
const SHOT = [
  /* A: hook rendah menembus daun, dolly masuk, menghadap matahari */
  {a:0, b:WAKTU.potA, dari:o=>V3(o.x+7,o.y-10,24), ke:o=>V3(o.x+2.4,o.y-2.6,9.2), lihat:o=>V3(o.x,o.y+.2,0), fov:[42,36], tilt:.5},
  /* B: sudut samping kiri, laba-laba sibuk menenun */
  {a:WAKTU.potA, b:WAKTU.potB, dari:o=>V3(o.x-8.5,o.y+2.5,8.8), ke:o=>V3(o.x-6.8,o.y+1.4,7.6), lihat:o=>V3(o.x,o.y-.3,0), fov:[40,38], tilt:.45},
  /* C1: dari atas-kanan, dorong ke perut → larva + stik muncul */
  {a:WAKTU.potB, b:WAKTU.potC, dari:o=>V3(o.x+6,o.y+8.5,9.5), ke:o=>V3(o.x+2.6,o.y+3.4,5.6), lihat:o=>V3(o.x+.1,o.y+.8,0), fov:[38,34], tilt:.42},
  /* C2: close-up rendah ke larva & stik, laba-laba tersentak di belakang */
  {a:WAKTU.potC, b:WAKTU.s2.mulai, dari:o=>V3(o.x+2.6,o.y-1.6,5.6), ke:o=>V3(o.x+1.9,o.y-1.8,6.8), lihat:o=>V3(o.x+.05,o.y+.3,0), fov:[38,42], tilt:.5},
  /* ===== ADEGAN 2: kilas balik serangan */
  /* 2A: lebar, jaring utuh, tawon muncul dari arah matahari */
  {a:WAKTU.s2.mulai, b:WAKTU.s2.potA, dari:()=>V3(12,9,44), ke:()=>V3(8,12,32), lihat:()=>V3(-4,23,-6), fov:[46,42], tilt:.35},
  /* 2B: dari kiri, mengikuti tawon menyergap */
  {a:WAKTU.s2.potA, b:WAKTU.s2.potB, dari:()=>V3(-10,25,11), ke:()=>V3(-6.5,21.8,8), lihat:()=>posTawon(TT).p.lerp(HUB,.6), fov:[42,38], tilt:.45},
  /* 2C: dekat, rendah dari kanan: sengat & lumpuh */
  {a:WAKTU.s2.potB, b:WAKTU.s2.potC, dari:()=>V3(5.6,16.4,8.6), ke:()=>V3(4.2,17.4,7.0), lihat:()=>V3(.3,20.6,0), fov:[40,36], tilt:.5},
  /* 2D: dari atas-kiri ke perut: telur, lalu tawon pergi */
  {a:WAKTU.s2.potC, b:WAKTU.s3.mulai, dari:()=>V3(-5,27.5,8), ke:()=>V3(-3.4,25.6,6.4), lihat:()=>V3(.4,21.4,0), fov:[40,37], tilt:.45},
  /* ===== ADEGAN 3: hidup biasa, padahal disedot */
  {a:WAKTU.s3.mulai, b:WAKTU.s3.potA, dari:()=>V3(1.6,HUB.y-4.6,10.5), ke:()=>V3(1,HUB.y-3,8), lihat:()=>V3(0,HUB.y+.3,0), fov:[40,37], tilt:.45},
  {a:WAKTU.s3.potA, b:WAKTU.s3.potB, dari:()=>V3(12,HUB.y-1,10.5), ke:()=>V3(10,HUB.y-1.6,8.6), lihat:()=>V3(HUB.x+2.4,HUB.y-1.4,0), fov:[42,40], tilt:.4},
  {a:WAKTU.s3.potB, b:WAKTU.s3.potC, dari:()=>V3(-13,HUB.y+9,30), ke:()=>V3(-11,HUB.y+8,26), lihat:()=>V3(0,HUB.y-.5,0), fov:[44,42], tilt:.3},
  {a:WAKTU.s3.potC, b:WAKTU.s3.potD, dari:()=>V3(-3.2,HUB.y+6.8,6.4), ke:()=>V3(-2.3,HUB.y+5.2,4.9), lihat:()=>V3(HUB.x,HUB.y+.8,0), fov:[38,36], tilt:.45},
  {a:WAKTU.s3.potD, b:WAKTU.s4.mulai, dari:()=>V3(2.9,HUB.y-.2,4.8), ke:()=>V3(2.2,HUB.y+.1,3.95), lihat:()=>V3(HUB.x+.15,HUB.y+1.05,0), fov:[36,33], tilt:.5},
  /* ===== ADEGAN 4: malam terakhir */
  {a:WAKTU.s4.mulai, b:WAKTU.s4.potA, dari:()=>V3(3.3,HUB.y+.5,5.6), ke:()=>V3(2.5,HUB.y+.8,4.6), lihat:()=>V3(HUB.x+.05,HUB.y+.95,0), fov:[38,35], tilt:.5},
  {a:WAKTU.s4.potA, b:WAKTU.s5.mulai, dari:()=>V3(2,HUB.y-7,18), ke:()=>V3(1.4,HUB.y-5,14), lihat:()=>V3(0,HUB.y+.4,0), fov:[42,40], tilt:.35},
  /* ===== ADEGAN 5: tenda + hujan */
  {a:WAKTU.s5.mulai, b:WAKTU.s5.potA, dari:()=>V3(-5.5,HUB.y+1.8,14.5), ke:()=>V3(-4.5,HUB.y+1.2,12.5), lihat:()=>{const q=posLaba4(TT); return V3(lerp(HUB.x,q.x,.55),lerp(HUB.y,q.y,.55),0);}, fov:[42,42], tilt:.4},
  {a:WAKTU.s5.potA, b:WAKTU.s5.potB, dari:()=>V3(3,HUB.y+15,15), ke:()=>V3(2.5,HUB.y+13,12.5), lihat:()=>V3(0,HUB.y,0), fov:[42,42], tilt:.3},
  {a:WAKTU.s5.potB, b:WAKTU.s6.mulai, dari:()=>V3(-3,HUB.y-8.5,10.5), ke:()=>V3(-2.4,HUB.y-7,8.8), lihat:()=>V3(0,HUB.y+.6,0), fov:[42,40], tilt:.4},
  /* ===== ADEGAN 6: akhir & kepompong */
  {a:WAKTU.s6.mulai, b:WAKTU.s6.potA, dari:()=>V3(6.5,HUB.y+2,17), ke:()=>V3(5.2,HUB.y+1.5,14), lihat:()=>V3(0,HUB.y,0), fov:[42,40], tilt:.35},
  {a:WAKTU.s6.potA, b:WAKTU.s6.potB, dari:()=>V3(3.4,HUB.y-.6,6.6), ke:()=>V3(2.8,HUB.y-.3,5.6), lihat:()=>V3(0,HUB.y+.2,0), fov:[40,38], tilt:.45},
  {a:WAKTU.s6.potB, b:WAKTU.s7.mulai, dari:()=>V3(1.6,HUB.y-.6,5.4), ke:()=>V3(7,HUB.y+3,21), lihat:()=>V3(0,HUB.y-.3,0), fov:[38,44], tilt:.35},
  /* ===== ADEGAN 7: ajakan like */
  {a:WAKTU.s7.mulai, b:99, dari:()=>V3(0,HUB.y-1.4,10), ke:()=>V3(0,HUB.y-1.2,9.2), lihat:()=>V3(0,HUB.y-.6,0), fov:[40,40], tilt:.25}
];
let TT=0;
function kamera(t){
  TT=t;
  const sh=SHOT.find(s=>t>=s.a&&t<s.b)||SHOT[SHOT.length-1];
  const k=E.io(seg(t,sh.a,sh.b===99?WAKTU.dur:sh.b));
  const o=posLaba(t);
  const pos=sh.dari(o).lerp(sh.ke(o),k); const at=sh.lihat(o);
  /* punch kecil saat masuk sudut baru */
  const pc=1-E.out(seg(t,sh.a,sh.a+.35)); pos.sub(at).multiplyScalar(1+pc*.08).add(at);
  pos.x+=nz(t*.9,1)*.12; pos.y+=nz(t*.8,2)*.12; at.x+=nz(t*.7,3)*.05; at.y+=nz(t*.75,4)*.05;
  if(t>WAKTU.s7.darat){const d=Math.exp(-(t-WAKTU.s7.darat)*6); pos.x+=Math.sin(t*70)*.07*d; pos.y+=Math.cos(t*63)*.07*d;}
  CAM.position.copy(pos); CAM.up.set(Math.sin(nz(t*.4,5)*.02),1,0); CAM.lookAt(at);
  CAM.fov=lerp(sh.fov[0],sh.fov[1],k); CAM.updateProjectionMatrix();
  return {sh,k};
}

/* ==== [9] TEKS (2D) */
function label(c, t, x0, y0, muncul, teks){
  const k=E.out(seg(t,muncul,muncul+.45)); if(k<=0) return;
  const kiri=(x0-AMAN.kiri)>(AMAN.kanan-x0), sx=kiri?-1:1;
  c.save(); c.font='76px Gloock, Georgia, serif'; const lebar=c.measureText(teks).width+20;
  const ty=clamp(y0+330,AMAN.atas+120,AMAN.bawah-110), sudutX=kiri?Math.max(x0-150,AMAN.kiri+lebar):Math.min(x0+150,AMAN.kanan-lebar);
  const ujungX=kiri?Math.max(AMAN.kiri,sudutX-lebar):Math.min(AMAN.kanan,sudutX+lebar);
  c.lineCap='round';
  const g=c.createRadialGradient(x0,y0,0,x0,y0,40); g.addColorStop(0,'rgba(255,226,160,.95)'); g.addColorStop(1,'rgba(255,226,160,0)');
  c.fillStyle=g; c.beginPath(); c.arc(x0,y0,40*k,0,7); c.fill(); c.fillStyle='#FFF4DA'; c.beginPath(); c.arc(x0,y0,11*k,0,7); c.fill();
  c.strokeStyle='rgba(255,244,218,.95)'; c.lineWidth=5; c.shadowColor='rgba(0,0,0,.55)'; c.shadowBlur=12;
  const L1=Math.min(1,k*2), L2=clamp(k*2-1);
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(lerp(x0,sudutX,L1),lerp(y0,ty,L1)); if(L2>0)c.lineTo(lerp(sudutX,ujungX,L2),ty); c.stroke();
  const kt=E.out(seg(t,muncul+.25,muncul+.75)); c.globalAlpha=kt;
  c.letterSpacing=lerp(12,2,kt)+'px'; c.textBaseline='top'; c.textAlign=kiri?'right':'left';
  c.shadowColor='rgba(8,18,12,.9)'; c.shadowBlur=26; c.fillStyle='#FFF4DA'; c.fillText(teks,kiri?sudutX-10:sudutX+10,ty+16);
  c.letterSpacing='0px'; c.restore();
}
function bunyi(c,t,a,teks,x,y,uk,rot){
  const k=seg(t,a,a+.7); if(k<=0||k>=1) return;
  const sk=E.back(seg(t,a,a+.18))*(1+.04*Math.sin(t*30)), al=1-sstep(.55,1,k);
  c.save(); c.translate(x,y-k*30); c.rotate(rot); c.scale(sk,sk); c.globalAlpha=al;
  c.font=`700 ${uk}px Fredoka, system-ui, sans-serif`; c.textAlign='center'; c.textBaseline='middle'; c.lineJoin='round';
  c.fillStyle='#3A2516'; c.fillText(teks,6,12);
  c.lineWidth=uk*.11; c.strokeStyle='#3A2516'; c.strokeText(teks,0,0);
  c.fillStyle='#FFC94D'; c.fillText(teks,0,0);
  c.restore();
}
function keLayar(v){const p=v.clone().project(CAM); return [(p.x+1)/2*W,(1-p.y)/2*H,p.z];}

/* grain */
const GRAIN=[0,1,2,3].map(i=>{const c=kanvas(256,256),x=c.getContext('2d'),d=x.createImageData(256,256),r=rng(900+i);
  for(let j=0;j<d.data.length;j+=4){const v=r()*255;d.data[j]=d.data[j+1]=d.data[j+2]=v;d.data[j+3]=255;} x.putImageData(d,0,0); return c;});

/* ==== [10] SCENE */
const OUT = document.getElementById('kanvas'); OUT.width=W; OUT.height=H; const OX = OUT.getContext('2d');
function frame(t){
  t=clamp(t,0,WAKTU.dur);
  const {sh}=kamera(t);
  const o=posLaba(t);
  /* status tokoh */
  const W2=WAKTU.s2, W3=WAKTU.s3, adegan2=t>=W2.mulai, adegan3=t>=W3.mulai, adegan4=t>=WAKTU.s4.mulai;
  LV2.visible=false; KP.g.visible=false; BENANG.visible=false; LB.g.visible=true; aturHujan(t,0); TENDA.geometry.setDrawRange(0,0);
  let tweng=0;
  LL.g.visible=false;
  LV.g.scale.setScalar(.82); LV.g.position.set(.08,1.05+Math.sin(t*4.2)*.02,.16); setSuasana(0);
  if(!adegan2){
    const tekanIdx=WAKTU.tekan.findIndex(a=>t>=a&&t<a+.24);
    const lastTekan=WAKTU.tekan.filter(a=>t>=a).pop();
    const pulsa=lastTekan!==undefined?Math.exp(-(t-lastTekan)*7):0;
    const dikendali=t>=WAKTU.tekan[0];
    const jalan=dikendali?0:1;
    const nT=WAKTU.tekan.filter(a=>t>=a).length;
    const sentak=dikendali?[Math.sin(nT*2.1)*pulsa+.35*Math.sin(t*3), Math.cos(nT*1.7)*pulsa]:[0,0];
    gambarLabaLaba(t,{jalan,sentak});
    const stik=E.back(seg(t,WAKTU.stikMuncul,WAKTU.stikMuncul+.4));
    gambarLarva(t,{stik,tekan:pulsa,tombol:tekanIdx>=0?tekanIdx%4:-1,sinyal:pulsa*.95,
      kedip:t>WAKTU.tawon&&t<WAKTU.tawon+.4?1:0,senyum:dikendali?1:0});
    tweng=pulsa*.22*Math.sin(t*60);
    LB.g.position.set(o.x+Math.sin(t*9)*.04*jalan, o.y+tweng+Math.sin(t*14)*.05*jalan, PUSAT.z+.12);
    LB.g.rotation.z=Math.sin(t*1.3)*.04+(dikendali?sentak[0]*.08:0);
    LV.g.visible=true; TW.g.visible=false;
  } else if(!adegan3) {
    /* adegan 2: diam di pusat -> diserang -> berontak -> disengat -> lumpuh -> diberi telur */
    const tw=posTawon(t);
    const berontak=t>=W2.serang&&t<W2.sengat?1-seg(t,W2.sengat-.4,W2.sengat):0;
    const kejut=Math.exp(-Math.max(0,t-W2.serang)*6)*(t>=W2.serang?1:0)+Math.exp(-Math.max(0,t-W2.sengat)*8)*(t>=W2.sengat?.8:0);
    const lumpuh=E.io(seg(t,W2.lumpuh[0],W2.lumpuh[1]));
    gambarLabaLaba(t,{jalan:berontak*1.6, sentak:[Math.sin(t*23)*berontak*.6+kejut*.5, Math.cos(t*19)*berontak*.5], lumpuh,
      telur:E.back(seg(t,W2.telur,W2.telur+.3))});
    tweng=kejut*.3*Math.sin(t*55)+berontak*.05*Math.sin(t*31);
    LB.g.position.set(HUB.x, HUB.y+tweng+(1-lumpuh)*Math.sin(t*1.5)*.03, HUB.z);
    LB.g.rotation.z=Math.sin(t*1.1)*.03*(1-lumpuh)+berontak*Math.sin(t*17)*.06+lumpuh*.05;
    LV.g.visible=false;
    TW.g.visible=tw.vis;
    if(tw.vis){gambarTawon(t,{terbang:tw.terbang, tekuk:tw.tekuk, genggam:tw.genggam||0, berontak:tw.berontak||0});
      TW.g.position.copy(tw.p); TW.g.rotation.z=tw.terbang?Math.sin(t*3)*.08-.05:-.02+berontak*Math.sin(t*15)*.04;}
  } else if(!adegan4) {
    /* adegan 3 */
    TW.g.visible=false;
    const bangun=1-E.io(seg(t,W3.bangun[0],W3.bangun[1]));
    const regang=t>W3.bangun[1]&&t<W3.bangun[1]+.6?Math.sin((t-W3.bangun[1])*16)*(1-seg(t,W3.bangun[1],W3.bangun[1]+.6)):0;
    /* malam-siang 2 putaran selama time-lapse */
    const kTL=seg(t,W3.potB,W3.potC); setSuasana(t>=W3.potB&&t<W3.potC?.5-.5*Math.cos(kTL*Math.PI*4):0);
    /* larva tumbuh: menetas -> gendut */
    const tumbuh=t<W3.tetas?0:(t<W3.potB?.2:(t<W3.potC?lerp(.2,.85,kTL):lerp(.85,1,seg(t,W3.potC,29.6))));
    const fase=W3.sedot.reduce((m,a)=>t>=a?Math.exp(-(t-a)*2.2):m,0);
    const mangsaS=t>=W3.potC?1:0;
    gambarLabaLaba(t,{jalan:o.jalan||0, sentak:[regang*.5,regang*.3], lumpuh:bangun, telur:t<W3.tetas?1-E.in(seg(t,W3.tetas-.25,W3.tetas)):0, mangsa:mangsaS, kurus:t>=W3.potD?seg(t,W3.potD,29.6):0});
    LV.g.visible=tumbuh>0;
    const sedotan=t>=W3.potD?E.back(seg(t,W3.potD+.2,W3.potD+.6)):0;
    gambarLarva(t,{stik:0, sedotan, aliran:t>=W3.sedot[0]?1:0, pipi:fase, senyum:1, kedip:0});
    const sk=lerp(.22,.82,tumbuh)*(1+fase*.06); LV.g.scale.setScalar(sk);
    LV.g.position.set(lerp(.06,.08,tumbuh), lerp(.5,1.05,tumbuh)+Math.sin(t*4.2)*.02, .16);
    LB.g.position.set(o.x+Math.sin(t*9)*.04*(o.jalan||0), o.y+Math.sin(t*14)*.05*(o.jalan||0), PUSAT.z+.12);
    LB.g.rotation.z=Math.sin(t*1.2)*.03+regang*.05;
    /* lalat: terbang masuk, kena jaring, dibungkus */
    if(t>=W3.potA-.05&&t<W3.potB){
      LL.g.visible=true; const kTb=E.out(seg(t,W3.potA-.05,W3.lalatKena));
      const p=V3(lerp(HUB.x+13,LALAT_DI.x,kTb), lerp(HUB.y+2.5,LALAT_DI.y,kTb)+Math.sin(t*25)*.08*(1-kTb), lerp(4,LALAT_DI.z,kTb));
      const kena=t>=W3.lalatKena; LL.g.position.copy(p);
      gambarLalat(t,{terbang:!kena, ronta:kena?1-seg(t,W3.bungkus[0],W3.bungkus[1]):0, bungkus:E.io(seg(t,W3.bungkus[0],W3.bungkus[1])), rot:kena?.5+Math.sin(t*20)*.1*(1-seg(t,W3.bungkus[0],W3.bungkus[1])):.9});
      if(kena) tweng=Math.exp(-(t-W3.lalatKena)*7)*.2*Math.sin(t*50);
    }
  } else {
    /* ===== adegan 4-7 */
    const W4=WAKTU.s4, W5=WAKTU.s5, W6=WAKTU.s6, W7=WAKTU.s7;
    TW.g.visible=false;
    const malam = t<W6.fajar[0]?.82:(t<W7.mulai?lerp(.82,0,E.io(seg(t,W6.fajar[0],W6.fajar[1]))):0);
    setSuasana(malam);
    TENDA.geometry.setDrawRange(0, Math.floor(tendaProg(t)*TENDA_N)*2);
    /* hujan */
    const aH=t<W5.hujan[0]?0:Math.min(seg(t,W5.hujan[0],W5.hujan[0]+.4),1-seg(t,W5.hujan[1]-.6,W5.hujan[1])); aturHujan(t,aH);
    /* tombol stik: adegan 4 jadwal, adegan 5 tiap ruas tenda */
    let pulsa=0, tombol=-1;
    if(t<W5.mulai){const lt=W4.tekan.filter(a=>t>=a).pop(); if(lt!==undefined){pulsa=Math.exp(-(t-lt)*7); if(t<lt+.24)tombol=W4.tekan.indexOf(lt)%4;}}
    else if(t<W5.bangun[1]){const f=o.f||0; pulsa=Math.max(0,1-f*4); if(f<.25)tombol=0;}
    const stik = t<W4.stik?0:(t<W6.potA?E.back(seg(t,W4.stik,W4.stik+.4)):1-seg(t,W6.potA,W6.potA+.3));
    const kimia = t<W5.mulai?sstep(W4.kimia[0],W4.kimia[0]+.3,t)*(.6+.4*Math.sin(t*9))*(1-seg(t,W4.kimia[1],W4.kimia[1]+1.2)*.7):0;
    if(t<W7.mulai){
      const jatuh=E.in(seg(t,W6.jatuh[0],W6.jatuh[1]));
      const kurus=t<W6.mulai?1:lerp(1,3,seg(t,W6.kurus[0],W6.kurus[1]));
      const pucat=seg(t,W6.kurus[0],W6.jatuh[0]);
      const robot=(t>=W4.potA&&t<W5.bangun[1])?1:0;
      gambarLabaLaba(t,{jalan:(o.jalan||0)*(1-pucat), sentak:[pulsa*.7*robot, -pulsa*.5*robot], kimia, kurus, pucat, lumpuh:pucat});
      LB.g.position.set(o.x+Math.sin(t*9)*.04*(o.jalan||0), o.y+Math.sin(t*14)*.04*(o.jalan||0)-jatuh*14, PUSAT.z+.12);
      LB.g.rotation.z=robot*pulsa*.06*Math.sin(t*40)+jatuh*2.4;
      LB.g.visible=jatuh<1;
      /* larva */
      const sedotan=(t>=W6.potA&&t<W6.jatuh[0]+.2)?E.back(seg(t,W6.potA,W6.potA+.3)):0;
      const fase=t>=W6.potA?Math.max(0,Math.sin((t-W6.potA)*7)):0;
      const tL={stik, tekan:pulsa, tombol, sinyal:pulsa*.9, senyum:1, kedip:t>W6.jatuh[1]&&t<W6.jatuh[1]+.35?1:0,
        suntik:t<W5.mulai?(1-seg(t,W4.kimia[1]-.2,W4.kimia[1]+.2))*sstep(W4.suntik-.3,W4.suntik,t):0, dorong:E.io(seg(t,W4.dorong[0],W4.dorong[1])),
        payung:t>=W5.payung?E.back(seg(t,W5.payung,W5.payung+.4))*(1-seg(t,W6.potA-.3,W6.potA)):0,
        sedotan, aliran:sedotan>0?1.6:0, pipi:sedotan>0?fase:0};
      gambarLarva(t,tL);
      const skL=.82*(1+seg(t,W6.potA,W6.jatuh[0])*.15);
      if(t<W6.jatuh[0]){LV.g.visible=true; LV.g.scale.setScalar(skL); LV.g.position.set(.08,1.05+Math.sin(t*4.2)*.02,.16);}
      else { LV.g.visible=false; LV2.visible=t<W6.kepompong[1];
        const ke=E.io(seg(t,W6.keKepompong[0],W6.keKepompong[1]));
        LV2.position.set(HUB.x+lerp(.08,0,ke), lerp(HUB.y+1.05,HUB.y+.15,ke), .3); LV2.rotation.z=lerp(-.08,Math.PI/2,ke); LV2.scale.setScalar(skL*lerp(1,.85,ke)); }
      /* kepompong */
      if(t>=W6.kepompong[0]){KP.g.visible=true; KP.g.position.set(HUB.x,HUB.y+.15+Math.sin(t*1.3)*.02,.36); KP.g.rotation.z=Math.sin(t*1.1)*.04;
        gambarKepompong(t,{jadi:E.io(seg(t,W6.kepompong[0],W6.kepompong[1])), intip:t>W6.kepompong[1]+.6?E.back(seg(t,W6.kepompong[1]+.6,W6.kepompong[1]+1)):0});}
      tweng=robot*pulsa*.12*Math.sin(t*55);
    } else {
      /* adegan 7: laba-laba baru meluncur ke "layar" */
      LV.g.visible=false;
      KP.g.visible=true; KP.g.position.set(HUB.x,HUB.y+.15+Math.sin(t*1.3)*.02,.36); gambarKepompong(t,{jadi:1,intip:1});
      /* laba-laba 3D disembunyikan: yang muncul hanya emoji (digambar 2D di atas layar) */
      LB.g.visible=false; BENANG.visible=false;
    }
  }
  LV.g.rotation.z=-.08+Math.sin(t*2.3)*.03;
  JRG.position.z=PUSAT.z+tweng*.6; JRG.scale.setScalar(1+tweng*.01);
  SPIRAL.geometry.setDrawRange(0, Math.floor(o.u*SPIR.n)*2);
  /* dunia hidup */
  DAUN.forEach(d=>{d.m.rotation.x=d.rx+nz(t*.6,d.b)*.05*d.goyang; d.m.rotation.z=d.rz+nz(t*.5,d.b+40)*.04*d.goyang;});
  KABUT.forEach(k=>{k.sp.position.x=k.x0+t*k.v;});
  DEBU0.forEach((d,i)=>{debuP[i*3]=d[0]+nz(t*.3,i)*1.5+t*.25; debuP[i*3+1]=d[1]+((t*.35*(.4+d[3]))%6)-3+nz(t*.2,i+9); debuP[i*3+2]=d[2];});
  debuG.attributes.position.needsUpdate=true;
  /* render 3D → pasca */
  REN.setRenderTarget(RT); REN.render(S,CAM);
  const ms=CAM.position.clone().add(MATAHARI.clone().multiplyScalar(500)); const sp=keLayar(ms);
  const vis=sp[2]<1?clamp(1-Math.hypot(sp[0]/W-.5,sp[1]/H-.5)*.9):0;
  const fy=1-(keLayar(V3(o.x,o.y,0))[1]/H);
  pasca(new THREE.Vector2(sp[0]/W,1-sp[1]/H), vis, sh.tilt, fy, 0);
  OX.setTransform(1,0,0,1,0,0); OX.globalAlpha=1; OX.drawImage(REN.domElement,0,0,W,H);
  /* label larva (kata "larva") */
  /* tanpa teks di layar (permintaan user): label & onomatope dimatikan */
  if(t>=WAKTU.s7.mulai){ hati(OX,t,WAKTU.s7.hati); emojiLaba(OX,t,WAKTU.s7.turun,WAKTU.s7.darat); }
  /* grain */
  OX.globalAlpha=.06; OX.globalCompositeOperation='overlay';
  const gi=GRAIN[Math.floor(t*60)%4]; for(let y=0;y<H;y+=256)for(let x=0;x<W;x+=256)OX.drawImage(gi,x,y);
  OX.globalAlpha=1; OX.globalCompositeOperation='source-over';
}
LB.g.updateMatrixWorld(true);

const SCENE = {dur:WAKTU.dur, frame, kata:KATA};
window.SCENE = SCENE; window.__frame = t=>{frame(t); return true;};
