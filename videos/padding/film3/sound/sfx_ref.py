# The reference's own sound effects, lifted from the Marklo film (videos/reference/marklo-ref/ref.mp4) and placed on film3's events.
# 1) Demucs (htdemucs) splits the reference into vocals / drums / bass / other.  2) REPET-SIM on drums+bass+other removes the
# repeating music, leaving the non-repeating foreground (the SFX): fg.wav.  3) Each SFX is cut from fg.wav and pasted at the
# film3 moment that does the same job. No synthesized sound. Usage: python3 sfx_ref.py fg.wav out.wav film.js
import sys, numpy as np, soundfile as sf
fg, sr = sf.read(sys.argv[1]); DUR = 37.5; out = np.zeros((int(DUR * sr), 2))
def put(a, b, at, g=1.0):          # cut ref [a, b] s, paste at film3 time `at` with 8 ms edges
    x = fg[int(a * sr):int(b * sr)].copy(); n = len(x); e = min(int(.008 * sr), n // 2)
    ramp = np.linspace(0, 1, e)[:, None]; x[:e] *= ramp; x[-e:] *= ramp[::-1]
    i = int(at * sr); j = min(len(out), i + n); out[i:j] += g * x[:j - i]
# (ref start, ref end, film3 time)          ref job                              -> film3 job
CLIPS = [
 (2.15, 2.85, 1.75),   # hook end bursts before the brown cut                     -> hook end before 2.95 cut
 (3.30, 3.90, 2.98),   # brown room: rectangles fly in                            -> chat cards fly in
 (7.10, 7.30, 7.93), (7.50, 7.68, 8.08), (7.70, 7.88, 8.23), (7.90, 8.08, 8.38),  # logos pop in -> the app discs pop in
 (9.30, 9.55, 9.45),   # into the mosaic                                          -> into the mosaic
 (9.85, 10.10, 10.00), # tiles merge into the photo                               -> tiles merge into the photo
 (13.30, 13.70, 14.40),# white tile dissolve                                      -> white tile dissolve
 (20.45, 21.55, 15.40),# typing comb                                              -> unread orders / time count up
 (32.40, 32.95, 17.45),# air into the full-bleed photo cut                        -> into the market photo cut
 (14.70, 15.35, 21.30),# the logo chime                                           -> the lockup types
 (21.65, 22.05, 22.50),# pill becomes the gradient tile                           -> lockup slides out on its line
 (24.65, 25.45, 23.00),# chime + chirp (generate)                                 -> ghost card sharpens into the board
 (19.65, 19.85, 24.70),# cursor click                                             -> cursor click
 (28.35, 28.70, 25.82),# ding on the cut to brown                                 -> cut to brown
 (30.75, 31.45, 29.00),# dashboard counters                                       -> money counts up
 (34.55, 34.95, 31.65),# blips                                                    -> the glyph splits into squares
 (37.25, 37.45, 32.66),# blip                                                     -> "six." lands
 (27.85, 28.00, 33.82),# click                                                    -> the node appears
 (43.75, 44.90, 33.95),# integrations wheel                                       -> the list wheels
 (23.15, 23.30, 35.00),# click                                                    -> Book turns on
 (45.90, 46.95, 35.00),# end chime                                                -> the lockup lands
]
for a, b, at in CLIPS: put(a, b, at)

# ---- RULE (user, approved): whenever text types or moves on screen, the reference's typing sound plays ----
# The reference types one keystroke every ~0.07 s (2 frames) while words arrive (measured on its typing passages at 20.45-21.55 s
# and 30.75-32.4 s). Those keystrokes are cut out one by one and repeated at the same rate on every word, letter and backspace in
# film3: each word gets one keystroke per letter, 2 frames apart, from the frame it appears.
import re
from scipy.signal import butter, sosfilt, find_peaks
mono = fg.mean(1); hp = sosfilt(butter(4, 3000, 'hp', fs=sr, output='sos'), mono); env = np.sqrt(np.convolve(hp ** 2, np.ones(220) / 220, 'same'))
GR = []
for a, b in [(20.45, 21.55), (30.75, 32.40)]:
    seg = env[int(a * sr):int(b * sr)]; pk, _ = find_peaks(seg, height=seg.max() * .5, distance=int(.03 * sr))
    GR += [int(a * sr) + p for p in pk]
def key(at, i, g=.9):
    c = GR[i % len(GR)]; x = fg[c - int(.005 * sr):c + int(.045 * sr)].copy(); n = len(x); e = int(.004 * sr)
    x[:e] *= np.linspace(0, 1, e)[:, None]; x[-e:] *= np.linspace(1, 0, e)[:, None]
    x *= .5 / max(1e-9, np.abs(x).max()); k = int(at * sr); j = min(len(out), k + n); out[k:j] += g * x[:j - k]
film = open(sys.argv[3] if len(sys.argv) > 3 else 'film.js').read()
T = []
for w, tm in re.findall(r"\[[\"']([^\"']+)[\"'], ?(\d*\.\d+|\d+\.\d*)", film):
    tm = float(tm)
    if tm < DUR: T += [tm + k * 2 / 30 for k in range(len(w))]
for w, tm in [("It's", .03), ("You're", 3.0), ("didn't.", 13.16), ("We've", 18.06)]: T += [tm + k * 2 / 30 for k in range(len(w))]   # words with an apostrophe
T += [8.95 + i * .1 for i in range(11)]                                      # backspace, word by word
T += [21.3 + i * 2 / 30 for i in range(11)] + [35.5 + i * 2 / 30 for i in range(11)]   # the lockups type (mark bars, then letters)
T += [35.9 + i * 2 / 30 for i in range(12)]                                  # padding.tech types
keys = []
for tk in sorted(T):
    if not keys or tk - keys[-1] > .03: keys.append(tk)
for i, tk in enumerate(keys): key(tk, i)
print(len(GR), 'keystrokes from the reference,', len(keys), 'placed')
out *= .5 / max(1e-9, np.abs(out).max()); sf.write(sys.argv[2], out, sr, subtype='PCM_16'); print(sys.argv[2], len(out) / sr)
