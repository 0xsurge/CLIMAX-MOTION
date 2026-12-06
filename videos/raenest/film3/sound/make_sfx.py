# SFX for the Raenest 2D film (climax-launch/SOUND.md): soft low-passed air passes on whips, dives and floods, sub-thumps
# on landings, soft pops on UI that lands (chips, cards, toasts), clicks on presses, key ticks on the typed wordmark,
# one riser into the logo. No tonal or melodic sounds. Music: Mixkit track already chosen for Raenest (film/music.wav).
import numpy as np, soundfile as sf, subprocess, io
SR = 48000; DUR = 29.0; out = np.zeros((int(DUR * SR), 2)); P = '/home/user/CLIMAX-MOTION/videos/obi-reel/sound/sfxpack/'
def load(f, lp=None):
    cmd = ['ffmpeg', '-v', 'error', '-i', P + f, '-ac', '2', '-ar', str(SR)] + (['-af', f'lowpass=f={lp},highpass=f=180'] if lp else []) + ['-f', 'wav', '-']
    x, _ = sf.read(io.BytesIO(subprocess.run(cmd, capture_output=True).stdout)); return x / max(1e-9, np.abs(x).max())
def put(x, t, g, peak=False, pan=0.0):
    if peak: t -= np.argmax(np.abs(x).mean(1)) / SR
    i = max(0, int(t * SR)); x = x[:len(out) - i] * g; x = x * np.array([1 - max(0, pan), 1 + min(0, pan)])
    out[i:i + len(x)] += x
def wpop(t, g=.06, pan=0):   # soft word pop: sine drop from ~850 Hz in 50 ms + tiny tick
    n = int(.06 * SR); tt = np.arange(n) / SR; f = 850 * np.exp(-tt * 14); ph = 2 * np.pi * np.cumsum(f) / SR
    x = np.sin(ph) * np.exp(-tt * 55); x[:40] += np.random.default_rng(int(t * 100)).normal(0, .3, 40); put(np.c_[x, x], t, g, pan=pan)
def sub(t, g=.1):            # sub-thump: 95 -> 55 Hz over 0.35 s
    n = int(.4 * SR); tt = np.arange(n) / SR; f = 55 + 40 * np.exp(-tt * 9); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 8); put(np.c_[x, x], t, g)
air = load('sweep/sweep_03_mixkit1490.wav', 5200); air2 = load('sweep/sweep_07_mixkit2350.wav', 5200)
thump = load('impact/impact_12_mixkit498.wav', 4000); tick = load('ui/ui_02_mixkit166.wav'); click = load('ui/ui_06_mixkit2519.wav')
riser = load('riser/riser_05_mixkit2199.wav', 7000)
for t, pan in [(2.08, 0), (3.5, 0), (13.72, -.4), (25.96, -.4)]: put(air, t, .15, True, pan)           # camera whips/tilts
for t in [6.8, 8.45, 8.74, 10.82, 16.78, 20.76, 22.95, 27.02]: put(air2, t, .1, True)                 # dives, burst, floods, carriers
put(air2, 4.95, .12, True)                                                                              # the bloom swells
for t, g in [(2.25, .18), (5.42, .24), (6.98, .14), (8.8, .2), (11.0, .12), (14.0, .16), (23.62, .22), (27.4, .26)]: put(thump, t, g, True)
for t in [2.25, 5.42, 8.8, 23.62, 27.4]: sub(t, .12)
for t in [0.3, 0.98, 11.52, 12.22, 12.68, 14.42, 14.6, 14.78, 14.96, 17.74, 18.5, 19.06, 21.86, 22.64]: wpop(t, .075, pan=np.sin(t * 3) * .3)
for t in [8.28, 22.42, 26.74]: put(click, t, .12)
for k in range(7): put(tick, 5.82 + k * .08, .05); put(tick, 27.64 + k * .06, .045)
put(riser, 27.38, .1, True)
sf.write('sound/sfx.wav', np.clip(out, -1, 1), SR); print('sfx ok')
