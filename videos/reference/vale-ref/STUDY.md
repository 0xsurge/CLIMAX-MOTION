# Vale ($VALE) launch film: frame-by-frame study

Source: `ref.mp4` (user upload). 1280x720, 30 fps, 1862 frames, 62.07 s. The last 0.6 s are black.

**It is voice-led.** I separated the audio with demucs: the vocal stem sits 16 dB above the music for the whole film, so
a narrator speaks throughout and the on-screen words follow the voice. The music sits under it at about 96 BPM.

**Correction (re-measured):** the first pass said "no hard cuts", but scene detection had run with its log silenced.
Re-run at info level, it finds about 10 hard cuts: 5.87, 17.47, 22.13, 35.73, 39.33, 45.67, 46.63, 49.2, 52.07 and
55.8 s. Most of them are the room snaps (black ↔ white ↔ green) at the end of a carrier move: the curtain, panel or
bubble carries the eye, and the room then snaps on the cut. Between cuts the film changes scene by morphs, wipes,
curtains, zooms and dives.

## How this was studied
- `sheets/overview_1fps.jpg`: one frame per second.
- `sheets/quarter_*.jpg`: 13 sheets at 4 fps (every quarter second, with absolute time).
- `f/s*.jpg`: 30 strips at 30 fps, every frame of every transition, each frame stamped with its number and milliseconds.
- `light/`: the light pass.
  - `light_per_frame.json` holds, for all 1862 frames: brightness, top and bottom bands, centre glow, coloured-pixel
    share, white share and dominant hue.
  - Crops: `petals_open`, `curtain`, `halo_pulse`, `rays_burst`, `red_room`, `green_white`, `orbit_glow`, `bolt_orb`,
    `blue_room`, `end_blob`.
- `camflow.json`: camera motion per frame.
- Beat grid from librosa; vocal/music split with demucs.

## The film in one line
A green token carrier (a little rounded green square) falls, floats, becomes pills, a token coin, a radar and a lit orb.
The world flips between three rooms: a **black room with stars**, a **white room with green fog**, and a **full green
sticker room**. Each flip is carried by something physical: a curtain dropping, a panel wiping across, a zoom into a
white bubble, or a card shrinking to a dot.

