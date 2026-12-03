/* ==== DUNIA 1: SABANA SORE (di titik 0,0,0) */
const SAV=new THREE.Group();S.add(SAV);
const TT=texTanah();
function texRumput(){const c=kanvas(256,256),x=c.getContext('2d'),r=rng(3);
  for(let i=0;i<70;i++){const bx=20+r()*216,h=120+r()*130,lean=(r()-.5)*70;
    const g=x.createLinearGradient(0,256,0,256-h);const k=r();
    g.addColorStop(0,k<.5?'#8A6A3A':'#7A5E34');g.addColorStop(.6,k<.5?'#C9A25A':'#B58E4A');g.addColorStop(1,k<.3?'#F0D597':'#D9B670');
    x.fillStyle=g;x.beginPath();x.moveTo(bx-3,256);x.quadraticCurveTo(bx+lean*.3,256-h*.6,bx+lean,256-h);x.quadraticCurveTo(bx+lean*.3+2,256-h*.55,bx+4,256);x.fill();}
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t;}
function texDaun(){const c=kanvas(512,512),x=c.getContext('2d'),r=rng(11);x.fillStyle='#55602C';x.fillRect(0,0,512,512);
  for(let i=0;i<2600;i++){x.fillStyle=r()<.5?'#3F4A22':r()<.7?'#6E7A36':'#8A8A44';x.globalAlpha=.6;x.beginPath();x.ellipse(r()*512,r()*512,3+r()*4,1.5+r()*2,r()*3,0,7);x.fill();}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.encoding=THREE.sRGBEncoding;return t;}

/* langit */
const skyMat=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,
  uniforms:{sunDir:{value:SUN},cA:{value:C(PAL.langitAtas)},cM:{value:C(PAL.langitTengah)},cH:{value:C(PAL.horizon)},cB:{value:C(PAL.bawahHorizon)},cS:{value:C(PAL.matahari)},time:{value:0}},
  vertexShader:'varying vec3 vD;void main(){vD=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w;}',
  fragmentShader:`uniform vec3 sunDir,cA,cM,cH,cB,cS;uniform float time;varying vec3 vD;
  float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
  float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n2(p);p*=2.03;a*=.5;}return s;}
  void main(){vec3 d=normalize(vD);float e=d.y;float sd=max(dot(d,sunDir),0.);
    vec3 c=mix(cH,cM,smoothstep(.0,.16,e));c=mix(c,cA,smoothstep(.12,.6,e));c=mix(c,cB,smoothstep(.0,-.08,e));
    c=mix(c,cS*1.4,pow(sd,6.)*.55*smoothstep(-.1,.3,1.-e));
    vec2 uv=d.xz/(max(e,.02)+.12);float cl=fbm(uv*1.3+vec2(time*.01,0.))*fbm(uv*.6+3.);
    cl=smoothstep(.22,.5,cl)*smoothstep(.0,.12,e)*smoothstep(.75,.2,e);
    vec3 cc=mix(vec3(.55,.36,.32),cS*1.3,pow(sd,3.)*.9+.15);c=mix(c,cc,cl*.75);
    c+=cS*(pow(sd,90.)*2.5+smoothstep(.9994,.9997,sd)*14.);
    gl_FragColor=vec4(c,1.);}`});
const sky=new THREE.Mesh(new THREE.SphereGeometry(800,48,24),skyMat);SAV.add(sky);
/* tanah */
TT.repeat.set(160,160);
const tanah=new THREE.Mesh(new THREE.PlaneGeometry(1600,1600),new THREE.MeshStandardMaterial({map:TT,bumpMap:TT,bumpScale:.03,roughness:.97}));
tanah.rotation.x=-Math.PI/2;tanah.receiveShadow=true;SAV.add(tanah);
function gundukan(r,h,lubang){const pts=[];const N=24;
  for(let i=0;i<=N;i++){const k=i/N;pts.push(new THREE.Vector2(lerp(lubang,r,k),h*(1-Math.pow(k,2.2))*Math.min(1,k*6)));}
  pts.unshift(new THREE.Vector2(lubang*.96,-.25));
  const t2=TT.clone();t2.needsUpdate=true;t2.repeat.set(3,1);
  const m=new THREE.Mesh(new THREE.LatheGeometry(pts,48),new THREE.MeshStandardMaterial({map:t2,bumpMap:t2,bumpScale:.05,roughness:1,color:C('#F7C4A6'),side:THREE.DoubleSide}));
  m.castShadow=true;m.receiveShadow=true;return m;}
