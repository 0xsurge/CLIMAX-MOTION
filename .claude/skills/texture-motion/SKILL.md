---
name: texture-motion
description: The "printed, hand-edited" launch look reverse-engineered frame by frame from the Krea Motion launch film (videos/reference/x-ref/STUDY.md). Motion on twos with motion blur, a halftone dot screen, pixel-stepped trails, deep depth of field with focus-pull transitions instead of cuts, measured exponential easing that speeds up into each transition, and eight type and card devices (ghost-outline typing, self-drawing strokes, the letter as a portal, outputs in depth with live content, type that grows as it types, the caret line that writes the next sentence, a swap on every beat inside a fixed sentence, a dense dark half then a calm light half). Use with /climax-launch when a film should feel tactile and edited rather than smooth and digital, or when the user names this style.
---

# /texture-motion

Approved by the user after the Krea Motion study. Measurements: `videos/reference/x-ref/STUDY.md`. First build:
`videos/oraimo/texture`. This skill is a style chapter of /climax-launch: the formula, the user's taste and the house
rules (CLAUDE.md) still decide everything else. Re-derive colours, words and objects from each brand; take only the
grammar below.

## Part 1: the texture (what makes it feel hand-made)

### 1.1 Motion on twos, with motion blur
- **Measured:** 248 of 488 frame pairs are identical; the picture changes every 2nd frame (12 drawings per second
  inside a 24 fps file).
- **Make it:** render at 12 fps with motion blur, then double every frame to 24 fps. The 180° shutter at 12 fps
  gives 1/24 s of blur, so each step is smeared, not strobed.
  ```
  node $S/render.mjs <film> --fmt=16x9 --fps=12 --sub=8 --dur=<s> --out=renders/raw12.mp4
  ffmpeg -i renders/raw12.mp4 -vf "fps=24" -c:v libx264 -crf 16 -pix_fmt yuv420p renders/raw24.mp4
  ```
- `flow_check.py` will report the 1/12 s holds as stillness: that is by design. Nothing may hold longer than one
  drawing (0.083 s) except the logo.

### 1.2 Halftone dot screen
- A fixed, fine print-dot screen over gradients, blurs, strokes and type shadows. It's an ordered pattern, not grain,
  and it doesn't move.
- **Make it:** one full-frame layer on top of everything:
  ```css
  #halftone{position:absolute;inset:0;pointer-events:none;mix-blend-mode:overlay;opacity:.5;
    background:radial-gradient(circle,rgba(0,0,0,.55) 0 38%,rgba(255,255,255,.25) 44%) 0 0/4px 4px}
  ```
  It shows on midtones (fog, blur, vignette) and disappears on pure black and pure white, like the reference.

### 1.3 Pixel-stepped trails
- A moving card or photo window leaves 8–12 echoes of its own shape, each one where it was a moment earlier, snapped
  to a coarse grid (16–24 px), so the trail reads as a staircase arc.
- **Make it:** echo `k` sits at `pos(t − k·0.045)` with x, y, w, h each rounded to the grid; draw the echoes behind the
  window in the window's own colour. Pure function of t (no stored history).

### 1.4 Depth of field and focus-pull transitions
- One sharp plane at a time; foreground cards are huge and blurred (20–40 px), background cards soft (8–14 px).
- **Scenes change through the lens, not by cutting** (measured sharpness):
  - *Melt out, come back in:* the whole frame defocuses to nothing in about 0.35 s (ease-in), the next scene starts
    blurred (about 40 px) and resolves in 0.3–0.5 s. Never a crossfade: one scene at a time, joined by blur.
  - *Rack focus:* inside a scene, the focus slides from one card to the next over 0.6–0.9 s on an ease-in-out, while
    the camera pans. The eye follows the sharp card.
- **Make it:** `blur = 40 · (1 − camMove(t, tc, tau))` for a melt, and two opposite camMoves for a rack
  (card A goes 0 → 14 px as card B goes 14 → 0 px).

## Part 2: the ease and the camera (measured)
- **The curve is our camMove** (exponential ease-in-out, camera-style): speed rises about ×1.5 per drawing and falls
  about ×0.65, so `tau` ≈ 0.19 s on both sides for a normal pan.
