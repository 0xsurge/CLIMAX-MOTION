"""Synthesized motion layer for the i'llTip film (SOUND.md): word pops, soft low-passed air on whips,
sub-thumps on landings, a riser into each big beat, small clicks on presses. No tonal or melodic SFX."""
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
SR = 44100; DUR = 35.6; out = np.zeros((int(DUR * SR), 2)); rng = np.random.default_rng(7)
def add(x, t, g, pan=0.0):
    i = int(t * SR); x = x[:max(0, len(out) - i)] * g
    out[i:i + len(x), 0] += x * (1 - max(0, pan)); out[i:i + len(x), 1] += x * (1 + min(0, pan))
def env(n, a, d): e = np.ones(n); na = int(a * SR); e[:na] = np.linspace(0, 1, na); e[na:] = np.exp(-np.arange(n - na) / (d * SR)); return e
def lp(x, f): return sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x)
def bp(x, lo, hi): return sosfilt(butter(2, [lo, hi], 'band', fs=SR, output='sos'), x)
def pop(f0=850):                       # sine drop over 50 ms
    n = int(.07 * SR); tt = np.arange(n) / SR; f = f0 * np.exp(-tt / .03) + 180
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, .002, .018)
def air(dur=.45, f=1400):              # soft low-passed noise pass, swells and dies
    n = int(dur * SR); x = lp(rng.standard_normal(n), f); s = np.sin(np.linspace(0, np.pi, n)) ** 2
    return x * s / np.abs(x).max()
def thump(): n = int(.35 * SR); tt = np.arange(n) / SR; f = 55 + 40 * np.exp(-tt / .04); return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, .003, .09)
def click(): n = int(.03 * SR); return bp(rng.standard_normal(n), 2000, 6000) * env(n, .0005, .005) * 2.5
def riser(dur):                        # filtered noise that opens and climbs, ends on the hit
    n = int(dur * SR); x = rng.standard_normal(n); k = np.linspace(0, 1, n) ** 2
    y = np.concatenate([lp(x[i:i + 2205], 300 + 5000 * k[i]) for i in range(0, n, 2205)])[:n]
    return y * k / np.abs(y).max()
def tss(dur=.26):                     # the reference's airy burst: noise high-passed at 3.5 kHz, flat to 7 kHz, rolled off above 9 kHz
    n = int(dur * SR); x = rng.standard_normal(n)
    x = sosfilt(butter(4, 3500, 'high', fs=SR, output='sos'), x); x = sosfilt(butter(2, 9000, 'low', fs=SR, output='sos'), x)
    tt = np.arange(n) / SR; e = np.minimum(tt / .02, 1) * np.where(tt < .14, 1, np.exp(-(tt - .14) / .045))
    return x * e / np.abs(x).max()
def impact(): n = int(1.4 * SR); return lp(rng.standard_normal(n), 900) * env(n, .002, .25) * .6
# B1-B3 the problem: the click, the paper planes take off, the counter rolls, "No reply." lands
add(click(), .95, .5); add(pop(), .95, .07)
for t, p in [(.98, 0), (3.22, -.3), (3.55, .3), (4.0, 0)]: add(air(.6, 1800), t - .1, .08, p)
for t in np.arange(4.6, 5.6, .14): add(click(), t, .12)
add(riser(.9), 7.0 - .9, .05); add(thump(), 7.0, .11)
# whips between places (soft air, only where the camera travels far)
for t in [3.0, 5.3, 7.72, 10.95, 13.1]: add(air(.5, 1300), t - .25, .12)
# the held phone (B10-B13): the reference's tss on its entrance and on every screen swap, a softer air under the whips
for t, g, p in [(20.98, .16, 0), (22.2, .1, 0), (23.78, .12, .3), (26.95, .12, 0), (28.78, .12, .3), (30.72, .13, 0)]: add(tss(), t - .03, g, p)
for t in [23.78, 26.95, 28.78, 30.72]: add(air(.5, 1300), t - .25, .06)
# B4-B8 the people: each name lands
for t in [7.85, 11.07, 13.22]: add(pop(700), t, .07); add(thump(), t + .02, .05)
# the clutter piles in, the beam blows it away, the turn
for i, t in enumerate(np.linspace(15.3, 16.5, 9)): add(pop(900 + 40 * (i % 3)), t, .04, (-1) ** i * .4)
add(air(1.3, 2600), 16.85, .16)
add(riser(1.6), 18.85 - 1.6, .07); add(thump(), 18.85, .1); add(impact(), 18.85, .12)
add(riser(.36), 20.98 - .36, .06); add(air(.6, 2200), 20.7, .14)
# B10-B13 the app: presses, offers, jobs, likes, the coin, the tip
add(click(), 22.05, .5); for_ = [22.45 + .12 * i for i in range(4)]
for t in for_: add(pop(), t, .06)
for t in [24.0 + .1 * i for i in range(5)]: add(pop(950), t, .05)
for t in [24.9 + .25 * i for i in range(4)]: add(click(), t, .15)
add(pop(800), 27.9, .08); add(thump(), 27.9, .05)
add(air(.5, 2000), 28.5, .1); add(pop(1000), 29.2, .06)
add(click(), 29.45, .45); add(pop(), 29.96, .06); add(click(), 30.35, .5); add(thump(), 30.4, .06)
# B14-B15 the close: three slams, the mark, the word
for t in [30.82, 31.62, 32.5]: add(thump(), t, .1); add(pop(650), t, .05)
add(riser(.7), 33.25 - .7, .06); add(thump(), 33.25, .11); add(impact(), 33.25, .1)
for i in range(7): add(pop(900), 33.6 + .05 * i, .025)
add(pop(800), 34.1, .04)
out *= .89 / np.abs(out).max(); sf.write('sfx.wav', out, SR); print('sfx ok')
