/* ==== [7] TOKOH 2D CUTOUT (satuan meter, sumbu y ke atas, titik asal = jangkar dunia) */
const v3=new THREE.Vector3();
function proj(x,y,z){v3.set(x,y,z).project(cam);return {x:(v3.x+1)/2*W,y:(1-v3.y)/2*H};}
function ppmDi(x,y,z){v3.set(x,y,z).applyMatrix4(cam.matrixWorldInverse);return H/(2*Math.tan(cam.fov*Math.PI/360)*Math.max(.05,-v3.z));}
function mix(a,b,k){const pa=parseInt(a.slice(1),16),pb=parseInt(b.slice(1),16);
  const r=Math.round(lerp(pa>>16,pb>>16,k)),gg=Math.round(lerp((pa>>8)&255,(pb>>8)&255,k)),bb=Math.round(lerp(pa&255,pb&255,k));
  return 'rgb('+r+','+gg+','+bb+')';}
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.lineTo(x+w-r,y);g.quadraticCurveTo(x+w,y,x+w,y+r);g.lineTo(x+w,y+h-r);g.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
  g.lineTo(x+r,y+h);g.quadraticCurveTo(x,y+h,x,y+h-r);g.lineTo(x,y+r);g.quadraticCurveTo(x,y,x+r,y);g.closePath();}

const OFF=kanvas(W,H), ox=OFF.getContext('2d');
const RIM=kanvas(W,H), rx=RIM.getContext('2d');
let RIMDX=7, TINT_ATAS='rgba(255,196,130,.16)', TINT_BAWAH='rgba(40,30,60,.14)';
/* gambar tokoh: fn(g,t,s) di ruang lokal; opsi air (y dunia permukaan air), mode 'lumpur' | 'tangki' */
function tempel(t,J,fn,op={}){
  const o=J?proj(J.x,J.y,J.z):{x:W/2,y:H*.6}, s=J?ppmDi(J.x,J.y,J.z):400;
  ox.setTransform(1,0,0,1,0,0);ox.globalCompositeOperation='source-over';ox.globalAlpha=1;ox.clearRect(0,0,W,H);
  if(J)ox.setTransform(s*(op.flip?-1:1),0,0,-s,o.x,o.y);
  const hasil=fn(ox,t,s);
  ox.setTransform(1,0,0,1,0,0);
  ox.globalCompositeOperation='source-atop';
  const gr=ox.createLinearGradient(0,o.y-1.6*s,0,o.y+0.2*s);gr.addColorStop(0,TINT_ATAS);gr.addColorStop(1,TINT_BAWAH);
  ox.fillStyle=gr;ox.fillRect(0,0,W,H);
  if(op.tint){ox.fillStyle=op.tint;ox.fillRect(0,0,W,H);}
  ox.globalCompositeOperation='source-over';
  if(RIMDX){rx.setTransform(1,0,0,1,0,0);rx.globalCompositeOperation='source-over';rx.clearRect(0,0,W,H);
    rx.drawImage(OFF,0,0);rx.globalCompositeOperation='destination-out';rx.drawImage(OFF,RIMDX,3);
    rx.globalCompositeOperation='source-in';rx.fillStyle=PAL.rim;rx.fillRect(0,0,W,H);
    ox.globalAlpha=.7;ox.drawImage(RIM,0,0);ox.globalAlpha=1;}
  if(op.air==null){ctx.drawImage(OFF,0,0);return hasil;}
  const airY=proj(J.x,op.air,J.z).y;
  ctx.save();ctx.beginPath();ctx.rect(0,0,W,airY);ctx.clip();ctx.drawImage(OFF,0,0);ctx.restore();
  ctx.save();ctx.beginPath();ctx.rect(0,airY,W,H-airY);ctx.clip();
  if(op.mode==='tangki'){
    ctx.globalAlpha=.85;ctx.filter='saturate(.7) brightness(.85) hue-rotate(-10deg)';ctx.drawImage(OFF,0,0);
  }else{
    if(op.pantul!==false){ctx.save();ctx.translate(0,airY*2);ctx.scale(1,-1);ctx.globalAlpha=.12;ctx.filter='blur(4px)';ctx.drawImage(OFF,0,0);ctx.restore();}
    ctx.globalAlpha=op.bawah||.16;ctx.filter=op.bawahFilter||'blur(5px) brightness(.35)';ctx.drawImage(OFF,0,5);
  }
  ctx.restore();ctx.filter='none';ctx.globalAlpha=1;
  return hasil;
}

