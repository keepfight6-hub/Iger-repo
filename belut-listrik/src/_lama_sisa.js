/* ==== [6] KAMERA */
function kamera(t){
  const k=E.io(seg(t,0,WAKTU.dur));
  const x=lerp(0.06,-0.16,k), y=lerp(0.36,0.42,k), z=lerp(4.15,3.7,k);
  const angkat=E.io(seg(t,2.55,3.15))*(1-E.io(seg(t,3.4,4.2)));
  let tx=-0.14, ty=0.40+angkat*0.16;
  /* guncang */
  const g=0.018*Math.exp(-(((t-WAKTU.kena)*6)**2))*Math.sin(t*90)
        + (seg(t,WAKTU.setrum,WAKTU.reda)>0&&t<WAKTU.reda ? (t>WAKTU.kuat?0.012:0.004)*Math.sin(t*71) : 0);
  cam.position.set(x+nz(t*.6,1)*.02+g, y+nz(t*.5,2)*.015+g*.6, z);
  cam.lookAt(tx+nz(t*.4,3)*.01, ty+nz(t*.45,4)*.01, 0);
}
const v3=new THREE.Vector3();
function proj(x,y,z){v3.set(x,y,z).project(cam);return {x:(v3.x+1)/2*W,y:(1-v3.y)/2*H};}
function ppmDi(x,y,z){v3.set(x,y,z).applyMatrix4(cam.matrixWorldInverse);return H/(2*Math.tan(cam.fov*Math.PI/360)*(-v3.z));}

/* ==== [7] TOKOH 2D CUTOUT (digambar dalam satuan meter, sumbu y ke atas) */
const OFF=kanvas(W,H), ox=OFF.getContext('2d');
const RIM=kanvas(W,H), rx=RIM.getContext('2d');

/* --- Belut: jalur gabungan (tegak dari dalam air, lalu busur ke kepala kaiman) */
const X0=0.58, KEPALA_K={x:-0.34,y:0.36};
const BZ=[{x:X0,y:0},{x:X0,y:0.95},{x:-0.12,y:1.05},{x:KEPALA_K.x+0.02,y:KEPALA_K.y+0.03}];
function bez(u){const a=1-u;return{x:a*a*a*BZ[0].x+3*a*a*u*BZ[1].x+3*a*u*u*BZ[2].x+u*u*u*BZ[3].x,
                                 y:a*a*a*BZ[0].y+3*a*a*u*BZ[1].y+3*a*u*u*BZ[2].y+u*u*u*BZ[3].y};}
