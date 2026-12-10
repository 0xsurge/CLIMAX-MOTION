---
name: rune-labs
description: The "Rune Labs" style, reverse-engineered frame by frame from three launch films: the Gains Network "Referrals, now self-serve" film (videos/reference/gains-ref/STUDY.md), the Grainient v2 launch (videos/reference/grainient-ref/STUDY.md) and the Vale $VALE token launch (videos/reference/vale-ref/STUDY.md). Living light: a four-lobe accent gradient that turns inside every hero object in surges, light beads that run along connector lines into numbers, clicks and arrivals that brighten the light, light that rises into shapes, and a room whose ambient tint changes with the story. One gradient carrier becomes everything (caret → button → orb → disc → pills → bar → logo). Terminal type: labels in corner-bracket tags typed by a solid block caret. Focus devices: the stepped pixel halo and the 5-frame flood flash. Line-draws-into-pill enters and exits, label-first pills, merge by sweep, a flat-to-3D snap on the beat, a rim-lit card that swings in, a highlight block stepping through real UI, the ghost-outline logo. From Grainient: letters lit by a travelling gradient as they type, auroras that pour in and brighten through a scene, a colour flood as transition, one room colour per idea, a live hue sweep driven by real UI, colour that spins while a shape forms and locks when it lands, dot → orb → portal dives into the next room, dots → ring → concentric rings → logo badge, the coin-flip badge, letter rolls and word rolls, scramble-decode, backspace retypes, the caret that becomes a bar that wipes, soft-edged typing and erase, nested frames that swap, cards that snap into a ring, a dark-bright-dark rhythm. From Vale: about 10 hard cuts hidden at the ends of carrier moves, three rooms (black, white, brand colour) flipped by physical carriers (curtain, panel wipe, dive through a bubble, card to dot, orb at the lens), matter that becomes light (coins → light dots → point → god-ray burst → token), a radar beam that lights what it touches, a liquid drop, a colour-changing pill that carries the next room's hue, sticker type for benefit words, blur-to-sharp word pops, depth-of-field dives with focus pulls, a blob that becomes the logo, brand-shape bookends, a voice-led structure. Camera: still holds while the light keeps moving, then 0.25–0.5 s bursts and zoom dives, every change on the beat. Use with /climax-launch for fintech, network, data, referral, crypto and developer products, or whenever the user names Rune Labs.
---

# /rune-labs

The user named this style after the Gains referrals study: `videos/reference/gains-ref/STUDY.md`. The user then added
the Grainient v2 study (`videos/reference/grainient-ref/STUDY.md`) and the Vale $VALE study
(`videos/reference/vale-ref/STUDY.md`). Sections marked **(G)** come from Grainient, **(V)** from Vale; everything else
comes from Gains. Every number comes from those studies (light crops in `light/`, frame strips in `f/`). It is a style chapter of /climax-launch: the formula,
the user's taste, CLAUDE.md, borderless-space, camera-style and texture-motion Part 0 (sharp text, readable holds, no
jumps) still decide everything else. **Re-derive the colours, words and objects from each brand.** Take the grammar, not
Gains' mint, its words or its referral tree.

**Sound:** no SFX (climax-launch/SOUND.md, BANNED SOUNDS). Music and voiceover carry it. Nothing was taken from the
reference's sound.

## 0. The film in one line
One continuous take through a near-black grid space. **One gradient object carries the whole story**, and **the light
inside it never stops moving**. Labels type themselves in bracket tags. The camera holds still while light, carets and
counters move, then whips or dives in short bursts on the beat.

## 1. Living light (the heart of the style)
The first pass of the study missed this, and the user called it out. Light gets its own pass in every Rune Labs film.

### 1.1 The four-lobe gradient
- Every hero object (button, orb, disc, logo fill) is filled with **two accent-A lobes and two accent-B lobes opposite
  each other, like an X**, blended softly. It reads as a satin surface catching light, never a flat two-stop fade.
- Reference pair: mint #67ecb6 ↔ cyan #1ab4ca. Derive your pair from the brand: two neighbours on the wheel, one lighter
  and one deeper. This counts as one accent (the CLAUDE.md "one accent colour" rule).
