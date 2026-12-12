# Padding "11:48 pm" · synthesized SFX bed (the user lifted the SFX ban for this film only).
# Every sound is made in code (seeded, no samples) and placed on this film's own events, in the classes the Marklo
# reference uses: typing ticks, counter ticks, cursor clicks, soft pops on arrivals, air whooshes into room changes,
# and one end sound under the logo. Usage: python3 sfx.py out.wav
import sys, numpy as np, scipy.io.wavfile as wav, scipy.signal as ss

SR, DUR = 48000, 37.5
rng = np.random.default_rng(1148)
bed = np.zeros(int(SR * DUR))

def bp(x, lo, hi, order=2):
    b, a = ss.butter(order, [lo / (SR / 2), min(.99, hi / (SR / 2))], 'band'); return ss.lfilter(b, a, x)

def put(t, x, g=1.0):
    i = int(t * SR); j = min(len(bed), i + len(x))
    if 0 <= i < len(bed): bed[i:j] += g * x[:j - i]

def env(n, atk, dec):
    t = np.arange(n) / SR; return np.minimum(1, t / max(atk, 1e-4)) * np.exp(-t / dec)

def tick(g=.35):            # typing / counter tick: a 2 ms filtered noise grain plus a tiny body
    n = int(.03 * SR); x = bp(rng.standard_normal(n), 2500 + rng.uniform(-400, 600), 7000) * env(n, .0004, .006)
    x += .4 * np.sin(2 * np.pi * (1700 + rng.uniform(-150, 150)) * np.arange(n) / SR) * env(n, .0003, .004)
    return g * x / np.abs(x).max()

def click(g=.6):            # cursor press: down and up transients
    a = tick(1.0); n = len(a) + int(.07 * SR); x = np.zeros(n); x[:len(a)] += a; b = tick(.55); x[int(.065 * SR):int(.065 * SR) + len(b)] += b
    lowt = np.arange(int(.03 * SR)) / SR; x[:len(lowt)] += .5 * np.sin(2 * np.pi * 180 * lowt) * np.exp(-lowt / .008)
    return g * x / np.abs(x).max()

def pop(f0=1100, g=.45):    # soft arrival pop: a quick downward-bent sine with a transient
    n = int(.09 * SR); t = np.arange(n) / SR; f = f0 * (1 + .6 * np.exp(-t / .006)); ph = 2 * np.pi * np.cumsum(f) / SR
    x = np.sin(ph) * env(n, .0015, .025) + .25 * bp(rng.standard_normal(n), 3000, 9000) * env(n, .0003, .003)
    return g * x / np.abs(x).max()

def whoosh(length=.5, peak=.75, lo=500, hi=6000, g=.5):   # air rising into a cut: band sweeps up, swells, dies fast after the peak
    n = int(length * SR); t = np.arange(n) / SR; u = t / length; noise = rng.standard_normal(n)
    out = np.zeros(n); seg = 512
    for k in range(0, n, seg):
        uc = min(1, (k + seg / 2) / n / peak); fc = lo * (hi / lo) ** uc
        out[k:k + seg] = bp(noise[max(0, k - 2048):k + seg], fc * .6, fc * 1.6)[-min(seg, n - k):]
    e = np.where(u < peak, (u / peak) ** 2.2, np.exp(-(u - peak) * length / .06))
    x = out * e; return g * x / np.abs(x).max()

def endsound(g=.55):        # logo: a soft rising air-tone that lands on a warm hit
    n = int(1.6 * SR); t = np.arange(n) / SR; x = np.zeros(n)
    r = int(.32 * SR); tr = t[:r]; f = 420 * (2 ** (tr / .32)); x[:r] += .35 * np.sin(2 * np.pi * np.cumsum(f) / SR) * (tr / .32) ** 2
    h = t[r:] - t[r]; body = sum(a * np.sin(2 * np.pi * fr * h) * np.exp(-h / d) for fr, a, d in [(84, 1, .25), (840, .25, .5), (1260, .14, .4), (2100, .06, .25)])
    x[r:] += body + .3 * bp(rng.standard_normal(n - r), 2000, 8000) * np.exp(-h / .01)
    return g * x / np.abs(x).max()

# ---- placement on film3's events (times from film3/film.js), in the classes and density measured in the Marklo track ----
for t in [2.98, 3.02, 3.3, 3.62, 3.9]: put(t, pop(1000 + 90 * rng.uniform(-1, 1), .4))  # photo + chat cards fly in
for i, t in enumerate([7.95, 8.1, 8.25, 8.4]): put(t, pop(900 + 120 * i, .4))           # the app pile pops in
for i in range(11): put(8.95 + i * .1, tick(.24))                                      # backspace word by word
for i in range(14): put(9.55 + i * .045, tick(.14))                                     # mosaic tiles flip
for i in range(16): put(14.5 + i * .03, tick(.13))                                      # white tile dissolve
for i in range(15): put(15.4 + (i + .5) * 2.0 / 15, tick(.16))                          # unread orders count up
for t in [18.5, 18.85, 19.2, 19.55]: put(t, pop(860 + 60 * rng.uniform(-1, 1), .32))    # Lagos photo cards
for i in range(11): put(21.3 + i * 2 / 30, tick(.26))                                   # the lockup types
put(24.75, click(.55))                                                                  # cursor click on the order row
for t in [25.95, 26.5, 27.38, 27.7]: put(t, pop(820, .33))                              # cards arrive
for i in range(10): put(29.0 + i * .066, tick(.16))                                     # money counts up
put(29.75, pop(1200, .3)); put(31.4, pop(1300, .3))                                     # view swap / the glyph lands
for i in range(3): put(31.72 + i * 2 / 30, pop(1000 + 150 * i, .25))                    # the glyph splits
for i in range(4): put(33.15 + i * 2 / 30, tick(.2))                                    # arrows
put(33.82, pop(900, .32))                                                               # the node
for i in range(5): put(33.95 + i * .22, tick(.26))                                      # list wheels
put(35.0, click(.55))                                                                   # Book turns on
put(35.5 - .32, endsound(.5))                                                           # the lockup lands
for i in range(12): put(35.9 + (i + 1) * 2 / 30, tick(.22))                             # padding.tech types
# airy whooshes into the big changes (peak on the cut), as in the reference
for tc, L in [(2.95, .45), (5.05, .4), (12.0, .45), (17.95, .4), (22.6, .35), (25.9, .45), (30.45, .45), (31.9, .4)]:
    put(tc - L * .75, whoosh(L, .75, g=.42))

bed = bed / max(1e-9, np.abs(bed).max()) * .42
out = sys.argv[1] if len(sys.argv) > 1 else 'sfx.wav'
wav.write(out, SR, (np.stack([bed, bed], 1) * 32767).astype(np.int16)); print(out, len(bed) / SR, 's')
