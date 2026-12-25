# Climax FX (After Effects panel)

Its own extension: 74 one-click effects in 7 tabs, each with a live preview, settings, favourites (★) and saved presets.
After Effects 2022 (v22) and newer, Mac and Windows. Uses only effects built into After Effects (no paid plugins).

## How it works
- Pick an effect, set it up, press **Apply** (or **Insert** for glass cards and taps).
- Everything stays editable: Apply adds sliders named "Effect / Setting" in **Effect Controls** (Duration, Bounce, Delay,
  Distance...) driven by expressions. Motion is a spring: Duration = settle time, Bounce 0 = no overshoot.
- **Start at**: Layer in-point (moves with the layer) or Playhead. **Direction**: In (enter) or Out (exit, before the out-point).
- The footer shows how many layers are selected and which Climax FX effects are on the first one; click × on a chip to remove it.
- **Save** keeps your settings as a preset in the list; ★ pins an effect to Favourites.

## Tabs
- **Easing (10)**: Climax Standard, Emphasized, Decelerated, Accelerated, Anticipate (bezier curves on selected keyframes);
  Spring Soft, Spring Bouncy, Snap, Bouncy (a spring between your keys); Custom Curve (drag the handles).
- **Text (26 + 2 loops)**: Hero Reveal, Slide Up, Word Stagger, Letter Stagger, Word Bounce, Burst, Typewriter, Bounce Up,
  Bounce Rotate, Soft Bounce, Iris, Number Counter, Elastic In, Scramble, Glow Reveal, Glide Glow, Wave Drop, Prompt Type,
  Tracking In, Flip Up, Blur Focus, Pop Letters, Cascade, Line Rise, From Center, Skew Slide; loops Drift and Hover (any layer).
  Built on text animators with Expression Selectors, so each letter, word or line runs its own spring.
- **Transitions (14)**: Pop In, Whip Pan, Spin In, Blur, Zoom In, Iris, Pixel Scan, Halftone Reveal; stagger family for
  several layers: Rise, Drop, Pop, Slide, Fade (order: selection, top, centre, random; layout: keep, row, grid, diagonal, stack)
  and Carousel (an endless scrolling row).
- **Glass (3)**: Liquid Glass and Colored Glass insert a card that bends and frosts what is under it (controls on its null);
  Glass Object turns the selected layer into glass.
- **Styles (9)**: Soft Shadow, Glow, Hairline, Inner Highlight, Light Sweep, Display (SF Pro Display, if installed), Chrome,
  Liquid Color, Anamorphic Streak.
- **Expressions (8)**: Wiggle, Bounce, Bounce Out, Loop Out, Random Seed, Sine Wave, Hover Float, Throw. Each shows its code
  with a Copy button. Applies to selected properties, or Position when you select only layers.
- **Cursor (2)**: Pixel Tap and Tap Ripple, placed at the playhead.

## Install
Open `climax-fx.zxp` with ZXP Installer, restart After Effects, then **Window > Extensions > Climax FX**.

## Tests
`node tools/build/test_fx.js tools/climax-fx/host.jsx` runs every effect in an After Effects stand-in and evaluates every
expression it writes.
