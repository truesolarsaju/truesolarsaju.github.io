# 2026-12-19 Homepage readability & layout polish (phase 1)

Commit: `6f80161` — `homepage: readability polish — tighter pricing cards, versus AI-rule cards, pill proof tabs, brighter type` (repo `truesolarsaju/truesolarsaju.github.io` `main`, `index.html` only).
GitHub Pages build of `6f80161` = `built` (2026-12-19 02:23 UTC). Base before this pass: `34fcf62`.

Applied the readability strengths of the Muse homepage mock-up (`/workspace/tmp/muse-mockup.html`) to the live phase-1 page and left out its regressions (single-line sticky nav dropped, fake review slots, placeholder demo). All engine, data, and tracking links are unchanged.

## 1. What changed

| Area | Change |
|---|---|
| `#pricing` cards | Removed the duplicate offer box (`.pricing-offer`), the `<s>` price inside each button, and the repeated `Code … applied · ends Dec 31` notes (`.plan-note`). Card order is now: tag → product name → one-line description (now also shown below 480px; was hidden) → large price → page-count meta → 3 ✓ bullets → clean button. Price rows read **`$1` `$9` `89% OFF`**, **`$4.75` `$19` `75% OFF`**, **`$6` `$24` `75% OFF`**; buttons read `Get 2027 Mini · $1`, `Get the Full Report · $4.75`, `Get the Couple Report · $6`. Section lede now carries the once-only delivery + deadline copy: “PDF emailed usually within 10 min (up to 24h). Launch offer ends Dec 31; codes apply automatically in every button.” |
| `#pricing` links | Every Gumroad auto-apply link, UTM triplet, `data-gc` name and `aria-label` is unchanged: `…/2027-saju-mini/FIRST10?utm_source=calculator&utm_medium=pricing&utm_campaign=first10` (`cta_click_mini_9`), `…/true-solar-saju/LAUNCH75?…utm_medium=pricing&utm_campaign=launch75` (`cta_click_full_19`), `…/couple-compatibility-saju/LAUNCH75?…` (`cta_click_couple_24`), sample link `…utm_medium=pricing&utm_campaign=sample` (`cta_click_sample_21`). Counts of all 7 `data-gc` names and all 19 Gumroad links match `34fcf62` exactly. |
| `#trust` → 02 AI rules | Replaced the 3-row `<table class="ai-table">` with two side-by-side comparison cards (`.versus` / `.vcol`): left grey **Uncontrolled AI report · 40–70 pages** (em-dash bullets), right gold-bordered **True Solar Saju · ~20 pages · controlled** (✓ bullets). Each side keeps the three original row themes as small uppercase labels (What governs the text / What you actually read / Before it is sent). Two columns at ≥620px, stacked on phones (same as the mock-up). Heading `Yes, AI writes it. The rules are human-made.` and the AI disclosure sentence + entertainment notice are verbatim; no rule counts, no page-count competition claim. |
| `#trust` intro + tabs | `.proof-lede` cut from 6 lines to one sentence (measured 2 lines at 375×812, 1 line at 1440×900): “Two verified 5★ reviews, human-made rules, a live solar-time demo, and real sample pages.” The 4 tabs are now pill/segment buttons `01 Reviews` · `02 AI rules` · `03 Live demo` · `04 Sample pages` (only the number + label; sub-captions dropped), active tab gold-filled with dark text, 2×2 grid <640px, one left-aligned pill row ≥640px. All four panels, keyboard arrows/Home/End and `aria-*` wiring unchanged. |
| Global type & contrast | Tokens moved to the mock-up’s ivory/lavender-grey family: `--ink:#F2ECDD`, `--muted:#B3AFC6`, `--muted-2:#9894AF` (was `#EDF1F8 / #95A2B9 / #8A97AE`); body line-height 1.62→1.66; card padding 20/18→24/20 px (28/26 px ≥760px), card gap 18→20; warmer near-white for `.insight` / `.chem-text` (`#E9E3D4`) and `.parts-list .pname` (`#DFD9C9`); small copy bumped a step (plan descriptions 12.5→13.5px, plan bullets 12.5→13.5px, proof sub-copy 13.5→14px, tool copy 13→13.5px, proof lede/sub-k, FAQ answers 13.5→14px, guide steps 13.5→14px, tiny text 10.5→11px, demo hint / pv tabs / pv description). |
| Kept as-is | Sticky top nav (47px @375, 53px @1440, 4 links + `$1 Report →`, single line), launch strip, hero, calculator UI + `CORE` block, `#tools` hub, `#couple` interactive tool, reviews (`Buyer #1` / `Buyer #2` verbatim), live True Solar Time demo, 5-tab 21-page sample preview, Method/FAQ/footer, sticky bottom CTA. |

## 2. Checks run