const LUT=[{u:0,s:0}];{let s=0,p=bez(0);for(let i=1;i<=200;i++){const q=bez(i/200);s+=Math.hypot(q.x-p.x,q.y-p.y);LUT.push({u:i/200,s});p=q;}}
const ARC=LUT[LUT.length-1].s, VERT=1.9, PANJANG=1.95;
function jalur(sig){
  if(sig<=VERT) return {x:X0+Math.sin(sig*3.1)*0.03,y:sig-VERT};
  const s=Math.min(sig-VERT,ARC);
  let i=1;while(i<LUT.length-1&&LUT[i].s<s)i++;
  const a=LUT[i-1],b=LUT[i],u=lerp(a.u,b.u,(s-a.s)/((b.s-a.s)||1));
  return bez(u);
}
function sigmaKepala(t){
  const intip=VERT+0.34+Math.sin(t*2.3)*0.025;
  const dip=E.io(seg(t,WAKTU.ancang,WAKTU.loncat))*0.14;
  const u=seg(t,WAKTU.loncat,WAKTU.kena);
  const naik=E.io(u);
  return lerp(intip-dip,VERT+ARC,naik);
}
function belutTitik(t){
  const sh=sigmaKepala(t), n=30, P=[];
  const shock=t>WAKTU.setrum&&t<WAKTU.reda?(t>WAKTU.kuat?1:.5):0;
  for(let i=0;i<=n;i++){
    const s=sh-i/n*PANJANG; const p=jalur(s);
    /* gelombang badan saat mengintip */
    const ombak=(1-seg(t,WAKTU.loncat,WAKTU.loncat+.2))*Math.sin(t*3+i*.5)*0.02*(i/n);
    p.x+=ombak;
    P.push(p);
  }
  /* getar setrum tegak lurus badan */
  if(shock>0)for(let i=1;i<=n;i++){const a=P[i-1],b=P[i];const dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1;
    const g=Math.sin(i*0.55+t*48)*0.010*shock;P[i].x+=-dy/l*g;P[i].y+=dx/l*g;}
  return P;
}
function radius(i,n){const k=i/n;return k<.12?0.105:lerp(0.105,0.022,(k-.12)/.88);}
function gambarBelut(g,t,s){
  const P=belutTitik(t),n=P.length-1;
  const kenaK=Math.exp(-(((t-WAKTU.kena-.05)*9)**2));
  const squash=1+0.18*kenaK;
  const L=[],R=[],NN=[];
  for(let i=0;i<=n;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(n,i+1)];
    let dx=b.x-a.x,dy=b.y-a.y;const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;
    let nx=-dy,ny=dx; const r=radius(i,n)*(i<6?squash:1);
    NN.push({nx,ny,r});L.push({x:P[i].x+nx*r,y:P[i].y+ny*r});R.push({x:P[i].x-nx*r,y:P[i].y-ny*r});}
  const poly=(A,B)=>{g.beginPath();g.moveTo(A[0].x,A[0].y);for(const q of A)g.lineTo(q.x,q.y);for(let i=B.length-1;i>=0;i--)g.lineTo(B[i].x,B[i].y);g.closePath();};
  const lw=10/s;
  /* garis luar */
  g.lineJoin='round';g.lineCap='round';
  poly(L,R);g.strokeStyle=PAL.garis;g.lineWidth=lw*2;g.stroke();
  const r0=radius(0,n)*squash;
  g.beginPath();g.arc(P[0].x,P[0].y,r0*1.08,0,7);g.stroke();
  /* isi */
  poly(L,R);g.fillStyle=PAL.belut;g.fill();
  g.beginPath();g.arc(P[0].x,P[0].y,r0*1.08,0,7);g.fill();
  /* sisi perut: sisi yang normalnya mengarah ke bawah */
  const hd={x:P[0].x-P[1].x,y:P[0].y-P[1].y};const hl=Math.hypot(hd.x,hd.y)||1;hd.x/=hl;hd.y/=hl;
  const sgn=(NN[1].ny<0)?1:-1; /* sisi L jika normal L ke bawah */
  g.save();poly(L,R);g.arc(P[0].x,P[0].y,r0*1.08,0,7);g.clip();
  const B1=[],B2=[];
  for(let i=0;i<=n*0.7;i++){const q=NN[i],k=i/(n*.7);
    B1.push({x:P[i].x+q.nx*q.r*sgn*0.05,y:P[i].y+q.ny*q.r*sgn*0.05});B2.push({x:P[i].x+q.nx*q.r*sgn*1.3,y:P[i].y+q.ny*q.r*sgn*1.3});}
  g.globalAlpha=1;poly(B1,B2);
  const gp=g.createLinearGradient(P[0].x,P[0].y,P[Math.floor(n*.7)].x,P[Math.floor(n*.7)].y);
  gp.addColorStop(0,PAL.perut);gp.addColorStop(.7,PAL.perutG);gp.addColorStop(1,'rgba(201,115,58,0)');
  g.fillStyle=gp;g.fill();
  /* bayangan cel tipis di punggung */
  const D1=[],D2=[];
  for(let i=0;i<=n;i++){const q=NN[i];D1.push({x:P[i].x-q.nx*q.r*sgn*0.55,y:P[i].y-q.ny*q.r*sgn*0.55});D2.push({x:P[i].x-q.nx*q.r*sgn*1.3,y:P[i].y-q.ny*q.r*sgn*1.3});}
  poly(D1,D2);g.fillStyle=PAL.belutG;g.fill();
  /* bintik terang */
  g.fillStyle=PAL.belutT;
  for(let i=5;i<n;i+=3){const q=NN[i];g.beginPath();g.arc(P[i].x-q.nx*q.r*sgn*0.2,P[i].y-q.ny*q.r*sgn*0.2,q.r*0.16,0,7);g.fill();}
  g.restore();
  /* wajah */
  const up={x:-NN[0].nx*sgn,y:-NN[0].ny*sgn}; /* menjauhi perut */
  const kedip=(Math.abs(t-1.05)<.07||Math.abs(t-4.6)<.07||Math.abs(t-6.75)<.08)?1:0;
  const ex=P[0].x-hd.x*0.01+up.x*0.045, ey=P[0].y-hd.y*0.01+up.y*0.045;
  g.lineWidth=lw*.9;g.strokeStyle=PAL.garis;
  if(kedip){g.beginPath();g.moveTo(ex-hd.x*.03,ey-hd.y*.03);g.lineTo(ex+hd.x*.03,ey+hd.y*.03);g.stroke();}
  else{g.fillStyle='#FFFFFF';g.beginPath();g.arc(ex,ey,0.03,0,7);g.fill();g.stroke();
    g.fillStyle='#1B120C';g.beginPath();g.arc(ex+hd.x*.008,ey+hd.y*.008,0.011,0,7);g.fill();}
  /* mulut garis datar */
  const mx=P[0].x+hd.x*0.06-up.x*0.035, my=P[0].y+hd.y*0.06-up.y*0.035;
  g.beginPath();g.moveTo(mx,my);g.lineTo(mx-hd.x*0.075,my-hd.y*0.075);g.stroke();
  /* pipi */
  g.fillStyle=PAL.pipi;g.globalAlpha=.45;g.beginPath();g.ellipse(P[0].x-hd.x*0.035-up.x*0.01,P[0].y-hd.y*0.035-up.y*0.01,0.022,0.014,Math.atan2(hd.y,hd.x),0,7);g.fill();g.globalAlpha=1;
  return P;
}

