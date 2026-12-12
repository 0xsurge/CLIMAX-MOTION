# Rune Labs: directing the storyboard

The storyboard is where a Rune Labs film is won. In all five reference films (Gains, Grainient, Vale, jusk, Marklo) the
choice of elements, colour, spacing, movement and morphing is decided before anything is built. Building is execution.
This chapter is how to direct that storyboard: read the brand, pick from Rune Labs in your own way, and write beats that
only fit this brand.

Evidence: the five STUDY.md files plus a layout pass over every film at 4 fps (`videos/reference/storyboard-study/`:
`layout_measure.py`, `layout_4fps.json`). Numbers below come from there. The rest of Rune Labs (SKILL.md) holds the
devices; this file holds the decisions that put them in order.

## 0. The director's stance
- **You pick the direction.** Rune Labs is a menu, not a recipe. Each brand gets its own route through it. Never play
  one reference film back with new words.
- **One sentence first.** Write what the film says in one sentence and the one object that carries it. If you cannot
  name the carrier, you do not have a film yet.
- **Every beat must earn its place by meaning.** The element on screen does what the line says (§3). If the same beat
  would work for another brand, it is generic: change it.
- Then the fixed bar still applies: climax-launch, borderless-space, camera-style, CLAUDE.md, no SFX.

## 1. Pick a grammar family (the first decision)
Each reference film is built on one family. Choose one as the spine for the brand, borrow at most one more as a
secondary voice, and leave the rest.

| Family | From | The world is… | Carrier | Light | Fits brands that are… |
|---|---|---|---|---|---|
| **Living light** | Gains | one dark grid space, never leaves it | one gradient object (caret → button → orb → pill → bar → logo) | light turns inside the carrier; beads on lines; room tint | technical, network, money flowing |
| **Colour rooms** | Grainient | black, with one room colour per idea | waves, orbs, rings | auroras pour in; lit letters | creative tools, colour, design |
| **Physical rooms** | Vale | black / white / brand-colour rooms flipped by things | a brand shape that tumbles, pills, a token | halo, beams, matter → light | finance, tokens, a single hero object |
| **Block-first** | jusk | flat brand-colour rooms + photography + glass | flat brand blocks become everything | duotone develop; room per emotion | human, service, staff, many people |
| **Editorial develop** | Marklo | paper and one dark warm room, a magazine | rectangles, tiles, one gradient button | pastel → true colour on everything | marketing, content, commerce, calm premium |

How to choose: from the brand's meaning, not its category. Ask what the product *does to things* (connects, colours,
grows, answers, organises) and pick the family whose carrier does the same.

## 2. The story spine (shared by all five)
All five films follow the same seven moves. Proportions are measured on the reference timelines.

1. **Hook (0–3 s):** the product's own object or the viewer's pain as a question. Never a logo on a gradient.
   Gains opens on its own URL field; Grainient on a typing line; Vale on its brand shape; jusk on staff photos; Marklo
   on "Still planning your marketing calendar in a spreadsheet?".
2. **Pain or old way (voice-led films):** one visual metaphor per pain, escalating (jusk: same question → many pills →
   room snaps → counters → bubble storm; Marklo: scattered cards → pile of app logos).
3. **Turn:** one word or one object changes direction ("But", "But what if…", a dot that becomes an orb, the mosaic
   resolving into one photo).
4. **Reveal:** the logo lands early, at 14–38 % of the film (Grainient 14 %, Marklo 27 %, jusk 38 %), or the brand
   opens and closes the film (Vale). Gains, the shortest, saves it for the end. Choose by length: past ~30 s, land the
   logo before 40 %.
5. **Proof in the real product:** real UI, real logos, real numbers that count up. It arrives within the first quarter
   in voice-led films (Vale 21 %, jusk 22 %, Marklo 8 %), later in music-led ones (Gains 59 %).
6. **Range or benefits:** one beat per benefit, each a different device, with one room/light change each.
7. **Close:** calm, low density, often a bookend of the opening room or shape; ends on the logo or the promise line.

## 3. Choosing the elements (meaning → object)
The rule behind every strong beat in the five films: **the object performs the line.** Collected from the films:

