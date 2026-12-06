# Raenest — "One app. Every currency."

A 22-second 16:9 brand film for [Raenest](https://www.raenest.com), built in
the CLIMAX-MOTION studio. Reverse-engineered from the rawedits.10 Lovable reel
the client supplied as reference, rebuilt in Raenest's own design system.

## Watch
`renders/raenest-reel.mp4` — 1920x1080, 60fps, H.264 yuv420p CRF 16, AAC 192k.

## Build
```bash
node studio/score.mjs --out renders/raenest-score.wav   # synthesize the score
# two-pass loudness to -14 LUFS -> renders/raenest-score-14.wav
node studio/render.mjs --scene raenest-reel --fps 60 \
     --width 1920 --height 1080 --frames-only            # 1320 frames
studio/encode.sh raenest-reel 60 renders/raenest-reel.mp4
```
Iterate on one shot without paying for the whole timeline:
```bash
node studio/render.mjs --scene raenest-reel --fps 12 --from 13 --to 16.4 --frames-only
```

## How it is put together
| file | does |
|---|---|
| `studio/scenes/raenest-reel.html` | the shell: a fixed 1920x1080 stage, five layers, the brand @font-face block |
| `studio/scenes/raenest-reel/film.js` | the master timeline. `seek(t)` and nothing else |
| `.../act1.js` | hook, bloom, lockup, type flythrough (0.0-4.6) |
| `.../gl.js` | the two WebGL shots: screen cluster (4.6-7.4), photo orbit (13.0-16.2) |
| `.../act2.js` | currency rail, conversion, card (7.4-13.0) |
| `.../act3.js` | proof wall, payoff (16.2-22.0) |
| `.../stage.js` | brand tokens and DOM builders |
| `lib/motion.js` | closed-form springs, `track()`, seeded noise |
| `studio/score.mjs` | the score and SFX, synthesized on the same 120 BPM grid |

## The render contract
`seek(t)` is a pure function of time. No transitions, no timers, no state
carried between frames, no `Math.random` — seeded `mulberry32` only. Two
independent renders produce byte-identical frames; that is checked by rendering
the same scene twice and diffing the PNG hashes.

Springs are closed-form and hand off position *and* velocity, so a value that
retargets mid-flight bends instead of restarting. Every value with more than
one target goes through `track()`.

## Where the pixels came from
Everything is first-party Raenest material, pulled from the live site and the
App Store listing: the National 2 webfonts, the nav wordmark SVG, six real app
screens, the card renders, the Paris plate, and the cast. The colour tokens are
the ones in raenest.com's own stylesheet, not eyedropped.

Three moments have no screenshot behind them because they are states the app
passes *through*, not screens it has — the currency rail, the conversion, and
the payoff. Those are built as live DOM in the brand's component language, so
the numbers actually count and the rows actually cascade.

## Known gap
Raenest's own photo library has no white or European face in it. The cast
covers Lagos, Mumbai, Manila, São Paulo and Shanghai — genuinely global, and
all in one night-bokeh grade — but the spread is incomplete against the film's
own claim. Free CC0 libraries had nothing that would sit beside brand
photography without looking worse than the gap. Two clean ways to close it:
drop a supplied photo into `assets/cast/` and add a row to `CAST` in
`act3.js`, or generate one to match the grade.
