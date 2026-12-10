# jusk launch film: frame-by-frame study

Source: user upload (bebf1be7-1000497551.mp4). It is a launch for jusk, a private AI that answers staff questions for
restaurants and retail. 1280x720, 30 fps, 823 frames, 27.43 s, voice and music.
Method: a 1 fps overview, quarter-second sheets for every second (sheets/), 30 fps strips with frame numbers and
milliseconds for every passage (f/), a numeric light pass per frame (light/light_per_frame.json), light crops (light/),
camera flow (camflow.json), librosa beats and onsets, and a demucs voice/music split.

**Why it is more advanced than Gains, Grainient and Vale.** The other three each work with one material at a time:
light, a gradient carrier, physical rooms. jusk stacks five materials in the same frame and switches between them
every 0.3 to 1.5 s:
- real photography and footage, which is graded live;
- animated mesh gradients;
- flat brand-colour blocks;
- glass UI cards;
- two type faces.

It ties them together with one grammar: **every element arrives as a flat colour block, and every block becomes
something** (a word, a pill, a logo letter, a grid tile, a photo).

## Cuts (scene detection at info level, threshold 0.3)
The cuts are 1.07, 1.87, 4.67, 7.80, 10.47, 11.77, 12.23, 12.90, 14.20, 15.80, 17.43, 21.03 and 26.33 s, plus colour
snaps at 3.77 (teal → pink) and 23.03 (white → cream).
That is 13 or more hard changes in 27 s: one every 2.1 s on average and 0.3 s at the fastest (12.23 → 12.90).
They are cut on **audio onsets, not the beat grid**. The median distance to the nearest onset is about 40 ms; to the
nearest beat it is up to 260 ms. The music is about 108 BPM, but the edit follows voice syllables and music hits.