- `node tools/check-core.js` — **OK**: CORE sha256 `a06ae680…e58ab` identical in `index.html` and `wealth-test/index.html`; 5,164/5,164 chart results identical; `wealthRead` deterministic over 1,032 charts.
- `python3 tools/verify-charts.py` — **OK**: 10 charts × sxtwl + lunar_python, 0 mismatches.
- Local Playwright + **live** (`https://truesolarsaju.github.io/`, build of `6f80161`), 1440×900 (DPR 1) and 375×812 (DPR 2):
  - **0 overflow** (`scrollWidth === innerWidth`) pre-calc, after switching all four trust tabs, post-calc, after couple teaser; also 0 overflow at 320/360/390/414/600/768/1024 widths.
  - **0 console errors, 0 page errors, 0 HTTP ≥400**.
  - Sticky nav: 53px @1440 / 47px @375, `position: sticky`, top 0 after scroll; all four links + CTA share one baseline row at 320–1440.
  - Pricing DOM: `offerGone:true`, `notesLeft:0`, prices `$1 $9 89% OFF` / `$4.75 $19 75% OFF` / `$6 $24 75% OFF`, 3 bullets each, buttons `Get 2027 Mini · $1` / `Get the Full Report · $4.75` / `Get the Couple Report · $6`, links/UTMs/`data-gc` as listed above.
  - Trust: lede 2 lines @375 / 1 line @1440; pill tabs `01 Reviews`, `02 AI rules`, `03 Live demo`, `04 Sample pages` (46px tall, no clipped text, 2 rows <640 / 1 row ≥640); one panel visible at a time; figure headings `Yes, AI writes it. The rules are human-made.` / `See the sun move the hour pillar` / `Read it before you buy anything`; `.ai-table` gone, `.versus` 2 columns `346px 346px` @1440 and stacked @375; AI note intact.
  - Demo: Seoul 07:12 → 06:40 / −32 min / 庚辰→己卯; London → 06:11 / −61 min. Sample: pv-tab switch loads pvPanel1 image (naturalWidth 900). Calculator: 7 result cards, Day Master `Yi Wood (乙木)`, TST `06:40`. Couple sample: `The Giver & The Grower`.
- Section heights (live, before `34fcf62` → after `6f80161`):

  | | before | after | change |
  |---|---|---|---|
  | `#pricing` 375×812 | 1,270px | 1,593px | +323px (descriptions now shown on phones + roomier type/ padding) |
  | `#pricing` 1440×900 | 671px | 774px | +103px |
  | `#trust` 375 (tab 0 Reviews) | 921px | 849px | −72px |
  | `#trust` 375 (tab 1 AI rules) | 1,256px | 1,237px | −19px (lede/tabs shorter; versus cards replace table) |
  | `#trust` 375 (tab 2 Live demo) | 1,199px | 1,125px | −74px |
  | `#trust` 375 (tab 3 Sample pages) | 1,316px | 1,254px | −62px |
  | `#trust` 1440 (tab 0 / 1 / 2 / 3) | 655px / — / — / — | 626 / 727 / 742 / 871px | — |
  | Whole page 375 pre-calc | 7,269px (8.95 screens) | 7,109px (8.75) | −160px |
  | Whole page 1440 pre-calc | 5,179px (5.75) | 5,071px (5.63) | −108px |

- Live screenshots in `/workspace/downloads/saju-home-polish/` (1440 DPR 1 / 375 DPR 2):
  - 1440: `live-1440-01-top.png`, `live-1440-02-tools.png`, `live-1440-03-pricing.png`, `live-1440-04-trust-tab0.png`, `live-1440-05-trust-tab1.png`, `live-1440-06-trust-tab2.png`, `live-1440-07-trust-tab3.png`, `live-1440-08-post-calc.png`
  - 375: `live-375-01-top.png`, `live-375-02-tools.png`, `live-375-03-pricing.png`, `live-375-04-trust-tab0.png`, `live-375-05-trust-tab1.png`, `live-375-06-trust-tab2.png`, `live-375-07-trust-tab3.png`, `live-375-08-post-calc.png`
  - All inspected with `read_file`: pricing cards show each term once, discount badges do not wrap, versus cards read left→right on desktop and stack cleanly on phone, pills active state clear, no clipped text.

## 3. Mismatches / Open questions / Improvements

- **Mobile pricing got taller (1,270 → 1,593px).** Per the brief’s hierarchy (“상품명 → 한 줄 설명 → 가격 …”) the one-line description is now shown under 480px (it was `display:none` in phase 1), and type/padding grew for legibility. If a shorter phone pricing block is preferred later, the single switch is `.plan-d{display:none}` in the `@media (max-width:479px)` block.
- **`89% OFF`** is the rounded discount for $9→$1 (88.9%); `75% OFF` is exact for $19→$4.75 and $24→$6.
- **Codes no longer shown as chips on cards.** `FIRST10` / `LAUNCH75` still live in every Gumroad URL and in the section lede (“codes apply automatically in every button”); the launch-strip and result-card copy are unchanged. When the Dec 31 offer retires, the pricing rows, lede sentence, nav CTA and result-card copy need the same sweep as `#secLaunch`.
- **AI tab on phones stays about as tall as before (1,237 vs 1,256px).** The saving came from the intro/tabs; the two comparison cards are stacked on <620px like the mock-up (two 140px columns would crush 13px text on 375px). Desktop shows the 2-column side-by-side comparison.
- **CLAUDE.md price-anchor note** still predates the Dec 31 offer (same open item as the phase-1 report); `CLAUDE.md` untouched. No new `data-gc` event names or `utm_medium` values were added.