/* --- Kaiman (menghadap kanan, setengah terendam) */
const KEPALA=new Path2D();
function kaimanPath(g){
  g.beginPath();
  g.moveTo(-0.88,-0.10);
  g.bezierCurveTo(-0.90,0.10,-0.82,0.19,-0.68,0.20);
  g.lineTo(-0.14,0.145);
  g.bezierCurveTo(-0.02,0.14,0.06,0.115,0.065,0.065);
  g.bezierCurveTo(0.07,0.02,0.01,0.005,-0.09,0.005);
  g.lineTo(-0.88,-0.10);g.closePath();
}
function gambarKaiman(g,t,s){
  const lw=10/s;g.lineJoin='round';g.lineCap='round';
  const kaget=seg(t,WAKTU.kena,WAKTU.kena+.12);
  const s1=t>WAKTU.setrum&&t<WAKTU.reda;
  const kuat=t>WAKTU.kuat&&t<WAKTU.reda;
  const rangka=kuat&&Math.floor(t*14)%2===0;
  const hangus=seg(t,WAKTU.reda-.05,WAKTU.reda+.1);
  const kaku=s1?Math.sin(t*63)*0.006*(kuat?1.6:1):0;
  g.save();g.translate(kaku,Math.abs(kaku)*.5+(kuat?0.015:0));g.translate(-0.4,0);g.scale(1.25,1.25);g.translate(0.4,0);
  /* punggung (sisik) memanjang ke kiri */
  g.fillStyle=rangka?'#1D2240':PAL.kaimanG;g.strokeStyle=PAL.garis;g.lineWidth=lw;
  g.beginPath();g.moveTo(-0.85,-0.05);g.bezierCurveTo(-1.2,0.06,-1.8,0.05,-2.6,0.0);g.lineTo(-2.6,-0.2);g.lineTo(-0.85,-0.2);g.closePath();g.fill();g.stroke();
  for(let i=0;i<9;i++){const x=-0.95-i*0.17,y=0.045-i*0.003;
    g.beginPath();g.moveTo(x-0.06,y-0.01);g.quadraticCurveTo(x,y+0.07,x+0.06,y-0.01);g.closePath();
    g.fillStyle=rangka?'#2A3060':PAL.kaiman;g.fill();g.stroke();}
  /* kepala */
  kaimanPath(g);
  g.fillStyle=rangka?'#1D2240':(hangus>0?mix(PAL.kaiman,'#3B3A30',hangus):PAL.kaiman);g.fill();
  g.save();kaimanPath(g);g.clip();
  if(!rangka){g.fillStyle=hangus>0?mix(PAL.kaimanG,'#2A2922',hangus):PAL.kaimanG;g.fillRect(-1,-0.2,1.2,0.25);
    g.fillStyle=PAL.kaimanT;g.globalAlpha=.6;g.beginPath();g.ellipse(-0.4,0.16,0.28,0.018,-0.06,0,7);g.fill();g.globalAlpha=1;
    /* sisik kepala */
    g.strokeStyle=PAL.kaimanG;g.lineWidth=lw*.5;
    for(let i=0;i<5;i++){g.beginPath();g.arc(-0.5+i*0.08,0.13,0.02,Math.PI,0);g.stroke();}
  }else{
    /* rangka kartun: tengkorak putih */
    g.fillStyle='#F4F1E6';g.strokeStyle='#F4F1E6';g.lineWidth=lw*1.3;
    g.beginPath();g.moveTo(-0.8,0.02);g.bezierCurveTo(-0.8,0.13,-0.72,0.16,-0.64,0.16);g.lineTo(-0.15,0.11);
    g.bezierCurveTo(-0.04,0.10,0.02,0.08,0.02,0.05);g.lineTo(-0.12,0.04);g.lineTo(-0.62,0.03);g.closePath();g.stroke();
    g.beginPath();g.arc(-0.6,0.12,0.03,0,7);g.fill();
    for(let i=0;i<6;i++){g.fillRect(-0.55+i*0.08,0.06,0.04,0.02);}
  }
  g.restore();
  g.strokeStyle=PAL.garis;g.lineWidth=lw;kaimanPath(g);g.stroke();
  /* rahang + gigi */
  g.beginPath();g.moveTo(-0.62,0.035);g.quadraticCurveTo(-0.3,0.05,0.03,0.04);g.stroke();
  g.fillStyle='#FFF8EE';g.lineWidth=lw*.6;
  for(let i=0;i<7;i++){const x=-0.42+i*0.065;g.beginPath();g.moveTo(x,0.043);g.lineTo(x+0.016,0.012);g.lineTo(x+0.032,0.045);g.closePath();g.fill();g.stroke();}
  /* lubang hidung */
  g.lineWidth=lw;g.fillStyle=rangka?'#1D2240':PAL.kaiman;g.beginPath();g.arc(-0.01,0.14,0.028,Math.PI*1.05,Math.PI*2.05);g.fill();g.stroke();
  g.fillStyle=PAL.garis;g.beginPath();g.arc(-0.005,0.15,0.007,0,7);g.fill();
  /* mata di atas tonjolan */
  const ex=-0.6,ey=0.235;
  g.fillStyle=rangka?'#1D2240':PAL.kaiman;g.beginPath();g.arc(ex,ey-0.01,0.075,Math.PI*0.95,Math.PI*2.05);g.fill();g.stroke();
  const pejam=(t>WAKTU.reda+.05)||kuat;
  if(pejam){/* mata >< */
    g.strokeStyle=rangka?'#F4F1E6':PAL.garis;g.lineWidth=lw*1.1;
    g.beginPath();g.moveTo(ex-0.035,ey+0.03);g.lineTo(ex+0.01,ey+0.01);g.lineTo(ex-0.035,ey-0.012);g.stroke();
  }else{
    const r=0.042+kaget*0.012;
    g.fillStyle='#FFFFFF';g.beginPath();g.arc(ex,ey+0.01,r,0,7);g.fill();g.strokeStyle=PAL.garis;g.lineWidth=lw*.9;g.stroke();
    g.fillStyle='#1B120C';g.beginPath();g.arc(ex+0.012+kaget*.008,ey+0.008,0.012-kaget*0.003,0,7);g.fill();
    /* kelopak setengah turun = bosan, naik saat kaget; kedip di 1.7 */
    const kedip=Math.abs(t-1.7)<.07?1:0;
    const lid=kedip?1:lerp(0.45,0.0,kaget);
    if(lid>0){g.save();g.beginPath();g.arc(ex,ey+0.01,r,0,7);g.clip();
      g.fillStyle=PAL.kaiman;g.fillRect(ex-r,ey+0.01+r-2*r*lid,2*r,2*r*lid+0.001);g.fillRect(ex-r,ey+0.01+r-0.0001,0,0);
      g.fillStyle=PAL.kaiman;g.fillRect(ex-r,ey+0.01+r*(1-2*lid),2*r,r*2*lid);g.restore();
      g.strokeStyle=PAL.garis;g.beginPath();g.moveTo(ex-r,ey+0.01+r*(1-2*lid));g.lineTo(ex+r,ey+0.01+r*(1-2*lid));g.stroke();}
  }
  /* pipi */
  if(!rangka){g.fillStyle=PAL.pipi;g.globalAlpha=.35;g.beginPath();g.ellipse(-0.5,0.08,0.04,0.02,0,0,7);g.fill();g.globalAlpha=1;}
  g.restore();
}
function mix(a,b,k){const pa=parseInt(a.slice(1),16),pb=parseInt(b.slice(1),16);
  const r=Math.round(lerp(pa>>16,pb>>16,k)),gg=Math.round(lerp((pa>>8)&255,(pb>>8)&255,k)),bb=Math.round(lerp(pa&255,pb&255,k));
  return 'rgb('+r+','+gg+','+bb+')';}

