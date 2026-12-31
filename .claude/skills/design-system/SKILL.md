---
name: design-system
description: Build every UI screen in a film (phones, apps, chat threads, cards, sheets, web pages) on one real, documented design system's tokens instead of adjectives like "modern" or "premium". Pick the system that matches the product's platform (Material Design 3 for Android, Apple HIG for iOS, Fluent 2 for Windows, IBM Carbon or Atlassian for enterprise web), convert its dp/pt tokens to the screen's pixel scale, and check every text and icon pair for contrast. Use whenever a film or page shows product UI that has to be rebuilt, together with impeccable and the brand's own UI.
---

# /design-system

Approved by the user after a creator's video on design systems (Dec 2026): vague words give no direction; a design
system holds years of documented decisions. **Build UI on one system's tokens, never mix several visual languages.**

## 1. Pick one system, by platform
| Product runs on | Use | Source |
|---|---|---|
| Android (most Nigerian and other low-cost-phone users) | Material Design 3 | m3.material.io |
| iPhone / iPad | Apple Human Interface Guidelines | developer.apple.com/design/human-interface-guidelines |
| Windows | Fluent 2 | fluent2.microsoft.design |
| Enterprise web | IBM Carbon or Atlassian | carbondesignsystem.com, atlassian.design |

The brand's own UI, fonts, colours and logo still win (CLAUDE.md: never redraw UI that exists). The system fills the
gaps: sizes, spacing, radii, targets, contrast, states. Keep the brand's UI face; take the system's metrics.

m3.material.io is a JavaScript app: plain fetchers get an empty page. Read it with the pre-installed Chromium
(playwright, `waitUntil: 'networkidle'`, click every `expand_all` to open the token tables, then `innerText`).

## 2. Scale: dp to pixels
Decide the phone's width in dp (Android compact phone: 360 to 412 dp; under 600 dp is "compact") and derive
`DP = screen px / dp width`. PayWella: a 588 px screen = 392 dp, so **1 dp = 1.5 px**. Write every size as `dp(n)`.

## 3. Material Design 3 tokens (read from m3.material.io, Dec 2026)
**Type scale** (size / line height / weight / tracking, sp):
| Role | Values | Use in a chat app |
|---|---|---|
| Headline Small | 24 / 32 / 400 / 0 | sheet titles, the "Chats" screen title |
| Title Large | 22 / 28 / 400 / 0 | top app bar name |
| Title Medium | 16 / 24 / 500 / 0.15 | card titles |
| Body Large | 16 / 24 / 400 / 0.5 | message text, list names, composer text |
| Body Medium | 14 / 20 / 400 / 0.25 | status line, list preview, card sub-lines |
| Label Large | 14 / 20 / 500 / 0.1 | buttons |
| Label Small | 11 / 16 / 500 / 0.5 | timestamps, badges |
Others: Display L/M/S 57/64, 45/52, 36/44; Headline L/M 32/40, 28/36; Title Small 14/20/500/0.1; Body Small 12/16/400/0.4;
Label Medium 12/16/500/0.5. Emphasized set: same sizes, heavier weight.

**Shape (corner scale, dp):** none 0, extra-small 4, small 8, medium 12 (cards), large 16 (message bubbles), large
increased 20, extra-large 28 (bottom sheets, top corners), extra-large increased 32, extra-extra-large 48, full (pills,
buttons, avatars, text fields). A bubble's tail corner is extra-small (4).

**Spacing:** 4 dp grid; 16 dp screen margins on compact; 4 dp between messages from the same sender, 16 dp between
senders; 8 dp between targets; 16 dp card padding. Lists: two-line item 72 dp tall, 40 dp leading avatar, 16 dp gaps.

**Targets:** touch targets at least 48 x 48 dp (send button, attach button, PIN keys, Approve button); 8 dp apart.

**Contrast:** text at least 4.5:1 against its background (3:1 only for large text); icons, ticks and component
containers at least 3:1. **Measure every pair** with the WCAG formula before building; brand greens often fail with
white text (PayWella #41AE5B + white = 2.83:1, so card text is #053B00 at 4.55:1).

**Components:** text field 48 to 56 dp, 1 dp outline, full corners; bottom sheet drag handle 32 x 4 dp, sheet top
corners 28 dp; filled button 40 to 48 dp, full corners, Label Large.

**Motion:** M3 now uses springs (its expressive update), which matches the house springs-only rule. The film's own
motion rules (CLAUDE.md, camera-style) still decide all camera moves.

## 4. Checklist before any render
1. One system named in a comment at the top of the UI code, with the dp scale.
2. Every font size, line height, radius, padding and gap is a token (`ts('bodyL')`, `dp(16)`), not a free number.
3. Contrast table measured for every text and icon pair; nothing under 4.5:1 (text) or 3:1 (icons, containers).
4. Targets 48 dp or more.
5. Messages laid out by measuring (each starts below the last), never by guessed coordinates; the camera aims at
   the measured centres.
6. Look at the contact sheet at phone size: does it read as a real app on that platform?

Worked example: videos/paywella-motion/film.js (the phone scenes: `DP`, `TS`, `ts()`, `stack()`).
