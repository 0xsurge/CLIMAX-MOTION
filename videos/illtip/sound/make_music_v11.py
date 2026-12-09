"""i'llTip music, v11 (after the user's complaints on v10):
- no looped intro: the reference's intro keys play once;
- no drums stem at all: its rapid hi-hats (a hit every 0.16 s) and its effects were the "dash dash dash";
- no TikTok end sound: the reference's closing hit (~21.5 s) is never used, the music ends before it.
Keys and bass only, from the user's reference ref2 (demucs other + bass).
Form: intro keys once -> the groove's keys alone (from a later bar) -> 0.55 s break -> the drop on
"Now, there's an app for that" (keys + bass from the groove's first bar) -> a fade under the logo.
Usage: python3 make_music_v11.py <ref2 stems dir>"""
import sys, numpy as np, soundfile as sf
D = sys.argv[1]; SR = 44100; DUR = 35.6; N = int(DUR * SR)
oth = sf.read(f'{D}/other.wav')[0]; bas = sf.read(f'{D}/bass.wav')[0]; drm = sf.read(f'{D}/drums.wav')[0]
def seg(x, a, b): return x[int(a * SR):int(b * SR)].copy()
def fade(x, fi, fo):
    n = len(x); e = np.ones(n); a, b = int(fi * SR), int(fo * SR)
    if a: e[:a] = np.linspace(0, 1, a)
    if b: e[-b:] = np.linspace(1, 0, b)
    return x * e[:, None]
out = np.zeros((N, 2))
def put(x, t, g=1.0):
    i = int(round(t * SR)); x = x[:max(0, N - i)] * g; out[i:i + len(x)] += x
BAR = 60 / 92.3 * 4; G0 = 5.37                      # the groove's first downbeat in the reference
put(fade(seg(oth, 0.05, 4.95), .15, .4), 0.0)       # 1. intro keys, once
A0 = G0 + BAR                                       # 2. the groove's keys alone, from its second bar
put(fade(seg(oth, A0, A0 + (18.33 - 4.6)), .4, .25), 4.6)
DROP = 18.88                                        # 3. break, then the drop: keys + bass from the first bar
END = 21.2                                          #    stop before the reference's closing (TikTok) hit
put(fade(seg(oth + bas + drm, G0 - .01, END), .005, 1.4), DROP - .01)   # the drums are back (user request, v14)
out *= .89 / np.abs(out).max(); sf.write('music.wav', out.astype(np.float32), SR)
print('music v11: drop', DROP, 'ends', round(DROP + END - G0, 2))
