/* ==== RENDER MP4 (WebCodecs H.264 + AAC/Opus, muxer MP4 sendiri, faststart) */
const MUX = (()=>{
  const enc = new TextEncoder();
  const u8=v=>[v&255], u16=v=>[(v>>8)&255,v&255], u32=v=>[(v>>>24)&255,(v>>16)&255,(v>>8)&255,v&255];
  const str=s=>Array.from(enc.encode(s));
  function gabung(parts){let n=0; for(const p of parts)n+=p.length; const o=new Uint8Array(n); let i=0; for(const p of parts){o.set(p,i); i+=p.length;} return o;}
  function box(type,...isi){const body=gabung(isi.map(p=>p instanceof Uint8Array?p:new Uint8Array(p))); return gabung([new Uint8Array([...u32(body.length+8),...str(type)]),body]);}
  const full=(type,ver,flags,...isi)=>box(type,[ver,...u32(flags).slice(1)],...isi);
  const MATRIX=[...u32(0x10000),...u32(0),...u32(0),...u32(0),...u32(0x10000),...u32(0),...u32(0),...u32(0),...u32(0x40000000)];
  function desc(tag,isi){return [tag,isi.length,...isi];}
  function stts(deltas){const runs=[]; for(const d of deltas){const r=runs[runs.length-1]; if(r&&r[1]===d)r[0]++; else runs.push([1,d]);}
    return full('stts',0,0,u32(runs.length),...runs.map(([c,d])=>[...u32(c),...u32(d)]));}
  function stsz(sizes){return full('stsz',0,0,u32(0),u32(sizes.length),...sizes.map(s=>u32(s)));}
  const stsc=n=>full('stsc',0,0,u32(1),u32(1),u32(n),u32(1));
  const stco=off=>full('stco',0,0,u32(1),u32(off));
  function trakVideo(v,off,durMs){
    const N=v.chunks.length, delta=v.delta;
    const pts=v.chunks.map(c=>Math.round(c.timestamp*v.ts/1e6)), dts=pts.map((_,i)=>i*delta);
    let off_=pts.map((p,i)=>p-dts[i]), perluCtts=off_.some(o=>o!==0), geser=0;
    if(perluCtts){geser=Math.max(0,-Math.min(...off_)); off_=off_.map(o=>o+geser);}
    const kunci=[]; v.chunks.forEach((c,i)=>{if(c.type==='key')kunci.push(i+1);});
    const avc1=box('avc1',[0,0,0,0,0,0],u16(1),u16(0),u16(0),u32(0),u32(0),u32(0),u16(v.w),u16(v.h),u32(0x480000),u32(0x480000),u32(0),u16(1),new Array(32).fill(0),u16(0x18),u16(0xffff),
      box('avcC',v.desc), box('pasp',u32(1),u32(1)));
    const stbl=box('stbl', full('stsd',0,0,u32(1),avc1), stts(new Array(N).fill(delta)), full('stss',0,0,u32(kunci.length),...kunci.map(k=>u32(k))),
      ...(perluCtts?[full('ctts',0,0,u32(N),...off_.map(o=>[...u32(1),...u32(o)]))]:[]), stsc(N), stsz(v.chunks.map(c=>c.data.length)), stco(off));
    const mediaDur=N*delta;
    const edts=perluCtts?[box('edts',full('elst',0,0,u32(1),u32(durMs),u32(geser),u32(0x10000)))]:[];
    return box('trak', full('tkhd',0,3,u32(0),u32(0),u32(1),u32(0),u32(durMs),u32(0),u32(0),u16(0),u16(0),u16(0),u16(0),MATRIX,u32(v.w<<16),u32(v.h<<16)), ...edts,
      box('mdia', full('mdhd',0,0,u32(0),u32(0),u32(v.ts),u32(mediaDur),u16(0x55c4),u16(0)),
        full('hdlr',0,0,u32(0),str('vide'),u32(0),u32(0),u32(0),str('Video\0')),
        box('minf', full('vmhd',0,1,u16(0),u16(0),u16(0),u16(0)), box('dinf',full('dref',0,0,u32(1),full('url ',0,1))), stbl)));
  }
  function trakAudio(a,off,durMs){
    const N=a.chunks.length, deltas=a.chunks.map(c=>Math.max(1,Math.round(c.duration*a.sr/1e6)));
    let entry;
    if(a.jenis==='aac'){
      const asc=Array.from(a.asc);
      const dcd=desc(4,[0x40,0x15,0,0,0,...u32(a.bitrate),...u32(a.bitrate),...desc(5,asc)]);
      const esd=desc(3,[...u16(0),0,...dcd,...desc(6,[2])]);
      entry=box('mp4a',[0,0,0,0,0,0],u16(1),u32(0),u32(0),u16(a.ch),u16(16),u16(0),u16(0),u32(a.sr<<16), full('esds',0,0,esd));
    } else {
      const dOps=box('dOps',[0],u8(a.ch),u16(a.preskip),u32(a.sr),u16(0),[0]);
      entry=box('Opus',[0,0,0,0,0,0],u16(1),u32(0),u32(0),u16(a.ch),u16(16),u16(0),u16(0),u32(a.sr<<16), dOps);
    }
    const mediaDur=deltas.reduce((x,y)=>x+y,0);
    const stbl=box('stbl', full('stsd',0,0,u32(1),entry), stts(deltas), stsc(N), stsz(a.chunks.map(c=>c.data.length)), stco(off));
    return box('trak', full('tkhd',0,3,u32(0),u32(0),u32(2),u32(0),u32(durMs),u32(0),u32(0),u16(0),u16(1),u16(0x100),u16(0),MATRIX,u32(0),u32(0)),
      box('mdia', full('mdhd',0,0,u32(0),u32(0),u32(a.sr),u32(mediaDur),u16(0x55c4),u16(0)),
        full('hdlr',0,0,u32(0),str('soun'),u32(0),u32(0),u32(0),str('Audio\0')),
        box('minf', full('smhd',0,0,u16(0),u16(0)), box('dinf',full('dref',0,0,u32(1),full('url ',0,1))), stbl)));
  }
  return function susun(v,a,durDtk){
    const durMs=Math.round(durDtk*1000);
    const ftyp=box('ftyp',str('isom'),u32(512),str('isom'),str('iso2'),str('avc1'),str('mp41'));
    const vSize=v.chunks.reduce((s,c)=>s+c.data.length,0);
    const moovDgn=(ov,oa)=>box('moov', full('mvhd',0,0,u32(0),u32(0),u32(1000),u32(durMs),u32(0x10000),u16(0x100),u16(0),u32(0),u32(0),MATRIX,new Array(24).fill(0),u32(a?3:2)),
      trakVideo(v,ov,durMs), ...(a?[trakAudio(a,oa,durMs)]:[]));
    const uk=moovDgn(0,0).length, mulai=ftyp.length+uk+8;
    const moov=moovDgn(mulai, mulai+vSize);
    const aSize=a?a.chunks.reduce((s,c)=>s+c.data.length,0):0;
    const mdatH=new Uint8Array([...u32(vSize+aSize+8),...str('mdat')]);
    return new Blob([ftyp,moov,mdatH,...v.chunks.map(c=>c.data),...(a?a.chunks.map(c=>c.data):[])],{type:'video/mp4'});
  };
})();

