/* ==== TOKOH & PROPERTI 2D (semua TANPA teks) */

/* -- tikus tanah telanjang (badan utuh: bisa berdiri, jalan, rebahan) -- */
function gambarTikusTanah(x,o){x.clearRect(0,0,1024,1024);
  const sq=o.sq||0,jl=o.jalan||0;
  x.save();x.translate(512,995);x.scale(1+sq*.12+(o.gepeng||0),1-sq*.12);x.translate(-512,-995);
  const bob=Math.abs(Math.sin(jl*Math.PI))*12;x.translate(0,-bob);
  /* ekor */
  x.save();x.lineCap='round';x.strokeStyle=PAL.garis;x.lineWidth=30;x.beginPath();x.moveTo(640,930);x.quadraticCurveTo(760,960,800,900+Math.sin(jl*3)*10);x.stroke();
  x.strokeStyle=PAL.kulit;x.lineWidth=12;x.stroke();x.restore();
  /* kaki pendek */
  [[-1,0],[1,.5]].forEach(([s,f])=>{const ang=Math.sin((jl+f)*Math.PI*2)*(jl?1:0);const fx=512+s*95+ang*22,fy=985-Math.max(0,ang)*22;
    tungkai(x,[[512+s*90,900],[fx,fy-18]],48,PAL.kulit);cel(x,elip(fx+s*8,fy-6,50,22),{base:PAL.kulitT,shade:PAL.kulitG,sx:8,sy:5,lw:8,rim:false});});
  /* badan */
  const B=new Path2D();B.moveTo(352,960);B.bezierCurveTo(318,800,350,600,512,585);B.bezierCurveTo(674,600,706,800,672,960);B.quadraticCurveTo(512,1000,352,960);B.closePath();
  cel(x,B,{base:PAL.kulit,shade:PAL.kulitG,sx:30,sy:10,bb:[330,585,694,1000]});
  x.save();x.clip(B);x.strokeStyle='rgba(150,70,60,.55)';x.lineWidth=5;x.lineCap='round';
  for(let i=0;i<5;i++){const y=690+i*58;x.beginPath();x.arc(512,y-160,230+i*6,Math.PI*.36,Math.PI*.64);x.stroke();}x.restore();
  /* jantung di dada */
  if(o.jantung>0){const s=o.jantung;x.save();x.translate(560,770);x.scale(s,s);
    x.fillStyle='rgba(255,236,190,1)';x.beginPath();x.arc(0,0,92,0,7);x.fill();
    const J=new Path2D();J.moveTo(0,40);J.bezierCurveTo(-90,-20,-50,-80,0,-40);J.bezierCurveTo(50,-80,90,-20,0,40);J.closePath();
    cel(x,J,{base:'#E8434F',shade:'#B32637',sx:10,sy:6,lw:7,rim:false});x.fillStyle='rgba(255,255,255,.85)';x.beginPath();x.ellipse(-24,-30,12,7,-.5,0,7);x.fill();x.restore();}
  /* barang di tangan (di belakang lengan) */
  const pL=o.pawL||[392,800],pR=o.pawR||[632,800];
  if(o.item==='ubi'){const bx=(pL[0]+pR[0])/2,by=(pL[1]+pR[1])/2-40;x.save();
    const U=new Path2D();U.ellipse(bx,by,120,62,-.25,0,7);
    const gigitan=o.gigit||0;x.save();
    if(gigitan>0){x.beginPath();x.rect(0,0,1024,1024);for(let i=0;i<Math.ceil(gigitan*4);i++){x.moveTo(bx+120-i*42+40,by-30);x.arc(bx+120-i*42,by-30,40,0,7,true);}x.clip('evenodd');}
    cel(x,U,{base:'#B4577E',shade:'#7E3657',sx:14,sy:10,lw:9,bb:[bx-120,by-62,bx+120,by+62]});
    x.strokeStyle='rgba(70,25,40,.6)';x.lineWidth=5;for(let i=-1;i<=1;i++){x.beginPath();x.arc(bx+i*50,by,30,1.2,2.2);x.stroke();}x.restore();
    if(gigitan>0){x.fillStyle='#F5B45A';for(let i=0;i<Math.ceil(gigitan*4);i++){x.beginPath();x.arc(bx+120-i*42,by-30,30,0,7);x.fill();}}
    x.restore();}
  if(o.item==='o2'){const bx=pR[0]+10,by=pR[1]-90;x.save();const G=elip(bx,by,78,78);cel(x,G,{base:'#BFE8FA',shade:'#8FC9EA',sx:14,sy:12,lw:9,rim:false});
    x.fillStyle='#fff';x.beginPath();x.ellipse(bx-26,by-28,18,10,-.6,0,7);x.fill();x.restore();}
  /* lengan berpuppet */
  [[-1,pL],[1,pR]].forEach(([s,P])=>{const sx=512+s*135,sy=660;const ex=(sx+P[0])/2+s*42,ey=(sy+P[1])/2+10;
    tungkai(x,[[sx,sy],[ex,ey],[P[0],P[1]]],40,PAL.kulit);
    cel(x,elip(P[0],P[1]+4,34,24),{base:PAL.kulitT,shade:PAL.kulitG,sx:8,sy:6,lw:8,rim:false});
    x.save();x.strokeStyle=PAL.garis;x.lineWidth=5;for(let k=-1;k<=1;k++){x.beginPath();x.moveTo(P[0]+k*12,P[1]+12);x.lineTo(P[0]+k*13,P[1]+24);x.stroke();}x.restore();});
  /* kepala */
  const pf=o.pipi||0;const hy=400+(o.angguk||0)*10;
  x.save();if(o.tolehKepala){x.translate(512,hy+150);x.rotate(o.tolehKepala);x.translate(-512,-hy-150);}
  const K=new Path2D(),hw=205+pf*38,hb=175+pf*14,cy=hy+pf*26;
  K.moveTo(512,hy-175);K.bezierCurveTo(512+118,hy-175,512+hw,cy-110,512+hw,cy+10);K.bezierCurveTo(512+hw,cy+125,512+120,hy+hb,512,hy+hb);
  K.bezierCurveTo(512-120,hy+hb,512-hw,cy+125,512-hw,cy+10);K.bezierCurveTo(512-hw,cy-110,512-118,hy-175,512,hy-175);K.closePath();
  cel(x,K,{base:PAL.kulit,shade:PAL.kulitG,sx:34,sy:20,bb:[300,hy-175,724,hy+175]});
  x.save();x.strokeStyle='rgba(140,62,54,.6)';x.lineWidth=5;x.lineCap='round';
  for(let i=0;i<3;i++){x.beginPath();x.arc(512,hy-40+i*22,120-i*12,Math.PI*1.25,Math.PI*1.75);x.stroke();}
  x.fillStyle=PAL.garis;x.beginPath();x.ellipse(512-hw+12,hy-10,8,14,0,0,7);x.fill();x.beginPath();x.ellipse(512+hw-12,hy-10,8,14,0,0,7);x.fill();x.restore();
  x.save();x.globalAlpha=.42+pf*.2;x.fillStyle='#F28A9A';x.beginPath();x.ellipse(512-128-pf*20,hy+58+pf*14,40+pf*20,22+pf*10,0,0,7);x.fill();x.beginPath();x.ellipse(512+128+pf*20,hy+58+pf*14,40+pf*20,22+pf*10,0,0,7);x.fill();x.restore();
  cel(x,elip(512,hy+98,100-pf*8,66),{base:PAL.kulitT,shade:'#EFB4A4',sx:12,sy:8,lw:8,rim:false});
  const ky=(o.kunyah||0)*14;
  [-1,1].forEach(s=>{const G=new Path2D();const gx=512+s*17;G.roundRect(gx-15,hy+118+ky,30,96,[4,4,12,12]);cel(x,G,{base:'#F4E2A6',shade:'#D9BE78',sx:7,sy:0,lw:7,rim:false});});
  x.save();x.fillStyle='#C9707A';x.strokeStyle=PAL.garis;x.lineWidth=6;x.beginPath();x.ellipse(512,hy+66,32,19,0,0,7);x.fill();x.stroke();
  x.fillStyle=PAL.garis;x.beginPath();x.arc(500,hy+68,5,0,7);x.arc(524,hy+68,5,0,7);x.fill();
  x.lineWidth=7;x.lineCap='round';x.beginPath();x.moveTo(470,hy+114+ky*.5);x.lineTo(554,hy+114+ky*.5);x.stroke();
  x.lineWidth=3;x.strokeStyle='rgba(58,37,22,.8)';[-1,1].forEach(s=>{for(let k=0;k<2;k++){x.beginPath();x.moveTo(512+s*80,hy+90+k*16);x.quadraticCurveTo(512+s*140,hy+82+k*22,512+s*185,hy+96+k*30);x.stroke();}});x.restore();
  const tt=o.mata==='pejam'?1:o.mata==='santai'?.5:(o.kedip||0);
  mata(x,446,hy-12,{r:18,lx:o.lx||0,ly:o.ly||0,tutup:tt,lengkung:o.mata==='pejam'?8:0});mata(x,578,hy-12,{r:18,lx:o.lx||0,ly:o.ly||0,tutup:tt,lengkung:o.mata==='pejam'?8:0});
  tetes(x,700,hy-90,o.keringat||0);
  x.restore();x.restore();
  tint(x,1024,1024,o.tint||'#FFB870',o.tintA??.10);}

