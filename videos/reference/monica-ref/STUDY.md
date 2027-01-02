# Monica launch film: study (reverse-engineered for PayWella)

Source: a 92 s vertical TikTok by @boltjay_, a launch film for Monica (a Nigerian crypto-to-naira app).
The film sits in a 576x324 (16:9) band at y 349-673 of a 576x1024 TikTok frame. The TikTok caption
("what would you rate this video?"), the watermark and the end card are TikTok's frame, not the film, and are ignored.
The clip stays in the scratchpad (someone else's work). Measurements: 2,640 frames at 30 fps (0-88 s),
ORB feature tracking frame to frame (similarity transform: zoom, pan, roll), per-word luminance, HSV colour sampling.

## 1. Structure (measured cuts)
Cuts at 1.8, 3.7, 4.57, 6.8, 15.97, 20.93, 32.63, 36.87, 40.97, 42.87, 49.07, 50.9, 52.6, 58.9, 66.57, 68.47, 77.23, 82.6 s.
Shots run 1.7-11.7 s (median ~4 s). It cuts hard between scenes; inside a scene the camera keeps moving.

| Time | Beat |
|---|---|
| 0-1.8 | a green 3D coin spins in on black (Y spin, edge-on to face) |
| 1.8-3.7 | a collage of money photos, the coin in the middle, "??" |
| 3.7-15.97 | "So why the…": a white balance card tilts in 3D; balance ticks down ₦640,873 → ₦620,932 (red); "Conversations fees", "Withdrawal fees" list in with green bullets; the card moves onto a monitor in a green-lit desk room |
| 15.97-20.93 | green ground: fee receipts float blurred at the edges; "But what if these costs weren't there?" word by word; the M mark blurs in huge, then the Monica wordmark |
| 20.93-32.6 | the app home on a phone, a coin drops into it; "with zer●o conversation and withdrawal fees" (the coin is the o); "Here's how it works"; the app-store page on a phone in a green light pool |
| 32.6-49 | sign-up and deposit screens on tilted phones: "Choose your mask", "Choose a coin", "Send USDT on which network?", QR and "Address copied"; a pixel-block wipe; "Got USD?" |
| 49-66.6 | "Straight from your wallet" with a big glowing coin; the phone spins in edge-on and the camera dives into it (x4); send money, pick a bank, keypad ₦28,000, "Monica converts your [coin] at the applicable rate" |
| 66.6-77.2 | "Your money has been sent" ₦28,000 (green screen); "60 Sec of network confirmation" in big neon numerals on a dark phone |
| 77.2-88 | "No conversation fee", "No bank withdrawal fee"; a progress pill "Your money should be moving towards your goals" with a flag, rolling; it turns red with falling numbers (-2,371, -1,278); a glowing line draws into the M; Monica lockup with handle and site |

## 2. Colour (measured)
- Ground: near-black green, lit from the middle. Sampled darkest quartile per shot: #041505, #051F04 (text scenes), #061109 / #06110B (later), black #010002 at edges. Never flat black in the middle.
- Light pool: a very large soft blob of saturated green (#20C509 median, core #A6FF60) half off-frame in a corner, behind the phones. It drifts slowly. It is the only big light.
- Accent: #41AC5C (brightest brand green on UI), neon glow highlights #67FF9E / #85FB66 / #3CED83 on coins, numerals and the line.
  PayWella's own green #41AE5B is almost the same value, so the brand colour stays exact.
- Type on the ground: lit words #72BA84 (soft green) for green-context lines, #7C827E grey-white for neutral lines, the brand word in bright green with a bloom. Dim (not yet lit) words sit at ~15% luminance.
- UI: white/light app screens on the dark ground (high contrast), green cards inside them.

## 3. Type motion (measured per word)
- Words never slide or scale. Every word of the line is placed first, very dim (~15%), then each word develops to full brightness over ~0.8-1.0 s; the next word starts ~0.2-0.3 s later (a rolling develop, left to right).
- A soft bloom (text glow) rises with the brightness; big words ("wallet") get a wide bloom.
- A 3D coin stands in for a letter ("zer●"): it spins in on its Y axis (edge-on flicker) and lands glowing.
- No caret, no typing on the ground. Typing exists only inside UI (keypad numbers, fields).

## 4. Camera and element motion (measured)
- Moves are asymmetric ease-in-out: a short ease-in to a speed peak, then a long glide out. Measured on three zoom moves
  (0.9 s, 1.17 s, 1.6 s long): 10% of the move at 0.15 T, 50% at 0.40 T, 90% at 0.70 T. The peak comes at ~0.35 T.
  Our existing `gl()` camera (exponential in to the peak, two-rate glide out) already has this shape; kept.
- Dive: at 49.07 the phone spins in from edge-on on its Y axis in ~0.13 s (exponential), holds slightly tilted,
  then the camera pushes in x4 over 1.2 s (peak speed 3.5/s log-zoom at +0.66 s) with motion blur.
- Zooms between 0.86x and 1.75x per shot; pans up to ~400 px (at 576 px width) inside a shot.
- Phones: always in perspective (shot from slightly below or beside), rolled a few degrees (measured up to ~8-9°),
  with a very slow float. This breaks our flat-2D camera rule; the user asked for this film's exact camera, so it is used here.
- Cards and UI list items pop in with a small overshoot; a progress pill slides and rolls its knob.

## 5. What PayWella takes (the NIGHT look, behind a switch)
1. The ground: flat, one colour per part (#041505 story, #051F04 statements, #061109 product), as measured.
2. The light pool: a drifting #20C509/#2CD628 blob half off-frame behind each phone (motivated: the phone's light).
3. The rolling word develop with bloom for every caption and statement (typing stays only inside UI).
4. Phones in perspective, rolled a few degrees, spinning in edge-on on entry (~0.11 s time constant), with a slow float.
5. Display type soft white with a green bloom; support lines in soft green #6FD08A; brand word green.
6. Chat bubbles pop with a subtle bounce (~7% overshoot, the user's request).
Not taken: the TikTok frame, the red falling numbers (no made-up numbers in PayWella), the crypto screens, the pixel wipe, Monica's assets.

## 6. The opening coin, frame by frame (0-1.8 s), and the arrow that copies it
Measured by fitting an ellipse to the coin's green pixels on every frame (axes, tilt, centre, brightness).
- **Fly-in (0-0.5 s):** it starts bigger than the frame (major axis 630 px at 576 px width, ~6.8x its resting size) and shrinks
  fast: 4.7x at 0.03 s, 2.7x at 0.10, 1.7x at 0.20, 1.23x at 0.40, 1.0x by 0.67 s. Fit: S = 1 + 4.6e^(-t/0.045) + 1.2e^(-t/0.22).
  While it shrinks, its outline turns in the image plane at ~400°/s, slowing by 0.6 s.
- **The flip (0.43-1.6 s):** a vertical rotation, about the horizontal axis (the top tips away from us). The ellipse's short axis
  goes 95 → 11 px (edge-on at 0.80 s) → back to 78 px. Angle from the axis ratio: 31° at 0.43 s, 62° at 0.70, 90° at 0.80,
  121° at 1.0, 136° at 1.2, 144° at 1.4, 147° at 1.6 and holds. Slow start (~100°/s), a speed peak around the edge-on moment
  (~250°/s at 0.75-0.95 s), then an exponential settle (τ ≈ 0.2 s). No overshoot in the rotation.
  Normalised progress fits our gl(t, 0.87, 0.18, 0.28): 0.11 at 0.6 s, 0.47 at 0.87 s, 0.89 at 1.2 s.
- **The subtle bounce:** the centre dips ~6 px (~2% of the frame height) during the flip, lowest at 0.90 s, and springs back
  within ~0.1 s with a slight overshoot.
- **Light and glow:** the coin darkens as it turns away (mean brightness 170 → 99 at 0.5 s) and brightens as it turns to face us
  (→ 190 by 1.5 s). A bright rim (#6FEC9E) and a soft green halo reaching ~0.6 of the coin's radius beyond its edge grow with it.
  Ground in this shot is neutral charcoal #1A1A1C; the green world starts at the next scene.
- **PayWella's arrow (coinArrow in film.js):** the same fly-in curve and in-plane turn; a full 360° vertical flip (the user asked
  for a full turn, and the arrow must end face-on and readable) on the measured progress curve; the 2% dip springing back with a
  small overshoot ({k:300, c:14}); brightness and a two-layer green glow (#6FEC9E tight, #41AE5B wide) rising as it faces us.
  It then stays the film's carrier and ends in the PayWella logo.

## 7. Ground and light pool, re-measured (the user saw a shape in our first gradient)
- The reference ground is **flat**: one solid colour across the whole frame, no vignette, no radial falloff. Row and column
  samples read the same value edge to edge: #041505 (phone rooms, 29 s), #051F04 (the "what if" text room, 17 s), #061109
  (the product and ending rooms, 75 s). A radial vignette in 8-bit dark greens shows as rings and box edges, so we don't use one.
- The light pool is the only gradient: a saturated flat core #1FC908 / #1EBB08 that falls off to the ground over ~80 px at
  576 px width (~14% of the frame): ground #041505 → #092608 → #136D0B → #1EBB08 → #1FC908. The core is flat, the edge is a long
  smooth ramp, so no outline is visible. Ours: the same stops on a many-stop radial gradient plus a 60 px blur.
- Phones carry no big shadow or halo of their own (a large box-shadow on a rounded rectangle reads as a rectangle of light).

## 8. The camera, frame by frame through the whole film (re-study)
Measured with a similarity transform (ORB + RANSAC) between every pair of frames in the content band, 0-88 s, plus the
homography's perspective terms for the phone's turn. Speeds at 576 px frame width.
- **It almost never holds still:** under 8% of frames are still in all but two shots (a quiet statement, 35%; the ending, 24%).
  Whole-film median: 8.6 px/s travel, 2.8 %/s zoom, 0.5 deg/s roll.
- **Moves are whips:** speed builds exponentially for ~0.3-0.5 s to a peak of 150-400 px/s (26-70% of the frame per second),
  then dies away exponentially with a ~0.25-0.35 s constant (e.g. 243 → 122 → 61 → 36 → 20 px/s every 0.25 s). One every ~2.5-3 s.
- **Shots land already moving:** after many cuts the new shot starts at peak speed and settles (29.03: 300 px/s decaying, τ 0.25 s).
- **Every move carries a swing:** the roll rate spikes to 8-35 deg/s during the travel (net 1-5 deg, then settles), and the
  phone's perspective (yaw/pitch) changes at the same moment: the phone turns as the camera passes.
- **Holds:** a slow push-in in bursts (5-35 %/s for up to a second), a slow drift (1-10 px/s) and a slow roll drift.

**PayWella (NIGHT): tried and rejected by the user, reverted.** The user did not want the frame and the type to tilt or roll;
only the phone tilts (its fixed perspective, spin-in and slow float from §4). What was tried, for the record:
- The phone camera moves on the measured curve: `monMove()` (exponential build, constant 0.12 s, peak 0.35 s after the cue;
  exponential decay, constant 0.3 s).
- Each phone move adds a roll swing (±1.9°) and a phone turn (yaw 7°, pitch 3°) that rise and return (`kick()`, τ 0.32 s).
- The hold push is +4.5% per move, with a roll drift of 1.4° amplitude.
- Every other shot lands travelling: 8.5% of the frame, decaying over 0.28 s, alternating direction cut to cut, with a roll
  swing (1.5°), a slow push (3%/s), drift and roll drift.
- The motion moves each shot's content layer (`.shin`), scaled just enough to always cover the frame; the flat ground and
  the light pool stay put.
- Measured on our render: 3.7% still frames, p90 speed 128 px/s (Monica 127), zoom 2.1 %/s (2.8), roll p50 0.6 deg/s (0.5).
