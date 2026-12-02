/* ==== [5b] TEPI LUMPUR DEKAT (hanya adegan penjelajah) */
const tepiDekat=new THREE.Group();
{const c=kanvas(512,512),g=c.getContext('2d'),r=rng(41);
 g.fillStyle='#6E5A3C';g.fillRect(0,0,512,512);
 for(let i=0;i<1800;i++){g.fillStyle=['#7E6844','#5E4C32','#8A7650','#4F4029'][Math.floor(r()*4)];g.globalAlpha=.5;
   g.beginPath();g.ellipse(r()*512,r()*512,2+r()*7,1+r()*3,r()*3,0,7);g.fill();}
 g.globalAlpha=1;
 const tex=new THREE.CanvasTexture(c);tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.repeat.set(8,4);tex.encoding=THREE.sRGBEncoding;
 const m=new THREE.Mesh(new THREE.PlaneGeometry(40,12,30,8),new THREE.MeshStandardMaterial({map:tex,roughness:1}));
 m.rotation.x=-Math.PI/2;m.position.set(0,0.06,4.6);
 const p=m.geometry.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);p.setZ(i,(y>5.5?-0.12:0.04)+Math.sin(p.getX(i)*1.3)*0.03);}
 m.geometry.computeVertexNormals();tepiDekat.add(m);
 const geo=new THREE.PlaneGeometry(1.2,1.1);geo.translate(0,0.55,0);
 const mat=new THREE.MeshStandardMaterial({map:texIlalang(),alphaTest:.45,side:THREE.DoubleSide,roughness:1});
 const N=120,im=new THREE.InstancedMesh(geo,mat,N),o=new THREE.Object3D();
 for(let i=0;i<N;i++){const x=(r()-.5)*14;if(Math.abs(x+0.4)<0.9&&r()<.8)continue;o.position.set(x,0.05,-0.6+r()*0.9);o.rotation.y=(r()-.5)*.6;const s=.6+r()*.8;o.scale.set(s,s,s);o.updateMatrix();im.setMatrixAt(i,o.matrix);}
 tepiDekat.add(im);}
tepiDekat.visible=false;S.add(tepiDekat);

/* ==== [5c] RUANG DALAM: ruang baca (cendekia) & lab (akuarium) */
const SR=new THREE.Scene();
SR.fog=new THREE.FogExp2(C('#3A2E26'),0.035);
const jendela={x:1.45,y:1.75,z:-2.6};
{const L=new THREE.DirectionalLight(C('#FFD7A8'),2.6);L.position.set(-1.5,4,-6);SR.add(L);
 const L2=new THREE.PointLight(C('#FFC98A'),1.1,9);L2.position.set(0.3,2.5,1.2);SR.add(L2);
 SR.add(new THREE.HemisphereLight(C('#CFD8DE'),C('#5A4636'),0.55));}
function texKayu(){const c=kanvas(512,512),g=c.getContext('2d'),r=rng(5);
  for(let y=0;y<512;y+=64){g.fillStyle=['#8A5E3C','#7A5234','#946844'][(y/64)%3];g.fillRect(0,y,512,62);g.fillStyle='#5A3A24';g.fillRect(0,y+62,512,2);}
  g.globalAlpha=.25;for(let i=0;i<300;i++){g.strokeStyle='#5A3A24';g.lineWidth=1;g.beginPath();const y=r()*512;g.moveTo(0,y);g.bezierCurveTo(170,y+r()*8,340,y-r()*8,512,y+r()*4);g.stroke();}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.encoding=THREE.sRGBEncoding;return t;}
function texTapet(){const c=kanvas(256,256),g=c.getContext('2d');g.fillStyle='#4E5A3E';g.fillRect(0,0,256,256);
  for(let x=0;x<256;x+=32){g.fillStyle='#57654A';g.fillRect(x,0,14,256);}
  g.fillStyle='#6F7A55';for(let y=16;y<256;y+=48)for(let x=8;x<256;x+=32){g.beginPath();g.arc(x+8,y,4,0,7);g.fill();}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(6,3);t.encoding=THREE.sRGBEncoding;return t;}
