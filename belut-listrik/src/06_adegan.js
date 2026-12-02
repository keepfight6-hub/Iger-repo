/* ==== [10] ADEGAN */
function pasangKamera(t,pos,look,goyang=1){
  cam.position.set(pos[0]+nz(t*.6,1)*.02*goyang,pos[1]+nz(t*.5,2)*.015*goyang,pos[2]);
  cam.lookAt(look[0]+nz(t*.4,3)*.01*goyang,look[1]+nz(t*.45,4)*.01*goyang,look[2]);
  cam.updateMatrixWorld();cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
}
const L3=(a,b,k)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k),lerp(a[2],b[2],k)];
function renderLlanos(t,dekat){
  tepiDekat.visible=!!dekat;
  airMat.uniforms.t.value=t;airMat.uniforms.camP.value.copy(cam.position);
  KABUT.forEach((m,i)=>{m.position.x=m.userData.x0+Math.sin(t*.08+i)*3+t*.6;m.quaternion.copy(cam.quaternion);});
  PALEM.forEach((g,i)=>{g.children.forEach((c,j)=>{if(j>0)c.rotation.z=Math.sin(t*1.3+i+j)*.03;});});
  REN.render(S,cam);ctx.drawImage(REN.domElement,0,0);
  RIMDX=7;TINT_ATAS='rgba(255,196,130,.16)';TINT_BAWAH='rgba(40,30,60,.14)';
}
function renderRuang(t,jenis){setRuang(jenis);REN.render(SR,cam);ctx.drawImage(REN.domElement,0,0);
  RIMDX=-7;TINT_ATAS='rgba(255,206,150,.12)';TINT_BAWAH='rgba(30,30,50,.16)';}
const sunLayar=()=>proj(cam.position.x+SUN.x*100,cam.position.y+SUN.y*100,cam.position.z+SUN.z*100);