/* -- tikus biasa -- */
function gambarTikus(x,o){x.clearRect(0,0,1024,1024);
  const ab='#A9AAB2',sh='#7E7F8A',pe='#E4DDD3';const hy=380+(o.hop||0)*-20;
  x.save();x.lineCap='round';x.strokeStyle=PAL.garis;x.lineWidth=22;x.beginPath();x.moveTo(620,900);x.bezierCurveTo(800,960,860,820,800,720);x.stroke();x.strokeStyle='#E9A7B5';x.lineWidth=10;x.stroke();x.restore();
  tungkai(x,[[440,860],[430,985]],44,ab);tungkai(x,[[584,860],[594,985]],44,ab);
  cel(x,elip(418,990,46,20),{base:'#E9A7B5',shade:'#C9798C',sx:8,sy:4,lw:8,rim:false});cel(x,elip(606,990,46,20),{base:'#E9A7B5',shade:'#C9798C',sx:8,sy:4,lw:8,rim:false});
  const B=new Path2D();B.moveTo(380,920);B.bezierCurveTo(360,700,420,560,512,555);B.bezierCurveTo(604,560,664,700,644,920);B.quadraticCurveTo(512,960,380,920);
  cel(x,B,{base:ab,shade:sh,sx:26,sy:10,bb:[360,555,664,960]});
  x.save();x.clip(B);x.fillStyle=pe;x.fill(elip(512,780,80,120));x.restore();
  const g=o.megap||0;
  [-1,1].forEach(s=>{const sx=512+s*95,sy=640;const tx=lerp(512+s*150,512+s*40,g),ty=lerp(780,600,g);tungkai(x,[[sx,sy],[lerp(512+s*150,512+s*110,g),lerp(710,690,g)],[tx,ty]],34,ab);
    cel(x,elip(tx,ty,22,18),{base:'#E9A7B5',shade:'#C9798C',sx:5,sy:4,lw:7,rim:false});});
  [-1,1].forEach(s=>{cel(x,elip(512+s*150,hy-150,105,100),{base:ab,shade:sh,sx:16,sy:10,bb:[300,hy-260,724,hy-50]});
    x.save();x.fillStyle='#F3A9B9';x.beginPath();x.ellipse(512+s*150,hy-145,66,62,0,0,7);x.fill();x.restore();});
  cel(x,elip(512,hy,180,160),{base:ab,shade:sh,sx:28,sy:18,bb:[330,hy-160,692,hy+160]});
  x.save();x.globalAlpha=.4;x.fillStyle='#F28A9A';x.beginPath();x.ellipse(400,hy+60,34,18,0,0,7);x.ellipse(624,hy+60,34,18,0,0,7);x.fill();x.restore();
  x.save();x.fillStyle='#E57A92';x.strokeStyle=PAL.garis;x.lineWidth=6;x.beginPath();x.arc(512,hy+52,20,0,7);x.fill();x.stroke();
  x.lineCap='round';x.lineWidth=7;
  if(g>.3){x.fillStyle='#5A2A22';x.beginPath();x.ellipse(512,hy+106,16+g*8,12+g*14,0,0,7);x.fill();x.stroke();}
  else{x.beginPath();x.moveTo(482,hy+100);x.lineTo(542,hy+100);x.stroke();}
  x.lineWidth=3;x.strokeStyle='rgba(58,37,22,.85)';[-1,1].forEach(s=>{for(let k=0;k<3;k++){x.beginPath();x.moveTo(512+s*40,hy+62+k*10);x.lineTo(512+s*170,hy+40+k*26);x.stroke();}});x.restore();
  if(o.x){mata(x,446,hy-8,{x:1,kiri:1});mata(x,578,hy-8,{x:1,kiri:0});}
  else{mata(x,446,hy-8,{r:20,lx:o.lx||0,ly:o.ly||0,tutup:o.kedip||0});mata(x,578,hy-8,{r:20,lx:o.lx||0,ly:o.ly||0,tutup:o.kedip||0});}
  tetes(x,330,hy-60,o.keringat||0);
  tint(x,1024,1024,o.tint||'#FFB870',o.tintA??.10);}

