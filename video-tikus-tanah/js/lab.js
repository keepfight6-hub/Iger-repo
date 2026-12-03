/* ==== DUNIA 3: LAB (pusat LABP) — dinding krem, lis toska, lantai tegel, jendela ke sabana sore */
const LABP=V(-600,0,600);
const LAB=new THREE.Group();LAB.position.copy(LABP);S.add(LAB);
function texTegel(){const c=kanvas(512,512),x=c.getContext('2d'),r=rng(5);for(let i=0;i<8;i++)for(let j=0;j<8;j++){x.fillStyle=(i+j)%2?'#E9DCC2':'#5E8C84';x.fillRect(i*64,j*64,64,64);
  x.fillStyle=`rgba(0,0,0,${r()*.08})`;x.fillRect(i*64,j*64,64,64);}x.strokeStyle='rgba(60,40,30,.35)';x.lineWidth=2;for(let i=0;i<=8;i++){x.beginPath();x.moveTo(i*64,0);x.lineTo(i*64,512);x.stroke();x.beginPath();x.moveTo(0,i*64);x.lineTo(512,i*64);x.stroke();}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3,2.5);t.encoding=THREE.sRGBEncoding;return t;}
function texDinding(){const c=kanvas(512,512),x=c.getContext('2d'),r=rng(8);x.fillStyle='#EADBC0';x.fillRect(0,0,512,512);
  for(let i=0;i<4000;i++){x.fillStyle=r()<.5?'rgba(160,120,80,.06)':'rgba(255,255,255,.08)';x.fillRect(r()*512,r()*512,2+r()*5,2+r()*5);}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3,2);t.encoding=THREE.sRGBEncoding;return t;}
