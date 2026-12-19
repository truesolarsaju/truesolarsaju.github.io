# 2026-12-20 #trust 3rd review + launch offer on /wealth-test/ and /charts/ bottom CTAs

Commit: `fcd8af4` (`homepage: add 3rd verified review to #trust; launch offer on /wealth-test/ + /charts/ CTAs`) → `main`. Live Pages build `fcd8af4` = `built` at 2026-12-19 17:13:17Z (2026-12-20 02:13 KST).

## 1. What changed

| File | Change |
|---|---|
| `index.html` | **`#trust` (tab 01 · Reviews)**: added **Buyer #3** (`Verified Gumroad review`, 5★) with the verbatim 3rd review — “The process is very smooth and the result come pretty fast. The instructions is so clear that easy to understand throughout the whole process. I’m very satisfied with the services given.” Source: Gumroad review mail `1a28d7843cb455f0` (2026-12-19 17:43 KST) and `https://truesolarsaju.gumroad.com/l/2027-saju-mini/reviews` (5/5, 3 ratings). No reviewer name anywhere (page text checked for `Farah` → absent). `.proof-lede` → “**Three** verified 5★ reviews, …”; `.rv-note` → “three reviews on Gumroad, all five stars, all from buyers of the 2027 Mini Report. All three are quoted verbatim — only the quotation marks were added.” CSS: at ≥600px the 3rd `.rv` spans both columns (`.rv-grid .rv:last-child:nth-child(3){grid-column:1 / -1}`); <600px it stacks as a third full-width card. |
| `wealth-test/index.html` | Result offer card (`#wOffer`): new gold line `Launch offer · Ends Dec 31 · codes applied automatically`; **Mini** primary button → `…/2027-saju-mini/FIRST10?utm_source=wealth_test&utm_medium=result_cta&utm_campaign=first10`, text `Get My 2027 Mini Report · $1 was $9`; **Full** card → `$4.75` / `with LAUNCH75 · was $19`, link `…/true-solar-saju/LAUNCH75?…utm_campaign=launch75`; **Couple** card → `$6` / `with LAUNCH75 · was $24`, link `…/couple-compatibility-saju/LAUNCH75?…utm_campaign=launch75`. All three aria-labels now carry was/now + code. Mobile sticky bar (`#wSticky`) matches: `2027 Mini Report · $1`, `$4.75 Full`, `$6 Couple` with the same offer links. **Payhip alternate** (`#wMiniAlt`, now visible) → `https://payhip.com/b/q0Wjc?utm_source=wealth_test&utm_medium=result_cta_alt&utm_campaign=first10`, label `Prefer Payhip? Enter code FIRST10 at checkout →`; JS no longer rewrites the Mini buttons to Payhip. `data-gc-title` for the Mini: `mini_1_gumroad · result` / `mini_1_gumroad · sticky`, alternate `mini_1_payhip · result`. |
| `tools/build-charts.js` | `ctaBlock()` rebuilt: adds `Launch offer · Ends Dec 31 · codes applied automatically` + three `.prod` cards — **Mini `$1` with FIRST10 · was $9** (`…/2027-saju-mini/FIRST10?utm_source=charts&utm_medium={slug}&utm_campaign=first10`), **Full `$4.75` with LAUNCH75 · was $19** (`…/true-solar-saju/LAUNCH75?…&utm_campaign=launch75`), **Couple `$6` with LAUNCH75 · was $24** (`…/couple-compatibility-saju/LAUNCH75?…&utm_campaign=launch75`); `aria-label` updated; Couple card uses `data-gc="cta_click_couple_24"`; 3rd card spans both columns (`.ladder .prod:last-child:nth-child(3){grid-column:1 / -1}`). CSS for `.pp-was` + `.offer-k`. |
| `charts/*/index.html` (11 person pages + `charts/index.html` CSS) | Rebuilt with `node tools/build-charts.js` — pillars identical, sitemap unchanged. |
| `CLAUDE.md` | Updated the `/wealth-test/` routing sentence (Mini → Gumroad `FIRST10` auto-apply, Payhip alternate) and added `cta_click_couple_24` to the `/charts/` event names. |

