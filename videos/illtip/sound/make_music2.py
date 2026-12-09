"""Original score for the i'llTip film, written in the style measured from the user's reference (ref2: 92 BPM, C minor,
warm electric-piano/pad chords changing every bar, a soft kick on every beat, a round sub bass, 16th-note pluck
arpeggios, an intro of chords only, a half-second of silence before the drop, and one big pitch-falling sub hit on the
logo). Same style, tempo, key, instruments and arc; our own chord order and arpeggio, nothing sampled or copied.
Drop = the turn ("Now, there's an app for that", 18.88 s). Logo hit on the grid at 33.23 s."""
import json, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve
SR = 44100; DUR = 35.6; N = int(DUR * SR); rng = np.random.default_rng(92)
BPM = 92; B = 60 / BPM; BAR = 4 * B; DROP = 18.88; BREAK = DROP - 0.56; LOGO = DROP + 22 * B
mus = np.zeros((N, 2)); dry = np.zeros((N, 2))
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def put(buf, x, t, g, pan=0.0):
    i = int(t * SR)
    if i >= N or i + len(x) <= 0: return
    if i < 0: x = x[-i:]; i = 0
    x = x[:N - i] * g; buf[i:i + len(x), 0] += x * (1 - max(0, pan)); buf[i:i + len(x), 1] += x * (1 + min(0, pan))
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
# chords (MIDI), one per bar: Cm9 | Abmaj9 | Ebmaj7 | Bbadd9  (i - VI - III - VII)
CH = [([48], [60, 63, 67, 70, 74]), ([44], [60, 63, 67, 68, 70]), ([39], [58, 62, 63, 67, 70]), ([46], [58, 62, 65, 70, 72])]
def bar_at(t): return int(np.floor((t - DROP) / BAR)) % 4
def epiano(m, dur, vel=1.0):          # warm electric piano: sines with a soft bell partial and a slow tremolo
    n = int(dur * SR); tt = np.arange(n) / SR; f = hz(m)
    x = np.sin(2 * np.pi * f * tt) + 0.28 * np.sin(2 * np.pi * 2 * f * tt) * np.exp(-tt / .35) + 0.06 * np.sin(2 * np.pi * 7 * f * tt) * np.exp(-tt / .05)
    e = np.minimum(tt / .006, 1) * np.exp(-tt / 1.6) * np.minimum(1, (dur - tt) / .08)
    return x * e * (1 + 0.12 * np.sin(2 * np.pi * 4.2 * tt)) * vel
def pad(m, dur):                       # soft detuned pad under the piano
    n = int(dur * SR); tt = np.arange(n) / SR; x = sum(np.sin(2 * np.pi * hz(m) * (1 + d) * tt + p) for d, p in [(-.003, 0), (.0, 1), (.004, 2)])
    e = np.minimum(tt / .5, 1) * np.minimum(1, (dur - tt) / .5); return lp(x, 1800) * e / 3
def pluck(m, vel=1.0):
    n = int(.32 * SR); tt = np.arange(n) / SR; f = hz(m)
    x = 2 * np.abs(2 * ((f * tt) % 1) - 1) - 1; x = lp(x, 2600) + 0.4 * np.sin(2 * np.pi * f * tt)
    return x * np.minimum(tt / .002, 1) * np.exp(-tt / .11) * vel
def kick(g=1.0):
    n = int(.42 * SR); tt = np.arange(n) / SR; f = 48 + 95 * np.exp(-tt / .035)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / .17); c = hp(rng.standard_normal(n), 2500) * np.exp(-tt / .004) * .25
    return (x + c) * g
def bass(m, dur):
    n = int(dur * SR); tt = np.arange(n) / SR; f = hz(m)
    x = np.sin(2 * np.pi * f * tt) + .25 * np.sin(2 * np.pi * 2 * f * tt); e = np.minimum(tt / .01, 1) * np.minimum(1, (dur - tt) / .06) * (0.75 + 0.25 * np.exp(-tt / .3))
    return x * e
def shaker():
    n = int(.07 * SR); tt = np.arange(n) / SR; return hp(rng.standard_normal(n), 6000, 4) * np.minimum(tt / .006, 1) * np.exp(-tt / .02)
