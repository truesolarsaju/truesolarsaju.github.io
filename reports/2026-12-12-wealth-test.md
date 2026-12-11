# 2026-12-12 — Wealth Archetype & 2027 Peak Month viral test (`/wealth-test/`)

## 1. Changes made

| File | Change |
|---|---|
| `wealth-test/index.html` (new) | English 10-second viral test: "What's Your Korean Fate Wealth Archetype & 2027 Peak Month?" |
| `wealth-test/og.png` (new) | 1200×630 share preview image for the page (og/twitter meta) |
| `tools/check-core.js` (new) | Guard for the shared engine: byte-identical CORE + 5,164-chart result regression + determinism of the wealth logic |
| `index.html` | **One line only**: a light link `✦ 10-second test: your wealth archetype & 2027 peak month →` under the existing "Comparing two charts?" link. CORE, calculation and design unchanged (CORE hash identical to `origin/main`) |
| `sitemap.xml` | Added `/wealth-test/` |
| `CLAUDE.md` | Added the event names `wealth_test_done` / `wealth_cta_click` and the "Shared engine" rule (copy CORE to both pages, then run `node tools/check-core.js`) |

### Calculation (no guesses, no randomness)
- The `CORE` `<script>` block of `index.html` (true solar time correction, 23:00 day boundary, VSOP87 solar terms, `compute()`) is **copied byte for byte**. sha256 `a06ae680…8e58ab` is the same on both pages and on `origin/main`.
- On top of it is a WEALTH block of pure functions only:
  - Ten Gods (十星): element relation plus yin/yang. Branch yin/yang follows the main hidden stem. 9 hand-checked cases pass (甲–戊 偏財, 甲–子 正印, 丙–午 劫財, 癸–丙 正財, 庚–寅 偏財, 辛–亥 傷官 …).
  - Archetype = Day Master stem (10 kinds). Each has an English name, a one-line hook, how money sticks, and the trap to watch.
  - Wealth style (direct / indirect / mixed / hidden) and chart strength (supporting characters vs. the rest, with the month branch counted double).
  - 2027 months: the 12 months 壬寅 (4 Feb 2027) → 癸丑 (ends 4 Feb 2028), with start and end dates taken from `solarTermJD`. `solarTermJD` returns the term nearest 20 March of the year given, so terms from 寒露 onward are requested with year 2028.
  - Peak month: Ten-God weights for stem and branch (they differ for strong and weak charts), +1 for a 六合 with the day branch, −1 for a clash (沖). Ties go to the higher stem score, then the earlier month. The result explains why in 2–3 bullets, with a 12-bar heat map underneath.
- If the birth time is unknown, the hour pillar is left out (5 characters) and the time is read as 12:00 only to find the day.

### Results screen, CTAs and measurement
- Result order: archetype card (seal 乙 etc., name, hook, how / trap, counts n/7, style) → 2027 peak month (month, dates, why) → save / share card → $9 offer → $19 / $24 ladder.
- **$9 2027 Mini is the primary CTA** (result area and the mobile sticky bar). $19 and $24 sit beside it. The sticky bar shows only below 940px, while the result cards are on screen, and hides when the offer card or form is in view.
- **Payhip first:** no Payhip product URL for the $9 Mini exists anywhere in the repo or its history, so none was invented. The page has `var PAYHIP_MINI_URL = ''`.
  - Set it, and every $9 button switches to Payhip, and a "or buy on Gumroad" link (`#wMiniAlt`) appears.
  - Until then, every $9 button goes to Gumroad.
- GoatCounter: the same `truesolarsaju.goatcounter.com` snippet as `index.html`.
  - `wealth_test_done` fires when the result appears; the title carries the archetype key, e.g. `wealth_test_done · network-weaver`.
  - `wealth_cta_click` fires through `data-gc`; the title carries the product and position, e.g. `mini_9 · result`, `full_19 · sticky`, `couple_24 · result`.
- All Gumroad links carry `utm_source=wealth_test` plus utm_medium / utm_campaign.

### Share card
- One button saves a **1080×1350 PNG** (`korean-wealth-archetype-{key}.png`). The share button tries Web Share with the file, then a URL share, then copies the link to the clipboard.
- The card shows only: archetype, hook, Day Master, wealth element, 2027 peak month (month name, 干支, animal, one-line headline), counts, and the site URL. **Birth date, time and city are not on it.** The exact date range is not on the card either; it appears only on the screen.

## 2. Checks run

All runs used Playwright Chromium against a local server (`python3 -m http.server`). gc.zgo.at was mocked, because it is outside the network allowlist.

| Check | 375px | 1440px |
|---|---|---|
| "Reveal" button on the first screen | ✅ | ✅ |
| Result shows; scroll lands on the archetype card (top ≈ 12px) | ✅ | ✅ |
| Horizontal overflow (`scrollWidth − clientWidth`) | 0 | 0 |
| Console errors / 4xx responses | 0 / 0 | 0 / 0 |
| Sticky bar (shown with result, hidden at the offer card) | ✅ on → off | hidden (by design) |
| PNG download 1080×1350; no personal data on the card (checked by eye) | ✅ | ✅ |
| Web Share (mocked `canShare` / `share`) → `files,title,text` | ✅ | ✅ |
| `wealth_test_done` and `wealth_cta_click · mini_9 · result` events recorded | ✅ | ✅ |
| Unknown time + custom longitude (−73.9, UTC−5) → 壬 Day Master, n = 5, June peak; matches `compute()` directly | ✅ | ✅ |

