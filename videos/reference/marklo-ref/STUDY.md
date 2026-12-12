# Marklo launch film: frame-by-frame study

Source: `ref.mp4` (1138x640, 30 fps, 1553 frames, 51.77 s, stereo audio). Studied at 1 fps (sheets/overview_1fps.jpg), 4 fps (sheets/quarter_*.jpg), 30 fps (27 strips in f/, every frame numbered with ms), and in a separate light pass (light/: per-frame light in light_per_frame.json plus 12 crops). Camera from camflow.json, beats from librosa, voice and music split with demucs.

Product: Marklo, an AI marketing teammate for e-commerce brands (brief, campaign, calendar, dashboards, integrations).
Look in one line: **an editorial magazine spread that comes alive**. Warm off-white paper and chocolate-brown rooms, a thin serif for the voice of the film and a grotesque sans for product words, and every image, card and word arriving in **pastel (lavender, pink, mint, butter, sky)** before it **develops into its true colour**.

## 1. Timeline (beginning to end)

| t (s) | What happens |
|---|---|
| 0.0–3.4 | Warm off-white paper ground; soft blurred pastel blobs (grey-teal top, butter yellow bottom left, pink right) drift. Thin serif question builds word by word: each word drops in from above, pale lavender-blue, then settles and darkens to ink. Some letters flicker italic ↔ roman ("planning", "calendar"). A pink hand-drawn squiggle draws under "spreadsheet?". A ring of tiny white dots and blurred pastel photo patches drift around the text. At 3.2 s the words scatter apart and fade to lavender. |
| 3.43 | **Hard cut** (on an onset, 17 ms) to a chocolate-brown room ruled with thin hairline guides. White rectangles assemble into real web and Instagram UI cards; their images arrive as pastel lavender/pink duotones and develop into photos. "Performance data scattered" with a squiggle. |
| 5.37 | **Hard cut** to white. The sans word "across" arrives lavender then darkens; real app logos (Shopify, Klaviyo, Meta, Google) pop in one by one, overlapping. "or a ton of other apps." The line then backspaces. |
| 9.4–10.3 | Grid cells fill with pastel duotone photo tiles (mosaic reveal) that converge into one photo; the photo develops from lavender to natural in about 0.2 s and sits inset in a brown frame. "But what if one tool showed you everything" types in serif, the upcoming words as pale green ghosts. |
| 11.97 | **Hard cut** to a new photo. The photo card shrinks and slides left to reveal "in one place?" with a tiny superscript "in" and a pink dash. |
| 13.4–14.1 | Pixel-grid dissolve: the brown room and photo break into tiles that turn white, revealing "Introducing". |
| 14.1–16.4 | "Introducing" is backspaced by the pastel logo mark; "Marklo" types in the sans face while the mark assembles from pastel bars and turns black. Logo hold. |
| 16.5–20.0 | Cards enter as soft pink blurred ghost rectangles that sharpen into real UI cards ("New product launch" calendar card). Pull-out to the full calendar; an arrow cursor moves; push into the calendar; the cursor clicks $9.9k. |
| 20.2–21.7 | Pixel-grid wipe of pastel duotone tiles, then a tall photo panel with dashboard cards; counters tick ($83 → $8,052). "Instantly" flanked by pastel dots (blue, yellow, pink, green). |
| 21.73 | **Hard cut** (4 ms from an onset, 27 ms from a beat) to a photo of a woman. The prompt pill bends in as a curved white arc that straightens, then types "Create a campaign for our new launch." Pastel rectangles fly past. |
| 22.53 | **Hard cut** to a macro of the send button; a hand cursor clicks. The button tints from black to a pink-to-butter gradient, tilts, flies and becomes an up-arrow tile: the carrier into the next room. |
| 23.93 | **Hard cut** to white. "Campaign Brief" in pastel gradient text with 4 black corner dots that expand outward like selection handles; the text darkens into the heading; fields appear; values type in pastel then darken. Products & Collections list (real UI). Click "Generate Campaign" (button lightens on press); an extreme push into the brief. |
| 28.43 | **Hard cut** (32 ms from beat and onset) to brown. "into a cross-channel campaign." word by word in serif. The brief card arrives pink-tinted and desaturates to white; companion cards enter as pastel slabs (mint, butter, sky) that become white cards whose images develop from duotone. |
| 30.73 | **Hard cut** to white dashboard macros: MTD Revenue gauge counting $41 → $9,592, Customer Breakdown, Revenue Trend climbing. |
| 32.87 | **Hard cut** to dashboard cards over a top-down photo (orange chair) with counters. |
| 34.2–37.6 | UI cards tint pastel (mint, sky, pink) and break into grid tiles, revealing "Execute like bigger brands" (pink ghost words that gather). An inline glyph of 3 pastel gradient squares sits between the words. Words exit; the glyph splits into squares and dots; the squares become photos and land inside UI cards (duotone develop). |
| 38.13 | **Hard cut**: the brown room slides in on the right half. Serif "Assign tasks / Set due date / Track progress", each looped by a cream hand-drawn lasso. |
| 39.33 | **Hard cut** to the pastel blob room again (bookend of the opening). "A teammate for all your busywork." types; a row of 4 pastel arrows runs right while the sentence slides out left; the arrows stretch into a thin line ending in a pale-blue logo node. |
| 43.6–46.4 | Integrations list (Shopify, Klaviyo, Instagram, Triple Whale, Attentive, Canva, Figma, Slack, Claude, Google Drive, Meta…) scrolls as a vertical wheel, linked to the node by a line; the centre row is white and bold, the rest faded. A dot-matrix block sits under the node. |
| 46.43–49.5 | Logo build: pastel mark bars, "Marklo" types letter by letter (46.6–47.0), the mark turns black. Hold. |
| 49.53–51.77 | **Hard cut** to black until the end. |

