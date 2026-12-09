"""Close rebuild of the reference score (ref2), fitted to the i'llTip film.
Taken from the reference by measurement: tempo (92.3 BPM), key, its chord progression (intro Abmaj7 | Eb(add9);
groove Gm | Cm | Ab | Eb | Gm-Bb | Cm), the arrangement (keys only, half a second of silence, the drop with a kick on
every beat, sub bass and 16th plucks, a big low hit on the logo), and each instrument's tone: every synthesized stem
is EQ-matched to the long-term spectrum of the same stem separated from the reference (demucs), and the stems are
balanced to the reference's measured levels. The arpeggio line is our own. No audio from the reference is used."""
import json, sys, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve
REF = sys.argv[1] if len(sys.argv) > 1 else None          # folder with the reference stems (only to measure spectra)
SR = 44100; DUR = 35.6; N = int(DUR * SR); rng = np.random.default_rng(5)
BPM = 92.3; B = 60 / BPM; BAR = 4 * B; DROP = 18.88; BREAK = DROP - 0.55; LOGO = DROP + 22 * B
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
st = {k: np.zeros((N, 2)) for k in ('keys', 'pluck', 'bass', 'drums', 'fx')}
def put(k, x, t, g=1.0, pan=0.0):
    i = int(round(t * SR))
    if i >= N or i + len(x) <= 0: return
    if i < 0: x = x[-i:]; i = 0
    x = x[:N - i] * g; st[k][i:i + len(x), 0] += x * (1 - max(0, pan)); st[k][i:i + len(x), 1] += x * (1 + min(0, pan))
# ---- instruments
def keys(m, dur, vel=1.0):              # electric piano + soft pad (the reference's sustained chord bed)
    n = int(dur * SR); tt = np.arange(n) / SR; f = hz(m)
    ep = (np.sin(2 * np.pi * f * tt) + .3 * np.sin(2 * np.pi * 2 * f * tt) * np.exp(-tt / .4)) * np.minimum(tt / .005, 1) * (np.exp(-tt / 2.2) * .7 + .3)
    pd = sum(np.sin(2 * np.pi * f * (1 + d) * tt) for d in (-.0035, .0, .004)) / 3 * np.minimum(tt / .35, 1)
    return (ep + .6 * pd) * np.minimum(1, (dur - tt) / .12).clip(0) * vel
def pluck(m, vel=1.0):
    n = int(.36 * SR); tt = np.arange(n) / SR; f = hz(m)
    x = np.sin(2 * np.pi * f * tt) + .5 * np.sin(2 * np.pi * 2 * f * tt) * np.exp(-tt / .05) + .2 * np.sin(2 * np.pi * 3 * f * tt) * np.exp(-tt / .03)
    return x * np.minimum(tt / .0015, 1) * np.exp(-tt / .12) * vel
def bass(m, dur):
    n = int(dur * SR); tt = np.arange(n) / SR; f = hz(m)
    return (np.sin(2 * np.pi * f * tt) + .35 * np.sin(2 * np.pi * 2 * f * tt) + .1 * np.sin(2 * np.pi * 3 * f * tt)) * np.minimum(tt / .008, 1) * np.minimum(1, (dur - tt) / .05).clip(0)
def kick():                             # measured: 86 -> 53 Hz, -20 dB after 0.1 s, a faint click on top
    n = int(.3 * SR); tt = np.arange(n) / SR; f = 53 + 40 * np.exp(-tt / .02)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / .045) + hp(rng.standard_normal(n), 3000) * np.exp(-tt / .003) * .12
# ---- the reference's chords
I_AB = ([44], [56, 60, 63, 67, 70]); I_EB = ([39], [55, 58, 62, 63, 65])                      # intro: Abmaj7 | Eb(add9)
G = [([43], [55, 58, 62, 65, 70]), ([48], [55, 60, 63, 67, 70]), ([44], [56, 60, 63, 67, 72]), ([39], [55, 58, 63, 67, 70])]   # Gm7 | Cm7 | Abmaj7 | Eb
BB = ([46], [58, 62, 65, 69, 70])
def chord_bar(t0, L, ch, vel, re=False):
    root, notes = ch[0][0], ch[1]
    for i, m in enumerate(notes): put('keys', keys(m, L, vel), t0 + .008 * i, 1, (i - 2) * .2)
    if re:
        for i, m in enumerate(notes[1:]): put('keys', keys(m + 12, L - 2 * B, vel * .35), t0 + 2 * B + .008 * i, 1, (i - 1.5) * .25)
# intro: keys alone, alternating like the reference intro, from bar -7 to the break; a quiet 8th-note pluck joins in the last 3 bars
bars_in = [DROP - k * BAR for k in range(7, 0, -1)]
for k, b0 in enumerate(bars_in):
    L = min(b0 + BAR, BREAK) - b0; ch = I_AB if k % 2 == 0 else I_EB
    chord_bar(b0, L + (0 if b0 + BAR <= BREAK else 0), ch, .13)
    if k >= 4:
        arp = [ch[1][0] + 12, ch[1][2] + 12, ch[1][4], ch[1][3] + 12]
        for j in range(8):
            tj = b0 + j * B / 2
            if tj < BREAK - .05: put('pluck', pluck(arp[j % 4], .55), tj, 1, .3 * np.sin(j))
