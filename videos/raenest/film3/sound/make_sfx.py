# SFX for the Raenest 2D film, made only from the Ridima sound kit (cut_kit.py -> kit/*.wav): the user's chosen pack.
# A sound only where something on screen warrants one: a press, a landing, a word typing in, a reveal, a big beat.
# Everything else stays silent (no sound on every camera move, no beds, no fillers).
import numpy as np, soundfile as sf
SR = 44100; DUR = 29.0; out = np.zeros((int(DUR * SR), 2))
K = {k: sf.read(f'kit/{k}.wav')[0] for k in ['sparkle', 'boom1', 'boom2', 'boom3', 'pop1', 'pop2', 'pop3', 'pop4', 'pop5', 'bubbles', 'riser', 'end']}
def put(k, t, g, at='peak', pan=0.0):
    x = K[k]
    if at == 'peak': t -= np.argmax(np.abs(x).mean(1)) / SR      # the hit lands on t
    elif at == 'end': t -= len(x) / SR                            # a riser finishes on t
    i = max(0, int(t * SR)); x = x[:len(out) - i] * g * np.array([1 - max(0, pan), 1 + min(0, pan)])
    out[i:i + len(x)] += x
POPS = ['pop1', 'pop2', 'pop3', 'pop4', 'pop5']; n = [0]
def pop(t, g=.32, pan=0.0): put(POPS[n[0] % 5], t, g, pan=pan); n[0] += 1

# S1-S3 the opening lines: the Upwork chip and the spark land, the typed sentence pops word by word
pop(0.30, .34); pop(0.98, .3)
for t in [3.54, 3.86, 3.98, 4.30]: pop(t, .3, np.sin(t * 3) * .3)
# "Getting paid?" whip-lands, "Not anymore." is the first big beat (glitter riser into a boom)
put('boom3', 2.25, .45)
put('riser', 5.42, .4, at='end'); put('boom1', 5.42, .7)
# S4 the wordmark types, the cursor clicks Add Money, the card thumps into the centre
put('sparkle', 6.95, .22, at='start')
put('end', 8.28, .45)
put('boom2', 8.36, .6)
# S5 the orbit of screens lands
put('bubbles', 8.9, .3, at='start')
# S6 dollars / pounds / euros swap in the slot
for t in [11.52, 12.22, 12.68]: pop(t, .34)
# S7 the four brand chips land round the card
for t, p in zip([14.42, 14.6, 14.78, 14.96], [-.4, .4, -.4, .4]): pop(t, .3, p)
# cut 1, the card goes through the lens
put('boom3', 16.9, .5)
# S8 the three payment toasts
for t in [17.74, 18.5, 19.06]: pop(t, .36)
# S9 the toast grows into the transfer screen (glitter), Continue is pressed
put('riser', 20.7, .32, at='end'); put('end', 22.42, .45)
# cut 2 into the counter, the avatar ring bursts
put('boom2', 23.28, .55); put('bubbles', 23.62, .28, at='start')
# S11 the Download press, the dot, the logo
put('end', 26.74, .45)
put('riser', 27.4, .45, at='end'); put('boom1', 27.4, .75); put('sparkle', 27.45, .2, at='start')
out *= .89 / max(1e-9, np.abs(out).max())
sf.write('sfx.wav', out, SR); print('sfx ok')