## 2. Cuts

12 hard cuts: 3.43, 5.37, 11.97, 21.73, 22.53, 23.93, 28.43, 30.73, 32.87, 38.13, 39.33, 49.53 (scene detect at 0.3, `-hide_banner`). Every cut except the last sits on a music onset (4–40 ms, the two lasso cuts 90–97 ms). Only 4 sit within 80 ms of a tracked beat: **cuts follow the music's attacks, not the beat grid**. Most other scene changes are not cuts: pixel-tile dissolves (9.4, 13.4, 20.2, 34.2), a card that shrinks to reveal type (12.0), a button that becomes the carrier (22.5–23.9), arrows that become a line (39–43).

## 3. Light and colour (separate pass)

Per frame: mean light L, share of coloured pixels, white share, dominant hue, quadrant light (light/light_per_frame.json). Crops in light/.

1. **Three grounds only.** Paper off-white (L 0.94–0.95, rgb 0.95/0.95/0.94, a warm 30° cast, saturation 0.02), chocolate brown (L 0.28–0.50, hue 23–30°, constant), and black for the end. Nothing else ever fills the frame.
2. **The ground never glows.** White rooms measure 97–100% white pixels and zero coloured pixels for whole seconds (14–17, 35–36.4, 41.5–49.5). All colour lives in objects.
3. **Opening paper light is drifting pastel blobs.** Over 0–3.4 s white share falls from 1.00 to 0.76 as the blobs bloom in; their colour centroid wanders (172,155 → 139,128 on a 320x180 map) and peak saturation rises from 0.08 to 0.25. The blobs are soft, defocused, never hard-edged. (01_blob_ground.)
4. **Brown room light is constant and warm.** Hue holds 27–30° with saturation 0.23–0.25 for every brown scene (3.4–5.4, 10.3–12, 28.6–30.5). The light in brown rooms comes only from the white cards and photos sitting in it (quadrant light jumps 0.20 → 0.54 where a card lands). (02_brown_room.)
5. **Everything arrives cool and develops warm (the signature).** New photos first appear as lavender/pink duotones (dominant hue 216–224°), then develop to the photo's natural warm hue (25–32°) in 0.2–0.4 s: 9.7–10.3 s (h 224 → 29), 20.3–20.7 s (h 220 → 26), 28.4–28.6 s (h 217 → 30). (03_duotone_develop: frames 288–312.)
6. **Mosaic before develop.** Before a photo develops, the grid cells fill with tiles of several different pastel images; the tiles merge into one image, then it develops. Coloured share 0.03 → 0.14 → 0.32 over 9.5–10.3 s.
7. **Type develops too.** Words arrive pale lavender (serif) or pastel gradient (Campaign Brief) and darken to ink as they settle; values in forms type in pastel then darken; upcoming words wait as pale green ghosts. (07_pastel_heading_darkens.)
8. **Cards develop.** Cards first show as soft blurred pink ghost rectangles that sharpen into the real UI (05_ghost_card_sharpen); the campaign brief arrives pink-tinted and desaturates to white (08_pink_card_desaturates); companion cards come as mint, butter and sky slabs that turn white.
9. **Colour leaves by dissolving into white tiles.** Pixel-grid dissolves at 13.4–14.0 and 34.4–34.8 s take coloured share from 0.51–0.18 to 0.00 in about 0.4 s (04_pixel_dissolve). Light goes up in a mosaic, never a fade.
10. **One gradient object.** The send button is the only object that carries a full gradient (pink → butter); it becomes the carrier into the brief room (06_gradient_button). The logo mark and the inline glyph are the other pastel-gradient objects (09_glyph_squares, 12_logo_build).
11. **Hand-drawn light marks.** Pink squiggle under the question, pink dash, cream lassos on brown (10_lasso_brown): the only drawn strokes, always in an accent pastel or cream.
12. **Hairline guides.** Brown rooms carry thin light layout lines (like a magazine grid) across the frame; they never animate, they set the "editorial" tone.
13. **Logo light.** The mark assembles from pastel bars and only turns black when the word finishes typing: the last develop of the film (12_logo_build).
14. **Palette.** Paper #F3F1EE, brown ~#3F332C (cards in it lift to ~#7F6F62 average), ink near-black, pastels: lavender-blue ~#B9C4F0, pink ~#F2C6DE, mint ~#CFE8D6, butter ~#F2E6A8, sky ~#BFD9F2. No saturated colour anywhere except inside real photos.

