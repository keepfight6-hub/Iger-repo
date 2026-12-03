/* ==== [1] PERKAKAS INTI */
const W=1080,H=1920;
const lerp=(a,b,k)=>a+(b-a)*k, clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const seg=(t,a,b)=>clamp((t-a)/(b-a));
const sstep=(a,b,t)=>{const k=seg(t,a,b);return k*k*(3-2*k);};
const E={in:k=>k*k*k,out:k=>1-(1-k)**3,io:k=>k<.5?4*k*k*k:1-((-2*k+2)**3)/2,
  s:k=>k*k*k*(k*(k*6-15)+10),back:k=>{const c=1.9;return 1+(c+1)*((k-1)**3)+c*((k-1)**2);}};
const hash=n=>{n=Math.sin(n*127.1+311.7)*43758.5453;return n-Math.floor(n);};
const rng=s=>()=>((s=(s*1664525+1013904223)>>>0)/4294967296);
const nz=(t,b=0)=>{const i=Math.floor(t),f=t-i,u=f*f*(3-2*f);return lerp(hash(i+b*57)*2-1,hash(i+1+b*57)*2-1,u);};
const kanvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
const C=h=>new THREE.Color(h).convertSRGBToLinear();
const V=(a,b,c)=>new THREE.Vector3(a,b,c);
const pegas=k=>k<=0?0:k>=1?1:1-Math.exp(-6*k)*Math.cos(11*k);
const denyut=(t,a,d=.35)=>Math.max(0,1-Math.abs(t-a)/d);

/* ==== [2] PALET */
const PAL={langitAtas:'#5D86B8',langitTengah:'#C9A3A0',horizon:'#F6B47A',bawahHorizon:'#E39A6A',
  matahari:'#FFD9A0',kabut:'#E8B488',tanah:'#A8583A',rumput:'#C9A25A',
  garis:'#3A2516',kulit:'#F4B9A7',kulitG:'#DE8E84',kulitT:'#FAD3C4',rim:'#FFE0A8',kuning:'#FFC94D',pink:'#F7A8BE'};
const SUN=new THREE.Vector3(-.62,.2,-.76).normalize();

/* ==== [3] RENDERER & PASCA-PROSES */
const REN=new THREE.WebGLRenderer({antialias:false,preserveDrawingBuffer:true});
REN.setPixelRatio(1);REN.setSize(W,H,false);
REN.shadowMap.enabled=true;REN.shadowMap.type=THREE.PCFSoftShadowMap;
REN.outputEncoding=THREE.LinearEncoding;REN.toneMapping=THREE.NoToneMapping;
const HF={type:THREE.HalfFloatType,format:THREE.RGBAFormat,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter};
const RT=new THREE.WebGLMultisampleRenderTarget(W,H,HF);RT.samples=4;
const q4a=new THREE.WebGLRenderTarget(W/4,H/4,HF),q4b=new THREE.WebGLRenderTarget(W/4,H/4,HF);
const q8a=new THREE.WebGLRenderTarget(W/8,H/8,HF),q8b=new THREE.WebGLRenderTarget(W/8,H/8,HF);
const PS=new THREE.Scene(),PC=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
const quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2));PS.add(quad);
const VS='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const mCopy=new THREE.ShaderMaterial({uniforms:{t:{value:null}},vertexShader:VS,
  fragmentShader:'uniform sampler2D t;varying vec2 vUv;void main(){gl_FragColor=texture2D(t,vUv);}'});
const mBlur=new THREE.ShaderMaterial({uniforms:{t:{value:null},d:{value:new THREE.Vector2()}},vertexShader:VS,
  fragmentShader:`uniform sampler2D t;uniform vec2 d;varying vec2 vUv;void main(){
  vec4 c=texture2D(t,vUv)*.227;c+=(texture2D(t,vUv+d*1.385)+texture2D(t,vUv-d*1.385))*.316;
  c+=(texture2D(t,vUv+d*3.231)+texture2D(t,vUv-d*3.231))*.070;gl_FragColor=c;}`});