- **Whips** have a sharp peak and a landing about twice as long as the take-off (use a longer `tau` after `tc`:
  `t < tc ? 0.5·e^((t−tc)/0.12) : 1 − 0.5·e^(−(t−tc)/0.24)`).
- **Speed up into each transition:** during a "hold" the zoom keeps accelerating (about ×1.6 per drawing) and ends in
  a big push or pull exactly where the melt-out bottoms out. The next scene inherits that speed and glides in.
- **Moves overlap:** in the dense half the camera never fully stops; each move starts before the last one settles.
- **The calm half is locked:** in the claims section the camera holds still and only the type and the fog move.
- Roll: the reference rolls ±1–5° in one montage. House rule: roll stays 0 (camera-style). Keep it flat.

## Part 3: the devices (each in the DEVICES.md card format)

### TM1. Ghost-outline typing
- **Says:** a name arriving with weight, with an echo of itself.
- **Make it:** the title types one letter per drawing (1/12 s). Behind it, the same text as a thin outline
  (`-webkit-text-stroke: 2px`, transparent fill), scaled about ×1.3, blurred 2–4 px, halftoned, offset left and
  drifting further left as the line grows. A small label ("Introducing") types above it.
- **Numbers:** 0.2–1.4 s, about 14 letters.

### TM2. Self-drawing strokes that touch the type
- **Says:** motion itself, drawn by hand.
- **Make it:** 3–4 thick rounded tubes (SVG paths, stroke 40–60 px, round caps, a gradient along the brand ramp,
  halftoned) draw on from the frame edges (`stroke-dashoffset` on a spring). The last one draws straight through a
  letter of the title.

### TM3. The letter is the portal
- **Says:** go inside the name.
- **Make it:** the camera dives into a letter's counter (the hole of an "o", "a", "e"). The next scene shows through
  the counter (clip it to a circle that scales with the dive), and the letter's white ring frames it until it passes
  the lens. About 0.4 s from the title to the next scene filling the frame.

### TM4. Outputs in depth with live content
- **Says:** look what it makes, and it's alive.
- **Make it:** 3–4 real output cards at different depths and focus, a huge blurred foreground card at the bottom, the
  camera panning across, a rack focus from card to card. Inside each card the content keeps going: bars grow,
  numbers roll, a counter flips.

### TM5. A line that grows as it types
- **Says:** this claim is getting louder.
- **Make it:** a typed line with a caret, centred, starting at label size and scaling up as each chunk lands (about
  ×3 over 1 s), overshooting past the frame edge, then shrinking back to a calm size.

### TM6. The caret line writes the next sentence (carrier)
- **Says:** one thought leads to the next.
- **Make it:** a thin white line draws out of the caret to the right while the sentence deletes backwards and the
  camera slides left. The line runs on, bends into an S-curve, and the curve becomes the first letter of the next
  sentence, which types on.

### TM7. A swap on every beat inside a fixed sentence
- **Says:** it fits all of these.
- **Make it:** "Works with [tile]" / "Made for [tile]": the tile (a logo or a photo) changes on every beat (about
  6 frames at 24 fps), and the whole group re-centres each time. Then the last word swaps in full ("Made for every
  day").

### TM8. A dense dark half, then a calm light half
- **Says:** the product (rich, fast) and then the promise (clear, calm).
- **Make it:** the first half on a near-black void with a brand-coloured vignette, the camera always moving; the
  second half on white with one big soft colour fog off-centre, the camera locked, the type doing the work. A hard
  cut to the logo on black.

## Part 4: pace and music
- 120 BPM; picture changes on 8th and 16th notes; a photo montage swaps every 4 frames.
- Intro soft (0–1.5 s), build (1.5–5.5 s), **the drop on the first claim word** (5.5 s), the claims through the loud
  part, and **the highs fall away exactly on the logo cut**, leaving a low bass tail.
- Something new every 0.5–1 s; the longest held line is about 1.2 s.

## Checklist
- Rendered on twos (12 fps + sub-frame blur, doubled to 24)? Halftone on? Stepped trails on the moving windows?
- Every scene change made by a carrier, a melt-out/refocus or a rack focus? Hard cuts only for the claims swaps and
  the logo?
- Camera moves on camMove, accelerating into each transition, overlapping in the dense half, locked in the calm half?
- One sharp plane per frame?
- Then the house loop: contact sheet, critique, flow_check (twos holds expected), −14 LUFS.