## 4. Devices (M1–M23)

- **M1 Drop-and-develop word.** Each serif word drops a few px from above, arriving pale lavender, and darkens to ink as it lands.
- **M2 Italic flicker.** Single letters flip italic ↔ roman for a few frames while a word builds.
- **M3 Hand-drawn underline.** A pink squiggle or dash draws under the key word.
- **M4 Paper blobs.** Defocused pastel blobs drift on the paper ground; tiny white dots ring the type.
- **M5 Scatter exit.** The sentence's words drift apart and turn lavender before the cut.
- **M6 Rectangle-to-UI assembly.** Plain white rectangles land, then fill in as the real UI card.
- **M7 Duotone develop.** Every photo arrives lavender/pink duotone and develops to natural colour in 0.2–0.4 s.
- **M8 Logo pile.** Real partner logos pop in one by one, overlapping, then the line backspaces them away.
- **M9 Mosaic reveal.** Grid cells fill with pastel tiles of different images that merge into one photo.
- **M10 Ghost words.** The rest of the sentence waits as pale ghost words that ink in as they are "typed".
- **M11 Card shrinks to reveal type.** A full-frame photo shrinks into a card and slides aside to make room for the next words (superscript word plus pink dash).
- **M12 Pixel dissolve.** The scene breaks into grid tiles that flip to white, revealing the next words.
- **M13 Backspace by logo.** The logo mark backspaces the previous word, then the name types beside it while the mark develops from pastel bars to black.
- **M14 Ghost card sharpen.** Cards enter as blurred pink ghosts and sharpen into real UI.
- **M15 Bending prompt pill.** The input pill arrives as a curved arc that straightens, then the prompt types.
- **M16 Button becomes carrier.** A macro click; the button tints to a gradient, tilts, flies and becomes the arrow tile of the next scene.
- **M17 Selection-handle heading.** Pastel gradient heading with four black corner dots that expand outward, then it darkens into the real heading.
- **M18 Tinted slabs to cards.** Pastel slabs (pink, mint, butter, sky) desaturate into white cards; their images develop.
- **M19 Inline glyph that splits.** A three-square pastel glyph sits inside the sentence; when the words leave, it splits into squares that become photos landing in UI.
- **M20 Lasso list.** Short serif commands each looped by a hand-drawn cream lasso on brown.
- **M21 Arrows to node.** A run of pastel arrows streams right, stretches into a line that ends in the logo node.
- **M22 Wheel carousel.** The integrations list rolls like a wheel; the centre row is white and bold, the others fade off; a line ties it to the node.
- **M23 Counters on everything.** Every number counts up (dashboard $41 → $9,592, $83 → $8,052).

## 5. Camera

camflow: 47% of frames still. Moves are short and decisive: pull-outs to reveal (16–20 s calendar, 0.79–0.84 scale per 2 s), extreme push-ins to end a scene (26–28 s brief, ×1.42 then cut), big lateral pans while lists and sentences slide (38–41 s, −942 and −1227 px per 2 s), and vertical travel for the carousel (44 s). No roll, no perspective tilt on type. Like Vale and jusk, it holds when the type speaks and moves when the scene changes.

## 6. Pace and sound

- 51.8 s, 12 cuts plus about 9 non-cut transitions: a new event every 2.2 s on average; nothing holds still longer than the logo hold (16.4 and 47–49.5 s).
- Music ~117 BPM, light and airy, low under the voice. The **voiceover leads**: demucs puts the voice at −21.5 dB against the music at −22.3 dB, with voice active in 73% of quarter-seconds. For 0–14 s the music sits ~6 dB under the voice (−25/−26 vs −19/−20); after the logo it rises to sit level with it.
- The voice stops only for the integrations wheel (44–45 s) and the end card; the music carries those.
- The type on screen is the voiceover's own words, typed in step with it (the screen-in-screen "voice-led captions" grammar, in editorial serif).
- No audible SFX layer was isolated in no_vocals beyond the music. (Under house rule, none would be taken anyway.)