## Timeline (second by second)
| t (s) | What happens |
|---|---|
| 0.0–1.0 | **Open on the brand's own shape.** Four fans of stacked green half-discs (like paper fans or a sliced melon) sit at the frame edges, blurred, and open and turn while the camera pulls back. "Vale" (logo + wordmark) types in letter by letter, blurred to sharp, at frames 7–15. ✦ sparkles twinkle. |
| 1.0–1.3 | The fans swing away towards the edges and fade into black. "Vale" collapses: its letters break and the mark shrinks into **the green token square**, which starts tumbling. |
| 1.3–2.0 | "institutional-grade **stablecoin yield**" types top-left, blurred to sharp, with the last two words in green. The square tumbles down past drifting dust. |
| 2.0–2.3 | **Curtain:** a white plane drops from the top of the frame like a curtain (60 → 68, 8 frames), and the black becomes a black liquid sea at the bottom. The camera tilts up with the square as it falls into the sea. |
| 2.3–2.7 | The sea forms a **droplet peak** under the square (the liquid reaches up). Two black droplets hang between the peak and the square; it is a liquid simulation in 2D. "to" types above. |
| 2.7–3.6 | **The green halo pulses:** concentric soft green rings breathe out from the square (glow radius grows over ~20 frames). "to everyone." completes. |
| 3.8–4.3 | The square stretches sideways into a **green pill** (115 → 120). A red notification badge pops onto its corner, and the pill label types "No minimums". |
| 4.2–4.6 | The camera tilts up off the sea: the sea drops out of the bottom, the halo shrinks and dies, and we are in a pure white room. |
| 4.5–5.5 | A grey ball rolls in from the right, grows into a **black pill** "No complexity" with its own red badge. The two pills stack. |
| 5.6–5.85 | The pills blur and slide out, and the room snaps from white to black (frame 176). |
| 5.9–7.5 | Black room with stars. "Just the best stablecoin strategies" types word by word. Each word pops in **at a different baseline and size** (Just / the / best wobble up and down), blurred and green-glowing, then settles into one line. A green bracket outline draws round "stablecoin strategies". The camera pulls out until the line is tiny. |
| 7.6–7.8 | Huge blurred green letters whip across the frame ("in one place." at macro scale) and pull back into the line. **3D coins** (USDC, DAI, USDe, crvUSD and others: real stablecoin logos) tumble in from every edge. |
| 7.8–9.4 | "in one place." holds with coins tumbling around it, then "& at the center of it all". The coins spiral inwards, getting smaller. |
| 9.6–10.0 | **The coins become light:** they turn into a ring of glowing green dots, and the ring shrinks to a point (293–303). |
| 10.1–10.9 | **Light burst:** from the point, green and cream god-rays fan out across the whole frame (303–312). The rays spin fast and then stop (measured 10° → −20° → −13° → −7° → 0° per 3 frames, still by ~0.6 s). The **$VALE coin** rises edge-on out of the light and tumbles face-up to the lens (310–330). |
| 10.9–13.0 | "$VALE" plus "Our upcoming ecosystem token" type in beside the coin. The rays hold behind it while the coin rocks slightly. |
| 13.0–13.7 | **A real UI card swings up from below**, tilted in 3D with a green rim. It covers the coin and rays, then flattens. The page heading "Help us grow, get rewarded" types in green. |
| 13.7–17.3 | The camera flies over the real referral dashboard in perspective (the page tilts left, right and up). The "Your points" counter rolls up live (83,120 → 285,714). |
| 17.3–17.5 | The card rushes towards the centre and away, its green rim glowing hard, then shrinks to a green dot while the room snaps to white with green fog (frame 524). |
| 17.6–18.1 | The dot becomes a pill, and the pill **changes colour on the way** (green → olive → red). "✕ Not governance fluff" types inside, the ✕ spinning in. The fog turns pink/red. |
| 18.6–19.9 | A second (brown) blob drops in under it and becomes "✕ Not vague promises". |
| 20.0–22.1 | The red pills fly out to the corners as green blobs, the fog goes back to green, and "Actual utility ◎ from day ①" types. The real token icon and a green "1" pop in as inline icons. |
| 22.13 | One-frame snap (664) to a **full green sticker room**. "Preferential" types letter by letter, heavily blurred to sharp, in a chunky white-outlined sticker type with a wavy baseline. Then "Access" in a tilted smaller sticker below and a 🏆 sticker. |
| 23.8–24.5 | A yellow coin sticker flips and becomes the Vale token, and the room darkens from green to black (720 → 728). The sticker words shrink and smear into the token. |
| 24.5–25.6 | Black room. The token sits in an orbit ring; a **radar hand** (green line) sweeps around it. |
| 25.6–26.2 | **Zoom dive into a macro with shallow depth of field:** everything blurs (769), then a focus pull racks sharp (783–785). "Flagship Pools" (orange orb) and "Early Strategies" (magenta orb) sit on the orbit. The radar beam rotates and **each orb brightens as the beam passes it**. |
| 27.7–29.0 | Pull back out (blurred again) to the full orbit system. "■ Bigger allocations" types beside it. |
| 29.0–31.3 | The orbit fills with white dots (users). A red danger ring pulses outside (compression), and "■ Protection from compression" types. |
| 31.4–31.9 | **Panel wipe:** a green panel slides in from the right edge with speed lines. The token, now a glass bubble, swings in front of it, and the green room takes over. "Bonus" sticker type whips in. |
| 31.9–33.3 | "Bonus Yields" sticker plus a white sticker bubble holding an **animated emoji** whose expression changes (smug → $$ eyes → ¥ eyes → wink → tongue-out with money). Coin stickers orbit it. |
| 33.3–33.5 | **Zoom through the white bubble:** the camera dives into the white sticker until white fills the frame, and a black "Unlock 🔒" pill is waiting inside. |
| 33.6–35.6 | A green dot slides into the Unlock pill (like a slider knob). Green rate tags "5.2% – 6.7% – 22%" pop above it as lit glass chips, then shuffle, and the camera drifts. |
| 35.6–36.0 | Snap to black. Two glass **progress bars** (YIELD green, APY orange) fill from the left (36.0–37.4, a light running inside each bar). |
| 37.4–38.2 | The bars shrink into two pills, then dots, then merge into one **glowing green orb** with a ⚡ bolt (1130–1140). "Turbocharging your yield" types blurred to sharp. |
| 39.1–40.4 | The orb flies at the lens and the room floods green (the same full-frame flip as before). "Reward Magnet 🧲" sticker. The magnet sticker swings and pulls. |
| 40.4–41.0 | Green darkens to black; the sticker smears into the token. |
| 41.0–45.4 | The token in black space. **Coloured orb particles** (users) fly in and orbit it, attracted (the magnet idea). "Our collective size captures **Outsized** rewards" types to the right, with "Outsized" big and green. |
| 45.4–45.7 | The orbs collapse into the token, which flashes, and the **god-ray burst returns** (green/cream). The token faces the lens, and the rays turn slowly (~1°/frame). |
| 46.6–47.6 | The token pulls back, the rays turn into white fog, and the token becomes the green "$VALE" pill. "$VALE is fair-launching" types. |
| 47.7–48.3 | The green pill **turns into the Base logo's blue square** (green → teal → blue in 4 frames), and the fog turns blue. "base" slides out from under the square (blur to sharp), then "× ◯ Pond" slides in. The partner logos are real. |
| 48.7–49.2 | The Base square drops out as a blue dot, and the logos smear away in a curved motion streak. |
| 49.25–52.0 | Snap to black with a faint grid floor and a green floor glow. A glass pill slides in from the left: "● Fixed supply", then "● Lowest first price", stacked. |
| 52.0–53.1 | White room with green fog. "To secure your 🔒 spot" types, blurred to sharp, with an inline icon. |
| 53.2–55.6 | The line becomes an empty field, the camera dives into it, and it becomes a browser URL bar (globe icon). "www.valefi.xyz" types, with a blinking caret. |
| 55.7–58.7 | Snap to black. "Follow our launch" types; letters cross-blur from a big size. A URL field draws below, and "cryptopond.xyz" types into it. |
| 58.6–59.2 | The words collapse into a **green liquid blob**, which wriggles like a ribbon (1760–1770) and draws itself into the Vale logo. |
| 59.0–61.4 | The four green half-disc fans open back in from the edges (the same shape as the open: bookends). "Vale" plus "We're just getting started" types. Hold, then cut to black at 61.4. |

