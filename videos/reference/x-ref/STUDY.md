# Krea Motion launch (X post), frame-by-frame study

Source: the user's upload, `ref.mp4` (git-ignored). 1920×1080, 24 fps, 489 frames, 20.43 s. Every frame was stepped
through in one-second sheets (`sec/s00–s20.jpg`, git-ignored with the frames). Key full-res frames are in `key0–3.jpg`.
Camera measured with `camflow.py` (`flow.json`), music with `beats.py` (`beats.json`), and the spectrum in `spec.png`.

## Global findings
- **Animated on twos.** 248 of 488 frame pairs are identical: the picture changes every 2nd frame, so it moves at
  12 fps inside a 24 fps file. That stop-motion step is a large part of its hand-made, "edited" feel.
- **Halftone dot screen on everything.** A fine print dot pattern sits over the gradients, edges, blurs and text
  shadows (clearest on the lilac fog and the dark purple vignettes). It's a texture, not grain: a fixed ordered screen.
- **Pixel-staircase edges.** Large cards and photo frames leave stepped, pixelated trails as they move (an echo/trail
  of the shape, quantised to a coarse grid). It's the signature look of the people section (3.9–5.6 s).
- **Depth of field everywhere.** Most layers are heavily defocused. One sharp plane at a time, everything else blurred
  in front of or behind it.
- **Two grounds:** a near-black void with a purple/navy vignette (0–10 s), then a white ground with one big lilac fog
  blob, off-centre to the lower right (10–16.8 s). A hard cut to black for the logo.
