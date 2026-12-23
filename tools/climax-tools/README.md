# Climax Tools (After Effects panel)

Our own easing and quick-tools panel. Works in After Effects 2022 (v22) and newer, Mac and Windows.

## Ease tab
- Drag the blue and teal handles on the graph (hold Shift for a flat handle), or type values into the cubic-bezier line.
- **Apply to keys**: select two or more neighbouring keyframes (or one, to ease the segment after it), then click.
  It works on any property, including separated dimensions and Scale.
- **Read**: pulls the curve from the selected keyframes back into the graph.
- **Presets**: In, Out and Both at soft, normal and hard; House camera (our exponential camera curve); Back out; Linear.
  Tick "apply on click" to apply a preset the moment you click it.
- **My curves**: "+ save" stores the current curve; × deletes it. Saved in the panel, kept between sessions.
- Note: Position cannot take negative speed, so "Back out" settles without overshoot on Position. Use Spring for that.

## Tools tab
- **Create**: null, adjustment layer, solid (pick its colour), camera on a rig null, rectangle shape, centred text, precompose selected.
- **Arrange**: anchor to centre, move to comp centre, parent selection to a new null, flip horizontally, sequence end to end,
  trim to work area, stagger by N frames (in selection order; negative reverses).
- **Effects and motion**: Spring (closed-form spring expression on selected animated properties), Drift (a gentle sway that
  returns to centre, so nothing ever freezes), Clear expressions, Fill, Gaussian Blur, Tint.
- Every action is one undo step.

## Install (After Effects 2022)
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
