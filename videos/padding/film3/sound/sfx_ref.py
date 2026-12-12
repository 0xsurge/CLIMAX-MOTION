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
 (2.15, 2.85, 15.40),# typing comb                                              -> unread orders / time count up
 (32.40, 32.95, 17.45),# air into the full-bleed photo cut                        -> into the market photo cut
 (14.70, 15.35, 21.30),# the logo chime                                           -> the lockup types
 (21.65, 22.05, 22.50),# pill becomes the gradient tile                           -> lockup slides out on its line
 (24.65, 25.45, 23.00),# chime + chirp (generate)                                 -> ghost card sharpens into the board
 (19.65, 19.85, 24.70),# cursor click                                             -> cursor click
 (28.35, 28.70, 25.82),# ding on the cut to brown                                 -> cut to brown
 (2.15, 2.85, 29.00),# dashboard counters                                       -> money counts up
 (34.55, 34.95, 31.65),# blips                                                    -> the glyph splits into squares
 (37.25, 37.45, 32.66),# blip                                                     -> "six." lands
 (27.85, 28.00, 33.82),# click                                                    -> the node appears
 (2.15, 2.85, 33.95),# integrations wheel                                       -> the list wheels
 (23.15, 23.30, 35.00),# click                                                    -> Book turns on
 (45.90, 46.95, 35.00),# end chime                                                -> the lockup lands
]
for a, b, at in CLIPS: put(a, b, at)

# ---- RULE (user): whenever text types or moves on screen, a sound plays. The user removed the reference's typing keystrokes and
# chose sound #4 (the reference's bright bursts, ref 2.15-2.85 s: four bursts of ~0.08 s) in their place: one burst on every word as
# it appears and on every backspace step (the four bursts take turns); the whole #4 clip on the typing runs (CLIPS above), on each
# Padding lockup as it builds and on padding.tech as it types.
import re
BURSTS = [(2.201, 2.291), (2.502, 2.573), (2.590, 2.660), (2.697, 2.776)]
film = open(sys.argv[3] if len(sys.argv) > 3 else 'film.js').read()
T = [float(tm) for w, tm in re.findall(r"\[[\"']([^\"']+)[\"'], ?(\d*\.\d+|\d+\.\d*)", film) if float(tm) < DUR]
T += [.03, 3.0, 13.16, 18.06]                                              # words with an apostrophe: It's, You're, didn't., We've
T += [8.95 + i * .1 for i in range(11)]                                    # backspace, word by word
hits = []
for tk in sorted(T):
    if not hits or tk - hits[-1] > .06: hits.append(tk)
for i, tk in enumerate(hits): a, b = BURSTS[i % 4]; put(a - .01, b + .02, tk - .01)
for tk in [21.3, 35.5, 35.9]: put(2.15, 2.85, tk)                          # the lockups build, padding.tech types
print(len(hits), 'word / backspace bursts placed')
# ---- RULE (user): every sentence that types gets chime #12 (the reference's logo chime, ref 14.70-15.35 s) on its first word,
# on top of everything above
SENT = [.03, 3.0, 5.38, 6.5, 10.6, 12.4, 15.0, 18.06, 26.0, 27.38, 30.5, 31.98, 33.95, 35.9]
for tk in SENT: put(14.70, 15.35, tk)

out *= .5 / max(1e-9, np.abs(out).max()); sf.write(sys.argv[2], out, sr, subtype='PCM_16'); print(sys.argv[2], len(out) / sr)
