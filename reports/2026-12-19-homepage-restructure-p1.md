# 2026-12-19 Homepage restructure — phase 1 (sticky nav, free tools hub, pricing, tabbed proof)

Commits: `11084bd` — `homepage: sticky nav, free tools hub, pricing section, tabbed proof`; `73fe6f5` — `pricing: single-line trust line under the plan grid`. Live GitHub Pages build of `73fe6f5` = `built` (2026-12-19 01:47 UTC). Repo: `truesolarsaju/truesolarsaju.github.io` `main` (`index.html` only).

## 1. What changed

Section order in `.wrap` is now: **hero → sheet (calculator input + result cards, unchanged) → `#tools` → `#couple` → `#pricing` → `#trust` → Method → `#faq` → footer**.

| Area | Change |
|---|---|
| Top strip + sticky nav | The existing `.launch-strip` offer banner stays at the very top and scrolls away. Right below it a new `nav.topnav` (`position: sticky; top: 0; z-index: 35`, `rgba(9,14,25,.84)` + `backdrop-filter: blur(14px)`, gold hairline) holds: brand mark `☉ TRUE SOLAR SAJU` (desktop only) · `Calculator` (`#calculator`) · `Free Tools` (`#tools`) · `Pricing` (`#pricing`) · `Proof` (`#trust`) · `$1 Report →` CTA (`…/2027-saju-mini/FIRST10?utm_source=calculator&utm_medium=top_nav&utm_campaign=first10`, `data-gc="cta_click_mini_1_nav"`). Height **53px @1440 / 47px @375**, one line at 320–1440, no horizontal scroll. Anchor targets carry `scroll-margin-top: calc(var(--nav-h) + 12px)` so the sticky bar never covers the landing section heading. The birth-data card got `id="calculator"`. |
| `#tools` — Free Tools hub | New `section.card.tools` (max-width 960). `.tool-grid`: two cards side by side at ≥640px (Couple Compatibility → `#couple`, Wealth Archetype Test → `/wealth-test/`), and a full-width **Celebrity Saju Charts** card with 10 chart chips linking to `/charts/{slug}/` (name + Day Master on desktop; 2-column name-only chips on <480px) plus `See all 10 charts →` → `/charts/`. Each card has an icon seal + `Free · …` eyebrow badge + display title + one-line description + underlined CTA. The grid has room for the phase-2 celebrity matching card (a third card in the top row). |
| `#couple` | Moved (unchanged, byte-identical block) to directly after `#tools` — the interactive couple teaser is the expanded first tool; the hub's Couple card scrolls to it. |
| `#pricing` — new Reports & Pricing section | `section.card.pricing` (max-width 960). Offer strip `Launch offer · ends Dec 31` + `Codes already applied in every button: FIRST10 for the 2027 Mini, LAUNCH75 for Full & Couple`. Three `.plan` cards, in order: **2027 Red Goat Year Mini — $9 → $1 · FIRST10 · 8–10 pages** (`.plan-hero`: gold border/glow, `Start here · Most popular` pill, filled gold button), **Full Saju Strategy Report — $19 → $4.75 · LAUNCH75 · 15–23 pages · 6 parts**, **Couple Compatibility Report — $24 → $6 · LAUNCH75 · 12–16 pages** (outline `.btn-sec` buttons). Every card: page range/meta, 3 ✓ bullets, Gumroad auto-apply link with UTM (`utm_source=calculator`, `utm_medium=pricing`, `utm_campaign=first10|launch75`), existing `data-gc` names (`cta_click_mini_9`, `cta_click_full_19`, `cta_click_couple_24`), `aria-label` with the was/now terms, `Code … applied · ends Dec 31`. Below the grid: the free 21-page sample as a secondary text link (`cta_click_sample_21`, `utm_medium=pricing&utm_campaign=sample`) and one trust line `True Solar Time corrected · English PDF · No sign-up`. On <480px the card descriptions are hidden so each plan reads name → price → pages → bullets → CTA. |
| `#trust` — proof tabs | All four proof blocks keep their exact original content (reviews verbatim with `Buyer #1`/`Buyer #2` and no real names, `Yes, AI writes it. The rules are human-made.` + comparison table + AI note, live True Solar Time demo, 21-page sample preview with its 5 pv-tabs + Page notes). They are now four `role="tabpanel"` panels switched by a 4-tab `role="tablist"` (01 Reviews · 02 AI rules · 03 Live demo · 04 Sample pages): **2×2 grid at <640px, 4-up at ≥640px**, min-height 52px (48px <400px), gold numbered seal on the active tab, arrow/Home/End keyboard support, `aria-selected`/`tabindex` managed, panel 0 (Reviews) selected by default. CSS `.tr-*`; JS added to the existing proof IIFE (`selectTr`). |
| Sticky bottom CTA | `watchBlock` now also includes `$('pricing')`, so the mobile bottom bar hides while the pricing section is on screen. |
| Other CSS | `html{scroll-behavior:smooth}` (auto under reduced motion); `@supports (overflow:clip){ body{overflow-x:clip} }` so `position:sticky` keeps working on Safari despite the old `overflow-x:hidden`. |

