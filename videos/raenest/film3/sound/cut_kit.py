"""Cut the Ridima sound effects into a kit (sound/kit/*.wav, git-ignored).
Source: the Ridima explainer soundtrack (videos/ridima/film/delivery/ridima-explainer.mp4), split with Demucs htdemucs;
the effects live in the drums stem (booms, word pops, sparkle clicks, glitter riser) and the other stem (bubbly stutter).
Run: ffmpeg -i ridima-explainer.mp4 -vn -ar 44100 track.wav; python -m demucs -n htdemucs -o sep track.wav;
     python cut_kit.py sep/htdemucs/track"""
import sys, numpy as np, soundfile as sf
D = sys.argv[1]; st = {k: sf.read(f'{D}/{k}.wav')[0] for k in ['drums', 'other']}; sr = 44100
def hp(x, fc):  # 2nd-order high-pass (RBJ biquad)
    w = 2 * np.pi * fc / sr; al = np.sin(w) / (2 * .707); c = np.cos(w)
    b = np.array([(1 + c) / 2, -(1 + c), (1 + c) / 2]); a = np.array([1 + al, -2 * c, 1 - al]); b /= a[0]; a /= a[0]
    y = np.zeros_like(x)
    for i in range(len(x)):
        y[i] = b[0] * x[i] + (b[1] * x[i - 1] if i > 0 else 0) + (b[2] * x[i - 2] if i > 1 else 0) - (a[1] * y[i - 1] if i > 0 else 0) - (a[2] * y[i - 2] if i > 1 else 0)
    return y
CUTS = {'sparkle': ('drums', .12, .95, 0), 'boom1': ('drums', 1.48, 1.97, 0), 'boom2': ('drums', 1.95, 2.50, 0),
        'pop1': ('drums', 4.52, 4.72, 0), 'pop2': ('drums', 4.70, 4.98, 0), 'pop3': ('drums', 5.17, 5.37, 0),
        'pop4': ('drums', 5.35, 5.52, 0), 'pop5': ('drums', 5.50, 5.80, 0), 'bubbles': ('other', 8.30, 9.10, 0),
        'boom3': ('drums', 18.92, 19.26, 0), 'riser': ('drums', 20.30, 21.25, 2500), 'end': ('drums', 27.6, 28.0, 0)}
for k, (s, a, b, h) in CUTS.items():
    x = st[s][int(a * sr):int(b * sr)].copy()
    if h: x = np.stack([hp(x[:, 0], h), hp(x[:, 1], h)], 1)
    fi, fo = int(.004 * sr), int(.06 * sr); x[:fi] *= np.linspace(0, 1, fi)[:, None]; x[-fo:] *= np.linspace(1, 0, fo)[:, None]
    sf.write(f'kit/{k}.wav', x / (np.abs(x).max() + 1e-9) * .9, sr); print(k, round(b - a, 2))
