# Critique log — Raenest reel

Scored 1-10 on the six axes in CLAUDE.md, from contact sheets, fixing the
three worst each round.

## Round 1 — act 1 only
| axis | score | note |
|---|---|---|
| hook in first 2s | 3 | first frames were empty paper; the block built from nothing |
| readability | 4 | everything mispositioned — type ran off the right edge |
| motion quality | 7 | springs and the retargeting wheel were already right |
| variety | 6 | — |
| brand accuracy | 5 | wordmark rendered black: an `<img>` seals `currentColor` |
| sound sync | 0 | no score |

**Fixed:** the stage was laid out with CSS grid `place-items:center`, and an
overflowing grid item falls back to start-alignment — so the scale applied but
the centring silently did not, offsetting the whole film by (320,180).
Replaced with absolute centring. Inlined the wordmark SVG. Started the opening
springs before t=0 so frame zero is composed, not mid-build.

## Round 2 — act 1
| axis | score | note |
|---|---|---|
| hook | 8 | "8 currencies" reads instantly |
| readability | 8 | |
| brand accuracy | 9 | real National 2, real tokens, real mark |

**Fixed:** the block was cross-fading out under the field wipe, which is a
crossfade — banned. Moved the block onto the background layer *beneath* the
wipe so the expanding dark circle physically swallows it. Muddy olive artefact
went away with it.

## Round 3 — 3D shots
**Fixed:** both WebGL shots sat small in frame with the plate edge visible on
the orbit. Pulled the cameras in, widened the orbit FOV to 50°, started the arc
at -0.20 rad instead of -0.40 so the plate always covers. Added soft shadow
sprites behind the cluster screens — they were reading as flat stickers.

The orbit's displacement map is painted procedurally: a photograph has no depth
channel, so the shot describes the one relationship it needs — card and hand
near, tower and sky far. That is what makes the card part company with the city
as the camera swings.

## Round 4 — full film
| axis | score | note |
|---|---|---|
| hook in first 2s | 8 | |
| readability at phone size | 7 | rail type was small; enlarged rows to 38px |
| motion quality | 8 | |
| variety | 6 → 8 | payoff sat static for 3.4s — dead time |
| brand accuracy | 9 | |
| sound sync | 0 → 8 | score synthesized on the same 120 BPM grid |

**Fixed (three worst):**
1. Payoff dead time — added two beats: eight currency symbols landing one per
   half-beat with the accent handing off between them, then the trust line.
2. Cluster underpowered — screens up to 4.75 units, camera to 8.3, recentred.
3. "Spend it anywhere." sat across the card's VISA mark — moved to top-left
   over clear violet.

Also: the conversion opened on `$0.00` and a bare `₦0`; the send figure now
arrives already counting and the receive row renders nothing until it moves.

## Open
- No white or European face in the cast — see README, "Known gap".
- The orbit holds one continuous move for 3.2s. It is the film's breath and it
  earns the length, but it is the longest single idea in the cut.