/* ---------- KOLAM: belut vs kaiman (adegan 1, 9, 10) */
const X0=0.58, KEPALA_K={x:-0.34,y:0.36};
const JALUR_K=buatJalur(X0,[{x:X0,y:0},{x:X0,y:0.95},{x:-0.12,y:1.05},{x:KEPALA_K.x+0.02,y:KEPALA_K.y+0.03}],1.9);
const K1={t0:0,dur:7.04,intip:.34,ancang:2.30,loncat:2.62,kena:3.50,setrum:3.90,kuat:5.15,reda:6.46,kedipB:[1.05,4.6,6.75],kedipK:[1.7],gelitik:[0.9,1.6],riak:1,cam:'a'};
const K9={t0:38.3,dur:4.0,intip:-0.30,ancang:1e9,loncat:1e9,kena:1e9,setrum:1e9,kuat:1e9,reda:1e9,kedipB:[],kedipK:[39.5,41.35],gelitik:[40.9,41.5],riak:1.7,cam:'b',bawah:true};
const K10={t0:42.3,dur:5.0,intip:.34,ancang:42.52,loncat:42.82,kena:43.55,setrum:43.78,kuat:44.42,reda:45.75,kedipB:[46.5],kedipK:[],gelitik:[0,0],riak:1,cam:'c'};
function kamKolam(t,K){
  const k=E.io(seg(t,K.t0,K.t0+K.dur));
  const angkat=E.io(seg(t,K.loncat-.07,K.loncat+.53))*(1-E.io(seg(t,K.kena-.1,K.kena+.7)));
  const g=0.018*Math.exp(-(((t-K.kena)*6)**2))*Math.sin(t*90)+((t>K.setrum&&t<K.reda)?(t>K.kuat?0.012:0.004)*Math.sin(t*71):0);
  let pos,look;
  if(K.cam==='a'){pos=[lerp(0.06,-0.16,k),lerp(0.36,0.42,k),lerp(4.15,3.7,k)];look=[-0.14,0.40+angkat*0.16,0];}
  else if(K.cam==='b'){pos=[lerp(0.9,0.6,k),lerp(1.05,0.95,k),lerp(4.3,4.0,k)];look=[0.05,0.1,0];}
  else{pos=[lerp(-0.5,-0.25,k),lerp(0.3,0.36,k),lerp(3.6,3.3,k)];look=[0.0,0.42+angkat*0.16,0];}
  pos[0]+=g;pos[1]+=g*.6;pasangKamera(t,pos,look);
}
function kolam(t,K){
  WK=K;kamKolam(t,K);renderLlanos(t);
  const J0={x:0,y:0,z:0};
  /* riak listrik sebelum loncat: listrik kebuang ke air */
  const pra=1-seg(t,K.loncat-.1,K.loncat+.2);
  if(pra>0){const n=K.riak>1?7:4,lebar=K.riak>1?2.6:1.6;
    for(let k=0;k<n;k++){const ph=((t*0.55+k/n)%1);cincinAir(X0,0,0.12+ph*lebar,(1-ph)*0.8*pra,PAL.listrikB,3+4*(1-ph));}
    const r=rng(Math.floor(t*12)+5),m=K.riak>1?9:5;
    for(let k=0;k<m;k++){const a=r()*Math.PI*2,d=0.15+r()*0.9*K.riak;
      const p0=proj(X0+Math.cos(a)*d*.4,0.01,Math.sin(a)*d*.4),p1=proj(X0+Math.cos(a)*d,0.01,Math.sin(a)*d);
      petir(zigzag(p0,p1,k+Math.floor(t*12)*7,6,5),2.2,.55*pra);}}
  tempel(t,J0,gambarKaiman,{air:0});
  for(let k=0;k<2;k++){const ph=((t*0.35+k/2)%1);cincinAir(-0.4,0,0.5+ph*0.9,(1-ph)*0.35,'#F3E4C8',2.5);}
  if(t>K.gelitik[0]&&t<K.gelitik[1]){const k=Math.floor(t*20);if(k%3===0){const a=proj(-0.02,0.03,0),b=proj(0.08,0.0,0.05);petir(zigzag(a,b,k,5,4),1.6,.6);}}
  /* belut */
  const intip=1.9+K.intip+Math.sin(t*2.3)*0.025, dip=E.io(seg(t,K.ancang,K.loncat))*0.14;
  const sh=lerp(intip-dip,1.9+JALUR_K.ARC,E.io(seg(t,K.loncat,K.kena)));
  const shock=t>K.setrum&&t<K.reda?(t>K.kuat?1:.5):0;
  const P=titikBelut(JALUR_K,sh,t,1.95,0.02*(1-seg(t,K.loncat,K.loncat+.2)),shock);
  const squash=1+0.18*Math.exp(-(((t-K.kena-.05)*9)**2));
  const kedip=K.kedipB.some(x=>Math.abs(t-x)<.07);
  if(K.bawah){/* belut di bawah air: siluet berpendar */
    tempel(t,J0,(g,t,s)=>gambarBelut(g,t,s,P,{squash,kedip}),{air:0,bawah:.55,bawahFilter:'blur(2px) brightness(.55) saturate(.8)',pantul:false});
    const h=proj(P[0].x,0,0.02);ctx.save();ctx.globalCompositeOperation='screen';
    const gr=ctx.createRadialGradient(h.x,h.y+40,10,h.x,h.y+40,260);gr.addColorStop(0,'rgba(159,232,255,'+(.35+.15*Math.sin(t*20))+')');gr.addColorStop(1,'rgba(159,232,255,0)');
    ctx.fillStyle=gr;ctx.fillRect(h.x-300,h.y-260,600,600);ctx.restore();
  }else tempel(t,J0,(g,t,s)=>gambarBelut(g,t,s,P,{squash,kedip}),{air:0});
  const tembus=P.find((p,i)=>i>0&&p.y<=0.0&&P[i-1].y>0);
  if(tembus){const ph=(t*1.3)%1,s=ppmDi(0,0,0);cincinAir(tembus.x,0,0.1+ph*0.25,(1-ph)*.7,'#F6EBD3',3);
    const q=proj(tembus.x,0,0);ctx.fillStyle='rgba(246,235,211,.55)';ctx.beginPath();ctx.ellipse(q.x,q.y,0.13*s,0.025*s,0,0,7);ctx.fill();}
  cipratan(t,K.loncat-.02,X0,0,0,46,1,91);
  const kk=seg(t,K.kena,K.kena+.3);
  if(kk>0&&kk<1){const p=proj(KEPALA_K.x,KEPALA_K.y,0);ctx.save();ctx.translate(p.x,p.y);ctx.globalAlpha=1-kk;ctx.strokeStyle='#FFF6DE';ctx.lineWidth=8;ctx.lineCap='round';
    for(let i=0;i<8;i++){const a=i/8*Math.PI*2;ctx.beginPath();ctx.moveTo(Math.cos(a)*(40+kk*60),Math.sin(a)*(40+kk*60));ctx.lineTo(Math.cos(a)*(70+kk*120),Math.sin(a)*(70+kk*120));ctx.stroke();}
    ctx.restore();}
  let kilat=0;
  if(shock>0){const kuat=t>K.kuat,f=Math.floor(t*24),n=kuat?7:3,dagu=proj(P[0].x,P[0].y-0.06,0);
    for(let i=0;i<n;i++){const r=rng(f*31+i),bi=Math.floor(r()*10)+1,src=proj(P[bi].x,P[bi].y,0),tgt=proj(-0.85+r()*0.9,0.02+r()*0.17,0);
      petir(zigzag(i<2?dagu:src,tgt,f*13+i,kuat?26:16,7),kuat?5:3.5,kuat?1:.8);}
    for(let i=0;i<(kuat?4:2);i++){const r=rng(f*7+i+300);const a=Math.floor(r()*18)+2,b=Math.min(a+5,28);
      petir(zigzag(proj(P[a].x,P[a].y,0),proj(P[b].x,P[b].y,0),f*5+i,10,5),2.4,.8);}
    kilat=kuat?(0.55+0.45*Math.abs(Math.sin(t*40))):0.15;}
  if(t>K.reda-.05){const r=rng(77);
    for(let i=0;i<7;i++){const d=t-K.reda+.05-r()*.2;if(d<0)continue;
      const x=-0.7+r()*0.7,y=0.2+d*0.35+r()*0.05,p=proj(x+Math.sin(d*3+i)*.04,y,0),rr_=(0.05+d*0.12)*ppmDi(0,0,0);
      ctx.globalAlpha=clamp(.55-d*.6);ctx.fillStyle='#5E5A55';ctx.beginPath();ctx.arc(p.x,p.y,rr_,0,7);ctx.fill();}ctx.globalAlpha=1;}
  ilalangDepan(t);
  return {kilat,sumber:sunLayar()};
}