/* --- jalur belut: tegak dari air (x0) lalu busur Bézier ke sasaran */
function buatJalur(x0,BZ,vert){
  const bez=u=>{const a=1-u;return{x:a*a*a*BZ[0].x+3*a*a*u*BZ[1].x+3*a*u*u*BZ[2].x+u*u*u*BZ[3].x,
                                   y:a*a*a*BZ[0].y+3*a*a*u*BZ[1].y+3*a*u*u*BZ[2].y+u*u*u*BZ[3].y};};
  const LUT=[{u:0,s:0}];let s=0,p=bez(0);for(let i=1;i<=160;i++){const q=bez(i/160);s+=Math.hypot(q.x-p.x,q.y-p.y);LUT.push({u:i/160,s});p=q;}
  const ARC=s;
  const f=sig=>{if(sig<=vert)return{x:x0+Math.sin(sig*3.1)*0.03,y:BZ[0].y+sig-vert};
    const ss=Math.min(sig-vert,ARC);let i=1;while(i<LUT.length-1&&LUT[i].s<ss)i++;
    const a=LUT[i-1],b=LUT[i];return bez(lerp(a.u,b.u,(ss-a.s)/((b.s-a.s)||1)));};
  f.ARC=ARC;f.VERT=vert;return f;
}
function titikBelut(jalur,sh,t,panjang,goyang,shock){
  const n=30,P=[];
  for(let i=0;i<=n;i++){const p=jalur(sh-i/n*panjang);p.x+=Math.sin(t*3+i*.5)*goyang*(i/n);P.push(p);}
  if(shock>0)for(let i=1;i<=n;i++){const a=P[i-1],b=P[i];const dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1;
    const g=Math.sin(i*0.55+t*48)*0.010*shock;P[i].x+=-dy/l*g;P[i].y+=dx/l*g;}
  return P;
}
function radius(i,n,R){const k=i/n;return k<.12?R:lerp(R,R*0.21,(k-.12)/.88);}
/* gambar belut dari titik tulang (kepala = P[0]) */
function gambarBelut(g,t,s,P,op={}){
  const n=P.length-1,R=op.R||0.105,squash=op.squash||1;
  const L=[],Rr=[],NN=[];
  for(let i=0;i<=n;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(n,i+1)];
    let dx=b.x-a.x,dy=b.y-a.y;const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;
    const nx=-dy,ny=dx,r=radius(i,n,R)*(i<6?squash:1);
    NN.push({nx,ny,r});L.push({x:P[i].x+nx*r,y:P[i].y+ny*r});Rr.push({x:P[i].x-nx*r,y:P[i].y-ny*r});}
  const poly=(A,B)=>{g.beginPath();g.moveTo(A[0].x,A[0].y);for(const q of A)g.lineTo(q.x,q.y);for(let i=B.length-1;i>=0;i--)g.lineTo(B[i].x,B[i].y);g.closePath();};
  const lw=10/s;g.lineJoin='round';g.lineCap='round';
  const r0=radius(0,n,R)*squash;
  poly(L,Rr);g.strokeStyle=PAL.garis;g.lineWidth=lw*2;g.stroke();
  g.beginPath();g.arc(P[0].x,P[0].y,r0*1.08,0,7);g.stroke();
  poly(L,Rr);g.fillStyle=PAL.belut;g.fill();g.beginPath();g.arc(P[0].x,P[0].y,r0*1.08,0,7);g.fill();
  const hd={x:P[0].x-P[1].x,y:P[0].y-P[1].y};const hl=Math.hypot(hd.x,hd.y)||1;hd.x/=hl;hd.y/=hl;
  const sgn=op.perutAtas?((NN[1].ny<0)?-1:1):((NN[1].ny<0)?1:-1);
  g.save();poly(L,Rr);g.arc(P[0].x,P[0].y,r0*1.08,0,7);g.clip();
  const B1=[],B2=[],m=Math.floor(n*.7);
  for(let i=0;i<=m;i++){const q=NN[i];B1.push({x:P[i].x+q.nx*q.r*sgn*0.05,y:P[i].y+q.ny*q.r*sgn*0.05});B2.push({x:P[i].x+q.nx*q.r*sgn*1.3,y:P[i].y+q.ny*q.r*sgn*1.3});}
  poly(B1,B2);const gp=g.createLinearGradient(P[0].x,P[0].y,P[m].x,P[m].y);
  gp.addColorStop(0,PAL.perut);gp.addColorStop(.7,PAL.perutG);gp.addColorStop(1,'rgba(201,115,58,0)');g.fillStyle=gp;g.fill();
  const D1=[],D2=[];for(let i=0;i<=n;i++){const q=NN[i];D1.push({x:P[i].x-q.nx*q.r*sgn*0.55,y:P[i].y-q.ny*q.r*sgn*0.55});D2.push({x:P[i].x-q.nx*q.r*sgn*1.3,y:P[i].y-q.ny*q.r*sgn*1.3});}
  poly(D1,D2);g.fillStyle=PAL.belutG;g.fill();
  g.fillStyle=PAL.belutT;for(let i=5;i<n;i+=3){const q=NN[i];g.beginPath();g.arc(P[i].x-q.nx*q.r*sgn*0.2,P[i].y-q.ny*q.r*sgn*0.2,q.r*0.16,0,7);g.fill();}
  g.restore();
  /* wajah deadpan */
  const up={x:-NN[0].nx*sgn,y:-NN[0].ny*sgn},k=R/0.105;
  const ex=P[0].x-hd.x*0.01*k+up.x*0.045*k, ey=P[0].y-hd.y*0.01*k+up.y*0.045*k;
  g.lineWidth=lw*.9;g.strokeStyle=PAL.garis;
  const sipit=op.sipit||0;
  if(op.kedip){g.beginPath();g.moveTo(ex-hd.x*.03*k,ey-hd.y*.03*k);g.lineTo(ex+hd.x*.03*k,ey+hd.y*.03*k);g.stroke();}
  else{g.fillStyle='#FFFFFF';g.beginPath();g.arc(ex,ey,0.03*k,0,7);g.fill();g.stroke();
    g.fillStyle='#1B120C';g.beginPath();g.arc(ex+hd.x*.008*k+(op.lirik||0)*.01,ey+hd.y*.008*k,0.011*k,0,7);g.fill();
    if(sipit>0){/* kelopak turun: tatapan datar */
      g.save();g.beginPath();g.arc(ex,ey,0.03*k,0,7);g.clip();g.fillStyle=PAL.belut;
      g.beginPath();g.arc(ex+up.x*0.06*k*(1-sipit*.8),ey+up.y*0.06*k*(1-sipit*.8),0.045*k,0,7);g.fill();g.restore();
      g.beginPath();g.arc(ex,ey,0.03*k,0,7);g.stroke();}}
  const mx=P[0].x+hd.x*0.06*k-up.x*0.035*k, my=P[0].y+hd.y*0.06*k-up.y*0.035*k;
  g.beginPath();g.moveTo(mx,my);g.lineTo(mx-hd.x*0.075*k,my-hd.y*0.075*k);g.stroke();
  g.fillStyle=PAL.pipi;g.globalAlpha=.45;g.beginPath();g.ellipse(P[0].x-hd.x*0.035*k-up.x*0.01*k,P[0].y-hd.y*0.035*k-up.y*0.01*k,0.022*k,0.014*k,Math.atan2(hd.y,hd.x),0,7);g.fill();g.globalAlpha=1;
  return P;
}

