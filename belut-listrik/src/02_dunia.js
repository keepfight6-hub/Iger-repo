/* ==== [2] PALET */
const PAL={
  garis:'#3A2516',
  belut:'#5B6247', belutG:'#454B36', belutT:'#7C8466', perut:'#E8914A', perutG:'#C9733A',
  kaiman:'#6F9A4E', kaimanG:'#557A3A', kaimanT:'#8DB866', kaimanP:'#D9CF8A',
  pipi:'#F7A8BE', rim:'#FFD9A0',
  listrik:'#FFE45C', listrikB:'#9FE8FF',
  kabut:'#E2B48C'
};

/* ==== [3] RENDERER 3D */
const cv=document.getElementById('v'), ctx=cv.getContext('2d');
const REN=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
REN.setPixelRatio(1); REN.setSize(W,H,false);
REN.outputEncoding=THREE.sRGBEncoding; REN.toneMapping=THREE.ACESFilmicToneMapping; REN.toneMappingExposure=1.0;
const S=new THREE.Scene();
S.fog=new THREE.FogExp2(C(PAL.kabut),0.0062);
const cam=new THREE.PerspectiveCamera(46,W/H,0.1,1500);
const SUN=new THREE.Vector3(-0.62,0.20,-0.76).normalize();

const sunL=new THREE.DirectionalLight(C('#FFD2A0'),3.2); sunL.position.copy(SUN).multiplyScalar(100); S.add(sunL);
const fillL=new THREE.DirectionalLight(C('#8FB2D0'),0.7); fillL.position.set(5,6,8); S.add(fillL);
S.add(new THREE.HemisphereLight(C('#B9C9D6'),C('#6B5A3C'),0.42));