async function pilihVideo(){
  const coba=[[60,'avc1.64002A',12e6],[60,'avc1.4D402A',12e6],[60,'avc1.42E02A',12e6],[30,'avc1.640028',8e6],[30,'avc1.4D4028',8e6],[30,'avc1.42E028',8e6]];
  for(const [fps,codec,bitrate] of coba){const cfg={codec,width:W,height:H,bitrate,framerate:fps,avc:{format:'avc'}};
    try{if((await VideoEncoder.isConfigSupported(cfg)).supported) return {cfg,fps};}catch(e){}}
  return null;
}
async function pilihAudio(){
  for(const [codec,jenis] of [['mp4a.40.2','aac'],['opus','opus']]){const cfg={codec,sampleRate:48000,numberOfChannels:2,bitrate:160000};
    try{if((await AudioEncoder.isConfigSupported(cfg)).supported) return {cfg,jenis};}catch(e){}}
  return null;
}
async function encodeAudio(buf, sampai, pa){
  const chunks=[]; let meta=null;
  const ae=new AudioEncoder({output:(c,m)=>{const d=new Uint8Array(c.byteLength); c.copyTo(d); chunks.push({data:d,timestamp:c.timestamp,duration:c.duration||0}); if(m&&m.decoderConfig)meta=m.decoderConfig;}, error:e=>{throw e;}});
  ae.configure(pa.cfg);
  const N=Math.min(buf.length,Math.round(sampai*48000)), L=buf.getChannelData(0), R=buf.numberOfChannels>1?buf.getChannelData(1):L, blok=1024;
  for(let i=0;i<N;i+=blok){const n=Math.min(blok,N-i), d=new Float32Array(n*2); d.set(L.subarray(i,i+n),0); d.set(R.subarray(i,i+n),n);
    const ad=new AudioData({format:'f32-planar',sampleRate:48000,numberOfFrames:n,numberOfChannels:2,timestamp:Math.round(i/48000*1e6),data:d}); ae.encode(ad); ad.close();}
  await ae.flush(); ae.close();
  const fdur=pa.jenis==='aac'?1024/48000*1e6:20000;
  chunks.forEach(c=>{if(!c.duration)c.duration=fdur;});
  let desc=meta&&meta.description?new Uint8Array(meta.description instanceof ArrayBuffer?meta.description:meta.description.buffer):null;
  const a={jenis:pa.jenis,chunks,sr:48000,ch:2,bitrate:160000};
  if(pa.jenis==='aac') a.asc=(desc&&desc.length>=2&&desc.length<8)?desc:new Uint8Array([0x11,0x90]);
  else a.preskip=(desc&&desc.length>=12&&String.fromCharCode(...desc.slice(0,8))==='OpusHead')?(desc[10]|(desc[11]<<8)):312;
  return a;
}
async function renderMP4(sampai, lapor){
  if(!('VideoEncoder' in window)) throw new Error('Browser ini belum mendukung WebCodecs. Pakai Chrome terbaru.');
  const pv=await pilihVideo(); if(!pv) throw new Error('Encoder H.264 tidak tersedia di browser ini.');
  const pa=('AudioEncoder' in window)?await pilihAudio():null;
  const FPS=pv.fps, dur=Math.min(sampai,WAKTU.dur), N=Math.round(dur*FPS);
  lapor('Mencampur suara…',0);
  const buf=await campurSuara(voBytes());
  const a=pa?await encodeAudio(buf,dur,pa):null;
  const chunks=[]; let desc=null, galat=null;
  const ve=new VideoEncoder({output:(c,m)=>{const d=new Uint8Array(c.byteLength); c.copyTo(d); chunks.push({data:d,timestamp:c.timestamp,type:c.type}); if(m&&m.decoderConfig&&m.decoderConfig.description)desc=new Uint8Array(m.decoderConfig.description instanceof ArrayBuffer?m.decoderConfig.description:m.decoderConfig.description.buffer.slice(0));}, error:e=>{galat=e;}});
  ve.configure(pv.cfg);
  const t0=performance.now();
  for(let n=0;n<N;n++){
    if(galat) throw galat;
    frame(n/FPS);
    const vf=new VideoFrame(OUT,{timestamp:Math.round(n*1e6/FPS),duration:Math.round(1e6/FPS)});
    ve.encode(vf,{keyFrame:n%(FPS*2)===0}); vf.close();
    while(ve.encodeQueueSize>4) await new Promise(r=>setTimeout(r,2));
    if(n%6===0){const el=(performance.now()-t0)/1000, sisa=el/(n+1)*(N-n-1); lapor(`Merender ${Math.round(n/N*100)}% · sisa ±${Math.ceil(sisa)} dtk`, n/N); await new Promise(r=>setTimeout(r,0));}
  }
  await ve.flush(); ve.close(); if(galat) throw galat;
  if(!desc) throw new Error('Encoder tidak memberi konfigurasi avcC.');
  const blob=MUX({chunks,desc,w:W,h:H,ts:FPS*1000,delta:1000},a,dur);
  return {blob, info:`${W}×${H} ${FPS} fps · ${dur.toFixed(1).replace('.',',')} dtk · H.264 + ${a?(a.jenis==='aac'?'AAC':'Opus'):'tanpa suara'}`};
}
