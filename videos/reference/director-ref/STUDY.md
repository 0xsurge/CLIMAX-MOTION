# "Director" reel (What if Claude could make videos like mine?), frame by frame

The user's upload, `ref.mp4` (git-ignored). 1276×718, 30 fps, 1407 frames, 46.9 s, −14.1 LUFS. Every frame stepped
through in one-second sheets (`sec/s00–s46.jpg`, git-ignored). Transcript: `words.json` (faster-whisper). Camera:
`flow.json`. The user wants this style for a Raenest contest entry.

## What the speaker says (the method)
"What if Claude could make videos like mine? Every time I post one, people ask the same thing: what's the prompt?
Wrong question. There is no magic prompt. Ask Claude for a cool video and you get slop, because most people treat it
like an editor. They type 'make it look good' and hope for the best. What's missing? A director. So I wrote my directing
down as one skill file. It studies the reference, writes the script, plans every scene, then animates it in code.
3D motion graphics, captions, sound. Same Claude, different director. This video you're watching right now was made
with that exact skill. It does most of the work. You just bring the idea and your taste. Comment 'director' and I'll
send it to you."

So the "director" is **one skill file** that: studies a reference → writes the script → plans every scene → animates
it in code (3D motion graphics, captions, sound). Claude does the rest.

## How it was made (what the frames show)
- **Mostly code, not Blender.** The 3D is real-time-rendered geometry of the kind three.js / React Three Fiber
  produces: simple shapes with rounded bevels (the orange "Claude" mascot, the voxel keyboard, the Game Boy, the paper
  page, the camera with a lens), soft area light with a spotlight cone, contact shadows, film-like depth of field,
  heavy per-object motion blur. Voxel/blocky models (the mascot, the keyboard keys, the plant) are typical of low-poly
  assets or procedural boxes in code. A few plates look AI-generated (the grass hill and sky, the city window at night,
  the desk scene, the office photo at 1:02), used as backgrounds.
- **UI screens are real or rebuilt in HTML/CSS** (the iMessage-style chat, the Google search page, the Claude app
  prompt box, the YouTube page, a phone keyboard) and **mapped onto 3D planes** that tilt and turn in space. That is
  the main trick: flat UI as textures on 3D cards and screens, with a real 3D camera moving around them.
- **Captions are kinetic, word by word**, synced to the voice (Whisper-style word timings): each word blurs/rises in,
  key words change colour (purple, coral) or get a highlight swipe, some lines are huge slams ("SAME AI,", "DIRECTOR",
  "A LINE OF CODE.", "3D SCENES.", "kinetic type").
- **Sound:** the speaker's voiceover leads; soft whooshes on every camera move, typing ticks, a beat under it. Mixed to
  −14 LUFS.

## The editing style
1. **Screen-in-screen dive (the signature).** You are always inside something that is inside something:
   - the retro monitor on the hill → its screen fills the frame → it becomes a big screen in a city window →
     pull back to a desk with that monitor → the mascot on the desk;
   - the phone on the desk → dive into its chat → the chat becomes the scene;
   - the Claude app window → pull out to a Mac desktop → the window is one app among others;
   - the Game Boy → push into its screen → the code on it becomes the next scene → that scene shrinks onto a plate
     inside a 3D product shot.
   Each new frame **already exists inside the old one**, so a "cut" is really the camera flying into a screen. The
   carrier is always a screen.
2. **A real 3D camera that never stops:** dolly, tilt, orbit a little, push through glass, pull out to reveal the
   container. 162 of 1406 frames are near-still; roll up to ±2.4° (it does roll, gently). Moves are fast with long,
   smooth landings and strong motion blur during the move.
3. **Tilted UI planes.** Phones, windows and cards sit at 10–35° in 3D, lit, with depth of field — never flat on the
   lens except for the big text slams.
4. **Typing as the beat.** Lines are typed live into real UI (the chat box "Wrong question.", the Google box "There is
   no magic prompt", the Claude box "make a cool 3D video", the YouTube comment "made with that exact SKILL.") — each
   keystroke on the voice.
5. **Show the joke, then the fix.** The "slop" beat is literal: a generic synthwave "COOL 3D VIDEO" with a camera
   stamping a red "SLOP" stamp on it.
6. **Objects as punctuation:** a paper page "director" flies in and lands as the skill file; a stamp; the mascot.
7. **Whip transitions with motion blur** between containers (12 hard changes in 47 s, each hidden in a whip or a push
   through glass), plus one white flash into the phone at the end.
8. **Ending:** a call to action in the same UI language (a phone's comment field typing "director"), next to plain text
   "Comment director / I'll send it to you".

## Do we already have this?
Partly. Our skills already hold most of the pieces:
- **climax-launch** is our "director": it's a formula that studies the reference, derives idea/colour/world from the
  brand, writes the storyboard, then builds. That is the same idea as his skill file.
- **STORYBOARD.md** = "study the reference, write the script, plan every scene".
- **camera-style + borderless-space** = the travelling camera and the carrier transitions (his screen-in-screen dive is
  our carrier law with a screen as the carrier).
- **three.js** is vendored (`engine/lib/three`) and we used it for the oraimo case; **DEVICES** has the lens portal,
  click-becomes-world and tilted UI planes (launch-style §3).
What we don't have yet as one tool: **a "screen-in-screen 3D" chapter** — UI captured or rebuilt as textures on 3D
planes, a real 3D camera (three.js) flying through screen after screen, kinetic captions synced to a voiceover
(transcribe.py), and the recursive "every frame lives inside the previous one" structure.