/* ---------- kelompok kuda (satu kali lintasan OFF) */
function gambarKawanan(t,daftar,airY0){
  /* daftar: {x,y,z,flip,o} — urut jauh -> dekat */
  daftar.sort((a,b)=>a.z-b.z);
  tempel(t,null,(g)=>{
    for(const d of daftar){const o=proj(d.x,d.y,d.z),s=ppmDi(d.x,d.y,d.z);
      g.save();g.setTransform(s*(d.flip?-1:1),0,0,-s,o.x,o.y);
      g.beginPath();g.rect(-3,-d.y,6,6);g.clip();gambarKuda(g,t,s,d.o);g.restore();}
  },{});
}
function busaKuda(L){for(const d of L){const s=ppmDi(d.x,0,d.z);[-0.4,0.45].forEach(dx=>{const q=proj(d.x+dx*(d.flip?-1:1),0,d.z);
    ctx.fillStyle='rgba(240,230,205,.55)';ctx.beginPath();ctx.ellipse(q.x,q.y,0.12*s,0.022*s,0,0,7);ctx.fill();});}}
function semprotKaki(t,d,n){
  const r=rng(Math.floor(t*20)*13+Math.floor(d.z*100));
  for(let i=0;i<n;i++){const x=d.x+(r()-.5)*1.2,p=proj(x,r()*0.25,d.z),s=ppmDi(x,0,d.z);
    ctx.globalAlpha=.6*r();ctx.fillStyle='#EDE3CB';ctx.beginPath();ctx.arc(p.x,p.y,(0.01+r()*0.02)*s,0,7);ctx.fill();}
  ctx.globalAlpha=1;
}

/* ---------- 2: penjelajah melihat warga (7,04–11,55) */
function adPenjelajah(t){
  const k=E.io(seg(t,7.04,11.55));
  pasangKamera(t,L3([0.25,1.62,3.7],[0.12,1.6,3.45],k),[-0.1,1.0,-6]);
  renderLlanos(t,true);
  const L=[];const r=rng(12);
  for(let i=0;i<9;i++){const z=-7-r()*6,x=-4+r()*6+(t-7)*0.5;L.push({x,y:-0.55,z,o:{warna:WARNA_KUDA[i%6],fase:t*8+i,lari:.7}});}
  L.push({x:-4.6+(t-7)*0.5,y:-0.45,z:-8.5,o:{warna:WARNA_KUDA[1],fase:t*8,lari:.7,penunggang:true}});
  L.push({x:0.9+(t-7)*0.5,y:-0.45,z:-11,o:{warna:WARNA_KUDA[4],fase:t*8+2,lari:.7,penunggang:true}});
  gambarKawanan(t,L);busaKuda(L);
  for(const d of L)cincinAir(d.x,d.z,0.7+(t*0.8+d.z)%1*0.6,.25,'#F3E4C8',2);
  tempel(t,{x:-0.26,y:0.08,z:1.35},(g,t,s)=>gambarPenjelajah(g,t,s,{tulis:seg(t,9.2,9.4)*(1-seg(t,11.0,11.2)),toleh:E.io(seg(t,8.6,9.1))*0.8}),{});
  return {sumber:sunLayar(),sepia:.32};
}