| The line says | The object does | Film |
|---|---|---|
| it's open now / unlocked | the lock opens; the room floods with accent for 5 frames | Gains |
| share it anywhere | the orb sprouts spokes to globes | Gains |
| you earn from your network | a tree of pills; beads carry value up into your number | Gains |
| many become one, bound to you | a bar sweeps the field; the pills merge into one block | Gains |
| it evolved | letters roll: Grainient → Gradients | Grainient |
| a whole library | cards fly in from every edge, then lock into a ring | Grainient |
| but / the turn | a big word steps down in size, then the inner and outer frames swap | Grainient |
| something new inside | a dot between two words grows into an orb, then a portal | Grainient |
| it is a system | loose dots close into a ring around the words | Grainient |
| all in one place | coins spiral to the centre and become light | Vale |
| the token is born | matter → light points → burst → the token rises | Vale |
| not this (negatives) | red pills in a red-tinted room | Vale |
| it attracts more | orbs fly in on curved paths, magnet sticker | Vale |
| the same questions, again and again | many chat inputs typing at once, bleeding off the frame | jusk |
| the pressure keeps rising | the room snaps colour and the frame zooms a step | jusk |
| it costs you | counters in glass cards ticking every frame | jusk |
| every employee | the photo inside the sentence cycles through faces | jusk |
| by role, location, permission | a fixed sentence whose keyword swaps, with coloured tags | jusk |
| it's scattered | the words drift apart; cards spread across the room | Marklo |
| too many apps | partner logos pile up, then the line backspaces them | Marklo |
| one tool shows everything | mosaic tiles of one photo in a pale tritone fill the frame, then it develops (§1.29) | Marklo |
| just ask | the prompt pill bends in and types | Marklo |
| it does your busywork | a list of jobs, each lassoed by hand | Marklo |
| it connects to your stack | arrows → line → node → a wheel of real integrations | Marklo |

How to use it:
- Write each line, then its verb (opens, spreads, merges, piles up, resolves, swaps, connects). Choose an object
  that can do that verb in 0.3–1.5 s.
- **Real things for concrete nouns** (the product UI, partner logos, real coins, real photos of the product world);
  graphic primitives only for abstract verbs.
- **A small vocabulary per film.** Each reference uses 4–6 primitives and nothing else:
  - Gains: caret, pill, orb, line, bead, tag;
  - Grainient: wave, orb, ring, card, lit letters;
  - Vale: brand square, pill, orb, coin, sticker;
  - jusk: block, pill, glass cell, photo, tag;
  - Marklo: rectangle, tile, card, hand-drawn stroke, glyph.

  Name the film's vocabulary before writing beats, and derive it from the brand's logo and product UI.
- **One carrier links the vocabulary.** Write the carrier chain as one line before the beats (SKILL.md §2). Every
  primitive is either the carrier in a new state or born from it.
- **Birth before need.** The next object appears inside the current beat before it is needed: jusk's send arrow
  appears at "in", before the question ends; Grainient's orb is a dot between two words a beat early; Marklo's arrows
  run before the sentence leaves.

## 4. Choosing the colour (the colour score)
Draw the colour of every beat as a strip under the storyboard before choosing anything else about the beats.

- **Light regime switches every 2–3 s.** Measured per 0.5 s (dark / mid / bright): Grainient switches 19 times
  (median stay 2.5 s), Vale 22 times (2.5 s), Marklo 13 (3.0 s), jusk 7 in 27 s (2.25 s). The longest stays are 7–10 s,
  and only on the close or a long demo. Gains is the exception that proves it: it never leaves the dark, so it
  changes the **tint** of the dark instead (green after the unlock, teal for L2, cyan for the merged block, neutral for
  real UI). Pick one: change the room, or change the tint, every 2–3 s.
- **Every colour has a job, written in the storyboard.**
  - jusk: teal = calm promise, pink = pressure, yellow = overload, cream = the human answer, photos = reality.
  - Vale: green = reward, red = the negatives, blue = the partner, black = the system.
  - Grainient: blue = library, green = create/shader, red = AI/built for you, lime = the brand.
  - Marklo: pastel = not yet real, true colour = real, brown = the problem and the output, paper = the answer.
  - Gains: black = space, mint/cyan = value flowing, neutral = real UI.
