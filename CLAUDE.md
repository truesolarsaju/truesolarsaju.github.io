# True Solar Saju Calculator (`truesolarsaju.github.io`)

This is the public GitHub Pages site for **True Solar Saju** (`https://truesolarsaju.github.io/`), a free Korean Saju (Four Pillars of Destiny) & True Solar Time calculator that funnels English-speaking visitors to Gumroad reports.

## Critical Rules
- **Public repository**: NEVER commit API keys, tokens, emails, or real personal birth dates/cities. Use neutral/fictional defaults (e.g., `1995-05-14 14:30 Seoul` or blank placeholders).
- **Preserve existing calculator accuracy**: Do NOT break the existing True Solar Time longitude adjustment, solar-term (절기) boundary math, or Day Master / Four Pillars calculation in `index.html`.
- **Consistent product lineup & page counts**:
  - Free 21-Page Sample Report (`https://truesolarsaju.gumroad.com/l/true-solar-saju-preview`)
  - Full Personalized Saju Strategy Report — **$19** (`15–23 pages`, `https://truesolarsaju.gumroad.com/l/true-solar-saju`)
  - 2027 Red Goat Year Mini Report — **$9** (`8–10 pages`, `https://truesolarsaju.gumroad.com/l/2027-saju-mini`)
  - Couple Compatibility Saju Report — **$24** (`12–16 pages`, `https://truesolarsaju.gumroad.com/l/couple-compatibility-saju`)
  - Payhip mirror (same three products, True Solar Saju store): $19 `https://payhip.com/b/8GWJV`, $9 `https://payhip.com/b/q0Wjc`, $24 `https://payhip.com/b/jsT4W`. Gumroad stays the main link on the calculator; `/wealth-test/` sends the Mini button to the Gumroad launch-offer link (`…/2027-saju-mini/FIRST10`, code auto-applied, ends Dec 31) and offers Payhip (`PAYHIP_MINI_URL`, buyer enters `FIRST10` at checkout) as the alternate.
- **Mobile-first**: Everything must render cleanly at `375px` width with zero horizontal overflow.
- **Analytics**: GoatCounter only (`https://truesolarsaju.goatcounter.com`, site code `truesolarsaju`), loaded from `<head>`; it is cookieless and stores no personal data. Report-button events are sent with `window.gcEvent('name')` and whole links are tagged with `data-gc="name"` (current names: `calc_done`, `couple_done`, `cta_click_mini_9`, `cta_click_full_19`, `cta_click_couple_24`, `cta_click_sample_21`, `cta_click_mini_1_topstrip`, `cta_click_mini_1_nav`, `cta_click_mini_1_launch`, `cta_click_mini_1_match`, `match_card_view`, `match_card_save`, `cta_click_match_share`, `cta_click_match_chart`; on `/wealth-test/`: `wealth_test_done`, `wealth_cta_click` with the product in the event title; on `/charts/`: `chart_to_calc` plus the `cta_click_mini_9` / `cta_click_full_19` / `cta_click_couple_24` names, with `charts · {slug}` in the event title). Do not add a cookie-based or third-party tracking script.
- **Offer order**: the `$9` 2027 Mini is the primary CTA (result area + mobile sticky bar); `$19` and `$24` sit beside it, and the free 21-page sample is always a secondary text link, never a large button.
- **Fixed public copy (do not drift)**: delivery is `usually within 10 min (up to 24h)` on every page and product line (automated pipeline measured at 2–4 min end to end). Every page carries the trust notice: entertainment and reflection only, computed in code, written with AI writing tools under the studio's direction, not medical/legal/financial/psychological advice. Never state an unverified percentage claim (the old "90% of apps get it wrong" line is retired) and never show a crossed-out or "Reg." price anchor — the price is simply $19.

- **Shared engine**: `wealth-test/index.html` carries a byte-identical copy of the `CORE` script block from `index.html`. After any change to `CORE`, copy it to both pages and run `node tools/check-core.js` (add a git ref, e.g. `node tools/check-core.js main`, to compare results against an earlier version).
- **Celebrity charts (`/charts/`)**: pages are generated, never hand-edited. Edit `tools/charts-data.json`, run `node tools/build-charts.js --og` (pages, share images, sitemap block), then `python3 tools/verify-charts.py` (sxtwl + lunar_python cross-check; `pip install sxtwl lunar_python`). Pillars come from the calculator's CORE engine and the build stops if they differ from `expect`. Public figures' publicly reported birth data only; an unpublished birth time shows as a single `?` in the hour column with no further explanation.
- **Celebrity match card (`#secMatch`, `#tools`)**: the `MATCH` script block in `index.html` (global `CELEB_MATCH`, pure functions, no DOM) scores a chart against the same 10 people as `tools/charts-data.json` — Day Master relation, Five-Element distribution, Ten-God structure, key chars / key star, pillar overlap. The pool is embedded in that block: if `charts-data.json` changes, update `CELEBS` and run `node tools/test-match.js` (pool sync + determinism + 5,164-grid and 20,000-chart population distribution; no balancing quota — the closest pattern wins). Share link UTM: `utm_source=share&utm_medium=match_card&utm_campaign=celebrity_match&utm_content={slug}`; share image is drawn on canvas (no celebrity photos).

## Prompts
- `prompts/upgrade-calculator.md` — Add the dopamine-driven 2-person Couple Compatibility Teaser and SEO FAQ/Guide section.

## Handoff Report Rule (Required on Every Task)
When finishing any task, write a concise markdown report in `reports/YYYY-MM-DD-{short-topic}.md` (and commit it to your branch) covering:
1. **Changes made** (files, sections, behavior)
2. **Checks run** (375px/1440px, console errors, logic/link checks)
3. **Mismatches / Open questions / Improvements** (anything differing from `CLAUDE.md`, risks, or next improvements)
