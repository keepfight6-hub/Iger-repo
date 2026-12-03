/* ==== DUNIA 2: TEROWONGAN BAWAH TANAH (pusat TUN) */
const TUN=V(600,0,600);
const TRW=new THREE.Group();TRW.position.copy(TUN);S.add(TRW);
const TT2=texTanah('#8E4A30',17);
{/* lorong: tabung organik, dilihat dari dalam */
 const kurva=new THREE.CatmullRomCurve3([V(0,.5,4),V(0,.5,-1),V(.35,.5,-7),V(-.3,.5,-13),V(.25,.5,-20),V(0,.5,-28)]);
 const g=new THREE.TubeGeometry(kurva,160,.95,40,false);const p=g.attributes.position,r=rng(9);
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);const n=nz(z*1.7+x*3,1)*.07+nz(z*4.1+y*5,2)*.035;
   const c=kurva.getPointAt(clamp((4-z)/32));const d=V(x-c.x,y-c.y,0);d.multiplyScalar(1+n);p.setXYZ(i,c.x+d.x,Math.max(c.y+d.y,-.02),z);}
 g.computeVertexNormals();const t=TT2.clone();t.needsUpdate=true;t.repeat.set(30,3);
 const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:t,bumpMap:t,bumpScale:.06,roughness:1,color:C('#D99A78'),side:THREE.BackSide}));m.receiveShadow=true;TRW.add(m);
 const lt=TT2.clone();lt.needsUpdate=true;lt.repeat.set(2,30);
 const lantai=new THREE.Mesh(new THREE.PlaneGeometry(2.2,34),new THREE.MeshStandardMaterial({map:lt,bumpMap:lt,bumpScale:.04,roughness:1,color:C('#E0A07C')}));
 lantai.rotation.x=-Math.PI/2;lantai.position.set(0,.0,-12);lantai.receiveShadow=true;TRW.add(lantai);
 /* akar menggantung */
 const akarM=new THREE.MeshStandardMaterial({color:C('#C9935E'),roughness:.9});
 for(let i=0;i<46;i++){const z=2-r()*24,c=kurva.getPointAt(clamp((4-z)/32)),a=(r()-.5)*1.6;const x0=c.x+Math.sin(a)*.85,y0=.5+Math.cos(a)*.85;
   const pts=[V(x0,y0,z)];let q=V(x0,y0,z);for(let k=0;k<4;k++){q=q.clone().add(V((r()-.5)*.1,-.07-r()*.08,(r()-.5)*.1));pts.push(q);}
   const tb=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),12,.008+r()*.012,5),akarM);tb.castShadow=true;TRW.add(tb);}
 /* kerikil */
 const im=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1,0),new THREE.MeshStandardMaterial({color:C('#B86E48'),roughness:1,map:TT2}),160),o=new THREE.Object3D();
 for(let i=0;i<160;i++){const z=3-r()*26,c=kurva.getPointAt(clamp((4-z)/32));o.position.set(c.x+(r()-.5)*1.5,.0,z);const s=.01+r()*.03;o.scale.set(s,s*.7,s);o.rotation.set(r()*3,r()*3,r()*3);o.updateMatrix();im.setMatrixAt(i,o.matrix);}
 im.receiveShadow=true;im.castShadow=true;TRW.add(im);
 /* lubang cahaya di langit-langit: cakram terang + berkas + lampu titik */
 const bTex=texCahaya();
 [[.45,-1.9],[.3,-6.5],[-.2,-12.5],[.2,-18]].forEach(([x,z],i)=>{
   const d=new THREE.Mesh(new THREE.CircleGeometry(.16,24),new THREE.MeshBasicMaterial({color:C('#FFE9C0').multiplyScalar(6),fog:false}));d.rotation.x=Math.PI/2;d.position.set(x,1.42,z);TRW.add(d);
   for(let k=0;k<2;k++){const b=new THREE.Mesh(new THREE.PlaneGeometry(.42,1.45),new THREE.MeshBasicMaterial({map:bTex,color:C('#FFD9A0').multiplyScalar(1.1),transparent:true,opacity:.3,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
     b.position.set(x,.72,z);b.rotation.y=k*Math.PI/2+.3;TRW.add(b);}
   const L=new THREE.PointLight(C('#FFC98A'),i?1.5:1.7,4.5,1.6);L.position.set(x,1.2,z);TRW.add(L);});
 /* lorong cabang gelap di dinding */
 [[-.9,.45,-4,1.2],[.95,.4,-9,-1.2],[-.85,.5,-15,1.2]].forEach(([x,y,z,ry])=>{const c=new THREE.Mesh(new THREE.CircleGeometry(.36,24),new THREE.MeshBasicMaterial({color:0x120804}));c.position.set(x,y,z);c.rotation.y=ry;TRW.add(c);});
}
/* gelembung oksigen (untuk adegan pengap) */
const GLB=[];{const r=rng(77);for(let i=0;i<14;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:TEX_GELEMBUNG,transparent:true,depthWrite:false,toneMapped:false}));
  s.userData={x:(r()-.5)*1.2,z:-.6-r()*2.5,y0:r()*1.2,v:.08+r()*.1,f:r()*6,s:.05+r()*.06};S.add(s);s.visible=false;GLB.push(s);}}
