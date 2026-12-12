# builds stealboard.html: the mood references (posts.design) and the storyboard that steals from them
REFS = [
 ('gran_00','Granola · follow ups','https://posts.design/m/granola-it-s-easy-for-follow-ups-to-2026-07-08','One serif sentence alone on warm paper, then the UI. Type and picture take turns. Same 4:5 shape as ours.'),
 ('gran_01','Granola · follow ups','https://posts.design/m/granola-it-s-easy-for-follow-ups-to-2026-07-08','A single real card over a photo: the product is one object, never a screen dump.'),
 ('fin_02','Fin · motion concept','https://posts.design/m/andrew-created-a-motion-concept-for-fin-ai-2026-11-04','Serif words and UI share the frame: words left, object right.'),
 ('fin_07','Fin · motion concept','https://posts.design/m/andrew-created-a-motion-concept-for-fin-ai-2026-11-04','A fixed sentence, a swapped word: "Connect Fin to [Slack / Shopify / Stripe]".'),
 ('adi_00','Adi · document folder','https://posts.design/m/adi-clean-document-folder-animation-2026-08-01','One object on white. Loose papers slide into it and it closes: the mess gets a home.'),
 ('avici_00','Avici · foldable phone','https://posts.design/m/avici-interesting-2026-09-10','One device, huge white space, a soft contact shadow. Nothing else in frame.'),
 ('grok_01','Grok Bot · phone calls','https://posts.design/m/grok-bot-can-now-make-phone-calls-2026-11-04','Pill messages land one at a time on white, readable at phone size.'),
 ('matt_00','Matt · crumpled paper','https://posts.design/m/matt-turned-an-image-into-a-crumpled-piece-2026-10-19','Paper as a material: notes crumple under pressure and unfold flat again.'),
 ('pcb_00','HeyPCB · 40,000+','https://posts.design/m/heypcb-40-000-open-source-pcbs-2026-11-29','A dense crowd to every edge around one calm white centre with a giant serif number.'),
 ('fin4_01','Fin 4','https://posts.design/m/fin-4-brings-major-upgrades-to-every-part-2026-10-09','A ghost serif word behind one 3D object; small text bottom left. 4:5.'),
 ('perp_00','Perplexity · Frontier Research','https://posts.design/m/we-re-launching-perplexity-frontier-research-2026-11-16','Serif lockup on paper, quiet lines of text around it: the calm close.'),
 ('sketch_00','Sketch · stacks','https://posts.design/m/sketch-when-we-shipped-stacks-last-year-the-2026-09-23','Faces stacked into one pill, "+6": many customers read as one shape.'),
]
BEATS = [
 (1,'0–3','"It\'s 11:48 pm."','Open on 11:48 filling the frame, then pull back to one phone on cool night-blue paper. The badge counts up.','ours/t0.10.jpg','avici_00','Avici: one device, lots of space','built'),
 (2,'3–7','"Still taking orders on WhatsApp."','The phone, alone. Orders drop in one at a time; five you can read float out beside it.','ours/t6.60.jpg','grok_01','Grok Bot: pills one at a time','built'),
 (3,'7–11','"Still copying it all into a spreadsheet."','Notebook scraps and cells crowd in. The scraps crumple as they pile up.','ours/t10.50.jpg','matt_00','Matt: paper that crumples','built'),
 (4,'11–15','"Your business grew. The way you run it didn\'t."','The room turns warm amber. The sentence stands alone; an amber squiggle draws under "didn\'t".','ours/t13.60.jpg','gran_00','Granola: one serif line alone','built'),
 (5,'15–18','"Every new customer means another late night."','The mess crams to every edge; the centre clears for a giant serif 12:31 (the clock jumps from 11:48).','refs/pcb_00.jpg','pcb_00','HeyPCB: crowd around a calm centre','to build'),
 (6,'18–21','"We\'ve seen it in businesses all over Lagos."','Pull out: the phone is one of many owners, faces stacked into pills, every phone at midnight.','refs/sketch_00.jpg','sketch_00','Sketch: faces stacked, +6','to build'),
 (7,'21–26','"Padding finds what\'s slowing you down, and builds the system to fix it."','Signature: Padding\'s nested squares open like the folder; every scrap slides in and lands as a card in three rows. Amber drains to white.','ours/t16.90.jpg','adi_00','Adi: the mess gets a home','built'),
 (8,'26–30','"Orders in one place. Stock that counts itself. Numbers that agree."','Words left, real UI right. A fixed sentence with a swapped word; one green tick when the numbers agree.','ours/t18.90.jpg','fin_07','Fin: fixed line, swapped word','built'),
 (9,'30–33','"So you can grow your business. And go home at six."','The phone face down on warm paper, 6:02 pm, soft daylight shadows.','refs/perp_00.jpg','perp_00','Perplexity: the calm paper close','to build'),
 (10,'33–36','"Book a free 30-minute briefing. padding.tech"','The squares nest into the 3D P mark, a ghost "Padding" in serif behind it, the CTA pill and padding.tech below.','refs/fin4_01.jpg','fin4_01','Fin 4: ghost word behind one 3D object','to build'),
]
tiles = ''.join(f'''<figure class="ref"><img src="refs/{k}.jpg"><figcaption><b>{t}</b><span>{s}</span><a href="{u}">posts.design</a></figcaption></figure>''' for k,t,u,s in REFS)
beats = ''
for i,(n,tm,vo,act,img,ref,steal,st) in enumerate(BEATS):
    side = 'l' if i%2==0 else 'r'
    ph = '' if st=='built' else '<i class="ph">reference shown · our frame to build</i>'
    beats += f'''<section class="beat {side}"><div class="stop">{n}</div>
<div class="frame"><img src="{img}">{ph}</div>
<div class="txt"><div class="time">{tm} s · <span class="st {st.replace(' ','')}">{st}</span></div><h3>{vo}</h3><p>{act}</p>
<div class="steal"><img src="refs/{ref}.jpg"><span>Stolen from<br><b>{steal}</b></span></div></div></section>'''
html = f'''<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Padding stealboard</title><style>
@font-face{{font-family:NR;src:url(../assets/fonts/Newsreader.ttf);font-weight:200 800}}
@font-face{{font-family:HG;src:url(../assets/fonts/HankenGrotesk.ttf);font-weight:100 900}}
:root{{--paper:#f4f1ea;--ink:#0b0c0e;--graphite:#55565a;--amber:#9a5b00;--line:#ddd7cb}}
*{{box-sizing:border-box}}body{{margin:0;background:var(--paper);color:var(--ink);font:400 17px/1.5 HG,system-ui,sans-serif}}
main{{max-width:1320px;margin:0 auto;padding:110px 56px 140px}}
.kick{{font:600 13px HG;letter-spacing:.14em;text-transform:uppercase;color:var(--amber)}}
h1{{font:400 92px/1 NR;letter-spacing:-.02em;margin:18px 0 22px}}h2{{font:400 56px/1.05 NR;margin:150px 0 14px;letter-spacing:-.01em}}
.lede{{font:400 24px/1.45 NR;color:var(--graphite);max-width:760px}}
.rules{{display:flex;flex-wrap:wrap;gap:10px;margin:34px 0 0}}.rules span{{border:1px solid var(--line);border-radius:99px;padding:8px 16px;font-size:15px;background:#fbfaf6}}
.board{{columns:4 290px;column-gap:22px;margin-top:56px}}
.ref{{break-inside:avoid;margin:0 0 22px;background:#fbfaf6;border-radius:14px;overflow:hidden;box-shadow:0 1px 0 var(--line),0 18px 40px -26px rgba(40,30,10,.35)}}
.ref img{{width:100%;display:block}}.ref figcaption{{padding:14px 16px 16px;font-size:15px;color:var(--graphite)}}.ref b{{display:block;color:var(--ink);font-weight:700;margin-bottom:4px}}
.ref a{{display:inline-block;margin-top:8px;font-size:13px;color:var(--amber)}}
.map{{position:relative;margin-top:80px}}
.map:before{{content:"";position:absolute;left:50%;top:40px;bottom:40px;border-left:2px dashed #d8b98a}}
.beat{{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:center;margin-bottom:120px}}
.beat.r .frame{{order:2}}
.stop{{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:46px;height:46px;border-radius:50%;background:var(--ink);color:#fff;display:grid;place-items:center;font:600 17px HG;z-index:2;box-shadow:0 0 0 8px var(--paper)}}
.frame{{position:relative;justify-self:center;width:400px}}.frame img{{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:18px;display:block;box-shadow:0 30px 60px -34px rgba(40,30,10,.5)}}
.ph{{position:absolute;left:14px;bottom:14px;background:rgba(11,12,14,.78);color:#fff;font:500 13px HG;padding:6px 12px;border-radius:99px;font-style:normal}}
.beat.l .txt{{padding-left:20px}}.beat.r .txt{{padding-right:20px;text-align:right}}
.time{{font:600 14px HG;letter-spacing:.06em;color:var(--graphite)}}.st{{padding:3px 10px;border-radius:99px;margin-left:6px;font-size:12px;text-transform:uppercase;letter-spacing:.1em}}
.st.built{{background:#e2efe6;color:#1e7b4f}}.st.tobuild{{background:#f3e5cc;color:var(--amber)}}
h3{{font:400 38px/1.15 NR;margin:12px 0 14px;letter-spacing:-.01em}}.txt p{{font-size:18px;color:var(--graphite);margin:0 0 22px}}
.steal{{display:inline-flex;gap:14px;align-items:center;text-align:left;background:#fbfaf6;border:1px solid var(--line);border-radius:14px;padding:10px 16px 10px 10px;font-size:14px;color:var(--graphite)}}
.steal img{{width:96px;height:64px;object-fit:cover;border-radius:8px}}.steal b{{color:var(--ink)}}
.end{{text-align:center;font:400 30px NR;color:var(--graphite);margin-top:40px}}
@media(max-width:860px){{main{{padding:64px 16px}}h1{{font-size:56px}}.map:before{{left:22px}}.beat{{grid-template-columns:1fr;gap:24px;padding-left:52px}}.beat.r .frame{{order:0}}.beat.r .txt{{text-align:left}}.stop{{left:22px;top:0;transform:translate(-50%,0)}}.frame{{width:100%}}}}
</style></head><body><main>
<div class="kick">Padding Technologies · Option B · stealboard</div>
<h1>11:48 pm</h1>
<p class="lede">The mood we steal from: one object on warm, light paper, plenty of room, a serif voice, and the product as the only hero. Everything below was pulled from posts.design. We take how each one moves and breathes, never its shots or its brand.</p>
<div class="rules"><span>One object per frame</span><span>Warm paper, never a gradient</span><span>Serif voice, grotesk UI</span><span>Type and picture take turns</span><span>Room = the answer</span><span>Amber = strain, green = one tick</span></div>
<h2>The mood board</h2><p class="lede">Twelve frames, and the one thing we take from each.</p>
<div class="board">{tiles}</div>
<h2>The storyboard</h2><p class="lede">One continuous take on one sheet of paper; the dashed line is the camera's route. Green beats are already rendered from our film; amber beats show the reference until we build them.</p>
<div class="map">{beats}</div>
<p class="end">Room to grow.</p>
</main></body></html>'''
open('stealboard.html','w').write(html)