- **Make it:** a clipped container (the object's real shape) holding an oversized blurred conic layer:
  ```css
  .lobes{position:absolute;inset:-40%;filter:blur(18px);
    background:conic-gradient(from var(--a),var(--A),var(--B) 25%,var(--A) 50%,var(--B) 75%,var(--A))}
  ```
  Set `--a` from t in seek(). The blur removes the conic's hard centre.

### 1.2 The light turns inside the object while the object stands still
- Measured:
  - on the button, about 210°/s clockwise;
  - on the 3D disc, one full turn in about 2 s.
- It turns **in surges, not at a steady speed**: fast, slow, fast, slow, every ~0.8 s (110–330 °/s).
  ```js
  // lobe angle: steady spin plus an ease pulse every 0.8 s (rate swings ~90..310 deg/s)
  const lobeAngle = (t, t0) => 200 * (t - t0) + 14 * Math.sin(2 * Math.PI * (t - t0) / 0.8);
  ```
- **On the final lockup the light stops:** the logo's gradient is frozen (reference axis −53°: A top-left, B
  bottom-right). Motion of light means "alive"; a frozen light means "landed".

### 1.3 Light has a cause, every time
- **Click:**
  - The accent-A share jumps (30 % → 57 %).
  - A bloom spills off the edges: centre glow rises to about 4× the ambient in 2 frames.
  - Both are back to rest in ~0.33 s.
  - This is the only glow on UI in the film, and the press motivates it.
- **Arrival:**
  - A bead reaching a node brightens the rim where it hits.
  - The node's halo breathes with the arrivals (about 1.1 s cycle: 30 → 24 → 29 → 24).
- **Merge:** the merged block becomes the brightest light source in the film. Its sweeping edge is a hot light line,
  and the rows dim away from it.
- **Never:** leaks, flares, static glows, glow on idle buttons.

### 1.4 Light rises into shapes
- Nothing switches on in one frame. An icon goes from outline to dim fill to full gradient over ~0.4 s (the lock, 1.45–1.85 s).
  The logo goes from a dark ghost outline to dim to full (30.0 → 30.4 → 30.6 s), with accent A arriving from the top.

### 1.5 Light travels along lines (beads)
- Connector lines carry **bright beads with comet tails**: accent A on primary lines, accent B on secondary lines.
- Each bead climbs the line, turns the corner and runs into its target, and **the target reacts as it arrives**: the
  counter ticks, the rim lights.
- **Make it:**
  - position = `path.getPointAtLength(L * u)`, with `u` from a spring or camMove per bead;
  - the tail is 6–8 copies at `u − k·0.02` with falling opacity and size;
  - each bead's start time comes from a seeded list (mulberry32).

### 1.6 Pills are lit from where the light enters
- A pill is brightest at the end where its connector feeds it and fades to the ground at the far end.
- It fills in from that same side, so the colour wipes in the direction the light travels.

### 1.7 The room takes the colour of the story
The ambient tint of the whole ground, plus a floor glow rising from the bottom edge, is keyed per scene with track().
It never cuts. The reference's arc:

| beat | room |
|---|---|
| open | neutral black, lights come up from 0 over 0.8 s |
| state change (unlock) | 5-frame flood (§3.2), then the room **stays** A-tinted, with an A floor glow |
| hero object live | neutral glow around it, breathing |
| after a blackout | the new scene is **lit from below first**: the floor glow rises over ~1 s before content shows |
| secondary colour arrives (L2) | the ambient shifts towards accent B |
| real product UI | neutral and desaturated: the UI's own colours carry it |
| logo | the brightest, most saturated room of the film, and it **ends lit** |

- **Make it:**
  - `#room` is a full-frame radial gradient whose colour comes from track() of the per-scene keys.
  - `#floor` is a bottom linear gradient whose opacity is its own track.
  - Keep the ambient within 4–20 of 255: it tints the black, it never greys it.

### 1.8 Rim light on 3D cards
- A card that swings in arrives dark, with a thin accent rim on its leading edges.
- The rim slides along the edge as the card turns and dies once the face is shown (CLAUDE.md "rim light passes").

### 1.9 (G) Light lives in the letters
- Typed letters are not white when they arrive. The **newest 6–8 letters carry the gradient** (reference: pink → yellow
  → cyan), and the letters behind it cool to white.
- When typing stops, the colour spot **travels along the finished line once** and leaves it white.
- Colour means new, white means settled. Use it on every typed line, including the wordmark's first letter and "v2".
- **Make it:** per letter i, with caret position c = typed count: `heat = clamp(1 - (c - i) / 7, 0, 1)`. Colour =
  mix(white, gradient(i / len + t * 0.6), heat). After typing ends, run one sweep with `c` going len → len + 8 on a spring.

### 1.10 (G) The aurora pours in
- Aurora scenes are lit by one soft band at the top or bottom edge. Over the scene **it slides inward and brightens
  about 3×**: measured energy 0.096 → 0.283, centroid 13 → 31 px down a 160 px frame, drifting 14 px sideways, in 3 s.
- The scene starts dim and ends bright, so the light carries the build into the next beat.
- **Make it:** a blurred (60–90 px) ellipse band; its y, x and opacity are each a track() from scene start to the next
  change. Never a loop, never a pulse.