/* gambar tokoh ke OFF, beri rim & tint, lalu tempel dengan potongan air */
function tempelTokoh(t,o,s,fungsi,airY,warnaTint){
  ox.setTransform(1,0,0,1,0,0);ox.clearRect(0,0,W,H);
  ox.setTransform(s,0,0,-s,o.x,o.y);
  const hasil=fungsi(ox,t,s);
  ox.setTransform(1,0,0,1,0,0);
  /* tint suasana fajar: atas hangat, bawah sedikit gelap */
  ox.globalCompositeOperation='source-atop';
  const gr=ox.createLinearGradient(0,airY-0.9*s,0,airY);
  gr.addColorStop(0,'rgba(255,196,130,.16)');gr.addColorStop(1,'rgba(40,30,60,.14)');
  ox.fillStyle=gr;ox.fillRect(0,0,W,H);
  if(warnaTint){ox.fillStyle=warnaTint;ox.fillRect(0,0,W,H);}
  ox.globalCompositeOperation='source-over';
  /* rim light dari kiri (arah matahari) */
  rx.setTransform(1,0,0,1,0,0);rx.globalCompositeOperation='source-over';rx.clearRect(0,0,W,H);
  rx.drawImage(OFF,0,0);rx.globalCompositeOperation='destination-out';rx.drawImage(OFF,7,3);
  rx.globalCompositeOperation='source-in';rx.fillStyle=PAL.rim;rx.fillRect(0,0,W,H);
  ox.globalAlpha=.75;ox.drawImage(RIM,0,0);ox.globalAlpha=1;
  /* di atas air: penuh */
  ctx.save();ctx.beginPath();ctx.rect(0,0,W,airY);ctx.clip();ctx.drawImage(OFF,0,0);ctx.restore();
  /* pantulan samar di permukaan air */
  ctx.save();ctx.beginPath();ctx.rect(0,airY,W,H-airY);ctx.clip();
  ctx.translate(0,airY*2);ctx.scale(1,-1);ctx.globalAlpha=.12;ctx.filter='blur(4px)';ctx.drawImage(OFF,0,0);ctx.restore();ctx.filter='none';ctx.globalAlpha=1;
  /* di bawah air: bayangan samar lumpur */
  ctx.save();ctx.beginPath();ctx.rect(0,airY,W,H-airY);ctx.clip();
  ctx.globalAlpha=.16;ctx.filter='blur(5px) brightness(.35)';ctx.drawImage(OFF,0,5);ctx.restore();
  ctx.filter='none';ctx.globalAlpha=1;
  return hasil;
}