/* -- ilmuwan (1024 x 1434) -- */
function gambarIlmuwan(x,o){const w=1024,h=1434;x.clearRect(0,0,w,h);
  const kl='#EDB98F',klG='#C98E66',jas='#F4F1EA',jasG='#C3CAD4',cl='#3E4A5C';
  /* kaki */
  [-1,1].forEach(s=>{tungkai(x,[[512+s*70,1210],[512+s*78,1385]],70,cl);cel(x,elip(512+s*96,1395,70,28),{base:'#4A3020',shade:'#2E1D12',sx:8,sy:5,lw:8,rim:false});});
  /* jas lab */
  const J=new Path2D();J.moveTo(345,610);J.quadraticCurveTo(512,560,679,610);J.lineTo(735,1270);J.quadraticCurveTo(512,1300,289,1270);J.closePath();
  cel(x,J,{base:jas,shade:jasG,sx:30,sy:10,bb:[289,560,735,1300]});
  x.save();x.clip(J);x.fillStyle='#5E8C84';const D=new Path2D();D.moveTo(455,600);D.lineTo(569,600);D.lineTo(540,800);D.lineTo(484,800);D.closePath();x.fill(D);
  x.fillStyle='#C2463A';x.beginPath();x.moveTo(500,620);x.lineTo(524,620);x.lineTo(534,760);x.lineTo(512,790);x.lineTo(490,760);x.closePath();x.fill();
  x.strokeStyle=PAL.garis;x.lineWidth=7;x.beginPath();x.moveTo(455,600);x.lineTo(512,880);x.lineTo(569,600);x.stroke();x.beginPath();x.moveTo(512,880);x.lineTo(512,1280);x.stroke();
  x.strokeRect(590,930,90,80);x.fillStyle='#4C78B5';x.fillRect(605,905,10,40);x.fillStyle='#D9604C';x.fillRect(625,900,10,45);x.restore();
  /* papan klip */
  const pk=o.papanKlip||{x:512,y:870,r:0};
  const gambarKlip=()=>{x.save();x.translate(pk.x,pk.y);x.rotate(pk.r);cel(x,kotakB(-110,-140,220,280,14),{base:'#B58A5A',shade:'#8E6640',sx:10,sy:8,lw:8,rim:false});
    cel(x,kotakB(-90,-115,180,235,6),{base:'#FFFDF4',shade:'#E6DDC8',sx:6,sy:4,lw:6,rim:false});
    x.strokeStyle='rgba(58,37,22,.55)';x.lineWidth=6;for(let i=0;i<5;i++){x.beginPath();x.moveTo(-70,-75+i*40);x.lineTo(70-(i%2)*30,-75+i*40);x.stroke();}
    cel(x,kotakB(-40,-158,80,34,8),{base:'#9AA0A8',shade:'#6E747C',sx:4,sy:3,lw:6,rim:false});x.restore();};
  if(!o.klipDiTangan)gambarKlip();
  /* lengan */
  const tl=o.tanganL||[440,880],tr=o.tanganR||[590,880];
  [[-1,tl],[1,tr]].forEach(([s,P])=>{const sx=512+s*165,sy=650;const ex=(sx+P[0])/2+s*60,ey=(sy+P[1])/2+30;tungkai(x,[[sx,sy],[ex,ey],P],62,jas);
    cel(x,elip(P[0],P[1],38,34),{base:kl,shade:klG,sx:8,sy:6,lw:8,rim:false});});
  if(o.klipDiTangan)gambarKlip();
  /* kepala */
  x.save();const hy=340;x.translate(512,hy+180);x.rotate(o.miringKepala||0);x.translate(-512,-hy-180);
  const K=elip(512,hy,215,200);
  /* rambut belakang */
  cel(x,elip(512,hy-30,235,205),{base:'#4A3020',shade:'#2E1D12',sx:20,sy:10,rim:false});
  cel(x,K,{base:kl,shade:klG,sx:30,sy:18,bb:[297,hy-200,727,hy+200]});
  /* poni */
  const P=new Path2D();P.moveTo(300,hy-30);P.quadraticCurveTo(330,hy-215,512,hy-210);P.quadraticCurveTo(700,hy-215,725,hy-30);P.quadraticCurveTo(640,hy-120,560,hy-95);P.quadraticCurveTo(470,hy-140,300,hy-30);P.closePath();
  cel(x,P,{base:'#5A3A26',shade:'#3A2416',sx:12,sy:8,lw:8});
  x.save();x.globalAlpha=.4;x.fillStyle='#F28A9A';x.beginPath();x.ellipse(400,hy+80,40,20,0,0,7);x.ellipse(624,hy+80,40,20,0,0,7);x.fill();x.restore();
  const tutup=o.ngantuk?1:(o.kedip||0);
  mata(x,438,hy+10,{r:o.kaget?26:18,tutup});mata(x,586,hy+10,{r:o.kaget?26:18,tutup});
  x.save();x.strokeStyle=PAL.garis;x.lineWidth=9;x.beginPath();x.arc(438,hy+10,52,0,7);x.stroke();x.beginPath();x.arc(586,hy+10,52,0,7);x.stroke();
  x.beginPath();x.moveTo(490,hy+6);x.lineTo(534,hy+6);x.stroke();
  x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.ellipse(420,hy-12,16,8,-.6,0,7);x.ellipse(568,hy-12,16,8,-.6,0,7);x.fill();
  x.lineWidth=7;x.lineCap='round';x.beginPath();x.moveTo(512,hy+60);x.lineTo(500,hy+92);x.lineTo(518,hy+94);x.stroke();
  if(o.kaget){x.fillStyle='#5A2A22';x.beginPath();x.ellipse(512,hy+140,16,20,0,0,7);x.fill();x.stroke();}
  else{x.beginPath();x.moveTo(478,hy+135);x.lineTo(546,hy+135);x.stroke();}
  x.restore();x.restore();
  tint(x,w,h,o.tint||'#FFD0A0',o.tintA??.08);}