/* ---------- 3: kuda digiring ke kolam (11,55–15,6) */
const KAWANAN=(()=>{const r=rng(31),a=[];for(let i=0;i<13;i++)a.push({x0:-7.5+r()*5,z:-1.6-r()*8,v:1.2+r()*0.5,w:WARNA_KUDA[i%6],f:r()*6});return a;})();
function adKawanan(t){
  const k=E.io(seg(t,11.55,15.6)),dt=t-11.55;
  pasangKamera(t,L3([0.7,0.52,4.3],[0.3,0.6,3.9],k),[-0.6,0.62,-4]);
  renderLlanos(t);
  const L=KAWANAN.map(h=>({x:h.x0+h.v*dt,y:-0.52,z:h.z,o:{warna:h.w,fase:t*9+h.f,lari:1}}));
  L.push({x:-8.2+1.4*dt,y:-0.42,z:-3.2,o:{warna:WARNA_KUDA[0],fase:t*9,lari:1,penunggang:true}});
  L.push({x:-9.0+1.4*dt,y:-0.42,z:-7.5,o:{warna:WARNA_KUDA[3],fase:t*9+1,lari:1,penunggang:true}});
  gambarKawanan(t,L);busaKuda(L);
  for(const d of L){if(proj(d.x,0,d.z).x>-200)semprotKaki(t,d,8);}
  /* tiga belut nongol di depan: "penuh belut listrik" */
  [[-0.95,1.4,0],[-0.15,1.9,.12],[0.75,1.5,.24]].forEach(([x,z,dl],i)=>{
    const naik=E.back(seg(t,14.35+dl,14.75+dl)),hy=lerp(-0.25,0.32,naik)+Math.sin(t*2.5+i)*0.02;
    if(naik<=0)return;
    const P=[];for(let j=0;j<=30;j++)P.push({x:x+Math.sin(t*2+j*.3)*0.02*(j/30),y:hy-j/30*1.4});
    if(i===1)P.forEach((p,j)=>p.x+=0);
    tempel(t,{x:0,y:0,z},(g,t,s)=>gambarBelut(g,t,s,P,{kedip:Math.abs(t-15.15)<.07}),{air:0});
    const s=ppmDi(x,0,z),q=proj(x,0,z);ctx.fillStyle='rgba(246,235,211,.5)';ctx.beginPath();ctx.ellipse(q.x,q.y,0.14*s,0.03*s,0,0,7);ctx.fill();
    cipratan(t,14.35+dl,x,0,z,14,.6,200+i,'#EDE3CB');});
  ilalangDepan(t,.8);
  return {sumber:sunLayar(),sepia:.3};
}

/* ---------- 4: belut menyerang kuda, kuda tenggelam (15,6–21,8) */
function adSerangan(t){
  const k=E.io(seg(t,15.6,21.8));
  const syok=t>18.97&&t<20.95;
  const g=syok?0.01*Math.sin(t*71):0;
  pasangKamera(t,L3([0.25+g,0.85,5.6],[0.1+g,0.85,5.1],k),[0.05,0.62-0.25*E.io(seg(t,20.2,21.3)),0]);
  renderLlanos(t);
  /* kuda lain panik di belakang */
  const L=[];const r=rng(44);
  for(let i=0;i<6;i++){const dir=i%2?1:-1;L.push({x:(r()-.5)*8+dir*(t-15.6)*1.4,y:-0.4,z:-6-r()*5,flip:dir<0,o:{warna:WARNA_KUDA[(i+2)%6],fase:t*10+i,lari:1,wajah:'kaget'}});}
  gambarKawanan(t,L);
  /* kuda utama (menghadap kiri) */
  const tenggelam=E.in(seg(t,20.25,21.35)),ya=-0.5-tenggelam*2.0,hx=0.2;
  const wajah=t<16.4?'datar':(t<18.97?'kaget':'><');
  const tintKuda=syok&&Math.floor(t*14)%2===0?'rgba(255,240,140,.45)':null;
  tempel(t,{x:hx,y:ya,z:0},(g,t,s)=>gambarKuda(g,t,s,{warna:WARNA_KUDA[0],fase:t*11,lari:t<20.25?.35:.15,wajah,getar:syok,kaku:syok,kedip:Math.abs(t-15.95)<.07}),{air:0,flip:true,tint:tintKuda});
  for(let q=0;q<2;q++){const ph=((t*0.7+q/2)%1);cincinAir(hx,0,0.6+ph*0.9,(1-ph)*0.4,'#F3E4C8',3);}
  /* tiga belut nempel ke badan kuda */
  const SASAR=[{x0:-0.75,tx:-0.25,ty:0.40,dl:0},{x0:0.95,tx:0.55,ty:0.42,dl:.1},{x0:1.35,tx:0.05,ty:0.30,dl:.2}];
  const kepala=[];
  SASAR.forEach((e,i)=>{
    const ty=e.ty+(ya+0.5),tx=e.tx;
    const J=buatJalur(e.x0,[{x:e.x0,y:0},{x:e.x0,y:0.7},{x:lerp(e.x0,tx,.6),y:Math.max(ty,0)+0.55},{x:tx+(e.x0<tx?-0.08:0.08),y:ty+0.04}],1.6);
    const lunge=E.io(seg(t,15.72+e.dl,16.4+e.dl)),turun=E.io(seg(t,20.3,21.0));
    const sh=lerp(lerp(1.6-0.3,1.6+J.ARC,lunge),1.6-0.5,turun);
    const P=titikBelut(J,sh,t,1.6,0,syok?1:0);
    tempel(t,{x:0,y:0,z:0.3},(g,t,s)=>gambarBelut(g,t,s,P,{R:.09,kedip:Math.abs(t-17.9-i*.2)<.07}),{air:0});
    if(lunge>0&&lunge<1)cipratan(t,15.72+e.dl,e.x0,0,0.3,16,.7,300+i);
    kepala.push(P);});
  let kilat=0;
  if(syok){const f=Math.floor(t*24);
    kepala.forEach((P,i)=>{for(let j=0;j<3;j++){const r=rng(f*17+i*5+j);const a=proj(P[0].x,P[0].y,0.3),b=proj(hx+(r()-.5)*1.1,ya+0.8+r()*0.5,0);
      petir(zigzag(a,b,f*11+i*3+j,22,7),4,.95);}});
    kilat=.45+.35*Math.abs(Math.sin(t*37));}
  gelembung(t,hx,0.02,0,21.1,10,9);
  ilalangDepan(t,.9);
  return {kilat,sumber:sunLayar(),sepia:.3};
}

