# SFX for the Raenest v2 film (climax-launch/SOUND.md): soft low-passed air passes on the whips and dives, a thump
# on each landing (coin, stamp, slams, logo), key ticks under the typed message, soft pops on UI events. No tonal sounds.
import numpy as np, soundfile as sf, subprocess, io
SR = 48000; DUR = 45.0; out = np.zeros((int(DUR * SR), 2)); P = '/home/user/CLIMAX-MOTION/videos/obi-reel/sound/sfxpack/'
def load(f, lp=None):
    cmd = ['ffmpeg', '-v', 'error', '-i', P + f, '-ac', '2', '-ar', str(SR)] + (['-af', f'lowpass=f={lp},highpass=f=180'] if lp else []) + ['-f', 'wav', '-']
    x, _ = sf.read(io.BytesIO(subprocess.run(cmd, capture_output=True).stdout)); return x / max(1e-9, np.abs(x).max())
def put(x, t, g, peak=False):
    if peak: t -= np.argmax(np.abs(x).mean(1)) / SR
    i = max(0, int(t * SR)); x = x[:len(out) - i]; out[i:i + len(x)] += x * g
air = load('sweep/sweep_03_mixkit1490.wav', 5200); air2 = load('sweep/sweep_07_mixkit2350.wav', 5200)
thump = load('impact/impact_12_mixkit498.wav', 4000); tick = load('ui/ui_02_mixkit166.wav'); pop = load('ui/ui_06_mixkit2519.wav')
for t in [6.05, 10.55, 30.55]: put(air, t, .16, True)          # the big whips
for t in [4.25, 5.45, 11.45, 23.75, 33.6]: put(air2, t, .09, True)  # dives and lighter moves
put(air2, 8.2, .05, True)                                          # the hourglass turning over
for t, g in [(6.55, .14), (7.25, .26), (11.9, .2), (12.3, .16), (34.15, .22), (37.8, .2)]: put(thump, t, g, True)
for k in range(16): put(tick, 2.3 + k * .055, .05)
for t in [3.3, 3.37, 3.44, 3.51, 3.58, 4.1, 14.3, 18.78, 19.44, 20.45, 20.75, 23.65, 24.86, 25.5, 25.96, 27.75, 29.15, 42.2]: put(pop, t, .07)
sf.write('sound/sfx.wav', np.clip(out, -1, 1), SR)