const mFinal=new THREE.ShaderMaterial({uniforms:{tS:{value:null},tQ:{value:null},tE:{value:null},
  sun:{value:new THREE.Vector2(.2,.5)},sunVis:{value:1},seed:{value:0},expo:{value:1.05},tilt:{value:.5},
  tintB:{value:new THREE.Vector3(-.02,.03,.05)},tintH:{value:new THREE.Vector3(.05,.015,-.04)},rayCol:{value:new THREE.Vector3(1,.72,.42)},flash:{value:0}},vertexShader:VS,
  fragmentShader:`uniform sampler2D tS,tQ,tE;uniform vec2 sun;uniform float sunVis,seed,expo,tilt,flash;uniform vec3 tintB,tintH,rayCol;varying vec2 vUv;
  vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+seed)*43758.5453);}
  void main(){
    vec2 dc=(vUv-.5);float ab=.0005*length(dc)*2.;
    vec3 c=vec3(texture2D(tS,vUv+dc*ab).r,texture2D(tS,vUv).g,texture2D(tS,vUv-dc*ab).b);
    vec3 q=texture2D(tQ,vUv).rgb;vec3 e=texture2D(tE,vUv).rgb;
    float ts=smoothstep(.55,.98,abs(vUv.y-.46)*2.)*tilt;c=mix(c,q,ts);
    c+=max(q-.85,0.)*.55+max(e-.7,0.)*.8;
    vec2 st=(vUv-sun)/28.;vec2 p=vUv;float g=0.;float w=1.;
    for(int i=0;i<28;i++){p-=st;vec3 s=texture2D(tE,p).rgb;g+=max(dot(s,vec3(.33))-.9,0.)*w;w*=.95;}
    c+=rayCol*g*.05*sunVis;
    c*=expo;c=aces(c);c=pow(c,vec3(1./2.2));
    float l=dot(c,vec3(.299,.587,.114));
    c+=mix(tintB,tintH,smoothstep(.15,.75,l))*.9;
    float v=smoothstep(.95,.25,length(dc*vec2(1.,1.25)));c*=mix(.58,1.,v);
    c+=(h(vUv*vec2(1080.,1920.))-.5)*.07;
    c=mix(c,vec3(1.,.97,.9),flash);
    gl_FragColor=vec4(c,1.);}`});
function pass(mat,target){quad.material=mat;REN.setRenderTarget(target);REN.render(PS,PC);}
function blur(src,a,b,w,h,r){mCopy.uniforms.t.value=src;pass(mCopy,a);
  for(let i=0;i<r;i++){mBlur.uniforms.t.value=a.texture;mBlur.uniforms.d.value.set(1/w,0);pass(mBlur,b);
  mBlur.uniforms.t.value=b.texture;mBlur.uniforms.d.value.set(0,1/h);pass(mBlur,a);}}

/* ==== [4] SCENE, KAMERA, CAHAYA BERSAMA */
const S=new THREE.Scene();
S.fog=new THREE.FogExp2(C(PAL.kabut),.018);
const CAM=new THREE.PerspectiveCamera(42,W/H,.03,900);
const KEY=new THREE.DirectionalLight(C('#FFC58A'),3.9);
KEY.castShadow=true;KEY.shadow.mapSize.set(2048,2048);
{const sc=KEY.shadow.camera;sc.left=-5;sc.right=5;sc.top=5;sc.bottom=-5;sc.near=1;sc.far=80;}
KEY.shadow.bias=-.0006;KEY.shadow.radius=3;S.add(KEY);S.add(KEY.target);
const HEMI=new THREE.HemisphereLight(C('#9DB8D8'),C('#9A5E3A'),.5);S.add(HEMI);
const FILL=new THREE.DirectionalLight(C('#7FA6D9'),.55);S.add(FILL);S.add(FILL.target);
/* atur cahaya per lokasi: pusat lokasi + arah datang cahaya kunci */
function aturCahaya(o){KEY.color.copy(C(o.warna));KEY.intensity=o.kuat;KEY.target.position.copy(o.pusat);
  KEY.position.copy(o.pusat).addScaledVector(o.arah,30);
  HEMI.color.copy(C(o.hLangit));HEMI.groundColor.copy(C(o.hTanah));HEMI.intensity=o.hKuat;
  FILL.color.copy(C(o.fWarna||'#7FA6D9'));FILL.intensity=o.fKuat??.55;FILL.target.position.copy(o.pusat);FILL.position.copy(o.pusat).add(V(4,3,6));
  S.fog.color.copy(C(o.kabut));S.fog.density=o.kabutPadat;}