/* ---------- 5: para cendekia meragukan (21,8–25,85) */
function mejaBuku(t,lama){
  tempel(t,{x:0,y:0,z:0.35},(g,t,s)=>{const lw=10/s;g.lineJoin='round';g.strokeStyle=PAL.garis;g.lineWidth=lw;
    g.fillStyle='#7A5234';g.fillRect(-1.3,0,2.6,0.84);g.strokeRect(-1.3,0,2.6,0.84);
    g.fillStyle='#946844';rr(g,-1.4,0.8,2.8,0.1,0.02);g.fill();g.stroke();
    g.fillStyle='#5E3E26';g.fillRect(-1.3,0.6,2.6,0.05);
    /* buku terbuka dengan gambar kuda & belut */
    g.save();g.translate(0,0.92);
    g.fillStyle='#E8DCC0';g.beginPath();g.moveTo(-0.42,0);g.quadraticCurveTo(-0.2,0.06,0,0.02);g.quadraticCurveTo(0.2,0.06,0.42,0);g.lineTo(0.4,0.07);g.quadraticCurveTo(0.2,0.12,0,0.08);g.quadraticCurveTo(-0.2,0.12,-0.4,0.07);g.closePath();g.fill();g.stroke();
    g.fillStyle='#F4EBD4';g.beginPath();g.moveTo(-0.4,0.07);g.lineTo(-0.38,0.34);g.quadraticCurveTo(-0.2,0.38,-0.01,0.33);g.lineTo(0,0.08);g.quadraticCurveTo(-0.2,0.12,-0.4,0.07);g.fill();g.stroke();
    g.beginPath();g.moveTo(0.4,0.07);g.lineTo(0.38,0.34);g.quadraticCurveTo(0.2,0.38,0.01,0.33);g.lineTo(0,0.08);g.quadraticCurveTo(0.2,0.12,0.4,0.07);g.fill();g.stroke();
    /* ilustrasi kecil */
    g.lineWidth=lw*.6;g.strokeStyle='#6B4A2E';g.beginPath();g.moveTo(-0.34,0.16);g.lineTo(-0.06,0.16);g.stroke();
    g.fillStyle='#8A6A4A';g.beginPath();g.ellipse(-0.2,0.22,0.08,0.035,0,0,7);g.fill();g.fillRect(-0.15,0.22,0.03,0.07);g.beginPath();g.arc(-0.11,0.29,0.025,0,7);g.fill();
    g.beginPath();g.moveTo(-0.32,0.16);g.quadraticCurveTo(-0.3,0.3,-0.25,0.24);g.strokeStyle='#4E5A3E';g.lineWidth=lw*.8;g.stroke();
    g.beginPath();g.moveTo(-0.08,0.16);g.quadraticCurveTo(-0.07,0.3,-0.13,0.23);g.stroke();
    g.strokeStyle='#8A7A62';g.lineWidth=lw*.4;for(let i=0;i<6;i++){g.beginPath();g.moveTo(0.06,0.3-i*0.035);g.lineTo(0.34,0.3-i*0.035);g.stroke();}
    g.restore();
    /* lilin (lama) atau lampu meja (baru) */
    g.lineWidth=lw;g.strokeStyle=PAL.garis;
    if(lama){g.fillStyle='#B8892E';rr(g,0.72,0.9,0.2,0.04,0.02);g.fill();g.stroke();g.fillStyle='#F2E8D2';rr(g,0.78,0.94,0.08,0.26,0.02);g.fill();g.stroke();
      g.fillStyle='#FFC94D';g.beginPath();g.ellipse(0.82,1.25+Math.sin(t*13)*0.004,0.022,0.045,Math.sin(t*7)*0.1,0,7);g.fill();}
    else{g.fillStyle='#2E5A3A';g.beginPath();g.moveTo(-0.95,1.22);g.lineTo(-0.65,1.22);g.lineTo(-0.7,1.12);g.lineTo(-0.9,1.12);g.closePath();g.fill();g.stroke();
      g.fillStyle='#B8892E';g.fillRect(-0.81,0.9,0.02,0.22);g.strokeRect(-0.81,0.9,0.02,0.22);rr(g,-0.9,0.88,0.2,0.04,0.02);g.fill();g.stroke();}
  },{});
  /* pendar cahaya */
  const p=lama?proj(0.82,1.25,0.35):proj(-0.8,1.08,0.35);
  ctx.save();ctx.globalCompositeOperation='screen';const gr=ctx.createRadialGradient(p.x,p.y,4,p.x,p.y,lama?220:300);
  gr.addColorStop(0,'rgba(255,200,110,.75)');gr.addColorStop(1,'rgba(255,200,110,0)');ctx.fillStyle=gr;ctx.fillRect(p.x-320,p.y-320,640,640);ctx.restore();
}
function adCendekia(t){
  const lama=t<23.75,k=E.io(seg(t,lama?21.8:23.75,lama?23.75:25.85));
  pasangKamera(t,lama?L3([-0.12,1.5,2.95],[0.04,1.48,2.7],k):L3([0.15,1.5,2.85],[0.0,1.48,2.65],k),[0,1.33,-0.2]);
  renderRuang(t,'baca');
  if(lama){
    tempel(t,{x:-0.42,y:0,z:-0.25},(g,t,s)=>gambarCendekia(g,t,s,{gaya:'wig',jas:['#7A2E35','#5E2229'],geleng:seg(t,22.5,22.7)*(1-seg(t,23.4,23.6)),fase:0,kacamata:true,alis:seg(t,22.3,22.5)}),{});
    tempel(t,{x:0.42,y:0,z:-0.25},(g,t,s)=>gambarCendekia(g,t,s,{gaya:'wig',jas:['#2F5A4A','#244638'],geleng:seg(t,22.7,22.9)*(1-seg(t,23.5,23.7)),fase:1.3,alis:-0.5}),{});
  }else{
    tempel(t,{x:-0.42,y:0,z:-0.25},(g,t,s)=>gambarCendekia(g,t,s,{gaya:'kumis',jas:['#5A5E66','#43464D'],geleng:seg(t,24.4,24.6)*(1-seg(t,25.5,25.7)),fase:.4,topi:true,alis:seg(t,24.5,24.7)}),{});
    tempel(t,{x:0.42,y:0,z:-0.25},(g,t,s)=>gambarCendekia(g,t,s,{gaya:'kumis',jas:['#6E5038','#563C28'],geleng:seg(t,24.6,24.8)*(1-seg(t,25.6,25.8)),fase:2,kacamata:true,alis:-0.6}),{});
  }
  mejaBuku(t,lama);
  return {sumber:proj(jendela.x,jendela.y,jendela.z),sudut:1.9,sinar:.12,sepia:lama?.45:.25,bloom:.2,tiltBawah:.6};
}