### 1.11 (G) Waves hold their shape; colour moves through them
- Bottom wave silhouettes barely move (under 1 px per second). Their life is the colour: bands scroll up through the wave,
  ~0.35 s per band (reference: cyan → magenta → white → yellow → cyan).
- **Flood as transition:** the wave rises and fills the frame (mean brightness 0.19 → 0.69 in ~1 s). The light swallows
  the type and becomes the ground of the hero word. Use it once, for the first big reveal.

### 1.12 (G) One room colour per idea
- Every idea owns a room colour and keeps it when it returns. Reference: blue = the library (three times), green =
  shader/create (twice), red = AI/"built for you" (twice), and the brand colour (lime badge) = the brand, always.
- Derive the map from the brand's own ideas. Write it in the storyboard before building.
- In Grainient the rooms change by hard cut on the beat. Under house rules, carry most of them with a flood, an orb
  portal (RL15) or a track() of the room tint (§1.7). Keep at most 2–3 hard cuts.

### 1.13 (G) Real UI drives the light (the hue sweep)
- The product's own control (the real Tint slider) **rotates the hue of the whole world live**, and the control's
  swatch always shows the current hue.
- Measured: a slow start (330° → 342° in 0.9 s), then about 200° in 0.8 s, then a snap back in 0.4 s. The music
  drops under it (−36 / −42 dB), so the colour is the event.
- **Make it:** `filter: hue-rotate()` on the world layer (not the UI), driven by camMove for the drag and a snappy spring
  for the return. The cursor and the slider knob share the same curve.

### 1.14 (G) Colour spins while a shape forms, then locks
- While dots gather into the ring, the pink/blue/yellow lobes jump 90–150° every 0.1 s: a fast colour spin.
- Once the ring is whole, its gradient **freezes** (pink upper-right, blue lower-left) through everything that
  follows. Moving light = forming; still light = done (the same law as the frozen logo in §1.2).

### 1.15 (G) Glow only on hero objects, and dark wins
- Soft bloom on big white type, the badge (strongest as it flips in, centre glow 0.29 → 0.16 as it settles) and the
  bright lower rim of orbs and portals, where they catch the aurora. UI chrome never glows.
- About half of the film sits under 0.15 mean brightness. Full-bright moments are short and placed (flood, pastel
  ground, portal, hue sweep): dark, bright, dark.

### 1.16 (V) Three rooms, flipped by physical carriers
- The film lives in three rooms: a **black room** (mean brightness 0.07–0.12, faint brand vignette), a **white room**
  with brand-colour fog (0.92–0.98) and a **full brand-colour room** (~0.70). Vale flips between them more than 20 times
  in 62 s, and never with a crossfade.
- Every flip is carried by something physical (each is a device below):
  - a curtain dropping from the top (RL22);
  - a panel wiping in from the side with speed lines (RL27);
  - a dive through a white bubble until white fills the frame (RL28);
  - a card or bar shrinking to a dot that becomes the next scene's object (RL25);
  - an orb flying at the lens;
  - a sticker smearing into the token as the room darkens.
- One-frame snaps are allowed only on a strong voice beat, and count as the film's 2–3 hard beats.

### 1.17 (V) Matter becomes light becomes the hero
- Real objects (the stablecoins) spiral inwards and turn into a **ring of glowing dots**. The ring collapses to a point,
  and the point **bursts into god-rays** (alternating brand colour and cream) out of which the hero token rises.
- **The burst spins, then settles:** measured 10° → −20° → −13° → −7° → 0° per 3 frames, so still within ~0.6 s
  (a spring with no overshoot on the angle). A second, later burst turns slowly at ~30°/s.
- **Rays appear only behind the hero object.** Light means "the token". Use it at most twice (reveal and payoff).
- **Make it:** a conic-gradient wedge layer (12–16 rays, 2 alternating colours, soft-edged with a 6–10 px blur)
  centred behind the hero; its angle comes from a spring; its scale grows 0 → 1.15 with the burst.

### 1.18 (V) The beam lights what it touches
- A radar hand (a soft brand-colour line) sweeps around the hero. **Each object on the orbit brightens as the beam
  passes it** and falls back after.
- **Make it:** per object, `lit = exp(-((angleDiff(beam, obj) / 18°)^2))`; add it to the object's glow and rim.

### 1.19 (V) Breathing halo and lit glass
- On a white ground, soft concentric brand-colour rings breathe out from the carrier (radius grows over ~20 frames;
  centre glow 0.97 → 0.89) and die when the camera leaves. Green light = the product's value (yield).
- UI is glass with a bright inner rim: rate chips glow in the brand colour, progress bars have a light running inside,
  the dashboard card has a lit rim. The glow sits on brand objects, never on chrome.
