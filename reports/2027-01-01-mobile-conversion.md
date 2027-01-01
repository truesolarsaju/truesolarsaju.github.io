# 2027-01-01 Mobile first screen + result → $1 flow (index.html)

The full report with Before/After tables, the Before 375px issues and next steps is [`MOBILE_CONVERSION_REPORT_2027-01-01.md`](../MOBILE_CONVERSION_REPORT_2027-01-01.md) (in Korean, as requested).

## 1. Changes made
- **Hero:** the eyebrow now reads `Free Korean Saju · 2027 Fire Goat starts Feb 4`.
- **Phones (<640px), first screen:**
  - The calculator heading and `.calc-note` are hidden.
  - `No sign-up…` moves under `Check My 2027` (`.calc-safe`).
  - `Check My 2027` now ends at 563px instead of 654px at 375px wide, so it is inside a 620px in-app fold.
- **Desktop:** the orbit shrinks to 280px, so the button is inside the 1440×900 fold (888px).
- **Landing scroll:** the post-calc scroll now clears the sticky nav.
- **Day Master card:**
  - New `#dm27` chip (`Your 2027` + stamp) links to `#secPayoff` (`data-gc="payoff_jump"`).
  - On phones the card is compact: a 3-line insight plus a `Read my full Day Master` toggle.
- **`#secPayoff`:**
  - The relation line is now plain English with no Hanja. It is followed by `Saju term: …`.
  - The `$1` button now sits right after the blurred months, in a `#poBuy` offer box with the offer line above it and the product facts below.
  - The button's `href`, `data-gc` and label are unchanged. It is bigger (16px padding, 16px text).
  - The Career/Money/Love rows move below the button.
- **Sticky bar:** it stays on at the landing screen and hides while `#poBuy` is visible.
- **New GoatCounter events:** `payoff_cta_view` (once per page view) and `payoff_jump`. No existing event name changed.
- **Stale copy:** `2027 Is Weeks Away` → `The Fire Goat Year Starts Feb 4`, and the pricing line was updated to match.
- **`CLAUDE.md`:** the hero eyebrow, the button position and the new `Mobile result flow (2027-01-01)` rule are updated, and the two events are added to the Analytics list.

## 2. Checks run
- **Layout (Playwright, local server, GoatCounter and Gumroad stubbed):** 375×667, 375×620, 390×760, 320×568 and 1440×900. Horizontal overflow 0 and console errors 0 at every size.
- **All five 2027 stamps**, using 12 fictional dates:
  - the stamp fits inside the chip and the card;
  - the relation line has no Hanja.
- **Payoff CTA click:**
  - The `$1` click opens `…/2027-saju-mini/FIRST10?utm_source=calculator&utm_medium=payoff_card&utm_campaign=first10`, with the prefill added after a real calculation.
  - It logs `cta_click_mini_1_payoff`.
- **No prefill before interaction:** the links carry no prefill on page load or after `Try Sample`.
- **Unknown birth time path** works.
- **Engine check:** `node tools/check-core.js origin/main` exits 0.
  - The CORE block is byte-identical across the pages and to origin/main.
  - 5,164/5,164 chart results are identical.
- **Live Gumroad facts:**
  - The Mini is $9 and `8–10 Pages`.
  - FIRST10 takes a fixed 800 cents off ($1).

## 3. Mismatches / open questions / improvements
- **FIRST10 has no expiry set:** on Gumroad its `expires_at` is null, while the site copy says "ends Jan 31". Set the expiry and the first-10 quantity limit in Gumroad, or swap out the `$1` copy on Feb 1.
- **`starts Feb 4` copy** goes stale after 立春 (Feb 4). Plan a copy switch around Feb 5.
- **Funnel check:** after about a week, compare `payoff_cta_view` / `calc_done` / `cta_click_mini_1_payoff`. If views are low, A/B test moving the payoff card above the Day Master card on phones.
- **Pre-existing:** the sticky `$1` label wraps to 2 lines at 320px wide.
- **Not in scope:** `/wealth-test/` is unchanged.