/* ==== [5] TEKSTUR KANVAS */
function texTanah(dasar=PAL.tanah,benih=7){const c=kanvas(1024,1024),x=c.getContext('2d'),r=rng(benih);
  x.fillStyle=dasar;x.fillRect(0,0,1024,1024);
  for(let i=0;i<9000;i++){const a=r();x.fillStyle=a<.4?'#94492E':a<.75?'#B8693F':a<.9?'#7E3E28':'#D08A5C';
    x.globalAlpha=.25+r()*.4;const s=1+r()*4;x.fillRect(r()*1024,r()*1024,s,s);}
  x.globalAlpha=.35;for(let i=0;i<500;i++){x.fillStyle=r()<.5?'#5E2E1E':'#E3A77A';x.beginPath();x.arc(r()*1024,r()*1024,1+r()*3.5,0,7);x.fill();}
  x.globalAlpha=1;const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t;}
function texGumpal(){const c=kanvas(256,256),x=c.getContext('2d');
  const g=x.createRadialGradient(128,140,10,128,140,124);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(.5,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,0)');
  x.fillStyle=g;x.fillRect(0,0,256,256);return new THREE.CanvasTexture(c);}
function texCahaya(){const c=kanvas(128,512),x=c.getContext('2d');const g=x.createLinearGradient(0,0,0,512);
  g.addColorStop(0,'rgba(255,230,180,.9)');g.addColorStop(1,'rgba(255,200,140,0)');x.fillStyle=g;x.fillRect(0,0,128,512);
  const h=x.createLinearGradient(0,0,128,0);h.addColorStop(0,'rgba(0,0,0,1)');h.addColorStop(.3,'rgba(0,0,0,0)');h.addColorStop(.7,'rgba(0,0,0,0)');h.addColorStop(1,'rgba(0,0,0,1)');
  x.globalCompositeOperation='destination-out';x.fillStyle=h;x.fillRect(0,0,128,512);return new THREE.CanvasTexture(c);}
function texGelembung(){const c=kanvas(128,128),x=c.getContext('2d');
  x.fillStyle='rgba(175,228,250,.55)';x.beginPath();x.arc(64,64,54,0,7);x.fill();x.lineWidth=7;x.strokeStyle='#3A2516';x.stroke();
  x.fillStyle='rgba(255,255,255,.95)';x.beginPath();x.ellipse(44,42,14,8,-.6,0,7);x.fill();
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t;}
const TEX_GELEMBUNG=texGelembung();

/* ==== [6] PAPAN KERTAS (tokoh/properti 2D di dunia 3D) */
function papan(w,h,res){const cv=kanvas(res,Math.round(res*h/w));const tx=new THREE.CanvasTexture(cv);tx.encoding=THREE.sRGBEncoding;tx.anisotropy=8;
  const grp=new THREE.Group();
  const mat=new THREE.MeshBasicMaterial({map:tx,transparent:true,alphaTest:.5,toneMapped:false});
  const geo=new THREE.PlaneGeometry(w,h);geo.translate(0,h/2,0);
  const m=new THREE.Mesh(geo,mat);m.castShadow=true;
  m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:tx,alphaTest:.5,side:THREE.DoubleSide});
  const back=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:tx,transparent:true,alphaTest:.5,color:C('#CDB79A'),side:THREE.BackSide}));back.position.z=-.012;
  grp.add(m);grp.add(back);return {grp,cv,x:cv.getContext('2d'),tx,mesh:m,mat,w};}
/* aktor: akar (posisi + menghadap kamera di sumbu Y) → miring (sumbu Z, untuk tumbang/rebahan) → papan */
function aktor(p){const akar=new THREE.Group(),miring=new THREE.Group();akar.add(miring);miring.add(p.grp);S.add(akar);return {akar,miring,p};}
function hadapKamera(a){a.akar.rotation.set(0,Math.atan2(CAM.position.x-a.akar.position.x,CAM.position.z-a.akar.position.z),0);}

