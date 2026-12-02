// sketch.js — the film itself.
//
// THE ONE RULE THIS FILE OBEYS
// seek(t) paints the frame at time t. Nothing else. No timers, no
// requestAnimationFrame, no variable that remembers what the last frame looked
// like. Give it t = 4.2 and it paints second 4.2, whether that is the first
// frame rendered or the thousandth. That is why the render is reproducible and
// why you can jump straight to any moment to inspect it.

import { spring, springTo } from "./lib/spring.js";

// ---- THE PARAMETERS THAT DRIVE THE OUTPUT -------------------------------
// Everything the film looks like comes from these. Change a number here and the
// whole piece changes. This is the list to point at when someone asks what
// drives the motion.

export const W = 1920;          // frame width in pixels
export const H = 1080;          // frame height
export const FPS = 30;          // frames per second
export const DURATION = 9;      // total seconds

const BG     = "#0E0F12";       // near-black. not pure black: pure black crushes on phones
const INK    = "#F2F3F5";       // off-white for the lead word
const ACCENT = "#FFC400";       // ONE accent colour. the punch word and the bar.

const SLOT = 2.4;               // seconds each phrase owns
const LOCKUP_AT = 7.2;          // when the name card takes over
const EXIT_LEAD = 0.18;         // how early a phrase starts leaving, so it
                                // overlaps the next one instead of leaving a hole

// The script. Each phrase is a quiet lead word and a loud punch word.
const PHRASES = [
  { lead: "CAPTURE", punch: "ATTENTION" },
  { lead: "TRIGGER", punch: "EMOTION"   },
  { lead: "DRIVE",   punch: "ACTION"    },
];

let FONT = null;
export function setFont(f) { FONT = f; }

// ---- helpers ------------------------------------------------------------

// Draw text that rises up out of nothing, with no fade.
// A pure opacity fade is never an enter. Instead we clip to a box and slide the
// word up into it, so it appears to emerge from behind an edge — the way type
// behaves on a real title card.
function riseIn(p, str, x, baselineY, size, colour, amount) {
  const clipPad = size * 1.25;
  p.push();
  p.drawingContext.save();

  // the mask: a box sitting on the baseline. nothing paints outside it.
  p.drawingContext.beginPath();
  p.drawingContext.rect(0, baselineY - clipPad, W, clipPad);
  p.drawingContext.clip();

  // amount runs 0 -> 1. at 0 the word sits a full line below the baseline
  // (hidden by the mask), at 1 it is on the baseline.
  const y = baselineY + (1 - amount) * size * 1.15;

  p.noStroke();
  p.fill(colour);
  p.textFont(FONT);
  p.textSize(size);
  p.textAlign(p.LEFT, p.BASELINE);
  p.text(str, x, y);

  p.drawingContext.restore();
  p.pop();
}

// ---- the frame ----------------------------------------------------------

export function drawFrame(p, t) {
  p.background(BG);

  // Every phrase is asked to draw itself. A phrase that has not started yet, or
  // has already driven off the top, draws nothing. Near a hand-off TWO phrases
  // are on screen at once — the old one still sliding out while the new one
  // rises in. That overlap is deliberate: without it the frame goes empty for a
  // third of a second between phrases, and dead frames are the one thing a
  // title sequence can never afford.
  PHRASES.forEach((phrase, index) => {
    const start = index * SLOT;
    if (t < start) return;

    const exit = spring(t, start + SLOT - EXIT_LEAD, "heavy");
    if (exit > 0.995) return;             // fully gone, nothing to paint

    drawOnePhrase(p, t, phrase, start, exit);
  });

  if (t >= LOCKUP_AT - 0.2) drawLockup(p, t);
}

function drawOnePhrase(p, t, phrase, start, exit) {
  // CAMERA. A slow push across the slot. Barely visible, and the frame feels
  // alive instead of frozen. "default" preset: containers and camera.
  const push = springTo(t, start, 1.0, 1.035, "default");
  p.push();
  p.translate(W / 2, H / 2);
  p.scale(push);
  p.translate(-W / 2, -H / 2);

  // The exit drives the whole group up and off the top of the frame.
  p.translate(0, -exit * (H * 0.9));

  const marginX = 220;
  const leadSize = 130;
  const punchSize = 268;
  const leadBase = 430;          // baselines chosen so the block sits optically
  const punchBase = 690;         // centred in the frame, not drifting low

  // LEAD WORD rises first. "heavy" — big type gets no overshoot.
  riseIn(p, phrase.lead, marginX, leadBase, leadSize, INK,
         spring(t, start + 0.04, "heavy"));

  // THE BAR behind the punch word. It wipes open horizontally, and it hugs the
  // word rather than running the full width: the slab is part of the lockup, so
  // its size has to come from the type it sits behind.
  p.textFont(FONT);
  p.textSize(punchSize);
  const punchW = p.textWidth(phrase.punch);

  // Anton's capitals stand about 0.72 of the font size above the baseline. The
  // slab clears that by a margin top and bottom, so no letter is ever sheared
  // by its own background.
  const capH = punchSize * 0.72;
  const padTop = punchSize * 0.15;
  const padBottom = punchSize * 0.20;
  const barY = punchBase - capH - padTop;
  const barH = capH + padTop + padBottom;

  const barGrow = spring(t, start + 0.16, "snappy");
  p.push();
  p.noStroke();
  p.fill(ACCENT);
  p.rect(marginX - 30, barY, (punchW + 60) * barGrow, barH);
  p.pop();

  // PUNCH WORD rises into the bar, knocked out in the background colour.
  // It starts after the bar so you read the slab opening and then the word
  // landing in it — two events, not one mush.
  riseIn(p, phrase.punch, marginX, punchBase, punchSize, BG,
         spring(t, start + 0.26, "heavy"));

  p.pop();
}

function drawLockup(p, t) {
  // The name card. Enters on the same heavy spring, then holds.
  const a = spring(t, LOCKUP_AT + 0.05, "heavy");

  p.push();
  p.translate(W / 2, H / 2);
  p.scale(springTo(t, LOCKUP_AT, 1.06, 1.0, "default"));
  p.translate(-W / 2, -H / 2);

  riseIn(p, "OBI IGWE", 220, 560, 190, INK, a);

  // A short accent rule under the name, opening after it lands.
  const rule = spring(t, LOCKUP_AT + 0.28, "snappy");
  p.noStroke();
  p.fill(ACCENT);
  p.rect(222, 612, 560 * rule, 14);

  riseIn(p, "MOTION DESIGNER", 220, 730, 64, INK, spring(t, LOCKUP_AT + 0.40, "heavy"));
  p.pop();
}
