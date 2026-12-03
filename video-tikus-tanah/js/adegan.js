/* ==== ADEGAN — semua waktu diturunkan dari KATA (waktu per kata VO) */
const kt=(w,setelah=0)=>{const k=KATA.find(k=>k.t0>=setelah-.01&&k.w.toLowerCase().startsWith(w));return k?k.t0:setelah;};
const ADEGAN=[
  ['hook',0,7.66],['terowongan',7.66,10.34],['desak',10.34,kt('jadi')-.04],['pengap',kt('jadi')-.04,15.72],
  ['lab',15.72,20.36],['tikusLab',20.36,21.95],['santai',21.95,24.25],['hilang',24.25,26.62],['pingsan',26.62,28.58],
  ['jantung',28.58,30.38],['bangun',30.38,34.42],['ganti',34.42,37.62],['energi',37.62,40.58],['tumbuhan',40.58,43.8]];
const DUR=43.8;
const T1={muncul:.08,jam:2.35,tahanNapas:3.45,o2:3.5,o2pecah:4.6,kedip2:5.0,megap:5.45,mataX:6.42,jatuh:6.8,lirik:7.05};

/* aktor */
const TKT=aktor(papan(1.38,1.38,1024));       /* tikus tanah */
const TKS=aktor(papan(.74,.74,1024));         /* tikus biasa */
const ILM=aktor(papan(1.25,1.75,1024));       /* ilmuwan */
const STW=aktor(papan(.5,.6,512));            /* stopwatch tanpa angka */
const O2B=aktor(papan(.34,.34,384));          /* gelembung oksigen */
const TMB=aktor(papan(1.1,1.1,1024));         /* tumbuhan berwajah */
function gambarGelembungBesar(x){x.clearRect(0,0,384,384);cel(x,elip(192,192,160,160),{base:'#BFE8FA',shade:'#8FC9EA',sx:26,sy:22,lw:11,rim:false});
  x.fillStyle='#fff';x.beginPath();x.ellipse(130,115,40,22,-.6,0,7);x.fill();x.beginPath();x.arc(250,260,14,0,7);x.fill();}
gambarGelembungBesar(O2B.p.x);O2B.p.tx.needsUpdate=true;
const AURA=(()=>{const c=kanvas(128,128),x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,230,150,1)');g.addColorStop(.45,'rgba(255,190,90,.45)');g.addColorStop(1,'rgba(255,170,60,0)');
  x.fillStyle=g;x.fillRect(0,0,128,128);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,color:C('#FFD08A')}));S.add(s);return s;})();
const AURA2=AURA.clone();AURA2.material=AURA.material.clone();S.add(AURA2);
const SEMUA_AKTOR=[TKT,TKS,ILM,STW,O2B,TMB];

/* lokasi */
const LOKASI={
 sabana:{grup:SAV,cahaya:{pusat:V(0,0,0),arah:SUN,warna:'#FFC58A',kuat:3.9,hLangit:'#9DB8D8',hTanah:'#9A5E3A',hKuat:.5,kabut:PAL.kabut,kabutPadat:.018},
   post:{expo:1.05,tilt:.5,b:[-.02,.03,.05],h:[.05,.015,-.04]},tint:['#FFB870',.10],debu:[V(-.8,0,0),'#FFD9A8',1]},
 terowongan:{grup:TRW,cahaya:{pusat:TUN.clone().add(V(0,0,-2)),arah:V(.15,1,.3).normalize(),warna:'#FFC98A',kuat:1.25,hLangit:'#7A4630',hTanah:'#2A140C',hKuat:.75,fWarna:'#5A6E90',fKuat:.25,kabut:'#2A150D',kabutPadat:.17},
   post:{expo:1.3,tilt:.35,b:[-.01,.02,.04],h:[.06,.02,-.04]},tint:['#C87A50',.16],debu:[TUN.clone().add(V(0,0,-.5)),'#FFC98A',.9]},
 lab:{grup:LAB,cahaya:{pusat:LABP.clone().add(V(0,1,-1)),arah:V(-.25,.55,-1).normalize(),warna:'#FFC58A',kuat:2.4,hLangit:'#F0DEC4',hTanah:'#7A5A44',hKuat:.8,fWarna:'#9FB6D8',fKuat:.45,kabut:'#E8CFA8',kabutPadat:.02},
   post:{expo:1.08,tilt:.38,b:[-.02,.03,.05],h:[.05,.02,-.03]},tint:['#FFD0A0',.08],debu:[LABP.clone().add(V(0,.6,-.6)),'#FFE2B8',.5]}};