/* -- tumbuhan berwajah -- */
function gambarTumbuhan(x,o){x.clearRect(0,0,1024,1024);const g='#6FAE4E',gG='#4C8236',gT='#9ED07A';
  const ang=o.angguk||0;
  x.save();x.lineCap='round';x.strokeStyle=PAL.garis;x.lineWidth=46;x.beginPath();x.moveTo(512,1000);x.quadraticCurveTo(500,760,512+ang*30,560);x.stroke();x.strokeStyle=gG;x.lineWidth=26;x.stroke();x.restore();
  [[-1,880,.5],[1,800,-.45],[-1,690,.7],[1,640,-.6]].forEach(([s,y,r],i)=>{const D=new Path2D();D.ellipse(512+s*150,y-30,150,62,r+Math.sin((o.t||0)*1.5+i)*.05,0,7);
    cel(x,D,{base:i%2?g:gT,shade:gG,sx:14,sy:10,bb:[362+s*150,y-92,662+s*150,y+32]});x.save();x.strokeStyle='rgba(40,70,30,.7)';x.lineWidth=5;x.beginPath();x.moveTo(512+s*20,y-10);x.lineTo(512+s*260,y-50+(s>0?20:-20)*r);x.stroke();x.restore();});
  const hx=512+ang*40,hy=420+Math.abs(ang)*10;
  [0,1,2,3,4,5].forEach(i=>{const a=i/6*6.283;cel(x,elip(hx+Math.cos(a)*150,hy+Math.sin(a)*150,78,78),{base:'#FFC94D',shade:'#E0A030',sx:10,sy:8,lw:8,rim:false});});
  cel(x,elip(hx,hy,150,140),{base:gT,shade:g,sx:22,sy:14,bb:[hx-150,hy-140,hx+150,hy+140]});
  mata(x,hx-52,hy-10,{r:17,tutup:o.kedip||0});mata(x,hx+52,hy-10,{r:17,tutup:o.kedip||0});
  x.save();x.globalAlpha=.45;x.fillStyle='#F28A9A';x.beginPath();x.ellipse(hx-95,hy+40,30,16,0,0,7);x.ellipse(hx+95,hy+40,30,16,0,0,7);x.fill();x.restore();
  x.save();x.strokeStyle=PAL.garis;x.lineWidth=7;x.lineCap='round';x.beginPath();x.moveTo(hx-34,hy+50);x.lineTo(hx+34,hy+50);x.stroke();x.restore();
  tint(x,1024,1024,'#FFB870',.10);}