/* ==== [8] EFEK: riak listrik di air, cipratan, petir, asap */
function cincinAir(x,z,r,alpha,warna,lebar){
  ctx.beginPath();
  for(let i=0;i<=48;i++){const a=i/48*Math.PI*2;const p=proj(x+Math.cos(a)*r,0.005,z+Math.sin(a)*r);i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y);}
  ctx.strokeStyle=warna;ctx.globalAlpha=alpha;ctx.lineWidth=lebar;ctx.stroke();ctx.globalAlpha=1;
}
function zigzag(a,b,seed,amp,seg_){
  const r=rng(seed),pts=[a];
  for(let i=1;i<seg_;i++){const k=i/seg_;const dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1;
    const off=(r()-.5)*2*amp;pts.push({x:a.x+dx*k-dy/l*off,y:a.y+dy*k+dx/l*off});}
  pts.push(b);return pts;
}
function petir(pts,tebal,alpha){
  ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineJoin='round';ctx.lineCap='round';
  const jalan=()=>{ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));};
  ctx.globalAlpha=alpha*.5;ctx.strokeStyle=PAL.listrikB;ctx.lineWidth=tebal*4;ctx.filter='blur(8px)';jalan();ctx.stroke();
  ctx.filter='none';ctx.globalAlpha=alpha;ctx.strokeStyle=PAL.listrik;ctx.lineWidth=tebal*1.6;jalan();ctx.stroke();
  ctx.strokeStyle='#FFFFFF';ctx.lineWidth=tebal*.6;jalan();ctx.stroke();
  ctx.restore();
}
function percik(t){
  /* cipratan saat loncat (analitik dari t) */
  const t0=WAKTU.loncat-.02, r=rng(91);
  for(let i=0;i<46;i++){
    const vx=(r()-.5)*1.6, vy=1.4+r()*2.2, vz=(r()-.5)*0.8, sz=.012+r()*.03, d=t-t0-r()*.08;
    if(d<0||d>1.1)continue;
    const x=X0+vx*d, y=vy*d-4.9*d*d, z=vz*d;
    if(y<-0.02)continue;
    const p=proj(x,y,z),s=ppmDi(x,y,z);
    ctx.globalAlpha=clamp(1-d/1.1)*.9;ctx.fillStyle=i%3?'#E8DDC2':'#B9AC86';
    ctx.beginPath();ctx.ellipse(p.x,p.y,sz*s,sz*s*1.3,0,0,7);ctx.fill();
  }
  ctx.globalAlpha=1;
}