- **Type:** one neo-grotesk (Inter Display / SF-like), tight tracking. White on dark, white or deep plum (#5B0F5E→
  #3A0E4A) on the lilac fog. Text is centred.
- **Music:** 120 BPM (beats every 0.5 s from 0.16 s, downbeats every 2 s), -12.1 LUFS. Energy map:
  - 0–1.5 s: a soft, airy intro (−35 to −42 dB, bright, no bass);
  - 1.5–5.5 s: a mid build (−25 dB);
  - **5.5 s: the drop**, landing exactly on "Dozens" (−10 dB, kick every beat, sub on the off-beats);
  - **16.75 s: the high end falls away** on the cut to the logo; a low-passed bass groove (centroid ~500 Hz) plays out
    to 20.4 s.
  - Picture changes sit on the 8th/16th grid (hits every 0.125 s).
- **Camera:** it moves only in the dense middle (2–10 s). Pushes (×1.4 per 0.5 s), pulls (×0.7), pans up to 2000 px
  per 0.5 s (the whip at 3.5 s), and a slight roll (±1–5°) on the people section. 10.0–16.8 s it is locked: there, only the
  type and the blob move.

## Beat by beat (frame numbers at 24 fps)

### 1. Hook: "Introducing Krea Motion" (f0–f37, 0–1.54 s)
- f0–f3: black. f2: a tiny "Intro" flickers in.
- f4: the first letters appear as **two layers**: a sharp white letter and a large ghost copy in outline (thin white
  stroke, blurred, halftoned), offset to the left. The word types itself letter by letter ("K", "Kr", "Krea",
  "Krea Mo"…), about 1 letter every 2 frames. The outline ghost grows bigger and drifts left behind it, giving each
  letter a trail of its outline.
- At the same time, **thick glossy brush strokes** (rounded tubes, gradient white→pink→violet→blue, halftoned) draw
  themselves in from the edges: a diagonal one top-left, a long curve along the bottom, a hook on the right.
  They grow on writing-on paths, never fade.
- "Introducing" sits small above the title (label size), also typed.
- f18–f30: the camera pushes in slowly (×1.4 over 0.5 s); the strokes keep drawing; a second stroke loops over the
  first top-left.
- f31–f35: a **green→blue stroke draws down straight through the "o"** of Motion: the strokes start to touch the
  type.
- f36–f37: **push-through**: the camera dives into the title, so "a Mo" fills the frame as giant white letters, with
  the outline ghost of "M" behind.

### 2. Dive through the letter into the product (f38–f47, 1.58–1.96 s)
- f38–f40: we are inside the counter of the **"a"**: its white stroke frames the shot, and through its hole we see
  the next scene (a blurred silhouette photo, a pink stroke end). **The letter is the portal.**
- f41–f42: pull back: the next scene is a stack of floating cards in depth on black: a silhouette portrait card, a
  white card with a ring of coloured objects, a blue chat bubble, small chat cards, all at different focus.
- f43–f47: the white card rushes to camera and fills the frame (zoom ×1.4 per 0.5 s).

### 3. Object swarm (f47–f62, 1.96–2.58 s)
- A white field scattered with dozens of small generated objects (a blue hand, a lime chair, a pink umbrella figure,
  palms, birds, vases, silhouettes), each with depth blur by its distance.
- The swarm slides left/up past the camera (pan −440 px, pull ×0.7) while objects drift at different speeds:
  parallax, not a flat slide.

### 4. Chat thread (f60–f92, 2.5–3.83 s)
- The chat bubbles enter from the right (blue sent bubbles, grey received ones in maroon text): "hey are you free
  tonight", "yeah what's up", "wanna grab dinner?", "that new thai place on 5th finally opened", "ooh i've been
  wanting to go", "7:30?". The thread builds bubble by bubble, about one every 2–4 frames.
- The camera pushes in (×1.47) until the bubbles are caption size, then **whips left** (f86–f92, ~2000 px in 0.5 s):
  the thread slides out of frame and black cards with white photo windows slide in.

### 5. People in stepped frames (f92–f135, 3.83–5.62 s)
- White rounded photo windows on black, each holding one **silhouette** (a hat in profile, a hooded man walking, a
  woman with a ponytail, a man in a long coat, a profile looking up, a woman standing, a man sitting, a woman in
  profile).
- Each window leaves a **staircase trail**: echoes of its edge stepped in pixels, sweeping in an arc. The photo inside
  swaps every **4 frames (6 per second)** on the eighth notes.
- A small grey pill "perfect" sits top-left (f103–f116): a chat-reaction label pinned to the montage.
- The window shrinks and slides up and right with a slight roll; f130–f135 it exits top-right, getting smaller.

### 6. "Dozens Of Presets" (f133–f168, 5.54–7.0 s), on the drop
- On black with a soft purple vignette, the words type in one by one, each **letter rising from below with a blur
  and a small wobble** (the baseline is uneven until each letter settles): "Do", "Dozen", "Dozens Of Pr", "…Presets".
- It is centred, then slowly creeps smaller (scale 1.0 → 0.85 over 1 s), the vignette breathing.
- f165–f168: a big white blurred card rises from the bottom in the foreground, and the title shrinks to a label above
  it.

### 7. Preset cards in depth (f168–f240, 7.0–10.0 s)
- A cascade of real outputs in depth: a CCTV-style grey photo with tracking boxes, a dark dashboard card with
  colour bars ("Which shape is winning the week?", 90 %, 79 %, "03"), a white card with red letters falling. Each
  sits at a different depth and focus; the foreground cards are huge and blurred.
- The camera pans left and right (±300–450 px per 0.5 s) and slowly pushes, while the cards slide across each other.
- Inside the dashboard card **the content keeps animating**: the bars grow, the percentages roll, "03" flips to "04"
  (f209).
- f216–f235: the focus moves to the letter card: a **swirl of red and black serif letters** orbiting into a ring.
- f236–f240: the letter card lifts up and out while a white blurred card covers the bottom: the letters fly off
  top-right.

### 8. Search (f240–f264, 10.0–11.0 s)
- White ground. A blurred white search **dot** with a magnifier appears and stretches into a pill (f246–f250), then
  into a full-width search field.
- "Search AI models" types one word chunk at a time ("S", "Search", "Search AI mo", "Search AI models"), with a blue
  glowing line under/over the field (focus ring).
- f258–f264: the camera dives towards the field; it pushes left out of frame.

### 9. "Powered by Fable 5.2" (f265–f316, 11.0–13.2 s)
- The lilac fog appears on the white ground. A **typed line with a caret** "|" builds at small size in plum: "P",
  "Po", "Powe", "Power", "Powered"… and **grows as it types**, from label size to display size (scale ~×3 over 1 s),
  so the line widens as each character lands.
- At "Powered by Fable 5.2|" it is so big that it spills past the left edge (f291–f296). Then it **shrinks back**
  (f297–f305) to a medium size.
- f306–f312: **a thin white line draws out of the caret** to the right, and the text **deletes backwards**
  ("…Fable 5.2" → "Fabl" → "by" → "were") as the camera slides left: the line pulls the sentence away.

### 10. "Available in [logo]" (f313–f353, 13.0–14.7 s)
- The white line ends in **an S-curve that writes "Ava…" in white**: the line becomes the next sentence (a carrier).
  "Available" types in white, slightly blurred, with letters rising.
- An app icon pops in after it and **swaps on every beat** (~6 frames): ChatGPT logo, Claude asterisk (orange tile), a
  terminal ">" tile (blue/red chromatic edge), xAI. Then it loops again: ChatGPT, Claude, terminal, xAI.
- Each icon swap nudges the line sideways so the group stays centred (the line + icon re-centres as one group).

### 11. "Available Everywhere" → "Using Krea MCP" (f349–f402, 14.5–16.75 s)
- f349: hard swap of the end word: "Available Everywhere", white, centred. It drifts slowly left and down (about
  80 px over 1 s), soft and breathing.
- f375: hard swap to "Using Krea MCP", same position and size, keeps drifting left.

### 12. Logo (f403–f430, 16.79–17.9 s), then black to 20.4 s
- Hard cut to black on the music's filter drop: the Krea mark (white, small, ~3 % of the frame) centred. It holds for
  1.1 s with no motion, then cuts to black. The last 2.5 s are black with only the bass outro.

## What makes it work (devices to take)
1. **Twos + halftone + staircase trails:** a deliberately "printed, stepped" texture over smooth motion. It reads
   hand-made and premium, not digital-smooth.
2. **The letter is the portal:** the camera dives through the counter of a letter in the title into the product.
3. **Typed lines that grow as they type**, then shrink, then are **pulled away by a line drawn out of the caret**,
   and **that line writes the next sentence**. The caret is the carrier between three sentences.
4. **Icon swap on every beat inside a fixed sentence** ("Available in [logo]"), re-centring the group each time.
5. **Outputs in depth with live content:** real preset outputs as cards at different focus planes, with the content
   inside each still animating (bars growing, numbers rolling).
6. **Brush strokes that draw themselves and then touch the type** (a stroke draws through the "o").
7. **Two worlds, one cut:** dark and dense for the product, white and calm with one lilac fog for the claims; the
   camera moves in the dark half and locks in the white half.
8. **The drop lands on the first claim word** ("Dozens", 5.5 s), and the music thins out exactly on the logo cut.

## Notes against our house rules
- Its type and UI planes are flat to the lens (fits our flat camera), but it rolls slightly in the people section.
- It uses hard cuts on the claims (Everywhere → MCP, and the logo); our rules allow two or three.
- Text sometimes enters by blur+rise and sometimes is just typed: no pure fades anywhere.

## Focus and easing (measured, second pass)
Sharpness = Laplacian variance per drawn frame, whole frame and left/right halves (960×540).

### Scenes change through focus, not cuts
- **Defocus out, then refocus in.** 6.67→7.0 s the whole "Dozens Of Presets" frame melts out of focus (sharpness
  147 → 120 → 77 → 38 → 15, about 0.35 s, eased in). The next scene arrives already blurred and resolves.
  9.9→10.33 s the same: the card scene melts to zero (1076 → 925 → 620 → 320 → 98 → 14 → 0), and the search dot
  rises out of a soft white blur. It reads as one continuous lens, never a cut and never a crossfade.
- **Rack focus inside a scene.** At 7.08 s the left card (CCTV) is sharp (580) and the right one soft (15). Over about
  0.9 s the focus pulls right (15 → 68 → 320 → 445 → 732 → 892 by 8.0 s) on an ease-in-out. At 8.17–8.5 s the right
  card goes soft again (890 → 239) while the left holds; it returns at 8.67–9.0 s. 9.08–9.5 s the focus lands on the
  letter card (721 → 1329 → 1615). The eye is led from card to card by the focus plane, while the camera pans.
- **The portal shots too:** at 1.58 s the left half is sharp (200) and the right blurred (20); by 1.83 s it swaps (93 / 220).
  "Dozens" at 5.5–5.83 s comes up out of blur (left 1 → 47 → 121 → 228).

### The ease (camera speed per drawn frame, px at 1080p)
- **Exponential ease-in-out**, our camMove shape. Example pan 8.7–9.5 s: 42, 62, 96, 163, **176**, 105, 70, 48, 36,
  26. It rises about ×1.5 per drawn frame and falls about ×0.65, so tau ≈ 0.19 s on both sides.
- **Whip** 3.46–4.3 s: 140, 276, **522**, 514, 305, 261, 202, 121, 58, 30: a sharp peak and a longer tail out (the
  landing takes about twice as long as the take-off).
- **Push into the drop** 5.29–6.1 s: 103, 122, **392**, 250, 103, 77, 31, 23, 13, 9, 5: a hit on the beat, then a long
  glide to nearly still.
- **Ease-in into a transition:** during the 6.0–6.8 s "hold" the zoom keeps accelerating (−0.5, −0.8, −1.3, −2.0,
  −3.3, −6.4 % per drawn frame, about ×1.6 each), and it ends in a −31 % pull at 6.96 s exactly as the defocus
  bottoms out. The camera speeds up into the blur and the next scene takes over that speed.
- **Moves overlap:** between 2 and 10 s the speed never reaches zero; each move starts before the last one has
  settled. Only the white claims half (10–16.8 s) is locked.
