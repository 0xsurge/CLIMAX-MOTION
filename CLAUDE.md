# Motion studio rules

## Render contract
- Every film is a pure function of time: window.seek(t) paints frame t.
- No CSS transitions, no setTimeout, no requestAnimationFrame in render mode, no state carried between frames. Seeded noise only (mulberry32), never Math.random.
- No will-change, translate3d or translateZ(0). Composited layers make the same t paint differently. Use 2D transforms.
- Render with node render.mjs, encode H.264 yuv420p, CRF 16.

## Motion
- Springs only: closed-form springs from lib/motion.js. No easing curves for anything that enters, exits or retargets.
- Any value with more than one target uses track(): one spring per change, each starting at its own time. Never restart a spring.
- Presets: snappy (buttons, toggles, leading edges), default (cards, containers, camera), heavy (big type, logo lockups), playful (visible overshoot, mascots only). Tiny overshoot on UI, none on type.
- Text inside a morphing box enters after the morph starts and leaves before the next one (swapAlpha).
- A pure opacity fade is never an enter or an exit.
- Never hold still: the camera is always moving. Every scene has a slow push-in or pull-out plus a gentle drift (left/right, up/down) that alternates scene to scene and hands over to the next scene through a spring, so motion never stops. Landed elements keep a small float. Measure it: no frozen stretch of 0.25 s or more. Exception (approved, Padding): a film that copies a reference whose camera locks while type builds (Marklo) keeps the camera locked during type and moves only in short camMove bursts; the motion is in the type's jump cuts.
- One continuous take by default: one camera for the whole film, built from spring keys plus a sway that always returns to centre (never linear, never reset at a scene change). Scenes change by morphing a carrier object, not by cutting; keep hard cuts for at most two or three big beats. Overlap: the next element moves before the last one settles. Measure it: flow_check.py, no jerks. Exception (approved, Padding): when copying a reference, its cut grammar wins (hard cuts between rooms, tile dissolves, mosaic, jump-cut type); flow_check jerks at type cuts are expected there.
- Borderless space (approved by the user): the film is one open space the camera travels through; no frames, panels, boxes, ground edges or demarcation lines between scenes. Full rule: .claude/skills/borderless-space/SKILL.md. Exception: a film that copies a reference keeps the reference's rooms, photo panels and cuts.

## Look
- Banned defaults (clichés):
  - centered title on a gradient
  - everything fading in
  - corner labels and frame borders
  - glow on UI chrome
  - generic particle bursts
  - crossfades between shots
  - spins, glitches, light leaks
  - bouncy easing on UI
  - dead time
- Centre what is centred: lay out statements as one centred group (flexbox, measured gaps), balance tracked type, and let the camera settle on true centre at every lockup. Measure it: flow_check.py --centre, within 8 px.
- Hierarchy: three type levels only (display, support, label) with big jumps between them; one focal point per frame; when type speaks, the UI recedes (smaller, blurred), and the reverse.
- Moving light is allowed when it is motivated: rim light passes that travel along an edge and die away, soft light sweeps that carry a scene change, light pools under products, glowing lines as they draw. Random light leaks and static glow on buttons stay banned.
- One display face, one UI face. One accent color unless the brief says otherwise.
- Real product UI, logos and fonts. Never redraw UI that exists.
- Every 2 to 4 seconds something new must happen on screen.

## Sound
- Score and SFX are synthesized in code unless a track is supplied.
- Place hits on the measured beat grid (beats.json). Loudness -14 LUFS.

## Loop before you show me anything
1. Render one frame per beat as a contact sheet and LOOK at it.
2. Score it 1-10 on: hook in first 2s, readability at phone size, motion quality, variety, brand accuracy, sound sync.
3. Fix the 3 worst problems. Repeat until every score is 8+.
4. Only then do the full render.

The /motion-reel skill (.claude/skills/motion-reel) holds the full pipeline. Its reference/RULES.md has the detailed version of these rules.

## Remotion
The Remotion agent skills (remotion-*) live in .claude/skills, installed from github.com/remotion-dev/skills at commit c7cb2fd (skills v4.0.540). Use them when a film is built in Remotion. Where their defaults differ from these rules, these rules win: springs (Remotion's spring() or lib/motion.js) instead of interpolate() with easing curves for anything that enters, exits or retargets, and no light leaks.

## GSAP
GSAP 3.15.1 and its plugins (MorphSVG, DrawSVG, MotionPath, SplitText, Flip, CustomEase) are vendored in the motion-reel engine (engine/lib/gsap).
Use them inside the render contract: one paused master timeline, primeTimeline(tl) once, window.seek = t => { tl.seek(t, false); } (returns nothing),
and springEase(preset) for every ease, never GSAP's built-in curves. See engine/lib/gsap/README.md.

## Impeccable
The Impeccable design skill (.claude/skills/impeccable, from github.com/pbakaus/impeccable at commit 5af4319, skill v4.8.0, Apache 2.0) is installed
without its automatic hooks. Use it to critique and audit the pages, UI screens and players we build (`impeccable detect <file-or-url>` for the
62-rule detector). Its engine downloads to ~/.impeccable on first use, checksum-verified; telemetry is off (`impeccable telemetry off`, rerun in a
fresh session). For films, these motion rules win where it differs: springs only, one continuous take, no light leaks.

## three.js
three.js 0.187.0 is vendored in the motion-reel engine (engine/lib/three, MIT) for real 3D inside window.seek films: createStage() from
engine/lib/three-stage.js, transforms computed from springs of t, one render per seek, no animation loop or clock. It ships only as ES modules;
render.mjs launches Chromium with --allow-file-access-from-files so file:// films can import them. See engine/lib/three/README.md and
templates/three-example.

## ComfyUI
ComfyUI (github.com/Comfy-Org/ComfyUI) with the SDXL Lightning 4-step checkpoint (OpenRAIL++, commercial use allowed) installs to /opt/ComfyUI via
install_comfyui.sh; comfy_generate.py makes one seeded image headless (~2-4 min per 1024 px image on this CPU). Not SDXL Turbo: non-commercial.
Generated images are for sets, plates, backgrounds and textures only, never in place of a brand's real products, logos, photos or UI.

## HyperFrames
HeyGen's HyperFrames agent skills (hyperframes, hyperframes-cli, hyperframes-registry, media-use, figma, remotion-to-hyperframes, reverse-any-video,
slideshow, style-sampling) live in .claude/skills, from github.com/heygen-com/hyperframes at commit 2679bcd (Apache 2.0). Use them when a film is
built in HyperFrames. Run its CLI through .claude/skills/motion-reel/scripts/hyperframes.sh (pinned 0.9.13, telemetry off, local Chromium). These rules win where its defaults differ: springs only, one continuous take,
no light leaks, glitches or film grain, real brand assets only.