## 7. Differences from the house rules

- 12 hard cuts (house: 2–3 big beats). They are hidden on onsets and between rooms of the same set, but they are cuts.
- Opacity-like develops (duotone → colour, pastel → ink) are colour changes, not fades: allowed under our rules because geometry also moves (drop, sharpen, mosaic).
- Pixel dissolves are grid-stepped, not glitchy; acceptable as a motivated tile reveal, but must never look like a glitch.
- The film is one world (paper, brown, black) but uses framed panels (the brown room slides in as a half-frame at 38.1 s); borderless-space would turn that into a colour flood.

## 8. What Marklo adds beyond Gains, Grainient, Vale and jusk

1. Colour as a developing process: the cool-to-warm duotone develop is applied to photos, type, cards and the logo alike (one rule for everything).
2. Editorial paper language: serif voice, hairline guides, hand-drawn squiggles and lassos.
3. Mosaic and pixel-tile transitions as the main scene-change device.
4. A UI object (the send button) as the gradient carrier.
5. The opening paper-blob room returns as the closing room: a bookend.

## Type, frame by frame (second pass, measured at 30 fps on the 1138×640 source)
- **Colours (sampled):** paper #f6f2f0; ink is warm near-black #2c2826 (never blue-black); brown room #40332a.
  The pale arrival tint follows the room: slate-lavender (~#8f98c2) in the opening, pink (~#d8c0d8) in "Execute like
  bigger brands", sage grey-green (~#a9ada9) in "A teammate…", pink then cream on brown. Hand-drawn dash: pink #d68fb4.
- **Word arrival:** the word appears whole (no fade, no grow), off its slot: raised like a superscript or dropped below
  the baseline by ~.35–.5 em, with an extra ~.2 em gap. It holds 3–5 frames, snaps onto the baseline in ~2 frames, then
  inks over ~4–6 frames. ("teammate" f1184 → landed f1188; "for" f1189 → f1193; "all" f1194 → f1197.)
- **Centring:** the line re-centres in a 1–2 frame snap the frame a word appears; it never glides.
- **Ghost clouds:** in "Execute like bigger brands" the coming words wait as pale pink words scattered above and below
  the line, then snap in one at a time (34.6–35.5 s). An inline glyph (three gradient squares) then pushes "bigger" and
  "brands" apart, and the words leave sideways while the glyph stays.
- **Italic flicker:** alternate letters inside a word turn italic for ~1 s after arrival, then return to roman.
- **The hand-drawn dash:** a cursive loop-run (like "ʍʍʍ"), slanted up to the right with a lead-in and a flat tail,
  ~2 px at 640 high, drawn left to right in ~10 frames (0.33 s). It sits below and right of the key word and stays
  through the exit.
- **Exit (f94–102, 0.27 s, then a hard cut):** (1) the gaps between words open ~.3 em (f94); (2) some words turn pale
  and fly off up, down or sideways, accelerating (f95–100); (3) others slip half a line, so a word from row 2 rises into
  row 1's space and vice versa: the words jam and interlock; (4) small blurred pastel slivers (vertical, ~.15 em wide)
  open in the gaps (f100–102). No word fades: they leave by moving and turning pale. A hard cut follows.
- **Brown room micro-life:** 10–25 px pastel confetti rectangles (cream, pink, lavender, butter) that hold, then jump to
  a new spot on steps; hairline crop guides near the edges.
- **End:** integrations list scrolls in tiny UI; the logo types letter by letter, tiny and centred, holds ~2.5 s, then
  hard cut to black for ~1.7 s.

## Mosaic, re-measured (9.3–10.3 s, frame by frame)
- One photo (the woman at the desk) cut into big square tiles (~130 px in 1138 wide = 219 px at 1920), aligned to a
  centred grid; thin light hairlines between tiles.
- Each tile is the same photo in a pale soft tritone: darks sage-slate (181,199,204), mids blue (177,203,239), lights
  pink (232,204,234); brightness squeezed to 175–235; slightly soft. Neighbouring tiles share values: no hard edges.
- Tiles land in random order over ~0.5 s, some as flat pastel blocks for a frame first; the "across [logos] or" line
  stays until it is covered.
- Full grid at ~10.05 s: the photo holds in the tritone (inset with a slate margin that turns brown), then develops to
  true colour by ~10.3 s; ghost text "But what if one tool" inks over it.
