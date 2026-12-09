"""i'llTip SFX, round 4: only the user's last reference video (ref3), soft SaaS sounds.
The user disliked the harsh rapid "dash dash dash" clusters (ticks on counters, per-item pops on crowds, ads, chips).
So: soft sounds only (each low-passed), no rapid repeats (at least 0.22 s between any two pops), one sound per group.
Usage: python3 make_sfx_ref3.py <ref3 stems dir>   (writes sfx.wav; music.wav is untouched)"""
import re, sys, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
D = sys.argv[1]; SR = 44100; DUR = 35.6; N = int(DUR * SR)
ld = lambda s: sf.read(f'{D}/{s}.wav')[0]
d3 = ld('drums'); m3 = d3 + ld('bass') + ld('other')
def seg(x, a, b): return x[int(a * SR):int(b * SR)].copy()
def fade(x, fi=.002, fo=.04):
    n = len(x); e = np.ones(n); a, b = int(fi * SR), int(fo * SR)
    if a: e[:a] = np.linspace(0, 1, a)
    if b: e[-b:] = np.linspace(1, 0, b)
    return x * e[:, None]
def filt(x, f, kind): return np.stack([sosfilt(butter(2, f, kind, fs=SR, output='sos'), x[:, c]) for c in range(2)], 1)
soft = lambda x, lp, hp=120: filt(filt(x, lp, 'low'), hp, 'high')
nz = lambda x, p=.5: x * (p / np.abs(x).max())
cut = lambda a, b, fi=.002, fo=.04, src=d3: fade(seg(src, a, b), fi, fo)
# the kit, all from ref3, softened
POP = nz(soft(cut(3.775, 3.865, .002, .03), 4500))               # its soft pop
POP2 = nz(soft(cut(4.115, 4.20, .002, .04), 2600), .4)          # its pop with a low body, rounded off
TAP = nz(soft(cut(27.775, 27.90, .001), 5000), .35)    # its airy tick, for real taps only
WH = nz(soft(cut(20.72, 21.15, .08, .12), 5200, 180), .5)   # its air whoosh, low-passed (SOUND.md)
SUB = nz(filt(cut(14.65, 14.86, .002, .06), 400, 'low'), .6) # its sub drop
HIT = nz(fade(seg(m3, 44.70, 46.6), .002, .6), .9)    # its closing logo hit
sfx = np.zeros((N, 2)); last = [-1.0]
def put(x, t, g):
    i = int(round(t * SR)); x = x[:max(0, N - i)] * g; sfx[i:i + len(x)] += x
k = [0]
def pop(t, g=.7, force=False):
    if not force and t - last[0] < .22: return          # never a rapid run
    put(POP if k[0] % 2 == 0 else POP2, t - .004, g); k[0] += 1; last[0] = t
src = open('../film/index.html').read()
# a soft pop on the first word of each line (not every word), plus the plane landing, rows, cards and photos
firsts = sorted({float(m.group(1)) for m in re.finditer(r"\[\['[^'\]]*?', (\d+\.\d+)", src)})
events = [(t, .55) for t in firsts if 0 < t < 33]
events += [(2.3, .8), (3.2, .6), (3.96, .6), (4.22, .5),                     # Sent lands, another, another, the pile
           (5.25, .55), (10.39, .5), (12.61, .5), (14.95, .5), (15.3, .45),  # inbox, photos colour in, the crowd, the ads
           (27.9, .55), (29.96, .5), (34.1, .45)]                           # heart, points, store line
for t, g in sorted(events): pop(t, g)
for t in [.9, 22.05, 29.45, 30.35]: put(TAP, t - .002, .7)                   # real taps on buttons
put(SUB, 2.296, .5)                                                          # the landing
for t in [7.0, 30.82, 31.62, 32.5]: put(SUB, t - .004, .8); pop(t, .5, True) # slams
for t, g in [(1.15, .7), (5.3, .6), (7.62, .7), (10.95, .6), (13.1, .6), (15.18, .7), (18.66, .6),
             (20.62, .8), (22.2, .45), (23.78, .6), (26.95, .55), (28.78, .6), (30.72, .7)]:
    put(WH, t - len(WH) / SR / 2, g)                                         # camera whips and transitions
put(HIT, 33.22, .8)                                                          # the logo
sfx *= 1.0 / np.abs(sfx).max(); sf.write('sfx.wav', sfx.astype(np.float32), SR, subtype='FLOAT')
print('sfx ok (ref3 only, soft)', len(firsts), 'line starts')