## Timeline (frame-accurate)
| t (s) | frames | what happens |
|---|---|---|
| 0.00–0.07 | 0–2 | Pure white (L 0.99). |
| 0.07–0.60 | 2–18 | **Dot → tile collage.** Single 2–4 px dots in teal, yellow and grey appear across the white. Each dot grows into a small photo tile. Every tile arrives as a **teal/mint duotone** and jumps in size in steps (on twos). |
| 0.60–1.05 | 18–31 | The tiles pack into a horizontal strip of staff portraits. Each tile **develops from duotone to full colour** about 0.3–0.5 s after it lands. The strip pans left (camflow dx −22 px/frame at peak). |
| 1.05–1.70 | 32–51 | The camera rides the strip. The last portrait (a woman with an ice-cream cone) grows as the hero; the strip pushes in. |
| 1.70–1.87 | 51–56 | **Exit by re-grading.** The tiles scatter into an overlapping pile. A yellow sliver appears at a tile edge. The pile drops to a pink/teal duotone (f54–56), then shrinks. |
| 1.90 | 57 | **Cut to the teal mesh-gradient room** (rgb .38/.73/.70; a grey-beige band runs through teal). Four white **corner dots** frame the centre. |
| 1.90–2.20 | 57–66 | **Block-to-word typing.** Each word first appears as a pale-yellow block the size of the word, then becomes the white word ("You" "get" "the" "same" "questions"). New words sit slightly high (baseline offset), then drop into line. The sentence re-centres as it grows. |
| 2.20–2.93 | 66–88 | Hold. The gradient band drifts right and up and grows (see light §2). The corner dots hold. |
| 2.97 | 89 | **Block wipe out.** One pale-yellow bar covers the whole sentence in one frame. |
| 3.07–3.10 | 92–93 | The bar **becomes the white input pill**: it turns white, gets rounded and drops below. The corner dots die. |
| 3.13–3.50 | 94–105 | The pill types "What's / What's in / What's in this product?" word by word. The **↑ send button** pops in at "in" (f100), before the question ends. Tiny white dust motes drift. |
| 3.77 | 113 | **Colour snap to a pink mesh room** (rgb .88/.69/.69), on the onset at 3.78. Four new pills are already part-typed at the frame edges and type at once ("What allergens are in it?", "How to process the payment?", "What's the expiry date?" …). The first pill stays. |
| 3.77–4.63 | 113–139 | Every pill types word by word in parallel and **gets its ↑ button when its question finishes**. Pills bleed off every edge. |
| 4.67 | 140 | **Snap to a yellow-green room** (rgb .85/.84/.75) **plus a zoom step** (pills about 1.3x larger). New pills type in the gaps ("Where should I find it?", "What are the payment methods?"). At f150 one ↑ button is shown huge (about 4x) in the left gap. |
| 5.00–5.73 | 150–172 | Hold with all pills complete. |
| 5.77–5.97 | 173–179 | **Pills → colour blocks → photo.** Pills turn into flat teal and mauve rectangles (same sizes) that slide sideways in steps. Behind them a photo of a stressed manager appears as a **yellow/pink duotone**. |
| 6.00–6.50 | 180–195 | **The grade develops in three steps:** yellow-pink duotone (f176) → teal-mauve duotone (f184) → teal-tinted (f188) → natural colour (f195). A teal block shrinks into a **glass card**: an empty teal-gradient tile first (f182), then "Training Cost" and a counter ($10 → $37 → $65 …). |
| 6.43–7.77 | 193–233 | Two more glass cards grow from empty tiles (top left f193, right f200). Each counter starts at $0 and **counts every frame**, at different speeds. Small "Paid" pills grow under the numbers. The main counter climbs to $1,110. The camera pushes in slowly (0.6–1.8 %/frame scale bursts). |
| 7.80 | 234 | **Hard cut** to the manager in shock, holding a phone (a new photo; brightness drops from L .38 to .26). |
| 8.00–10.43 | 240–313 | **iMessage-style bubbles pop in from small grey bars**: about 1 frame as a sliver, then 2 frames at full size with text. They come one by one at about 0.25–0.4 s intervals, alternating left and right: "Facing issues with the oven!", "Tiramisu have glutton?", "How many training shifts are required?", "Who will clean the fridge?" … Eight bubbles in all. The camera **drifts down and pushes in** for the whole shot (dy +1–2 px/frame, +0.1–0.3 %/frame). L rises from .26 to .46. |
| 10.47 | 314 | **Cut to pure white.** Four brand-colour blocks are scattered: teal square, coral square, yellow square, mauve bar. |
| 10.47–10.97 | 314–329 | **Blocks → logo.** The blocks jump position on twos (stepped, not smooth). They swap places, then converge into a line at the centre (f323). They become the letters of "jusk" one by one, **colour first, then black**. The running-figure mascot fades up from pale teal to black and kicks its leg (f329–340). |
| 10.97–11.73 | 329–352 | Logo hold on white. The mascot gets a teal cap/dot; tiny settling moves. |
| 11.77 | 353 | **Cut to photo plus grid.** Hands pass a paper bag. A **thin white grid** (1 px lines, small + crosses at intersections) splits the frame into about 4x3 cells. Some cells are **filled with teal-gradient glass**. "Training" is set in **serif italic**, white, in the middle cell. A glass pill input types "Café → Café Operations → Café Operations Training". |
| 11.77–12.20 | 353–366 | UI cards **grow inside grid cells**: empty white tile → title ("Next session / Kitchen training") → body → button. Cells resize from one frame to the next (the grid reflows). |
| 12.23 | 367 | **Match cut** to a tighter shot of the same action (hands on the bag). The grid, cards and type stay put. |
| 12.90 | 387 | **Cut** to a woman in a blue cap at the bakery. The serif word changes to "Information". The grid reflows. The glass cells change size and swap. Chat cards appear ("How to organise the front display fridge?", a fridge photo with an answer, "What is our return policy?" → a Return Policy card). |
| 14.20 | 426 | **Cut** to a woman reaching for wine shelves. "Operations". Glass cells grow; "Report to manager" (date picker "Today, 10:00"), Task status (yellow/blue/pink columns), Task completed and Inquiries cards; "82.0 Daily employee score +6 today" set large and thin at bottom right. |
| 15.40–15.77 | 462–473 | Push in on a wine-bottle close-up. Cards hold. |
| 15.80 | 474 | **Cut** to two staff with a tablet. The glass cells shrink. Brand blocks (teal, coral, yellow, mauve) appear inside the frame. "One" types in yellow, then "place". The blocks run into the bottom left and **become "jusk" in white** (f484–490) on the photo, with the mascot. The 82.0 score moves to the top right. |
| 16.37–17.40 | 491–522 | Lockup: "jusk" plus "One place" on the photo, with UI in the grid cells. |
| 17.43 | 523 | **Cut** to a barista in a sunlit café (live footage with moving steam). "A private" in thin sans with "AI" in **serif italic**, both white, centre. |
| 18.90–19.50 | 567–585 | **Split-word reveal.** "A private" and "AI" slide apart. A **frosted glass band** opens between them. Small support type "A private GPT, trained just for you." writes into the band. The camera holds; the steam moves. |
| 19.50–21.00 | 585–630 | Hold. The type sits over the sunlit window (light from the window). |
| 21.03 | 631 | **Cut to white.** A teal block at the left and a small rotated photo tile at the centre, with 4 corner dots around the photo. |
| 21.10–21.43 | 633–643 | "Answer" types (from a teal block, then a yellow block); "every" comes from a yellow block; "employee" from a **mauve block** to the right of the photo. The photo sits inline in the sentence like a word. |
| 21.50–23.00 | 645–690 | **The inline photo cycles** through about 10 staff portraits, one every 3 frames, with a slight random rotation (±4°) per swap. The words reflow to the photo's width. |
| 23.03 | 691 | **Snap to cream** (rgb .96/.96/.93), on onset 23.03. A pale-yellow ghost word "Role" darkens to grey (f697). Photos arrive in teal duotone and develop to colour. Each carries a coloured tag: periwinkle "Head Chef" and "Food vendor", tags that **appear before their photo**. |
| 23.80 | 714 | "Role" → "Location" (pale yellow → grey). The new tags are mustard ("Los Angeles", "New Jersey"). The camera pushes in slowly (0.1–0.2 %/frame). |
| 24.37–24.50 | 731–735 | **A teal block eats the word** from the right ("Loca▮" → "▮ation" → a bar), then the bar becomes the ghost of "Permission". New tags are green-dot UI strings ("Task completed", "Food cost exceeded target."). |
| 25.40–25.57 | 762–767 | The camera pulls out slightly (−0.4 to −0.6 %/frame). The photos fly out to the edges. |
| 25.57 | 767 | Clean cream, "Instantly" with 4 corner dots. |
| 26.33 | 790 | **Panel wipe**: a teal-gradient panel covers the left half, then the right half 3 frames later (f793). It is full teal at f797. |
| 26.63 | 799 | "No waiting": "No" white, "waiting" **pale yellow**. The yellow settles to white from left to right over 0.3 s (f799 → f808). |
| 26.63–27.40 | 799–822 | End on the same teal gradient as 1.9 s (a bookend). The band flows and grows again. No logo end card: **the film ends on the promise line.** |