/* langit — fungsi dipakai bersama oleh langit & pantulan air (warna tampilan langsung) */
const SKYFN=`
uniform vec3 sunDir;
vec3 langit(vec3 d){
  float h=d.y;
  vec3 hor=vec3(1.0,0.80,0.58), mid=vec3(0.90,0.62,0.50), top=vec3(0.30,0.50,0.68);
  vec3 c=mix(hor,mid,smoothstep(0.0,0.09,h));
  c=mix(c,top,smoothstep(0.07,0.45,h));
  vec2 q=d.xz/max(d.y,0.06)*1.6;
  float cl=0.; float a=.5; vec2 qq=q*vec2(1.,2.6);
  for(int i=0;i<5;i++){vec2 i2=floor(qq),f=fract(qq);f=f*f*(3.-2.*f);
    float hh=mix(mix(fract(sin(dot(i2,vec2(127.1,311.7)))*43758.5),fract(sin(dot(i2+vec2(1,0),vec2(127.1,311.7)))*43758.5),f.x),
                 mix(fract(sin(dot(i2+vec2(0,1),vec2(127.1,311.7)))*43758.5),fract(sin(dot(i2+vec2(1,1),vec2(127.1,311.7)))*43758.5),f.x),f.y);
    cl+=hh*a;a*=.5;qq*=2.03;}
  cl=smoothstep(.52,.78,cl)*smoothstep(0.03,0.12,h)*(1.-smoothstep(.35,.7,h));
  float sl=pow(max(dot(normalize(d),sunDir),0.),3.);
  c=mix(c,mix(vec3(0.78,0.52,0.52),vec3(1.0,0.82,0.62),.35+sl*.65),cl*.85);
  float s=max(dot(normalize(d),sunDir),0.0);
  c+=vec3(1.0,0.72,0.42)*pow(s,6.0)*0.55;
  c+=vec3(1.0,0.86,0.62)*pow(s,60.0)*0.6;
  c+=vec3(1.4,1.2,0.95)*smoothstep(0.9990,0.9996,s);
  return c;
}`;
const langitMat=new THREE.ShaderMaterial({
  uniforms:{sunDir:{value:SUN}}, side:THREE.BackSide, depthWrite:false, fog:false, toneMapped:false,
  vertexShader:`varying vec3 vP; void main(){vP=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:SKYFN+`varying vec3 vP; void main(){gl_FragColor=vec4(langit(vP),1.);}`
});
const langitM=new THREE.Mesh(new THREE.SphereGeometry(1200,48,24),langitMat); S.add(langitM);

/* air lumpur: shader sendiri (riak, fresnel, kilau matahari, kabut) */
const airMat=new THREE.ShaderMaterial({
  uniforms:{sunDir:{value:SUN},camP:{value:new THREE.Vector3()},t:{value:0},fogC:{value:new THREE.Vector3(0.89,0.71,0.55)}},
  fog:false, toneMapped:false,
  vertexShader:`varying vec3 wP; void main(){vec4 w=modelMatrix*vec4(position,1.); wP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w;}`,
  fragmentShader:SKYFN+`
  varying vec3 wP; uniform vec3 camP; uniform float t; uniform vec3 fogC;
  float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
  void main(){
    vec2 p=wP.xz;
    float a=n2(p*1.7+vec2(t*.35,t*.2)), b=n2(p*4.3-vec2(t*.5,-t*.3)), c=n2(p*0.35+t*.05);
    vec3 n=normalize(vec3((a-.5)*.16+(b-.5)*.08+sin(p.x*2.1+t*1.2)*.02, 1., (a-.5)*.12+(b-.5)*.09+(c-.5)*.1));
    vec3 V=normalize(camP-wP);
    float fr=pow(1.-max(dot(n,V),0.),4.);
    vec3 R=reflect(-V,n); R.y=abs(R.y);
    vec3 mud=mix(vec3(0.26,0.24,0.15),vec3(0.40,0.36,0.22),c);
    vec3 col=mix(mud,langit(R)*0.92,0.12+0.7*fr);
    float sp=pow(max(dot(R,sunDir),0.),90.);
    col+=vec3(1.,.78,.5)*sp*1.6;
    float d=length(camP-wP);
    col=mix(col,fogC,1.-exp(-d*0.0062));
    gl_FragColor=vec4(col,1.);
  }`
});
const air=new THREE.Mesh(new THREE.PlaneGeometry(900,900),airMat); air.rotation.x=-Math.PI/2; S.add(air);

/* ==== [4] TEKSTUR KANVAS */
function texRumput(){
  const c=kanvas(512,512),g=c.getContext('2d'),r=rng(7);
  g.fillStyle='#7A7F42';g.fillRect(0,0,512,512);
  for(let i=0;i<2600;i++){const x=r()*512,y=r()*512,l=6+r()*18;
    g.strokeStyle=['#8C9150','#6B7038','#A09A5A','#5D6232','#B3A866'][Math.floor(r()*5)];
    g.globalAlpha=.55;g.lineWidth=1+r()*2;g.beginPath();g.moveTo(x,y);g.lineTo(x+(r()-.5)*6,y-l);g.stroke();}
  g.globalAlpha=1;
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.encoding=THREE.sRGBEncoding;return t;
}
function texIlalang(){
  const c=kanvas(256,256),g=c.getContext('2d'),r=rng(11);
  for(let i=0;i<70;i++){const x=40+r()*176,h=120+r()*130,bend=(r()-.5)*60;
    g.strokeStyle=['#9B9A55','#7E8442','#B8AC68','#6A7236'][Math.floor(r()*4)];
    g.lineWidth=2+r()*3;g.beginPath();g.moveTo(x,256);g.quadraticCurveTo(x+bend*.3,256-h*.6,x+bend,256-h);g.stroke();}
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t;
}
function texDaunPalem(){
  const c=kanvas(512,512),g=c.getContext('2d');
  g.translate(256,500);
  for(let i=0;i<34;i++){const a=-Math.PI*0.96+i*(Math.PI*0.92/33);
    const L=400+Math.sin(i*1.7)*40;
    g.save();g.rotate(a);
    const grd=g.createLinearGradient(0,0,L,0);grd.addColorStop(0,'#3F5A2A');grd.addColorStop(.6,'#56763A');grd.addColorStop(1,'#7C8F4A');
    g.fillStyle=grd;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(L*.5,-13,L,-2);g.lineTo(L*.95,6);g.quadraticCurveTo(L*.5,10,0,0);g.fill();
    g.restore();}
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t;
}
function texBatang(){
  const c=kanvas(64,256),g=c.getContext('2d');
  g.fillStyle='#6B5A48';g.fillRect(0,0,64,256);
  for(let y=0;y<256;y+=9){g.fillStyle=y%18?'#5A4A3A':'#7E6B56';g.fillRect(0,y,64,4);}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.encoding=THREE.sRGBEncoding;return t;
}
function texKabut(){
  const c=kanvas(256,128),g=c.getContext('2d');
  const grd=g.createRadialGradient(128,64,4,128,64,124);
  grd.addColorStop(0,'rgba(255,236,214,.85)');grd.addColorStop(.5,'rgba(255,226,196,.35)');grd.addColorStop(1,'rgba(255,220,190,0)');
  g.fillStyle=grd;g.save();g.scale(1,.5);g.fillRect(0,0,256,256);g.restore();
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t;
}
function texAwan(seed){
  const c=kanvas(512,256),g=c.getContext('2d'),r=rng(seed);
  const puffs=[];for(let i=0;i<9;i++)puffs.push([90+r()*330,150-r()*60,40+r()*55]);
  g.fillStyle='#D9A79A';puffs.forEach(([x,y,s])=>{g.beginPath();g.arc(x,y+8,s,0,7);g.fill();});
  g.fillStyle='#F4CDB2';puffs.forEach(([x,y,s])=>{g.beginPath();g.arc(x-6,y-4,s*.92,0,7);g.fill();});
  g.fillStyle='#FFE9D2';puffs.forEach(([x,y,s])=>{g.beginPath();g.arc(x-14,y-12,s*.6,0,7);g.fill();});
  g.globalCompositeOperation='destination-in';const gr=g.createLinearGradient(0,0,0,256);
  gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(.75,'rgba(0,0,0,1)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,512,256);
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t;
}
function texGarisPohon(seed,warna){
  const c=kanvas(2048,128),g=c.getContext('2d'),r=rng(seed);
  g.fillStyle=warna;g.beginPath();g.moveTo(0,128);
  for(let x=0;x<=2048;x+=6){const k=Math.sin(x*.004+seed)*.5+.5;
    let y=78-k*26-Math.abs(Math.sin(x*.045+seed))*14-Math.abs(Math.sin(x*.013+seed*2))*10; g.lineTo(x,y);}
  g.lineTo(2048,128);g.fill();
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t;
}

/* ==== [5] DUNIA: tepi seberang, hutan galeri, palem, ilalang, awan, kabut */
const tanahMat=new THREE.MeshStandardMaterial({map:texRumput(),roughness:.95});
tanahMat.map.repeat.set(60,20);
const tanah=new THREE.Mesh(new THREE.PlaneGeometry(900,400,60,20),tanahMat);
tanah.rotation.x=-Math.PI/2; tanah.position.set(0,0.12,-232);
{const p=tanah.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);
  if(y<190)p.setZ(i,Math.max(0,(Math.sin(x*.05)+Math.sin(y*.08+x*.02))*1.2*(1-(y+200)/400)));}
  tanah.geometry.computeVertexNormals();}
S.add(tanah);
/* tanggul lumpur di tepi air */
const tepiMat=new THREE.MeshStandardMaterial({color:C('#7A6446'),roughness:1});
const tepi=new THREE.Mesh(new THREE.CylinderGeometry(1,1,1,40,1,true,0,Math.PI),tepiMat);
tepi.scale.set(900,0.5,6); tepi.rotation.set(0,Math.PI/2,0); tepi.position.set(0,0.05,-32); S.add(tepi);

function strip(tex,z,w,h,y,warnaFog){
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex,transparent:true,fog:true,depthWrite:false}));
  m.position.set(0,y+h/2,z);S.add(m);return m;}
strip(texGarisPohon(3,'#8E8A82'),-420,1400,60,-2);
strip(texGarisPohon(9,'#6F7258'),-210,900,30,-1);
strip(texGarisPohon(17,'#4F5A3A'),-95,520,14,-0.5);

const daunTex=texDaunPalem(), batangTex=texBatang();
const daunMat=new THREE.MeshStandardMaterial({map:daunTex,alphaTest:.4,side:THREE.DoubleSide,roughness:.8});
const batangMat=new THREE.MeshStandardMaterial({map:batangTex,roughness:.9});
batangTex.repeat.set(1,6);
const PALEM=[];
function palem(x,z,h,seed){
  const g=new THREE.Group(),r=rng(seed);
  const b=new THREE.Mesh(new THREE.CylinderGeometry(.22,.32,h,10),batangMat);b.position.y=h/2;g.add(b);
  const n=13;for(let i=0;i<n;i++){
    const d=new THREE.Mesh(new THREE.PlaneGeometry(5.2,5.2),daunMat);
    const piv=new THREE.Group();piv.position.y=h;piv.rotation.y=i/n*Math.PI*2+r();
    d.position.set(0,0,0);d.geometry.translate(0,2.0,0);
    d.rotation.x=-(1.0+r()*0.75);piv.add(d);g.add(piv);}
  g.position.set(x,0.1,z);g.rotation.z=(r()-.5)*.08;S.add(g);PALEM.push(g);return g;}
[[-14,-40,13,1],[-9,-44,15,2],[-4,-52,11,3],[9,-38,12,4],[15,-46,16,5],[24,-60,13,6],[-26,-62,14,7],[3,-70,12,8],[-40,-80,15,9],[38,-85,14,10],
 [-60,-110,16,11],[55,-120,15,12],[0,-130,14,13]].forEach(a=>palem(...a));

/* ilalang di tepi seberang (instanced) */
{const geo=new THREE.PlaneGeometry(1.6,1.4);geo.translate(0,0.7,0);
 const mat=new THREE.MeshStandardMaterial({map:texIlalang(),alphaTest:.45,side:THREE.DoubleSide,roughness:1});
 const N=700,im=new THREE.InstancedMesh(geo,mat,N),o=new THREE.Object3D(),r=rng(21);
 for(let i=0;i<N;i++){o.position.set((r()-.5)*160,0.15,-30-r()*30);o.rotation.y=(r()-.5)*.8;const s=.7+r()*1.1;o.scale.set(s,s,s);o.updateMatrix();im.setMatrixAt(i,o.matrix);}
 S.add(im);}

/* awan */
const AWAN=[];
[].forEach(([x,y,z,w,s])=>{
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,w/2),new THREE.MeshBasicMaterial({map:texAwan(s),transparent:true,fog:false,depthWrite:false,toneMapped:false,opacity:.9}));
  m.position.set(x,y,z);S.add(m);AWAN.push(m);});

/* kabut billboard berlapis */
const kabutTex=texKabut(),KABUT=[];
[[-20,2,-34,40,.55],[18,2.5,-40,46,.5],[0,3,-60,80,.6],[-50,4,-90,90,.5],[40,5,-110,110,.5],[0,7,-200,260,.55],[-6,1.2,-26,26,.35]].forEach(([x,y,z,w,a])=>{
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,w/2.2),new THREE.MeshBasicMaterial({map:kabutTex,transparent:true,opacity:a,depthWrite:false,fog:false}));
  m.position.set(x,y,z);m.userData={x0:x,a};S.add(m);KABUT.push(m);});

/* daun teratai di air */
{const c=kanvas(128,128),g=c.getContext('2d');g.fillStyle='#5E7A3A';g.beginPath();g.moveTo(64,64);g.arc(64,64,60,0.25,Math.PI*2-0.05);g.fill();
 g.strokeStyle='#7E9A4E';g.lineWidth=2;for(let i=0;i<10;i++){g.beginPath();g.moveTo(64,64);g.lineTo(64+Math.cos(i*.63)*56,64+Math.sin(i*.63)*56);g.stroke();}
 const tex=new THREE.CanvasTexture(c);tex.encoding=THREE.sRGBEncoding;
 const mat=new THREE.MeshStandardMaterial({map:tex,alphaTest:.5,roughness:.6});
 const r=rng(33);
 for(let i=0;i<26;i++){const s=.25+r()*.4,m=new THREE.Mesh(new THREE.PlaneGeometry(s,s),mat);m.rotation.x=-Math.PI/2;m.rotation.z=r()*6;
   const x=(r()-.5)*16,z=-1.5-r()*18; if(Math.abs(x)<1.6&&z>-3)continue; m.position.set(x,0.01,z);S.add(m);}}