/* --- Kaiman (menghadap kanan, setengah terendam); waktu dari WK */
let WK=null;
function kaimanPath(g){g.beginPath();g.moveTo(-0.88,-0.10);g.bezierCurveTo(-0.90,0.10,-0.82,0.19,-0.68,0.20);g.lineTo(-0.14,0.145);
  g.bezierCurveTo(-0.02,0.14,0.06,0.115,0.065,0.065);g.bezierCurveTo(0.07,0.02,0.01,0.005,-0.09,0.005);g.lineTo(-0.88,-0.10);g.closePath();}
function gambarKaiman(g,t,s){
  const K=WK,lw=10/s;g.lineJoin='round';g.lineCap='round';
  const kaget=seg(t,K.kena,K.kena+.12),s1=t>K.setrum&&t<K.reda,kuat=t>K.kuat&&t<K.reda;
  const rangka=kuat&&Math.floor(t*14)%2===0, hangus=seg(t,K.reda-.05,K.reda+.1);
  const kaku=s1?Math.sin(t*63)*0.006*(kuat?1.6:1):0;
  g.save();g.translate(kaku,Math.abs(kaku)*.5+(kuat?0.015:0));g.translate(-0.4,0);g.scale(1.25,1.25);g.translate(0.4,0);
  g.fillStyle=rangka?'#1D2240':PAL.kaimanG;g.strokeStyle=PAL.garis;g.lineWidth=lw;
  g.beginPath();g.moveTo(-0.85,-0.05);g.bezierCurveTo(-1.2,0.06,-1.8,0.05,-2.6,0.0);g.lineTo(-2.6,-0.2);g.lineTo(-0.85,-0.2);g.closePath();g.fill();g.stroke();
  for(let i=0;i<9;i++){const x=-0.95-i*0.17,y=0.045-i*0.003;g.beginPath();g.moveTo(x-0.06,y-0.01);g.quadraticCurveTo(x,y+0.07,x+0.06,y-0.01);g.closePath();
    g.fillStyle=rangka?'#2A3060':PAL.kaiman;g.fill();g.stroke();}
  kaimanPath(g);g.fillStyle=rangka?'#1D2240':(hangus>0?mix(PAL.kaiman,'#3B3A30',hangus):PAL.kaiman);g.fill();
  g.save();kaimanPath(g);g.clip();
  if(!rangka){g.fillStyle=hangus>0?mix(PAL.kaimanG,'#2A2922',hangus):PAL.kaimanG;g.fillRect(-1,-0.2,1.2,0.25);
    g.fillStyle=PAL.kaimanT;g.globalAlpha=.6;g.beginPath();g.ellipse(-0.4,0.16,0.28,0.018,-0.06,0,7);g.fill();g.globalAlpha=1;
    g.strokeStyle=PAL.kaimanG;g.lineWidth=lw*.5;for(let i=0;i<5;i++){g.beginPath();g.arc(-0.5+i*0.08,0.13,0.02,Math.PI,0);g.stroke();}
  }else{g.fillStyle='#F4F1E6';g.strokeStyle='#F4F1E6';g.lineWidth=lw*1.3;
    g.beginPath();g.moveTo(-0.8,0.02);g.bezierCurveTo(-0.8,0.13,-0.72,0.16,-0.64,0.16);g.lineTo(-0.15,0.11);
    g.bezierCurveTo(-0.04,0.10,0.02,0.08,0.02,0.05);g.lineTo(-0.12,0.04);g.lineTo(-0.62,0.03);g.closePath();g.stroke();
    g.beginPath();g.arc(-0.6,0.12,0.03,0,7);g.fill();for(let i=0;i<6;i++)g.fillRect(-0.55+i*0.08,0.06,0.04,0.02);}
  g.restore();
  g.strokeStyle=PAL.garis;g.lineWidth=lw;kaimanPath(g);g.stroke();
  g.beginPath();g.moveTo(-0.62,0.035);g.quadraticCurveTo(-0.3,0.05,0.03,0.04);g.stroke();
  g.fillStyle='#FFF8EE';g.lineWidth=lw*.6;
  for(let i=0;i<7;i++){const x=-0.42+i*0.065;g.beginPath();g.moveTo(x,0.043);g.lineTo(x+0.016,0.012);g.lineTo(x+0.032,0.045);g.closePath();g.fill();g.stroke();}
  g.lineWidth=lw;g.fillStyle=rangka?'#1D2240':PAL.kaiman;g.beginPath();g.arc(-0.01,0.14,0.028,Math.PI*1.05,Math.PI*2.05);g.fill();g.stroke();
  g.fillStyle=PAL.garis;g.beginPath();g.arc(-0.005,0.15,0.007,0,7);g.fill();
  const ex=-0.6,ey=0.235;
  g.fillStyle=rangka?'#1D2240':PAL.kaiman;g.beginPath();g.arc(ex,ey-0.01,0.075,Math.PI*0.95,Math.PI*2.05);g.fill();g.stroke();
  if((t>K.reda+.05)||kuat){g.strokeStyle=rangka?'#F4F1E6':PAL.garis;g.lineWidth=lw*1.1;
    g.beginPath();g.moveTo(ex-0.035,ey+0.03);g.lineTo(ex+0.01,ey+0.01);g.lineTo(ex-0.035,ey-0.012);g.stroke();
  }else{const r=0.042+kaget*0.012;
    g.fillStyle='#FFFFFF';g.beginPath();g.arc(ex,ey+0.01,r,0,7);g.fill();g.strokeStyle=PAL.garis;g.lineWidth=lw*.9;g.stroke();
    g.fillStyle='#1B120C';g.beginPath();g.arc(ex+0.012+kaget*.008,ey+0.008,0.012-kaget*0.003,0,7);g.fill();
    const kedip=(K.kedipK||[]).some(x=>Math.abs(t-x)<.07)?1:0, lid=kedip?1:lerp(0.45,0.0,kaget);
    if(lid>0){g.save();g.beginPath();g.arc(ex,ey+0.01,r,0,7);g.clip();g.fillStyle=PAL.kaiman;g.fillRect(ex-r,ey+0.01+r*(1-2*lid),2*r,r*2*lid);g.restore();
      g.strokeStyle=PAL.garis;g.beginPath();g.moveTo(ex-r,ey+0.01+r*(1-2*lid));g.lineTo(ex+r,ey+0.01+r*(1-2*lid));g.stroke();}}
  if(!rangka){g.fillStyle=PAL.pipi;g.globalAlpha=.35;g.beginPath();g.ellipse(-0.5,0.08,0.04,0.02,0,0,7);g.fill();g.globalAlpha=1;}
  g.restore();
}