const lubangX=-.24;
{const g=gundukan(.95,.3,.3);g.position.set(lubangX,0,0);SAV.add(g);
 const lb=new THREE.Mesh(new THREE.CircleGeometry(.3,32),new THREE.MeshBasicMaterial({color:0x0b0503}));lb.rotation.x=-Math.PI/2;lb.position.set(lubangX,.02,0);SAV.add(lb);}
{const g=new THREE.DodecahedronGeometry(1,0),m=new THREE.MeshStandardMaterial({color:C('#B9673F'),roughness:1,map:TT});
 const im=new THREE.InstancedMesh(g,m,90),o=new THREE.Object3D(),r=rng(21);
 for(let i=0;i<90;i++){const a=r()*6.28,d=.5+r()*1.4;o.position.set(lubangX+Math.cos(a)*d,.01,Math.sin(a)*d*.8);if(i>55)o.position.set((r()-.5)*1.6,.01,1.4+r()*1.3);
  const s=(.02+r()*.05)*(i>55?.4:1);o.scale.set(s,s*.7,s);o.rotation.set(r()*3,r()*3,r()*3);o.updateMatrix();im.setMatrixAt(i,o.matrix);}
 im.castShadow=true;im.receiveShadow=true;SAV.add(im);}
[[-3.2,-6,.7],[2.8,-9,.8],[-7,-15,1],[6,-20,1.1],[-1.5,-26,1.2]].forEach(([x,z,s])=>{const m=gundukan(.95*s,.28*s,.12*s);m.position.set(x,0,z);SAV.add(m);});
/* rumput kering bergoyang */
const WIND={value:0};
function rumputMat(){const m=new THREE.MeshStandardMaterial({map:texRumput(),alphaTest:.45,side:THREE.DoubleSide,roughness:.9,color:C('#FFE6C0'),emissive:C('#3A2410')});
  m.onBeforeCompile=s=>{s.uniforms.uT=WIND;s.vertexShader='uniform float uT;\n'+s.vertexShader.replace('#include <begin_vertex>',
  `#include <begin_vertex>
  vec4 ip=instanceMatrix[3];float ww=uv.y*uv.y;transformed.x+=sin(uT*1.6+ip.x*.7+ip.z*.5)*.09*ww;transformed.z+=cos(uT*1.25+ip.x*.4)*.05*ww;`);};return m;}
function rumputGeo(){const pos=[],uv=[],nn=[],idx=[];let o=0;
  for(let i=0;i<3;i++){const g=new THREE.PlaneGeometry(1,1);g.translate(0,.5,0);g.rotateY(i*Math.PI/3);
    const p=g.attributes.position.array,u=g.attributes.uv.array;for(const v of p)pos.push(v);for(const v of u)uv.push(v);
    for(let k=0;k<p.length/3;k++)nn.push(0,1,0);g.index.array.forEach(v=>idx.push(v+o));o+=p.length/3;}
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  G.setAttribute('normal',new THREE.Float32BufferAttribute(nn,3));G.setIndex(idx);return G;}
{const N=5200,im=new THREE.InstancedMesh(rumputGeo(),rumputMat(),N),o=new THREE.Object3D(),r=rng(5);let n=0;
 for(let i=0;i<N*3&&n<N;i++){let x,z;
   if(i<1400){x=(r()-.5)*7;z=-r()*6+2.6;}else{const a=r()*6.28,d=2+Math.pow(r(),1.6)*90;x=Math.cos(a)*d;z=-Math.abs(Math.sin(a)*d)*1.1+2;}
   if(Math.hypot(x-lubangX,z)<1.25)continue;
   if(z>-.7&&z<4.6&&x>-1.1&&x<1.7)continue;
   if(z>1.6&&r()<.6)continue;
   const s=(.3+r()*.4)*(1+Math.min(1,Math.hypot(x,z)/40)*.6)*(z>1.6?.8:1);o.position.set(x,0,z);o.rotation.y=r()*6.28;o.scale.set(s*1.1,s*(.7+r()*.6),s*1.1);o.updateMatrix();im.setMatrixAt(n++,o.matrix);}
 im.count=n;im.receiveShadow=true;SAV.add(im);}
/* akasia */
const DAUN=texDaun();
function akasia(x,z,s){const g=new THREE.Group();const kulit=new THREE.MeshStandardMaterial({color:C('#4A3526'),roughness:1});
  const batang=(a,b,r0,r1)=>{const v=new THREE.Vector3().subVectors(b,a);const L=v.length();const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r0,L,7),kulit);
    m.position.copy(a).addScaledVector(v,.5);m.quaternion.setFromUnitVectors(V(0,1,0),v.normalize());m.castShadow=true;g.add(m);};
  const r=rng(Math.floor(Math.abs(x*13+z*7))+99),top=V(0,2.2,0);batang(V(0,0,0),top,.16,.11);
  const daun=new THREE.MeshStandardMaterial({map:DAUN,color:C('#9AA06A'),roughness:1});
  for(let i=0;i<5;i++){const a=i/5*6.28+r(),e=V(Math.cos(a)*(1.1+r()*.9),3.1+r()*.6,Math.sin(a)*(1.1+r()*.9));batang(top,e,.1,.05);
    const k=new THREE.Mesh(new THREE.SphereGeometry(1,14,8),daun);k.scale.set(1.3+r()*.6,.32+r()*.1,1.1+r()*.5);k.position.copy(e).add(V(0,.12,0));k.castShadow=true;g.add(k);}
  const k=new THREE.Mesh(new THREE.SphereGeometry(1,16,8),daun);k.scale.set(2.6,.42,2.2);k.position.set(0,3.75,0);g.add(k);
  g.position.set(x,0,z);g.scale.setScalar(s);g.rotation.y=r()*6;SAV.add(g);return g;}
