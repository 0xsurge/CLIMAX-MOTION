# Grainient v2 launch film: frame-by-frame study

Source: `ref.mp4` (user upload). 1138x640, 30 fps, 2318 frames, 77.27 s. The last 2.3 s are black. Music only: no voiceover, and all words are on screen.

## How this was studied
- `sheets/overview_1fps.jpg`: one frame per second.
- `sheets/quarter_*.jpg`: 16 sheets at 4 fps, i.e. every quarter second.
- `f/a*.jpg`: 28 strips at 30 fps, every frame of every transition and typing beat, each frame stamped with its number and time.
- `light/`: the light and colour pass.
  - `light_per_frame.json` holds, for all 2318 frames: mean brightness, top-band and bottom-band glow, centre glow, coloured-pixel share and the dominant hue of the frame, top band and bottom band.
  - Crops: `open_rainbow`, `flood`, `aurora_pour`, `aurora_pour2`, `orb_portal`, `tint_sweep`, `ring_flicker`, `room_tints`.
- `camflow.json`: camera motion per frame (camflow.py).
- Beat grid from librosa.

## The film in one line
Black room. Words type in white with a gradient caught in their newest letters. Under them, a gradient "aurora" pours in from the frame edge. Each idea gets its own room colour and the story jumps between rooms on the beat. One gradient carrier (wave → logo badge → orb → portal → ring → badge) keeps coming back.

