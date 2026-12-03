"""Efek suara pelan buatan sendiri (tanpa ElevenLabs) -> audio/sfx.wav
Semua bunyi disintesis dengan numpy dan ditaruh mengikuti waktu kata VO (kata.json)."""
import json, wave, numpy as np
SR = 48000; DUR = 43.8
N = int(SR * DUR); out = np.zeros((N, 2))
rs = np.random.default_rng(7)
K = json.load(open('kata.json'))
def kt(w, after=0):
    for x in K:
        if x['t0'] >= after - .01 and x['w'].lower().startswith(w): return x['t0']
def db(x): return 10 ** (x / 20)
def env(n, a=.005, r=.1):
    t = np.arange(n) / SR; e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / r); return e
def lp(x, k):  # low-pass satu kutub
    y = np.zeros_like(x); s = 0.
    for i in range(len(x)): s += k * (x[i] - s); y[i] = s
    return y
def taruh(sig, t, vol_db, pan=0.):
    i = int(t * SR); sig = sig[: max(0, N - i)] * db(vol_db)
    l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    out[i:i + len(sig), 0] += sig * l * 1.41; out[i:i + len(sig), 1] += sig * r * 1.41
def sweep(f0, f1, d, a=.004, r=None):
    n = int(d * SR); f = np.geomspace(f0, f1, n); ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * env(n, a, r or d / 3)
def noise(d): return rs.standard_normal(int(d * SR))
def bunyi_plop():
    s = sweep(520, 160, .18) * .9; n = int(.08 * SR); s[:n] += lp(noise(.08), .2) * env(n, .002, .02) * .5; return s
def bunyi_tik(f=2600): n = int(.035 * SR); return np.sin(2 * np.pi * f * np.arange(n) / SR) * env(n, .0005, .006)
def bunyi_bloop(): return sweep(300, 900, .16, .01, .06)
def bunyi_pop(): x = lp(noise(.05), .5) * env(int(.05 * SR), .0005, .008); return x + sweep(1800, 900, .05, .001, .015) * .5
def bunyi_duk(): n = int(.35 * SR); t = np.arange(n) / SR; return np.sin(2 * np.pi * (95 - 40 * t) * t) * env(n, .002, .08) + lp(noise(.35), .08) * env(n, .002, .04) * .6
def bunyi_cicit(): return sweep(1800, 2600, .12, .01, .05) * .8
def bunyi_langkah(): return lp(noise(.06), .15) * env(int(.06 * SR), .002, .015)
def bunyi_desit(d): x = lp(noise(d), .35); n = len(x); return x * np.linspace(1, 0, n) ** 1.5 * np.minimum(1, np.arange(n) / (.05 * SR))
def bunyi_coret(d): x = lp(noise(d), .6); n = len(x); m = (np.sin(np.arange(n) / SR * 2 * np.pi * 9) > -.2).astype(float); return x * lp(m, .01) * .7
def bunyi_lubdub():
    a = sweep(70, 50, .14, .005, .05); b = sweep(85, 60, .12, .005, .04); s = np.zeros(int(.4 * SR)); s[:len(a)] += a; j = int(.18 * SR); s[j:j + len(b)] += b * .7; return s
def bunyi_bip(): n = int(.09 * SR); return np.sin(2 * np.pi * 1320 * np.arange(n) / SR) * env(n, .003, .05)
def bunyi_boing(): n = int(.5 * SR); t = np.arange(n) / SR; f = 260 + 90 * np.sin(2 * np.pi * 11 * t) * np.exp(-t * 6); return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, .004, .15)
def bunyi_klotak(): s = np.zeros(int(.4 * SR)); [s.__setitem__(slice(int(o * SR), int(o * SR) + int(.05 * SR)), lp(noise(.05), .4) * env(int(.05 * SR), .0005, .012) * g) for o, g in [(0, 1), (.09, .6), (.17, .35)]]; return s
def bunyi_wus(d=.35): x = lp(noise(d), .12); n = len(x); return x * np.sin(np.linspace(0, np.pi, n)) ** 2
def bunyi_kriuk(): s = np.zeros(int(.22 * SR)); [s.__setitem__(slice(int(o * SR), int(o * SR) + int(.03 * SR)), noise(.03) * env(int(.03 * SR), .0005, .006) * g) for o, g in [(0, 1), (.04, .7), (.09, .8), (.15, .5)]]; return s
def bunyi_kilau():
    s = np.zeros(int(1.0 * SR))
    for i, f in enumerate([1568, 1976, 2349, 3136]):
        n = int(.6 * SR); j = int(i * .07 * SR); s[j:j + n] += np.sin(2 * np.pi * f * np.arange(n) / SR) * env(n, .003, .18) * .5
    return s