/* kerumunan teman sekoloni: 3 varian tekstur dipakai bersama */
const VARIAN=[0,1,2].map(i=>{const cv=kanvas(512,512),tx=new THREE.CanvasTexture(cv);tx.encoding=THREE.sRGBEncoding;
  const big=kanvas(1024,1024),bx=big.getContext('2d');
  gambarTikusTanah(bx,{lx:[.6,-.6,0][i],ly:[.2,.1,-.3][i],mata:i===2?'santai':null,pawL:[[392,800],[420,720],[380,820]][i],pawR:[[632,800],[620,820],[660,730]][i],tint:'#C87A50',tintA:.18});
  cv.getContext('2d').drawImage(big,0,0,512,512);tx.needsUpdate=true;
  return {tx,mat:new THREE.MeshBasicMaterial({map:tx,transparent:true,alphaTest:.5,toneMapped:false}),
    dep:new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:tx,alphaTest:.5,side:THREE.DoubleSide})};});
const KERUMUNAN=[];{const r=rng(55),geo=new THREE.PlaneGeometry(1.38,1.38);geo.translate(0,.69,0);
  const tempat=[[-.62,-1.35],[.62,-1.3],[-.3,-1.9],[.35,-2.0],[-.65,-2.5],[.05,-2.7],[.6,-2.9],[-.35,-3.4],[.3,-3.7],[-.6,-4.1],[.1,-4.4],[.6,-4.8],[-.3,-5.3],[.35,-5.8],[-.55,-6.3],[.15,-6.8],[.6,-7.3],[-.25,-7.9],[.3,-8.5],[-.5,-9.1],[.1,-9.7],[.5,-10.3],[-.3,-11],[.25,-11.7],[-.1,-12.5],[.4,-13.2],[-.4,-14],[.1,-15]];
  tempat.forEach(([x,z],i)=>{const v=VARIAN[Math.floor(r()*3)];const akar=new THREE.Group(),m=new THREE.Mesh(geo,v.mat);m.customDepthMaterial=v.dep;m.castShadow=true;akar.add(m);
    akar.userData={x,z,s:.6+r()*.16,f:r()*6,sisi:Math.abs(x)>.5&&z>-1.6?Math.sign(x):0};TRW.add(akar);KERUMUNAN.push(akar);});}
function gerakTerowongan(t,kerumunanAda,desak,kStuffy){
  KERUMUNAN.forEach(a=>{const u=a.userData;a.visible=kerumunanAda;if(!kerumunanAda)return;
    const masuk=u.sisi?lerp(u.sisi*1.25,u.x*.78,E.out(desak)):u.x;
    a.position.set(masuk+Math.sin(t*3+u.f)*.02,Math.abs(Math.sin(t*5+u.f))*.025*(1-kStuffy*.6),u.z);
    const sq=1+Math.sin(t*7+u.f)*.03*desak;a.scale.set(u.s*sq,u.s/sq,u.s);
    const w=TUN.clone().add(a.position);a.rotation.y=Math.atan2(CAM.position.x-w.x,CAM.position.z-w.z);});}
function gerakGelembung(t,pusat,ada,sisa,muncul,sx=1,sz=1,hy=1,ss=1){GLB.forEach((s,i)=>{const u=s.userData;const tampil=ada&&i<Math.ceil(sisa*GLB.length-.001);s.visible=tampil;if(!tampil)return;
  const y=((u.y0+t*u.v)%1.3)/1.3*1.2*hy+.06;s.position.set(pusat.x+(u.x+Math.sin(t*1.3+u.f)*.05)*sx,pusat.y+y,pusat.z+(u.z+1.85)*sz);const sc=u.s*(1+Math.sin(t*4+u.f)*.08)*muncul*ss;s.scale.set(sc,sc,1);});}