## Launch style
For any launch, promo or product film, read .claude/skills/launch-style/SKILL.md first (the look reverse-engineered from the six reference launches the user chose; study in videos/reference/launch-study/STUDY.md). Sound effects (approved on Padding, climax-launch/SOUND.md "APPROVED SOUND RECIPE"): effects are taken from the reference film itself (Demucs + repetition removal), never synthesized by me; a short burst on every word that appears, a chime on every typed sentence, the reference's own blips, clicks, dings and whooshes on the moments that do the same job. The music is the user's song started from its first second, singer removed under a voiceover. My own synthesized pops, clicks, whooshes and end sounds and the files in climax-launch/banned-sounds/ stay banned, as do platform end-card sounds.

## Camera
For every film camera, follow .claude/skills/camera-style/SKILL.md (measured from the user's favourite camera reference, study in videos/reference/camera-study/STUDY.md): flat 2D camera with no roll and no perspective on type or UI, exponential ease-in-out moves (camMove), holds between moves, zoom dives. Camera moves are the one exception to springs-only.

## The proven method
For every launch, promo or product film, start with .claude/skills/climax-launch/SKILL.md: the formula (fixed taste and quality bar, then idea, colour theory, world, light, transitions, type, camera, pace and sound derived fresh from each brand's meaning) behind the Sterling film the user called perfect. Each film must be unique to its brand: never reuse Sterling's palette, world or structure by default; Sterling (videos/sterling-v3) is only a worked example.

## Creative director
For any new project, direction, concept or treatment, start with .claude/skills/creative-director/SKILL.md: load all the skills, write the story first (the customer is the hero, the brand is the guide: StoryBrand and Steve Jobs plainness, creative-director/STORY-PROMPT.md) and wait for approval of the script, think from them
without copying, ban the obvious ideas, check videos/DIRECTION-LEDGER.md so nothing repeats, write three directions from three lenses, choose with
scores and reasons, deliver the full creative direction and storyboard, and wait for approval before building. The prompt to start it is
.claude/skills/creative-director/PROMPT.md.

## Full skill load (approved by the user)
Before every film, and again before every new cut of it (never work from memory), read in full:
- climax-launch: SKILL.md, TRANSITIONS.md, DEVICES.md, STORYBOARD.md, CRAFT.md, LUXURY.md, SOUND.md;
- camera-style/SKILL.md and launch-style/SKILL.md;
- borderless-space/SKILL.md (every film and every storyboard);
- texture-motion/SKILL.md when the film uses that style (the Krea study: twos, halftone, focus pulls, caret carriers);
- screen-in-screen/SKILL.md when the film uses that style (the director reel: 3D screen-in-screen dives, UI on 3D planes, voice-led captions);
- rune-labs/SKILL.md and rune-labs/STORYBOARD.md (the director's storyboard chapter) when the film uses that style (the Gains, Grainient, Vale, jusk and Marklo studies: everything arriving pastel and developing to true colour, editorial paper and brown rooms with a serif voice, mosaic and tile-dissolve scene changes, block-first brand blocks, duotone photos that develop, reflowing glass grids over photography, three rooms flipped by physical carriers, matter becoming light, living light, lit typed letters, pouring auroras, room colour per idea, one gradient carrier, orb portals, ring-to-logo, typed bracket tags, pixel halo, beat-synced bursts);
- motion-reel: SKILL.md, reference/RULES.md, and run its critique loop (review.py, flow_check.py, reference/CRITIQUE.md) on the render;
- impeccable whenever the film shows UI screens (phones, apps, web pages).
Start the first reply of each round with one line naming the skill files loaded, so the user can see it.
Remotion and HyperFrames skills apply only when a film is built in those engines.

## Latest approved rules
climax-launch/CRAFT.md and climax-launch/SOUND.md hold the rules approved on the Obi Igwe reel (videos/obi-reel): read them with SKILL.md before any film. Voiceover: Kokoro female voice (install_kokoro.sh, tts_kokoro.py), narrator speaks to the viewer, never about the client. Save new rules to the skills only after the user approves them.