/* -- properti -- */
function gambarStopwatch(x,o){const w=512,h=612;x.clearRect(0,0,w,h);const cx=256,cy=356;
  cel(x,kotakB(222,60,68,70,14),{base:'#D9604C',shade:'#A9402F',sx:10,sy:6,lw:9,rim:false});
  cel(x,kotakB(196,40,120,40,14),{base:'#FFC94D',shade:'#D9A033',sx:10,sy:6,lw:9,rim:false});
  cel(x,elip(cx,cy,226,226),{base:'#D9604C',shade:'#A9402F',sx:20,sy:16,bb:[30,130,482,582]});
  cel(x,elip(cx,cy,186,186),{base:'#FFF6E4',shade:'#EADBC0',sx:12,sy:10,lw:8,rim:false});
  x.save();x.fillStyle='rgba(255,201,77,.55)';x.beginPath();x.moveTo(cx,cy);x.arc(cx,cy,160,-Math.PI/2,-Math.PI/2+o.isi*6.283);x.closePath();x.fill();
  x.strokeStyle=PAL.garis;x.lineCap='round';for(let i=0;i<12;i++){const a=i/12*6.283;x.lineWidth=i%3?5:10;x.beginPath();x.moveTo(cx+Math.sin(a)*150,cy-Math.cos(a)*150);x.lineTo(cx+Math.sin(a)*172,cy-Math.cos(a)*172);x.stroke();}
  const a=o.jarum;x.lineWidth=11;x.strokeStyle='#C2463A';x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.sin(a)*138,cy-Math.cos(a)*138);x.stroke();
  x.fillStyle=PAL.garis;x.beginPath();x.arc(cx,cy,16,0,7);x.fill();x.restore();tint(x,w,h,o.tint||'#FFB870',.08);}
