import base64,pathlib
d=pathlib.Path(__file__).parent
h=(d/'shell.html').read_text()
h=h.replace('<!--THREE-->','<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>')
h=h.replace('/*VO*/','window.VO_B64="'+base64.b64encode((d.parent/'vo-potong.mp3').read_bytes()).decode()+'";')
h=h.replace('/*ADEGAN*/',(d/'adegan.js').read_text()).replace('/*SUARA*/',(d/'suara.js').read_text()).replace('/*RENDER*/',(d/'render.js').read_text())
(d.parent/'index.html').write_text(h); print(len(h))