function texKayu(){const c=kanvas(512,256),x=c.getContext('2d'),r=rng(4);x.fillStyle='#A8683E';x.fillRect(0,0,512,256);
  for(let i=0;i<60;i++){x.strokeStyle=r()<.5?'rgba(90,50,25,.35)':'rgba(220,160,110,.25)';x.lineWidth=1+r()*3;x.beginPath();const y=r()*256;x.moveTo(0,y);x.bezierCurveTo(170,y+(r()-.5)*20,340,y+(r()-.5)*20,512,y+(r()-.5)*10);x.stroke();}
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t;}
function texJendela(){const c=kanvas(512,384),x=c.getContext('2d');const g=x.createLinearGradient(0,0,0,384);
  g.addColorStop(0,'#6E8FC0');g.addColorStop(.55,'#F2B27A');g.addColorStop(.75,'#F7C792');g.addColorStop(.76,'#B9774E');g.addColorStop(1,'#9A5C3C');x.fillStyle=g;x.fillRect(0,0,512,384);
  x.fillStyle='rgba(255,235,190,.9)';x.beginPath();x.arc(150,270,34,0,7);x.fill();
  x.fillStyle='#6A4A3A';x.beginPath();x.moveTo(0,292);x.quadraticCurveTo(140,250,260,285);x.quadraticCurveTo(400,240,512,280);x.lineTo(512,300);x.lineTo(0,300);x.fill();
  x.fillStyle='#3E3A26';x.fillRect(372,220,8,70);x.beginPath();x.ellipse(376,218,60,14,0,0,7);x.fill();x.fillRect(82,250,5,45);x.beginPath();x.ellipse(84,248,36,9,0,0,7);x.fill();
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t;}
const LABM={};
{const dind=new THREE.MeshStandardMaterial({map:texDinding(),roughness:.95}),lis=new THREE.MeshStandardMaterial({color:C('#5E8C84'),roughness:.8});
 const lantai=new THREE.Mesh(new THREE.PlaneGeometry(7,6),new THREE.MeshStandardMaterial({map:texTegel(),roughness:.55}));lantai.rotation.x=-Math.PI/2;lantai.position.set(0,0,0);lantai.receiveShadow=true;LAB.add(lantai);
 const kotak=(w,h,d,m,x,y,z)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);b.castShadow=true;b.receiveShadow=true;LAB.add(b);return b;};
 /* dinding belakang dengan lubang jendela (x -1.3..0.5, y 1.25..2.45) */
 kotak(2.2,3.2,.12,dind,-2.4,1.6,-2.3);kotak(3.0,3.2,.12,dind,2.0,1.6,-2.3);kotak(1.8,1.25,.12,dind,-.4,.625,-2.3);kotak(1.8,.75,.12,dind,-.4,2.825,-2.3);
 kotak(7,.9,.04,lis,0,.45,-2.22);kotak(.12,3.2,6,dind,-3.5,1.6,.5);kotak(.12,3.2,6,dind,3.5,1.6,.5);kotak(7,.12,6,dind,0,3.2,.5);
 const pem=new THREE.Mesh(new THREE.PlaneGeometry(2.6,1.9),new THREE.MeshBasicMaterial({map:texJendela(),toneMapped:false,fog:false,color:C('#ffffff').multiplyScalar(1.5)}));pem.position.set(-.4,1.85,-2.9);LAB.add(pem);
 const kayu=new THREE.MeshStandardMaterial({map:texKayu(),roughness:.6});
 kotak(1.9,.08,.12,kayu,-.4,1.21,-2.22);kotak(1.9,.08,.12,kayu,-.4,2.49,-2.22);kotak(.08,1.3,.12,kayu,-1.31,1.85,-2.22);kotak(.08,1.3,.12,kayu,.51,1.85,-2.22);kotak(.05,1.3,.1,kayu,-.4,1.85,-2.22);
 /* berkas cahaya jendela */
 const bt=texCahaya();for(let k=0;k<3;k++){const b=new THREE.Mesh(new THREE.PlaneGeometry(1.0,2.6),new THREE.MeshBasicMaterial({map:bt,color:C('#FFD9A0').multiplyScalar(.9),transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
   b.position.set(-.2+k*.35,1.3,-1.3);b.rotation.set(-.75,.2,0);LAB.add(b);}
 /* meja */
 kotak(4.4,.08,.95,kayu,0,.88,-1.05);
 {const lem=new THREE.MeshStandardMaterial({color:C('#5E8C84'),roughness:.7}),pnt=new THREE.MeshStandardMaterial({color:C('#6E9E95'),roughness:.6}),gg=new THREE.MeshStandardMaterial({color:C('#E8D9B8'),metalness:.5,roughness:.4});
  kotak(4.3,.8,.85,lem,0,.44,-1.05);for(let i=0;i<6;i++){kotak(.62,.62,.02,pnt,-1.8+i*.72,.46,-.62);kotak(.12,.03,.03,gg,-1.8+i*.72,.66,-.6);}}[[-2.1,-1.45],[2.1,-1.45],[-2.1,-.65],[2.1,-.65]].forEach(([x,z])=>kotak(.07,.86,.07,kayu,x,.43,z));
 /* ruang uji kaca */
 const kaca=new THREE.MeshStandardMaterial({color:C('#CFEFFF'),transparent:true,opacity:.16,roughness:.05,metalness:.1,depthWrite:false,side:THREE.DoubleSide});
 const logam=new THREE.MeshStandardMaterial({color:C('#C9D0D6'),metalness:.6,roughness:.4});
 function ruangUji(cx,w,h,d){const g=new THREE.Group();g.position.set(cx,.92,-1.05);LAB.add(g);
   const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),kaca);b.position.y=h/2;g.add(b);
   const alas=new THREE.Mesh(new THREE.BoxGeometry(w+.06,.05,d+.06),logam);alas.position.y=.0;alas.receiveShadow=true;g.add(alas);
   const tutup=new THREE.Mesh(new THREE.BoxGeometry(w+.06,.05,d+.06),logam);tutup.position.y=h;g.add(tutup);
   [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,c])=>{const k=new THREE.Mesh(new THREE.BoxGeometry(.03,h,.03),logam);k.position.set(a*w/2,h/2,c*d/2);k.castShadow=true;g.add(k);});
   const lantaiDalam=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshStandardMaterial({color:C('#E9D2B0'),roughness:1}));lantaiDalam.rotation.x=-Math.PI/2;lantaiDalam.position.y=.03;lantaiDalam.receiveShadow=true;g.add(lantaiDalam);
   return g;}
 LABM.uji1=ruangUji(.3,.95,.78,.62);LABM.uji2=ruangUji(-1.05,.7,.62,.52);
 /* tabung gas + roda katup + selang */
 const tb=new THREE.Mesh(new THREE.CylinderGeometry(.19,.19,1.05,28),new THREE.MeshStandardMaterial({color:C('#3E6FA8'),metalness:.3,roughness:.35}));tb.position.set(-.42,.525,-1.85);tb.castShadow=true;LAB.add(tb);
 const kp=new THREE.Mesh(new THREE.SphereGeometry(.19,24,12,0,6.3,0,1.6),tb.material);kp.position.set(-.42,1.05,-1.85);LAB.add(kp);
 const lh=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,.16,12),logam);lh.position.set(-.42,1.27,-1.85);LAB.add(lh);
 const kv=kotak(.22,.2,.16,new THREE.MeshStandardMaterial({color:C('#9AA4AE'),metalness:.6,roughness:.4}),1.0,1.02,-1.3);
 const roda=new THREE.Group();roda.position.set(1.0,1.05,-1.2);LAB.add(roda);
 roda.add(new THREE.Mesh(new THREE.TorusGeometry(.12,.022,10,28),new THREE.MeshStandardMaterial({color:C('#D9604C'),roughness:.5})));
 for(let i=0;i<3;i++){const s=new THREE.Mesh(new THREE.BoxGeometry(.24,.02,.02),new THREE.MeshStandardMaterial({color:C('#D9604C')}));s.rotation.z=i*Math.PI/3;roda.add(s);}
 LABM.roda=roda;
 const selang=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(-.42,1.3,-1.85),V(-.3,1.55,-1.6),V(-.25,1.5,-1.2),V(-.18,1.4,-1.05)]),30,.025,8),new THREE.MeshStandardMaterial({color:C('#3A3A40'),roughness:.6}));selang.castShadow=true;LAB.add(selang);
 /* monitor */
 const mon=kotak(.42,.32,.08,new THREE.MeshStandardMaterial({color:C('#D8D2C4'),roughness:.6}),-.44,1.17,-1.35);
 const cvE=kanvas(512,384);LABM.ekg={cv:cvE,x:cvE.getContext('2d'),tx:new THREE.CanvasTexture(cvE)};LABM.ekg.tx.encoding=THREE.sRGBEncoding;
 const layar=new THREE.Mesh(new THREE.PlaneGeometry(.36,.25),new THREE.MeshBasicMaterial({map:LABM.ekg.tx,toneMapped:false}));layar.position.set(-.44,1.17,-1.305);LAB.add(layar);
 kotak(.06,.2,.06,mon.material,-.44,1.0,-1.35);
 /* rak & gelas kimia */
 const rakM=kayu;[1.4,2.0].forEach(y=>kotak(.35,.04,2.2,rakM,-3.3,y,-.6));
 const cair=['#7FD3E8','#F2A65A','#9ED07A','#E87A9A','#FFD25A'];const r=rng(3);
 for(let i=0;i<12;i++){const y=i<6?1.42:2.02,z=-1.5+(i%6)*.36,h=.12+r()*.16;const gl=new THREE.Mesh(new THREE.CylinderGeometry(.05,.06,h,14),kaca);gl.position.set(-3.25,y+h/2,z);LAB.add(gl);
   const ci=new THREE.Mesh(new THREE.CylinderGeometry(.045,.055,h*.6,14),new THREE.MeshStandardMaterial({color:C(cair[i%5]),emissive:C(cair[i%5]),emissiveIntensity:.25,roughness:.3}));ci.position.set(-3.25,y+h*.3,z);LAB.add(ci);}
 [[-1.85,'#7FD3E8'],[-1.65,'#F2A65A'],[2.0,'#9ED07A']].forEach(([x,c])=>{const gl=new THREE.Mesh(new THREE.CylinderGeometry(.06,.08,.22,14),kaca);gl.position.set(x,1.03,-1.1);LAB.add(gl);
   const ci=new THREE.Mesh(new THREE.CylinderGeometry(.055,.075,.12,14),new THREE.MeshStandardMaterial({color:C(c),emissive:C(c),emissiveIntensity:.3}));ci.position.set(x,.98,-1.1);LAB.add(ci);});
 /* lampu gantung */
 const kap=new THREE.Mesh(new THREE.ConeGeometry(.28,.22,24,1,true),new THREE.MeshStandardMaterial({color:C('#5E8C84'),side:THREE.DoubleSide,roughness:.6}));kap.position.set(.2,2.75,-.9);LAB.add(kap);
 const bh=new THREE.Mesh(new THREE.SphereGeometry(.07,16,8),new THREE.MeshBasicMaterial({color:C('#FFE7B8').multiplyScalar(5)}));bh.position.set(.2,2.66,-.9);LAB.add(bh);
 const kb=new THREE.Mesh(new THREE.CylinderGeometry(.006,.006,.4),logam);kb.position.set(.2,3.0,-.9);LAB.add(kb);
 LABM.lampu=new THREE.PointLight(C('#FFC98A'),2.2,7,1.4);LABM.lampu.position.set(.2,2.55,-.9);LAB.add(LABM.lampu);
}
/* papan di dinding & properti 2D */
const JAMD=papan(.5,.5,512);JAMD.grp.position.set(.86,1.98,-2.23);LAB.add(JAMD.grp);JAMD.mesh.castShadow=false;
const METER=papan(.24,.24,384);LAB.add(METER.grp);METER.grp.position.set(.74,1.73,-.8);
const METER2=papan(.2,.2,384);LAB.add(METER2.grp);METER2.grp.position.set(-.78,1.56,-.83);
function gerakLab(t,o){LABM.roda.rotation.z=o.roda||0;
  gambarJamDinding(JAMD.x,{jam:o.jam,menit:o.menit});JAMD.tx.needsUpdate=true;
  gambarMeter(METER.x,{isi:o.meter});METER.tx.needsUpdate=true;gambarMeter(METER2.x,{isi:o.meter2});METER2.tx.needsUpdate=true;
  [METER,METER2].forEach(m=>{const w=LABP.clone().add(m.grp.position);m.grp.rotation.y=Math.atan2(CAM.position.x-w.x,CAM.position.z-w.z);});
  gambarEKG(LABM.ekg.x,t,o.detak||1.2,o.datar);LABM.ekg.tx.needsUpdate=true;LABM.lampu.intensity=o.lampu??2.2;}
