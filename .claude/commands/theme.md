---
description: Start a film in one of the studio's proven themes. Usage: /theme texture <brand, product and brief>
argument-hint: texture <brand + product + brief>
---

# /theme

The user ran: `/theme $ARGUMENTS`

The first word is the theme; everything after it is the brief (brand, product, copy, references, format, music).

## Themes
| theme | skill | proven on |
|---|---|---|
| `texture` | `.claude/skills/texture-motion/SKILL.md` (from the Krea Motion study) | oraimo SpaceBuds Neo+ (`videos/oraimo/texture`, approved: "I love the whole video") |
| `screen` | `.claude/skills/screen-in-screen/SKILL.md` (from the director reel) | (new; first use: the Raenest entry) |

For `screen`: load the same full skill set plus screen-in-screen and borderless-space, then follow the director arc in its section 6, with the brand's own containers, UI and words.

If the theme isn't in this table, list the themes and ask which one to use. If the brief is empty, ask for the brand,
the product and its real assets (logo, product photos or renders, copy), then start.

## `texture`
1. **Load the skills in full** (CLAUDE.md "Full skill load"): climax-launch (SKILL, TRANSITIONS, DEVICES, STORYBOARD,
   CRAFT, SOUND), camera-style, launch-style, **borderless-space**, **texture-motion (its Part 0 rules win over everything else in it)**,
   motion-reel (SKILL, RULES, CRITIQUE), and impeccable if the film shows app screens. Start the reply with one line
   naming the files loaded.
2. **Gather the real brand:** logo, the one hero product (real photos or renders), fonts, colours, copy. Find people
   photos for the brand's audience on Unsplash (free licence only, 2000 px), with a CREDITS.md.
3. **Fill the proven structure** with this brand's own words, colours and world (never oraimo's or Krea's):
   1. Hook: "Introducing [product]" types with an outline ghost; brand-colour strokes draw themselves, one cuts a letter.
   2. Dive through a letter of the name into a card showing the ONE product.
   3. The card opens out into a light field; the product holds its place while people doing different things fan out.
   4. A chat thread of four bubbles, iPhone-style pops, at least 0.9 s each, held to read.
   5. A fast pan into one photo window with a stepped trail, a new person every 4 frames.
   6. The drop: a three-word claim rises letter by letter.
   7. Feature cards in depth with live content (counters, bars, toggles), focus moving card to card, ~1.5 s each.
   8. A pill grows out of a dot and types the product name.
   9. Brand-colour fog: the big claim grows as it types; a line from the caret writes "Made for [photo tile on every beat]".
   10. Two hard-swapped claims, then the logo on black.
   Adapt the beats to the brand where its meaning asks for it (the climax-launch uniqueness test), but keep the rules.
4. **Show the plan in a few lines** (the copy for each beat, the colours, the music) and wait for the user's OK.
5. **Build** a `window.seek(t)` page in `videos/<brand>/texture/` (the oraimo page `videos/oraimo/texture/index.html`
   is the worked example to copy the machinery from: cm/ct camera tracks, the time warp, the handover function, the
   pops, the stepped trail, the halftone layer).
6. **Check before showing:** contact sheets, 12 fps strips through every handover, `flow_check.py`, readability of
   every line at phone size. Fix any jump, any unreadable hold, any blurred text.
7. **Render** on twos with light motion blur (`--fps=12 --sub=6 --shutter=0.3`, doubled to 24 fps), mix to −14 LUFS,
   deliver 1080p for review and 4K (`--scale=2`) once approved. Music: the user's track, or royalty-free; warn about
   copyright if the track is lifted from another video.
8. Commit and push; send the file.