[[-5.5,-14,1.5],[9,-30,1.8],[-16,-38,2],[22,-60,2.2],[-30,-75,2.4],[4,-95,2.3],[40,-110,2.5],[14,-16,1.3]].forEach(a=>akasia(...a));
/* gundukan rayap */
{const m=new THREE.MeshStandardMaterial({map:TT,bumpMap:TT,bumpScale:.05,color:C('#E2A887'),roughness:1});
 [[4.2,-11,1],[-9,-24,1.3]].forEach(([x,z,s])=>{const pts=[];for(let i=0;i<=14;i++){const k=i/14;pts.push(new THREE.Vector2(.55*(1-k)**.8+.04,k*2.6));}
  const g=new THREE.Group();const a=new THREE.Mesh(new THREE.LatheGeometry(pts,14),m);a.castShadow=true;g.add(a);
  const b=a.clone();b.scale.set(.6,.65,.6);b.position.set(.35,0,.1);g.add(b);const c=a.clone();c.scale.set(.45,.45,.45);c.position.set(-.3,0,.25);g.add(c);
  g.position.set(x,0,z);g.scale.setScalar(s);SAV.add(g);});}
/* bukit jauh */
{const m=new THREE.MeshStandardMaterial({color:C('#8E5848'),roughness:1,flatShading:true});
 [[-120,-320,90,26],[60,-360,130,34],[220,-300,80,20],[-260,-380,140,40],[10,-250,60,12]].forEach(([x,z,r,h])=>{const b=new THREE.Mesh(new THREE.SphereGeometry(1,20,10,0,6.3,0,1.6),m);b.scale.set(r,h,r*.5);b.position.set(x,-1,z);SAV.add(b);});}
/* kabut berlapis */
const KABUT=[];{const tx=texGumpal(),r=rng(31);
 for(let i=0;i<26;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:tx,color:C('#F3C79A'),transparent:true,opacity:.2,depthWrite:false,fog:false}));
  const d=6+r()*70,a=(r()-.5)*1.6;const p=V(Math.sin(a)*d,0,-Math.cos(a)*d+1);const s=4+d*.5;m.scale.set(s*2.2,s*.55,1);
  m.userData={p,s,op:.16+r()*.22,v:(r()-.5)*.3};KABUT.push(m);SAV.add(m);}}
/* debu bercahaya (dipakai semua lokasi, digeser ke pusat lokasi) */
const DEBU=(()=>{const N=260,g=new THREE.BufferGeometry(),p=new Float32Array(N*3),r=rng(41),base=[];
 for(let i=0;i<N;i++)base.push([(r()-.5)*5,r()*2.2,-r()*5+1.2,r(),.03+r()*.08]);g.setAttribute('position',new THREE.BufferAttribute(p,3));
 const c=kanvas(64,64),x=c.getContext('2d'),gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,240,210,1)');gr.addColorStop(.4,'rgba(255,210,150,.5)');gr.addColorStop(1,'rgba(255,200,140,0)');x.fillStyle=gr;x.fillRect(0,0,64,64);
 const m=new THREE.PointsMaterial({size:.035,map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,color:C('#FFD9A8')});
 const pts=new THREE.Points(g,m);S.add(pts);return {g,p,base,N,pts,m};})();
function geraklahDebu(t,pusat,warna,kuat){DEBU.pts.position.copy(pusat);DEBU.m.color.copy(C(warna));DEBU.m.opacity=kuat;
  for(let i=0;i<DEBU.N;i++){const b=DEBU.base[i];DEBU.p[i*3]=b[0]+Math.sin(t*.6+b[3]*9)*.15+t*.05%1;DEBU.p[i*3+1]=(b[1]+t*b[4])%2.2;DEBU.p[i*3+2]=b[2]+Math.cos(t*.5+b[3]*7)*.1;}
  DEBU.g.attributes.position.needsUpdate=true;}
function gerakSabana(t){WIND.value=t;skyMat.uniforms.time.value=t;sky.position.copy(CAM.position);
  KABUT.forEach(m=>{const u=m.userData;m.position.set(u.p.x+t*u.v,u.s*.18,u.p.z);m.lookAt(CAM.position.x,m.position.y,CAM.position.z);m.material.opacity=u.op;});}
