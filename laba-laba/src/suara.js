/* ==== SUARA: VO + efek suara sintesis sendiri (tanpa ElevenLabs) */
const SR = 48000;
function bufNoise(ac, dur, seed){const b=ac.createBuffer(1,Math.ceil(dur*SR),SR),d=b.getChannelData(0),r=rng(seed);for(let i=0;i<d.length;i++)d[i]=r()*2-1;return b;}
function sumberNoise(ac, t0, dur, seed){const s=ac.createBufferSource(); s.buffer=bufNoise(ac,dur,seed); s.start(t0); return s;}
function env(g, t0, pts){g.gain.setValueAtTime(0,t0); pts.forEach(([dt,v])=>g.gain.linearRampToValueAtTime(v,t0+dt));}
const EFEK = {
  ajaib(ac,out,t0,vol=.12){[523,659,784,1047,1319].forEach((f,i)=>{const a=t0+i*.08, o=ac.createOscillator(), g=ac.createGain(); o.type='sine'; o.frequency.value=f;
    env(g,a,[[.01,vol],[.5,0]]); o.connect(g).connect(out); o.start(a); o.stop(a+.55);});},
  hujan(ac,out,t0,t1,vol=.09){const n=sumberNoise(ac,t0,t1-t0,777), f=ac.createBiquadFilter(); f.type='highpass'; f.frequency.value=1800; const g=ac.createGain();
    g.gain.setValueAtTime(0,t0); g.gain.linearRampToValueAtTime(vol,t0+.5); g.gain.setValueAtTime(vol,t1-.7); g.gain.linearRampToValueAtTime(0,t1); n.connect(f).connect(g).connect(out);
    const r=rng(9); for(let a=t0+.2;a<t1-.3;a+=.06+r()*.12){const o=ac.createOscillator(), gg=ac.createGain(); o.frequency.value=900+r()*1600; env(gg,a,[[.002,vol*.5],[.03,0]]); o.connect(gg).connect(out); o.start(a); o.stop(a+.04);}},
  sendawa(ac,out,t0,vol=.14){const o=ac.createOscillator(), f=ac.createBiquadFilter(), g=ac.createGain(), am=ac.createOscillator(), ag=ac.createGain(); o.type='sawtooth';
    o.frequency.setValueAtTime(95,t0); o.frequency.linearRampToValueAtTime(70,t0+.45); f.type='lowpass'; f.frequency.value=600; am.frequency.value=28; ag.gain.value=vol*.7; am.connect(ag).connect(g.gain);
    env(g,t0,[[.04,vol],[.4,vol*.6],[.5,0]]); o.connect(f).connect(g).connect(out); [o,am].forEach(n=>{n.start(t0); n.stop(t0+.52);});},
  zip(ac,out,t0,dur=.45,vol=.12){const o=ac.createOscillator(), g=ac.createGain(); o.type='triangle'; o.frequency.setValueAtTime(1500,t0); o.frequency.exponentialRampToValueAtTime(300,t0+dur);
    env(g,t0,[[.02,vol],[dur,0]]); o.connect(g).connect(out); o.start(t0); o.stop(t0+dur+.02);},
  tok(ac,out,t0,vol=.3){const o=ac.createOscillator(), g=ac.createGain(); o.frequency.setValueAtTime(420,t0); o.frequency.exponentialRampToValueAtTime(180,t0+.08);
    env(g,t0,[[.002,vol],[.12,0]]); o.connect(g).connect(out); o.start(t0); o.stop(t0+.13); EFEK.klik(ac,out,t0,vol*.6);},
  krek(ac,out,t0,vol=.22){for(let i=0;i<3;i++){const a=t0+i*.045, n=sumberNoise(ac,a,.03,Math.floor(a*97)), f=ac.createBiquadFilter(); f.type='bandpass'; f.frequency.value=2200+i*600; f.Q.value=4;
    const g=ac.createGain(); env(g,a,[[.002,vol],[.028,0]]); n.connect(f).connect(g).connect(out);}},
  sret(ac,out,t0,dur=.18,vol=.16){const n=sumberNoise(ac,t0,dur,Math.floor(t0*71)), f=ac.createBiquadFilter(); f.type='bandpass'; f.Q.value=1.5;
    f.frequency.setValueAtTime(1800,t0); f.frequency.linearRampToValueAtTime(4200,t0+dur); const g=ac.createGain(); env(g,t0,[[.03,vol],[dur,0]]); n.connect(f).connect(g).connect(out);},
  lalat(ac,out,t0,t1,vol=.08){const o=ac.createOscillator(), f=ac.createBiquadFilter(), g=ac.createGain(), am=ac.createOscillator(), ag=ac.createGain(); o.type='sawtooth';
    o.frequency.setValueAtTime(240,t0); o.frequency.linearRampToValueAtTime(320,t1); f.type='bandpass'; f.frequency.value=900; f.Q.value=1.2;
    am.frequency.value=17; ag.gain.value=.4; am.connect(ag).connect(g.gain);
    g.gain.setValueAtTime(0,t0); g.gain.linearRampToValueAtTime(vol,t0+.15); g.gain.setValueAtTime(vol,t1-.2); g.gain.linearRampToValueAtTime(0,t1);
    o.connect(f).connect(g).connect(out); [o,am].forEach(n=>{n.start(t0); n.stop(t1+.05);});},
  jangkrik(ac,out,t0,vol=.06){for(let i=0;i<4;i++){const a=t0+i*.055, o=ac.createOscillator(), g=ac.createGain(); o.frequency.value=4600; env(g,a,[[.005,vol],[.035,0]]); o.connect(g).connect(out); o.start(a); o.stop(a+.04);}},
  tik(ac,out,t0,vol=.08){const o=ac.createOscillator(), g=ac.createGain(); o.type='triangle'; o.frequency.value=1900; env(g,t0,[[.002,vol],[.03,0]]); o.connect(g).connect(out); o.start(t0); o.stop(t0+.04);},
  sruput(ac,out,t0,dur=.55,vol=.2){const n=sumberNoise(ac,t0,dur,Math.floor(t0*41)), f=ac.createBiquadFilter(); f.type='bandpass'; f.Q.value=6;
    f.frequency.setValueAtTime(700,t0); f.frequency.linearRampToValueAtTime(1400,t0+dur); const am=ac.createOscillator(), ag=ac.createGain(), g=ac.createGain();
    am.frequency.value=24; ag.gain.value=vol*.6; am.connect(ag).connect(g.gain); env(g,t0,[[.06,vol],[dur*.8,vol*.7],[dur,0]]); n.connect(f).connect(g).connect(out); am.start(t0); am.stop(t0+dur);
    for(let i=0;i<3;i++){const a=t0+.12+i*.14, o=ac.createOscillator(), gg=ac.createGain(); o.frequency.setValueAtTime(320+i*40,a); o.frequency.exponentialRampToValueAtTime(620+i*60,a+.06);
      env(gg,a,[[.005,vol*.45],[.07,0]]); o.connect(gg).connect(out); o.start(a); o.stop(a+.08);}},
  dengung(ac, out, t0, t1, vol=.16, naik=.6, turun=.4){
    const o=ac.createOscillator(), o2=ac.createOscillator(), f=ac.createBiquadFilter(), g=ac.createGain(), am=ac.createOscillator(), ag=ac.createGain();
    o.type='sawtooth'; o2.type='sawtooth'; o.frequency.value=172; o2.frequency.value=176.5;
    o.frequency.setValueAtTime(150,t0); o.frequency.linearRampToValueAtTime(185,t1); o2.frequency.setValueAtTime(154,t0); o2.frequency.linearRampToValueAtTime(190,t1);
    f.type='lowpass'; f.frequency.value=1500; f.Q.value=2;
    am.frequency.value=38; ag.gain.value=.35; am.connect(ag).connect(g.gain);
    g.gain.setValueAtTime(0,t0); g.gain.linearRampToValueAtTime(vol,t0+naik); g.gain.setValueAtTime(vol,t1-turun); g.gain.linearRampToValueAtTime(0,t1);
    o.connect(f); o2.connect(f); f.connect(g).connect(out); [o,o2,am].forEach(n=>{n.start(t0); n.stop(t1+.05);});
  },
  duk(ac, out, t0, vol=.55){const o=ac.createOscillator(), g=ac.createGain(); o.frequency.setValueAtTime(110,t0); o.frequency.exponentialRampToValueAtTime(42,t0+.25);
    env(g,t0,[[.005,vol],[.3,0]]); o.connect(g).connect(out); o.start(t0); o.stop(t0+.32);
    const n=sumberNoise(ac,t0,.08,Math.floor(t0*31)), f=ac.createBiquadFilter(); f.type='lowpass'; f.frequency.value=900; const g2=ac.createGain(); env(g2,t0,[[.003,vol*.5],[.07,0]]); n.connect(f).connect(g2).connect(out);},
  cus(ac, out, t0, vol=.3){const n=sumberNoise(ac,t0,.22,Math.floor(t0*53)), f=ac.createBiquadFilter(); f.type='bandpass'; f.Q.value=2;
    f.frequency.setValueAtTime(3000,t0); f.frequency.exponentialRampToValueAtTime(7000,t0+.18); const g=ac.createGain(); env(g,t0,[[.01,vol],[.2,0]]); n.connect(f).connect(g).connect(out);
    const o=ac.createOscillator(), g2=ac.createGain(); o.type='square'; o.frequency.setValueAtTime(2400,t0+.02); o.frequency.exponentialRampToValueAtTime(900,t0+.12); env(g2,t0+.02,[[.005,vol*.18],[.11,0]]); o.connect(g2).connect(out); o.start(t0+.02); o.stop(t0+.15);},
  siulTurun(ac, out, t0, dur=1.1, vol=.13){const o=ac.createOscillator(), g=ac.createGain(), v=ac.createOscillator(), vg=ac.createGain(); o.type='sine';
    o.frequency.setValueAtTime(1100,t0); o.frequency.exponentialRampToValueAtTime(260,t0+dur); v.frequency.value=6; vg.gain.value=18; v.connect(vg).connect(o.frequency);
    env(g,t0,[[.06,vol],[dur*.8,vol*.8],[dur,0]]); o.connect(g).connect(out); [o,v].forEach(n=>{n.start(t0); n.stop(t0+dur+.05);});},
  hutan(ac, out, dur){
    const n=sumberNoise(ac,0,dur,1), f=ac.createBiquadFilter(); f.type='lowpass'; f.frequency.value=700;
    const g=ac.createGain(); g.gain.value=.05; n.connect(f).connect(g).connect(out);
    const n2=sumberNoise(ac,0,dur,2), f2=ac.createBiquadFilter(); f2.type='bandpass'; f2.frequency.value=5200; f2.Q.value=3;
    const g2=ac.createGain(); g2.gain.value=.012; n2.connect(f2).connect(g2).connect(out);
  },
  burung(ac, out, t0, nada=3200){
    for(let i=0;i<3;i++){const o=ac.createOscillator(), g=ac.createGain(), a=t0+i*.13;
      o.frequency.setValueAtTime(nada,a); o.frequency.exponentialRampToValueAtTime(nada*1.45,a+.07);
      env(g,a,[[.01,.045],[.08,0]]); o.connect(g).connect(out); o.start(a); o.stop(a+.1);}
  },
  whoosh(ac, out, tc, vol=.4){
    const t0=tc-.27, n=sumberNoise(ac,t0,.6,Math.floor(tc*100)), f=ac.createBiquadFilter(); f.type='bandpass'; f.Q.value=1.2;
    f.frequency.setValueAtTime(350,t0); f.frequency.exponentialRampToValueAtTime(2600,tc); f.frequency.exponentialRampToValueAtTime(700,tc+.3);
    const g=ac.createGain(); env(g,t0,[[.27,vol],[.58,0]]); n.connect(f).connect(g).connect(out);
  },
  ting(ac, out, t0, vol=.32){
    [1760,2637,3520].forEach((fq,i)=>{const o=ac.createOscillator(), g=ac.createGain(); o.type='sine'; o.frequency.value=fq;
      env(g,t0,[[.005,vol/(i+1)],[.6,0]]); o.connect(g).connect(out); o.start(t0); o.stop(t0+.65);});
  },
  pop(ac, out, t0, vol=.3){const o=ac.createOscillator(), g=ac.createGain(); o.frequency.setValueAtTime(260,t0); o.frequency.exponentialRampToValueAtTime(900,t0+.06);
    env(g,t0,[[.005,vol],[.09,0]]); o.connect(g).connect(out); o.start(t0); o.stop(t0+.1);},
  klik(ac, out, t0, vol=.35){
    const n=sumberNoise(ac,t0,.03,Math.floor(t0*77)), f=ac.createBiquadFilter(); f.type='highpass'; f.frequency.value=2500;
    const g=ac.createGain(); env(g,t0,[[.002,vol],[.025,0]]); n.connect(f).connect(g).connect(out);
    const o=ac.createOscillator(), g2=ac.createGain(); o.type='square'; o.frequency.value=1250; env(g2,t0,[[.002,vol*.25],[.035,0]]); o.connect(g2).connect(out); o.start(t0); o.stop(t0+.04);
  },
  tweng(ac, out, t0, nada=196, vol=.28){
    const o=ac.createOscillator(), f=ac.createBiquadFilter(), g=ac.createGain(); o.type='sawtooth';
    o.frequency.setValueAtTime(nada*1.06,t0); o.frequency.exponentialRampToValueAtTime(nada,t0+.05);
    f.type='lowpass'; f.frequency.setValueAtTime(3200,t0); f.frequency.exponentialRampToValueAtTime(300,t0+.35);
    const lfo=ac.createOscillator(), lg=ac.createGain(); lfo.frequency.value=9; lg.gain.value=nada*.03; lfo.connect(lg).connect(o.frequency); lfo.start(t0); lfo.stop(t0+.5);
    env(g,t0,[[.004,vol],[.45,0]]); o.connect(f).connect(g).connect(out); o.start(t0); o.stop(t0+.5);
  },
  boing(ac, out, t0, vol=.22){const o=ac.createOscillator(), g=ac.createGain(); o.type='triangle';
    o.frequency.setValueAtTime(180,t0); o.frequency.exponentialRampToValueAtTime(520,t0+.18); o.frequency.exponentialRampToValueAtTime(300,t0+.32);
    const lfo=ac.createOscillator(), lg=ac.createGain(); lfo.frequency.value=22; lg.gain.value=40; lfo.connect(lg).connect(o.frequency); lfo.start(t0); lfo.stop(t0+.4);
    env(g,t0,[[.01,vol],[.38,0]]); o.connect(g).connect(out); o.start(t0); o.stop(t0+.4);}
};
/* jadwal efek adegan 1 — di jeda VO, jarang */
function jadwalEfek(ac, out){
  EFEK.hutan(ac,out,WAKTU.dur);
  EFEK.burung(ac,out,.15,3400); EFEK.burung(ac,out,2.75,2900);
  EFEK.pop(ac,out,WAKTU.stikMuncul,.25); EFEK.ting(ac,out,WAKTU.stikMuncul+.08,.22);
  WAKTU.tekan.forEach((a,i)=>{EFEK.klik(ac,out,a,.3); EFEK.tweng(ac,out,a+.01,[196,220,175,247][i],.2);});
  EFEK.boing(ac,out,WAKTU.tawon+.05,.16);
  /* adegan 2 */
  const W2=WAKTU.s2;
  EFEK.burung(ac,out,9.0,3600);
  EFEK.dengung(ac,out,W2.mulai+1.25,W2.serang+.15,.17,1.2,.12);
  EFEK.duk(ac,out,W2.serang,.38); EFEK.tweng(ac,out,W2.serang+.02,165,.22);
  EFEK.dengung(ac,out,W2.serang+.1,W2.potB-.1,.05,.1,.3);
  EFEK.cus(ac,out,W2.sengat,.32);
  EFEK.siulTurun(ac,out,W2.lumpuh[0],1.15,.12);
  EFEK.pop(ac,out,W2.telur,.32); EFEK.ting(ac,out,W2.telur+.05,.12);
  EFEK.dengung(ac,out,W2.pergi,W2.pergi+.7,.14,.15,.25);
  /* adegan 3 */
  const W3=WAKTU.s3;
  EFEK.burung(ac,out,18.0,3300);
  [0,.12,.24].forEach(d=>EFEK.klik(ac,out,W3.bangun[1]+d,.12));
  EFEK.krek(ac,out,W3.tetas-.1,.2);
  EFEK.lalat(ac,out,W3.potA-.05,W3.bungkus[1],.09);
  EFEK.tweng(ac,out,W3.lalatKena,208,.14);
  for(let i=0;i<4;i++) EFEK.sret(ac,out,W3.bungkus[0]+i*.17,.15,.13);
  for(let i=0;i<14;i++) EFEK.tik(ac,out,W3.potB+.05+i*.14,.07);
  [.25,.75].forEach(f=>{const a=W3.potB+(W3.potC-W3.potB)*f; EFEK.jangkrik(ac,out,a-.2,.05); EFEK.jangkrik(ac,out,a+.1,.05);});
  EFEK.burung(ac,out,W3.potC+.1,3500);
  W3.sedot.forEach(a=>EFEK.sruput(ac,out,a,.55,.2));
  /* adegan 4-7 */
  const W4=WAKTU.s4, W5=WAKTU.s5, W6=WAKTU.s6, W7=WAKTU.s7;
  for(let a=W4.mulai+.3;a<W6.fajar[0];a+=.9) EFEK.jangkrik(ac,out,a,.035);
  EFEK.pop(ac,out,W4.suntik,.18); EFEK.cus(ac,out,W4.dorong[0]+.1,.14); EFEK.ajaib(ac,out,W4.kimia[0],.08);
  EFEK.pop(ac,out,W4.stik,.2); EFEK.ting(ac,out,W4.stik+.06,.12);
  W4.tekan.forEach((a,i)=>{EFEK.klik(ac,out,a,.22); EFEK.sret(ac,out,a+.05,.12,.08);});
  /* gerakan yang sama berulang: klik + tweng nada sama tiap ruas tenda */
  {let last=-1; for(let tt=W5.bangun[0];tt<W5.bangun[1];tt+=1/120){const pr=Math.floor(tendaProg(tt)*TENDA_N); if(pr!==last){last=pr; if(tendaUrut[Math.min(pr,TENDA_N-1)]>=0 && (tt<W5.potA||pr%3===0)){EFEK.klik(ac,out,tt,tt<W5.potA?.18:.1); if(tt<W5.potA)EFEK.tweng(ac,out,tt+.01,196,.08);}}}}
  EFEK.hujan(ac,out,W5.hujan[0],W5.hujan[1],.08); EFEK.pop(ac,out,W5.payung,.16);
  [0,.55,1.1].forEach(d=>EFEK.sruput(ac,out,W6.potA+.1+d,.5,.16)); EFEK.sendawa(ac,out,W6.jatuh[0]-.15,.12);
  EFEK.siulTurun(ac,out,W6.jatuh[0]+.05,.75,.08);
  for(let i=0;i<8;i++) EFEK.sret(ac,out,W6.kepompong[0]+i*.22,.16,.08);
  EFEK.burung(ac,out,W6.fajar[0]+.8,3400); EFEK.burung(ac,out,W6.fajar[0]+2.2,2800);
  EFEK.pop(ac,out,W7.hati,.22); EFEK.ting(ac,out,W7.hati+.05,.12);
  EFEK.zip(ac,out,W7.turun,.44,.1); EFEK.tok(ac,out,W7.darat,.26); EFEK.boing(ac,out,W7.darat+.05,.08);
}
async function campurSuara(voArrayBuf){
  const ac=new OfflineAudioContext(2,Math.ceil(WAKTU.dur*SR),SR);
  const lim=ac.createDynamicsCompressor(); lim.threshold.value=-4; lim.ratio.value=12; lim.attack.value=.003; lim.release.value=.12; const akhir=ac.createGain(); akhir.gain.value=.8; lim.connect(akhir).connect(ac.destination);
  if(voArrayBuf){const vb=await ac.decodeAudioData(voArrayBuf.slice(0)); const s=ac.createBufferSource(); s.buffer=vb; const g=ac.createGain(); g.gain.value=1; s.connect(g).connect(lim); s.start(0);}
  const fx=ac.createGain(); fx.gain.value=.42; fx.connect(lim); jadwalEfek(ac,fx);
  return ac.startRendering();
}