**Untouched:** the `CORE` script block (byte-identical, sha256 `a06ae680…e58ab`), the calculator UI logic and all its UTM links, the couple teaser block, Method/FAQ/footer, `/charts/` pages, the launch strip, and every pre-existing GoatCounter event name.

## 2. Checks run

- `node tools/check-core.js` — **OK**: CORE block byte-identical in `index.html` and `wealth-test/index.html`; 5,164/5,164 chart results identical; `wealthRead` deterministic over 1,032 charts.
- `python3 tools/verify-charts.py` — **OK**: 10 charts × sxtwl + lunar_python, 0 mismatches.
- Content-preservation script against `dc85741:index.html`: every sentence chunk of the old proof section is present in the new page; all 13 old `data-gc` markers still exist, counts only grew by the new pricing/nav links (`cta_click_couple_24` 4→5, `cta_click_full_19` 3→4, `cta_click_mini_9` 3→4, `cta_click_sample_21` 2→3, new `cta_click_mini_1_nav` 1).
- Local Playwright (repo on 127.0.0.1:8765), **1440×900 and 375×812**: `scrollWidth === innerWidth` pre-calc, after Calculate, after couple teaser (0 overflow) at 320/360/375/390/414/600/768/1024/1440 widths; 0 console errors; sticky nav `top: 0` at scrollY 2400; all 4 nav anchors land 11–17px below the nav; trust tabs switch panels, keyboard ArrowRight/End works, labels never clip; demo Seoul 07:12 → 06:40 / −32 min / 庚辰→己卯, London → 06:11 / −61 min / DST −60′; pv-tab + Page notes still work; calculator shows 7 result cards, couple sample shows "The Giver & The Grower".
- **Live** (`https://truesolarsaju.github.io/`, GitHub Pages build of `11084bd` = `built`), 1440×900 (DPR 1) and 375×812 (DPR 2):
  - 0 overflow (`scrollWidth === innerWidth`) pre-calc, mid-tab, post-calc, after couple teaser; **0 console errors, 0 page errors, 0 HTTP ≥400**.
  - Sticky nav: 53px @1440 / 47px @375, `position: sticky`, top 0 after scroll; nav text `Calculator | Free Tools | Pricing | Proof` + `$1 Report →`.
  - Tools: 3 cards, 10 chart chips, links `#couple`, `/wealth-test/`, 10× `/charts/{slug}/`, `/charts/`.
  - Pricing: cards read `$9 → $1 FIRST10` (8–10 pages), `$19 → $4.75 LAUNCH75` (15–23 pages), `$24 → $6 LAUNCH75` (12–16 pages); hrefs `…/2027-saju-mini/FIRST10?utm_source=calculator&utm_medium=pricing&utm_campaign=first10`, `…/true-solar-saju/LAUNCH75?…utm_medium=pricing&utm_campaign=launch75`, `…/couple-compatibility-saju/LAUNCH75?…utm_medium=pricing&utm_campaign=launch75`; sample link `utm_medium=pricing&utm_campaign=sample`; `data-gc` = `cta_click_mini_9` / `cta_click_full_19` / `cta_click_couple_24` / `cta_click_sample_21`.
  - Trust tabs: switching shows exactly one panel (`[true,false,false,false]` → …), headings `Yes, AI writes it. The rules are human-made.` / `See the sun move the hour pillar` / `Read it before you buy anything`; reviews `Buyer #1`/`Buyer #2` verbatim; demo Seoul 06:40 / −32 min / 庚辰→己卯, London 06:11 / −61 min; pv-tab1 image naturalWidth 900; sample link keeps `utm_medium=trust` + `cta_click_sample_21`.
  - Post-calc: 7 result cards visible, Day Master `Yi Wood (乙木)`, TST `06:40`; bottom sticky CTA hides over `#pricing` (`stickyOn false`).
