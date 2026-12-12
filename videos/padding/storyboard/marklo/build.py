# Builds the borderless storyboard page for the Marklo-grammar Padding film: unboxed stills on one paper space,
# the camera route as a dashed path between them, notes beside each still.
import glob, os
from PIL import Image
for f in sorted(glob.glob('img/f*.png')):
    Image.open(f).convert('RGB').save(f[:-4] + '.jpg', quality=88)
B = [  # time, voice, device, carrier -> arrival, camera, room
 ("0.0–3.0", "It's 11:48 pm.", "RL52 paper blobs · RL49 drop-and-develop · RL50 italic flicker on the 8 · RL51 squiggle", "the words scatter apart and cool to lavender (RL53)", "slow push-in ×1.04, drift right", "paper"),
 ("3.0–7.0", "You're still taking orders on WhatsApp,", "RL54 white rectangles snap in and become order cards · RL55 the owner's photo arrives lavender and develops", "hard cut 1 of 3, on the voice onset: paper to the ink room", "holds while the cards land, then lateral pan left", "ink room"),
 ("7.0–11.0", "checking stock in a notebook, and copying it all into a spreadsheet.", "RL56 logo pile: the real WhatsApp, Excel and Sheets marks and a notebook pop in, overlapping", "the caret backspaces the whole line from the right; the paper takes the frame back", "the ink room floods to paper from the caret; tilt down", "paper"),
 ("11.0–13.0", "Your business grew.", "RL57 mosaic in: pastel tiles of five Lagos photos; the centre merges into one owner at his desk", "the merged photo develops to true colour (0.3 s)", "pull-out ×0.85 reveals the grid", "paper"),
 ("13.0–15.0", "The way you run it didn't.", "RL59 the photo springs down into a card and slides aside · RL51 squiggle under didn't", "the ink room floods in behind the shrinking card", "lateral pan right to the words", "ink room"),
 ("15.0–18.0", "Every new customer means another late night.", "RL71 counters on twos: unread orders 37 → 52, time 11:48 → 12:31 am", "the photo breaks into tiles", "push-in ×1.4 into the counter, closes the chapter", "ink room"),
 ("18.0–21.0", "We've seen it in businesses all over Lagos.", "RL57 mosaic of Lagos businesses · RL60 tiles flip to white in a diagonal sweep", "white tiles clear to empty paper", "holds; the sweep moves, not the camera", "paper"),
 ("21.0–21.8", "Padding…", "RL61 \"Introducing\" types; Padding's real mark arrives at its end in pastel bars and backspaces it", "the mark stays, the word goes", "hold, slow drift up", "paper, empty"),
 ("21.8–23.0", "(name on screen)", "the name types beside the mark (the real logotype, clipped as it types); the mark develops, ink last", "the lockup shrinks to the top-left of the board", "hold at true centre, then pull-out", "paper"),
 ("23.0–26.0", "…finds what's slowing you down, and builds the system to fix it.", "RL62 ghost cards: blurred pastel slabs sharpen into the orders board · the cursor clicks an order", "the click: hard cut 2 of 3 into the ink room", "pull-out ×0.8, then a dive to the clicked row", "paper"),
 ("26.0–28.5", "Orders in one place. Stock that counts itself. Numbers that agree.", "RL66 tinted slabs (butter, mint) desaturate into Orders / Stock / Money cards · ₦ counters", "the cards' numbers lift out as three serif lines", "lateral pan across the three cards", "ink room"),
 ("28.5–30.0", "(the same three lines)", "RL68 lasso list: each line looped by a cream hand, 0.3 s apart", "the room floods back to the opening paper from the last lasso", "vertical travel down the list", "ink room"),
 ("30.0–33.5", "So you can grow your business. And go home at six.", "bookend: the opening blob room returns · the team photo develops · 6:02 pm · RL64 the CTA button is the one gradient object; the cursor clicks it", "the button flies to centre and settles under the logo", "slow push-in ×1.4 over 2 s (the close)", "paper + blobs"),
 ("33.5–36.0", "Book a free 30-minute briefing. padding.tech", "the lockup: Padding's real logo, the button, the URL", "hard cut 3 of 3 to black after the hold", "lands centred within 8 px, tiny float", "paper"),
]
rows = []
for i, (t, vo, dev, car, cam, room) in enumerate(B):
    side = 'l' if i % 2 == 0 else 'r'
    rows.append(f'''<section class="beat {side}"><img src="img/f{i:02d}.jpg" alt="Beat {i+1}: {vo}"><div class="n">
<p class="t">{i+1:02d} · {t} s · <span class="room {room.split()[0]}">{room}</span></p><p class="vo">“{vo}”</p>
<p><b>Device</b> {dev}</p><p><b>Carrier → arrival</b> {car}</p><p><b>Camera</b> {cam}</p></div></section>''')
html = f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Padding storyboard (Marklo grammar)</title>
<style>
@font-face{{font-family:NR;src:url(../../assets/fonts/Newsreader.ttf)}}@font-face{{font-family:HG;src:url(../../assets/fonts/HankenGrotesk.ttf);font-weight:100 900}}
:root{{--paper:#f4f2ee;--ink:#15171c;--grey:#6b707a;--room:#1c1f26}}
body{{margin:0;background:var(--paper);color:var(--ink);font:400 17px/1.5 HG,system-ui,sans-serif}}
main{{max-width:1180px;margin:0 auto;padding:72px 24px 120px;position:relative}}
h1{{font:300 54px/1.1 NR,serif;margin:0 0 14px}}.lede{{max-width:760px;color:#3a3e46;font-size:19px}}
.legend{{display:flex;gap:28px;flex-wrap:wrap;margin:28px 0 64px;font-size:15px;color:var(--grey)}}.sw{{display:inline-block;width:22px;height:22px;border-radius:50%;vertical-align:-5px;margin-right:8px}}
.beat{{display:flex;gap:48px;align-items:center;margin:0 0 72px;position:relative}}.beat.r{{flex-direction:row-reverse}}
.beat img{{width:min(460px,100%);border-radius:6px;box-shadow:0 30px 60px rgba(20,24,32,.14)}}
.n{{flex:1}}.t{{font-weight:600;color:var(--grey);letter-spacing:.02em}}.vo{{font:300 32px/1.25 NR,serif;margin:6px 0 18px}}
.n p{{margin:0 0 10px}}.n b{{display:block;font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:var(--grey)}}
.room{{padding:2px 10px;border-radius:20px;font-size:13px}}.room.ink{{background:var(--room);color:#ede6d6}}.room.paper{{background:#fff;color:var(--ink)}}
svg.route{{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:-1}}
@media(max-width:760px){{.beat,.beat.r{{flex-direction:column;gap:18px}}.vo{{font-size:26px}}h1{{font-size:40px}}}}
</style></head><body><main>
<h1>11:48 pm, in the Marklo grammar</h1>
<p class="lede">Padding Technologies, 36 s, 4:5, voice-led (Kokoro female voice speaking to you). Two rooms: paper is the answer, Padding's ink room is the problem.
Everything arrives pastel and develops into true colour: photos, words, cards and the logo. One gradient object: the blue booking button. Real people from Lagos businesses (Unsplash License), Padding's real logo, the real app logos in the pile.
The orders board is illustrative. Three hard cuts; every other change is carried by mosaics, tile dissolves, the shrinking card, the backspace and the button.</p>
<div class="legend"><span><i class="sw" style="background:#b9c4f0"></i>lavender: not yet real (arrival)</span><span><i class="sw" style="background:#15171c"></i>ink: real (settled)</span>
<span><i class="sw" style="background:#1c1f26;border:1px solid #444"></i>ink room: the problem</span><span><i class="sw" style="background:#f4f2ee;border:1px solid #ccc"></i>paper: the answer</span>
<span><i class="sw" style="background:linear-gradient(135deg,#2f5fd0,#8fbaf6)"></i>the one gradient: the booking button</span><span><i class="sw" style="background:#6f93e6"></i>the hand: squiggles (cream lassos in the ink room)</span></div>
{''.join(rows)}
<p class="lede">No sound effects. Music under the voice (about 6 dB down until the logo); three royalty-free options for you to pick by ear after the storyboard is approved.</p>
</main></body></html>'''
open('index.html' if False else 'storyboard.html', 'w').write(html)