function pakaiLokasi(nama,ubah={}){const L=LOKASI[nama];[SAV,TRW,LAB].forEach(g=>g.visible=g===L.grup);
  aturCahaya({...L.cahaya,...ubah});const p=mFinal.uniforms;p.expo.value=ubah.expo??L.post.expo;p.tilt.value=L.post.tilt;
  p.tintB.value.set(...(ubah.tB||L.post.b));p.tintH.value.set(...(ubah.tH||L.post.h));return L;}

/* kamera: titik kunci [k 0..1, posisi, sasaran] dalam koordinat lokasi */
function cr(p0,p1,p2,p3,k){const k2=k*k,k3=k2*k;return new THREE.Vector3().addScaledVector(p1,2).addScaledVector(p2.clone().sub(p0),k)
  .addScaledVector(p0.clone().multiplyScalar(2).sub(p1.clone().multiplyScalar(5)).add(p2.clone().multiplyScalar(4)).sub(p3),k2)
  .addScaledVector(p1.clone().multiplyScalar(3).sub(p0).sub(p2.clone().multiplyScalar(3)).add(p3),k3).multiplyScalar(.5);}
function kamera(k,K,asal,goyang=0,t=0,fov=42){let i=0;while(i<K.length-2&&k>K[i+1][0])i++;
  const u=seg(k,K[i][0],K[i+1][0]);const g=j=>K[clamp(j,0,K.length-1)];
  const pos=cr(g(i-1)[1],g(i)[1],g(i+1)[1],g(i+2)[1],u).add(asal),tgt=cr(g(i-1)[2],g(i)[2],g(i+1)[2],g(i+2)[2],u).add(asal);
  pos.x+=nz(t*.7,1)*.014+goyang*nz(t*30,5)*.03;pos.y+=nz(t*.6,2)*.01+goyang*nz(t*30,6)*.025;tgt.x+=nz(t*.5,3)*.008;
  CAM.fov=fov;CAM.updateProjectionMatrix();CAM.position.copy(pos);CAM.lookAt(tgt);}
const OUT=document.getElementById('out'),O=OUT.getContext('2d');
function layar(v){const p=v.clone().project(CAM);return [(p.x+1)/2*W,(1-p.y)/2*H];}
function letakkan(a,lok,pos,skala=1){a.akar.visible=true;a.akar.position.copy(lok).add(pos);a.akar.scale.setScalar(skala);hadapKamera(a);}
/* efek layar tanpa teks */
function percik(x,y,k,n,R,warna){if(k<=0||k>=1)return;O.save();O.lineCap='round';O.strokeStyle=warna;O.lineWidth=9*(1-k)+2;
  for(let i=0;i<n;i++){const a=-Math.PI/2+(i/(n-1)-.5)*2.4,r0=R*(.4+k*.9),r1=R*(.65+k*1.1);O.beginPath();O.moveTo(x+Math.cos(a)*r0,y+Math.sin(a)*r0);O.lineTo(x+Math.cos(a)*r1,y+Math.sin(a)*r1);O.stroke();}O.restore();}
function bintang(x,y,r,a){if(a<=0)return;O.save();O.globalAlpha=a;O.translate(x,y);O.beginPath();for(let i=0;i<8;i++){const rr=i%2?r*.32:r,an=i/8*6.283;O.lineTo(Math.cos(an)*rr,Math.sin(an)*rr);}O.closePath();
  O.lineWidth=7;O.strokeStyle=PAL.garis;O.lineJoin='round';O.stroke();O.fillStyle='#FFE27A';O.fill();O.restore();}
function petir(x,y,s,rot,a){if(a<=0)return;O.save();O.globalAlpha=a;O.translate(x,y);O.rotate(rot);O.scale(s,s);O.beginPath();
  [[0,-60],[26,-60],[10,-14],[34,-14],[-14,64],[-2,8],[-24,8]].forEach(([px,py],i)=>i?O.lineTo(px,py):O.moveTo(px,py));O.closePath();
  O.lineJoin='round';O.lineWidth=10;O.strokeStyle=PAL.garis;O.stroke();O.fillStyle='#FFD84D';O.fill();O.restore();}
