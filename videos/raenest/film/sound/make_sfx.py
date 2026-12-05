# SFX for the Raenest film: soft low-passed air passes on dives, key ticks under typing, thumps on landings (SOUND.md)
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
for t in [2.2, 9.45, 9.8, 13.9, 29.95, 33.5]: put(air, t, .16, True)
for t in [6.0, 7.6, 20.3, 23.4, 27.3, 30.9]: put(air2, t, .08, True)
for t in [7.45, 12.6, 31.0, 34.15, 12.3]: put(thump, t, .2, True)
for t0, n, dt in [(2.45, 16, .055), (11.75, 17, .04), (28.3, 4, .12), (42.15, 7, .07)]:
    for k in range(n): put(tick, t0 + k * dt, .05)
for t in [3.45, 3.57, 3.69, 3.81, 3.93, 5.2, 10.08, 12.45, 15.28, 15.98, 16.48, 17.1, 18.78, 19.44, 19.96, 20.6, 24.96, 25.6, 26.06, 29.3, 38.0, 42.9]: put(pop, t, .07)
sf.write('sound/sfx.wav', np.clip(out, -1, 1), SR)
