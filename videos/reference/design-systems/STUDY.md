# Design systems study (the five systems from the creator's video)

Read in full on 31 Dec 2026 from the live sites, rendered in Chromium (they are JavaScript apps; plain fetchers get
empty pages). 47 pages: Apple HIG 12, Material 3 16, Fluent 2 9, IBM Carbon 8, Atlassian 8 (list at the end).
The video's point: "modern" and "premium" are subjective; these systems hold documented decisions (spacing, type,
colour tokens, grids, accessibility, responsive layout). Pick the relevant one as the foundation, don't mix six.

This is a study, not a rule. Nothing here changes a film until the user approves it (the Material 3 restyle of the
PayWella phone was rejected on 31 Dec 2026 because it changed the approved look).

---

## 1. Apple Human Interface Guidelines (developer.apple.com/design/human-interface-guidelines)

**Typography.** Default text 17 pt on iOS, minimum 11 pt (macOS 13/10, tvOS 29/23, visionOS 17/12, watchOS 16/12).
iOS text styles at the default size (size/leading pt, weight): Large Title 34/41 Regular, Title 1 28/34, Title 2 22/28,
Title 3 20/25, Headline 17/22 Semibold, Body 17/22, Callout 16/21, Subhead 15/20, Footnote 13/18, Caption 1 12/16,
Caption 2 11/13. Emphasized variants go to Semibold or Bold. Tracking tightens as size grows (SF Pro: +0.12 at small
sizes to about -0.44 near 17 pt, then positive again for large titles).
Rules: avoid light weights (Ultralight, Thin, Light) for UI text; minimise the number of typefaces; keep hierarchy when
text grows; avoid truncation (wrap instead); when text grows, stack secondary items (timestamps) under text.

**Layout.** Order by importance, top and leading side first. Align to scan, indent to show hierarchy. Group with
negative space, container shapes or separators. Progressive disclosure. Respect safe areas (Dynamic Island, bars).
Decide layout by size class (compact/regular), not by device. Keep partially hidden content symmetrical.

**Colour.** Never use one colour for two meanings. Don't rely on colour alone (add shape or icon). Use the brand
accent sparingly: primary actions and status (for example unread badges). Prefer colour in bold text and large areas,
not in thin text or small areas. Consider culture (red, green). Background hierarchy: primary, secondary (grouping),
tertiary (inside secondary). Label hierarchy: primary, secondary, tertiary, quaternary.

**Accessibility.** Contrast: text up to 17 pt needs 4.5:1; 18 pt and up (or bold) 3:1; non-text 3:1. Minimum control
size 44 x 44 pt on iOS (28 x 28 macOS, 66 x 66 tvOS, 60 x 60 visionOS). Spacing between controls matters as much as size:
about 12 pt of padding around bezeled elements, about 24 pt around elements without a bezel. Convey information with
more than colour. Captions, subtitles, audio descriptions and transcripts for audio and video.

**Buttons.** Always a press state. One prominent (accent) button for the most likely action; style, not size,
marks the preferred choice. Labels: a verb, a few words, title-style capitals. Primary role never on a destructive
action. Show an activity indicator inside the button when an action takes time.

**Lists.** Prefer text in lists; keep row text short so it doesn't truncate; give feedback on selection.
**Sheets.** One sheet at a time; a grabber at the top edge; Cancel leading, Done trailing; swipe down dismisses;
medium detent for progressive disclosure.
**Text fields.** Placeholder hints; size the field to the expected text; a Clear button at the trailing end; wrap
or truncate long text deliberately (the default clips it).
**Branding.** Brand defers to content. Accent colour judiciously. Familiar components with your own voice. Don't
repeat the logo everywhere; the launch screen is not a branding moment.
**Writing.** Decide the voice; match tone to context; be clear, fewer words; verbs on buttons; consistent
capitalisation; possessive pronouns sparingly ("Favorites", not "Your Favorites"); errors near the problem, no blame.
**Motion.** Purposeful, never gratuitous; realistic motion that follows gestures; optional (never the only carrier of
information); don't make people wait for animations; avoid sustained oscillation near 0.2 Hz (visionOS comfort).
**Materials.** Liquid Glass is a functional layer for controls and navigation floating above content, never inside
the content layer. Standard materials: ultra-thin, thin, regular, thick. Thicker = better text contrast.

---

## 2. Microsoft Fluent 2 (fluent2.microsoft.design)

