PayWella  "Mummy, how much have we saved?"  PART 1 (0 - 11.2 s)  -  editable After Effects project
================================================================================================

1. Install the fonts in the "fonts" folder: Inter Medium, Inter Bold, Inter ExtraBold.
   (These are the exact font files the film uses. Restart After Effects after installing.)
2. Keep the folder together: build_paywella_part1.jsx next to "footage" and "fonts".
3. In After Effects 2022 or newer: File > Scripts > Run Script File... > build_paywella_part1.jsx
   It builds everything and saves PayWella_part1.aep in this folder by itself. After that, just open the .aep.
4. (Run the script only once. If AE asks to save the project that is open, answer as you like: a new project is made.)

WHAT IS INSIDE
- Comp "PayWella - part 1": the four shots in order (11.2 s). The bottom layer is the rendered film as a guide
  (eye off). Turn its eye on to compare frame by frame.
- Shots
    01 Mummy (arrow)     "Mummy," types, the arrow lands and flips like a coin, the frame zooms in.
    02 Tolu's globe      the globe grows, her face develops out of the blur, the room fades to white.
    03 Her phone         starts zoomed on her avatar and pulls out; her two questions, Mummy's draft, "We'll see.", read.
    04 We'll see (card)  the big card types "We'll see." and carries on the phone's zoom-out.
- Parts: the phone (rim and bezel), her chat screen (every bubble, icon and text is its own layer), the globe photo.

HOW TO EDIT
- Every shot has a null called "Camera": it holds the camera move (zooms, drift, the hold push). Everything in the shot
  is parented to it. Change the camera there.
- Keyframes are ordinary bezier keyframes fitted to the film (within 0.35 px). Drag them, or reshape the curves in the
  Graph Editor (speed graph shows the ease).
- Chat bubbles pop on the nulls pt1, pt2, pt3 (scale, position, opacity). Their text and time layers follow, opacity too.
- The typing dots are dot0-dot2 under "ptd"; "We'll see." is revealed by the matte above it (its X scale is keyed).
- The draft in the composer and "We'll see." on the card are Source Text keyframes (one per letter, as in the film).
- Colours, text, sizes and corner radii are live: select a layer and change them.
- The arrow's glow: sliders "Brightness" and "Light" on the "Arrow 3D" layer drive its colour and its three lights.
- The globe's develop: sliders "Blur (px)" and "Saturate" on the photo inside "Tolu globe (photo)".
- Light (the green pool behind the phone, the sweeps across the screen and the new bubble, the soft glows) are images,
  so they look exactly like the film. Move, scale or retime them like any layer.

3D
- The phone and the arrow flip are 3D layers. A camera ("3D view") follows each one so the perspective matches the
  film. You don't need to touch it.
- If a tilt turns the opposite way from the film on your version of After Effects, open the .jsx in a text editor,
  change  var FLIP3D = -1;  to  var FLIP3D = 1;  and run it again.

Photos in "footage" belong to the PayWella project: keep them inside the project.
