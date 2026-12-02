# Kinetic Type

A nine-second kinetic typography film rendered from code. No timeline, no
keyframes — the animation is a function that is asked what the frame at a given
moment looks like, and the renderer asks it 270 times.

![contact sheet](out/contact-sheet.png)

## What it renders

Three phrases, each a quiet lead word and a loud punch word, followed by a name
card. Each phrase does four things in sequence:

1. the lead word rises up from behind a mask — it is never faded in
2. a solid accent slab wipes open horizontally, sized to the word it will sit behind
3. the punch word rises into the slab, knocked out in the background colour
4. the whole group drives up and out of frame while the next one rises in

Output is 1920×1080, 30fps, 9 seconds, H.264 in yuv420p.

## Which parameters drive the output

Everything the film looks like comes from the constants at the top of
`sketch.js`:

| Parameter | What it controls |
|---|---|
| `PHRASES` | the script — each entry is a `lead` word and a `punch` word |
| `SLOT` | seconds each phrase owns before handing over (2.4) |
| `EXIT_LEAD` | how early a phrase starts leaving, so it overlaps the next (0.18) |
| `LOCKUP_AT` | when the name card takes over (7.2) |
| `BG`, `INK`, `ACCENT` | the three colours. one accent, no more |
| `W`, `H`, `FPS`, `DURATION` | frame size and length |

Motion itself comes from `lib/spring.js`. Every moving value is a closed-form
spring rather than an easing curve, picked from four presets:

- `snappy` (3.2Hz, damping 0.90) — the slab wipe. a leading edge, so a trace of overshoot
- `heavy` (1.4Hz, damping 1.00) — all type. critically damped, so big words never wobble
- `default` (2.2Hz, damping 0.85) — the camera push
- `playful` (2.6Hz, damping 0.55) — visible bounce. unused here; type should not bounce

A spring takes the current time and the time it started, and returns how far
along it is. It is solved in one equation instead of simulated step by step, so
there is no previous frame to carry forward.

## How it is exported to a video file

`render.mjs` does the whole export:

1. serves this folder on a local port (the page loads `sketch.js` as an ES
   module, and browsers refuse to load modules straight off the filesystem)
2. opens `index.html` in a headless Chromium via Playwright
3. for each frame `i`, works out `t = i / FPS` and calls `seek(t)` in the page
4. reads the canvas back as PNG bytes and writes `out/frames/00000.png`…
5. hands the numbered PNGs to ffmpeg:
   `-c:v libx264 -crf 16 -pix_fmt yuv420p -movflags +faststart`

Because step 3 depends only on `t`, frames can be painted in any order and the
film comes out byte-identical every run.

## Running it

```bash
npm install            # playwright
npx playwright install chromium
npm run sheet          # contact sheet first — look at it before you commit to a render
npm run render         # out/kinetic-type.mp4
```

Needs Node 18+ and ffmpeg on PATH.

## Layout

```
sketch.js          the film. seek(t) paints frame t and nothing else
lib/spring.js      closed-form springs, four presets
index.html         the page the frames are painted in
render.mjs         headless render and ffmpeg encode
vendor/            p5.js and the Anton typeface, vendored so renders are reproducible
```

## Notes on the craft

- **No pure fades.** A word that fades in has not entered, it has just appeared.
  Everything here enters by moving, clipped so it emerges from behind an edge.
- **No dead frames.** Each phrase starts leaving 0.18s before its slot ends, so
  at every hand-off two phrases are on screen — one leaving, one arriving.
- **No overshoot on type.** Only the slab, a graphic element, is allowed any.
- **One accent colour**, one display face.
