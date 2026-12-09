"""SFX for the i'llTip film, reverse-engineered from the user's reference (ref2) and fitted to our picture:
every action on screen makes a sound. The reference's grammar: a soft low "thock" (sub thump plus a tiny tick) on every
word that lands, crisp clicks on presses, airy passes on camera moves and zooms, soft pops on cards and chips, a swell
into the drop, a big falling sub hit on the logo (that one lives in the score). All synthesized; nothing tonal follows motion.
Word times are read from the film itself (index.html), so the pops sit on the frame each word lands."""
import re, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
SR = 44100; DUR = 35.6; out = np.zeros((int(DUR * SR), 2)); rng = np.random.default_rng(11)
def add(x, t, g, pan=0.0):
    i = int(t * SR)
    if i >= len(out) or i < 0: return
    x = x[:len(out) - i] * g; out[i:i + len(x), 0] += x * (1 - max(0, pan)); out[i:i + len(x), 1] += x * (1 + min(0, pan))
def lp(x, f): return sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def bp(x, lo, hi): return sosfilt(butter(2, [lo, hi], 'band', fs=SR, output='sos'), x)
def ev(n, a, d): tt = np.arange(n) / SR; return np.minimum(tt / a, 1) * np.exp(-tt / d)
def thock(f0=210):                     # the reference's word sound: a short sub thump that drops, with a little tick on top
    n = int(.16 * SR); tt = np.arange(n) / SR; f = 62 + (f0 - 62) * np.exp(-tt / .018)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * ev(n, .002, .045) + hp(rng.standard_normal(n), 3000) * ev(n, .0005, .004) * .35
def click():                           # a crisp UI press
    n = int(.04 * SR); return (bp(rng.standard_normal(n), 1800, 7000) * ev(n, .0004, .006) * 2.2 + thock(320)[:n] * .3)
def tick(): n = int(.02 * SR); return bp(rng.standard_normal(n), 3000, 9000) * ev(n, .0003, .003) * 1.8
def pop(f0=700):                       # a card or chip popping in: a soft rounded blip (falls fast, so it never reads as a note)
    n = int(.09 * SR); tt = np.arange(n) / SR; f = f0 * np.exp(-tt / .02) + 150
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * ev(n, .002, .025)
def air(dur=.5, f=1600, up=True):      # an air pass: band-limited noise that swells to its peak at the move's centre
    n = int(dur * SR); x = lp(hp(rng.standard_normal(n), 180), f); s = np.sin(np.linspace(0, np.pi, n)) ** 2
    return x * s / (np.abs(x).max() + 1e-9)
def sweep(dur, f0, f1):                # a filtered noise sweep (rising or falling brightness)
    n = int(dur * SR); z = rng.standard_normal(n); k = np.arange(0, n, 1024)
    y = np.concatenate([lp(z[i:i + 1024], f0 + (f1 - f0) * (i / n)) for i in k])[:n]
    return y * np.sin(np.linspace(0, np.pi, n)) / (np.abs(y).max() + 1e-9)
def thump(): n = int(.3 * SR); tt = np.arange(n) / SR; f = 50 + 45 * np.exp(-tt / .04); return np.sin(2 * np.pi * np.cumsum(f) / SR) * ev(n, .003, .08)
def shimmer(dur):                      # the light line: fine bright grains that rise and bloom off (pitchless)
    n = int(dur * SR); x = hp(rng.standard_normal(n), 4000, 4); g = (rng.random(n) < .02) * rng.random(n)
    y = lp(x * np.convolve(g, np.hanning(200), 'same'), 11000); e = np.linspace(0, 1, n) ** 1.5 * np.minimum(1, (n - np.arange(n)) / (.25 * SR))
    return y * e / (np.abs(y).max() + 1e-9)
def type_tap(): n = int(.03 * SR); return bp(rng.standard_normal(n), 1200, 5000) * ev(n, .0005, .007) * 1.2

# ---- every word that lands on screen (read from the film), plus the names' labels
src = open('../film/index.html').read()
words = sorted({float(m) for m in re.findall(r"\['[^'\]]*?', (\d+\.\d+)", src) if 0 < float(m) < 35})
for i, t in enumerate(words): add(thock(200 + 25 * (i % 3)), t - .01, .11, ((i % 5) - 2) * .12)
for t0 in [8.5, 10.94, 13.16]:
    for j in range(3): add(thock(240), t0 + .12 + j * .12 - .01, .09, .15)