## Light and colour (separate pass)
1. **Ground brightness rhythm** (mean L): white .99 → collage .62 → teal .63 → pink .76 → yellow .83 → photos .26–.50
   → white logo .99 → photos .33–.52 → café .33 → white .97 → cream .83–.95 → teal .63. The film alternates
   *bright flat ground* and *dark photo* and never keeps the same level for more than about 2.5 s.
2. **The teal gradient is alive.** A grey-beige band flows through teal, measured as the low-saturation centroid:
   - at 1.93–3.67 s it moves x 146 → 174 and y 110 → 87 (of 320x180), with an ease-out;
   - its area grows from 11 % to 35 % of the frame;
   - the same flow repeats at the end (26.6–27.3: x 144 → 165, 25 % → 38 %).

   The light moves while the type holds.
3. **Pink and yellow rooms settle fast.** Their lobes shift in the first 0.2–0.4 s after the snap (the left/right
   halves trade about 0.04 in brightness), then freeze. The arrival carries the light motion.
4. **Room colour carries the emotion of each beat:**
   - teal = calm, the brand promise (opening question and closing line);
   - pink = pressure (the flood of questions);
   - yellow-green = overload (zoomed in, crowded);
   - photos = reality;
   - white = the brand;
   - cream = the warm, human answer.
5. **Live grading as transition.** Photos never cut in at full colour:
   - they enter as a two-tone duotone, then develop:
     - yellow-pink → teal-mauve → teal → natural;
     - about 0.65 s for the manager shot (f176 → f195), measured as hue 175° → 80° over 5.9–7.7 s;
     - 0.2–0.5 s for small tiles;
   - they exit by going back to duotone (collage f52–56);
   - so colour saturation is the transition.
6. **Duotone palette = the brand colours**: teal/mint, coral-pink, pale yellow, mauve. The same four colours are:
   - the word blocks;
   - the logo blocks;
   - the tags;
   - the duotones.

   Light and grade both come from the logo.
7. **Brightening inside a shot.** In the phone shot, L climbs from .26 to .46 over 2.4 s as white bubbles fill the
   frame, together with the push-in. The scene ends brighter than it starts, which hands over to the white logo cut.
8. **Glass is lit with the brand gradient.** Glass cards and grid cells are filled with a teal → white-grey diagonal
   gradient (light top-left, teal bottom-right). The counter digits carry the gradient too (yellow-white highlight on
   the left of "$" digits). The glass is the brand light made solid.
9. **Motivated photo light.** Photos are chosen for strong practical light:
   - window back-light in the café;
   - pendant-lit menu boards;
   - lit wine shelves.

   The type sits in the bright part ("A private AI" over the sunlit window).