**Notation choice** — per the brief, the new CTA copy avoids `<s>` and “Reg.”: price shown as `$1` + `with FIRST10 · was $9` (`$4.75` + `with LAUNCH75 · was $19`, `$6` + `with LAUNCH75 · was $24`).

## 2. Checks run

- `node tools/check-core.js` → **OK**: CORE sha256 `a06ae680…e58ab` byte-identical in `index.html` and `wealth-test/index.html`; 5,164/5,164 chart results identical; `wealthRead` deterministic over 1,032 charts.
- `python3 tools/verify-charts.py` → **OK**: 11 charts × sxtwl + lunar_python, 0 mismatches.
- `node tools/test-match.js` → **OK**: pool 11/11 in sync; population 4.8%–12.8% per celebrity; deterministic.
- Local Playwright (static server, 1440×900 DPR1 / 375×812 DPR2): **ALL LOCAL CHECKS PASSED** — `scrollWidth === innerWidth` on `/`, `/wealth-test/` (pre- and post-calc), `/charts/`, and all 11 `/charts/{slug}/`; 0 console/page errors. Asserted: 3 quotes (3rd exact), captions `Buyer #1/#2/#3`, updated lede/rv-note, no “two reviews” copy, no “Farah”; all `/wealth-test/` and `/charts/` CTA hrefs/UTMs/labels exact; sticky bar on at 375.
- **Live** Playwright on `https://truesolarsaju.github.io` after Pages `built`: same assertions on live HTML/JS at **1440×900 and 375×812** — 0 overflow, 0 console/page errors on `/`, `/wealth-test/`, `/charts/`, and all 11 chart pages.
- Live screenshots (`/workspace/downloads/saju-trust-offer/`):
  - `live-375-trust.png` (3 reviews @375), `live-1440-trust.png`
  - `live-375-wealth-offer.png`, `live-375-wealth-offer-view.png`, `live-375-wealth-sticky.png`, `live-1440-wealth-offer.png`, `live-1440-wealth-offer-view.png`, `live-1440-wealth-sticky.png`
  - `live-375-chart-ateez-san-cta.png`, `live-1440-chart-ateez-san-cta.png`, `live-375-chart-anya-taylor-joy-cta.png`, `live-1440-chart-anya-taylor-joy-cta.png`
  - Local duplicates in `/workspace/downloads/saju-trust-offer-local/`.

## 3. Mismatches / Open questions / Improvements

- **Payhip cannot auto-apply a coupon by URL** — checked `https://payhip.com/b/q0Wjc?coupon=FIRST10` and its checkout: both show $9.00. So the brief's “자동 적용 `/FIRST10`” is only possible on Gumroad. The `/wealth-test/` Mini button now goes to Gumroad `/FIRST10` (auto-applies $1), and Payhip stays as the alternate with “Enter code FIRST10 at checkout”. This reverses the previous Payhip-first rule; `CLAUDE.md` updated accordingly. If the owner prefers Payhip-first even with manual code entry, swap `#wMiniBtn`/`#wMiniAlt`.
- **UTM source kept per page** — used `utm_source=wealth_test` (wealth-test) and `utm_source=charts` (charts) rather than the literal `utm_source=site` in the brief, because GoatCounter's existing `source:medium` events and prior links use those source names; campaigns match the homepage launch offer (`first10` / `launch75`).
- **Crossed-out price rule still conflicts with the rest of the site** — `CLAUDE.md` still says “never show a crossed-out or ‘Reg.’ price anchor”, but the homepage top strip / pricing cards (`<s>$9</s>`, `75% OFF`) and `/charts/` top strip already use `<s>`. The new CTAs in this task use text `was $9` (no `<s>`, no “Reg.”). Re-confirm the rule when the Dec 31 offer retires.
- **Charts CTA now includes the Couple card** (previously Mini + Full only) to match the homepage's three-product offer; it spans full width below the two cards.
- **Not touched**: homepage top strip/pricing `<s>` markup, `/charts/` top `.launch-strip`, FAQ JSON-LD list prices, `/charts/index.html` (its bottom CTA has only the calculator button; its top strip still carries FIRST10).
