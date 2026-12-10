# Gains Network "Referrals, now self-serve": frame-by-frame study

Source: user-supplied reference (ref.mp4). 1138x640, 30 fps, 1,050 frames, 35.0 s.
Studied at four resolutions:
- 1 fps overview (`sheets/overview_1fps.jpg`);
- quarter-second contact sheets, 140 frames (`sheets/quarter_*.jpg`);
- full 30 fps strips through every transition (`f/f*.jpg`, frame numbers burnt in);
- per-frame camera optical flow (`camflow.json`), plus sampled colours and a music beat grid.

No SFX are taken from this reference (house ban, climax-launch/SOUND.md "BANNED SOUNDS"). The music was analysed for its grid only.

## The film in one line
One continuous take through a near-black grid space. A single cyan-to-mint gradient object (caret → button → orb → disc → pills → bar → dashboard accents → logo) carries the whole story. Terminal-style labels type themselves in bracketed tags. The camera holds dead still, then whips or dives in 0.25–0.5 s bursts on the beat.

## Measured facts

### Grid and palette
- **Tempo:** 103.4 BPM (beat 0.58 s).
- **Ground:**
  - pure black #000000 at the start;
  - near-black #060706 median mid-film, lifting to #070d0c at the end;
  - a dark green floor glow (#14241a) rising from the bottom edge in the middle section.
- **Accent: one gradient, never flat.**
  - Mint #67ecb6 → cyan #1ab4ca, run diagonally.
  - The disc samples #5de1b5 / #1db1c5, the logo #3ddda3 / #25c6d7.
  - L1 pills are mint-green (#8bf2c3 text on a green-to-black fade). L2 pills are teal (#26a7b7) on teal-to-black.
  - The only flat fill is "Claim on Arbitrum": a muted mint #67ce97.
- **Text:**
  - white for primary;
  - mint for typed labels and numbers;
  - grey for the URL prefix ("gains.trade/referrals?ref=" grey, "alpha" mint).
- **Background texture:**
  - faint 1 px grid lines with small dot nodes at the crossings;
  - big soft dark squares (pixel blocks about 60 px at 1138 w, 3–6 % lighter than the ground) that drift and step slowly. These are always there, never a pattern you read.
- **Type:**
  - a geometric grotesk (Aeonik/Matter-like) for UI and labels;
  - an all-caps tracked version for the tags ("REFERRALS", "NOW SELF-SERVE", "SHARE IT ANYWHERE");
  - the dashboard uses its real product UI type.
  - Three levels only: tag (caps, tiny), statement (sentence case in a bracketed tag), hero number.

### Camera (optical flow, px per frame at 1138 w)
- **It holds.** About 15 of 35 s have zero camera motion:
  - 1.75–3.0, 6.0–7.0, 7.5–9.0, 14.25–15.75, 19.0–20.5, 27.25–28.75, 31.5–35.
  - The life during holds comes from the elements: typing, counters rolling, pulses travelling along lines, drifting background blocks.
- **Moves are short bursts:**
  - 0.25–0.5 s each, peak 25–48 px/frame (2–4 % of frame width per frame), with motion blur at the peak;
  - always ease-in-out with a sharp middle (the camera-style camMove profile).
- **Zoom dives:**
  - 12.25–12.75: ×2.1 into the "You" number, which fills the frame;
  - 13.5–14.0: pull back ×0.42;
  - 17.75 and 18.5: ×0.62 pull-outs as the pills multiply and merge;
  - 21.0: a dive ×1.29 into the dashboard.
- **One hard 3D switch** (7.13 s, frame 212→213): the flat orb network snaps in one frame to a tilted three-quarter view (disc, rings, lines in perspective), on the beat (7.15). It is the film's only cut-like moment.
- **Two scene exits by tilt-away:**
  - 9.17–9.43: the tilted disc swings off left and dissolves into black. The camera whips 330 px with zoom ×0.62 in 8 frames.
  - 29.0: the table tilts away (-17° of apparent rotation) into black.
- **Dashboard section (20.5–27.0):** a real 3D card.
  - It enters as a dark slab with a green rim light, swinging in edge-first from the lower right over 0.6 s (606→630), occluding the bar.
  - The camera then pans down the tilted dashboard in 4 bursts (21.75, 23.25, 25.0/25.75, 26.75). Each lands as the card flattens a little.
  - By 27.0 it is flat and frontal: the referrals table.

### Event timeline (seconds; beat in brackets)
| t | event |
|---|---|
| 0.00–0.20 | black; grid lines and the URL field fade up out of darkness (the only fade, from black at the open) |
| 0.20 | an empty mint block caret appears in a bracketed tag |
| 0.33–1.25 | "REFERRALS" types: 9 chars at **3 frames/char** (0.1 s). The caret is a solid mint block that sits one character ahead. Camera push-in (zoom ×1.12) while typing. |
| 1.30–1.45 | lock icon unlocks (shackle opens over 3 frames) |
| 1.43 (1.28) | **green flood flash**: the whole frame lifts to dark teal for 5 frames (43–47), then settles. A **stepped pixel halo** (a ring of square cells hugging the icon) forms around the lock, and the lock fills with the mint gradient. |
| 1.57–2.30 | "NOW SELF-SERVE" types under the tag at **1.5 frames/char** (fast, small label) |
| 2.25 | the URL field takes focus: its caret blinks inside the field (a tall mint bar) |
| 2.45–3.0 | "alpha" types into the URL in mint at 3 frames/char |
| 3.30–3.40 | the URL caret grows: bar → square → rounded block (3 frames) |
| 3.40 (3.51) | second **flood flash**. The REFERRALS tag **pixel-dissolves** (letters break into blocks over 3 frames). The block stretches sideways into the "Copy link" button (6 frames, with motion blur on the stretch). |
| 3.43–3.62 | hand cursor enters from the lower right on a curve, arrives on the button |
| 3.62–3.75 | the pixel halo re-forms around the button (cells step outward on twos) |
| 4.05 (4.09) | **click**: the button presses (scale about 0.96), its gradient brightens, a soft glow bleeds out (the only glow, motivated by the press) |
| 4.20–4.45 | the cursor leaves to the upper right; the button holds |
| 4.50–4.85 | the button **tumbles**: it rotates about 70° while shrinking and rounding (pill → capsule → circle, the text rotates with it and vanishes). It becomes the **orb**. The pixel halo is around it again. |
| 4.70–5.40 | "SHARE IT ANYWHERE" types top right (caps tag, about 2 frames/char; the last word is in mint) |
| 4.95–5.90 | spokes grow out of the orb. Wireframe globes (social icons x / discord / reddit) fly in on the spoke ends, rotating in 3D, and settle into a triangle. |
| 5.90–7.10 | hold: pulses (mint dots) travel along the spokes into the orb |
| 7.13 (7.15) | **hard switch to 3D**: the orb is now a glossy tilted disc with concentric rings; the spokes are in perspective |
| 7.18–8.70 | the "$ 0.00 ↑" counter (bracketed tag, mint) rolls to $1,284.00 **on twos** (+34.70 every 2 frames), then holds. The pulses keep flowing in from the globes. |
| 9.17–9.43 (8.94/9.5) | exit: the disc rotates away left, darkening, and is gone in 8 frames; 0.2 s of near-black |
| 9.50–9.70 | a short horizontal line draws in the empty centre |
| 9.70–10.0 | "You" appears, and the line **draws round into a pill outline** (the stroke writes the capsule) |
| 10.2–11.3 | "$ 21.62 → $ 291.80" rolls inside the You pill. A connector line drops from the pill. **L1** grows from it as a gradient pill: the label appears first, then the fill wipes in from the left. "+10%" tags hop out along the line. |
| 11.5 (11.28) | camera whips down-left; **L2** (teal) grows from L1 the same way, with a "+5%" tag |
| 12.25–12.75 (12.47) | **dive**: the camera zooms ×2.1 into the You number until "$ 626.84" fills the frame. The pill's edge passes through stepped pixel blocks as it crosses frame. |
| 12.75–13.6 | at macro scale: the counter keeps rolling, mint/teal pulses run up the L1/L2 connectors, the +10% and +5% tags float |
| 13.63–14.0 | pull back ×0.42 to the full tree |
| 13.75–15.4 | "Earn 10% of their fee" types (2 frames/char), then "5% of everyone they bring in" (1 frame/char, small) |
| 14.25–15.75 | camera hold; the counter rolls on to $1,642.74 (+10.8 per frame) |
| 16.0 (16.0) | the You pill **un-draws**: its outline retracts back into a line and vanishes. Bare "L1"/"L2" labels appear in empty space, and their pills wipe in behind them. |
| 16.5–17.6 | the field multiplies: rows of L1/L2 pills fill the frame, the camera pulls out (×0.62) |
| 18.25–18.55 (18.34) | **merge**: a vertical mint bar sweeps right-to-left over the field. The pills stretch right into the bar (the pill ends smear into horizontal streaks) and compress into one dense block. |
| 18.4–19.5 | "Bound to you" types in a bracketed tag, then "for life" below it; a lock icon sits in the block corner |
| 20.2–20.9 (20.11/20.69) | a dark 3D slab with a green rim light swings in edge-first from the lower right, covering the block and the words. It is the dashboard card, seen from its back side. It flips to reveal the UI. |
| 21.0–27.0 | the real dashboard, tilted, numbers rolling live (Total Unclaimed 56 → 1,703 USDC, Referred Volume $1.5M → $94.8M, the bar chart growing bar by bar). One element per beat gets a mint highlight block: the Total Unclaimed card, then Referred Volume, then the Claim button. The camera pans down it in four whips. |
| 27.0–28.7 | flat referrals table; a mint highlight block steps down the TYPE column (L2, L1, L1…), one row per 2–3 frames, before settling into purple L1/L2 badges |
| 28.75–29.0 (28.93) | the table fades column by column from the right, then tilts away into black |
| 29.0–30.0 | black, with only drifting background blocks. The logo mark appears as a **dark ghost outline** (barely visible) at 29.2. |
| 30.25–30.9 (30.09) | a teal radial glow rises behind the mark. The **stepped pixel halo** grows out from the mark in rings of cells on twos, and the mark fills with the gradient. |
| 30.97 | the halo dissolves; a mint block caret appears beside the mark |
| 31.03–31.5 | "gains" types in white beside the mark (3 frames/char). The caret blinks off and on every 2 frames as it moves, and the lockup slides left to stay centred. |
| 31.5–32.75 | "gains.trade/referrals." types small under the wordmark at about 2 frames/char |
| 32.75–35.0 | hold on the lockup; the caret blinks at 0.5 s; the glow breathes |

### Rates to copy
- **Typing:**
  - big tag text at 3 frames/char;
  - small labels at 1–2 frames/char;
  - URLs at 2 frames/char.
  - The caret is a solid accent block one character ahead while typing, becomes a thin bar when idle, and blinks at 0.5 s.
- **Counters:**
  - roll on twos (a new value every 2 frames) with uneven cent values;
  - always count up;
  - carry a ↑ arrow in a bracketed tag.
- **Transitions:** 3–8 frames. The flood flash lasts 5 frames. The pixel halo steps on twos.
- **Holds:** 1–1.5 s with the camera still, while something small moves (pulse, counter, caret).
- **Sync:** every scene change lands within 2 frames of a beat (1.28, 3.51, 4.09, 7.15, 12.47, 13.63, 16.0, 18.34, 20.69, 28.93, 30.09).

## Devices worth keeping (candidates for the skills)
1. **The one gradient object carries the whole film.** Caret → button → orb → disc → L1 pill → bar → logo fill. Each morph lasts 3–8 frames: the morphing-carrier rule, done with a single accent gradient.
2. **Typed bracket tags.** Every statement is a small all-caps or sentence label in a box with only its four corners drawn, typed by a solid accent block caret. Our labels are usually static; here every label types.
3. **Stepped pixel halo.** A ring of square cells hugs the focus element and grows or shrinks outward in steps on twos. It marks "this is the thing now" and dissolves when focus moves. This is not a wipe and not a particle burst; it is a focus device.
4. **Flood flash on state change.** The whole ground lifts to dark accent for about 5 frames when something unlocks or changes state, then settles. It is motivated light (an unlock, a click), not a light leak.
5. **Line draws into a container.** A short line draws, then the stroke writes round into the pill, and the pill un-draws back into a line when it leaves. Enter and exit are the same gesture in reverse.
6. **Label first, body second.** New pills arrive as a bare label in empty space; then the gradient body wipes in behind it from the left.
7. **Merge by sweep.** A vertical accent bar sweeps across a crowd of items; the items smear into it and become one block. Many-to-one.
8. **Flat-to-3D snap on a beat.** Hold a flat diagram, then switch to a tilted glossy 3D version in one frame on a strong beat. It is the only hard cut, used once.
9. **Card swings in from its back side.** A dark slab with a moving rim light swings in edge-first, occluding the previous scene, then reveals the real UI on its face.
10. **Highlight block stepping through real UI.** A solid accent block jumps cell to cell (cards, then table rows) one per beat, the way a cursor or selection would.
11. **Logo as a ghost outline first.** The mark sits as a barely-visible outline in black for 1 s, then the glow, halo and fill arrive and the name types beside it with the caret. The URL types underneath as the CTA.

## Where it differs from our current rules (needs your call)
- **Camera holds.** It holds dead still for 1–1.5 s many times. Our CLAUDE.md says "never hold still, no frozen stretch ≥ 0.25 s". Here the frame is never frozen (caret, counter, pulses and background blocks always move), but the camera is.
- **One hard 3D snap at 7.13 s.** Our rules allow 2–3 hard cuts at big beats, so it fits.
- **Fade from black at the very start.** Only for the first 6 frames.
- **The flood flash and the click glow.** They read as motivated light, which our rules allow.