/* foreground: ilalang dekat lensa, kabur */
const DEPAN=(()=>{const r=rng(55),a=[];for(let i=0;i<14;i++){const kiri=i<7;a.push({x:kiri?-40+r()*170:W-130+r()*170,h:380+r()*420,b:(r()-.5)*160,w:10+r()*12,ph:r()*6,c:['#3E4524','#4A5229','#2F3519','#5A5A2E'][i%4]});}return a;})();
function ilalangDepan(t){
  ctx.save();ctx.filter='blur(7px)';ctx.lineCap='round';
  for(const d of DEPAN){const sway=Math.sin(t*1.1+d.ph)*22;
    ctx.strokeStyle=d.c;ctx.lineWidth=d.w;ctx.beginPath();ctx.moveTo(d.x,H+20);
    ctx.quadraticCurveTo(d.x+d.b*.3,H-d.h*.6,d.x+d.b+sway,H-d.h);ctx.stroke();}
  ctx.restore();ctx.filter='none';
}

/* ==== [9] PASCA: bloom, sinar, split-tone, tilt-shift, vinyet, grain */
const KECIL=kanvas(270,480),kx=KECIL.getContext('2d');
const BLUR=kanvas(W,H),bx=BLUR.getContext('2d');
const GRAIN=[0,1,2,3].map(s=>{const c=kanvas(540,960),g=c.getContext('2d'),r=rng(100+s),id=g.createImageData(540,960);
  for(let i=0;i<id.data.length;i+=4){const v=r()*255;id.data[i]=id.data[i+1]=id.data[i+2]=v;id.data[i+3]=255;}g.putImageData(id,0,0);return c;});
function pasca(t,kilat){
  /* bloom murah */
  kx.clearRect(0,0,270,480);kx.filter='brightness(.95) contrast(3.2) saturate(1.3)';kx.drawImage(cv,0,0,270,480);kx.filter='none';
  ctx.save();ctx.globalCompositeOperation='screen';ctx.globalAlpha=.16+kilat*.35;ctx.filter='blur(26px)';ctx.drawImage(KECIL,0,0,W,H);ctx.restore();ctx.filter='none';
  /* sinar matahari dari kiri atas */
  const sp=proj(cam.position.x+SUN.x*100,cam.position.y+SUN.y*100,cam.position.z+SUN.z*100);
  ctx.save();ctx.globalCompositeOperation='screen';
  for(let i=0;i<7;i++){const a=0.15+i*0.11+Math.sin(t*.3+i)*.015;
    const gr=ctx.createLinearGradient(sp.x,sp.y,sp.x+Math.cos(a)*1900,sp.y+Math.sin(a)*1900);
    gr.addColorStop(0,'rgba(255,214,160,.20)');gr.addColorStop(1,'rgba(255,214,160,0)');
    ctx.fillStyle=gr;ctx.beginPath();ctx.moveTo(sp.x,sp.y);ctx.lineTo(sp.x+Math.cos(a-.025)*2200,sp.y+Math.sin(a-.025)*2200);ctx.lineTo(sp.x+Math.cos(a+.025)*2200,sp.y+Math.sin(a+.025)*2200);ctx.fill();}
  ctx.restore();
  /* split tone: bayangan teal, sorot hangat */
  ctx.save();ctx.globalCompositeOperation='soft-light';
  const st=ctx.createLinearGradient(0,0,0,H);st.addColorStop(0,'rgba(255,160,90,.22)');st.addColorStop(.55,'rgba(255,190,130,.06)');st.addColorStop(1,'rgba(20,70,95,.5)');
  ctx.fillStyle=st;ctx.fillRect(0,0,W,H);ctx.restore();
  /* tilt-shift: bawah (air dekat lensa) & atas */
  bx.clearRect(0,0,W,H);bx.globalCompositeOperation='source-over';bx.filter='blur(7px)';bx.drawImage(cv,0,0);bx.filter='none';
  bx.globalCompositeOperation='destination-in';const m=bx.createLinearGradient(0,0,0,H);
  m.addColorStop(0,'rgba(0,0,0,.45)');m.addColorStop(.12,'rgba(0,0,0,0)');m.addColorStop(.74,'rgba(0,0,0,0)');m.addColorStop(1,'rgba(0,0,0,1)');
  bx.fillStyle=m;bx.fillRect(0,0,W,H);ctx.drawImage(BLUR,0,0);
  /* aberasi tipis di tepi */
  /* vinyet */
  const vg=ctx.createRadialGradient(W/2,H*.48,H*.28,W/2,H*.5,H*.78);
  vg.addColorStop(0,'rgba(20,14,24,0)');vg.addColorStop(1,'rgba(20,14,24,.55)');ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);
  /* kilat putih-kuning saat setrum kuat */
  if(kilat>0){ctx.save();ctx.globalCompositeOperation='screen';ctx.fillStyle='rgba(255,236,150,'+(kilat*.22)+')';ctx.fillRect(0,0,W,H);ctx.restore();}
  /* grain */
  ctx.save();ctx.globalCompositeOperation='overlay';ctx.globalAlpha=.07;ctx.drawImage(GRAIN[Math.floor(t*30)%4],0,0,W,H);ctx.restore();
}