/* --- Kuda cutout (menghadap kanan, kaki di y=0) */
const WARNA_KUDA=[['#A0673E','#7A4A2A','#3E2A1E','#C99A6E'],['#6E4A34','#523624','#2A1C14','#9A7458'],['#D9C8B0','#B3A08A','#8A7462','#F0E6D6'],
  ['#3E3430','#2A2220','#141010','#6A5A52'],['#B98A52','#8E6638','#5A3E22','#E0BE8E'],['#8E8478','#6E655C','#3A342E','#B6ADA2']];
function gambarKuda(g,t,s,o){
  const lw=10/s,[cB,cG,cM,cT]=o.warna;g.lineJoin='round';g.lineCap='round';g.strokeStyle=PAL.garis;g.lineWidth=lw;
  const ph=o.fase||0,amp=0.42*(o.lari||0),bob=Math.abs(Math.sin(ph))*0.05*(o.lari||0)+(o.getar?Math.sin(t*60)*0.012:0);
  const kaki=(x,off,jauh)=>{const a=Math.sin(ph+off)*amp+(o.kaku?Math.sin(t*55+x*9)*0.08:0);g.save();g.translate(x,0.8+bob);g.rotate(a);
    g.fillStyle=jauh?cG:cB;rr(g,-0.055,-0.8,0.11,0.82,0.05);g.fill();g.stroke();
    g.fillStyle='#3A2A22';rr(g,-0.06,-0.82,0.12,0.1,0.03);g.fill();g.stroke();g.restore();};
  kaki(0.42,Math.PI,true);kaki(-0.46,0,true);
  /* ekor */
  const ek=Math.sin(t*4+ph)*0.08;
  g.beginPath();g.moveTo(-0.62,1.06+bob);g.quadraticCurveTo(-0.98,1.0+bob,-0.92+ek,0.52+bob);g.strokeStyle=PAL.garis;g.lineWidth=0.11+lw*2;g.stroke();
  g.strokeStyle=cM;g.lineWidth=0.11;g.stroke();g.lineWidth=lw;
  /* badan */
  g.beginPath();g.ellipse(0,0.98+bob,0.7,0.3,0,0,7);g.fillStyle=cB;g.fill();
  g.save();g.beginPath();g.ellipse(0,0.98+bob,0.7,0.3,0,0,7);g.clip();g.fillStyle=cG;g.fillRect(-0.8,0.6+bob,1.6,0.2);
  g.fillStyle=cT;g.globalAlpha=.5;g.beginPath();g.ellipse(-0.1,1.2+bob,0.4,0.05,0,0,7);g.fill();g.globalAlpha=1;g.restore();
  g.strokeStyle=PAL.garis;g.beginPath();g.ellipse(0,0.98+bob,0.7,0.3,0,0,7);g.stroke();
  if(o.penunggang)gambarPenunggang(g,t,s,bob,o);
  kaki(0.52,0,false);kaki(-0.36,Math.PI,false);
  /* leher */
  g.beginPath();g.moveTo(0.38,1.18+bob);g.lineTo(0.66,0.86+bob);g.lineTo(1.0,1.48+bob);g.lineTo(0.8,1.7+bob);g.closePath();g.fillStyle=cB;g.fill();g.stroke();
  g.fillStyle=cM;g.beginPath();g.moveTo(0.36,1.2+bob);for(let i=0;i<=6;i++){const k=i/6;g.lineTo(lerp(0.36,0.78,k)+(i%2?-0.05:0),lerp(1.2,1.72,k)+(i%2?0.04:0)+bob);}
  g.lineTo(0.84,1.66+bob);g.lineTo(0.42,1.14+bob);g.closePath();g.fill();g.stroke();
  /* kepala */
  g.save();g.translate(0.94,1.62+bob);g.rotate(-0.78+(o.angguk||0));
  g.fillStyle=cB;g.beginPath();g.moveTo(-0.12,0.1);g.lineTo(-0.2,0.32);g.lineTo(0.02,0.14);g.closePath();g.fill();g.stroke();
  rr(g,-0.17,-0.16,0.66,0.32,0.14);g.fill();g.stroke();
  g.save();rr(g,-0.17,-0.16,0.66,0.32,0.14);g.clip();g.fillStyle=cG;g.fillRect(-0.2,-0.2,0.8,0.1);g.fillStyle=cT;g.beginPath();g.arc(0.44,0,0.15,0,7);g.fill();g.restore();
  rr(g,-0.17,-0.16,0.66,0.32,0.14);g.stroke();
  g.fillStyle=PAL.garis;g.beginPath();g.arc(0.43,0.06,0.018,0,7);g.fill();
  g.beginPath();g.moveTo(0.44,-0.09);g.lineTo(0.3,-0.1);g.stroke();
  const ex=0.0,ey=0.06;
  if(o.wajah==='><'){g.lineWidth=lw*1.1;g.beginPath();g.moveTo(ex-0.04,ey+0.035);g.lineTo(ex+0.01,ey);g.lineTo(ex-0.04,ey-0.035);g.stroke();}
  else{const r=o.wajah==='kaget'?0.06:0.045;g.fillStyle='#fff';g.beginPath();g.arc(ex,ey,r,0,7);g.fill();g.lineWidth=lw*.9;g.stroke();
    g.fillStyle='#1B120C';g.beginPath();g.arc(ex+0.012,ey,o.wajah==='kaget'?0.012:0.016,0,7);g.fill();
    if(o.wajah!=='kaget'&&!o.kedip){g.save();g.beginPath();g.arc(ex,ey,r,0,7);g.clip();g.fillStyle=cB;g.fillRect(ex-r,ey+r*0.15,2*r,r);g.restore();
      g.beginPath();g.moveTo(ex-r,ey+r*0.15);g.lineTo(ex+r,ey+r*0.15);g.stroke();}
    if(o.kedip){g.fillStyle=cB;g.beginPath();g.arc(ex,ey,r+0.002,0,7);g.fill();g.beginPath();g.moveTo(ex-r,ey);g.lineTo(ex+r,ey);g.stroke();}}
  g.fillStyle=PAL.pipi;g.globalAlpha=.35;g.beginPath();g.ellipse(0.18,-0.06,0.05,0.025,0,0,7);g.fill();g.globalAlpha=1;
  g.restore();
}
function gambarPenunggang(g,t,s,bob,o){
  const lw=10/s;g.strokeStyle=PAL.garis;g.lineWidth=lw;
  const sw=Math.sin(t*5+(o.fase||0))*0.25;
  /* kaki */
  g.fillStyle='#4A5A6E';rr(g,-0.02,0.82+bob,0.1,0.42,0.04);g.fill();g.stroke();
  /* badan */
  g.fillStyle='#F1E8D6';rr(g,-0.16,1.2+bob,0.3,0.42,0.08);g.fill();g.stroke();
  /* tongkat + lengan */
  g.save();g.translate(0.08,1.52+bob);g.rotate(0.5+sw);
  g.strokeStyle=PAL.garis;g.lineWidth=0.035+lw*2;g.beginPath();g.moveTo(0.18,-0.2);g.lineTo(0.18,0.95);g.stroke();
  g.strokeStyle='#8A6A3E';g.lineWidth=0.035;g.stroke();g.lineWidth=lw;g.strokeStyle=PAL.garis;
  g.fillStyle='#F1E8D6';rr(g,-0.04,-0.05,0.24,0.08,0.04);g.fill();g.stroke();
  g.fillStyle='#C98E64';g.beginPath();g.arc(0.19,0,0.045,0,7);g.fill();g.stroke();g.restore();
  /* kepala + topi llanero */
  const hx=0.0,hy=1.82+bob;
  g.fillStyle='#C98E64';g.beginPath();g.arc(hx,hy,0.16,0,7);g.fill();g.stroke();
  g.fillStyle=PAL.garis;g.beginPath();g.arc(hx+0.07,hy+0.01,0.016,0,7);g.fill();
  g.beginPath();g.moveTo(hx+0.05,hy-0.07);g.lineTo(hx+0.12,hy-0.07);g.stroke();
  g.fillStyle='#D8B76A';g.beginPath();g.ellipse(hx,hy+0.11,0.32,0.055,0,0,7);g.fill();g.stroke();
  rr(g,hx-0.14,hy+0.12,0.28,0.15,0.06);g.fill();g.stroke();
  g.fillStyle='#7A3A2A';g.fillRect(hx-0.14,hy+0.14,0.28,0.03);
}

