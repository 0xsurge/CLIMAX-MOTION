---
name: rune-labs
description: The "Rune Labs" style, reverse-engineered frame by frame from five launch films: the Gains Network "Referrals, now self-serve" film (videos/reference/gains-ref/STUDY.md), the Grainient v2 launch (videos/reference/grainient-ref/STUDY.md), the Vale $VALE token launch (videos/reference/vale-ref/STUDY.md) the jusk AI-for-staff launch (videos/reference/jusk-ref/STUDY.md), and the Marklo AI-marketing launch (videos/reference/marklo-ref/STUDY.md). Living light: a four-lobe accent gradient that turns inside every hero object in surges, light beads that run along connector lines into numbers, clicks and arrivals that brighten the light, light that rises into shapes, and a room whose ambient tint changes with the story. One gradient carrier becomes everything (caret → button → orb → disc → pills → bar → logo). Terminal type: labels in corner-bracket tags typed by a solid block caret. Focus devices: the stepped pixel halo and the 5-frame flood flash. Line-draws-into-pill enters and exits, label-first pills, merge by sweep, a flat-to-3D snap on the beat, a rim-lit card that swings in, a highlight block stepping through real UI, the ghost-outline logo. From Grainient: letters lit by a travelling gradient as they type, auroras that pour in and brighten through a scene, a colour flood as transition, one room colour per idea, a live hue sweep driven by real UI, colour that spins while a shape forms and locks when it lands, dot → orb → portal dives into the next room, dots → ring → concentric rings → logo badge, the coin-flip badge, letter rolls and word rolls, scramble-decode, backspace retypes, the caret that becomes a bar that wipes, soft-edged typing and erase, nested frames that swap, cards that snap into a ring, a dark-bright-dark rhythm. From Vale: about 10 hard cuts hidden at the ends of carrier moves, three rooms (black, white, brand colour) flipped by physical carriers (curtain, panel wipe, dive through a bubble, card to dot, orb at the lens), matter that becomes light (coins → light dots → point → god-ray burst → token), a radar beam that lights what it touches, a liquid drop, a colour-changing pill that carries the next room's hue, sticker type for benefit words, blur-to-sharp word pops, depth-of-field dives with focus pulls, a blob that becomes the logo, brand-shape bookends, a voice-led structure. From jusk: block-first everything (a flat brand-colour block arrives first and becomes the word, input, logo letter, glass card or tag; a block eats words to exit), photos that arrive as brand-colour duotones and develop into natural colour, room snaps per emotion (teal calm, pink pressure, yellow overload, cream answer), parallel typing chat inputs, live counters in glass cards, chat-bubble storms, stepped blocks into the logo, a reflowing glass grid over photography with one serif-italic word per shot, the split-word glass reveal, an inline photo that cycles as a word, a fixed sentence with a swapping keyword, words that cool from pale yellow, two-step panel wipes and bookends. From Marklo: an editorial magazine look (paper and chocolate-brown rooms, thin serif voice plus grotesque sans, hairline guides, hand-drawn squiggles and lassos), the develop rule applied to everything (photos, words, cards, logo arrive pastel and develop into true colour), mosaic reveals and pixel-tile dissolves as the main scene change, ghost cards that sharpen, a bending prompt pill, a send button that becomes the gradient carrier, selection-handle headings, an inline glyph that splits into photos, arrows that become a line to the logo node, a wheel carousel of integrations, an opening room that returns as the closing room. Directing the storyboard (STORYBOARD.md): pick a grammar family per brand, the seven-move spine, meaning → object for every line, a colour score that changes every 2–3 s, measured spacing (islands in 16–31 % margins, fields that bleed off), density rhythm, carriers planted inside each beat, the beat card and self-check targets. Camera: still holds while the light keeps moving, then 0.25–0.5 s bursts and zoom dives, every change on the beat. Use with /climax-launch for fintech, network, data, referral, crypto and developer products, or whenever the user names Rune Labs.
---

# /rune-labs

The user named this style after the Gains referrals study: `videos/reference/gains-ref/STUDY.md`. The user then added
the Grainient v2 study (`videos/reference/grainient-ref/STUDY.md`) and the Vale $VALE study
(`videos/reference/vale-ref/STUDY.md`) and the jusk study (`videos/reference/jusk-ref/STUDY.md`), and last the Marklo study
(`videos/reference/marklo-ref/STUDY.md`). Sections marked **(G)** come from Grainient, **(V)** from Vale, **(J)** from
jusk, **(M)** from Marklo; everything else comes from Gains. Marklo is the quietest of the five: no glow at all, light
only as colour developing inside objects on paper and brown. jusk is the most
advanced of the four: it stacks five materials in one frame (photography, mesh gradients, flat brand blocks, glass UI,
two faces) and switches between them every 0.3–1.5 s, tied together by one grammar (§1.21, RL33). Every number comes from those studies (light crops in `light/`, frame strips in `f/`). It is a style chapter of /climax-launch: the formula,
the user's taste, CLAUDE.md, borderless-space, camera-style and texture-motion Part 0 (sharp text, readable holds, no
jumps) still decide everything else. **Re-derive the colours, words and objects from each brand.** Take the grammar, not
Gains' mint, its words or its referral tree.

