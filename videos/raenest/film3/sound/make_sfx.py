# SFX for the Raenest 2D film, in the style of the sound pack the user loves from the Ridima explainer (the "hoy"
# reference soundtrack, videos/reference/move-ref). Measured from its spectrogram and re-synthesised here in code
# (the reference audio itself is the creator's, so none of it is used):
#   boom      deep sub boom (~60 -> 36 Hz, 0.7 s) with a sparkle crackle of tiny high clicks on top: the big beats
#   blip      bubbly pop, a short upward pitch glide with a soft harmonic: words, chips, toasts, screens landing
#   bubbles   a quick run of rising blips: groups that land together (orbit screens, chips)
#   sparkle   glitter sweep, twinkles rising 3 -> 13 kHz: into the big reveals
#   click     crisp bright mouse click: presses
#   ratchet   fast stutter of ticks: typing and the counter
# Soft low-passed air passes stay on the camera whips (approved in climax-launch/SOUND.md).
# Seeded noise only (mulberry32-style rng from numpy default_rng with fixed seeds).
import numpy as np, soundfile as sf, subprocess, io
SR = 48000; DUR = 29.0; out = np.zeros((int(DUR * SR), 2)); P = '/home/user/CLIMAX-MOTION/videos/obi-reel/sound/sfxpack/'
def rng(t): return np.random.default_rng(int(t * 1000) + 7)
def load(f, lp=None):
    cmd = ['ffmpeg', '-v', 'error', '-i', P + f, '-ac', '2', '-ar', str(SR)] + (['-af', f'lowpass=f={lp},highpass=f=180'] if lp else []) + ['-f', 'wav', '-']
    x, _ = sf.read(io.BytesIO(subprocess.run(cmd, capture_output=True).stdout)); return x / max(1e-9, np.abs(x).max())
def put(x, t, g, peak=False, pan=0.0):
    if x.ndim == 1: x = np.c_[x, x]
    if peak: t -= np.argmax(np.abs(x).mean(1)) / SR
    i = max(0, int(t * SR)); x = x[:len(out) - i] * g; x = x * np.array([1 - max(0, pan), 1 + min(0, pan)])
    out[i:i + len(x)] += x
def env(n, a, d):  # attack a s, exponential decay rate d
    tt = np.arange(n) / SR; return np.minimum(1, tt / max(a, 1e-4)) * np.exp(-tt * d), tt
def hp(x, k=.97):  # one-pole high-pass for crisp noise
    y = np.zeros_like(x); p = 0
    for i in range(len(x)): p = k * (p + x[i] - (x[i - 1] if i else 0)); y[i] = p
    return y
def tick(r, f0=6000, ln=.004):  # tiny bright click
    n = int(ln * SR); e, tt = env(n, .0003, 900); return (np.sin(2 * np.pi * f0 * tt) * .5 + r.normal(0, .5, n)) * e
def boom(t, g=.5, sparkle=True):
    n = int(.9 * SR); e, tt = env(n, .006, 5.2); f = 36 + 24 * np.exp(-tt * 7)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * e + .35 * np.tanh(3 * np.sin(2 * np.pi * np.cumsum(f * 2) / SR)) * e * np.exp(-tt * 6)
    r = rng(t); body = np.convolve(r.normal(0, 1, n), np.ones(60) / 60, 'same') * np.exp(-tt * 18) * .5
    put(x + body, t, g)
    if sparkle:  # crackle of tiny high clicks over the boom, thinning out
        for k in range(26):
            dt = r.exponential(.09) * (1 + k * .08); f0 = r.uniform(2500, 9000)
            put(tick(r, f0, .003), t + min(dt, .6), .09 * np.exp(-dt * 3), pan=r.uniform(-.6, .6))
def blip(t, g=.11, f0=520, pan=0):
    n = int(.085 * SR); e, tt = env(n, .002, 48); f = f0 * (1 + 1.3 * (1 - np.exp(-tt * 70)))
    ph = 2 * np.pi * np.cumsum(f) / SR; x = (np.sin(ph) + .25 * np.sin(2 * ph)) * e
    x[:30] += tick(rng(t), 3500, 30 / SR)[:30] * .4; put(x, t, g, pan=pan)