/* ---------- akuarium, jaring, ilmuwan */
const T_=TANGKI, ZT=-0.8;
function kaca(t){
  const c=[proj(T_.x0,T_.y0,T_.z1),proj(T_.x1,T_.y0,T_.z1),proj(T_.x1,T_.y1,T_.z1),proj(T_.x0,T_.y1,T_.z1)];
  const a0=proj(T_.x0,T_.air,T_.z1),a1=proj(T_.x1,T_.air,T_.z1);
  ctx.save();ctx.beginPath();c.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.closePath();ctx.clip();
  ctx.fillStyle='rgba(90,170,160,.12)';ctx.beginPath();ctx.moveTo(c[0].x,c[0].y);ctx.lineTo(c[1].x,c[1].y);ctx.lineTo(a1.x,a1.y);ctx.lineTo(a0.x,a0.y);ctx.fill();
  ctx.globalCompositeOperation='screen';
  for(let i=0;i<3;i++){const x=lerp(c[0].x,c[1].x,0.15+i*0.3)+Math.sin(t*.4+i)*10;ctx.fillStyle='rgba(255,255,255,'+(0.07+0.04*(i%2))+')';
    ctx.beginPath();ctx.moveTo(x,c[3].y-50);ctx.lineTo(x+70+i*20,c[3].y-50);ctx.lineTo(x-120,c[0].y+50);ctx.lineTo(x-190-i*20,c[0].y+50);ctx.fill();}
  /* kaustik di air */
  for(let i=0;i<14;i++){const u=hash(i),v=hash(i+9);const p=proj(lerp(T_.x0,T_.x1,u)+Math.sin(t*1.2+i)*0.03,lerp(T_.y0+0.05,T_.air-0.05,v),ZT);
    ctx.fillStyle='rgba(200,255,240,.06)';ctx.beginPath();ctx.ellipse(p.x,p.y,40,12,Math.sin(i),0,7);ctx.fill();}
  ctx.restore();
  ctx.strokeStyle='rgba(235,255,250,.55)';ctx.lineWidth=3;ctx.beginPath();
  for(let i=0;i<=20;i++){const u=i/20,p=proj(lerp(T_.x0,T_.x1,u),T_.air+Math.sin(t*3+u*12)*0.006,T_.z1);i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y);}ctx.stroke();
}
function gagang(t,A,B,kilau){
  const a=proj(A.x,A.y,ZT),b=proj(B.x,B.y,ZT),s=ppmDi(B.x,B.y,ZT);
  /* jaring */
  const hr=0.17*s;
  ctx.save();ctx.lineCap='round';
  ctx.fillStyle='rgba(60,60,55,.25)';ctx.beginPath();ctx.moveTo(b.x-hr,b.y);ctx.quadraticCurveTo(b.x,b.y+hr*2.2,b.x+hr,b.y);ctx.fill();
  ctx.strokeStyle='rgba(40,40,36,.6)';ctx.lineWidth=2;for(let i=-3;i<=3;i++){ctx.beginPath();ctx.moveTo(b.x+i*hr/3.5,b.y);ctx.quadraticCurveTo(b.x+i*hr/6,b.y+hr*1.6,b.x,b.y+hr*2);ctx.stroke();}
  ctx.strokeStyle=PAL.garis;ctx.lineWidth=12;ctx.beginPath();ctx.ellipse(b.x,b.y,hr,hr*.35,0,0,7);ctx.stroke();
  ctx.strokeStyle='#B9C2C8';ctx.lineWidth=6;ctx.stroke();
  /* gagang besi */
  const ex=b.x+(a.x-b.x)*0,ey=b.y-hr*.35;
  ctx.strokeStyle=PAL.garis;ctx.lineWidth=22;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(ex,ey);ctx.stroke();
  const gr=ctx.createLinearGradient(a.x,a.y-12,a.x+8,a.y+12);gr.addColorStop(0,'#E8EEF2');gr.addColorStop(.5,'#9AA4AC');gr.addColorStop(1,'#5E666E');
  ctx.strokeStyle=gr;ctx.lineWidth=12;ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(a.x,a.y-4);ctx.lineTo(ex,ey-4);ctx.stroke();
  if(kilau>0&&kilau<1){const p={x:lerp(a.x,ex,kilau),y:lerp(a.y,ey,kilau)-4};ctx.globalCompositeOperation='lighter';ctx.fillStyle='#fff';
    ctx.translate(p.x,p.y);for(let i=0;i<4;i++){ctx.rotate(Math.PI/4);ctx.beginPath();ctx.moveTo(0,-34);ctx.lineTo(5,0);ctx.lineTo(0,34);ctx.lineTo(-5,0);ctx.fill();}}
  ctx.restore();
}
const ILM={x:-1.22,y:0,z:ZT};
function ilmuwan(t,A,op={}){
  const u={x:A.x+0.13,y:A.y-0.08};
  tempel(t,ILM,(g,t,s)=>gambarIlmuwan(g,t,s,{tangan:[{x:A.x-ILM.x,y:A.y-ILM.y},{x:u.x-ILM.x,y:u.y-ILM.y}],getar:op.getar,rambut:op.rambut}),{});
}