**Sound:** no SFX (climax-launch/SOUND.md, BANNED SOUNDS). Music and voiceover carry it. Nothing was taken from the
reference's sound.

## 0. The film in one line
One continuous take through a near-black grid space. **One gradient object carries the whole story**, and **the light
inside it never stops moving**. Labels type themselves in bracket tags. The camera holds still while light, carets and
counters move, then whips or dives in short bursts on the beat.

## The luxury finish (always; approved by the user on the i'llTip film)
Every Rune Labs film is finished with the luxury look. This is the full rule set, the same as
`../climax-launch/LUXURY.md` (keep the two in step). Working code: `videos/illtip-film/proof` and `videos/illtip-film/v2`;
references: `videos/reference/premium-light/sheets`. Take the grammar; re-derive colours and shapes from each brand.
How it fits the families: living light (Gains), colour rooms (Grainient), physical rooms (Vale) and block-first (jusk)
take all of it; the gradient carrier and the four-lobe light are drawn with the light engine (L1). Marklo's editorial
paper look keeps its no-glow rule, but still takes the 3D element (L2), the rich type (L4) and the one-word rule (L6).

### L1. Nothing is sharp: things are made of light
- **The cheap look is flat vector shapes with hard edges on a flat ground.** The user rejected it. Every hero shape is
  drawn as **light**, not as a filled vector: a WebGL fragment shader draws signed-distance shapes (circle, crescent,
  rounded rectangle, the brand's own shapes) with
  - a **hot core** (the shape's fill, slightly whiter in the middle),
  - a **three-step glow**: `exp(-d/10)*.5 + exp(-d/50)*.3 + exp(-d/220)*.12` (tight, medium and a wide room glow),
  - a **soft filmic roll-off**: `col = 1 - exp(-col * 1.15)`, so highlights bloom instead of clipping.
- **Shapes morph as light.** One light shape becomes the next (crescent → disc → card) by mixing distance fields, and
  cools to white as it becomes UI. The DOM card is then **developed out of the light**: the light rect fades
  (`fill k`, glow `.12 + .55k`) while the real card comes in (`opacity (1-k)*1.3`, `brightness(1 + 1.5k)`).
- **Pieces converge as light.** Parts that fly in to build the logo are light crescents that brighten as they arrive
  (fill grows with progress), drawn only once their flight starts; a short flash on the landing hands over to the 3D
  logo.
- Text stays sharp and readable (texture-motion Part 0). Only shapes, grounds and light are soft.

### L2. A little real 3D (one element, not a 3D film)
- Add **one small 3D element**: usually the logo. It is what made the film feel premium. Keep the rest 2D.
- Build it from the **real logo**: extrude the brand's own outlines traced from the real PNG (contours eroded ~6 px and
  smoothed, so rims are clean), deep round bevels (thickness 14, size 6, 16 segments), and project real artwork (the
  globe, a photo, an icon) straight onto a dome or face. Never redraw the logo.
- Materials: **solid brand colours** (not pastel), `MeshPhysicalMaterial` roughness ~.4, clearcoat .7–.8.
- Light it like a product shot: orthographic camera, `NoToneMapping`, `RoomEnvironment` at **.12** (stronger washes it
  out white), ambient .75, a warm key .85, a cool rim .9, and **one moving glint** (a point light that rolls over the
  bevels at the landing and again near the close).
- It turns slowly on springs, keeps a small float, and lands centred.

### L3. The room is lit, not filled
- Ground: near-black ink with a **tinted ambient pool** (the room colour of the beat, not a flat fill), a soft floor
  glow that breathes slowly, and **far bokeh**: a few out-of-focus lights in depth that move with the camera (parallax).
- **Light pools** sit under and behind the hero (a soft pool behind the logo, a gold pool under the person who tips).
- Room colour changes with the story by changing the ambient tint and pool, never by a hard edge (borderless-space).
- Rim-light passes travel along an edge and die away. No static glow on chrome, no light leaks, no colour ray streaks
  (removed from i'llTip: they looked cheap).

### L4. Rich materials on type
- **Gold is a deep gradient**, not yellow: `#6e3f06 → #c07d14 → #e9a92c → #fbe3a0 → #e7a62a → #b8730f → #7d4a08 →
  #cf8f1f → #f2c860 → #ad6d12`, with a highlight that moves across it.
- On light grounds the wordmark is **ink with depth**: a vertical gradient `#2a3654 → #121a31 → #070b18` and a soft
  coloured shadow `0 14px 30px rgba(30,70,130,.16)`, not flat black.
- One display face and one UI face; the brand's serif for the emotional word if it has one.

### L5. The light ending
- The film can end in **light**, not on a dark gradient: a very light, whitish sky blue floods out from the logo on the
  last drop (a spring-driven radius, heavy preset), with a **white pool behind the mark**, a **soft contact shadow**
  under it, a sky that keeps breathing slightly, and a **flood front that is light, never grey**.
- The logo and wordmark switch to their light-ground materials (ink wordmark, deeper gold) as the flood passes.
- Whatever else is on screen leaves before the flood (cards shrink away on springs), so the lockup is alone and centred.

### L6. One object, one word (no doubles)
- When a word becomes the logo or wordmark (a typed "I'll tip" that turns gold and bold), **that same word stays as the
  wordmark**. Never roll it away and bring in a second copy: the user saw that as a glitch.
- Centre the lockup on the real width of what stays (logo + gap + that word).

### L7. Checks before showing
- Stills at every landing and at the close: are any shapes hard-edged? Is anything flat-filled that should be light?
  Is the 3D blown out white or pastel? Is the gold yellow instead of deep?
- flow_check: no jerks above ~10, no stillness, no pops; `--centre` on the closing lockup within 8 px.
- When the user says "cheap", look first for hard edges, flat fills and flat grounds.

## Directing the storyboard (read first)
Before any beat is built, write the storyboard with `STORYBOARD.md` in this folder: the director's chapter learned
from all five films. It sets the grammar family for the brand (living light, colour rooms, physical rooms, block-first,
editorial develop), the story spine, meaning → object choices, the colour score, the measured spacing and density
rhythm, movement and carriers per beat, the camera route, pace, the beat card and the self-check targets. The sections
below are the devices it picks from.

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

### 1.21 (J) Block-first: the brand colours are the light
- Every element arrives as a flat block of one of the logo's colours (jusk: teal, coral-pink, pale yellow, mauve),
  the size of what it becomes, then becomes it (RL33). The same four colours are the duotones, the tags, the logo
  pieces and the gradient rooms: light, grade and graphics all come from the logo.

### 1.22 (J) The grade is the transition (duotone develop)
- Photos never cut in at full colour. They arrive as a two-tone duotone in the brand colours and **develop** to natural
  colour in steps: yellow-pink → teal-mauve → teal-tinted → natural, ~0.65 s for a hero photo (hue 175° → 80°),
  0.2–0.5 s for small tiles. They leave by going back to duotone. Build it as a track() of a duotone-mix uniform with
  one spring per step (snappy), never a linear fade.

### 1.23 (J) Room snap per emotion
- Flat mesh-gradient rooms, one per feeling: teal = calm and the promise (open and close), pink = pressure,
  yellow-green = overload (with a 1.3x zoom step), white = the brand, cream = the warm human answer, photos = reality.
- The room lobes shift only in the first 0.2–0.4 s after the snap, then settle; the calm room keeps flowing (its band
  moves ~9 % of the frame width and grows from 11 % to 35 % of the area over 1.7 s, ease-out) while the type holds.
- Brightness alternates bright flat room / dark photo and never stays at one level more than ~2.5 s
  (white .99, teal .63, pink .76, yellow .83, photos .26–.50, cream .95).

### 1.24 (J) Shots brighten as they fill; glass carries the brand gradient
- A photo shot climbs in brightness as UI fills it (phone shot L .26 → .46 over 2.4 s, with the push-in), so it hands
  over to the next bright room.
- Glass cards and grid cells are filled with the brand gradient (light top-left, brand colour bottom-right); even the
  counter digits carry a small highlight. Photos are picked for strong practical light (windows, lit menu boards,
  lit shelves) and the type sits in the bright part.

### 1.25 (J) Words cool into place
- New words arrive pale yellow (the brand's light colour) or as a ghost and settle to their final colour (white on the
  room, grey on cream) over 0.2–0.3 s, left to right. The reverse of Grainient's heat (§1.9). No glow, no bloom.

### 1.26 (M) Everything develops: pastel first, true colour second
- One rule for every object: it arrives in cool pastel (lavender-blue, hue ~216–224°; or pink, mint, butter, sky) and
  develops into its true colour. Photos develop to their natural warm hue in **0.2–0.4 s** (measured at 9.7, 20.3 and
  28.4 s: hue 224 → 29, 220 → 26, 217 → 30). Words arrive pale lavender and darken to ink; form values type pastel and
  darken; cards arrive pink-tinted and desaturate to white; the logo mark builds in pastel bars and turns black last.
- It is a colour change with geometry moving at the same time (drop, sharpen, mosaic), never an opacity fade.
- Marklo's version of jusk's duotone develop (§1.22), generalised beyond photos. Derive the arrival tint from the
  brand: cool pastel for a calm, editorial brand.

### 1.27 (M) Paper and brown: the ground never glows
- Three grounds only: warm off-white paper (L ~0.95, saturation 0.02, a 30° warm cast), chocolate brown (hue 23–30°,
  constant), black for the end. White rooms hold 97–100 % white pixels with zero colour for whole seconds; all colour
  lives in the objects.
- Brown rooms are lit only by what sits in them: a white card landing lifts that quadrant's light from 0.20 to 0.54.
- Thin light hairline guides rule the brown room like a magazine grid. They never animate. (Under borderless-space they
  are part of the space, not scene borders: run them past the frame edge.)

### 1.28 (M) Drifting pastel blobs on paper
- The opening (and closing) room: defocused pastel blobs (grey-teal, butter, pink) bloom in over ~3 s (white share
  1.00 → 0.76, peak saturation 0.08 → 0.25) and wander slowly (centroid moves ~10 % of the frame). Tiny white dots ring
  the type; blurred pastel photo patches drift through. Never hard-edged.

### 1.29 (M) Mosaic in, tiles out (re-measured frame by frame from Marklo 9.3–10.3 s; approved by the user on Padding)
- **One photo, never a mix.** The mosaic is cut from the SAME photo that then develops. Never tiles of several
  different images, never one saturated tint per tile: that gives sharp square edges (the user rejected it).
- **Pale, soft tritone (the colouring).** Every tile maps the photo's light through one gradient: darks to a pale
  sage-slate (#a9c3cb), mids to a pale blue (#b0c8f0), lights to a pale pink (#ecccea), the range squeezed into
  the top third of brightness (sampled values 175–235). The photo is softened (~2.5 px blur at 1080p) before the map.
  Neighbouring tiles share the same tones, so no square border reads; low contrast, no hard edges.
- **The grid (the geometry).** Big square tiles about 1/9 of the frame width (219 px at 1920 wide: a 9 × 5 grid,
  centred). Thin light hairlines (white ~55 %, ~1.2 px) show between tiles while the mosaic builds, like the grid
  room's lines continuing.
- **The build (the light arriving).** Tiles land in random order over ~0.5 s, each in one frame (no fade, no slide).
  About a quarter flash a flat pastel block (pale blue, pink, sage or lavender) for 1–2 frames before the image
  lands. The previous room (white grid) shows through the gaps; the last line of type may still sit there.
- **The merge and develop.** When the grid is full, the whole photo holds in the tritone (~0.25 s), then develops to
  true colour in one-frame steps over ~0.2–0.4 s (devS). Ghost text inks over it after.
- Colour leaves as tiles flipping to white (coloured share 0.5 → 0 in ~0.4 s). Never a fade. Keep the tile steps
  clean so it never reads as a glitch.
- Code: videos/padding/film3/film.js (TINTS[5] tritone in duo(); scene 3 mosaic).

### 1.30 (M) One gradient object
- Only one object carries a full gradient (Marklo: the send button, pink → butter); it becomes the carrier into the
  next room. Only the logo mark and one inline glyph are also pastel gradients.

### 1.31 (M) Hand-drawn light marks
- The only drawn strokes are hand-drawn: a squiggle under the key word, a dash, lassos around list items, always in
  one accent pastel (pink) or cream on brown. They draw on (stroke reveal) in 0.3–0.5 s.
- **The dash under a key word (measured):** a cursive loop-run like a quick "ʍʍʍ" (a prolate trochoid of ~5 small loops),
  slanted up to the right, with a rising lead-in and a long flat tail; ~.06 em thick; drawn left to right in ~0.33 s;
  sits below and right of the word; it stays through the words' exit and goes with the cut.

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
- **(J) Carrier chains from jusk:** dot → photo tile → strip → duotone pile; yellow block → word; yellow bar over the
  sentence → white input pill; pills → flat colour blocks → duotone photo; teal block → empty glass tile → counter card;
  brand squares → logo letters (twice: on white, then inside a photo); teal block eats a word → ghost of the next word;
  teal panel (half, then half) → the opening room.
- **(M) Carrier chains from Marklo:** white rectangles → real UI cards; pastel tiles → one photo → developed photo;
  photo → card that shrinks aside → type; scene → white tiles → "Introducing"; logo mark → backspaces the word → logo;
  curved arc → prompt pill; send button → gradient tile → arrow → next room; pastel slabs → white cards; UI → pastel
  tiles → type; inline glyph → squares → photos inside UI; arrows → line → logo node → integrations wheel.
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

### 3.7 (J) jusk type grammar
- **Two faces:** a light geometric sans for the voice line; a **serif italic for the one idea word per scene**
  ("Training", "Information", "Operations", "AI"), set white over the photo. Three levels still: idea word, voice
  line, UI label.
- **Block-to-word typing:** each word appears as a pale block of its own width, then becomes the word, a little high,
  and drops onto the baseline; the line re-centres as it grows (centred group, house rule).
- **Exit:** one bar covers the finished line in a frame (RL35), or a block eats the word from the right.
- **Focus dots:** four small white dots at the corners of the active line; they die when the line becomes an object.
- **Fixed sentence, swapping keyword** (RL47) and **photo as a word** (RL46).
- **Voice-led**: voice and music at equal loudness; the voice stops exactly where the picture resets.

### 3.8 (M) Marklo type grammar (editorial)
- **Two faces:** a thin high-contrast serif is the voice of the film (questions, promises, lists); a grotesque sans is
  for product words and the logotype. Three levels still: serif line, sans product word, UI label.
- **Offset-snap-ink (measured frame by frame, approved by the user on the Padding film):** a word APPEARS whole, with no
  fade and no grow, off its slot: raised like a superscript or dropped below the baseline by ~.6–.75 em (no sideways
  offset), in the room's pale tint. It HOLDS 3–5 frames, SNAPS onto the baseline in ~2 frames, then INKS over ~4–6
  frames. The line re-centres in a 1–2 frame snap the frame a word appears; never a glide. The coming words can wait as
  a pale ghost cloud scattered around their slots ("Execute like bigger brands") and snap in one at a time.
- **Colours (sampled):** paper #f6f2f0; ink is a warm near-black #2c2826, never blue-black; brown room #40332a. The pale
  arrival tint follows the room: slate-lavender ~#8f98c2 on paper, pink ~#d8c0d8, sage ~#a9ada9, pink then cream on
  brown. Hand-drawn dash pink #d68fb4.
- **Italic flicker:** alternate letters inside the word turn italic for ~1 s after it arrives, then all return to roman
  (use once or twice).
- **Small typographic jokes:** a tiny superscript word ("in"), a pink dash, a squiggle under the key word.
- **Jump cuts, never floating (user rule):** type never glides. Its clock runs in whole 30 fps frames and every change
  is a cut between held states: appear off the line, hold ~4 frames, one half-way frame, on the line; pale, mid, ink in
  one-frame steps; the line re-centres on the frame a word appears. The camera is locked while type builds and moves
  only in short bursts between beats.
- **Exits are cuts (user rule):** the old text disappears on the exact frame it leaves: no fade, no scatter, no slow
  exit, and never under or over the next text. Time the exit to the frame the next text or room arrives. Other exits:
  a line backspaces; tiles flip to white.
- **Micro-life never touches type:** the brown room's pastel confetti (10–25 px rectangles that hold, then jump on steps)
  and any patches stay at the frame edges, never over a word.
- **Selection-handle heading:** a pastel gradient heading with four black corner dots that expand outward, then it
  darkens into the real UI heading.
- **Voice-led:** the screen types the voiceover's own words in step with it; voice ~6 dB over the music until the logo,
  then level; the voice rests only for the integrations wheel and the end card.


### 3.9 (M) Type over a busy photo, the logo alone, fonts (approved by the user on Padding)
- **Type over a busy photo:** the photo recedes when the type speaks. On the frame the line arrives it steps darker and
  softer in one-frame steps (blur 0 → ~7 px, brightness 1 → 0.68 over 3 frames), and a soft edgeless dark pool
  (radial, ~50 % at the centre, no box, no edge) sits behind the words. White type; waiting ghost words a muted
  mauve-grey (#a99ea6), clearly behind the inked ones. When the line cuts, the photo is sharp again.
- **The logo alone on screen** builds tiny like the reference (mark bars, then letters, 2 frames each) but at 1.5 × the
  reference size: 60–66 px high at 1080p, the URL under it in the sans at 36 px.
- **Fonts:** the reference's own. Marklo = Kalice Regular (serif voice; Margot Lévêque, commercial: the user supplies
  the file, kept out of git at videos/<film>/assets/fonts/Kalice-Regular.ttf) + Geist (sans and UI, SIL OFL).
- **Format:** 16:9, 1920 × 1080, when the reference is 16:9 (the user rejected a 4:5 version of a 16:9 reference).

### 3.10 (M) The Padding text rules (approved by the user on Padding "11:48 pm", draft 11; code: videos/padding/film3/film.js `sline`)
Everything about the text in that film, in one place. Use it whenever a film uses this text style.
- **Faces and weight:** serif voice Kalice Regular (fallback Newsreader 340) for every spoken line; Geist 500 for the
  sans lines (the grid room) and all UI labels. One serif, one sans; no third face.
- **Sizes at 1080p (measured from Marklo × 1.687):** centred hook and closing lines 64 px; centre lines in a room 50 px;
  lines over photos 44 px; top-left serif lists 42 px; the one big line 72 px with its small lead-in at 30 px
  ("The way you" / "run it didn't."); the gathering cloud line 60 px; sans line 50 px; logo alone 60–66 px high;
  URL 36 px.
- **Layout:** a line is one centred group (it re-centres on the frame each word appears) or left-aligned at a fixed
  x in the brown room (x 150, lines 66 px apart). Text never sits on a face in a photo; over photos it goes to the calm
  side (wall, sky). One line speaks at a time.
- **How a word arrives (jump cuts, §3.8):** appears whole off the line by ±0.6–0.75 em (up or down, never sideways), in
  the room's pale tint → holds 4 frames → one half-way frame → on the line → inks pale, 50 %, full in one-frame steps.
  Clock quantised to 30 fps (qt, stepTo): nothing glides, nothing fades.
- **Ghost lines (over photos, second lines):** the coming words wait pale in their exact slots and ink in place, in
  order, on the voice. Pale tints: lavender #8f98c2 on paper, rose #e7aecb then cream #ede6d6 on brown, sage #a9b8ad on
  the developed photo, mauve-grey #a99ea6 on the receded market photo, pink #efc4dc for the gathering cloud.
- **Patch carriers on key words** ("pm.", "WhatsApp,", "night.", "itself.", "six."): a blurred two-pastel rectangle
  jumps in from the frame edge on twos (3 held positions over 8 frames), the word shows white inside it, the patch is
  cut away in one frame, the word is left slightly soft for 2 frames, then inks.
- **Italic flicker:** on one word per line at most ("11:48", "grew.", "didn't.", "Lagos."): one or two letters turn
  italic from 6 to 27 frames after landing.
- **The hand mark:** a cursive loop-dash (prolate trochoid, ~5 loops, lead-in and tail) under the key word, drawn left
  to right in 10 frames, in the room's hand colour (pink #d68fb4 on paper, cream on brown, white on photos, rose under
  "didn't."). It stays until the line cuts.
- **Sans line with inline apps:** words step in with the ink steps; real app discs (notebook, WhatsApp, Excel,
  Sheets) pop in overlapping inside the sentence; the line then backspaces one item every 0.1 s from the right.
- **Gathering cloud:** the words wait scattered as pale pink ghosts, each snaps into the line on its word; an inline
  glyph of three gradient squares pushes the line apart, then the words cut and the glyph splits in 2-frame steps.
- **Two-line list (brown room):** line 1 builds by jump cuts; line 2 waits as ghosts in place and inks on the voice.
- **Text over a busy photo:** the photo recedes (§3.9): darker and softer in one-frame steps, a soft edgeless shade
  behind the words.
- **The logo and URL type:** the mark's bars arrive one per 2 frames, then the name is revealed letter by letter (2
  frames each); padding.tech types one letter per 2 frames under it.
- **Exits:** the line is cut on the exact frame the next line or room arrives. No fade, no overlap, ever.
- **Camera with text:** locked while a line builds; it moves only in short camMove bursts between lines.
- **Sound for the text (this film's approved sound):** one short bright burst on every word as it appears and on every
  backspace step (the four bursts of Padding sound #4, taken from the Marklo reference, take turns); a chime on the first
  word of every sentence (Padding sound #12, the Marklo logo chime); the whole burst clip on the logo build and the URL
  typing. Never the rapid typing-keystroke texture (the user removed it). Build: videos/padding/film3/sound/sfx_ref.py.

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

### RL33. (J) Block first, then the thing
- **Says:** everything here is made of the brand.
- **Make it:** a flat block in one of the logo colours, sized to the target, snaps in (snappy spring, 2–3 frames),
  holds 1–3 frames, then the target replaces it from inside (word, pill, letter, glass tile, tag). A tag arrives
  before its photo. Exits run the other way: a block grows over the thing from one side and leaves.

### RL34. (J) Dot → tile → collage strip
- **Says:** many real people.
- **Make it:** 2–4 px brand-colour dots on white each grow (stepped on twos) into a duotone photo tile; tiles pack
  into a horizontal strip and develop to colour 0.3–0.5 s after landing; the camera rides the strip and pushes into
  the last portrait; exit by re-duotone and a shrink into a pile.

### RL35. (J) Block wipe-out becomes the next object
- **Says:** that question, again.
- **Make it:** one pale bar covers the whole line in one frame; 3 frames later the bar turns white, rounds and drops
  into the chat input (default spring). The focus dots die with it.

### RL36. (J) Parallel typing inputs
- **Says:** the questions never stop.
- **Make it:** real chat inputs (the product's own) type word by word at once, at different offsets; each send arrow
  springs in when its question finishes (or just before); pills bleed off every edge; new ones type into the gaps.

### RL37. (J) Room snap plus zoom step
- **Says:** it's getting worse.
- **Make it:** on an audio onset the room snaps to the next emotion colour (§1.23) and the whole layer steps 1.3x
  larger in the same frame. Use twice at most in a row, then release.

### RL38. (J) UI dissolves into reality
- **Says:** this is real life.
- **Make it:** the pills become flat colour blocks of the same size, which slide aside in steps and uncover a duotone
  photo that develops (§1.22). One block shrinks into the first glass card.

### RL39. (J) Live counters in glass cards
- **Says:** it keeps costing you.
- **Make it:** 2–3 glass cards grow from empty gradient tiles (title first, then the number); counters start at 0,
  tick every frame at different rates and staggered starts; small status pills ("Paid") grow under them; the camera
  pushes in with small bursts at the peaks.

### RL40. (J) Chat-bubble storm
- **Says:** everyone needs you at once.
- **Make it:** message bubbles pop around a real person: 1 frame as a sliver, then full size with text, one every
  0.25–0.4 s, alternating sides, 6–8 in all; the camera drifts down and pushes in the whole shot; the shot brightens.

### RL41. (J) Stepped blocks → logo
- **Says:** here's the answer.
- **Make it:** the four brand squares jump on twos around a white room, swap places, line up at centre and become the
  letters one by one, colour first then the final ink; the mascot or mark keeps the last frames alive.

### RL42. (J) Reflowing glass grid over photography
- **Says:** it holds everything your team does.
- **Make it:** a 1 px white grid with small + crosses splits the photo into ~4x3 cells; some cells fill with
  brand-gradient glass; real UI grows inside cells (empty tile → title → body → button); one serif-italic word per
  shot. On each cut the grid reflows (cells resize and swap on a spring) while the UI persists.

### RL43. (J) Match cut inside one action
- **Says:** closer.
- **Make it:** cut from wide to tight on the same action while the graphics layer stays still. Counts as a hard cut.

### RL44. (J) Logo assembled inside the photo
- **Says:** one place.
- **Make it:** the brand squares run in inside the photo scene to a corner and become the wordmark in white, with the
  tagline typed beside it; UI stays in the grid cells.

### RL45. (J) Split-word glass reveal
- **Says:** here's what it really is.
- **Make it:** the headline ("A private | AI") slides apart; a frosted glass band opens between the halves; the support
  line writes into the band. Over live footage (moving steam), camera still.

### RL46. (J) Photo as a word
- **Says:** every single one.
- **Make it:** a small photo sits inside the sentence like a word, with 4 corner dots, and swaps portrait every 3 frames
  with a random ±4° tilt (seeded); the words reflow to its width (springs).

### RL47. (J) Fixed sentence, swapping keyword
- **Says:** whatever the case.
- **Make it:** the centre word changes (Role → Location → Permission): the old word is eaten by a block, the new one
  arrives as a pale ghost and darkens. Each keyword has its own tag colour; tags and duotone photos gather around it
  and develop. The camera pushes in, then pulls out to release them.

### RL48. (J) Two-step panel wipe to the bookend
- **Says:** back to calm.
- **Make it:** a panel of the opening room covers the left half, then the right half 3 frames later; the last line
  cools from pale yellow to white left to right; end on the opening room with its light flowing.

### RL49. (M) Drop-and-develop word
- **Says:** a calm, considered voice.
- **Make it:** each serif word springs down 6–10 px from above (default, no overshoot) arriving pale lavender; its
  colour tracks to ink over 0.2–0.3 s as it lands. Words build left to right; the line stays a centred group.

### RL50. (M) Italic flicker
- **Says:** the word is alive / being decided.
- **Make it:** 1–2 letters swap italic ↔ roman for 2–4 frames while the word builds; at most twice in a film.

### RL51. (M) Hand-drawn underline
- **Says:** this is the problem word.
- **Make it:** a pink squiggle (or a short dash) draws under the key word in 0.3–0.5 s, left to right, as the word lands.

### RL52. (M) Paper blobs
- **Says:** soft, open, human.
- **Make it:** §1.28. Defocused pastel blobs on paper, wandering; a ring of tiny white dots around the type.

### RL53. (M) Scatter exit
- **Says:** scattered, disorganised.
- **Make it:** the sentence's words drift apart along their own spring vectors and cool to lavender before the room
  changes.

### RL54. (M) Rectangle-to-UI assembly
- **Says:** the product is being put together.
- **Make it:** plain white rectangles spring into place (snappy, tiny overshoot), then fill with the real UI card
  content; images inside arrive pastel and develop (§1.26).

### RL55. (M) Duotone develop (everything)
- **Says:** it becomes real.
- **Make it:** §1.26. Pastel duotone → natural colour in 0.2–0.4 s, on photos, cards, words and the logo.

### RL56. (M) Logo pile and backspace
- **Says:** too many tools.
- **Make it:** real partner logos pop in one by one, overlapping, beside a typed word; then the whole line backspaces
  them away from the right.

### RL57. (M) Mosaic reveal
- **Says:** many sources become one picture.
- **Make it:** §1.29. Big grid cells of ONE photo land in a pale soft sage/blue/pink tritone (no hard tile edges, light
  hairlines between), the full photo holds in the tritone, then develops to true colour.

### RL58. (M) Ghost words
- **Says:** the thought is completing.
- **Make it:** the rest of the sentence waits as pale ghost words; each inks in as the voice reaches it.

### RL59. (M) Card shrinks to reveal type
- **Says:** let's zoom out to the idea.
- **Make it:** a full-frame photo springs down into a card and slides aside (default spring) making room for the next
  words, which arrive with a small superscript word and a pink dash.

### RL60. (M) Pixel dissolve to white
- **Says:** clean slate, here's the answer.
- **Make it:** the scene breaks into grid tiles that flip to white in a staggered sweep (~0.4 s), revealing the next
  words. Clean steps, never glitchy.

### RL61. (M) Backspace by logo
- **Says:** this replaces that.
- **Make it:** the logo mark arrives at the end of "Introducing" and backspaces it; the name types beside the mark
  while the mark develops from pastel bars to black.

### RL62. (M) Ghost card sharpens
- **Says:** it comes into focus.
- **Make it:** cards enter as soft, blurred pink rectangles and sharpen (blur 12 → 0 px) into the real UI as they land.

### RL63. (M) Bending prompt pill
- **Says:** just ask.
- **Make it:** the input pill arrives as a curved white arc that straightens (spring on the bend), then the prompt
  types inside it.

### RL64. (M) Button becomes the carrier
- **Says:** one click starts everything.
- **Make it:** macro on the real send button; the cursor clicks; the button tints from black to the film's one
  gradient, tilts, flies and becomes the arrow tile that opens the next room (§1.30).

### RL65. (M) Selection-handle heading
- **Says:** this is the document.
- **Make it:** §3.8. A pastel gradient heading with four black corner dots that spring outward, then it darkens into the
  real heading; fields appear; values type pastel then darken.

### RL66. (M) Tinted slabs to cards
- **Says:** everything is generated for you.
- **Make it:** companion cards enter as flat pastel slabs (pink, mint, butter, sky) that desaturate into white cards;
  their images develop.

### RL67. (M) Inline glyph that splits
- **Says:** the brand's building blocks.
- **Make it:** a small glyph of three pastel gradient squares sits inside the sentence; when the words leave, it
  splits into squares and dots; the squares become photos that land inside UI cards and develop.

### RL68. (M) Lasso list
- **Says:** the jobs it takes off your plate.
- **Make it:** short serif commands, each looped by a hand-drawn cream lasso drawing on, staggered 0.3 s.

### RL69. (M) Arrows to the node
- **Says:** it connects to everything.
- **Make it:** a run of four pastel arrows streams right while the sentence slides out left; the arrows stretch into a
  thin line that ends in the logo node.

### RL70. (M) Wheel carousel of integrations
- **Says:** works with your stack.
- **Make it:** the real integrations list rolls vertically like a wheel tied to the node by the line; the centre row
  is white and bold, the rows above and below fade and shrink with distance.

### RL71. (M) Counters on everything
- **Says:** results.
- **Make it:** every number counts up on the real dashboard ($41 → $9,592); gauges fill with it. Same as §3.4.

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
- **(J) Flat rooms and photos:** white, cream and emotion-coloured mesh gradients alternate with full-bleed photography.
  Under borderless-space, the grid and glass cells are lit UI inside the space, not scene frames; the half-screen
  panel wipe has a hard edge, so prefer a flood for it unless it is one of the 2–3 big beats.
- **(M) Paper and brown:** warm off-white paper with drifting pastel blobs, and chocolate brown with hairline guides
  (§1.27–1.28); black only at the very end. The reference slides a brown half-room in at 38 s: under borderless-space,
  flood the brown in instead.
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
- **(J) jusk camera:** 46 % of frames still; gradient rooms and the logo locked off while light and type move; photo
  shots always push in 0.1–0.7 %/frame (bursts 1.8 %) with a slow drift; zooms happen as steps at cuts, never as moves;
  one fast strip pan at the open. ~13 hard cuts in 27 s, on audio onsets (~40 ms), not the beat grid. Under house
  rules: carry most of them with blocks (RL33, RL38, RL41) and keep 2–3 snaps.
- **(J) Pace:** something new every 0.25–0.5 s (word, pill, bubble, tick); each idea 1.3–3.5 s; the voice stops at the
  picture resets; the music swells under the reveals. Steps on twos are deliberate for "many" beats only.
- **(M) Marklo camera:** 47 % of frames still; holds while type speaks; decisive moves between scenes: pull-outs to
  reveal (×0.8 per 2 s), deep push-ins that close a scene (×1.4 then cut), big lateral pans while sentences and lists
  slide, vertical travel for the carousel. 12 hard cuts in 52 s, on music onsets (4–40 ms), not the beat; ~9 more
  changes carried by mosaics, tile dissolves, a shrinking card, the button carrier and the arrows. Under house rules:
  carry most cuts with those devices and keep 2–3.
- **(M) Pace:** a new event every ~2 s; voice leads at ~117 BPM music, voice ~6 dB over the music until the logo.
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

### Arc D (jusk's; adapt per brand)
1. Real people: dots → duotone tiles → developed strip.
2. The pain in words: block-typed line in the calm room; the bar becomes the input; it types the first question.
3. Escalation: room snaps (pressure, overload) with parallel typing inputs and a zoom step.
4. Reality: inputs → blocks → a duotone photo that develops; counters rise in glass cards; the bubble storm.
5. The answer: stepped brand blocks → logo on white.
6. What it does: the reflowing glass grid over three photos, one serif word each, real UI in the cells; logo again
   inside the photo with the tagline.
7. What it is: the split-word glass reveal over live footage.
8. Who it serves: the photo as a word; the fixed sentence with swapping keywords and coloured tags.
9. Close: "Instantly", the two-step wipe to the opening room, the last line cools; end on the promise.

### Arc E (Marklo's; adapt per brand)
1. The question on paper: drop-and-develop serif words, italic flicker, the squiggle; the words scatter.
2. The pain: brown room, rectangles → real cards with developing images; partner logos pile up and backspace away.
3. The turn: mosaic → one photo develops; "But what if…" with ghost words; the photo shrinks aside for "in one place?".
4. The reveal: tiles flip to white; "Introducing"; the logo mark backspaces it; the name types; the mark turns black.
5. Product: ghost cards sharpen into real UI; pull-out to the calendar; cursor click; counters.
6. The action: the prompt pill bends in and types; the send button becomes the gradient carrier into the brief.
7. Output: selection-handle heading; generate; brown room with tinted slabs becoming cards; dashboards counting up.
8. The promise: UI breaks into tiles; the line with the inline glyph; the glyph splits into photos in UI.
9. The jobs: the lasso list.
10. Close: back to the opening blob room; arrows → line → node → integrations wheel; logo builds; black.

## 8. Checklist
- Luxury pass done (LUXURY.md L7): no hard-edged or flat-filled hero shapes, the 3D element lit and not blown out,
  gold deep not yellow, one wordmark only.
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
- (J) Every element block-first in the logo's colours? Photos arriving as duotones and developing in steps? One room
  colour per emotion, flowing light in the calm room? Shots brightening as they fill? Words cooling from pale to
  final? One serif-italic idea word per scene? Real UI in glass grid cells? Steps on twos only for "many" beats?
  Most cuts carried by blocks, 2–3 snaps kept?
- (M) Every object arriving pastel and developing to true colour (0.2–0.4 s)? Ground without glow, colour only in
  objects? Serif voice with drop-and-develop words, sans for product words? Hand-drawn marks in one pastel or cream?
  Mosaic in, white tiles out, never glitchy? One gradient object as the carrier? Opening room returns at the close?
  Most cuts carried by devices, 2–3 kept; brown flooded in, not slid in as a panel?
- Camera: holds with moving light, bursts on camMove, dives towards a point, flat type, every change on a beat?
- No SFX. Borderless. Then the house loop: contact sheet (look at the light too), critique, flow_check, −14 LUFS.
