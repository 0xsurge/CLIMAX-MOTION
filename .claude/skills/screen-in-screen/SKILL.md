---
name: screen-in-screen
description: The "director" reel style (videos/reference/director-ref/STUDY.md): a real 3D camera that flies from screen into screen, where every new scene already exists inside a screen of the old one (monitor → window → desk → phone → app), real or rebuilt UI mapped onto tilted, lit 3D planes, simple bevelled 3D props (three.js), voiceover-led kinetic captions synced word by word, typing as the beat, objects as punctuation, and a CTA typed into real UI. Use with /climax-launch (the director) and borderless-space when a film should feel like 3D motion graphics around real apps, or when the user names this style.
---

# /screen-in-screen

Measured from the "What if Claude could make videos like mine?" reel (46.9 s, 30 fps, −14 LUFS). Study:
`videos/reference/director-ref/STUDY.md`. This is a style chapter: /climax-launch is the director (study the reference,
write the script, plan every scene, then build), and CLAUDE.md, borderless-space, texture-motion Part 0 (sharp text,
readable holds, eased transitions, no jumps) still apply. Re-derive the world, words and objects from each brand.

## 1. The structure: every scene lives inside a screen of the one before
- Plan the film as a **chain of containers**, not a list of shots: e.g. hill → retro monitor → its screen → a big screen
  in a city window → a desk → a phone on the desk → the chat in the phone → the app → the desktop around it → a device
  → its screen → the next world.
- Each transition is the camera **flying into a screen** (the screen grows until its bezel leaves the frame on all sides,
  and the content is already live inside it) or **pulling out of one** (the current scene shrinks into a screen that sits
  in a bigger world). The carrier is always a screen, window, card or device.
- Alternate in and out so the viewer feels depth both ways: dive in, dive in, pull out to reveal the container, dive in.
- Hard changes only inside a whip or a push through glass, hidden by motion blur (the reference has ~12 in 47 s).

## 2. The camera: a real 3D camera that never stops
- three.js PerspectiveCamera (fov 30–40), keyed with camMove (camera-style) on position, target and fov; flat type
  layers stay square to the lens.
- Moves: dolly in through a screen, pull out to reveal, slight orbit (≤15°) around a tilted plane, a small roll allowed
  here (≤ ±2.5°, a house exception for this style only), whips between containers.
- Fast take-off, long soft landing (tau 0.12 in, 0.3–0.5 out); near-still frames only ~10% of the film; landed scenes
  keep a slow drift.
- Motion blur on moves (render.mjs `--sub 4 --shutter=0.3`), depth of field on the planes behind the focus (≤3 px on
  anything with text).

## 3. UI on 3D planes
- Capture the real UI (Playwright screenshots of the product, real app screens) or rebuild it in HTML/CSS, render it to
  a texture (a canvas or the screenshot PNG) and map it on a plane or a device screen in three.js.
- Tilt planes 10–35°, light them (soft key + rim), give them a contact shadow; screens sit in devices (monitor, phone,
  laptop, handheld) built from rounded boxes.
- When the camera dives in, swap the texture for the live DOM layer at the moment the screen fills the frame, so the
  UI becomes sharp and interactive (typing, scrolling) — keep the pixel position identical across the swap (no jump).

## 4. Props: simple, bevelled, lit
- Build props in code: rounded boxes, cylinders and voxels (a mascot, a keyboard of key-caps, a page, a stamp, a coin,
  a card), MeshStandardMaterial with low roughness, one warm spotlight cone, contact shadows. No heavy models needed.
- Objects punctuate the story: a stamp lands on the bad example, a page flies in as "the file", a coin drops into a
  wallet. Each lands on a spring with a squash.
- Backgrounds may be generated plates (ComfyUI, sets only) or real photos; the product and its UI stay real.

## 5. Voice and captions
- Voiceover leads (Kokoro female voice by default, speaks to the viewer; or the user's own voice). Transcribe it
  (`transcribe.py`) and drive every caption word from the word timings.
- Captions: word by word, rising from blur (≤3 px), small and white over the scene; key words change colour or get a
  highlight swipe; 3–5 lines become **slam words** (huge, condensed, two colours) for the turns.
- Typing is the beat: lines the narrator says are typed live into real UI (a chat box, a search field, the product's
  own input), one keystroke every 1–2 frames, caret visible.
- (Banned since: no air passes, whooshes, word pops or tap clicks; default no SFX, see climax-launch/SOUND.md BANNED SOUNDS.) Music bed under the voice
  (SOUND.md); mix to −14 LUFS.

## 6. The arc (the reference's, adapt per brand)
1. Hook question over a living world (0–3 s), the first dive into a screen.
2. The problem as a familiar UI moment (people asking, a chat, a search).
3. The wrong way shown literally (the generic result, stamped).
4. The turn: "What's missing? ___." typed in a chat.
5. The method: the product doing the work, scene by scene, each scene inside a device.
6. The proof: "this video was made with it", pulling out through every container at once.
7. The CTA typed into real UI (a comment, a search, a download button), plain text beside it.

## 7. Build notes
- One page: a three.js canvas (scene, devices, props, camera) under a DOM layer for type and live UI; `window.seek(t)`
  sets camera and objects from springs/camMove of t, renders once. Textures are made once at load.
- Every container hand-off is computed from the next scene's camera at the hand-off time (texture-motion Part 0 rule 6).
- Check: 12 fps strips through each dive; no jump at the texture→DOM swap; every caption readable at phone size.