- **One accent object carries the gradient.** All five give the full gradient to one hero object (Gains' carrier,
  Grainient's orbs and badge, Vale's token, jusk's glass, Marklo's send button). UI chrome stays flat.
- **Arrival colour ≠ settled colour.** Decide what new things look like on arrival (Grainient: hot lit letters; jusk:
  pale yellow or duotone; Marklo: pastel; Vale: blurred green) and what they settle to. This is the film's light
  signature; it is one line in the storyboard and applies to every beat.
- **Bright and dark alternate.** Never hold the same brightness level on two consecutive ideas, except on purpose for
  the close.
- Derive the palette from the brand with colour theory (climax-launch). The jobs above are examples of the method, not
  colours to reuse.

## 5. Choosing the spacing (layout, measured)
Measured from every frame at 4 fps (content box = 3rd–97th percentile of everything that is not ground):

| Measure | Gains | Grainient | Vale | jusk | Marklo |
|---|---|---|---|---|---|
| content box, median share of frame | 0.32 | 0.24 | 0.16 | 0.84 (photos full-bleed) | 0.24 |
| margins L / R / T / B | .18/.16/.22/.28 | .17/.19/.19/.29 | .24/.26/.31/.28 | .03/.05/.04/.06 | .20/.22/.28/.31 |
| frames with the content centred | 42 % | 81 % | 62 % | 82 % | 55 % |
| off-centre to the left / right | 27 % / 22 % | 8 % / 3 % | 19 % / 6 % | 14 % / 0 % | 30 % / 12 % |
| elements per frame, median (p90) | 9 (21) | 2 (9) | 4 (11) | 4 (12) | 4 (19) |
| a line of type in a hold: height × width | .18 × .30 | .14 × .31 | .17 × .38 | .14 × .13 | .11 × .19 |

What it means:
1. **Islands in a lot of space.** Outside photography, the content occupies only a sixth to a third of the frame,
   with 16–31 % margins on every side. The emptiness is the luxury. Statement type is small (3–4 % of frame height);
   a whole statement sits in a box about 30 % wide.
2. **Optically just above centre.** The bottom margin is the largest in four of five films (0.28–0.31) and the content
   centre sits a hair above the middle. Place the main group at the centre or slightly high, never low.
3. **Centred by default, left when there is a partner.** Text-only beats are centred groups (Grainient and jusk 81–82 %).
   When words share the frame with an object, the words go left and the object right (left-of-centre is 2.5–3×
   more common than right in four of the five films). Diagrams (Gains, Marklo product scenes) spread across the frame but stay balanced.
4. **Two layout modes, alternated.**
   - **Island:** one small centred group, 1–3 elements, lots of air (type beats, logo, turn words).
   - **Field:** the frame filled edge to edge and bleeding off every side (pill storms, coin rain, card rings, mosaic,
     logo piles, integration lists, full-bleed photos). Bleeding off the edge means "many" or "everywhere".

   Every film alternates them. Never two fields back to back without an island between them unless it is an
   escalation.
5. **Few elements, then many.** A calm beat holds 1–3 elements; a dense beat 9–21. The median frame has 2–9.
6. **Density rhythm.** Measured per second (calm / dense):
   - dense runs last 1–4 s (one 6–8 s escalation per film at most);
   - calm runs last 1–3 s;
   - the final 5–8 s are calm in every film.

   Plan the storyboard as a density curve: calm hook → dense escalation → calm turn → dense proof → calm close.
7. **A hidden grid.** Every film lays out on a grid and sometimes shows it faintly (Gains' dot grid, Grainient's tile
   lines, jusk's white grid, Marklo's hairlines). Elements snap to it; spacing repeats one unit. Under borderless-space,
   the grid runs past the frame and is never a border.
8. **One focal point.** In every frame one thing is brightest, largest or newest. Everything else is smaller, darker,
   ghosted or blurred. When type speaks, the UI recedes, and the reverse.