/* ==== [10] SCENE */
function frame(t){
  t=clamp(t,0,WAKTU.dur);
  kamera(t);cam.updateMatrixWorld();cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
  airMat.uniforms.t.value=t;airMat.uniforms.camP.value.copy(cam.position);
  KABUT.forEach((m,i)=>{m.position.x=m.userData.x0+Math.sin(t*.08+i)*3+t*.6;m.quaternion.copy(cam.quaternion);});
  AWAN.forEach((m,i)=>{m.lookAt(cam.position);m.position.x+=0;});
  PALEM.forEach((g,i)=>{g.children.forEach((c,j)=>{if(j>0)c.rotation.z=Math.sin(t*1.3+i+j)*.03;});});
  REN.render(S,cam);
  ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.filter='none';
  ctx.drawImage(REN.domElement,0,0);

  /* titik acuan bidang tokoh z=0 */
  const o=proj(0,0,0), s=ppmDi(0,0,0), airY=o.y;

  /* riak listrik di air sebelum loncat: listrik kebuang ke air */
  const pra=1-seg(t,WAKTU.loncat-.1,WAKTU.loncat+.2);
  if(pra>0){
    for(let k=0;k<4;k++){const ph=((t*0.55+k/4)%1);
      cincinAir(X0,0,0.12+ph*1.6,(1-ph)*0.8*pra,PAL.listrikB,3+4*(1-ph));}
    /* percikan kecil di air menjauh dari belut */
    const r=rng(Math.floor(t*12)+5);
    ctx.save();ctx.globalCompositeOperation='lighter';
    for(let k=0;k<5;k++){const a=r()*Math.PI*2,d=0.15+r()*0.9;
      const p0=proj(X0+Math.cos(a)*d*.4,0.01,Math.sin(a)*d*.4),p1=proj(X0+Math.cos(a)*d,0.01,Math.sin(a)*d);
      petir(zigzag(p0,p1,k+Math.floor(t*12)*7,6,5),2.2,.55*pra);}
    ctx.restore();
  }
  /* kaiman */
  tempelTokoh(t,o,s,gambarKaiman,airY,null);
  /* riak di sekitar kaiman */
  for(let k=0;k<2;k++){const ph=((t*0.35+k/2)%1);cincinAir(-0.4,0,0.5+ph*0.9,(1-ph)*0.35,'#F3E4C8',2.5);}
  /* percikan kecil mengenai dagu kaiman — tidak terasa */
  if(t>0.9&&t<1.6){const k=Math.floor(t*20);if(k%3===0){const a=proj(-0.02,0.03,0),b=proj(0.08,0.0,0.05);petir(zigzag(a,b,k,5,4),1.6,.6);}}

  /* belut */
  const P=tempelTokoh(t,o,s,gambarBelut,airY,null);
  /* buih di titik belut keluar air */
  const tembus=P.find((p,i)=>i>0&&p.y<=0.0&&P[i-1].y>0);
  if(tembus){const ph=(t*1.3)%1;cincinAir(tembus.x,0,0.1+ph*0.25,(1-ph)*.7,'#F6EBD3',3);
    const q=proj(tembus.x,0,0);ctx.fillStyle='rgba(246,235,211,.55)';ctx.beginPath();ctx.ellipse(q.x,q.y,0.13*s,0.025*s,0,0,7);ctx.fill();}
  percik(t);

  /* tumbukan: bintang putih kecil */
  const kk=seg(t,WAKTU.kena,WAKTU.kena+.3);
  if(kk>0&&kk<1){const p=proj(KEPALA_K.x,KEPALA_K.y,0);ctx.save();ctx.translate(p.x,p.y);ctx.globalAlpha=1-kk;ctx.strokeStyle='#FFF6DE';ctx.lineWidth=8;ctx.lineCap='round';
    for(let i=0;i<8;i++){const a=i/8*Math.PI*2;ctx.beginPath();ctx.moveTo(Math.cos(a)*(40+kk*60),Math.sin(a)*(40+kk*60));ctx.lineTo(Math.cos(a)*(70+kk*120),Math.sin(a)*(70+kk*120));ctx.stroke();}
    ctx.restore();}

  /* setrum langsung ke badan musuh */
  let kilat=0;
  if(t>WAKTU.setrum&&t<WAKTU.reda){
    const kuat=t>WAKTU.kuat, f=Math.floor(t*24);
    const n=kuat?7:3;
    const dagu=proj(P[0].x,P[0].y-0.06,0);
    for(let i=0;i<n;i++){const r=rng(f*31+i);
      /* dari badan belut ke kepala/badan kaiman */
      const bi=Math.floor(r()*10)+1,src=proj(P[bi].x,P[bi].y,0);
      const tgt=proj(-0.85+r()*0.9,0.02+r()*0.17,0);
      petir(zigzag(i<2?dagu:src,tgt,f*13+i,kuat?26:16,7),kuat?5:3.5,kuat?1:.8);
    }
    /* busur kecil menyusuri badan belut */
    for(let i=0;i<(kuat?4:2);i++){const r=rng(f*7+i+300);const a=Math.floor(r()*18)+2,b=Math.min(a+5,28);
      petir(zigzag(proj(P[a].x,P[a].y,0),proj(P[b].x,P[b].y,0),f*5+i,10,5),2.4,.8);}
    kilat=kuat?(0.55+0.45*Math.abs(Math.sin(t*40))):0.15;
  }
  /* asap setelah reda */
  if(t>WAKTU.reda-.05){const r=rng(77);
    for(let i=0;i<7;i++){const d=t-WAKTU.reda+.05-r()*.2;if(d<0)continue;
      const x=-0.7+r()*0.7,y=0.2+d*0.35+r()*0.05,p=proj(x+Math.sin(d*3+i)*.04,y,0),rr=(0.05+d*0.12)*s;
      ctx.globalAlpha=clamp(.55-d*.6);ctx.fillStyle='#5E5A55';ctx.beginPath();ctx.arc(p.x,p.y,rr,0,7);ctx.fill();}
    ctx.globalAlpha=1;}

  ilalangDepan(t);
  pasca(t,kilat);
}
const SCENE={dur:WAKTU.dur,frame};
window.__frame=t=>{frame(t);return true;};