## Timeline (second by second)
| t (s) | What happens |
|---|---|
| 0.0–1.2 | "Meet the next generation of" types at about 1–2 chars per frame. The newest ~8 letters are lit pink → yellow → cyan, and white behind them. The thin caret blinks, then vanishes. A magenta/cyan wave sits at the bottom. |
| 1.15–2.5 | The bottom wave rises and floods the whole frame. Colour bands scroll up: cyan → magenta → white → yellow → cyan, about 0.35 s per band. The text dims and sinks into the colour. |
| 2.5–3.4 | Giant white "Grainient" with a soft glow. It strobes in: frame 72 on, 74 off, 75 on. ✦ sparkles twinkle at its corners. |
| 3.47–3.8 | The letters roll vertically from "Grainient" to "Gradients". The shared prefix "Gra" stays put; the rest roll over ~10 frames, staggered per letter. |
| 4.27–4.47 | The full-frame scene shrinks into a tile in 6 frames. "where [Gradients] evolve" sits around it on a grid of thin lines. |
| 5.5–8.75 | The grid tilts away as a plane. The real Grainient website rises from below in perspective and scrolls. Collection cards reveal one by one. Then it tilts out to black. |
| 9.0–10.5 | "Introducing" types with coloured letters, then exits by blinking: on 309–310, off 311–312, on 313–315, gone at 316. |
| 10.5–11.4 | The logo draws as one white stroke in ~0.4 s and fills white. A green aurora rises behind it. |
| 11.4–12.8 | The ground behind the fixed logo hard-cuts every 0.33–0.63 s: green aurora → orange-red (f342) → blue (f354) → lime (f364) → teal (f383). |
| 12.97–13.6 | The logo dims, then flips like a coin (crescent → full) into the lime glossy badge (frames 390–394). It scales down from 1.0 to ~0.7 over 0.6 s with a soft lime halo. The ground goes black. |
| 13.7–15.8 | "Grainient" types to the right of the badge at about 1 char per frame (411–421). The lockup recentres as it grows; the wordmark keeps a faint white glow. "v2" types in gradient colour, then turns white. |
| 15.83–19.1 | Blue wave at the bottom. "what started as a" holds, cuts out (f505), and 10 frames of empty wave follow. "library of gradients" cuts in (f515). Gradient cards fly in from the edges in 3D depth, one every 2–4 frames. |
| 19.17–21.8 | One hard cut (f575): the cards are now an elliptical ring that slowly rotates. "& AI-generated backgrounds" appears word by word, each word dim then bright (~6 frames per word). |
| 21.83–25.1 | Cut to black with a green-cyan mountain wave. "Became a go-to resource" types with a soft-edged reveal: the last ~4 letters are partly transparent, a moving gradient edge. The exit is a soft left-to-right erase (f686+). The first letters flash pink as the erase reaches them. Then "For designers worldwide." with gradient tiles popping at the edges. |
| 25.17–26.8 | "Trusted by 5000+ paid creators" over the blue wave. It holds, scaling down slightly (~0.3% per frame). |
| 26.87–27.6 | Cut (f806) to a full pastel cyan/lilac/pink gradient. "But" is big, then steps down in size over 3 frames (806→813) and holds. |
| 27.6–28.8 | Hard cut (f828) to nested frames: an orange "Static design" card inside a navy-to-cyan frame, all on the pastel ground. |
| 28.87–30.0 | At f866 inner and outer swap: the inner card is now black with red glows ("was just the beginning") and orange becomes the frame. The whole nest slowly scales up. |
| 30.1–33.4 | Green aurora at the top and bottom. "Meet the" turns into a text scramble (930–966): letters split, glyphs swap to `( ) < > ■`, and a block cursor jumps around. It resolves to "Real-time gradient shader" in ~1.2 s. Then a dot between "Real-time" and "gradient" grows (974–990) into a glossy green orb that pushes the words apart. |
| 33.43–37.9 | Cut: we are inside the orb. A huge circle edge falls away (f1003), crosshair lines draw out from a centre dot, and a node grid builds. A shader tile grows from the crosshair with selection handles, then a "Try Grainient Shader" pill. Tiles fan into a diagonal 3D stack; a cursor. |
| 38.2–41.1 | Under the green aurora: "Create" in gradient-filled glowing text. Vertical word rolls (~8 frames each): Create → Adjust → Transform. The old word rolls up and out through the top; the new word rolls up from the bottom. |
| 41.2–43.7 | Black. "From" types, holds 0.33 s, then backspaces (1 char per 2–3 frames). The caret holds alone for 0.27 s. "static... to alive." then bursts in at ~2.4 chars per frame, in a gradient. The caret grows into a blue-cyan gradient bar and the bar becomes a wipe line that erases the text (1305–1316). |
| 43.75–46.9 | Before/after slider. A white vertical line sweeps back and forth. Left of it: dull grey with an orange swoosh. Right of it: a bright blue-cyan bar with glow. |
| 46.93–48.8 | Red light from the top and bottom. "Animated gradient backgrounds" appears word by word. At 48.25 an orb opens between the words: a white-blue dot grows over 10 frames. |
| 48.87–51.1 | The orb becomes a circle portal that fills the frame (light blue/pink gradient, f1466 → full at f1470). Gradient cards and a glass prompt box typing "Make me animated gradient backgrounds". |
| 51.13–54.4 | Pull back to a field of floating cards and prompt boxes in depth, with several cursors. |
| 54.47–56.7 | Cut to a full gradient with the real Tint slider UI. The cursor drags the slider and the hue of the whole world shifts live. |
| 56.75–58.0 | A card with selection handles. Prompt: "Craft this gradient into three better versions with cinematic motion". |
| 58.07–60.9 | Carousel of three cards ("AI-generated worlds", "Grainy gradient", "Smooth Blends") sliding left over a red floor light. |
| 60.97–62.4 | "Built for your next design projects" revealed word by word, dim to bright, over a red floor glow. |
| 62.5–65.4 | Testimonial wall: columns scroll up at different speeds, then dim to black (1962–1964). |
| 65.5–68.7 | Black. Two-tone gradient dots drift in. "This isn't just a collection anymore" types with a soft gradient edge. Old text is erased while "It's a system" types. The dots converge into a circle around the words. |
| 68.75–69.7 | The dots stretch into arcs and close into a gradient ring (pink/yellow/blue). "system" is backspaced and "toolset" typed inside the ring. |
| 69.75–71.7 | The ring duplicates into concentric rings that expand past the camera. "A new way to design.." swaps in small. |
| 71.75–72.0 | Everything shrinks back to the ring at centre (radius 124 → 18 px in 0.3 s), and the ring becomes the lime logo badge (f2159). |
| 72.0–73.5 | The badge settles. "Grainient" types to the LEFT of it; its first letter flashes pink. |
| 73.5–74.5 | The badge drops away below the frame while "v2" rises from below with blur, in gradient colour turning white. |
| 74.5–75.0 | "Grainient v2" blinks out: off 2236–37, on 2238–39, off 2240–42, on 2243, then black. |
| 75.0–77.3 | Black tail. |