function texUbin(){const c=kanvas(256,256),g=c.getContext('2d');g.fillStyle='#A9B8B0';g.fillRect(0,0,256,256);
  g.fillStyle='#DCE6E0';for(let y=0;y<256;y+=32)for(let x=0;x<256;x+=32)g.fillRect(x+1,y+1,30,30);
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(10,4);t.encoding=THREE.sRGBEncoding;return t;}
const kayuTex=texKayu();kayuTex.repeat.set(4,4);
const lantai=new THREE.Mesh(new THREE.PlaneGeometry(12,10),new THREE.MeshStandardMaterial({map:kayuTex,roughness:.7}));
lantai.rotation.x=-Math.PI/2;SR.add(lantai);
const matTapet=new THREE.MeshStandardMaterial({map:texTapet(),roughness:.9});
const matUbin=new THREE.MeshStandardMaterial({map:texUbin(),roughness:.35});
const DINDING=[];
function dinding(w,h,x,y,z,ry){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),matTapet);m.position.set(x,y,z);m.rotation.y=ry||0;SR.add(m);DINDING.push(m);return m;}
/* dinding belakang dengan lubang jendela x 0.85..2.05, y 1.1..2.4 */
dinding(6.85,3.4,-2.575,1.7,-2.6);dinding(2.95,3.4,3.525,1.7,-2.6);
dinding(1.2,1.1,1.45,0.55,-2.6);dinding(1.2,1.0,1.45,2.9,-2.6);
dinding(10,3.4,-4.5,1.7,1,Math.PI/2);
{const c=kanvas(64,256),g=c.getContext('2d'),gr=g.createLinearGradient(0,0,0,256);
 gr.addColorStop(0,'#9CC3DA');gr.addColorStop(.6,'#F6DDB6');gr.addColorStop(1,'#FFE9C8');g.fillStyle=gr;g.fillRect(0,0,64,256);
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;
 const m=new THREE.Mesh(new THREE.PlaneGeometry(4,3.5),new THREE.MeshBasicMaterial({map:t,fog:false,toneMapped:false}));m.position.set(1.45,1.8,-3.4);SR.add(m);
 const fm=new THREE.MeshStandardMaterial({color:C('#5A3E2A'),roughness:.7});
 [[1.45,1.75,1.25,.06],[1.45,1.75,.06,1.35],[1.45,1.08,1.3,.08],[1.45,2.42,1.3,.08],[0.83,1.75,.08,1.4],[2.07,1.75,.08,1.4]].forEach(([x,y,w,h])=>{
   const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,.08),fm);b.position.set(x,y,-2.58);SR.add(b);});}
/* rak buku */
{const kayu=new THREE.MeshStandardMaterial({map:kayuTex,roughness:.8});
 const g=new THREE.Group();
 const box=(w,h,d,x,y,z)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),kayu);b.position.set(x,y,z);g.add(b);};
 box(1.8,.06,.4,0,2.4,0);box(.06,2.4,.4,-.9,1.2,0);box(.06,2.4,.4,.9,1.2,0);box(1.8,2.4,.03,0,1.2,-.19);
 const rak=[.05,.5,.95,1.4,1.85];rak.forEach(y=>box(1.8,.04,.4,0,y,0));
 const geo=new THREE.BoxGeometry(1,1,1),mat=new THREE.MeshStandardMaterial({roughness:.7}),r=rng(8);
 const N=110,im=new THREE.InstancedMesh(geo,mat,N),o=new THREE.Object3D(),col=new THREE.Color();let k=0;
 rak.slice(0,4).forEach(y0=>{let x=-.86;while(x<.84&&k<N){const w=.04+r()*.05,h=.28+r()*.12;
   o.position.set(x+w/2,y0+.02+h/2,.0);o.rotation.z=r()<.08?.2:0;o.scale.set(w,h,.28);o.updateMatrix();im.setMatrixAt(k,o.matrix);
   col.set(['#7A2E25','#2E4A6B','#3F5E3A','#8C6A2E','#5A3A5E','#A8462E','#2B2B2B'][Math.floor(r()*7)]).convertSRGBToLinear();im.setColorAt(k,col);k++;x+=w+.005;}});
 im.count=k;g.add(im);g.position.set(-1.7,0,-2.35);SR.add(g);}