/* ==== [11] PEMUTAR */
const vo=document.getElementById('vo'),btn=document.getElementById('play'),pos=document.getElementById('pos'),tm=document.getElementById('tm');
let main=false,t0=0,tNow=0;
function tampil(t){tNow=t;frame(t);pos.value=Math.round(t/SCENE.dur*1000);tm.textContent=t.toFixed(2)+' dtk';}
function loop(){if(!main)return;let t=(performance.now()-t0)/1000;
  if(t>=SCENE.dur){main=false;btn.textContent='▶ Putar';vo.pause();tampil(SCENE.dur);return;}
  tampil(t);requestAnimationFrame(loop);}
btn.onclick=()=>{document.getElementById('sheet').style.display='none';
  if(main){main=false;vo.pause();btn.textContent='▶ Putar';return;}
  if(tNow>=SCENE.dur-.01)tNow=0;
  main=true;btn.textContent='❚❚ Jeda';t0=performance.now()-tNow*1000;
  try{vo.currentTime=tNow;vo.play().catch(()=>{});}catch(e){}
  requestAnimationFrame(loop);};
pos.oninput=()=>{main=false;vo.pause();btn.textContent='▶ Putar';tampil(pos.value/1000*SCENE.dur);};
document.getElementById('full').onclick=()=>{document.body.classList.toggle('fs');if(document.body.classList.contains('fs')&&document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>{});};
document.getElementById('wrap').onclick=()=>{if(document.body.classList.contains('fs')){document.body.classList.remove('fs');if(document.fullscreenElement)document.exitFullscreen();}};
document.getElementById('lembar').onclick=()=>{const sh=document.getElementById('sheet');
  if(sh.style.display==='flex'){sh.style.display='none';return;}
  main=false;vo.pause();btn.textContent='▶ Putar';sh.innerHTML='';
  LEMBAR.forEach(tt=>{frame(tt);const d=document.createElement('div'),c=kanvas(540,960);c.getContext('2d').drawImage(cv,0,0,540,960);d.appendChild(c);
    const l=document.createElement('span');l.textContent=tt.toFixed(1)+' dtk';d.appendChild(l);sh.appendChild(d);});
  sh.style.display='flex';frame(tNow);};
document.fonts.ready.then(()=>tampil(0.4));
</script>
</body>
</html>