- On black, a soft brand-colour pool on the floor under the objects (the "Fixed supply" grid).

### 1.20 (V) The carrier changes colour before the room does
- The pill changes hue on its way into the next idea (green → olive → red for the negatives; green → teal → blue as it
  becomes the partner's logo square, in 4 frames), and the fog follows it.
- Room meaning in Vale: red fog = what it is not; brand-colour fog = utility; partner-colour fog = partners;
  full brand room = rewards; black with stars = the system.

## 2. One carrier becomes everything (morphing)
- One gradient object carries the story:
  - caret block (3 frames) → button (6-frame sideways stretch with motion blur) → orb;
  - orb → tilted 3D disc (a one-frame snap);
  - then pills, the merge bar, and finally the logo fill.
- Each morph lasts **3–8 frames**, and the object never cuts away.
- **Shape morphs measured:**
  - thin bar → square → rounded block → wide button;
  - button **tumbles ~70° while shrinking and rounding** (pill → capsule → circle; its label turns with it and vanishes;
    4.50–4.85 s);
  - line → pill outline (§4.1) and back;
  - many pills → one block (§4.3);
  - card back → card face (§4.5).
- **(G) Carrier chains from Grainient:**
  - wave → flood → ground;
  - logo stroke → filled logo → coin-flip → brand badge (RL13);
  - dot between two words → orb → portal → the next room (RL15, twice);
  - drifting dots → arcs → ring → concentric rings → ring → badge (RL16);
  - caret → gradient bar → wipe line (RL19).
- **(V) Carrier chain from Vale:** brand shape → logo → green square → tumble → pill → (real UI) → dot → pill
  (changing colour) → token → radar centre → glass bubble → white bubble → slider knob → bars → orb → token → pill →
  partner logo square → liquid blob → logo stroke. Also: ball → pill; card → dot; bars → pills → dots → one orb.
- Morph geometry runs on springs (snappy for UI, default for containers). Text inside a morphing box enters after the
  morph starts and leaves before the next one (swapAlpha).

## 3. Type and the caret (terminal grammar)
### 3.1 Typed bracket tags
- Every statement sits in a **tag whose box has only its four corners drawn**, and every tag types itself. Nothing fades in.
- Three levels only:
  - caps tracked label ("SHARE IT ANYWHERE"), with one word in the accent;
  - sentence statement ("Earn 10% of their fee") with a smaller second line under it;
  - hero number.
- **Rates (frames per character at 30 fps):**
  - big tag word: 3;
  - sentence: 2;
  - small second line or URL: 1–2;
  - logo name: 3.
- **The caret:**
  - It appears **before** the first letter: an empty block in an empty tag.
  - While typing it is a **solid accent block one character ahead**.
  - When idle it turns into a thin bar that blinks every 0.5 s.
  - In a field, the focused caret is a tall accent bar.
- **Make it:** `n = Math.floor((t - t0) * 30 / fpc)`. Show `text.slice(0, n)`, then the block. Snap on/off reads to
  whole frames.

### 3.2 Hierarchy inside a line
- Grey for the given part, accent for the user's part ("gains.trade/referrals?ref=" grey, "alpha" accent).
- White for primary text, accent for typed labels and numbers.

### 3.3 Exits
- Text leaves by **breaking into pixel blocks over 3 frames** or by un-typing, never by fading.

### 3.4 Counters
- Always count up, with uneven cents (+34.70, +10.81), and **update on twos** (a new value every 2 frames).
- They carry a ↑ in a bracket tag.
- The big counter keeps rolling through camera moves and dives.
- **Make it:** `v = f(Math.floor(t * 15) / 15)`.

### 3.5 (G) Grainient type grammar
- A **second type mode** for softer brands: plain sentence-case statements (no bracket tags) in one neo-grotesk, white,
  with a **thin I-beam caret** that blinks on holds and vanishes when the line is done.
  Statements at 3–4 % of frame height; hero words at ~15 %.
- **Rates:** wordmark 1 char/frame; long line ~0.8 char/frame; burst line ~2.4 chars/frame; backspace 1 char per
  1.5–3 frames. Holds after a line: 0.3–0.6 s.
- **Soft-edged typing:** the last ~4 letters are partly transparent, a moving gradient edge, never a hard reveal.
  **Soft erase:** the same edge running left to right, as the exit.
- **Enters:** typing with the lit edge (§1.9), word-by-word dim to bright **plus a 6–10 px rise or a blur** (house
  rule: never a pure fade), scramble-decode (RL17), vertical roll (RL18), rising from below with blur.
- **Exits:** backspace, soft erase, caret-bar wipe (RL19), sinking into the flood. Strobe and blink in or out are in the
  reference, but they are close to the glitch ban: leave them out unless the user asks.
- **Swaps in a fixed spot** (the sentence stays, one word changes): letter roll, word roll, backspace-and-retype.

### 3.6 (V) Vale type grammar (voice-led)
- **The voice leads.** A narrator speaks the whole film (vocal stem 16 dB above the music); the on-screen line is
  what the voice says, word by word, timed to the speech. House voice rules apply (Kokoro female voice, speaks to the
  viewer).
- **Statements:** one wide geometric display face, words entering **blurred to sharp** with a small move, the key
  words in the brand colour. On black, words pop in at different heights and sizes, then settle onto one baseline
  (~8 frames).
- **Sticker type** for benefit words only (Preferential Access, Bonus Yields, Reward Magnet): chunky letters with a thick
  white outline, a wavy baseline, the second word smaller and tilted, a real emoji or icon sticker beside it. Only
  for playful brands.
- **Inline icons** inside sentences: the real token icon, a "1" badge, a lock ("Actual utility ◎ from day ①").
- **Fields:** a line becomes an empty field and then a browser URL bar; the URL types with a blinking caret.

## 4. The devices (DEVICES.md card format)

### RL1. Stepped pixel halo (focus)
- **Says:** this is the thing now.
- **Make it:**
  - A ring of square cells (the background block size, ~60 px at 1138 w) hugs the focus element.
  - It grows outward ring by ring **on twos**, with a seeded dropout so the edge is stepped.
  - It dissolves when focus moves on.
  - It is a focus mark, not a wipe and not a particle burst.
- **Numbers:** forms in 4–6 drawings; used on the lock, the button, the orb and the logo.

### RL2. Flood flash on a state change
- **Says:** something just changed state (unlocked, created, clicked).
- **Make it:**
  - the whole ground lifts to dark accent, e.g. (6,22,19);
  - it peaks in 1 frame and decays over 4 frames (5 frames in all);
  - after it, the room keeps a little of the tint (§1.7).
- **Rule:** only on a real state change, at most 2–3 per film.

### RL3. A line draws into a container, and un-draws out
- **Says:** a thing comes into being from a single stroke.
- **Make it:**
  - A short line draws in empty space. The label appears.
  - The stroke then writes round into the pill outline (SVG `stroke-dashoffset` on a spring).
  - **Exit is the same gesture in reverse:** the outline retracts into a line and vanishes.

### RL4. Label first, body second
- **Says:** a new member arrives.
- **Make it:** the bare label ("L1") appears in empty space. Then the gradient body wipes in behind it from the
  light-entry side (§1.6) and the connector line draws to it.

### RL5. Merge by sweep (many → one)
- **Says:** all of this is bound to you.
- **Make it:**
  - A vertical accent light bar sweeps across a crowd of items.
  - Each item stretches into the bar, its far end smearing into a horizontal streak, and they compress into one dense
    block (0.3 s).
  - The block keeps the bar as its hot edge and becomes a light source (§1.3). The statement types beside it.

### RL6. Flat-to-3D snap on a strong beat
- **Says:** now see it for real.
- **Make it:**
  - Hold a flat diagram, then switch in **one frame**, on the beat, to a tilted glossy 3D version (disc with rings,
    spokes in perspective, beads still flowing).
  - Use it once per film. It counts as one of the 2–3 hard cuts.

### RL7. Tilt-away exit
- **Says:** that chapter is closed.
- **Make it:** the scene swings away (it rotates off and darkens) in about 8 frames into black. Then the next scene is
  lit from below (§1.7).

### RL8. Rim-lit card swings in from its back
- **Says:** here is the real product.
- **Make it:**
  - A dark slab with a rim light (§1.8) swings in edge-first from a lower corner over ~0.6 s, occluding the last scene.
  - It turns to show the real UI on its face.
  - The camera pans down the tilted card in bursts, and the card flattens a little at each landing until it is frontal.

### RL9. A highlight block steps through real UI
- **Says:** look here, then here.
- **Make it:**
  - A solid accent block jumps from card to card (one per beat), then down a table column (one row every 2–3 frames).
  - It settles into the UI's own badges.
  - The real UI's numbers roll live underneath.

### RL10. Ghost-outline logo
- **Says:** it was here all along.
- **Make it:**
  1. The mark sits as a barely visible outline in a black room for ~1 s.
  2. The glow rises behind it (5 frames).
  3. The pixel halo grows, then light rises into the mark (§1.4).
  4. A block caret appears and the name types beside it (3 frames per char), with the lockup **re-centring as it grows**.
  5. The URL types small underneath.
  6. It holds with a 0.5 s caret blink and a breathing glow.

### RL11. Zoom dive into the number
- **Says:** this is what you earn.
- **Make it:**
  - The camera dives ×2–2.1 into the hero number until it fills the frame. Container edges crossing the lens break into
    stepped pixel blocks.
  - At macro scale, beads run up the connectors and the % tags float.
  - It pulls back ×0.4–0.5 on the next beat.

### RL12. (G) Scene shrinks into a tile
- **Says:** that was one example; here is the system.
- **Make it:** the full-frame scene scales into a tile in ~6 frames (spring, no overshoot), and the statement and a
  grid of thin lines appear around it. Then the grid tilts away as a plane and the real product rises from below.

### RL13. (G) Coin-flip badge
- **Says:** the logo becomes a thing you can hold.
- **Make it:** the drawn logo dims, then flips on its vertical axis (crescent → full, 4–5 frames) into the glossy
  brand-colour badge with a soft halo. It scales 1.0 → 0.7 over 0.6 s while the name types beside it.

### RL14. (G) Cards fly in, then snap into a ring
- **Says:** a library.
- **Make it:** gradient cards fly in from the edges in depth, one every 2–4 frames. On the beat they are an elliptical
  ring that slowly rotates. The next line comes word by word inside the ring.

### RL15. (G) Dot → orb → portal
- **Says:** go inside.
- **Make it:**
  - A dot grows between two words of a line and pushes them apart (~16 frames).
  - It becomes a glossy orb lit on its lower rim by the room light.
  - On the beat the orb becomes a circle that fills the frame. Its inside is the next room (shader grid, cards,
    prompts), and its edge falls past the lens.
  - The light source becomes the new room. Use it once or twice per film.

### RL16. (G) Dots → ring → concentric rings → logo
- **Says:** many things, one system.
- **Make it:** two-tone gradient dots drift and converge around a line of type. They stretch into arcs and close into
  a ring (colour spins, then locks: §1.14). The ring duplicates into concentric rings that expand past the camera,
  shrinks back (radius 124 → 18 px in 0.3 s) and becomes the brand badge.

### RL17. (G) Scramble-decode
- **Says:** this is code, this is live.
- **Make it:** the line splits; glyphs swap to `( ) < > ■` on twos with a block cursor jumping between words; the
  real words resolve left to right in ~1.2 s. Seeded glyph choice (mulberry32). It is a decode, not a glitch: no RGB
  split, no jitter.

### RL18. (G) Letter roll and word roll
- **Says:** same idea, new word.
- **Letter roll:** the shared prefix stays ("Gra"); the other letters roll vertically, staggered per letter, over ~10
  frames.
- **Word roll:** the old word rolls up and out, the new word rolls up from below, ~8 frames per swap, with a slight blur
  at speed (Create → Adjust → Transform). Each word in gradient-filled glowing type.

### RL19. (G) Caret becomes a bar that wipes
- **Says:** from static to alive.
- **Make it:** type, hold 0.3 s, backspace; the caret holds alone 0.27 s; the new line bursts in; then the caret grows
  into a gradient bar that travels back over the text as a wipe line (10 frames). It can hand over to a before/after
  slider (dull left, bright right).

### RL20. (G) Nested frames that swap
- **Says:** that was the start, this is now.
- **Make it:** a card inside a frame ("Static design"). On the beat the inner and outer swap: the inner card is now
  dark with its own light, and the old card colour becomes the frame. The whole nest slowly scales up. (Borderless
  rule: these are objects in the space, not scene panels.)

### RL21. (G) Real UI field in depth
- **Says:** people are using it.
- **Make it:** pull back to a field of real cards and prompt boxes floating in depth, several real cursors working,
  prompts typing. Then a testimonial wall: columns scroll up at different speeds and dim to black.

### RL22. (V) Curtain into the liquid sea
- **Says:** the ground changes under the product.
- **Make it:** a white plane drops from the top in 8 frames while the camera tilts down with the falling carrier.
  The black below becomes a 2D liquid sea. The sea rises into a **droplet peak** under the carrier, with two drops
  hanging between them. The camera later tilts up and the sea drops out of the frame.

### RL23. (V) Square → pill → stacked pills with badges
- **Says:** here are the plain facts.
- **Make it:** the carrier square stretches sideways into a brand pill (5 frames). A red notification badge pops on its
  corner and the label types. A grey ball rolls in and grows into a dark pill below it. The pills blur out sideways.

### RL24. (V) Coins → light ring → burst → token
- **Says:** everything comes together in this one token.
- **Make it:** real 3D coins tumble in from every edge, spiral inwards and shrink; at ~9.6 s they become a ring of glowing
  dots; the ring collapses to a point in ~10 frames; the point bursts into rays (§1.17); the token rises edge-on out of
  the light and tumbles face-up in ~20 frames; its name types beside it.

### RL25. (V) Card → dot → the next object
- **Says:** that was the proof; now the point.
- **Make it:** the 3D UI card rushes to the centre with its rim glowing hard, then shrinks to a brand dot (4 frames)
  while the room flips. The dot becomes the next pill and changes colour on the way (§1.20).

### RL26. (V) Radar dive with focus pull
- **Says:** look inside the system.
- **Make it:** the hero sits on an orbit ring with a radar hand. The camera dives in: depth of field blurs everything,
  then a **focus pull** racks sharp over ~15 frames. Labelled orbs sit on the orbit and light as the beam passes
  (§1.18). Pull back out, blurred again, to the whole system; users fill it as dots; a red danger ring pulses outside.

### RL27. (V) Panel wipe into the brand room
- **Says:** and here is the bonus.
- **Make it:** a full-height brand-colour panel slides in from one edge with speed lines (~10 frames). The hero swings
  in front of it as a glass bubble and the panel becomes the room. The sticker word whips in.

### RL28. (V) Dive through a bubble
- **Says:** open it.
- **Make it:** the camera dives into a white sticker bubble until white fills the frame (~6 frames); the next object
  (an "Unlock" pill) is waiting inside, and a brand dot slides into it like a slider knob.

### RL29. (V) Bars → pills → dots → one orb
- **Says:** all of it, boosted.
- **Make it:** two glass progress bars fill from the left with a light running inside. They shrink to pills, then dots,
  then merge into one glowing orb with an icon (~0.5 s). The line types beneath, blurred to sharp.

### RL30. (V) Magnet attraction
- **Says:** our size pulls rewards in.
- **Make it:** coloured orbs (users) fly in on curved paths and orbit the hero, closer each turn. On the payoff they
  collapse into it, it flashes, and the second burst plays.

### RL31. (V) Pill becomes the partner's logo
- **Says:** built with them.
- **Make it:** the brand pill shrinks and turns into the partner's real logo mark (colour shift in 4 frames). The fog takes
  the partner's colour, the wordmark slides out from under the mark (blur to sharp), and "× Partner" slides in. Exit:
  the mark drops as a dot and the logos smear away along a curved motion streak.

### RL32. (V) Words → blob → logo; brand-shape bookends
- **Says:** that is who we are.
- **Make it:** the last line collapses into a brand-colour liquid blob that wriggles like a ribbon (~10 frames) and draws
  itself into the logo. The brand's own shape (Vale: fans of stacked half-discs) opens in from the frame edges, the
  same shape that opened the film, lit as it arrives.

## 5. The ground
- Near-black, never pure black after the open (about #060706 to #070d0c).
- A faint 1 px grid with small dot nodes at the crossings.
- Big soft dark squares (one block size, 3–6 % lighter than the ground) that drift and step slowly, always there and
  never read as a pattern.
- **(G) Black room with aurora:** for softer brands, a pure near-black room lit only by edge auroras and bottom
  waves (§1.10, §1.11) with no grid.
- **(V) Three rooms:** black with a faint brand vignette and tiny stars; white with soft brand-colour fog; the full
  brand-colour gradient room (brand colour to teal at one corner). See §1.16. The rooms are grounds in one open space,
  never framed panels.
- **No panels or edges** (borderless-space). Grounds change only through the room tint and the floor glow (§1.7).

## 6. Camera and timing
- **Holds:**
  - The camera holds still for 1–1.5 s many times. About 40 % of the reference has no camera motion (camera-style §3: a
    hold is a landing).
  - **During every hold, something must move:** the light in the gradient, beads, the caret, a counter, the
    background blocks. CLAUDE.md's no-frozen-frame rule still holds for the picture.
- **Bursts:**
  - 0.25–0.5 s on camMove, peaking at 2–4 % of frame width per frame, with motion blur at the peak.
  - Zoom dives ×1.3–2.1 and pull-outs ×0.4–0.6, towards a point.
- **3D in this style:**
  - The hero disc and the real-UI card may tilt in perspective (as screen-in-screen allows).
  - Typed tags, labels and the logo stay flat and square to the lens (camera-style §1).
  - Roll stays 0 on the camera.
- **Beat sync:** every scene change lands within 2 frames of a beat. Reference: 103 BPM; changes at 1.28, 3.51,
  4.09, 7.15, 12.47, 13.63, 16.0, 18.34, 20.69, 28.93 and 30.09 s.
- **(G) Grainient camera:** mostly locked or a slow 1–3 px/frame drift; pull-outs 0.2–1 % per frame, push-ins
  0.1–0.3 % per frame; perspective only on the product plane, the card ring and the tile stack. House rule adds the
  slow drift on every type hold.
- **(G) Beat:** the same 103.4 BPM; cuts on the eighth-note grid (median 0.12 s from the beat, off-beats at ~0.27 s).
- **(V) Vale camera:** about 10 hard cuts (5.87, 17.47, 22.13, 35.73, 39.33, 45.67, 46.63, 49.2, 52.07, 55.8 s), most
  of them room snaps at the end of a carrier move; under house rules, turn most into morphs and keep 2–3. It moves constantly (only 26 % of frames still): slow pull-outs and
  push-ins of 0.1–0.4 % per frame; tilts that follow a falling carrier; fast pans at wipes; zoom dives with real depth
  of field and focus pulls; never roll. The coin spiral is content rotating, not the camera.
- **(V) Pace:** led by the voice: something new every 1–1.5 s, on the spoken words; music ~96 BPM underneath.
- **Pace:** something new every 0.5–1.5 s; transitions 3–8 frames; blackouts only between chapters (≤0.3 s); fade from
  black only on the first 6 frames.

## 7. The arc (the reference's; adapt per brand)
1. Open from black: the product's own field or input and a typed tag ("REFERRALS"), then a state change (unlock + flood).
2. The action: type the user's part in the accent, the caret becomes the button, a cursor clicks it (light bloom).
3. Spread: the button tumbles into the hero orb, which reaches out (spokes, globes, beads).
4. The snap to 3D on the beat; the value counter starts rolling.
5. The mechanic: a line draws into "You", members grow label-first, beads carry value, dive into the number.
6. Scale: members multiply into a field, the sweep merges them into one lit block, and the promise types beside it.
7. Proof: the rim-lit real UI card swings in, numbers roll live, the highlight block steps through it.
8. Tilt-away to black, the ghost logo is lit, the name and URL type. It ends lit, with the light frozen.

### Arc B (Grainient's; adapt per brand)
1. A line types with lit letters; a wave floods the frame; the hero word on the flood; a letter roll to the category.
2. Scene shrinks into a tile; the real product plane rises and scrolls.
3. The logo draws, the room colour changes on the beat, the coin-flip badge, the name types.
4. History: library cards fly in and snap into a ring; trust line.
5. Turn: "But", nested frames swap.
6. New feature: scramble-decode, dot → orb → portal into the feature; word rolls; caret → bar wipe; before/after.
7. Demo: portal into real UI, the field in depth, the hue sweep driven by the real control, the carousel.
8. Proof: the testimonial wall.
9. Close: dots → ring (backspace-retype inside it) → concentric rings → badge; name types; "v2" rises.

### Arc C (Vale's; adapt per brand)
1. The brand shape opens from the edges; the logo types; it collapses into the carrier.
2. The promise: the carrier falls through a curtain into the liquid; the halo breathes; facts become pills.
3. Black room: the strategy line pops in; real coins gather; matter becomes light; the token rises from the burst.
4. Proof: the real dashboard card swings in; counters roll; the card shrinks to a dot.
5. What it is not (red), what it is (brand colour).
6. Benefits, one room flip each: sticker word, radar dive, bonus via panel wipe and bubble dive, boost via bars → orb,
   magnet via orbs into the token, the second burst.
7. Partners: the pill becomes their logo.
8. Close: the facts pills, the URL types, "follow", words → blob → logo, the brand shape bookends.

## 8. Checklist
- Light pass done:
  - four-lobe gradient turning in surges on every hero object;
  - beads with tails that the targets react to;
  - click and arrival brightening;
  - light rising into shapes;
  - room tint and floor glow keyed per scene;
  - rim light on 3D cards;
  - frozen light on the logo;
  - no unmotivated glow.
- One carrier morphing through the whole film, each morph 3–8 frames?
- Every label typed in a corner-bracket tag with a block caret at the measured rates? Counters on twos, counting up?
- Pixel halo and flood flash used only on focus and state changes? Exits by pixel-break, un-draw or tilt-away, never fades?
- (G) Typed letters lit by the travelling gradient? Auroras pouring in and brightening through each scene? One room
  colour per idea, written in the storyboard? Colour that spins while forming and locks when landed? A hue sweep
  driven by real UI if the product has one? No pure-fade word entrances, no strobes, no sparkles?
- (V) Rooms flipped only by physical carriers (curtain, wipe, bubble dive, dot, orb), not crossfades? Matter → light →
  hero burst used once or twice? Beams that light what they touch? The pill changing colour before the room? Voice-led
  words, blurred to sharp? Brand-shape bookends? Stars tiny or absent; sticker type only for playful brands?
- Camera: holds with moving light, bursts on camMove, dives towards a point, flat type, every change on a beat?
- No SFX. Borderless. Then the house loop: contact sheet (look at the light too), critique, flow_check, −14 LUFS.