9. **Three type sizes with big jumps:** label (tags, UI) ~2 %, statement 3–4 %, hero 8–15 % of frame height, plus one
   macro moment per film where a single number or word fills the frame (Gains' "$864.60", Grainient's "Grainient",
   Vale's sticker words).

## 6. Choosing the movement and morphing (written into every beat)
- **Every arrow between beats is a carrier.** Write each transition as: carrier → transformation → arrival
  (TRANSITIONS.md). The five films carry about 9–20 changes with objects and keep the rest as hard cuts on audio
  onsets. Under house rules: carry everything, and keep 2–3 cuts for the biggest beats.
- **The change is planted inside the beat.** The carrier is already on screen before the change (a dot, a button,
  a bar, the arrows). Nothing enters from nowhere at a change.
- **Each beat has three motion lines:** how it enters, what keeps it alive in the hold (light turning, beads, a counter,
  a caret, drifting blobs, a develop), and how it leaves into the next carrier. A beat with no life in its hold is dead
  time.
- **Morph sizes:** shape morphs 3–8 frames; colour develops 0.2–0.65 s; typing 1–3 frames per character; counters on
  twos; holds 0.3–1.5 s. Pick these in the storyboard, per beat.
- **Escalation through repetition plus change.** The same device three times, faster and bigger each time (jusk's
  room snaps, Marklo's logo pile, Grainient's ground swaps at 0.33–0.63 s). Never the same device three times at the
  same scale.
- **Bookend.** The closing beat returns to the opening room or shape (Vale, jusk, Marklo, Grainient's badge). Plan it on
  page one.

## 7. Camera route (drawn on the map)
- Still while type speaks; moves at the change. Still share: Vale 26 %, Grainient 36 %, Gains 43 %, jusk 46 %,
  Marklo 47 %. Under house rules, holds keep a slow drift (camera-style).
- **Dive into the detail that starts the next beat** (Gains into "$626", Vale into the orbit, Marklo into the brief).
  **Pull out for "many"** (pills multiply, coins spiral, the calendar).
- Big lateral moves only when content travels (lists, strips, lines to a node).
- Draw the route as one path through the borderless map with timecodes (borderless-space).

## 8. Pace
- Something new every 0.25–1.5 s inside a beat; each idea lasts 1.3–3.5 s.
- **Voice-led (Vale, jusk, Marklo):** one spoken phrase per beat; the screen types the voice's own words; the picture
  resets where the voice pauses; music sits under the voice (by 6–16 dB) or level with it.
- **Music-led (Gains, Grainient):** changes on the beat or eighth-note grid; the music drops out for one demo beat where
  colour or UI is the event.
- Mark every beat with its voice phrase or beat number in the storyboard.

## 9. The director's procedure (write the storyboard in this order)
1. **Truth and carrier.** One sentence; the hero object; the carrier chain in one line.
2. **Family.** Primary family and at most one secondary (§1), with the reason from the brand's meaning.
3. **Vocabulary.** 4–6 primitives derived from the logo and the product UI; the real assets list (UI screens, logos,
   photos, numbers).
4. **Script into beats.** The brand's own words, 2–7 words per line; each line's job (hook, pain, turn, reveal, proof,
   benefit, close) along the spine (§2).
5. **Meaning → object** for every line (§3). Underline the verb.
6. **Colour score** (§4): room or tint per beat, each colour's job, arrival colour → settled colour, bright/dark rhythm.
7. **Layout per beat** (§5): island or field, position (centre / words left, object right), element count, type level,
   the focal point.
8. **Density curve:** check calm/dense runs against §5.6.
9. **Motion per beat** (§6): enter, life in the hold, exit → carrier. Durations in frames.
10. **Camera route** on the map (§7) and the **pace** marks (§8): voice phrase or beat for every change.
11. **Uniqueness test:** for each beat, would it fit another brand? If yes, change the object, the words or the colour
    until it does not.
12. **Self-check against the targets** (§11), then show the user.

## 10. The beat card (one per beat)
| Field | Example (Marklo beat 6, rewritten as a card) |
|---|---|
| # · time · voice phrase | 10 · 21.7–23.9 s · "Create a campaign for our new launch." |
| job | the action |
| meaning → verb | just ask → *ask* |
| object (carrier state) | the prompt pill (carrier) bends in and types; the send button is born at its end |
| room / light | warm photo; pill white; the send button turns to the one gradient on the click |
| layout | words left, photo right → then a macro on the button, centred; island; 3 elements |
| enter | curved white arc straightens (spring) |
| life in the hold | typing, cursor travel, pastel slabs drifting |
| exit → carrier | button tints, tilts, flies → becomes the arrow tile that opens the brief room |
| camera | push into the button (dive), lands centred |
| density | calm → dense on the click |

## 11. Self-check targets (from the measurements)
- [ ] Luxury look planned per beat (../climax-launch/LUXURY.md): which shapes are light, the one 3D element, the room pools, the ending.
- [ ] One carrier chain written; a vocabulary of 4–6 primitives; real assets listed.
- [ ] Hook in the first 3 s is the product's own object or the viewer's pain; no logo on a gradient.
- [ ] Logo lands before 40 % of a film over 30 s (or brand bookends).
- [ ] Real product proof inside the first quarter of a voice-led film.
- [ ] Every line has an object that performs its verb.
- [ ] Light regime or room tint changes every 2–3 s; every colour has a written job; one gradient object.
- [ ] Content box ~0.15–0.35 of the frame outside photography; margins ≥ 16 %; the bottom margin the largest.
- [ ] Text-only beats centred (within 8 px at lockups); words left, object right when shared.
- [ ] Islands and fields alternate; dense runs 1–4 s, calm runs 1–3 s, one escalation, calm close.
- [ ] Three type levels plus one macro moment.
- [ ] Every transition written as carrier → transformation → arrival; at most 2–3 cuts; carriers planted early.
- [ ] Every hold has life; something new every 0.25–1.5 s.
- [ ] Bookend planned.
- [ ] Borderless map with the camera route (borderless-space); no SFX.

## 12. The five storyboards, compressed (worked examples, never templates)
- **Gains (35 s, music, living light):** URL field types "alpha" → unlock flood → caret becomes the button → click →
  button tumbles into the orb → spokes to the globes → flat-to-3D snap, counter rolls → line draws "You" → the L1/L2
  tree with beads → dive into the number → the field multiplies → sweep merges it → rim-lit real dashboard swings in →
  highlight block steps through the table → ghost logo lights, name and URL type.
- **Grainient (77 s, music, colour rooms):** lit typing → flood → hero word → letter roll → shrink to a tile → real site
  → "Introducing" → logo draws, room swaps on the beat, coin-flip badge → library cards → ring → "But" → nested frames
  swap → scramble → dot → orb → portal into the shader → word rolls → backspace and burst → before/after → orb portal
  → prompt field in depth → live tint sweep → carousel → testimonial wall → dots → ring → concentric rings → badge →
  name.
- **Vale (62 s, voice, physical rooms):** brand fans → logo collapses into the square → curtain into the liquid →
  halo → pills → black room, words → coins spiral → light burst → token → real dashboard → card → dot → red "not"
  pills → green room stickers → radar dive → panel wipe → bubble dive → unlock → bars → orb → magnet → burst → partner
  logo → facts pills → URL types → words → blob → logo → fans bookend.
- **jusk (27 s, voice, block-first):** dots → duotone tiles → strip develops → teal room, block-typed question → bar
  becomes the input → room snaps with parallel inputs → blocks → duotone photo develops, counters → bubble storm →
  blocks → logo → glass grid over photos, one serif word each → split-word glass → photo as a word → swapping keyword
  → two-step wipe to the teal bookend.
- **Marklo (52 s, voice, editorial develop):** pastel question on paper → brown room, rectangles → cards → logo pile
  backspaced → mosaic → one photo develops → photo shrinks aside → tiles flip white → "Introducing" → logo → ghost
  cards sharpen → calendar → prompt bends in → button becomes the carrier → brief → tinted slabs → dashboards → tiles
  → glyph splits into photos → lasso list → blob room bookend → arrows → node → integration wheel → logo.