/* --- Penjelajah (dilihat dari belakang, wajah tidak digambar) */
function gambarPenjelajah(g,t,s,o){
  const lw=10/s;g.lineJoin='round';g.lineCap='round';g.strokeStyle=PAL.garis;g.lineWidth=lw;
  const tulis=Math.sin(t*9)*0.015*(o.tulis||0), tol=(o.toleh||0);
  /* lengan kiri (pegang buku) */
  g.fillStyle='#2F3A55';rr(g,-0.38,0.95,0.13,0.5,0.06);g.fill();g.stroke();
  /* mantel berekor */
  g.fillStyle='#2F3A55';g.beginPath();g.moveTo(-0.27,1.48);g.lineTo(0.27,1.48);g.lineTo(0.34,0.55);g.lineTo(0.04,0.45);g.lineTo(0,0.62);g.lineTo(-0.04,0.45);g.lineTo(-0.34,0.55);g.closePath();g.fill();g.stroke();
  g.save();g.beginPath();g.moveTo(-0.27,1.48);g.lineTo(0.27,1.48);g.lineTo(0.34,0.55);g.lineTo(-0.34,0.55);g.closePath();g.clip();
  g.fillStyle='#243048';g.fillRect(0.05,0.4,0.4,1.2);g.restore();
  g.beginPath();g.moveTo(0,1.46);g.lineTo(0,0.62);g.stroke();
  /* kerah */
  g.fillStyle='#3A4868';rr(g,-0.13,1.42,0.26,0.1,0.04);g.fill();g.stroke();
  /* lengan kanan menulis */
  g.save();g.translate(0.27,1.4);g.rotate(-0.25+tulis*4);g.fillStyle='#2F3A55';rr(g,-0.065,-0.5,0.13,0.52,0.06);g.fill();g.stroke();g.restore();
  /* buku catatan di depan (sedikit terlihat) */
  g.fillStyle='#E8DCC0';rr(g,-0.32,0.98,0.2,0.14,0.02);g.fill();g.stroke();
  /* kepala belakang */
  g.save();g.translate(0,1.66);g.rotate(tol*0.15);
  g.fillStyle='#E2B48C';g.beginPath();g.ellipse(-0.13*(tol>0?1:-1)*Math.abs(tol),0,0.035,0.05,0,0,7);g.fill();g.stroke();
  g.fillStyle='#6B4A2E';g.beginPath();g.arc(0,0,0.15,0,7);g.fill();g.stroke();
  g.strokeStyle='#4E3420';g.lineWidth=lw*.6;for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(i*0.045,0.1);g.quadraticCurveTo(i*0.05+0.02,0,i*0.045,-0.12);g.stroke();}
  g.strokeStyle=PAL.garis;g.lineWidth=lw;
  /* topi bundar */
  g.fillStyle='#22201E';g.beginPath();g.ellipse(0,0.1,0.24,0.045,0,0,7);g.fill();g.stroke();
  rr(g,-0.13,0.1,0.26,0.17,0.08);g.fill();g.stroke();g.fillStyle='#5A3A2A';g.fillRect(-0.13,0.12,0.26,0.035);
  g.restore();
}

