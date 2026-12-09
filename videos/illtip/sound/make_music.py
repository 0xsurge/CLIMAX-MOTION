"""Cut Mixkit 218 "Africa" to the film: its lift lands on the turn (18.85 s), its own ending is spliced on a beat under the logo."""
import numpy as np, librosa, soundfile as sf, json
SR = 44100; DUR = 35.6; TURN = 18.85; LOGO = 33.25
y, _ = librosa.load('music/218.mp3', sr=SR, mono=False); y = y.T
_, b = librosa.beat.beat_track(y=librosa.to_mono(y.T), sr=SR, units='time')
near = lambda t: b[np.argmin(abs(b - t))]
lift = near(31.0); a0 = lift - TURN                     # track time at film 0
cut = near(a0 + LOGO); out_b = near(75.6)               # splice point on the grid, and where the track's ending starts
o = np.zeros((int(DUR * SR), 2))
fA = int((cut - a0) * SR); o[:fA] = y[int(a0 * SR):int(a0 * SR) + fA]
xf = int(.06 * SR); tail = y[int(out_b * SR) - xf:]
seg = tail[:len(o) - fA + xf]; ramp = np.linspace(0, 1, xf)[:, None]
o[fA - xf:fA] = o[fA - xf:fA] * (1 - ramp) + seg[:xf] * ramp; o[fA:fA + len(seg) - xf] = seg[xf:]
fi = int(.25 * SR); o[:fi] *= np.linspace(0, 1, fi)[:, None]
fo = int(1.2 * SR); o[-fo:] *= np.linspace(1, 0, fo)[:, None] ** 2
sf.write('music.wav', o, SR)
grid = [round(float(t - a0), 3) for t in b if a0 <= t < cut] + [round(float(t - out_b + cut - a0), 3) for t in b if t >= out_b]
json.dump({'offset': round(float(a0), 3), 'splice_film': round(float(cut - a0), 3), 'beats': [t for t in grid if t < DUR]}, open('beats.json', 'w'))
print('offset', a0, 'lift', lift, 'splice film', cut - a0, 'ending from', out_b)