## Light and gradient (the separate light pass)
1. **Light lives in the type.** Typed letters are not white when they arrive.
   - The newest 6–8 letters carry a gradient (pink → yellow → cyan), and the letters behind it cool to white.
   - After typing stops, the gradient spot travels along the finished line once ("next generation" pink-yellow at f16, then "ation o" at f24) and leaves it white. See `light/open_rainbow.jpg`.
   - The same happens on "Introducing", "v2", the wordmark's first letter, "static... to alive." and "It's a system". Colour = new; white = settled.
2. **The aurora pours in.** Every aurora scene (green 30.1 and 38.2, red 46.9) is lit by one soft band at the top or bottom edge. During the scene it slides in and brightens.
   - Measured on the top band in green scene 1: energy 0.096 → 0.283 (about 3x), centroid 13 → 31 px down a 160 px frame, drifting 14 px left, all in 3 s.
   - Green scene 2: 0.091 → 0.292 in 2.8 s. Red: 0.049 → 0.128.
   - Each scene starts dim and ends bright, so the light itself carries the build to the next cut (`light/aurora_pour*.jpg`).
3. **Bottom waves hold their shape; the colour moves.** The wave silhouettes barely move (centroid change under 1 px per second). The life is in the colour:
   - in the opening, bands scroll up through the wave: cyan → magenta → white → yellow → cyan, ~0.35 s each, until the flood fills the frame (`light/flood.jpg`);
   - at 21.9 the green-cyan wave brightens 0.256 → 0.346 over 1 s as the line types.
4. **Flood as transition.** The opening flood takes the frame from mean brightness 0.19 to 0.69 in ~1 s. The light swallows the text and becomes the ground of the hero word. It is the one fully bright moment of the first act.
5. **Room colour per idea.** Measured hue of the coloured light:

   | Time | Room |
   |---|---|
   | 0 | magenta/violet 265° |
   | 2 | full rainbow flood |
   | 11.5 | orange 26° |
   | 12.0 | blue 223° |
   | 12.5 | lime 80° |
   | 13–15 | black with lime badge 77° |
   | 16–17.5 | blue 222° |
   | 22–23 | green-cyan 120–140° |
   | 25.5 | blue 222° |
   | 27 | pastel 209° |
   | 28 | orange card in a navy/cyan frame |
   | 30.5–33 | green 86° |
   | 38.5–41 | green 88° |
   | 43 | cyan bar 196° |
   | 47–48.5 | red 353° |
   | 49–51 | portal blue/pink 202° |
   | 54.5–56.7 | the tint sweep |
   | 57–60.5 | red 345° |
   | 61–62 | red floor 359° |
   | 65.5–68 | black with pastel dots |
   | 69–71.5 | ring pink/peach 345–15° |
   | 72 | black with lime badge 78° |

   Blue returns three times as the "library" colour, green twice for "shader / create", red twice for "AI / built for you". The lime badge colour is always the brand anchor.
6. **The Tint slider is the light demo.** The real slider UI drives a hue rotation of the entire world (`light/tint_sweep.jpg`). Measured hue:
   - 330° → 342° from 54.5 to 55.4: a slow start;
   - 342° → 4 → 35 → 70 → 100 → 146 → 166° from 55.4 to 56.2: ~200° in 0.8 s;
   - snapping back 166° → 86 → 352 → 303° in 0.4 s.

   That is an ease-in drag, then a fast return. The slider's swatch dot always shows the current hue. The music drops to −36 / −42 dB under this scene, so the colour is the event.
7. **The ring's colour spins, then locks.** While the dots become a ring (68.8–69.4), the pink/blue/yellow lobes jump 90–150° between samples (every 0.1 s), a fast colour spin. From 69.5 the gradient freezes: pink upper-right (−29°), blue lower-left (146°), yellow at the left. It stays there through the concentric-ring expansion and the shrink (`light/ring_flicker.jpg`). Moving light = forming; still light = done.
8. **Glow only on hero objects.**
   - Big white type has a soft white bloom (Grainient, From, Create).
   - The badge has a lime halo that is strongest when it flips in and fades as it settles: centre glow 0.29 → 0.16.
   - The orb and the portal have a bright rim where the light hits the lower edge.
   - UI chrome (slider, prompt boxes, cards) has no glow.
