# storyboard/index.html: the real-frame storyboard of "11:48 pm", one route on one sheet of paper
B = [
 (1,'0–3','"It\'s 11:48 pm."','#e3e8f0','Hook',['film_0.10','film_2.60'],
  '11:48 fills the whole frame, then the camera pulls back to one phone on cool night paper. The badge counts 29 → 37.',
  'Pull-back from the macro (camMove), then a slow drift.','The messages leave the phone.','Fin\'s "Meet" hook: one giant word shrinks to its place'),
 (2,'3–7','"Still taking orders on WhatsApp."','#e9ecf0','Recognition',['film_6.60'],
  'The caption lands alone while the phone recedes; then orders pop out one at a time, five you can read.',
  'Holds, then drifts left.','The chats crowd outwards.','Grok Bot: one pill at a time'),
 (3,'7–11','"Still copying it all into a spreadsheet."','#e6ecf1','The grind',['new8','film_10.50'],
  'A fixed line with a swapped word: "Still running it on [WhatsApp / a notebook / a spreadsheet]", amber brackets on each swap; notes and cells crowd in.',
  'Small pull-out as the room fills.','The crowd becomes the room.','Fin: the word swap · Matt: paper that crumples'),
 (4,'11–15','"Your business grew. The way you run it didn\'t."','#f4e6d0','The problem',['film_13.60'],
  'The room turns amber. The sentence stands alone, second line indented; an amber line draws under "didn\'t".',
  'Holds still on the words; the mess blurs behind.','The mess crams tighter.','Granola: one serif line alone'),
 (5,'15–18','"Every new customer means another late night."','#f3e2c6','The stakes',['new0'],
  'The mess crams to every edge. The centre clears for one giant serif time: 11:48 → 12:31, 37 → 52 messages.',
  'Step zoom ×1.15 on the time.','The time shrinks into one phone.','HeyPCB: a crowd around a calm centre'),
 (6,'18–21','"We\'ve seen it in businesses all over Lagos."','#efe4d2','Empathy',['new1'],
  'Pull out: that phone is one of many, all past midnight. Faces stack into one pill inside the sentence: "all over [+40] Lagos."',
  'Big pull-out.','The middle phone comes forward.','Allo: the pill in the sentence · Sketch: faces stacked'),
 (7,'21–26','"Padding finds what\'s slowing you down, and builds the system to fix it."','#ffffff','Signature: add padding',['new2','film_16.90'],
  'Padding\'s nested squares draw on in blue and open. Each scrap slides in, sharpens and lands as a card: Orders, Stock, Money. Amber drains to white.',
  'Dive into the squares.','The rows.','Adi: the mess gets a home'),
 (8,'26–30','"Orders in one place. Stock that counts itself. Numbers that agree."','#ffffff','Proof',['new3','new4','film_18.90'],
  '"Orders. Stock. Money." stacked left, the real card right; then two totals meet, ₦4.2m = ₦4.2m, one green tick.',
  'Sideways moves row to row.','The rows fold into squares.','MoneyGram: three stacked words · Fin: the passing pill'),
 (9,'30–33','"So you can grow your business. And go home at six."','#f7f1e6','Success',['new5'],
  'A real business owner in daylight, lots of room, a small "6:02 pm" pill.',
  'Slow drift.','The squares from the rows.','Pulsar: a real person, daytime'),
 (10,'33–36','"Book a free 30-minute briefing. padding.tech"','#ffffff','Call to action',['new6','new7'],
  'The squares nest into the P, lit by one pass along its bevel, sitting in the sentence "Meet [P] Padding". Then a tiny lockup, the blue CTA pill, padding.tech, "Room to grow."',
  'Gentle push-in; centred within 8 px.','Holds and floats.','Seedream: the object as a word · Parsers: tiny lockup'),
]
strip = ''.join(f'<i style="background:{c}"><b>{n}</b></i>' for n,_,_,c,*_ in B)
beats = ''
for i,(n,tm,vo,c,job,imgs,act,cam,exit_,steal) in enumerate(B):
    fr = '<span class="arr">→</span>'.join(f'<img src="img/{k}.jpg">' for k in imgs)
    beats += f'''<section class="beat {'r' if i%2 else 'l'}"><div class="stop">{n}</div>
<div class="frames">{fr}</div>
<div class="card"><div class="t"><span class="sw" style="background:{c}"></span>{tm} s · {job}</div><h3>{vo}</h3><p>{act}</p>
<dl><dt>Camera</dt><dd>{cam}</dd><dt>Hands over</dt><dd>{exit_}</dd><dt>Grammar from</dt><dd>{steal}</dd></dl></div></section>'''
html = f'''<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>11:48 storyboard</title><style>
@font-face{{font-family:NR;src:url(../assets/fonts/Newsreader.ttf);font-weight:200 800}}@font-face{{font-family:HG;src:url(../assets/fonts/HankenGrotesk.ttf);font-weight:100 900}}
:root{{--paper:#f4f1ea;--ink:#0b0c0e;--gr:#55565a;--line:#ddd7cb;--blue:#2f5fd0}}*{{box-sizing:border-box}}
body{{margin:0;background:var(--paper);color:var(--ink);font:400 17px/1.5 HG,system-ui,sans-serif}}main{{max-width:1400px;margin:0 auto;padding:100px 56px 140px}}
.kick{{font:600 13px HG;letter-spacing:.14em;text-transform:uppercase;color:var(--blue)}}h1{{font:400 88px/1 NR;margin:16px 0 20px;letter-spacing:-.02em}}
.lede{{font:400 23px/1.45 NR;color:var(--gr);max-width:820px}}
.strip{{display:flex;margin:44px 0 8px;border-radius:12px;overflow:hidden;box-shadow:0 0 0 1px var(--line)}}.strip i{{flex:1;height:54px;display:grid;place-items:center}}.strip b{{font:600 13px HG;color:var(--gr)}}
.cap{{font-size:14px;color:var(--gr)}}
.map{{position:relative;margin-top:90px}}.map:before{{content:"";position:absolute;left:50%;top:0;bottom:0;border-left:2px dashed #b9c6e8}}
.beat{{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:center;margin-bottom:110px}}.beat.r .frames{{order:2;justify-content:flex-start}}
.stop{{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:46px;height:46px;border-radius:50%;background:var(--ink);color:#fff;display:grid;place-items:center;font:600 17px HG;z-index:2;box-shadow:0 0 0 8px var(--paper)}}
.frames{{display:flex;gap:10px;align-items:center;justify-content:flex-end}}.frames img{{width:min(260px,30vw);aspect-ratio:4/5;object-fit:cover;border-radius:14px;box-shadow:0 26px 50px -30px rgba(40,30,10,.55)}}
.frames:has(img:only-child) img{{width:340px}}.frames:has(img:nth-child(5)) img{{width:200px}}
.arr{{color:#9aa6c6;font-size:22px}}
.card .t{{font:600 14px HG;letter-spacing:.05em;color:var(--gr);display:flex;align-items:center;gap:10px}}.sw{{width:22px;height:22px;border-radius:6px;box-shadow:0 0 0 1px var(--line)}}
h3{{font:400 36px/1.15 NR;margin:12px 0 12px}}.card p{{font-size:18px;color:var(--gr);margin:0 0 18px}}
dl{{display:grid;grid-template-columns:130px 1fr;gap:6px 14px;margin:0;font-size:15px}}dt{{font-weight:700}}dd{{margin:0;color:var(--gr)}}
.end{{text-align:center;font:400 30px NR;color:var(--gr)}}
@media(max-width:900px){{main{{padding:60px 16px}}h1{{font-size:54px}}.map:before{{left:22px}}.beat{{grid-template-columns:1fr;gap:22px;padding-left:52px}}.beat.r .frames{{order:0}}.frames{{justify-content:flex-start;flex-wrap:wrap}}.frames img,.frames:has(img:only-child) img{{width:44%}}.stop{{left:22px;top:0}}}}
</style></head><body><main>
<div class="kick">Padding Technologies · Option B · storyboard</div><h1>11:48 pm</h1>
<p class="lede">Every frame here is ours, drawn in code with Padding's real mark, fonts and photos. One continuous take on one sheet of paper; the dashed line is the camera. Style: editorial develop (paper, a serif voice, things arrive pale and develop) with block-first carriers made from Padding's own squares, and moves taken from the posts.design board and the Fin study.</p>
<div class="strip">{strip}</div><div class="cap">The room by beat: cool night → amber strain → paper white with Padding blue for the answer; green only on the one tick.</div>
<div class="map">{beats}</div><p class="end">Room to grow.</p></main></body></html>'''
open('index.html','w').write(html)