## Light and colour (the separate light pass)
1. **Three rooms, flipped by physical carriers.** Mean brightness alternates:
   - black room 0.07–0.12;
   - white room 0.92–0.98 (white-pixel share 0.85–0.99);
   - green sticker room ~0.70 (coloured share 0.80–0.90).

   The order: black → white (2.2) → black (5.9) → coins (8) → rays (10.5) → black UI (13.5) → white/red (17.5) →
   white/green (20) → green (22.1) → black (24.5) → green (32) → white (33.5) → black (36) → green (39.5) → black (41)
   → rays (46) → white/blue (47) → black (49.5) → white (52.5) → black (56) → green fans (59).

   Each flip is carried by:
   - a curtain (2.2);
   - a card shrinking to a dot (17.5);
   - a sticker becoming a token (24, 40.5);
   - a panel wipe (31.4);
   - a zoom into a white bubble (33.4);
   - an orb flying at the lens (39.3);
   - the burst (46).

   A few are one-frame snaps on a voice beat (5.86, 22.13, 35.6, 49.25, 55.7).
2. **God-ray burst = the token's light.** Rays (alternating green #7CF57A-ish and cream #F6F0C8-ish) fan out from
   behind the token. Burst 1 spins fast and decelerates to still in ~0.6 s (an ease-out), then holds as a backdrop for
   the $VALE title. Burst 2 (46 s) turns slowly at ~30°/s. The rays only appear behind the token: light means "the
   token".
3. **Coins turn into light.** The real stablecoins spiral inwards and become a ring of glowing green dots. The ring
   collapses to a point, and the point bursts into the rays. Matter → light → token.
4. **The halo breathes.** On the white sea, soft concentric green rings grow out of the square (centre glow measured
   0.97 → 0.89, radius growing over ~20 frames), then shrink and die as the camera leaves. Green light = yield.
5. **The radar beam lights what it touches.** The green radar hand sweeps the orbit, and each orb (orange, magenta)
   brightens as the beam passes. The token's rim also takes a white highlight as it rotates.
