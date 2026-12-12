# Couple chemistry teaser — You / Them roles spelled out (2026-12-12)

## Problem

The teaser's directional copy was ambiguous about who gives and who receives.
With `YOU 丁 The Candle (Fire)` / `THEM 甲 The Oak (Wood)` the link read
`火 ← 木 · THEY FEED`, but the archetype title was always
`The Giver & The Grower`, so the left-hand card (`YOU`) read as the giver. The
body said only "the giver … the grower", never naming a side.

## Changes (`index.html`, couple block only)

1. **Title follows the card order (You left, Them right).**
   - feeds, You give → `The Giver & The Grower`
   - feeds, Them gives → `The Grower & The Giver`
   - controls, You shape → `The Sculptor & The Stone`
   - controls, Them shapes → `The Stone & The Sculptor`
2. **New role line under the title** (`p.arch-roles` / `#cpArchRoles`):
   `You: The Grower · Them: The Giver` — left-to-right mapping in the same
   order as the two cards. Hidden for the same-element mirror.
3. **Body names the doer first by archetype.**
   - Them feeds You: `Wood feeds Fire, kindling becoming flame. The Oak (Them)
     pours energy in, and you (The Candle) visibly bloom.` … `The catch: as the
     giver, The Oak (Them) can quietly run empty while you (The Candle) never
     notice the tank.`
   - You feed Them: `You (The Oak) pour energy in, and The Candle (Them)
     visibly blooms.` … `as the giver, you (The Oak) can quietly run empty
     while The Candle (Them) never notices the tank.`
   - Controlling pair, You shape: `Fire controls Metal, fire forging the blade.
     You (The Sun) set the pace and the rules, and The Blade (Them) feels both
     challenged and sharpened.` … `named, it turns into growth for The Blade
     (Them); unnamed, it curdles into resentment.`
   - Controlling pair, Them shapes: mirrored the same way.
   - Same-element mirror: `The Oak (You) and The Vine (Them) are both Wood Day
     Masters…`
4. **CORE block untouched** — the calculation script is byte-identical to the
   `wealth-test/index.html` copy and to `HEAD` before this change
   (sha256 `a06ae680…` on all three).

## Checks run

- **All 100 stem pairs (10 × 10) driven through the real `read()` / `run()`
  code** in a JS engine with a stub DOM (Node is not installed in this
  environment, so `tools/check-core.js` could not run; QuickJS via Python was
  used instead). 20 same / 20 `you feed` / 20 `them feed` / 20 `you shape` /
  20 `them shape`, and 0 mismatches against the Five-Element tables:
  title, role line, named giver/shaper and their order were correct in every
  case.
- **375 px render** (page inside a 375 px frame, real browser): 丁 / 甲 both
  directions and a controlling pair. `documentElement.scrollWidth` 360 < 375,
  no element crossing the 375 line, no console errors (the only console output
  was GoatCounter's `not counting because of: frame`, expected inside a frame).
  Screenshots: `output/tss-couple-role-fix/` in the agent workspace.
- **Live after deploy** (`https://truesolarsaju.github.io/`): served bytes are
  byte-identical to the committed file (sha256 `eb4bfa37…`); "Try a Sample
  Couple" renders `The Giver & The Grower` + `You: The Giver · Them: The
  Grower` + the new body; the single-person calculator still completes
  (Day Master 乙 The Vine, four pillars, 2027 month); 0 console errors, no
  horizontal overflow at 1440/1920.

## Mismatches / open questions

- When the two Day Masters also form a stem bond, the title is replaced by
  `The Fated Knot` (existing behaviour). The role line still sits directly
  under it, so the You / Them mapping stays visible; the body sentence keeps
  the roles.
- The link label under the arrow is unchanged (`YOU FEED` / `THEY FEED` /
  `YOU SHAPE` / `THEY SHAPE`). "They" there reads as the partner card; the body
  and role line carry the authoritative naming.
- Input ids, the `couple_done` GoatCounter event and the CTA links are
  untouched; no analytics event was added or renamed.