function gambarJamDinding(x,o){const w=512;x.clearRect(0,0,w,w);const c=256;
  cel(x,elip(c,c,236,236),{base:'#8E5A3A',shade:'#6A3E26',sx:16,sy:12,rim:false});cel(x,elip(c,c,200,200),{base:'#FFF6E4',shade:'#EADBC0',sx:12,sy:10,lw:8,rim:false});
  x.save();x.strokeStyle=PAL.garis;x.lineCap='round';for(let i=0;i<12;i++){const a=i/12*6.283;x.lineWidth=i%3?6:12;x.beginPath();x.moveTo(c+Math.sin(a)*160,c-Math.cos(a)*160);x.lineTo(c+Math.sin(a)*185,c-Math.cos(a)*185);x.stroke();}
  x.lineWidth=16;x.beginPath();x.moveTo(c,c);x.lineTo(c+Math.sin(o.jam)*100,c-Math.cos(o.jam)*100);x.stroke();
  x.lineWidth=10;x.beginPath();x.moveTo(c,c);x.lineTo(c+Math.sin(o.menit)*150,c-Math.cos(o.menit)*150);x.stroke();
  x.fillStyle='#C2463A';x.beginPath();x.arc(c,c,16,0,7);x.fill();x.restore();}
function gambarMeter(x,o){const w=384;x.clearRect(0,0,w,w);const c=192;
  cel(x,elip(c,c,176,176),{base:'#9AA0A8',shade:'#6E747C',sx:14,sy:10,rim:false});cel(x,elip(c,c,146,146),{base:'#FFF6E4',shade:'#EADBC0',sx:8,sy:6,lw:7,rim:false});
  const a0=Math.PI*.75,a1=Math.PI*2.25;
  x.save();x.lineCap='butt';x.lineWidth=30;x.strokeStyle='#E7D7BC';x.beginPath();x.arc(c,c,110,a0,a1);x.stroke();
  x.strokeStyle='#D9604C';x.beginPath();x.arc(c,c,110,a0,a0+(a1-a0)*.12);x.stroke();
  x.strokeStyle='#4FA3D9';x.beginPath();x.arc(c,c,110,a0+(a1-a0)*.12,a0+(a1-a0)*Math.max(.121,o.isi));x.stroke();
  const a=a0+(a1-a0)*o.isi;x.strokeStyle=PAL.garis;x.lineWidth=12;x.lineCap='round';x.beginPath();x.moveTo(c,c);x.lineTo(c+Math.cos(a)*118,c+Math.sin(a)*118);x.stroke();
  x.fillStyle=PAL.garis;x.beginPath();x.arc(c,c,18,0,7);x.fill();x.restore();}
function gambarEKG(x,t,detak,datar){const w=512,h=384;x.fillStyle='#0E2A22';x.fillRect(0,0,w,h);
  x.strokeStyle='rgba(80,200,150,.18)';x.lineWidth=2;for(let i=0;i<w;i+=32){x.beginPath();x.moveTo(i,0);x.lineTo(i,h);x.stroke();}for(let j=0;j<h;j+=32){x.beginPath();x.moveTo(0,j);x.lineTo(w,j);x.stroke();}
  x.strokeStyle='#7CFFB8';x.lineWidth=7;x.lineJoin='round';x.shadowColor='#7CFFB8';x.shadowBlur=14;x.beginPath();
  for(let i=0;i<=w;i+=4){const tt=t-(w-i)/w*1.6;let y=h/2;if(!datar){const f=((tt*detak)%1+1)%1;
    if(f<.05)y-=Math.sin(f/.05*Math.PI)*130;else if(f<.09)y+=Math.sin((f-.05)/.04*Math.PI)*45;else if(f<.2)y-=Math.sin((f-.09)/.11*Math.PI)*18;}
    i?x.lineTo(i,y):x.moveTo(i,y);}x.stroke();x.shadowBlur=0;}