function debuJatuh(x,y,k,lebar){if(k<=0||k>=1)return;O.save();for(let i=0;i<9;i++){const a=(i/8-.5)*lebar,r=(20+hash(i)*24)*(1-k*.4);O.globalAlpha=(1-k)*.75;
  O.fillStyle='#E9C9A4';O.beginPath();O.arc(x+a*(1+k*.6),y-k*40*hash(i+3)-10,r,0,7);O.fill();}O.restore();}

const SCENE={dur:DUR,
 frame(t){
  let ad=ADEGAN.findIndex(a=>t>=a[1]&&t<a[2]);if(ad<0)ad=ADEGAN.length-1;
  const [nama,a,b]=ADEGAN[ad];const k=seg(t,a,b),lt=t-a;
  SEMUA_AKTOR.forEach(x=>{x.akar.visible=false;x.miring.rotation.set(0,0,0);x.p.grp.position.set(0,0,0);x.p.grp.scale.set(1,1,1);});
  AURA.visible=AURA2.visible=false;gerakGelembung(t,V(0,0,0),false,0,0);KERUMUNAN.forEach(m=>m.visible=false);
  let L,goy=0,efek=[];const ON=V(0,0,0);
  const kedip=(...ts)=>Math.max(0,...ts.map(x=>1-Math.abs(t-x)/.08));

  if(nama==='hook'){L=pakaiLokasi('sabana');
    const T=T1;const naik=pegas(seg(t,T.muncul,T.muncul+.55));
    const sq=t<T.muncul+.7?Math.sin(seg(t,T.muncul+.18,T.muncul+.7)*Math.PI)*(1-seg(t,T.muncul+.3,T.muncul+.7))*1.2:0;
    letakkan(TKT,ON,V(lubangX,lerp(-1.25,-.34,naik)+Math.sin(t*2.6)*.012,.02));TKT.p.grp.scale.set(1-sq*.06,1+sq*.1,1);
    const lir=seg(t,T.lirik,T.lirik+.15);
    gambarTikusTanah(TKT.p.x,{sq:sq*.6,pipi:E.out(seg(t,T.tahanNapas,T.tahanNapas+.35))*(1+Math.sin(t*5)*.04),lx:lerp(t<1?nz(t*1.4,9)*.5:0,.6,lir),ly:lerp(0,.8,lir),
      kedip:kedip(1.75,T.kedip2),pawL:[392,800-seg(t,.4,.7)*60],pawR:[632,800-seg(t,.4,.7)*60],keringat:sstep(T.lirik+.1,T.lirik+.35,t)*.95,angguk:Math.sin(t*2.6)*.4});
    const kJ=seg(t,T.jatuh,T.jatuh+.32);letakkan(TKS,ON,V(.27,0,1.12));
    TKS.miring.rotation.z=Math.PI/2*E.in(kJ)-(kJ>=1?Math.sin(seg(t,T.jatuh+.32,T.jatuh+.7)*Math.PI)*.07*(1-seg(t,T.jatuh+.32,T.jatuh+.7)):0);
    const hop=Math.abs(Math.sin(t*5.2))*(t<T.megap?1:0)*.3;TKS.p.grp.position.y=hop*.12;
    gambarTikus(TKS.p.x,{hop,megap:sstep(T.megap,T.megap+.3,t),x:t>T.mataX,lx:t<T.megap?nz(t*2,4)*.6:-.2,ly:-.1,keringat:sstep(T.megap+.2,T.megap+.5,t),kedip:kedip(2.9)});
    if(t>T.jam){letakkan(STW,ON,V(-.5,1.3+Math.sin(t*2.1)*.03,-.35),Math.max(.001,pegas(seg(t,T.jam,T.jam+.5))));STW.miring.rotation.z=.1+Math.sin(t*1.7)*.05;gambarStopwatch(STW.p.x,{jarum:(t-T.jam)*2.4,isi:seg(t,T.jam,T.dur||7.66)*.9});}
    if(t>T.o2&&t<T.o2pecah+.06){letakkan(O2B,ON,V(.08+Math.sin(t*3)*.025,.9+seg(t,T.o2,T.o2pecah)*.12,.3),Math.max(.001,pegas(seg(t,T.o2,T.o2+.4))*(1+seg(t,T.o2pecah,T.o2pecah+.12)*.5)));}
    kamera(k,[[0,V(.32,.4,3.35),V(-.06,.6,0)],[.3,V(.24,.45,3.15),V(0,.64,0)],[.68,V(.16,.49,2.98),V(.04,.64,0)],[1,V(.12,.5,2.84),V(.04,.6,0)]],ON,
      denyut(t,T.muncul+.25,.25)*.9+denyut(t,T.jatuh+.35,.2)*.6,t);
    efek.push(()=>{const [hx,hy]=layar(V(lubangX,.32,0));percik(hx,hy+10,seg(t,T.muncul+.15,T.muncul+.6),7,330,PAL.rim);
      const [ox,oy]=layar(V(.08,1.04,.3));percik(ox,oy+60,seg(t,T.o2pecah,T.o2pecah+.4),9,110,'#BFE8FA');
      const [mx,my]=layar(V(.0,.05,1.12));debuJatuh(mx,my,seg(t,T.jatuh+.3,T.jatuh+.9),260);});
  }
  else if(nama==='terowongan'||nama==='desak'||nama==='pengap'){
    const pengap=nama==='pengap'?sstep(a,a+.8,t):0;
    L=pakaiLokasi('terowongan',{kabut:'#'+new THREE.Color('#2A150D').lerp(new THREE.Color('#3E3A12'),pengap).getHexString(),kabutPadat:lerp(.17,.34,pengap),
      tH:[lerp(.06,.05,pengap),lerp(.02,.05,pengap),-.04]});
    const desak=nama==='desak'?seg(t,a+.15,a+.9):nama==='pengap'?1:0;
    const jalan=nama==='terowongan'?t*1.9:0;
    const z=nama==='terowongan'?lerp(-3.1,-1.45,E.io(k)):-1.35;
    letakkan(TKT,TUN,V(0,0,z),.78);TKT.p.grp.scale.set(1-desak*.16,1+desak*.05,1);
    const kipas=nama==='pengap'?Math.sin(t*14)*.5+.5:0;
    gambarTikusTanah(TKT.p.x,{jalan,lx:nama==='desak'?Math.sin(t*2.2)*.8:nama==='pengap'?.1:0,ly:nama==='pengap'?-.6:0,
      gepeng:-desak*.0,pawL:nama==='desak'?[420,760]:[392,800+Math.sin(jalan*Math.PI*2)*14],
      pawR:nama==='pengap'?[700+kipas*40,470+kipas*30]:nama==='desak'?[604,760]:[632,800-Math.sin(jalan*Math.PI*2)*14],
      keringat:nama==='pengap'?.95:nama==='desak'?seg(t,a+.6,a+1)*.9:0,pipi:0,kedip:kedip(9.1,11.6,14.2),mata:nama==='pengap'&&t>14.6?'santai':null,
      tint:'#C87A50',tintA:.16});
    const sisa=nama==='pengap'?lerp(1,.08,seg(t,a+.4,15.35)):0;
    gerakGelembung(t,TUN.clone().add(V(0,.05,0)),nama==='pengap',sisa,sstep(a,a+.3,t));
    const K=nama==='terowongan'?[[0,V(.16,.4,.35),V(0,.5,-2.3)],[1,V(.1,.43,.05),V(0,.52,-1.6)]]:
            nama==='desak'?[[0,V(.06,.5,.55),V(0,.52,-1.5)],[1,V(.1,.52,.45),V(0,.52,-1.5)]]:
            [[0,V(.04,.5,.05),V(0,.56,-1.4)],[1,V(.02,.53,-.32),V(0,.6,-1.35)]];
    kamera(k,K,TUN,nama==='desak'?denyut(t,a+.6,.3)*.5:0,t,nama==='terowongan'?44:42);
    gerakTerowongan(t,nama!=='terowongan',desak,pengap);
  }
  else if(['lab','tikusLab','santai','hilang','pingsan','jantung','bangun'].includes(nama)){
    /* kadar oksigen & suasana */
    const kSep=kt('seperempat',15.7);
    let meter=nama==='lab'?lerp(1,.25,E.io(seg(t,kSep-.2,kSep+.7))):.25;
    if(nama==='hilang')meter=lerp(.25,0,E.io(seg(t,kt('dihilangkan',24)-.1,kt('total',24)+.2)));
    if(nama==='pingsan'||nama==='jantung')meter=0;
    if(nama==='bangun')meter=lerp(0,.25,E.io(seg(t,kt('bangun',30.4)-.3,kt('bangun',30.4)+.6)));
    const dingin=nama==='hilang'?sstep(kt('dihilangkan',24),kt('total',24)+.3,t):(nama==='pingsan'||nama==='jantung')?1:nama==='bangun'?1-sstep(kt('bangun',30.4)-.2,kt('bangun',30.4)+.8,t):0;
    const sore=nama==='santai'?sstep(a+.2,b,t):(['hilang','pingsan','jantung','bangun'].includes(nama)?1:0);
    const warnaKunci='#'+new THREE.Color('#FFC58A').lerp(new THREE.Color('#FF9E5E'),sore*.7).lerp(new THREE.Color('#8FB0E0'),dingin*.8).getHexString();
    L=pakaiLokasi('lab',{warna:warnaKunci,kuat:lerp(2.4,1.0,dingin),hLangit:'#'+new THREE.Color('#F0DEC4').lerp(new THREE.Color('#9CB4D8'),dingin).getHexString(),hKuat:lerp(.8,.55,dingin),
      kabut:'#'+new THREE.Color('#E8CFA8').lerp(new THREE.Color('#6E86A8'),dingin*.8).getHexString(),expo:lerp(1.08,.92,dingin),tB:[-.02,lerp(.03,.05,dingin),lerp(.05,.09,dingin)],tH:[lerp(.05,-.01,dingin),.02,lerp(-.03,.04,dingin)]});
    const tintL=['#'+new THREE.Color('#FFD0A0').lerp(new THREE.Color('#A8C0E8'),dingin).getHexString(),lerp(.08,.16,dingin)];
    /* jam dinding: santai = 5 jam berlalu, bangun = 18 menit */
    const putaranS=nama==='santai'?E.io(seg(t,a+.25,b-.1))*5:nama==='lab'||nama==='tikusLab'?0:5;
    const putaranB=nama==='bangun'?E.io(seg(t,a+.05,kt('bangun',30.4)-.2))*.3:0;
    const menit=(putaranS+putaranB+(t*.002))*6.283,jam=(10/12)*6.283+(putaranS+putaranB)/12*6.283;
    gerakGelembung(t,LABP.clone().add(V(.3,.95,-1.05)),meter>.01&&nama!=='tikusLab',meter,1,.34,.15,.6,.55);
    /* tikus tanah di ruang uji */
    const posTT=V(.4,.95,-1.0);let rebah=0,mataTT=null,lx=0,ly=0,jantung=0,pawL=[392,800],pawR=[632,800],keringat=0,kd=kedip(17.2,19.3,23.5,27.0,32.6,33.4);
    if(nama==='santai'){posTT.x=.3;rebah=-E.out(seg(t,a,a+.35))*1.45;mataTT='santai';pawR=[700,300];pawL=[392,820];}
    if(nama==='hilang'){lx=Math.sin(t*3)*.8;ly=-.2;}
    if(nama==='pingsan'){const kp=kt('pingsan',26.6);rebah=E.in(seg(t,kp+.05,kp+.4))*1.5-(t>kp+.4?Math.sin(seg(t,kp+.4,kp+.8)*Math.PI)*.08*(1-seg(t,kp+.4,kp+.8)):0);
      mataTT=t>kp?'pejam':null;lx=t<kp?Math.sin(t*4)*.6:0;keringat=t<kp?.9:0;}
    if(nama==='jantung'){rebah=1.5;mataTT='pejam';jantung=1+Math.max(0,Math.sin(t*2*Math.PI*1.3))**8*.22+Math.max(0,Math.sin((t-.18)*2*Math.PI*1.3))**8*.12;}
    if(nama==='bangun'){const kb=kt('bangun',30.4);rebah=1.5*(1-pegas(seg(t,kb-.1,kb+.45)));mataTT=t<kb?'pejam':null;lx=t>kt('kayak',30.4)?0:t>kb+.4?.6:0;ly=t>kb+.4&&t<kt('kayak',30.4)?-.2:0;}
    if(nama==='lab'||nama==='tikusLab'){lx=nz(t*1.2,8)*.7;}
    letakkan(TKT,LABP,posTT,.42);TKT.miring.rotation.z=rebah;
    gambarTikusTanah(TKT.p.x,{lx,ly,mata:mataTT,kedip:mataTT?0:kd,jantung,pawL,pawR,keringat,tint:tintL[0],tintA:tintL[1],angguk:Math.sin(t*2.4)*.3});
    /* tikus biasa di ruang uji kecil */
    letakkan(TKS,LABP,V(-1.05,.95,-1.0),.5);
    const kT=kt('mati',20.3);
    if(nama==='tikusLab'){TKS.miring.rotation.z=E.in(seg(t,kT,kT+.3))*Math.PI/2;
      gambarTikus(TKS.p.x,{megap:sstep(a,a+.3,t),x:t>kT-.25,keringat:.9,tint:tintL[0],tintA:tintL[1]});}
    else if(nama==='lab'){gambarTikus(TKS.p.x,{hop:Math.abs(Math.sin(t*5)),lx:nz(t*2,4)*.6,tint:tintL[0],tintA:tintL[1]});}
    else{TKS.miring.rotation.z=Math.PI/2;gambarTikus(TKS.p.x,{x:1,tint:tintL[0],tintA:tintL[1]});}
    /* ilmuwan */
    letakkan(ILM,LABP,V(1.36,0,-1.58),.95);
    let io={tint:tintL[0],tintA:tintL[1],kedip:kedip(16.4,18.9,22.6,25.6,31.4)};
    if(nama==='lab'){const tulis=t>kt('ngetes',15.7)&&t<kt('ruangan',15.7);io.tanganR=tulis?[560+Math.sin(t*22)*20,820+Math.cos(t*17)*10]:[600,880];io.papanKlip={x:500,y:870,r:-.08};}
    if(nama==='santai'){io.ngantuk=t>a+.6;io.miringKepala=sstep(a+.6,a+1.2,t)*.18;}
    if(nama==='hilang'){io.tanganL=[200+Math.sin(seg(t,a+.1,b)*30)*16,560+Math.cos(seg(t,a+.1,b)*30)*16];io.papanKlip={x:640,y:920,r:.1};io.tanganR=[640,900];}
    if(nama==='pingsan'||nama==='jantung'){io.papanKlip={x:500,y:870,r:-.05};}
    if(nama==='bangun'){const kb=kt('bangun',30.4);const jatuh=seg(t,kb+.2,kb+.7);io.kaget=t>kb+.1;io.tanganL=t>kb+.1?[300,560]:[440,880];io.tanganR=t>kb+.1?[724,560]:[590,880];
      io.papanKlip={x:500+jatuh*60,y:lerp(870,1000,E.in(jatuh)),r:lerp(0,1.3,jatuh)};if(jatuh>=1)io.papanKlip={x:-999,y:0,r:0};}
    gambarIlmuwan(ILM.p.x,io);
    /* stopwatch 30 detik saat pingsan */
    if(nama==='pingsan'){letakkan(STW,LABP,V(.4,1.4+Math.sin(t*2)*.02,-.66),Math.max(.001,pegas(seg(t,a,a+.4)))*.4);STW.miring.rotation.z=-.12;
      gambarStopwatch(STW.p.x,{jarum:seg(t,a,kt('pingsan',26.6)+.2)*Math.PI,isi:seg(t,a,kt('pingsan',26.6)+.2)*.5,tint:tintL[0]});}
    /* jantung: cahaya merah lembut berdenyut */
    if(nama==='jantung'){AURA.visible=true;const w=LABP.clone().add(V(.26,1.0,-.95));AURA.position.copy(w);AURA.material.color.copy(C('#FF7A7A'));AURA.material.opacity=.5+(jantung-1)*3;AURA.scale.setScalar(.22+(jantung-1)*.4);}
    /* kamera per adegan */
    const Kc={lab:[[0,V(.9,1.5,2.4),V(.85,1.28,-1.2)],[.5,V(.82,1.46,2.1),V(.75,1.26,-1.1)],[1,V(.5,1.32,.75),V(.4,1.2,-1.0)]],
      tikusLab:[[0,V(-.9,1.24,.42),V(-1.0,1.14,-1.0)],[1,V(-.98,1.22,.3),V(-1.04,1.12,-1.0)]],
      santai:[[0,V(.56,1.42,.85),V(.52,1.34,-1.1)],[1,V(.54,1.42,.7),V(.52,1.34,-1.1)]],
      hilang:[[0,V(1.12,1.42,1.25),V(1.05,1.3,-1.3)],[1,V(1.05,1.4,1.0),V(1.0,1.3,-1.3)]],
      pingsan:[[0,V(.32,1.3,.5),V(.25,1.22,-1.05)],[1,V(.3,1.26,.3),V(.25,1.18,-1.05)]],
      jantung:[[0,V(.24,1.12,0),V(.18,1.03,-1.0)],[1,V(.22,1.1,-.12),V(.18,1.02,-1.0)]],
      bangun:[[0,V(.85,1.5,2.0),V(.8,1.36,-1.2)],[1,V(.82,1.48,1.8),V(.78,1.35,-1.2)]]}[nama];
    kamera(k,Kc,LABP,nama==='bangun'?denyut(t,kt('bangun',30.4)+.3,.25)*.5:nama==='tikusLab'?denyut(t,kT+.32,.2)*.4:0,t);
    gerakLab(t,{jam,menit,meter,meter2:nama==='tikusLab'||nama==='lab'?.25:.25,roda:nama==='hilang'?E.io(seg(t,a+.1,kt('total',24)+.2))*-9:(nama==='lab'||nama==='tikusLab'||nama==='santai')?0:-9,
      detak:1.5,datar:false,lampu:lerp(2.2,.8,dingin)});
    if(nama==='bangun'){const [cx,cy]=layar(LABP.clone().add(V(.4,1.3,-1.0)));const kb=kt('bangun',30.4);
      efek.push(()=>{percik(cx,cy-40,seg(t,kb+.1,kb+.55),7,170,'#FFE0A8');const [fx,fy]=layar(LABP.clone().add(V(1.36,.93,-1.4)));debuJatuh(fx,fy,seg(t,kb+.62,kb+1.2),160);});}
    if(nama==='tikusLab'){efek.push(()=>{const [mx,my]=layar(LABP.clone().add(V(-1.05,.97,-1.0)));debuJatuh(mx,my,seg(t,kT+.28,kT+.9),130);});}
  }
  else{ /* sabana sore: ganti, energi, tumbuhan */
    L=pakaiLokasi('sabana',{warna:'#FFB070',expo:1.08});
    const pos=V(.45,0,.78);letakkan(TKT,ON,pos,1);
    const kG=kt('ganti',34.4),kBB=kt('bahan',34.4),kE=kt('energi',37.6),kGu=kt('gula',37.6),kTa=kt('tanpa',37.6),kTu=kt('tumbuhan',40.5),kBi=kt('biasanya',40.5);
    let o={lx:0,ly:0,kedip:kedip(35.2,38.9,41.6),angguk:Math.sin(t*2.4)*.3};
    if(nama==='ganti'){if(t<kG+.05){o.item='o2';o.pawR=[680,620];o.lx=.5;o.ly=-.4;}
      else if(t<kBB){o.pawR=[720,430];o.lx=.7;o.ly=-.8;}
      else{o.item='ubi';o.pawL=[420,760];o.pawR=[604,760];o.lx=-.1;o.ly=.6;}
      if(t>kG+.05&&t<kBB+.5){const kf=seg(t,kG+.05,kBB+.5);letakkan(O2B,ON,V(.75+kf*.5,1.05+kf*.6,.78),.9+kf*.4);}}
    if(nama==='energi'){o.item='ubi';o.pawL=[420,740];o.pawR=[604,740];o.gigit=clamp(seg(t,a,kE+.2)*.5+seg(t,kGu-.1,kGu+.3)*.5);o.kunyah=Math.max(0,Math.sin(t*16))*(t>a+.2?1:0);
      const nyala=sstep(kE-.1,kE+.5,t);AURA.visible=true;AURA.position.copy(pos).add(V(0,.62,-.05));AURA.material.color.copy(C('#FFD08A'));AURA.material.opacity=nyala*(.8+Math.sin(t*9)*.12);AURA.scale.setScalar(1.5*nyala+.01);
      if(t>kTa-.1&&t<kTa+1.0){const kf=seg(t,kTa-.1,kTa+.7);letakkan(O2B,ON,V(.95-kf*.3,.95+kf*.15,.9),.55*(1+seg(t,kTa+.55,kTa+.7)*.5));if(t>kTa+.7)O2B.akar.visible=false;}
      efek.push(()=>{const [hx,hy]=layar(pos.clone().add(V(0,.75,0)));for(let i=0;i<5;i++){const f=Math.floor(t*8+i*3);bintang(hx+(hash(f)-.5)*560,hy+(hash(f+7)-.5)*640,32+hash(f+2)*26,nyala*(hash(f+5)>.35?1:0));}
        petir(hx-250,hy-230,1.5,-.3,nyala*(Math.floor(t*10)%3?1:0));petir(hx+260,hy-170,1.35,.35,nyala*(Math.floor(t*10+1)%3?1:0));petir(hx+240,hy+200,1.1,.6,nyala*(Math.floor(t*10+2)%3?1:0));
        const [ox,oy]=layar(V(.65,1.1,.9));percik(ox,oy+40,seg(t,kTa+.7,kTa+1.1),9,90,'#BFE8FA');});}
    if(nama==='tumbuhan'){o.item='ubi';o.gigit=1;o.pawL=[420,760];o.pawR=[604,760];o.lx=t>kBi?.85:0;o.angguk=t>kTu?Math.sin((t-kTu)*5)*1.4:0;
      AURA.visible=true;AURA.position.copy(pos).add(V(0,.62,-.05));AURA.material.color.copy(C('#FFD08A'));AURA.material.opacity=.45;AURA.scale.setScalar(1.25);
      const tumbuh=pegas(seg(t,kBi-.15,kBi+.45));letakkan(TMB,ON,V(1.22,0,.62),Math.max(.001,tumbuh));
      gambarTumbuhan(TMB.p.x,{t,angguk:t>kTu?Math.sin((t-kTu)*5)*.5:0,kedip:kedip(42.3)});
      AURA2.visible=true;AURA2.position.set(1.22,.65,.57);AURA2.material.color.copy(C('#C8F08A'));AURA2.material.opacity=.4*tumbuh;AURA2.scale.setScalar(1.2*tumbuh+.01);}
    gambarTikusTanah(TKT.p.x,o);
    const Kc={ganti:[[0,V(.55,.55,3.3),V(.45,.66,.6)],[1,V(.6,.6,3.05),V(.5,.68,.6)]],
      energi:[[0,V(.5,.58,2.95),V(.45,.7,.7)],[1,V(.48,.56,2.6),V(.45,.72,.7)]],
      tumbuhan:[[0,V(.62,.58,3.2),V(.6,.7,.7)],[.3,V(.82,.62,3.4),V(.84,.72,.65)],[1,V(.86,.95,4.5),V(.84,.86,.5)]]}[nama];
    kamera(k,Kc,ON,0,t);
  }
  /* lokasi umum */
  if(L.grup===SAV)gerakSabana(t);
  geraklahDebu(t,L.debu[0],L.debu[1],L.debu[2]);
  [TKT,TKS,ILM,STW,O2B,TMB].forEach(x=>{x.miring.position.y=.19*x.p.w*Math.abs(Math.sin(x.miring.rotation.z));if(x.akar.visible)hadapKamera(x);});
  [TKT,TKS,ILM,STW,O2B,TMB].forEach(x=>x.p.tx.needsUpdate=true);
  if(nama==='hook'||nama==='ganti'||nama==='energi'||nama==='tumbuhan'){}
  /* render + pasca */
  REN.setRenderTarget(RT);REN.render(S,CAM);
  blur(RT.texture,q4a,q4b,W/4,H/4,2);blur(q4a.texture,q8a,q8b,W/8,H/8,3);
  const sp=SUN.clone().multiplyScalar(500).add(CAM.position).project(CAM);
  const u=mFinal.uniforms;u.sun.value.set((sp.x+1)/2,(sp.y+1)/2);u.sunVis.value=(L.grup===SAV&&sp.z<1)?1:0;
  u.tS.value=RT.texture;u.tQ.value=q4a.texture;u.tE.value=q8a.texture;u.seed.value=Math.floor(t*60)%97;
  pass(mFinal,null);
  O.drawImage(REN.domElement,0,0,W,H);
  efek.forEach(f=>f());
 }};