- **Mobile scroll height change (375×812)**

  | | before (`dc85741`) | after | change |
  |---|---|---|---|
  | Trust section `#trust` | 3,693px (4.55 screens) | **920px** (1.13 screens) | **−2,773px (−75.1%)** |
  | Trust tabs (AI / demo / sample) | — | 1,255 / 1,198 / 1,315px | all well under the old 3,693px |
  | Whole page, default (pre-calc) | 7,269px (8.95 screens) | **6,700px** (8.25 screens) | −569px (−7.8%) even with the new tools (852px) + pricing (1,269px) sections added |
  | Whole page, post-calc (Seoul 07:12) | 11,841px (14.58 screens) | **11,272px** (13.88 screens) | −569px (−4.8%) |
  | 1440×900 default | 5,179px (5.75 screens) | **4,854px** (5.39 screens) | −325px (−6.3%); `#trust` 2,306 → 655px (−71.6%); tools 566px, pricing 670px |
  | 1440×900 post-calc | 7,342px (8.16 screens) | **7,017px** (7.80 screens) | −325px (−4.4%) |

- Live screenshots (in `/workspace/downloads/saju-home-restructure/`, 1440 DPR 1 / 375 DPR 2):
  - 1440: `live-1440-01-top.png`, `live-1440-02-tools.png`, `live-1440-03-pricing.png`, `live-1440-04-trust-tab0.png`, `live-1440-05-trust-tab1.png`, `live-1440-06-trust-tab2.png`, `live-1440-07-trust-tab3.png`, `live-1440-08-post-calc.png`, `live-1440-08b-post-calc-dm.png`, `live-1440-09-sticky-mid.png`
  - 375: `live-375-01-top.png`, `live-375-02-tools.png`, `live-375-03-pricing.png`, `live-375-04-trust-tab0.png`, `live-375-05-trust-tab1.png`, `live-375-06-trust-tab2.png`, `live-375-07-trust-tab3.png`, `live-375-08-post-calc.png`, `live-375-08b-post-calc-dm.png`, `live-375-09-sticky-mid.png`
  - Local before/after full-page captures: `/workspace/scratch/tss-restructure/before-375-full.png`, `before-1440-full.png`.

## 3. Mismatches / Open questions / Improvements

- **Price-anchor wording in `CLAUDE.md`** — the doc still says "never show a crossed-out price anchor"; the launch offer (brief: `$9 → $1` etc.) uses `<s>` exactly like the existing result cards. Left `CLAUDE.md` untouched; revisit when the Dec 31 offer retires.
- **Analytics names** — one new event: `cta_click_mini_1_nav` (nav `$1 Report`), new `utm_medium` values `top_nav` and `pricing` (plus `campaign=sample` on the pricing sample link). CLAUDE.md's "current names" list already predates `cta_click_mini_1_topstrip` / `cta_click_mini_1_launch`; update the list when convenient.
- **Tools hub + couple placement** — the brief listed the hub as one section; the hub card grid is `#tools` and the interactive couple teaser stays its own card (`#couple`) directly below it (identical markup/JS). `#couple` is the expanded first tool and the Couple hub card links to it.
- **Mobile pricing density** — under 480px the one-line plan description is hidden (name, price, code, pages, 3 bullets, CTA remain visible); at ≥480px the description shows. Chart chips drop the Day Master suffix under 480px (2-column name chips).
- **Retiring the Dec 31 offer later** — pricing cards, offer strip, plan notes and the nav/top-strip CTA carry FIRST10/LAUNCH75 and `<s>` anchors; they need the same sweep as `#secLaunch` when the launch ends.
- Not included (out of brief): the 2027 keyword card mentioned in the Muse report, and any change to FAQ JSON-LD / visible FAQ prices (still regular $19/$9/$24).
