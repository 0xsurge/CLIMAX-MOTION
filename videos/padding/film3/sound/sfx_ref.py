# The reference's own sound effects, lifted from the Marklo film (videos/reference/marklo-ref/ref.mp4) and placed on film3's events.
# 1) Demucs (htdemucs) splits the reference into vocals / drums / bass / other.  2) REPET-SIM on drums+bass+other removes the
# repeating music, leaving the non-repeating foreground (the SFX): fg.wav.  3) Each SFX is cut from fg.wav and pasted at the
# film3 moment that does the same job. No synthesized sound. Usage: python3 sfx_ref.py fg.wav out.wav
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
 (11.35, 11.95, 10.55),# ghost line inks on the photo                             -> "Your business grew." inks
 (12.00, 13.00, 12.35),# "in one place?" types                                    -> "The way you run it didn't."
 (13.30, 13.70, 14.40),# white tile dissolve                                      -> white tile dissolve
 (20.45, 21.55, 15.40),# typing comb                                              -> unread orders / time count up
 (32.40, 32.95, 17.45),# air into the full-bleed photo cut                        -> into the market photo cut
 (14.70, 15.35, 21.30),# the logo chime                                           -> the lockup types
 (21.65, 22.05, 22.50),# pill becomes the gradient tile                           -> lockup slides out on its line
 (24.65, 25.45, 23.00),# chime + chirp (generate)                                 -> ghost card sharpens into the board
 (19.65, 19.85, 24.70),# cursor click                                             -> cursor click
 (28.35, 28.70, 25.82),# ding on the cut to brown                                 -> cut to brown
 (30.75, 31.45, 29.00),# dashboard counters                                       -> money counts up
 (31.50, 32.35, 30.50),# typing comb in the breakup                               -> tile breakup, ghost cloud gathers
 (34.55, 34.95, 31.65),# blips                                                    -> the glyph splits into squares
 (37.25, 37.45, 32.66),# blip                                                     -> "six." lands
 (27.85, 28.00, 33.82),# click                                                    -> the node appears
 (43.75, 44.90, 33.95),# integrations wheel                                       -> the list wheels
 (23.15, 23.30, 35.00),# click                                                    -> Book turns on
 (45.90, 46.95, 35.00),# end chime                                                -> the lockup lands
 (44.90, 45.50, 35.95),# typing                                                   -> padding.tech types
]
for a, b, at in CLIPS: put(a, b, at)
out *= .5 / max(1e-9, np.abs(out).max()); sf.write(sys.argv[2], out, sr, subtype='PCM_16'); print(sys.argv[2], len(out) / sr)