/* --- Cendekia (gaya: 'wig' abad 19 / 'kumis' abad 20) */
function gambarCendekia(g,t,s,o){
  const lw=10/s;g.lineJoin='round';g.lineCap='round';g.strokeStyle=PAL.garis;g.lineWidth=lw;
  const geleng=o.geleng?Math.sin(t*9+o.fase)*0.16*o.geleng:0;
  const [jas,jasG]=o.jas;
  /* badan */
  g.fillStyle=jas;g.beginPath();g.moveTo(-0.32,0.45);g.lineTo(-0.26,1.2);g.quadraticCurveTo(0,1.3,0.26,1.2);g.lineTo(0.32,0.45);g.closePath();g.fill();g.stroke();
  g.save();g.clip();g.fillStyle=jasG;g.fillRect(0.08,0.4,0.4,1);g.restore();
  g.fillStyle='#F4EFE4';g.beginPath();g.moveTo(-0.09,1.22);g.lineTo(0,0.95);g.lineTo(0.09,1.22);g.closePath();g.fill();g.stroke();
  if(o.gaya==='wig'){g.fillStyle='#F4EFE4';g.beginPath();g.moveTo(-0.05,1.12);g.quadraticCurveTo(0,1.0,0.05,1.12);g.fill();g.stroke();}
  else{g.fillStyle='#7A2E25';g.beginPath();g.moveTo(0,1.17);g.lineTo(-0.04,1.07);g.lineTo(0,0.93);g.lineTo(0.04,1.07);g.closePath();g.fill();g.stroke();}
  /* lengan bersedekap */
  g.fillStyle=jasG;rr(g,-0.28,0.78,0.56,0.14,0.07);g.fill();g.stroke();
  g.fillStyle='#E9BE96';g.beginPath();g.arc(-0.26,0.85,0.05,0,7);g.arc(0.26,0.85,0.05,0,7);g.fill();
  /* kepala */
  g.save();g.translate(0,1.5);g.rotate(geleng);
  if(o.gaya==='wig'){g.fillStyle='#EDE8DE';for(const [x,y] of [[-0.2,0.02],[0.2,0.02],[-0.21,-0.1],[0.21,-0.1],[-0.18,0.13],[0.18,0.13]]){g.beginPath();g.arc(x,y,0.07,0,7);g.fill();g.stroke();}}
  g.fillStyle='#E9BE96';g.beginPath();g.arc(0,0,0.2,0,7);g.fill();g.stroke();
  if(o.gaya==='wig'){g.fillStyle='#EDE8DE';g.beginPath();g.arc(0,0.08,0.19,Math.PI*0.05,Math.PI*0.95);g.fill();g.stroke();}
  else{g.fillStyle='#3A2A22';g.beginPath();g.arc(0,0.06,0.2,Math.PI*0.1,Math.PI*0.9);g.fill();g.stroke();}
  /* mata titik + alis */
  const al=o.alis||0;
  g.fillStyle=PAL.garis;g.beginPath();g.arc(-0.07,0.0,0.017,0,7);g.arc(0.07,0.0,0.017,0,7);g.fill();
  g.beginPath();g.moveTo(-0.11,0.06+al*0.03);g.lineTo(-0.03,0.055);g.moveTo(0.03,0.055);g.lineTo(0.11,0.06+al*0.05);g.stroke();
  if(o.kacamata){g.lineWidth=lw*.7;g.beginPath();g.arc(-0.07,0,0.045,0,7);g.moveTo(0.115,0);g.arc(0.07,0,0.045,0,7);g.moveTo(-0.025,0.005);g.lineTo(0.025,0.005);g.stroke();g.lineWidth=lw;}
  if(o.gaya==='kumis'){g.fillStyle='#3A2A22';g.beginPath();g.ellipse(-0.045,-0.075,0.05,0.022,0.2,0,7);g.ellipse(0.045,-0.075,0.05,0.022,-0.2,0,7);g.fill();}
  g.beginPath();g.moveTo(-0.04,-0.11);g.lineTo(0.04,-0.11);g.stroke();
  g.fillStyle=PAL.pipi;g.globalAlpha=.4;g.beginPath();g.ellipse(-0.12,-0.05,0.035,0.018,0,0,7);g.ellipse(0.12,-0.05,0.035,0.018,0,0,7);g.fill();g.globalAlpha=1;
  if(o.gaya==='kumis'&&o.topi){g.fillStyle='#2A2624';g.beginPath();g.ellipse(0,0.17,0.25,0.04,0,0,7);g.fill();g.stroke();g.beginPath();g.arc(0,0.17,0.15,Math.PI,0,true);g.fill();g.stroke();}
  g.restore();
}