# bar starts across the film, aligned to the drop
bars = [DROP + k * BAR for k in range(-8, 7)]
for b0 in bars:
    if b0 + BAR < 0 or b0 > DUR: continue
    k = bar_at(b0 + .01); root, notes = CH[k][0][0], CH[k][1]
    if b0 >= LOGO: continue
    pre = b0 < BREAK
    end = min(b0 + BAR, BREAK) if pre else min(b0 + BAR, LOGO)
    L = end - b0
    if L <= .05: continue
    # chords: piano on the bar, re-struck softly on beat 3 after the drop; pad under everything
    for i, m in enumerate(notes): put(dry, epiano(m, L, .16), b0 + .012 * i, 1, (i - 2) * .18); put(dry, pad(m, L + .3), b0, .05, (i - 2) * .25)
    if not pre:
        for i, m in enumerate(notes[:4]): put(dry, epiano(m + 12 if i == 3 else m, L - 2 * B, .07), b0 + 2 * B + .01 * i, 1, (i - 1.5) * .2)
        put(dry, bass(root - 12 if root >= 44 else root, L - .02), b0, .34)
        for j in range(4): put(dry, kick(), b0 + j * B, .5)
        for j in range(8): put(dry, shaker(), b0 + j * B / 2 + B / 4, .05 if j % 2 else .035, .35)
        arp = [notes[0] + 12, notes[2] + 12, notes[1] + 12, notes[3] + 12, notes[4] + 12, notes[3] + 12, notes[2] + 12, notes[1] + 12]
        for j in range(16):
            tj = b0 + j * B / 4
            if tj < LOGO - .05: put(dry, pluck(arp[j % 8], 1 - .35 * (j % 2)), tj, .09, .3 * np.sin(j))
    elif b0 >= DROP - 4 * BAR:
        # the people half: the arpeggio starts quietly (8ths, low-passed) so the build is felt, still no drums
        arp = [notes[0] + 12, notes[2] + 12, notes[1] + 12, notes[3] + 12]
        for j in range(8):
            tj = b0 + j * B / 2
            if 0 <= tj < BREAK - .05: put(dry, lp(pluck(arp[j % 4], .8), 1500), tj, .06, .25 * np.sin(j))
# swell into the silence, then the logo hit: a big sub that falls in pitch, with a low noise bloom
n = int(.9 * SR); tt = np.arange(n) / SR; zz = rng.standard_normal(n); sw = np.concatenate([lp(zz[i:i + 2205], 400 + 3000 * (i / n) ** 2) for i in range(0, n, 2205)])[:n] * (tt / .9) ** 3
put(dry, sw / np.abs(sw).max(), BREAK - .9, .1)
n = int(2.2 * SR); tt = np.arange(n) / SR; f = 32 + 140 * np.exp(-tt / .09)
hit = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / .55) + lp(rng.standard_normal(n), 700) * np.exp(-tt / .12) * .3
put(dry, hit, LOGO, .9)
# the closing chord rings out under the logo
for i, m in enumerate(CH[0][1]): put(dry, epiano(m, DUR - LOGO, .12), LOGO + .01 * i, 1, (i - 2) * .18); put(dry, pad(m, DUR - LOGO), LOGO, .05)
# room: a soft synthetic reverb (exponential noise tail), plus a dotted-8th echo on the plucks via the send
ir_n = int(1.8 * SR); ir = rng.standard_normal((ir_n, 2)) * np.exp(-np.arange(ir_n) / (0.45 * SR))[:, None]; ir[:, 0] = lp(ir[:, 0], 5000); ir[:, 1] = lp(ir[:, 1], 5000)
wet = np.stack([fftconvolve(dry[:, c], ir[:, c])[:N] for c in range(2)], 1); wet *= np.abs(dry).max() / (np.abs(wet).max() + 1e-9) * .35
mus = dry + wet
# fade the very top in over 0.3 s and the tail out over 1.2 s
fi = np.minimum(np.arange(N) / (0.3 * SR), 1); fo = np.clip((DUR - np.arange(N) / SR) / 1.2, 0, 1); mus *= (fi * fo)[:, None]
# the break: true silence before the drop (keep the reverb tail of the swell only)
i0, i1 = int(BREAK * SR), int((DROP - .01) * SR); mus[i0:i1] *= np.linspace(1, 0, i1 - i0)[:, None] ** 4
mus *= .89 / np.abs(mus).max(); sf.write('music.wav', mus.astype(np.float32), SR)
beats = [round(DROP + k * B, 4) for k in range(-29, 26) if 0 <= DROP + k * B < DUR]
json.dump({'bpm': BPM, 'drop': DROP, 'break': round(BREAK, 3), 'logo': round(LOGO, 3), 'beats': beats}, open('beats.json', 'w'), indent=1)
print('music ok', 'logo hit at', round(LOGO, 3))