/* ---------- 6: ilmuwan menangkap belut (25,85–30,4) */
function adLab(t){
  const k=E.io(seg(t,25.85,28.6)),dorong=E.io(seg(t,28.6,30.3));
  pasangKamera(t,L3(L3([-0.6,1.42,2.75],[-0.48,1.4,2.5],k),[-0.62,1.45,1.8],dorong),L3([-0.5,1.08,-0.8],[-0.68,1.35,-0.8],dorong));
  renderRuang(t,'lab');
  /* belut berenang menghindar */
  const hx=0.25+Math.sin(t*1.1)*0.45, arah=Math.cos(t*1.1)>=0?1:-1;
  const P=[];for(let j=0;j<=30;j++){const d=j/30*1.0;P.push({x:hx-arah*d,y:0.84+Math.sin(t*6-j*.45)*0.035*(j/30)+Math.sin(t*.9)*0.04});}
  tempel(t,{x:0,y:0,z:ZT},(g,t,s)=>gambarBelut(g,t,s,P,{R:.07,kedip:Math.abs(t-27.3)<.07}),{air:T_.air,mode:'tangki'});
  const A={x:-0.92,y:1.6},B={x:hx-arah*0.05+Math.sin(t*2.3)*0.12,y:0.86+Math.sin(t*1.7)*0.05};
  gagang(t,A,B,seg(t,29.0,29.6));
  kaca(t);
  ilmuwan(t,A);
  return {sumber:proj(jendela.x,jendela.y,jendela.z),sudut:2.0,sinar:.1,bloom:.18,tiltBawah:.7};
}

/* ---------- 7: belut berhenti, menatap (30,4–32,48) */
function adTatap(t){
  const k=E.io(seg(t,30.4,32.48));
  pasangKamera(t,L3([0.35,0.95,0.55],[0.3,0.93,0.25],k),[0.2,0.87,-0.8],.6);
  renderRuang(t,'lab');
  const berhenti=E.out(seg(t,30.45,30.9)),hx=lerp(0.05,0.12,berhenti);
  const P=[];for(let j=0;j<=30;j++){const d=j/30*1.0;P.push({x:hx+d,y:0.86+Math.sin(t*6*(1-berhenti*.8)-j*.45)*0.03*(j/30)});}
  const angkat=E.io(seg(t,31.9,32.4))*0.06;P.forEach((p,j)=>p.y+=angkat*(1-j/30));
  tempel(t,{x:0,y:0,z:ZT},(g,t,s)=>gambarBelut(g,t,s,P,{R:.07,sipit:E.io(seg(t,31.0,31.4)),lirik:-1}),{air:T_.air,mode:'tangki'});
  gagang(t,{x:-1.0,y:1.62},{x:-0.2+Math.sin(t*2)*0.02,y:0.9},0);
  kaca(t);
  return {sumber:proj(jendela.x,jendela.y,jendela.z),sudut:2.0,sinar:.08,bloom:.18,tiltBawah:.5,vinyet:.65};
}

