"""i'llTip v2 SFX, made the way the first i'llTip film was (the ref3 kit, round 4):
a round pop on the first word of each line (never closer than 0.22 s), a sub drop on landings and slams,
a quiet low thump on the big transitions. No whooshes, no tap clicks, no closing logo hit.
Usage: python3 make_sfx_ref3_v2.py <ref3 stems dir> <out.wav>"""
import sys, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
D, OUT = sys.argv[1], sys.argv[2]; DRIVE = float(sys.argv[3]) if len(sys.argv) > 3 else 0; SR = 44100; DUR = 34.0; N = int(DUR * SR)
ld = lambda s: sf.read(f'{D}/{s}.wav')[0]
d3 = ld('drums')
def seg(x, a, b): return x[int(a * SR):int(b * SR)].copy()
def fade(x, fi=.002, fo=.04):
    n = len(x); e = np.ones(n); a, b = int(fi * SR), int(fo * SR)
    if a: e[:a] = np.linspace(0, 1, a)
    if b: e[-b:] = np.linspace(1, 0, b)
    return x * e[:, None]
def filt(x, f, kind): return np.stack([sosfilt(butter(2, f, kind, fs=SR, output='sos'), x[:, c]) for c in range(2)], 1)
soft = lambda x, lp, hp=120: filt(filt(x, lp, 'low'), hp, 'high')
nz = lambda x, p=.5: x * (p / np.abs(x).max())
cut = lambda a, b, fi=.002, fo=.04: fade(seg(d3, a, b), fi, fo)
POP2 = nz(soft(cut(4.115, 4.20, .002, .04), 2600), .4)       # the reference's round pop
SUB = nz(filt(cut(14.65, 14.86, .002, .06), 400, 'low'), .6)  # the reference's sub drop
sfx = np.zeros((N, 2)); last = [-1.0]
def put(x, t, g):
    i = int(round(t * SR)); x = x[:max(0, N - i)] * g; sfx[i:i + len(x)] += x
def pop(t, g=1.0, force=False):
    if not force and t - last[0] < .22: return
    put(POP2, t - .004, g); last[0] = t
# first word of each voice line
for t in [.34, 3.04, 5.45, 8.15, 13.5, 15.64, 18.08, 21.05, 23.41, 26.07, 30.11]: pop(t)
# landings: the request card, her answer, the logo lockup, the tip
for t, g in [(2.8, 1.0), (5.5, 1.0), (24.36, 1.0)]: put(SUB, t - .004, g)
put(SUB, 13.06 - .004, 1.0); pop(13.06, 1.0, True)          # the 3D logo lands (slam)
# big transitions: a quiet low thump only
for t in [15.35, 17.75, 20.75, 23.15, 28.95]: put(SUB, t - .004, .8)
sfx *= 1.0 / np.abs(sfx).max()
if DRIVE: sfx = np.tanh(DRIVE * sfx) / np.tanh(DRIVE)   # loud: every hit pushed up to near full level
sf.write(OUT, sfx.astype(np.float32), SR, subtype='FLOAT')
print('sfx ok')