/* --- Ilmuwan (dari belakang, menghadap kanan ke akuarium); pegang gagang di titik tangan (lokal) */
function gambarIlmuwan(g,t,s,o){
  const lw=10/s;g.lineJoin='round';g.lineCap='round';g.strokeStyle=PAL.garis;g.lineWidth=lw;
  const getar=o.getar?Math.sin(t*61)*0.012*o.getar:0;
  g.save();g.translate(getar,0);
  /* jas lab */
  g.fillStyle='#EEF1F0';g.beginPath();g.moveTo(-0.28,1.45);g.lineTo(0.26,1.45);g.lineTo(0.34,0.35);g.lineTo(-0.34,0.35);g.closePath();g.fill();g.stroke();
  g.save();g.clip();g.fillStyle='#C9D2D0';g.fillRect(-0.4,0.3,0.22,1.3);g.restore();
  g.beginPath();g.moveTo(0.02,1.4);g.lineTo(0.0,0.4);g.stroke();
  /* lengan ke tangan */
  const bahuK={x:-0.22,y:1.36},bahuKn={x:0.22,y:1.38},tg=o.tangan;
  const lengan=(a,b,c)=>{g.strokeStyle=PAL.garis;g.lineWidth=0.11+lw*2;g.beginPath();g.moveTo(a.x,a.y);g.quadraticCurveTo(c.x,c.y,b.x,b.y);g.stroke();
    g.strokeStyle='#EEF1F0';g.lineWidth=0.11;g.stroke();g.lineWidth=lw;};
  const siku=(a,b)=>({x:(a.x+b.x)/2+0.05,y:(a.y+b.y)/2-0.12});
  lengan(bahuK,{x:tg[0].x,y:tg[0].y},siku(bahuK,tg[0]));
  lengan(bahuKn,{x:tg[1].x,y:tg[1].y},siku(bahuKn,tg[1]));
  g.strokeStyle=PAL.garis;g.fillStyle='#E8C23A';for(const p of tg){g.beginPath();g.arc(p.x,p.y,0.06,0,7);g.fill();g.stroke();}
  /* kepala belakang, rambut */
  const berdiri=o.rambut||0;
  g.save();g.translate(0.02,1.63);
  g.fillStyle='#E2B48C';g.beginPath();g.ellipse(0.15,0,0.035,0.05,0,0,7);g.fill();g.stroke();
  g.fillStyle='#2E2622';
  if(berdiri>0){for(let i=0;i<9;i++){const a=-Math.PI*0.9+i*(Math.PI*0.8/8);const L=0.16+berdiri*(0.12+0.05*Math.sin(i*3+t*40));
    g.beginPath();g.moveTo(Math.cos(a-.12)*0.12,Math.sin(a-.12)*-0.12);g.lineTo(Math.cos(a)*L,-Math.sin(a)*L);g.lineTo(Math.cos(a+.12)*0.12,-Math.sin(a+.12)*0.12);g.closePath();g.fill();g.stroke();}}
  g.beginPath();g.arc(0,0,0.15,0,7);g.fill();g.stroke();
  g.strokeStyle='#4A3C34';g.lineWidth=lw*.6;for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(i*0.045,0.1);g.quadraticCurveTo(i*0.05+0.02,0,i*0.045,-0.12);g.stroke();}
  g.restore();g.restore();
}