**Typography.** Segoe UI, but native fonts on each platform. Web type ramp (size/line height px, weight):
Caption 2 10/14, Caption 1 12/16 (Regular, Strong = Semibold, Stronger = Bold), Body 1 14/20, Subtitle 2 16/22 Semibold,
Subtitle 1 20/26 Semibold, Title 3 24/32, Title 2 28/36, Title 1 32/40, Large Title 40/52, Display 68/92 (all Semibold).
Sentence case, never all caps for attention. Left-align for LTR; centre only short copy. Text contrast 4.5:1; large
text (18.5 px bold or 24 px regular and up) 3:1.

**Layout.** Proximity = relationship; more space = more importance. Global spacing ramp, base 4 px:
0, 2, 4, 6, 8, 10, 12, 16, 20, 24, 28, 32, 36, 40, 48, 52, 56 (2, 6, 10 exist to align icons). Small spacers inside
components, larger between patterns, largest in layouts. Use spacers for consistent visual rhythm, not blindly.
Grids: columns, gutters (multiples of the base unit), margins; 12 columns common; baseline grid for vertical rhythm.

**Shapes.** Four forms: rectangle (most components), circle (people, avatars), pill (tags, tracks, selections), beak
(callouts). Corner radius: none 0 (nav bars, tab bars), small 2 (badges), medium 4 (buttons, default), large 8 (large
buttons), x-large 12 (sheets, popovers), circle 50%. Components touching the screen edge get no rounding.
Strokes 1/2/3/4 px (mobile 1/2/4/6), rounded caps.

**Colour.** Three palettes: neutral (surfaces, text, layout; lighter neutrals mark primary focus), shared (avatars,
calendars, badges; sparingly), brand (prominence and product identity; never on large surfaces, it dilutes the
hierarchy). Semantic colours carry status (red danger, yellow caution, green positive) and are always paired with
another indicator. States darken from rest to hover to pressed/selected; focus adds a thicker stroke.

**Elevation.** Shadow = key (sharp, defines the edge) + ambient (soft, implies distance), one light direction.
Ramp by blur: shadow 2 (pressed FABs, cards without edge), 4 (cards, list items), 8 (FABs, raised cards, command bars,
tooltips), 16 (callouts, hover cards), 28 (bottom sheets, side navigation), 64 (dialogs). Formula: blur n,
y offset 0.5n, opacity 14% key + 14% ambient (light, low ramp); 24% + 20% for the high ramp. On brand-coloured
surfaces adjust shadow opacity by the surface's luminosity.

**Motion.** Purposeful: identify the next step, inform of changes, celebrate accomplishments. Follow physical laws
(inertia, gravity, weight, velocity). Bigger elements get more time; fast and smooth, never make people wait. Linear
only for constant rates like rotation. Patterns: enter/exit, elevation change, top-level transition (a quick fade),
container transform. Choreography: stagger with short offsets (preferred for most groups); important elements get
more prominent movement and longer durations; keep motion on the element in focus; offer "no motion"; no flashes.

**Accessibility.** WCAG 2.1 AA. Logical headings, keyboard focus in a Z pattern, reflow to 320 px wide (400% zoom),
text zoom 200% without clipping, alt text, customisable captions, plain language.

**Content design.** Know the audience, their goal and their feeling. Plain language, short sentences, obvious next
steps, prune every extra word. Conversational, second person, active voice, present tense. Sentence-style capitals.
Punctuation only when needed: no periods in headers, buttons or labels; exclamation points only for celebration.
Descriptive links (never "click here"); no directional words ("above", "left").

**Tokens.** Two layers: global tokens (raw values) and alias tokens (semantic names such as a role, not a value).

---

## 3. IBM Carbon (carbondesignsystem.com)

**2x Grid.** Base unit: the 8 px "mini unit"; everything is a multiple. Divide or multiply by two for rhythm.
Breakpoints (px, columns, margin): Small 320, 4 cols, 0; Medium 672, 8, 16; Large 1056, 16, 16; X-Large 1312, 16, 16;
Max 1584, 16, 24. Box padding always 16 px; total gutter 32 px; type aligns to the padding edge. Every layout needs
visible key lines (vertical and horizontal lines that several objects share).

**Spacing scale.** 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 160 px ($spacing-01 to -13). Proximity = relation;
equal spacing patterns = equal weight; more space around an element = more importance; space groups without lines.
Avoid values outside the scale.

**Type.** IBM Plex (Sans, Serif, Mono). One equation from 12 px: 12, 14, 16, 18, 20, 24, 28, 32, 36, 42, 48, 54, 60,
68, 76, 84, 92 (step grows by 2 every 4 steps). Productive set (base 14 px, fixed headings, for product) and expressive
set (base 16 px, fluid headings, for web and moments). Weights: Light, Regular, SemiBold (SemiBold for headings, never
long text). Italic only for emphasis. Label/helper/legal 12/16 with +0.32 px tracking; body-01 14/20.
Type colour neutral in running text; the core blue only for links and primary actions.

