"""The film's music and SFX taken from the user's reference video (ref2), at the user's request: the reference's own
music stems (demucs: other + bass + drums, its voice stem left out) fitted to the film, and its own effect sounds cut
out and placed on the film's actions. Our voiceover stays. Usage: python3 make_from_ref.py <stems dir>"""
import re, sys, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, resample
D = sys.argv[1]; SR = 44100; DUR = 35.6; N = int(DUR * SR)
ld = lambda s: sf.read(f'{D}/{s}.wav')[0]
oth, bas, drm = ld('other'), ld('bass'), ld('drums')
mus = oth + bas + drm
def seg(x, a, b): return x[int(a * SR):int(b * SR)].copy()
def fade(x, fi=.01, fo=.01):
    n = len(x); e = np.ones(n); a, b = int(fi * SR), int(fo * SR)
    if a: e[:a] = np.linspace(0, 1, a)
    if b: e[-b:] = np.linspace(1, 0, b)
    return x * e[:, None]
out = np.zeros((N, 2))
def put(buf, x, t, g=1.0):
    i = int(round(t * SR)); x = x[:max(0, N - i)] * g; buf[i:i + len(x)] += x
# 1. intro (0 -> 18.33): the reference's intro keys, looped with crossfades
LOOP = seg(oth, 0.05, 4.75); t = 0.0; XF = .35
while t < 18.33:
    put(out, fade(LOOP, XF if t > 0 else .2, XF), t); t += len(LOOP) / SR - XF
i0 = int(18.33 * SR); out[i0 - int(.25 * SR):i0] *= np.linspace(1, 0, int(.25 * SR))[:, None]; out[i0:] = 0
# 2. the reference's own break and drop: groove from its first downbeat, one bar (15.70 -> 18.30) taken out so its
#    final hit lands on the logo; the drop on "Now, there's an app for that"
DROP = 18.88; R0 = 5.37
A = fade(seg(mus, R0 - .01, 15.70), .005, .015); Bp = fade(seg(mus, 18.30, 23.0), .015, .4)
put(out, A, DROP - .01); put(out, Bp, DROP - .01 + len(A) / SR - .015)
hit = DROP + (15.70 - R0) + (22.15 - 18.30)
# 3. under the logo: the reference's opening chord rings out softly
put(out, fade(seg(oth, 0.05, 2.6), .4, 1.2), hit + .25, .55)
out *= .89 / np.abs(out).max(); sf.write('music.wav', out.astype(np.float32), SR)
print('music: drop', DROP, 'hit', round(hit, 2))
# ---- SFX kit cut from the reference: its word "thocks" and its whoosh, from the intro where the drums stem holds only effects
TH = [fade(seg(drm, a - .004, a + .17), .002, .05) for a in (0.778, 1.637, 2.078, 1.44)]
WH = fade(seg(drm + oth * 0, 3.2, 3.62), .05, .12)
KICK = fade(seg(drm, 5.365, 5.66), .002, .05)
HP = lambda x, f: np.stack([sosfilt(butter(2, f, 'high', fs=SR, output='sos'), x[:, c]) for c in range(2)], 1)
TICK = HP(TH[0], 2500) * 3
# ---- round 3 (the user's second reference, ref3): its sound effects replace the kit above when its stems are given
LOGOHIT = None
if len(sys.argv) > 2:
    D3 = sys.argv[2]; d3 = sf.read(f'{D3}/drums.wav')[0]; m3 = d3 + sf.read(f'{D3}/bass.wav')[0] + sf.read(f'{D3}/other.wav')[0]
    nz = lambda x, p=.5: x * (p / np.abs(x).max())
    cut = lambda x, a, b, fi=.002, fo=.04: nz(fade(seg(x, a, b), fi, fo))
    POPA, POPB = cut(d3, 4.115, 4.30), cut(d3, 3.775, 3.95)            # its word pops: a sharp pop with a low body, a soft one
    TICKA, TICKB = cut(d3, 7.198, 7.30, .001, .03), cut(d3, 27.775, 27.90, .001, .04)   # its clicks
    TH = [POPA, POPB, POPA * .85, POPB * 1.1]
    WH = cut(d3, 20.72, 21.15, .08, .12)                                 # its air whoosh
    SUB = cut(d3, 14.65, 14.86, .002, .06); KICK = SUB.copy(); KICK[:len(POPA)] += .6 * POPA[:len(SUB)]
    TICK = TICKA * 1.4
    LOGOHIT = nz(fade(seg(m3, 44.70, 46.6), .002, .6), .9)              # its closing logo hit
    print('sfx kit: ref3')
sfx = np.zeros((N, 2)); k = [0]
def thock(t, g=1.0): put(sfx, TH[k[0] % 4], t - .004, g); k[0] += 1
def whoosh(t, dur=.42, g=1.0): x = WH if abs(dur - .42) < .01 else resample(WH, int(dur * SR)); put(sfx, x, t - dur / 2, g)
src = open('../film/index.html').read()
words = sorted({float(m) for m in re.findall(r"\['[^'\]]*?', (\d+\.\d+)", src) if 0 < float(m) < 35})
for t in words: thock(t, .9)
for t0 in [8.5, 10.94, 13.16]:
    for j in range(3): thock(t0 + .12 + j * .12, .7)
for t in [.9, 22.05, 29.45, 30.35]: thock(t, 1.0); put(sfx, TICK, t, .8)          # presses and taps
for t in [5.25, 7.55, 10.39, 12.61, 27.9, 29.96, 34.1]: thock(t, .75)          # cards, inbox, photos, heart, points
for i in range(4): thock(22.45 + i * .16, .6)
for i in range(4): thock(24.0 + i * .12, .55)
for i in range(11): thock(14.95 + i * .045, .35)
for i in range(0, 27, 2): thock(15.3 + i * .04, .3)
thock(2.3, 1.0); put(sfx, KICK, 2.296, .45)                                                       # the plane lands: Sent
for t in [3.2, 3.96] + [4.22 + j * .105 for j in range(9)]: thock(t, .75 if t < 4 else .45)       # sent rows land
for t in np.arange(4.27, 5.3, .105): put(sfx, TICK, t, .25)
for t in np.arange(21.17, 22.0, .09): put(sfx, TICK, t, .3)
for t in np.arange(27.3, 28.3, .14): put(sfx, TICK, t, .3)
for t, g in [(1.15, .8), (1.6, .55), (2.05, .5), (3.0, .35), (5.3, .7), (7.62, .8), (7.72, .6), (10.95, .8), (13.1, .8), (15.18, .9), (17.3, .7), (18.66, .8),
             (20.62, .9), (20.98, .7), (22.2, .6), (23.78, .8), (26.95, .7), (28.6, .6), (28.78, .8), (30.72, .9), (33.0, .6)]:
    whoosh(t, .42, g)
for t in [7.0, 30.82, 31.62, 32.5]: put(sfx, KICK, t - .004, .9); thock(t, .8)                        # slams
for t0, n in [(20.9, 6), (23.7, 6), (26.85, 6), (28.7, 6), (30.6, 4)]:
    for j in range(n): thock(t0 + j * .07 + .05, .25)
if LOGOHIT is not None: put(sfx, LOGOHIT, 33.22, .8)
for t in [5.25, 7.55]: put(sfx, TICK, t, .6)
sfx *= 1.4 / np.abs(sfx).max(); sf.write('sfx.wav', sfx.astype(np.float32), SR, subtype='FLOAT'); print('sfx ok')