def bubbles(t, k=6, gap=.055, g=.08, f0=440):
    for i in range(k): blip(t + i * gap, g, f0 * 1.09 ** i, pan=np.sin(i * 1.7) * .4)
def sparkle(t_end, d=.9, g=.12, f_lo=3000, f_hi=13000):  # glitter sweep ending on t_end
    r = rng(t_end); m = int(d * 34)
    for i in range(m):
        u = (i + r.uniform(0, 1)) / m; tt0 = t_end - d + u * d; fr = f_lo * (f_hi / f_lo) ** u
        n = int(.05 * SR); e, ts = env(n, .001, 80); x = np.sin(2 * np.pi * fr * ts) * e
        put(x, tt0, g * (.35 + .65 * u), pan=r.uniform(-.7, .7))
def click(t, g=.22):
    r = rng(t); n = int(.012 * SR); e, tt = env(n, .0002, 420)
    x = hp(r.normal(0, 1, n)) * e + np.sin(2 * np.pi * 2300 * tt) * np.exp(-tt * 300) * .6
    put(x, t, g); put(tick(r, 7000), t + .035, g * .4)
def ratchet(t, k, gap, g=.06):
    r = rng(t)
    for i in range(k): put(tick(r, r.uniform(3000, 5200), .006), t + i * gap + r.uniform(-.004, .004), g * r.uniform(.7, 1), pan=r.uniform(-.3, .3))
air = load('sweep/sweep_03_mixkit1490.wav', 5200); air2 = load('sweep/sweep_07_mixkit2350.wav', 5200)

# camera whips and carriers: soft low-passed air (approved), lighter than before
for t, pan in [(2.08, 0), (3.5, 0), (10.84, .4), (13.72, -.4), (25.96, -.4)]: put(air, t, .12, True, pan)
for t in [6.8, 8.74, 16.78, 20.76, 22.95, 27.02]: put(air2, t, .07, True)
# big beats: deep boom + sparkle crackle
for t, g in [(2.25, .42), (5.42, .55), (8.36, .5), (16.9, .5), (23.28, .48), (27.4, .6)]: boom(t, g)
for t, g in [(4.9, .25), (11.0, .3), (13.6, .28), (20.7, .3)]: boom(t, g, sparkle=False)
# glitter sweeps into the reveals
sparkle(5.42, 1.0); sparkle(8.36, .7, .09); sparkle(16.9, .7, .09); sparkle(20.7, .9, .1); sparkle(27.4, 1.3, .13)
# bubbly pops on the words as they land (some left silent), accent words a touch louder and higher
for t in [0.3, 0.44, 0.98, 2.16, 3.54, 3.98, 7.58, 10.96, 11.36, 13.88, 19.3, 19.62, 20.86, 21.3, 21.66, 24.64, 25.06]: blip(t, .07, 520, pan=np.sin(t * 3) * .3)
for t in [1.08, 2.5, 4.3, 8.2, 14.4, 19.74, 21.84, 25.46]: blip(t, .11, 640, pan=np.sin(t * 3) * .2)
for t in [11.52, 12.22, 12.68]: blip(t, .12, 480)            # dollars / pounds / euros slot
bubbles(8.9, 7, .06, .06, 420)                                # the orbit of screens lands
for i, t in enumerate([14.42, 14.6, 14.78, 14.96]): blip(t, .1, 470 * 1.12 ** i, pan=(-.4, .4, -.4, .4)[i])  # chips
for t, f in [(17.74, 470), (18.5, 530), (19.06, 600)]: blip(t, .13, f)   # the three toasts
bubbles(23.62, 8, .05, .06, 460)                              # avatar ring bursts round the counter
# presses
for t in [8.28, 22.42, 26.74]: click(t)
# typing and the counter run
ratchet(5.82, 7, .08); ratchet(23.56, 13, 1 / 12, .05); ratchet(27.64, 7, .06)
out *= .65 / max(1e-9, np.abs(out).max())
sf.write('/home/user/CLIMAX-MOTION/videos/raenest/film3/sound/sfx.wav', out, SR); print('sfx ok')