**Colour.** Neutral grays dominate; one action colour (core blue); others sparingly. Layering model: light themes
alternate White and Gray 10 with each layer; dark themes get one step lighter per layer. Never put a component darker
than its background (except high contrast). Tokens are roles ($layer, $border-subtle, $support-error), themes set
values. Interaction states have their own tokens (-hover, -active, -selected).

**Motion.** Two styles: productive (efficient, subtle, for tasks) and expressive (vibrant, for important moments:
a new page, the primary action, or when the movement itself means something). Reserve expressive for occasional
moments. Never linear: "speed up quickly and slow down smoothly, like a light-weight material". Standard easing when
visible throughout, exit easing when leaving for good, standard when leaving but staying nearby. Duration grows with
size and distance (non-linear): fast-01 70 ms (button, toggle), fast-02 110 ms (fade), moderate-01 150 ms (small
expansion), moderate-02 240 ms (expansion, toast), slow-01 400 ms (large expansion), slow-02 700 ms (background
dimming). Checklist: immediate feedback; ease-out on user input; 90–120 ms micro-interactions; continuous elements
across large transitions; related movements share one relationship; subtle motion is missed on mobile; if average
users notice the motion often, reduce it.

**Accessibility.** WCAG 2.1 AA, Section 508. Low vision ~4% of people, colour blindness 8% of men and 0.4% of women;
never colour alone; caption all videos with meaningful audio; avoid flashing and autoplaying motion; low cognitive load,
linear flows.

**Themes.** White, Gray 10, Gray 90, Gray 100; same tokens and roles, only values change.

---

## 4. Atlassian Design System (atlassian.design)

**Spacing.** 8 px base; tokens named by percent of the base: space.025 2, .050 4, .075 6, .100 8, .150 12, .200 16,
.250 20, .300 24, .400 32, .500 40, .600 48, .800 64, .1000 80 (negatives -2 to -32 for overlaps). Ranges: 0–8 px
inside small parts (badge padding, title-to-description in a card, button groups); 12–24 px for larger components
(button padding, avatar-to-content); 32–80 px for layout.
**Type.** Atlassian Sans/Mono in product, Charlie Sans for brand. Headings Bold: XXL 32/36, XL 28/32, L 24/28,
M 20/24, S 16/20, XS 14/20, XXS 12/16. Body: L 16/24 (long reading), M 14/20 (default), S 12/16 (sparingly).
One h1 per page, never skip levels; use heading styles, not bold text, for headings. rem units so text can scale.
**Colour.** Tokens named property + role + emphasis + state (color.background.brand.bold.hovered). Roles: neutral,
brand, information, success, warning, danger, discovery, accent (meaningless, swappable). Inverse tokens for text on
bold fills. Selection always paired with a second cue (check, underline, border, shape). Contrast: 4.5:1 for text
under 24 px; 3:1 for text 24 px and up and for any UI needed to understand the screen.
**Elevation.** Sunken (wells, Kanban columns), default (flat page; flat cards get a border), raised (movable cards;
always with its shadow; one focal section only), overlay (modals, menus, floating buttons). In dark mode higher =
lighter surface. Don't use raised to group what white space or a border can group.
**Borders.** 1 px default, 2 px selected, 2 px focus ring; pair width with colour token.
**Grid.** 12 columns on desktop (gutter 16, margin 32), 6 on tablet, 2 on mobile 320–479 (gutter 12, margin 16).
Only top-level containers align to columns; small elements use space tokens. Fixed-wide 1296 px, fixed-narrow 864 px
for reading, fluid for boards.
**Accessibility.** Reading age 12–14; no jargon or metaphors; respect reduced motion; captions and transcripts.

---

## 5. Google Material 3 (m3.material.io)

