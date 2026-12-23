# Climax Tools (After Effects panel)

Our own easing and quick-tools panel. Works in After Effects 2022 (v22) and newer, Mac and Windows.

## Ease tab
- **Graph**: drag the blue (out) and teal (in) handles. Shift flattens a handle; Alt (or the magnet) snaps to a grid.
  The solid line is the value curve, the dotted line is the speed curve. The ball on the track under the graph plays the
  timing; drag it to scrub. You can also type values into the cubic-bezier line.
- **Toolbar**: undo, redo, snap, mirror (both handles move together), flip (In becomes Out), speed curve on/off,
  read the curve from selected keyframes, save to My curves (bookmark).
- **Apply to keys**: select two or more neighbouring keyframes (or one, to ease the segment after it), then click.
- **Presets**, coloured by family: blue In, teal Out, white Both, amber Special. Rows go soft, normal, hard.
  Special: Fast, House cam (our camera curve), Linear, and four expressions (fx): Back, Bounce, Spring, Clear.
  Tick "apply on click" to apply the moment you click.
- **My curves**: saved between sessions; × deletes, double-click renames.
- Position cannot take negative speed, so for overshoot on Position use Back, Bounce or Spring.

## Tools tab
- **Align**: left, centre, right, distribute across; top, middle, bottom, distribute down. One layer aligns to the comp.
- **Stagger**: Frames (gap) and Step (how many layers move together), reverse order, then Stagger. Shift-click ± for 5.
- **3D > RING**: select your cards (thumbnails, images, text), click RING. It makes a 3D "Ring hub" null, spaces the
  cards evenly round a circle on it, tilts it toward the camera, adds a glowing "Ring line" and starts a slow spin.
  Change it on the hub in Effect Controls: Radius, Tilt, Spin speed (degrees per second; 0 stops it, negative reverses),
  Start angle, Face outward (cards turn with the ring instead of facing the front). Move or scale the hub to place the
  ring, e.g. above someone's head. Works with any camera, including CAM. To add cards, delete the ring and build again.
- **Create**: NUL null, ADJ adjustment, SOL solid (click the swatch for its colour), CMP precompose, CAM camera on a rig,
  SHA shape, TXT text, DSH dashes on selected strokes (or a new marching dashed line).
- **Layer**: ANC anchor to centre, CTR move to comp centre, PAR parent to a new null, FLP flip, SEQ sequence,
  TRM trim to work area, CLR clear expressions.
- **Effects and motion**: MIR Mirror, FILL, BLUR, TINT, SPR spring, DRF drift, BCK back, BNC bounce.
- Every action is one undo step.

## Install (After Effects 2022)

Easiest: open `climax-tools.zxp` with ZXP Installer. Or by hand:

1. Close After Effects.
2. Allow unsigned panels (one time). After Effects 2022 uses CEP 11:
   - **Mac** (Terminal): `defaults write com.adobe.CSXS.11 PlayerDebugMode 1`
   - **Windows**: run `regedit`, go to `HKEY_CURRENT_USER\Software\Adobe\CSXS.11`, add a String value named `PlayerDebugMode` with value `1`.
     (Create the `CSXS.11` key if it is missing.)
   - If you later use After Effects 2024 or newer, do the same for `CSXS.12`.
3. Copy the whole `climax-tools` folder into:
   - **Mac**: `~/Library/Application Support/Adobe/CEP/extensions/`
   - **Windows**: `C:\Users\<you>\AppData\Roaming\Adobe\CEP\extensions\`
4. Open After Effects: **Window > Extensions > Climax Tools**. Dock it wherever you like.

If a button shows an error, copy the message from the bottom of the panel and send it over.
