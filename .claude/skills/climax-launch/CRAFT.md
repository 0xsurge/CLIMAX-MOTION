# Craft rules approved on the Obi Igwe reel (part of /climax-launch)

The reel is a 34 s portfolio film that the user called "lovely", reached after many rounds of feedback. The build is
`videos/obi-reel/film/index.html` and its storyboard is `videos/obi-reel/STORYBOARD.md`. These are the rules that came
out of the feedback. Apply them as principles for every brand, not as a template.

## Pace (user-approved)
- **The base pace is fast:** transitions take 3–10 frames, words come in every half beat, and holds are short.
- **Slow down only the one statement that must be read in full**, about 1.6× (the Obi reel's "I turn complex products
  into clear stories"). Everything else stays fast. Slowing the whole film was rejected as too slow.
- **The product swap is split-second:** about 6 frames per item, a quarter to a fifth of a second each.
- The time-warp approach in the film page does this: insert a hold for the swap, stretch one span, and keep the rest
  as it is.

## Type and text
- **Type size follows the reference (user, Padding).** When a film copies a reference, measure its type and match it
  (Padding/Marklo at 1080p: serif voice 64 px, centre lines 50 px, text on photos 44 px, one big line 70–72 px, sans 50 px);
  the user rejected type that was bigger than the reference. A logo alone on screen is 50 % bigger than the reference's
  tiny lockup (60–66 px high at 1080p, URL 36 px). Otherwise labels are bold and readable in a real designer face. The Obi reel
  used **Satoshi** from Fontshare, which is free for commercial use. Never use small spaced-out monospace caps; they
  read as AI filler.
- **No filler captions or counters:** no "1 of 6", no "Selected work", no "Brand · Product film" lines under the frames.
- **Make key small lines stand out with highlight boxes:** bold italic white on a bright contrasting box (orange
  #F26A1B on the light-blue ground).
- **Switch type colour with the ground:** white on dark; dark navy (#0B1B3F) on light. On a photo, use navy plus a
  soft white glow. Never put an accent colour on a ground of the same hue.
- **Buttons and slots:** no step numbers; centre the text in the button.

## Grounds and colour
- **Avoid big fields of thick saturated colour:** the full #3D7BFF flood was "too much". Use light gradients instead,
  taken from the brand's own imagery (the light blue behind the client's portrait: white centre, #A9C6F0 edges).
- **Mix grounds across chapters:** dark rooms, light gradient sections, and **one live photographic world**. The user
  loves a bright green meadow under a blue sky (a reference from the astronaut film). Use a slow push and reveal it
  through the carrier (a circle opening out of a dot).
- **Put a real picture behind every UI card or slot:** a big, softly blurred still (blur about 26 px), changing with
  the content.

## Real imagery everywhere
- **Every frame, box, pill or orbit item holds a real image:** scenes, products, UI. Never an empty outline or plain
  dots.
  - The focus frame shows a real scene sharpening inside it.
  - The orbiting dots became 22 scene thumbnails.
- **The product swap (a living slot):** "Your [product]" becomes a card that flips through real products and brands.
  - **Physical products:** real photos with the background removed (rembg `isnet-general-use`), on a light card, each
    with a light sweep and a soft click.
  - **Logos:** flat, the real artwork (Wikimedia / Simple Icons). Don't make logos 3D.
  - **The hero product can be a 3D render** that turns about 45°, with the next item taking over the turn. A
    rotationally symmetric object needs a printed stripe or mark so the turn is visible.
- **Where to get images:**
  - **Search:** web search scoped to unsplash.com to find photo pages, then read the `images.unsplash.com/photo-…`
    address from the page with the web-fetch agent and download it. Unsplash's own search and download endpoints
    refuse automated requests.
  - **Licence:** everything used must be free for commercial use (Unsplash License, Mixkit, Fontshare, brand logos for
    portfolio display).

## Carrier, camera and transitions
- **Carrier transitions everywhere** (TRANSITIONS.md), and the **travelling flat camera** (camMove) between places.
  Keep both: handovers with a fixed camera read as static.
- **The camera ride must keep moving:** with a time warp, the swarm and the sway run on real time, so the world never
  freezes during an inserted hold.

## Close
- Portrait, name, a short line ("Work with me"), and a big solid CTA pill ("Book a call today"), with the voice saying
  the CTA.

## Process lessons
- **Load the skill files and write the storyboard before building.** Working from memory produced slow, fade-based,
  "basic, AI-looking" transitions.
- **Save rules to the skills only after the user approves them.** Unapproved rules get deleted (the 17 characters
  per second reading-speed rule was removed at the user's request).
- **Report honestly what can't be done.** Tell the user about copyright limits and blocked sources, and offer the legal
  alternative.