9. **Orbs carry light into the next room.** The green orb (33) and the white-blue orb (48.3) are bright on their bottom edge, like a lens catching the aurora. Each grows from a dot between two words, and the next scene is the inside of the orb, so the light source becomes the new room (`light/orb_portal.jpg`).
10. **Dark wins.** About half the film sits under 0.15 mean brightness. Bright full-frame moments are short and placed: the flood at 2–4.4 s, "But" plus the nested frames at 27–30 s, the portal at 49–51 s, the tint sweep at 54.5–56.7 s. Dark–bright–dark keeps the eye fresh.

## Motion and devices (by category)
- **Typing.** The caret is a thin I-beam; it becomes a block cursor only in the scramble. Rates:

  | Line | Rate |
  |---|---|
  | logo wordmark | 1 char/frame |
  | "Became a go-to resource" | ~0.8 char/frame |
  | "static... to alive." | ~2.4 chars/frame (burst) |
  | "toolset" | 1 char/frame |
  | backspacing | 1 char per 1.5–3 frames |

  Holds after a line: 0.3–0.6 s. The caret blinks on holds.
- **Text enters by:** typing with a light edge, word-by-word dim → bright, strobe-on, scramble decode, vertical roll, rising from below with blur.
- **Text exits by:** backspace, soft erase wipe, 2-frame blink-out, hard cut, a caret bar that wipes, dimming into a flood.
- **Word swaps inside a fixed spot:**
  - letter roll "Grainient → Gradients" (shared prefix stays);
  - "Create → Adjust → Transform" rolls;
  - "system → toolset" backspace-and-retype;
  - "From → static... to alive."
- **Shape morphs, one carrier:**
  - wave → flood → ground;
  - logo stroke → filled logo → coin-flip → lime badge;
  - dot → orb → portal → new room (twice);
  - dots → arcs → ring → concentric rings → ring → badge;
  - caret → gradient bar → wipe line.
- **Containers:** scene → tile (shrink into the grid), nested frames that swap inner and outer, cards that fly in and then sit in a ring in one cut, the carousel, the testimonial wall.
- **Real UI:** the real website scrolled in perspective, the real Tint slider, real prompt boxes and cards, real cursors.
- **Camera** (camflow):
  - Mostly locked or a slow drift: 36% of frames move under 0.3 px, and type scenes drift 1–3 px per frame.
  - Pull-outs of 0.2–1% per frame (scene → tile at 4–6 s; the dots at 66–67 s). Push-ins of 0.1–0.3% per frame (shader at 32–35 s, the field at 52–53 s).
  - No roll; no perspective on type. Perspective only on the website plane, the card ring and the tile stack.
  - Big pans happen only when content scrolls (site, wall).
  - The scale-and-zoom spikes in the data are the cuts and the portal dives.
- **Pace:** 22 hard cuts in 61 s of content, 0.33–5 s apart. The fastest run is the ground swap at 11.4–12.8 (0.33–0.63 s). Something new happens at least every 1.5 s.

## Beat and sound
- The music is 103.4 BPM, a 0.58 s beat (the same tempo as the Gains reference). Voiceover: none.
- Cuts sit on an eighth-note grid: a median of 0.12 s from the nearest beat, and the ones ~0.25–0.27 s off land on the off-beat.
- The music drops at 54–58 s (−36 / −42 dB) under the tint demo and fades out from 69 s to the end card.
- **No sound effects are taken from this reference** (house sound rule).

## Palette and type
- **Ground:** near-black (#0b0b0b to #111).
- **Accents:** brand lime #C8F25A-ish (logo badge); aurora green; electric blue #1E4BFF-ish; magenta #D400FF; yellow #F5E400; cyan #22D8F0; pastel lilac/pink; red #E0283A.
- **Type:** one neo-grotesk sans for everything (SF Pro / Inter-like), white, sentence case. Large hero words at about 15% of frame height; statements at 3–4%. The wordmark is the brand's own geometric sans.

## Where this differs from house rules
- Hard cuts are frequent: 22, against our "2–3 big beats". The rooms change by cut on the beat. We would carry most of them with the carriers above (orb, flood, ring) and keep a few hard cuts.
- Strobe and blink on/off (the hero word in, "Introducing" out, the end card out) are close to our glitch ban. Use them sparingly or not at all.
- Word-by-word dim → bright is an opacity enter. Under our rules it needs a move (rise or blur) as well.
- The ✦ corner sparkles count as a generic particle cliché. Leave them out.
- The camera often holds still on type. Our rule wants a slow drift there.
