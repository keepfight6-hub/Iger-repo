/* ==== [11] PEMUTAR */
const LEMBAR=[3.6,9.5,13.0,19.5,22.8,27.5,31.6,36.6,40.5,44.8];
const vo=document.getElementById('vo'),btn=document.getElementById('play'),pos=document.getElementById('pos'),tm=document.getElementById('tm');
let main=false,t0=0,tNow=0;
function tampil(t){tNow=t;frame(t);pos.value=Math.round(t/SCENE.dur*1000);tm.textContent=t.toFixed(2)+' dtk';}
function loop(){if(!main)return;let t=(performance.now()-t0)/1000;
  if(t>=SCENE.dur){main=false;btn.textContent='▶ Putar';vo.pause();tampil(SCENE.dur);return;}
  tampil(t);requestAnimationFrame(loop);}
btn.onclick=()=>{document.getElementById('sheet').style.display='none';
  if(main){main=false;vo.pause();btn.textContent='▶ Putar';return;}
  if(tNow>=SCENE.dur-.05)tNow=0;
  main=true;btn.textContent='❚❚ Jeda';t0=performance.now()-tNow*1000;
  try{vo.currentTime=tNow;vo.play().catch(()=>{});}catch(e){}
  requestAnimationFrame(loop);};
pos.oninput=()=>{main=false;vo.pause();btn.textContent='▶ Putar';tampil(pos.value/1000*SCENE.dur);};
document.getElementById('full').onclick=()=>{document.body.classList.toggle('fs');if(document.body.classList.contains('fs')&&document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>{});};
document.getElementById('wrap').onclick=()=>{if(document.body.classList.contains('fs')){document.body.classList.remove('fs');if(document.fullscreenElement)document.exitFullscreen();}};
document.getElementById('lembar').onclick=()=>{const sh=document.getElementById('sheet');
  if(sh.style.display==='grid'){sh.style.display='none';return;}
  main=false;vo.pause();btn.textContent='▶ Putar';sh.innerHTML='';
  LEMBAR.forEach(tt=>{frame(tt);const d=document.createElement('div'),c=kanvas(270,480);c.getContext('2d').drawImage(cv,0,0,270,480);d.appendChild(c);
    const l=document.createElement('span');l.textContent=tt.toFixed(1)+' dtk';d.appendChild(l);sh.appendChild(d);});
  sh.style.display='grid';frame(tNow);};
document.fonts.ready.then(()=>tampil(0.4));
</script>
</body>
</html>
