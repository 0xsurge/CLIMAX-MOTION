# Raenest — "One app. Every currency." (16:9 brand film)

Client: Raenest (raenest.com), formerly Geegpay. Global multi-currency accounts
for freelancers, creators and remote workers. 1,000,000+ users.
Format: 1920x1080, 60fps, ~22s. Beat grid 120 BPM (beat 0.5s, bar 2.0s).
Reference grammar: the rawedits.10 Lovable reel — blur-and-bloom transitions,
type that builds, a 3D cluster of product screens, a landing-page payoff.

## The upgrade over the reference
The Lovable reel is cream-and-magenta with one accent and fake-3D CSS screens.
Ours is deep indigo with an electric-lime shock accent, a real perspective
camera for the screen cluster, UI that animates its own contents (numbers tick,
rows cascade) instead of sliding as flat slabs, and a true depth-parallax
camera arc on a photograph.

## Palette (measured from raenest.com's own design tokens)
| role | hex | token |
|---|---|---|
| Field, deepest | `#080615` | raenest-pb—10 |
| Deep indigo | `#340A7B` | raenest-persian-indigo |
| Hero violet | `#4F3FD7` | raenest-palatinate-blue |
| Light violet | `#A79FEB` | raenest-pb—04 |
| **Shock accent** | `#E6FF00` | raenest-lime-lite |
| Off-white | `#F7F7FF` | raenest-pb—01 |
| Warm black | `#24201E` | raenest-black |

One accent: lime. It appears only on the beat, never as chrome.

## Type
National 2 — the real brand face, pulled from the site as woff2.
Bold for display, Medium/Regular for UI. One family, two roles.

## Shot list (120 BPM, bar = 2.0s)
| # | t | shot | technique |
|---|---|---|---|
| 1 | 0.0–2.0 | Hook: the number retargets | "8 currencies / 70+ countries / 1 app" — the figure slot-wheels on the beat, lime block behind it |
| 2 | 2.0–3.0 | Bloom + lockup | gradient mesh erupts, field flips to indigo, wordmark springs in (heavy, no overshoot) |
| 3 | 3.0–4.5 | Type flythrough | RAENEST scales past camera, lime on indigo, motion blur |
| 4 | 4.5–7.0 | **3D screen cluster** | real perspective camera, 8 app screens on a tilted plane, popping in on the beat, camera parallax |
| 5 | 7.0–9.0 | Currency rail | live DOM: 8 currency rows cascade in, balances tick up, lime sweep |
| 6 | 9.0–11.0 | The conversion | $1,500.00 → ₦2,235,000 spring-morph, rate ticks, "in 30 seconds" lime badge |
| 7 | 11.0–13.0 | The card | Raenest VISA, 3D tilt, specular sweep |
| 8 | 13.0–16.0 | **The orbit** | depth-parallax camera arc ≈70° across the Paris night card photograph |
| 9 | 16.0–18.5 | Proof wall | invoice paid, stocks, "arrives in 30 seconds" — one per beat |
| 10 | 18.5–22.0 | Payoff | wordmark lands, "One app. Every currency.", raenest.com |

## Cast
"Every currency" means every face. Raenest's own photo library already covers
Nigeria/Ghana, India, the Philippines, East Asia and a Latin/mixed hero, all in
one night-bokeh grade — so the cast is global *and* licence-clean, with no
stock-photo mismatch. `assets/cast/`.

## Assets — all real, all first-party
- `fonts/` National 2 regular/medium/bold (woff2, from the live site)
- `logo/raenest-wordmark.svg` the nav wordmark, extracted inline
- `ui/` six real app screens cropped from the App Store listing (home, accounts,
  cards, stocks, transfer, invoice) + the transactions card from the site
- `frames/` the eight full App Store marketing frames
- `card/` card renders, hands-with-card, card-in-light
- `photo/paris-card-night.png` the orbit plate
- `cast/` the global cast

Anything with no real asset behind it (the conversion flow, the payout map) is
built as live DOM in the brand's own component language, never traced over a
screenshot of something that already exists.

## Render
    node studio/render.mjs --scene raenest-reel --fps 60 --width 1920 --height 1080
H.264, yuv420p, CRF 16. Score synthesized in code, hits on the 120 BPM grid, -14 LUFS.
