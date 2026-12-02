import numpy as np, wave
SR=48000; DUR=47.3; N=int(SR*DUR)
out=np.zeros(N); rng=np.random.default_rng(7)
def tt(d): return np.arange(int(SR*d))/SR
def lp(x,a):  # one-pole lowpass, a in (0,1): higher = brighter
    y=np.empty_like(x); s=0.
    for i in range(len(x)): s+=a*(x[i]-s); y[i]=s
    return y
def lpv(x,fc):
    a=1-np.exp(-2*np.pi*fc/SR); return lp(x,a)
def env(n,a=.005,r=.1):
    e=np.ones(n); na=max(1,min(n//2,int(a*SR))); nr=max(1,min(n//2,int(r*SR)))
    e[:na]=np.linspace(0,1,na); e[-nr:]*=np.linspace(1,0,nr); return e
def add(t0,x,v):
    i=int(t0*SR); j=min(N,i+len(x)); out[i:j]+=x[:j-i]*v
def norm(x): m=np.max(np.abs(x)) or 1; return x/m
# --- bunyi dasar
def zap(d,kuat=1.0,teredam=False):
    t=tt(d); n=len(t)
    buzz=sum(np.sign(np.sin(2*np.pi*f*t))*w for f,w in [(120,1),(240,.5),(360,.3)])
    cr=rng.standard_normal(n)*(rng.random(n)<(.02+.05*kuat))
    cr=np.convolve(cr,np.exp(-np.arange(200)/30),'same')
    am=.55+.45*np.abs(np.sin(2*np.pi*(9+6*kuat)*t+rng.random()*6))
    x=(buzz*.25*am+cr*1.2)
    x=lpv(x,2200 if teredam else 5000)
    return norm(x)*env(n,.03,.15)
def cipratan(d=.7):
    t=tt(d); n=len(t); x=rng.standard_normal(n)
    x=lpv(x,3000)-lpv(x,300); x*=np.exp(-t*6)*(1-np.exp(-t*200))
    for k in range(10):  # tetesan
        t0=.1+rng.random()*.5; f=900+rng.random()*900; tt0=tt(.06)
        dr=np.sin(2*np.pi*f*(1+3*tt0)*tt0)*np.exp(-tt0*60); i=int(t0*SR); x[i:i+len(dr)]+=dr[:max(0,n-i)]*.3
    return norm(x)
def gedebuk(d=.35,f=75):
    t=tt(d); x=np.sin(2*np.pi*f*t*(1-.3*t))*np.exp(-t*14)+lpv(rng.standard_normal(len(t)),400)*np.exp(-t*30)*.5
    return norm(x)
def bloop(f0=380,f1=760,d=.18):
    t=tt(d); f=np.linspace(f0,f1,len(t)); ph=2*np.pi*np.cumsum(f)/SR
    return np.sin(ph)*np.sin(np.pi*t/d)**2
def ting(f=2600,d=1.2):
    t=tt(d); return (np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.76*t))*np.exp(-t*4)*(1-np.exp(-t*400))
def dentang(d=.5):
    t=tt(d); x=sum(np.sin(2*np.pi*f*t)*np.exp(-t*k) for f,k in [(1250,9),(2110,12),(3340,16)])
    return norm(x)*(1-np.exp(-t*800))
def puf(d=.6):
    t=tt(d); x=lpv(rng.standard_normal(len(t)),900)*np.sin(np.pi*t/d)**1.5; return norm(x)
def gores(d):
    t=tt(d); x=lpv(rng.standard_normal(len(t)),4000)-lpv(rng.standard_normal(len(t)),1500)
    am=(np.sin(2*np.pi*7*t)>0).astype(float); am=lpv(am,60); return norm(x*am)*env(len(t),.05,.1)
def derap(d):
    x=np.zeros(int(d*SR))
    k=0.
    while k<d-.1:
        y=gedebuk(.12,110+rng.random()*40)*.6+cipratan(.25)[:int(.12*SR)]*.4
        i=int(k*SR); x[i:i+len(y)]+=y[:len(x)-i]; k+=.07+rng.random()*.06
    return norm(lpv(x,2500))*env(len(x),.4,.6)
def ambien(d,fc=500,kuat=1):
    x=lpv(np.cumsum(rng.standard_normal(int(d*SR)))*.02,fc); x-=lpv(x,40); return norm(x)*env(len(x),.3,.3)
def swish(d=.5):
    t=tt(d); x=lpv(rng.standard_normal(len(t)),1800)*np.sin(np.pi*t/d)**2; return norm(x)
# --- jadwal (detik, volume pelan)
for a,b in [(0,7.04),(7.04,21.8),(38.3,47.3)]: add(a,ambien(b-a,600),.05)
add(25.85,ambien(12.45,250),.035)
for K in [dict(t0=0,loncat=2.62,kena=3.50,setrum=3.90,kuat=5.15,reda=6.46),dict(t0=42.3,loncat=42.82,kena=43.55,setrum=43.78,kuat=44.42,reda=45.75)]:
    add(K['t0']+.1,zap(K['loncat']-K['t0']-.2,.3,True),.05)
    add(K['loncat']-.05,swish(.5),.12); add(K['loncat'],cipratan(.8),.22)
    add(K['kena'],gedebuk(),.3)
    add(K['setrum'],zap(K['kuat']-K['setrum'],.5),.12)
    add(K['kuat'],zap(K['reda']-K['kuat'],1.0),.2)
    add(K['reda']+.05,puf(),.12)
add(1.2,zap(.25,.2),.06)
add(9.2,gores(1.8),.05)
add(11.55,derap(4.05),.16)
for i,d in enumerate([14.35,14.47,14.59]): add(d,bloop(300+i*60,700+i*80),.2)
for i in range(3): add(15.72+i*.1,cipratan(.7),.16)
add(17.2,gedebuk(.25,95),.15)
add(18.97,zap(1.98,1.0),.2)
for k in range(9): add(20.35+k*.15+rng.random()*.05,bloop(200+rng.random()*150,500+rng.random()*300,.14),.16)
add(21.95,swish(.4),.04); add(23.75,swish(.4),.04)
for k in range(5): add(26.0+k*.55,swish(.35),.06)
add(29.15,ting(),.12)
add(30.5,bloop(500,300,.2),.1)
add(31.25,gedebuk(.4,60),.12)
add(32.58,cipratan(.8),.22); add(32.5,swish(.4),.1)
add(33.3,dentang(),.18)
add(34.16,zap(1.9,.5),.12)
for k in range(15): add(36.06+k*.13,zap(.11,1.0),.16)
add(38.4,zap(3.8,.6,True),.08)
add(41.0,zap(.25,.2),.05)
st=np.stack([out,out],1)
# sedikit lebar stereo untuk ambien
pk=np.max(np.abs(st)); print('puncak sfx',pk)
st=np.clip(st,-1,1)
with wave.open('sfx.wav','wb') as w:
    w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((st*32767).astype('<i2').tobytes())