# ---- B1-B3: the click, the planes, the counter, the inbox, "No reply."
for t in [.9, 3.19, 3.52, 3.97]: add(click(), t, .45)
for t, p in [(.95, .2), (3.22, -.3), (3.55, .3), (4.0, .1)]: add(sweep(.7, 600, 4200), t - .05, .07, p)   # each plane takes off
for i in range(3): add(pop(650), 2.85 + i * .08, .06, (i - 1) * .4)                                    # three cards rise
add(pop(600), 3.1, .06)                                                                                # the counter appears
for t in np.arange(3.35, 5.35, .085): add(tick(), t, .09 * (1 - .4 * (t - 3.3) / 2))                  # the counter rolls
add(thump(), 5.25, .07); add(pop(520), 5.25, .05)                                                      # the inbox lands
add(thump(), 7.0, .14); add(sweep(.5, 3000, 400), 7.55, .07)                                           # "No reply." slams; the inbox falls away
# ---- camera moves: soft air passes, centred on each move (the whips a little louder)
for t, g, p in [(1.35, .04, .2), (3.0, .09, .4), (5.3, .08, 0), (6.95, .05, 0), (7.72, .1, 0), (10.95, .09, .4), (13.1, .09, .4), (15.18, .1, 0),
                (20.62, .12, 0), (22.2, .07, 0), (23.78, .09, .4), (26.95, .08, 0), (28.78, .09, .4), (30.72, .1, 0)]:
    add(air(.55, 1500), t - .275, g, p)
# ---- the people: each photo card lands
for t in [7.55, 10.39, 12.61]: add(thump(), t + .1, .06); add(pop(560), t + .08, .05)
for k in range(11): add(pop(820 + 30 * (k % 4)), 14.95 + k * .045, .035, ((k % 5) - 2) * .2)          # the crowd appears
for i in range(27): add(pop(950 + 40 * (i % 3)), 15.3 + i * .04, .025 + .01 * (i % 2), (-1) ** i * .45) # the ads pile on
add(shimmer(1.2), 16.85, .1)                                                                           # the light line draws
for k in range(8): add(air(.35, 2400), 17.05 + k * .11, .035, (-1) ** k * .5)                          # the ads are blown off
add(sweep(.5, 4000, 700), 18.62, .07)                                                                  # everyone rushes into one point
add(thump(), 18.88, .1)                                                                                # the colour floods out (on the drop)
add(sweep(.42, 900, 5000), 20.56, .07)                                                                 # the dive into "app"
add(thump(), 20.98, .09); add(air(.6, 2200), 20.9, .1)                                                 # the hand and phone rise in
# ---- the app: typing, presses, cards, likes, the coin, the tip
for t in np.arange(21.17, 22.0, .045): add(type_tap(), t, .07 * (.7 + .3 * rng.random()), .15)
add(click(), 22.05, .5)
for i in range(4): add(pop(760), 22.45 + i * .16, .06, .2)
for i in range(4): add(pop(820), 24.0 + i * .12, .055, .2)
for i in range(5): add(tick(), 24.9 + i * .25, .14)                                                    # the city chip swaps
for t in np.arange(27.3, 28.3, .07): add(tick(), t, .07)                                               # likes count up
add(pop(900), 27.9, .08); add(thump(), 27.92, .04)                                                     # the heart pops
add(sweep(.6, 1200, 3500), 28.55, .06); add(thump(), 29.45, .07)                                        # the coin leaps and drops in
add(air(.45, 1400), 28.95, .05)                                                                        # the tip sheet slides up
add(click(), 29.45, .45); add(pop(700), 29.96, .06); add(click(), 30.35, .5); add(thump(), 30.4, .05)
add(sweep(.55, 2600, 300), 30.6, .08)                                                                  # the hand and phone drop away
# background chips popping in at each place (quiet, staggered)
for t0, n in [(20.9, 6), (23.7, 6), (26.85, 6), (28.7, 6), (30.6, 4)]:
    for j in range(n): add(pop(1000 + 50 * (j % 3)), t0 + j * .07 + .05, .02, ((j % 3) - 1) * .5)
# ---- the close: the three slams, they gather, the mark (its sub hit is in the score), the word, the line
for t in [30.82, 31.62, 32.5]: add(thump(), t, .12); add(thock(260), t, .08)
add(sweep(.4, 3500, 600), 33.0, .06)
for i in range(7): add(tick(), 33.6 + .05 * i, .06)
add(pop(700), 34.1, .045)
out *= 1.6 / np.abs(out).max(); sf.write('sfx.wav', out.astype(np.float32), SR, subtype='FLOAT'); print('sfx ok', len(words), 'words')
