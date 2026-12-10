# The luxury look (part of /climax-launch, approved by the user on the i'llTip film)

What made the i'llTip film read as expensive instead of "cheap, sharp" (the user's words). Approved on the premium
proof (`videos/illtip-film/proof`) and the full film (`videos/illtip-film/v2`). The working code lives there; take the
grammar and re-derive colours and shapes from each brand. The references the look was built from are in
`videos/reference/premium-light/sheets` (Mercury, Perplexity, Dia, Manus, xMoney, from posts.design).

Use it on every launch, promo and product film unless the brief asks for another look (texture-motion, editorial
paper). It sits on top of the house rules: springs, camMove camera, borderless space, real brand assets.

## L1. Nothing is sharp: things are made of light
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

## L2. A little real 3D (one element, not a 3D film)
- Add **one small 3D element**: usually the logo. It is what made the film feel premium. Keep the rest 2D.
- Build it from the **real logo**: extrude the brand's own outlines traced from the real PNG (contours eroded ~6 px and
  smoothed, so rims are clean), deep round bevels (thickness 14, size 6, 16 segments), and project real artwork (the
  globe, a photo, an icon) straight onto a dome or face. Never redraw the logo.
- Materials: **solid brand colours** (not pastel), `MeshPhysicalMaterial` roughness ~.4, clearcoat .7–.8.
- Light it like a product shot: orthographic camera, `NoToneMapping`, `RoomEnvironment` at **.12** (stronger washes it
  out white), ambient .75, a warm key .85, a cool rim .9, and **one moving glint** (a point light that rolls over the
  bevels at the landing and again near the close).
- It turns slowly on springs, keeps a small float, and lands centred.

## L3. The room is lit, not filled
- Ground: near-black ink with a **tinted ambient pool** (the room colour of the beat, not a flat fill), a soft floor
  glow that breathes slowly, and **far bokeh**: a few out-of-focus lights in depth that move with the camera (parallax).
- **Light pools** sit under and behind the hero (a soft pool behind the logo, a gold pool under the person who tips).
- Room colour changes with the story by changing the ambient tint and pool, never by a hard edge (borderless-space).
- Rim-light passes travel along an edge and die away. No static glow on chrome, no light leaks, no colour ray streaks
  (removed from i'llTip: they looked cheap).

## L4. Rich materials on type
- **Gold is a deep gradient**, not yellow: `#6e3f06 → #c07d14 → #e9a92c → #fbe3a0 → #e7a62a → #b8730f → #7d4a08 →
  #cf8f1f → #f2c860 → #ad6d12`, with a highlight that moves across it.
- On light grounds the wordmark is **ink with depth**: a vertical gradient `#2a3654 → #121a31 → #070b18` and a soft
  coloured shadow `0 14px 30px rgba(30,70,130,.16)`, not flat black.
- One display face and one UI face; the brand's serif for the emotional word if it has one.

## L5. The light ending
- The film can end in **light**, not on a dark gradient: a very light, whitish sky blue floods out from the logo on the
  last drop (a spring-driven radius, heavy preset), with a **white pool behind the mark**, a **soft contact shadow**
  under it, a sky that keeps breathing slightly, and a **flood front that is light, never grey**.
- The logo and wordmark switch to their light-ground materials (ink wordmark, deeper gold) as the flood passes.
- Whatever else is on screen leaves before the flood (cards shrink away on springs), so the lockup is alone and centred.

## L6. One object, one word (no doubles)
- When a word becomes the logo or wordmark (a typed "I'll tip" that turns gold and bold), **that same word stays as the
  wordmark**. Never roll it away and bring in a second copy: the user saw that as a glitch.
- Centre the lockup on the real width of what stays (logo + gap + that word).

## L7. Checks before showing
- Stills at every landing and at the close: are any shapes hard-edged? Is anything flat-filled that should be light?
  Is the 3D blown out white or pastel? Is the gold yellow instead of deep?
- flow_check: no jerks above ~10, no stillness, no pops; `--centre` on the closing lockup within 8 px.
- When the user says "cheap", look first for hard edges, flat fills and flat grounds.
