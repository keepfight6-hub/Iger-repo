/* ==== SUARA: VO + efek suara sintesis sendiri (tanpa ElevenLabs) */
const SR = 48000;
function bufNoise(ac, dur, seed){const b=ac.createBuffer(1,Math.ceil(dur*SR),SR),d=b.getChannelData(0),r=rng(seed);for(let i=0;i<d.length;i++)d[i]=r()*2-1;return b;}
function sumberNoise(ac, t0, dur, seed){const s=ac.createBufferSource(); s.buffer=bufNoise(ac,dur,seed); s.start(t0); return s;}
function env(g, t0, pts){g.gain.setValueAtTime(0,t0); pts.forEach(([dt,v])=>g.gain.linearRampToValueAtTime(v,t0+dt));}
const EFEK = {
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
  EFEK.whoosh(ac,out,WAKTU.potA,.38); EFEK.whoosh(ac,out,WAKTU.potB,.38); EFEK.whoosh(ac,out,WAKTU.potC,.42);
  EFEK.pop(ac,out,WAKTU.stikMuncul,.25); EFEK.ting(ac,out,WAKTU.stikMuncul+.08,.22);
  WAKTU.tekan.forEach((a,i)=>{EFEK.klik(ac,out,a,.3); EFEK.tweng(ac,out,a+.01,[196,220,175,247][i],.2);});
  EFEK.boing(ac,out,WAKTU.tawon+.05,.16);
}
async function campurSuara(voArrayBuf){
  const ac=new OfflineAudioContext(2,Math.ceil(WAKTU.dur*SR),SR);
  const lim=ac.createDynamicsCompressor(); lim.threshold.value=-4; lim.ratio.value=12; lim.attack.value=.003; lim.release.value=.12; lim.connect(ac.destination);
  if(voArrayBuf){const vb=await ac.decodeAudioData(voArrayBuf.slice(0)); const s=ac.createBufferSource(); s.buffer=vb; const g=ac.createGain(); g.gain.value=1; s.connect(g).connect(lim); s.start(0);}
  const fx=ac.createGain(); fx.gain.value=1; fx.connect(lim); jadwalEfek(ac,fx);
  return ac.startRendering();
}