- **Links:**
  - Gumroad `/l/2027-saju-mini`, `/l/true-solar-saju` and `/l/couple-compatibility-saju` all return 200.
  - index → `/wealth-test/` navigates correctly (375 and 1440). The wealth page → `/` link is present.
- **`index.html` after the change:**
  - Calculator works at 375 and 1440, scrolls to `#secDm` (top 2px), overflow 0, 0 console errors.
  - The calculate button's position is identical to `origin/main` (the new link sits below the button).
- **Calculator regression:** `node tools/check-core.js origin/main` (5,164 charts = 43 cities × 10 dates × 6 times × DST on/off, plus custom longitudes)

```
CORE sha256  a06ae680…8e58ab  index.html / wealth-test/index.html / index.html@origin/main
OK    CORE block byte-identical: wealth-test/index.html vs index.html
OK    5164/5164 chart results identical: wealth-test/index.html vs index.html
OK    CORE block byte-identical: index.html@origin/main vs index.html
OK    5164/5164 chart results identical: index.html@origin/main vs index.html
OK    wealthRead deterministic over 1032 charts
```

  The same check against the earlier ref `9a239d4` also passed (5,164/5,164 identical).

## 3. Mismatches / open questions / improvements
1. **No Payhip URL.** The brief says "Payhip first", but no product URL exists, so the $9 buttons fall back to Gumroad. Once the Payhip product exists, set `PAYHIP_MINI_URL` in `wealth-test/index.html` (one line). Payhip is not yet in CLAUDE.md's product lineup either; update it when the URL is added.
2. **Peak month is concentrated by Day Master.** A sample of 4,032 Seoul charts (1950–2010) shows a few months dominate for some stems (e.g. 戊 → mostly 壬子 Dec, 癸 → mostly 丙午 Jun, 己 → mostly 壬子). This is the honest result of the rules: 2027's months fix the Ten Gods per Day Master, and the chart's other characters only shift the ranking. People with the same Day Master will often share a month. Adding the 2027 year pillar (丁未) interaction or luck pillars (大運) would spread it out, but that belongs in the paid reports.
3. **Engine duplication.** CORE now lives in two files. This is guarded by `tools/check-core.js` and the new CLAUDE.md rule, but it is not enforced automatically. A CI workflow could run it on every push.
4. **Existing issue (not caused by this change).** On `origin/main` the main calculator's "Calculate" button ends 4px below the fold at 375×812 and 18px below at 1440×900, after the recent CTA and footer changes on main. Worth tightening the hero.
5. Event names `wealth_test_done` / `wealth_cta_click` were added to CLAUDE.md's analytics list. The CTA product goes in the event title rather than the event name, as the brief asked.
6. The page needs a merge to `main` to go live on GitHub Pages.

## 4. Review pass (Pickle, 2026-12-12 07:20 KST) — Payhip wired, merged and live

- **Payhip filled in:** `var PAYHIP_MINI_URL = 'https://payhip.com/b/q0Wjc';` — the result CTA and the mobile sticky `$9` button now go to the Payhip product (with `utm_source=wealth_test`), and the "Prefer Gumroad? Buy it there" link (`#wMiniAlt`) is shown as the alternate. Event titles become `mini_9_payhip · result` / `mini_9_payhip · sticky`.
- **Payhip pages checked live:** `b/q0Wjc` US$9.00, `b/8GWJV` US$19.00, `b/jsT4W` US$24.00 — all load (403 to a plain curl/Cloudflare, 200 in a real browser). The `$19` / `$24` cards on this page still point to Gumroad, matching `index.html`.
- **Engine:** `CORE` sha256 `a06ae6808d7e4952…` is identical in `index.html`, `wealth-test/index.html` and `index.html@origin/main`; the 5,164-chart grid over both pages gave 0 differences, and the calculator's own result (乙 Yi Wood for 1995-05-14 14:30 Seoul) matches the test page's seal.
- **Share card:** 1080×1350 PNG; every `fillText` string on the canvas was recorded — archetype, hook, Day Master, wealth element, peak month + 干支/animal, counts, site URL. No birth date, time, city or longitude appears (checked for known and unknown-hour charts).
- **Analytics:** the GoatCounter snippet is the same as `index.html`; with `count.js` mocked, `wealth_test_done · <archetype>` fires when the result appears and `wealth_cta_click · mini_9_payhip · result` on the CTA click.
- **Layout:** 375px and 1440px — horizontal overflow 0, 0 console errors (excluding the deliberately blocked `gc.zgo.at` request), no 4xx. Sticky bar on at the result cards and off at the offer card. `index.html` → `/wealth-test/` and back both work; the Calculate button sits at exactly the same y as on `origin/main` (764px @375, 866px @1440).
- **Live (2026-12-12 07:26 KST):** merged as `64239ed` → `main`, Pages build `built`; `https://truesolarsaju.github.io/wealth-test/` returns 200 (and `og.png`, the sitemap entry and the `index.html` link). In a real browser at 375 and 1440 the live page shows 0 overflow, 0 console errors and 0 failed requests with the real GoatCounter script loaded; the `$9` button opens `https://payhip.com/b/q0Wjc?utm_source=wealth_test…` (US$9.00).
- **Open:** the Payhip `$9` instant download is still the 2KB placeholder file (real PDF is emailed); its product "Preview" PDF is the test order built from the owner's own birth data (1997-08-03 14:30 Seoul) and is publicly viewable from the product page.