# groove from the drop to the logo: Gm | Cm | Ab | Eb | Gm-Bb | Cm(half)
seq = [(G[0], 4), (G[1], 4), (G[2], 4), (G[3], 4), (G[0], 2), (BB, 2), (G[1], 2)]
t0 = DROP
ARP = [0, 2, 4, 3, 1, 4, 2, 3, 0, 2, 4, 3, 1, 3, 2, 4]          # our own 16th-note line over the chord tones
for ch, beats in seq:
    L = beats * B; end = min(t0 + L, LOGO)
    if end <= t0: break
    chord_bar(t0, end - t0, ch, .12, re=beats == 4)
    put('bass', bass(ch[0][0] - 12 if ch[0][0] > 40 else ch[0][0], end - t0 - .01), t0, 1)
    for j in range(beats): put('drums', kick(), t0 + j * B, 1)
    for j in range(beats * 4):
        tj = t0 + j * B / 4
        if tj < LOGO - .04: put('pluck', pluck(ch[1][ARP[j % 16]] + 12, 1 - .3 * (j % 2)), tj, 1, .35 * np.sin(1.3 * j))
    t0 += L
# the logo hit (measured: a huge low boom with a fast-falling tone and a short noise burst), then the last chord rings
n = int(2.4 * SR); tt = np.arange(n) / SR; f = 36 + 300 * np.exp(-tt / .06)
put('fx', np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / .6) + lp(rng.standard_normal(n), 900) * np.exp(-tt / .08) * .35, LOGO, 1)
chord_bar(LOGO, DUR - LOGO, G[1], .1)
# a swell into the silence
n = int(.8 * SR); z = rng.standard_normal(n); sw = np.concatenate([lp(z[i:i + 2048], 300 + 4000 * (i / n) ** 2) for i in range(0, n, 2048)])[:n] * np.linspace(0, 1, n) ** 3
put('fx', sw / np.abs(sw).max() * .25, BREAK - .8, 1)
# ---- match each stem's tone to the reference stem (long-term spectrum ratio -> smooth EQ curve)
def ltas(x):
    x = x if x.ndim == 1 else x.mean(1); S = np.zeros(2049); k = 0
    for i in range(0, len(x) - 4096, 2048): w = x[i:i + 4096] * np.hanning(4096); S += np.abs(np.fft.rfft(w)) ** 2; k += 1
    return np.sqrt(S / max(k, 1))
def match(x, ref, lo=30, hi=16000):
    a, b = ltas(x), ltas(ref); f = np.fft.rfftfreq(4096, 1 / SR)
    g = (b + 1e-7) / (a + 1e-7); band = (f > lo) & (f < hi); g[~band] = 1e-3
    lg = np.log(g); k = 9; lg = np.convolve(lg, np.ones(k) / k, 'same'); g = np.exp(np.clip(lg - np.median(lg[band]), -24 / 8.7, 24 / 8.7))
    ir = np.fft.irfft(g); ir = np.roll(ir, 2048) * np.hanning(4096)
    return np.stack([fftconvolve(x[:, c], ir)[2048:2048 + len(x)] for c in range(2)], 1)
if REF:
    load = lambda s: sf.read(f'{REF}/{s}.wav')[0][int(5.4 * 44100):int(21.8 * 44100)]
    ro, rb, rd = load('other'), load('bass'), load('drums')
    st['keys'] = match(st['keys'], ro); st['pluck'] = match(st['pluck'], ro); st['bass'] = match(st['bass'], rb, 25, 2000); st['drums'] = match(st['drums'], rd)
    # balance to the reference's measured levels inside the groove (rms dB): other -33, bass -34, drums -30
    def rms(x, a=DROP, b=LOGO): s = x[int(a * SR):int(b * SR)]; return np.sqrt((s ** 2).mean()) + 1e-9
    def rrms(x): return np.sqrt((x ** 2).mean()) + 1e-9
    tgt = {'drums': rrms(rd), 'bass': rrms(rb)}; oth = rrms(ro)
    kp = rms(st['keys'] + st['pluck']); st['keys'] *= 1.4 * oth / kp; st['pluck'] *= 1.4 * oth / kp
    for k in ('bass', 'drums'): st[k] *= tgt[k] / rms(st[k])
# room
dry = sum(st[k] for k in ('keys', 'pluck', 'bass', 'drums')) + st['fx'] * (np.abs(st['drums']).max() * 2.5 / np.abs(st['fx']).max())
ir_n = int(1.6 * SR); ir = rng.standard_normal((ir_n, 2)) * np.exp(-np.arange(ir_n) / (0.4 * SR))[:, None]
send = st['keys'] + st['pluck']; wet = np.stack([fftconvolve(send[:, c], lp(ir[:, c], 6000))[:N] for c in range(2)], 1)
wet *= np.abs(send).max() / (np.abs(wet).max() + 1e-9) * .4
mus = dry + wet
i0, i1 = int(BREAK * SR), int((DROP - .005) * SR); mus[i0:i1] *= np.linspace(1, 0, i1 - i0)[:, None] ** 6     # the silence before the drop
fi = np.minimum(np.arange(N) / (0.25 * SR), 1); fo = np.clip((DUR - np.arange(N) / SR) / 1.2, 0, 1); mus *= (fi * fo)[:, None]
mus *= .89 / np.abs(mus).max(); sf.write('music.wav', mus.astype(np.float32), SR)
json.dump({'bpm': BPM, 'drop': DROP, 'break': round(BREAK, 3), 'logo': round(LOGO, 3), 'beats': [round(DROP + k * B, 4) for k in range(-29, 26) if 0 <= DROP + k * B < DUR]}, open('beats.json', 'w'), indent=1)
print('music ok; logo hit', round(LOGO, 3))
