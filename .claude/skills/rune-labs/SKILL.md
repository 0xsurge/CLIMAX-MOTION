---
name: rune-labs
description: The "Rune Labs" style, reverse-engineered frame by frame from the Gains Network "Referrals, now self-serve" launch film (videos/reference/gains-ref/STUDY.md). Living light: a four-lobe accent gradient that turns inside every hero object in surges, light beads that run along connector lines into numbers, clicks and arrivals that brighten the light, light that rises into shapes, and a room whose ambient tint changes with the story. One gradient carrier becomes everything (caret → button → orb → disc → pills → bar → logo). Terminal type: labels in corner-bracket tags typed by a solid block caret. Focus devices: the stepped pixel halo and the 5-frame flood flash. Line-draws-into-pill enters and exits, label-first pills, merge by sweep, a flat-to-3D snap on the beat, a rim-lit card that swings in, a highlight block stepping through real UI, the ghost-outline logo. Camera: still holds while the light keeps moving, then 0.25–0.5 s bursts and zoom dives, every change on the beat. Use with /climax-launch for fintech, network, data, referral, crypto and developer products, or whenever the user names Rune Labs.
---

# /rune-labs

The user named this style after the Gains referrals study: `videos/reference/gains-ref/STUDY.md` (every number below
comes from there; light crops in `light/`, frame strips in `f/`). It is a style chapter of /climax-launch: the formula,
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

## 5. The ground
- Near-black, never pure black after the open (about #060706 to #070d0c).
- A faint 1 px grid with small dot nodes at the crossings.
- Big soft dark squares (one block size, 3–6 % lighter than the ground) that drift and step slowly, always there and
  never read as a pattern.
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
- Camera: holds with moving light, bursts on camMove, dives towards a point, flat type, every change on a beat?
- No SFX. Borderless. Then the house loop: contact sheet (look at the light too), critique, flow_check, −14 LUFS.