**Type scale** (size/line pt, weight): Display L 57/64, M 45/52, S 36/44; Headline L 32/40, M 28/36, S 24/32;
Title L 22/28, M 16/24 (500), S 14/20 (500); Body L 16/24, M 14/20, S 12/16; Label L 14/20 (500), M 12/16, S 11/16.
15 baseline + 15 emphasized styles (heavier, for selection, actions, headlines). No product uses all of them.
**Shape scale:** none 0, extra small 4, small 8, medium 12 (cards), large 16, large increased 20, extra large 28
(sheets), extra large increased 32, extra extra large 48, full (pill/circle). Buttons can morph shape when pressed.
**Colour roles:** 26 roles in six groups (primary, secondary, tertiary, error, surface, outline). "On-X" is the text
colour for fill X; containers are fills, never text. Use roles only in their intended pairs (built for 3:1 minimum);
primary for the most important action, secondary for less urgent, tertiary for small accents like badges.
**Elevation:** levels 0, 1, 3, 6, 8, 12 dp (tokens 0–5); cards 1 dp elevated or 0 filled/outlined.
**Components measured:** cards 12 dp radius, 16 dp padding; badges small 6 dp dot, large 16 dp tall; bottom sheet
top radius 28, drag handle 32×4 dp, max width 640 dp; target size 48×48 dp with 8 dp between targets.
**Layout:** breakpoints compact (<600 dp), medium, expanded, large, extra large; canonical layouts; RTL support.
**Motion (M3 Expressive):** the easing-and-duration system is replaced by **springs** (stiffness, damping, initial
velocity). Two schemes: expressive (overshoots, for hero moments) and standard (minimal bounce, utilitarian). Spatial
springs (position, size, corners) may overshoot; effects springs (colour, opacity) never overshoot. Speeds fast /
default / slow by element size. Springs handle interruption and retargeting.

---

## 6. What all five agree on (the method)

1. **Tokens, not values.** A small fixed scale for type, spacing, radius, elevation and colour roles; every value on
   screen comes from the scale.
2. **Base grid of 4/8.** Fluent 4 px; Carbon, Atlassian, Material 8 (with 2/4/6/12 half-steps).
3. **Few type levels with big jumps,** one or two faces, no light weights for small text, sentence case.
4. **Contrast:** 4.5:1 for normal text, 3:1 for large text (about 18–24 px+) and for meaningful icons and controls.
   Never colour alone.
5. **One accent colour, used sparingly,** for the primary action and status; neutrals do the rest.
6. **Space shows relationships:** closer = related, more space = more important; group with space before lines/boxes.
7. **Targets:** 44 pt (Apple) / 48 dp (Material) minimum with 8–12 of clearance.
8. **Motion is purposeful, physical, quick:** bigger things move longer; no linear; feedback immediate; Material
   now uses springs (the house rule already does); colour/opacity never overshoot.
9. **Writing:** plain words, verbs on buttons, second person, no periods on labels, one idea per screen.

## 7. Audit of the approved v6 PayWella phone (nothing changed yet)

Measured at 1 dp ≈ 1.63 px (588 px screen ≈ 360 dp).

| Item | Now | Rule | Verdict |
|---|---|---|---|
| White text on green card #41AE5B | 2.83:1 | 4.5 (3 large) | **Fails all five** |
| White "2" on green unread badge | 2.83:1 | 4.5 | Fails |
| Bubble timestamps #6e766f | 4.2–4.4:1 | 4.5 | Just under |
| Blue read ticks #3FA2E0 on yellow | 2.54:1 | 3 (icon) | Fails |
| Green list time "8:41 PM" | 2.6:1 | 4.5 | Fails |
| Send button 70 px | 43 dp | 44 pt / 48 dp | Just under |
| Bubble text 31 px | 19 dp | body 16–17 | OK (film legibility) |
| Sheet radius 44 px, card radius 26 px | 27 / 16 dp | 28 / 12–16 | OK |
| Accent use | green = brand, action, unread | one accent | OK |
| Labels | "Approve privately", "Enter your PIN" | verb first, sentence case | OK |
| Motion | snappy springs, colour changes without overshoot | M3 springs | OK |

Proposed fixes keep the layout, fonts and palette and only adjust shades: dark green #053B00 text on the green card
and badge (4.55:1, the brand's own pair), timestamps #5c645d (5.5:1), read ticks #1B74B0 (4.5:1), list time #1E7B3A,
send button 80 px (49 dp). To be shown as before/after stills and applied only after approval.

## Pages read
Apple: typography, layout, color, accessibility, buttons, text fields, lists and tables, sheets, materials, branding,
writing, motion. Material 3: type scale, shape, colour roles, motion (physics), layout overview, lists, cards, buttons,
text fields, bottom sheets, badges, elevation, accessibility, target sizes, spacing, grids. Fluent 2: typography,
colour, layout, shapes, elevation, motion, accessibility, design tokens, content design. Carbon: 2x grid, spacing,
typography, type sets, colour, motion, accessibility, themes. Atlassian: spacing, typography, colour, elevation,
grid, borders, tokens, accessibility.
