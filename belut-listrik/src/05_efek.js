/* ==== [8] EFEK */
function cincinAir(x,z,r,alpha,warna,lebar,y=0.005){
  ctx.beginPath();
  for(let i=0;i<=48;i++){const a=i/48*Math.PI*2;const p=proj(x+Math.cos(a)*r,y,z+Math.sin(a)*r);i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y);}
  ctx.strokeStyle=warna;ctx.globalAlpha=alpha;ctx.lineWidth=lebar;ctx.stroke();ctx.globalAlpha=1;
}
function zigzag(a,b,seed,amp,n){
  const r=rng(seed),pts=[a];
  for(let i=1;i<n;i++){const k=i/n;const dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1;const off=(r()-.5)*2*amp;pts.push({x:a.x+dx*k-dy/l*off,y:a.y+dy*k+dx/l*off});}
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
/* cipratan analitik dari titik (x,y,z) pada detik t0 */
function cipratan(t,t0,x,y,z,n,kuat,seed,warna){
  const r=rng(seed);
  for(let i=0;i<n;i++){
    const vx=(r()-.5)*1.6*kuat,vy=(1.2+r()*2.2)*kuat,vz=(r()-.5)*0.8*kuat,sz=.012+r()*.03,d=t-t0-r()*.08;
    if(d<0||d>1.1)continue;const yy=y+vy*d-4.9*d*d;if(yy<y-0.02)continue;
    const p=proj(x+vx*d,yy,z+vz*d),s=ppmDi(x,yy,z);
    ctx.globalAlpha=clamp(1-d/1.1)*.85;ctx.fillStyle=warna||(i%3?'#E8DDC2':'#B9AC86');
    ctx.beginPath();ctx.ellipse(p.x,p.y,sz*s,sz*s*1.3,0,0,7);ctx.fill();}
  ctx.globalAlpha=1;
}
function gelembung(t,x,y,z,t0,n,seed){
  const r=rng(seed);
  for(let i=0;i<n;i++){const d=(t-t0-r()*1.2);if(d<0)continue;const ph=(d*1.5)%1;
    const p=proj(x+(r()-.5)*0.6,y,z+(r()-.5)*0.3),s=ppmDi(x,y,z),rr_=(0.02+r()*0.03)*s*(0.5+ph);
    ctx.globalAlpha=(1-ph)*.7;ctx.strokeStyle='#F6EBD3';ctx.lineWidth=3;ctx.beginPath();ctx.arc(p.x,p.y-ph*8,rr_,0,7);ctx.stroke();}
  ctx.globalAlpha=1;
}
/* ilalang depan, kabur */
const DEPAN=(()=>{const r=rng(55),a=[];for(let i=0;i<14;i++){const kiri=i<7;a.push({x:kiri?-40+r()*170:W-130+r()*170,h:380+r()*420,b:(r()-.5)*160,w:10+r()*12,ph:r()*6,c:['#3E4524','#4A5229','#2F3519','#5A5A2E'][i%4]});}return a;})();
function ilalangDepan(t,skala=1){
  ctx.save();ctx.filter='blur(7px)';ctx.lineCap='round';
  for(const d of DEPAN){const sway=Math.sin(t*1.1+d.ph)*22;
    ctx.strokeStyle=d.c;ctx.lineWidth=d.w;ctx.beginPath();ctx.moveTo(d.x,H+20);
    ctx.quadraticCurveTo(d.x+d.b*.3,H-d.h*.6*skala,d.x+d.b+sway,H-d.h*skala);ctx.stroke();}
  ctx.restore();ctx.filter='none';
}

/* ==== [9] PASCA: bloom, sinar, split-tone, tilt-shift, vinyet, sepia, grain */
const KECIL=kanvas(270,480),kx=KECIL.getContext('2d');
const BLUR=kanvas(W,H),bx=BLUR.getContext('2d');
const GRAIN=[0,1,2,3].map(s=>{const c=kanvas(540,960),g=c.getContext('2d'),r=rng(100+s),id=g.createImageData(540,960);
  for(let i=0;i<id.data.length;i+=4){const v=r()*255;id.data[i]=id.data[i+1]=id.data[i+2]=v;id.data[i+3]=255;}g.putImageData(id,0,0);return c;});
function pasca(t,op){
  const kilat=op.kilat||0;
  kx.clearRect(0,0,270,480);kx.filter='brightness(.95) contrast(3.2) saturate(1.3)';kx.drawImage(cv,0,0,270,480);kx.filter='none';
  ctx.save();ctx.globalCompositeOperation='screen';ctx.globalAlpha=(op.bloom??.16)+kilat*.35;ctx.filter='blur(26px)';ctx.drawImage(KECIL,0,0,W,H);ctx.restore();ctx.filter='none';
  if(op.sumber){const sp=op.sumber;ctx.save();ctx.globalCompositeOperation='screen';
    for(let i=0;i<7;i++){const a=(op.sudut??0.15)+i*0.11+Math.sin(t*.3+i)*.015;
      const gr=ctx.createLinearGradient(sp.x,sp.y,sp.x+Math.cos(a)*1900,sp.y+Math.sin(a)*1900);
      gr.addColorStop(0,'rgba(255,214,160,'+(op.sinar??.2)+')');gr.addColorStop(1,'rgba(255,214,160,0)');
      ctx.fillStyle=gr;ctx.beginPath();ctx.moveTo(sp.x,sp.y);ctx.lineTo(sp.x+Math.cos(a-.025)*2200,sp.y+Math.sin(a-.025)*2200);ctx.lineTo(sp.x+Math.cos(a+.025)*2200,sp.y+Math.sin(a+.025)*2200);ctx.fill();}
    ctx.restore();}
  ctx.save();ctx.globalCompositeOperation='soft-light';
  const st=ctx.createLinearGradient(0,0,0,H);st.addColorStop(0,'rgba(255,160,90,.22)');st.addColorStop(.55,'rgba(255,190,130,.06)');st.addColorStop(1,'rgba(20,70,95,.5)');
  ctx.fillStyle=st;ctx.fillRect(0,0,W,H);ctx.restore();
  if(op.sepia){bx.globalCompositeOperation='source-over';bx.clearRect(0,0,W,H);bx.filter='sepia(1) saturate(.8)';bx.drawImage(cv,0,0);bx.filter='none';
    ctx.globalAlpha=op.sepia;ctx.drawImage(BLUR,0,0);ctx.globalAlpha=1;}
  bx.clearRect(0,0,W,H);bx.globalCompositeOperation='source-over';bx.filter='blur(7px)';bx.drawImage(cv,0,0);bx.filter='none';
  bx.globalCompositeOperation='destination-in';const m=bx.createLinearGradient(0,0,0,H);
  m.addColorStop(0,'rgba(0,0,0,.45)');m.addColorStop(.12,'rgba(0,0,0,0)');m.addColorStop(.74,'rgba(0,0,0,0)');m.addColorStop(1,'rgba(0,0,0,'+(op.tiltBawah??1)+')');
  bx.fillStyle=m;bx.fillRect(0,0,W,H);bx.globalCompositeOperation='source-over';ctx.drawImage(BLUR,0,0);
  const vg=ctx.createRadialGradient(W/2,H*.48,H*.28,W/2,H*.5,H*.78);
  vg.addColorStop(0,'rgba(20,14,24,0)');vg.addColorStop(1,'rgba(20,14,24,'+(op.vinyet??.55)+')');ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);
  if(kilat>0){ctx.save();ctx.globalCompositeOperation='screen';ctx.fillStyle='rgba(255,236,150,'+(kilat*.22)+')';ctx.fillRect(0,0,W,H);ctx.restore();}
  ctx.save();ctx.globalCompositeOperation='overlay';ctx.globalAlpha=.07;ctx.drawImage(GRAIN[Math.floor(t*30)%4],0,0,W,H);ctx.restore();
}