10. **Ghost-to-solid type colour.** Words arrive pale yellow (the brand's light colour) and settle to their final
    colour (grey on cream, white on teal). "No waiting" settles from left to right. The letters "cool down" into
    place: the reverse of Grainient's heat.
11. **No glow, no bloom, no flares.** All light comes from the gradients, the grade and the photos. The UI chrome is flat.

## Devices (new; numbered for the skill)
- **J1 Block-first everything.** A flat brand-colour block the size of the target arrives first and becomes the
  target. It is used for:
  - words (yellow block → word);
  - the input pill (yellow bar → white pill);
  - logo letters (squares → letters);
  - glass cards (empty tile → card);
  - word exits (a teal block eats the word);
  - tags (the tag comes before its photo).
- **J2 Dot → tile → collage strip** with a duotone arrival and a full-colour develop; a re-duotone exit.
- **J3 Block wipe-out.** One bar covers a finished sentence in one frame; the bar becomes the next object (the input).
- **J4 Parallel typing pills.** Many chat inputs type at once; each gets its send arrow when its question ends;
  pills bleed off the frame.
- **J5 Room snap plus zoom step** on an audio onset (teal → pink → yellow-green) to escalate pressure.
- **J6 Pills → flat blocks → duotone photo → developed photo** (UI dissolves into reality through colour).
- **J7 Live counters in glass cards.** Several counters with staggered starts tick every frame at different speeds,
  and "Paid" pills grow under them.
- **J8 Chat-bubble storm.** Bubbles pop in from slivers around a real person, alternating sides, with a push-in.
- **J9 Stepped blocks → logo.** Brand squares jump on twos, swap, line up and become letters (colour, then black);
  the mascot keeps the last frames alive.
- **J10 Reflowing grid over photography.** A 1 px white grid with + crosses:
  - glass-gradient cells hold real UI that grows inside each cell;
  - the grid reflows on every cut;
  - one serif-italic keyword per cut ("Training" → "Information" → "Operations").
- **J11 Match cut inside one action** (wide → tight on the same hands) while the graphics hold.
- **J12 Logo assembled inside the photo** (blocks run into the corner and become a white wordmark plus "One place").
- **J13 Split-word glass reveal.** A headline splits apart, a frosted band opens and the support line writes inside it.
- **J14 Inline photo as a word**, cycling a portrait every 3 frames with random ±4° rotation, with corner dots.
- **J15 Fixed sentence, swapping keyword.** "Role → Location → Permission": a ghost-to-solid word with tags coloured
  per keyword (periwinkle, mustard, green-dot) that arrive before their photos.
- **J16 Two-step panel wipe** (left half, then right half, 3 frames apart) back into the opening room as a bookend.
- **J17 Corner-dot focus frame.** Four white dots around the active line; they die when the line becomes an object.
- **J18 Type pairing.** Sans for the voice; serif italic for the one idea word per scene ("Training",
  "Information", "Operations", "AI").

## Camera
- 46 % of frames are still. The gradient rooms and the logo are locked off; there, the light and type move.
- Photo scenes always move slowly:
  - push-ins of 0.1–0.7 %/frame, with 1.8 % bursts at counter peaks;
  - a downward drift of 1–2 px/frame in the phone shot.
- The collage opening is the only fast camera move: a strip pan at up to 22 px/frame, with a vertical bob.
- Zoom steps are cuts, not moves (the yellow room's 1.3x).
- The cream room pushes in (0.1–0.2 %/frame), then pulls out (−0.4 to −0.6 %) to release the photos.
- No roll, no perspective, no 3D.

## Pace and sound
- 27.4 s; about 13 cuts plus 2 colour snaps; something new every 0.25–0.5 s (a word, a pill, a bubble, a counter
  tick).
- Each idea lasts 1.3–3.5 s.
- Voice −19.3 dB and music −18.2 dB, nearly equal: a voice-led film with the music as a driving bed.
- The voice pauses (−50 dB) exactly at the visual resets:
  - 5.0–5.75 (before the photo);
  - 9.5–10.0 (before the logo);
  - 11.25–11.5 (logo hold);
  - 16.5–17.0 (before "A private AI");
  - 26.25.
- Cuts sit on onsets within about 40 ms. The music is about 108 BPM.
- Music swells (−8 to −12 dB) under the reveals: 7.75 (phone shock), 10.25–10.5 (logo), 15.5 (One place), 17.5
  and 18.75 (A private AI), 25.5 (Instantly).
- (SFX: none taken. House rule: no SFX by default.)

## Palette
- Teal #2EC4B0-ish, with grey-beige #B9C2B6 gradient band;
- pink #E58C9A, with lighter #EAB8BC;
- yellow-green #E3E39A / pale yellow block #E6EE9C;
- mauve #C48FB5; coral #E05060;
- periwinkle tag #8FA2EE; mustard tag #C9A24A;
- white #FDFDFD; cream #F6F5EE;
- UI black #222 (send buttons).

## Differences from house rules (flag before reuse)
- It hard-cuts often (about 13 times) and steps on twos; the house prefers one take. Use its block carriers to turn
  most cuts into morphs, and keep a few hard snaps as the "big beats".
- It uses stock or AI photography of staff. House rule: real brand photography only.
- It ends with no logo end card (it ends on the line). That is fine if the logo landed mid-film, as here at 10.5 s.
- The 3-frame photo cycling and stepped blocks are deliberate jank; keep them for "many people / many things" beats
  only.