/* kuas cel: garis luar gabungan, isi dasar, bayangan cel kanan-bawah bertepi keras, rim hangat kiri-atas */
function cel(x,P,o){x.save();x.lineWidth=(o.lw||10)*2;x.lineJoin='round';x.strokeStyle=PAL.garis;x.stroke(P);x.fillStyle=o.base;x.fill(P);x.restore();
  if(o.shade){x.save();x.clip(P);x.fillStyle=o.shade;x.fill(P);x.translate(-(o.sx||22),-(o.sy||16));x.fillStyle=o.base;x.fill(P);x.restore();}
  if(o.rim!==false){x.save();x.clip(P);const b=o.bb||[0,0,1024,1024];const g=x.createLinearGradient(b[0],b[1],b[0]+(b[2]-b[0])*.55,b[1]+(b[3]-b[1])*.4);
    g.addColorStop(0,o.rimC||'rgba(255,226,170,.95)');g.addColorStop(1,'rgba(255,226,170,0)');x.strokeStyle=g;x.lineWidth=o.rw||14;x.translate(6,5);x.stroke(P);x.restore();}}
const elip=(cx,cy,rx,ry,r=0)=>{const P=new Path2D();P.ellipse(cx,cy,rx,ry,r,0,Math.PI*2);return P;};
const kotakB=(x0,y0,w,h,r)=>{const P=new Path2D();P.roundRect(x0,y0,w,h,r);return P;};
function tungkai(x,pts,w,warna){x.save();x.lineCap='round';x.lineJoin='round';x.strokeStyle=PAL.garis;x.lineWidth=w+20;
  x.beginPath();x.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)x.lineTo(...pts[i]);x.stroke();x.strokeStyle=warna;x.lineWidth=w;x.stroke();x.restore();}
function mata(x,cx,cy,o){x.save();x.lineCap='round';x.strokeStyle=PAL.garis;
  if(o.x){x.lineWidth=8;const s=o.kiri?1:-1;x.beginPath();x.moveTo(cx-14*s,cy-14);x.lineTo(cx+12*s,cy);x.lineTo(cx-14*s,cy+14);x.stroke();x.restore();return;}
  if(o.tutup>.6){x.lineWidth=7;x.beginPath();x.moveTo(cx-18,cy+2);x.quadraticCurveTo(cx,cy+(o.lengkung||0),cx+18,cy+2);x.stroke();x.restore();return;}
  const r=o.r||19;x.fillStyle='#FFFDF6';x.beginPath();x.ellipse(cx,cy,r,r*(1-(o.tutup||0)),0,0,7);x.fill();x.lineWidth=6;x.stroke();
  x.save();x.beginPath();x.ellipse(cx,cy,r,r*(1-(o.tutup||0)),0,0,7);x.clip();
  x.fillStyle='#1E130C';x.beginPath();x.arc(cx+(o.lx||0)*r*.45,cy+(o.ly||0)*r*.4,r*.45,0,7);x.fill();x.restore();
  if(o.tutup>.05){x.lineWidth=6;x.beginPath();x.moveTo(cx-r,cy-r*(1-o.tutup)+1);x.lineTo(cx+r,cy-r*(1-o.tutup)+1);x.stroke();}
  x.restore();}
function tint(x,w,h,warna,a){x.save();x.globalCompositeOperation='source-atop';x.globalAlpha=a;x.fillStyle=warna;x.fillRect(0,0,w,h);x.restore();}
function tetes(x,kx,ky,a){if(a<=0)return;x.save();x.globalAlpha=a;const P=new Path2D();P.moveTo(kx,ky-40);P.quadraticCurveTo(kx+26,ky,kx,ky+16);P.quadraticCurveTo(kx-26,ky,kx,ky-40);
  x.fillStyle='#9ED8F2';x.fill(P);x.lineWidth=6;x.strokeStyle=PAL.garis;x.stroke(P);x.restore();}