/* lab: meja + akuarium */
const lab=new THREE.Group();
const TANGKI={x0:-0.6,x1:1.0,y0:0.55,y1:1.35,z0:-1.15,z1:-0.45,air:1.12};
{const mejaM=new THREE.MeshStandardMaterial({color:C('#5C646A'),roughness:.45,metalness:.5});
 const top=new THREE.Mesh(new THREE.BoxGeometry(2.0,.06,.9),mejaM);top.position.set(0.2,TANGKI.y0-0.03,-0.8);lab.add(top);
 [[-0.72,-1.2],[1.12,-1.2],[-0.72,-0.4],[1.12,-0.4]].forEach(([x,z])=>{const k=new THREE.Mesh(new THREE.BoxGeometry(.05,TANGKI.y0-.06,.05),mejaM);k.position.set(x,(TANGKI.y0-.06)/2,z);lab.add(k);});
 const T=TANGKI,cx=(T.x0+T.x1)/2,cz=(T.z0+T.z1)/2,w=T.x1-T.x0,d=T.z1-T.z0;
 const kerikil=new THREE.Mesh(new THREE.BoxGeometry(w-.04,.08,d-.04),new THREE.MeshStandardMaterial({color:C('#8A7A62'),roughness:1}));kerikil.position.set(cx,T.y0+.04,cz);lab.add(kerikil);
 const airM=new THREE.Mesh(new THREE.BoxGeometry(w-.03,T.air-T.y0-.08,d-.03),new THREE.MeshStandardMaterial({color:C('#5E9C92'),transparent:true,opacity:.28,roughness:.1,depthWrite:false}));
 airM.position.set(cx,(T.air+T.y0+.08)/2,cz);lab.add(airM);
 const rangka=new THREE.MeshStandardMaterial({color:C('#22282C'),roughness:.4,metalness:.6});
 const tepiK=(sx,sy,sz,x,y,z)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),rangka);b.position.set(x,y,z);lab.add(b);};
 [T.y0,T.y1].forEach(y=>{tepiK(w,.03,.03,cx,y,T.z0);tepiK(w,.03,.03,cx,y,T.z1);tepiK(.03,.03,d,T.x0,y,cz);tepiK(.03,.03,d,T.x1,y,cz);});
 [[T.x0,T.z0],[T.x1,T.z0],[T.x0,T.z1],[T.x1,T.z1]].forEach(([x,z])=>tepiK(.03,T.y1-T.y0,.03,x,(T.y0+T.y1)/2,z));
 /* tanaman air */
 const c=kanvas(64,256),g=c.getContext('2d');g.strokeStyle='#4E8A4A';g.lineWidth=7;g.lineCap='round';
 for(let i=0;i<5;i++){g.beginPath();g.moveTo(32,256);g.quadraticCurveTo(10+i*11,150,14+i*9,20+i*14);g.stroke();}
 const tx=new THREE.CanvasTexture(c);tx.encoding=THREE.sRGBEncoding;
 [[-0.45,-0.9],[0.85,-1.0],[0.6,-1.05]].forEach(([x,z],i)=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(.16,.5),new THREE.MeshStandardMaterial({map:tx,alphaTest:.4,side:THREE.DoubleSide}));p.position.set(x,T.y0+.32,z);lab.add(p);});
 /* toples di rak dinding */
 const jar=new THREE.MeshStandardMaterial({color:C('#B8D4CC'),transparent:true,opacity:.55,roughness:.15});
 for(let i=0;i<6;i++){const j=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,.22,16),jar);j.position.set(1.5+i*.25,1.55+(i%2)*.02,-2.45);lab.add(j);}
 const papan=new THREE.Mesh(new THREE.BoxGeometry(1.8,.04,.3),mejaM);papan.position.set(2.1,1.42,-2.45);lab.add(papan);}
SR.add(lab);
function setRuang(jenis){
  const isLab=jenis==='lab';lab.visible=isLab;
  DINDING.forEach(m=>m.material=isLab?matUbin:matTapet);
  SR.fog.color.copy(C(isLab?'#3E4A4C':'#3A2E26'));
}