def bunyi_tumbuh(): return sweep(220, 660, .45, .02, .2) * .8 + sweep(330, 990, .45, .02, .2) * .4
def bunyi_lonceng(): n = int(1.6 * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * 784 * t) + .5 * np.sin(2 * np.pi * 1176 * t) + .25 * np.sin(2 * np.pi * 1568 * t)) * env(n, .004, .5) * .5
def ambien(d, k, warna=None):
    x = lp(noise(d), k); n = len(x); f = int(.3 * SR); x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f); return x
def burung(): return sweep(3200, 4200, .07, .005, .03) * .6

# --- adegan 1: sabana (0 - 7.66)
taruh(ambien(7.66, .03), 0, -30)
for t in [1.3, 3.9, 5.9]: taruh(burung(), t, -34, .6); taruh(burung(), t + .1, -36, .6)
taruh(bunyi_plop(), .1, -15)
for i in range(5): taruh(bunyi_tik(), 2.35 + i * .25, -24, -.4)
taruh(bunyi_bloop(), 3.5, -22, .1); taruh(bunyi_pop(), 4.6, -18, .1)
taruh(bunyi_cicit(), 5.5, -24, .3); taruh(bunyi_duk(), 7.08, -15, .2)
# --- terowongan (7.66 - 15.72)
taruh(ambien(8.06, .008), 7.66, -26)
for i in range(10): taruh(bunyi_langkah(), 7.8 + i * .263, -27, (-1) ** i * .2)
taruh(bunyi_cicit(), 10.45, -27, -.5); taruh(bunyi_cicit(), 10.75, -28, .5); taruh(bunyi_cicit(), 12.25, -27, .3)
for t in [13.2, 13.9, 14.55, 15.38]: taruh(bunyi_pop(), t, -26, .2)
# --- lab (15.72 - 34.42)
taruh(np.sin(2 * np.pi * 100 * np.arange(int(18.7 * SR)) / SR) * .3 + ambien(18.7, .02), 15.72, -36)
taruh(bunyi_coret(.6), 16.75, -27, .4)
taruh(bunyi_tik(1800), kt('seperempat', 15.7) + .5, -24)
taruh(bunyi_cicit(), 20.4, -24, -.3); taruh(bunyi_duk(), kt('mati', 20.3) + .3, -19, -.3)
for i in range(18): taruh(bunyi_tik(3000), 22.25 + i * .1, -30, .4)
taruh(bunyi_tik(900) * 3, 24.4, -24, .4); taruh(bunyi_desit(1.8), 24.6, -26, .3)
for i in range(3): taruh(bunyi_tik(), 26.7 + i * .25, -26, .3)
taruh(bunyi_duk(), kt('pingsan', 26.6) + .4, -22)
tb = 28.58 + ((0.25 - 28.58 * 1.3) % 1) / 1.3
while tb < 30.3: taruh(bunyi_lubdub(), tb - .04, -14); taruh(bunyi_bip(), tb, -32, .5); tb += 1 / 1.3
for i in range(8): taruh(bunyi_tik(3000), 30.5 + i * .12, -30, .4)
taruh(bunyi_boing(), kt('bangun', 30.4) + .05, -20); taruh(bunyi_klotak(), kt('bangun', 30.4) + .65, -22, .4)
# --- sabana sore (34.42 - 43.8)
taruh(ambien(9.38, .03), 34.42, -30)
for t in [35.0, 37.9, 41.3]: taruh(burung(), t, -35, -.6)
taruh(bunyi_wus(), kt('ganti', 34.4) + .02, -26, .4); taruh(bunyi_plop() * .7, kt('bahan', 34.4) - .02, -22)
taruh(bunyi_kriuk(), 37.8, -22); taruh(bunyi_kriuk(), kt('gula', 37.6) - .05, -23)
taruh(bunyi_kilau(), kt('energi', 37.6) - .05, -22)
taruh(bunyi_pop(), kt('tanpa', 37.6) + .7, -24, .4)
taruh(bunyi_tumbuh(), kt('biasanya', 40.5) - .1, -22, .4)
taruh(bunyi_lonceng(), 42.55, -24)
pk = np.abs(out).max(); print('puncak sfx', 20 * np.log10(pk))
out = np.clip(out, -1, 1)
w = wave.open('audio/sfx.wav', 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((out * 32767).astype('<i2').tobytes()); w.close()