/* ---------- 8: belut loncat, nempelin dagu ke gagang, setrum bertubi-tubi (32,48–38,3) */
const GA={x:-0.92,y:1.6},GB={x:0.5,y:0.72};
const gagangPada=u=>({x:lerp(GA.x,GB.x,u),y:lerp(GA.y,GB.y,u)});
const JALUR_J=(()=>{const h=gagangPada(.42),n={x:0.54,y:0.84};
  return buatJalur(-0.20,[{x:-0.20,y:T_.air},{x:-0.20,y:T_.air+0.28},{x:-0.26,y:h.y+0.2},{x:h.x+n.x*0.07,y:h.y+n.y*0.07}],0.6);})();
function adLoncat(t){
  const k=E.io(seg(t,32.48,38.3));
  const kuat=t>36.06&&t<38.05,s1=t>34.1&&t<38.05;
  const g=s1?(kuat?0.012:0.005)*Math.sin(t*71):0;
  pasangKamera(t,L3([-0.4+g,1.45,2.6],[-0.5+g,1.45,2.3],k),[-0.55,1.2,-0.8]);
  renderRuang(t,'lab');
  const sh=lerp(0.6-0.25,0.6+JALUR_J.ARC,E.io(seg(t,32.56,33.25)))+(t>34.1?Math.sin(t*6)*0.01:0);
  const P=titikBelut(JALUR_J,sh,t,1.0,0,s1?(kuat?1:.5):0);
  tempel(t,{x:0,y:0,z:ZT},(g,t,s)=>gambarBelut(g,t,s,P,{R:.07,squash:1+0.15*Math.exp(-(((t-33.3)*9)**2)),kedip:Math.abs(t-35.2)<.07}),{air:T_.air,mode:'tangki'});
  cipratan(t,32.58,-0.2,T_.air,ZT,28,.7,77,'#DDF3EE');
  gagang(t,GA,GB,0);
  kaca(t);
  /* setrum menjalar sepanjang gagang ke tangan */
  let kilat=0;
  if(s1){const f=Math.floor(t*24),dagu=proj(P[0].x,P[0].y-0.04,ZT);
    const n=kuat?4:2;
    for(let i=0;i<n;i++){const r=rng(f*19+i);const u0=.42-r()*.05,u1=Math.max(0,u0-.12-r()*.3);
      const a=i===0?dagu:proj(gagangPada(u0).x,gagangPada(u0).y,ZT),b=proj(gagangPada(u1).x,gagangPada(u1).y,ZT);
      petir(zigzag(a,b,f*7+i,kuat?16:10,6),kuat?4.5:3,1);}
    if(kuat){/* denyut bertubi-tubi sampai tangan */
      const ph=(t*8)%1,u=lerp(.42,0,ph),p=proj(gagangPada(u).x,gagangPada(u).y,ZT);
      ctx.save();ctx.globalCompositeOperation='lighter';const gr=ctx.createRadialGradient(p.x,p.y,2,p.x,p.y,70);gr.addColorStop(0,'rgba(255,245,180,.95)');gr.addColorStop(1,'rgba(255,230,92,0)');
      ctx.fillStyle=gr;ctx.fillRect(p.x-80,p.y-80,160,160);ctx.restore();
      const hnd=proj(GA.x,GA.y,ZT);for(let i=0;i<3;i++){const r=rng(f*3+i+50);petir(zigzag(hnd,{x:hnd.x+(r()-.5)*260,y:hnd.y+(r()-.5)*260},f+i,12,5),2.5,.8);}}
    kilat=kuat?.4+.35*Math.abs(Math.sin(t*37)):.12;}
  ilmuwan(t,GA,{getar:kuat?1.4:(s1?.4:0),rambut:E.out(seg(t,36.1,36.5))});
  return {kilat,sumber:proj(jendela.x,jendela.y,jendela.z),sudut:2.0,sinar:.1,bloom:.18,tiltBawah:.6};
}

const ADEGAN=[
  {a:0,b:7.04,f:t=>kolam(t,K1)},
  {a:7.04,b:11.55,f:adPenjelajah},
  {a:11.55,b:15.6,f:adKawanan},
  {a:15.6,b:21.8,f:adSerangan},
  {a:21.8,b:25.85,f:adCendekia},
  {a:25.85,b:30.4,f:adLab},
  {a:30.4,b:32.48,f:adTatap},
  {a:32.48,b:38.3,f:adLoncat},
  {a:38.3,b:42.3,f:t=>kolam(t,K9)},
  {a:42.3,b:47.3,f:t=>kolam(t,K10)}
];
const DUR=47.3;
function frame(t){
  t=clamp(t,0,DUR-1/60);
  ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.filter='none';
  const A=ADEGAN.find(a=>t>=a.a&&t<a.b)||ADEGAN[ADEGAN.length-1];
  const op=A.f(t)||{};
  pasca(t,op);
}
const SCENE={dur:DUR,frame};
window.__frame=t=>{frame(t);return true;};
