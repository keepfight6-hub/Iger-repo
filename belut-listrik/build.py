import glob
parts=sorted(glob.glob('src/0*'))
out=''.join(open(p).read() for p in parts)
open('index.html','w').write(out)
print(len(out))