6. **Glass rims and lit chips.** UI pieces are glass with a bright inner rim: the dashboard card's green rim, the rate
   chips glowing green, the progress bars with a light running inside, the Unlock pill. Glow is on the brand objects,
   not the chrome.
7. **The room colour follows the meaning.**
   - white/pink-red fog for the "Not…" negatives (hue 353°);
   - white/green fog for "Actual utility" (118°);
   - blue fog for the partner (Base blue 241°);
   - full green for rewards and benefits (122–126°);
   - black with stars for the system and orbit scenes.

   The pill itself changes colour (green → olive → red, then green → teal → blue) as it carries the story into the next
   room's hue.
8. **The floor glow on black.** On the "Fixed supply" grid there is a soft green pool on the floor under the pills.
   Black scenes otherwise have a faint green vignette and ✦ star twinkles.
9. **Opening and ending light.** The fans dim from 0.30 to 0.07 as they swing away at the open, and brighten from 0.09
   to 0.20 as they open back in at the end. The film is lit by its brand shape at both ends.

## Motion and devices (by category)
- **Type.** One geometric display face for statements (wide, rounded: Clash Display / Satoshi-like) and one chunky
  **sticker face** (white outline, wavy baseline, a tilted second word) for the benefit words: Preferential Access, Bonus
  Yields, Reward Magnet.
  - Statements type in word by word, each word blurred to sharp, with the key words in green.
  - On black, the words pop in at different heights and sizes, then settle onto one baseline.
  - Inline icons sit inside sentences ("Actual utility ◎ from day ①", "To secure your 🔒 spot").
- **The carrier.** green square → tumble → pill → (UI) → dot → pill (changing colour) → token → radar centre →
  glass bubble → white bubble → Unlock knob → bars → orb → token → $VALE pill → Base square → blob → logo.
- **Shapes and morphs:**
  - square stretches to pill;
  - ball grows into pill;
  - card shrinks to dot;
  - bars → pills → dots → orb;
  - pill → partner logo square;
  - words → liquid blob → logo stroke;
  - coins → light dots → point → rays.
- **Physics.** Liquid sea with a droplet peak, tumbling coins, magnet attraction (orbs fly in on curved paths),
  stickers that swing.
- **Depth.** Zoom dives with real shallow depth of field and focus pulls (25.6 s, 27.7 s). 3D tilted UI card with
  rim light. 3D coins.
- **Real assets.** The real referral dashboard, the real stablecoin logos, the real Base and Pond logos, the real URL,
  Apple-style emoji.
- **Camera** (camflow):
  - It moves far more than in Grainient: only 26% of frames are still.
  - Constant slow pull-outs and push-ins of 0.1–0.4% per frame.
  - Fast pans of 20–65 px per frame at the wipes.
  - Tilts up and down with the falling square.
  - The −1%/frame pull with the coins at 8–10 s (the coins themselves spiral).
  - No camera roll.
- **Pace:** something new about every 1–1.5 s, following the voice.

## Sound
- **Voiceover on top:** the vocal stem is 16 dB above the music, continuous from 0 to 60 s. The words on screen
  mirror what the voice says.
- **Music:** a light beat at ~96 BPM; the overall level is steady (−17 to −20 dB RMS).
- **No sound effects are taken from this reference** (house sound rule).

## Palette
- **Black room:** near-black #121212 with a faint green vignette.
- **White room:** #FFFFFF with green fog.
- **Green room:** a green gradient #7DF57D → #9DF7A0 → teal at the bottom-right.
- **Brand green:** #7CF57A. Red badges and pills: #F0344A. Orb accents: orange #F59A5A and magenta #E04FE0.
- **Partner blue:** #0000FF (Base). Cream ray: #F6F0C8.

## Where this differs from house rules
- **Sticker type with wavy baselines and emoji** is a playful register; use it only when the brand is playful.
- **Star ✦ twinkles** are close to a generic particle cliché. Keep them tiny, or leave them out.
- **Several one-frame room snaps.** These are within our "2–3 hard beats" only if limited; prefer the physical carriers
  this film uses for most flips.
- **Blur-to-sharp word entrances.** These are fine under our rules (a blur and a move, not a pure fade).
