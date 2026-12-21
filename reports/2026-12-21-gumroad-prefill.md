# 2026-12-21 Gumroad checkout prefill from the calculator

## 1. What changed

Gumroad fills a custom checkout field from a URL query parameter **named exactly like the field** (`?<Field name>=<value>`; the product page's “I want this!” button forwards those parameters to `/checkout`). Verified live on all three products — no payment submitted. The exact field names were read from the live checkout DOM:

| Custom field (query-param key) | Product(s) | Source on the site |
|---|---|---|
| `Birth Date (YYYY-MM-DD, e.g. 1995-05-14, Solar)` | $9 Mini · $19 Full · $24 Couple (you) | `#birthDate` / `#wDate`; couple teaser `#cpDateA` |
| `Birth Time (HH:MM or Unknown)` | same | `#birthTime` (`Unknown` when `#timeUnknown` is ticked) / `#wTime`; couple `#cpTimeA` (blank → `Unknown`) |
| `Birth City & Country (e.g. New York, USA)` | same | the selected `#city` / `#wCity` option text (e.g. `Seoul, South Korea`); omitted for the “Other — custom longitude” option |
| `Partner Birth Date (YYYY-MM-DD, e.g. 1995-05-14, Solar)` | $24 Couple | couple teaser `#cpDateB` |
| `Partner Birth Time (HH:MM or Unknown)` | $24 Couple | couple teaser `#cpTimeB` (blank → `Unknown`) |

The calculators collect **no Name / Gender** (only birth date, time and city), so `Full Name (for Report Cover)` and `Gender (Male / Female)` are not prefilled — those two fields stay empty at checkout.

| File | Change |
|---|---|
| `index.html` | New `GUMROAD PREFILL` script (end of `<body>`, no change to `CORE` / `MATCH`). Captures every paid-report Gumroad link at load (17 links: top strip, top nav, match card, launch banner, 2027 teaser ×2, offer card ×3, couple CTA ×2, pricing ×3, proof, sticky bar ×3; the free 21-page sample link is skipped) with its original href. After the visitor types in `#birthDate`, `#birthTime`, `#timeUnknown` or `#city`, or clicks **Calculate My True Solar Chart**, each link is rebuilt from its base with `URL.searchParams.set(...)` for the available fields. `utm_source` / `utm_medium` / `utm_campaign` and the offer code in the path (`/FIRST10`, `/LAUNCH75`) are preserved; `data-gc` is untouched. Couple links inside `#couple` use the couple teaser's own inputs (your + Partner date/time); couple links elsewhere (offer card, pricing, sticky bar) use the main calculator's data. **Before any interaction, and after “Try Sample (Elena Vance)” alone, links stay unprefilled** so the sample defaults are never sent as someone's birth data. |
| `wealth-test/index.html` | Same `GUMROAD PREFILL` script for the 6 paid Gumroad links (`#wMiniBtn`, ladder ×2, sticky `#wStickyMini` + ×2). Inputs: `#wDate`, `#wTime`, `#wTimeUnknown`, `#wCity`; also switches on at the **Reveal My Wealth Archetype** click. The Payhip alternate link (`#wMiniAlt`) is not touched. |
| `CLAUDE.md` | One-line rule documenting the prefill behaviour and its limits (no Name/Gender, no sample defaults, free sample + `/charts/` untouched). |

Not applicable / not changed: `/charts/` pages and `tools/build-charts.js` (static pages with no birth-data inputs — nothing to prefill); the free 21-page sample link; Payhip links (the store has no equivalent custom-field URL prefill and the brief targets Gumroad).

## 2. Checks run

- `node tools/check-core.js` → **OK**: CORE sha256 `a06ae680…e58ab` byte-identical in `index.html` and `wealth-test/index.html`; 5,164/5,164 chart results identical; `wealthRead` deterministic over 1,032 charts.
- `python3 tools/verify-charts.py` → **OK**: 12 charts × sxtwl + lunar_python, 0 mismatches.
- `node tools/test-match.js` → **OK**: pool 12/12 in sync; population spread 4.3%–13.7%; deterministic.
- **Live Gumroad check (browser, no payment)**: loaded `…/l/2027-saju-mini/FIRST10` with the five encoded custom-field query params; the product page's “I want this!” link carried them to `/checkout?…`, and the checkout showed `Jane Doe` / `Female` / `1995-05-14` / `08:30` / `New York, USA` prefilled with `FIRST10` applied (₩12,194 → ₩1,375). Also read the custom-field sets on the $19 and $24 checkouts (same five + `Your Core Question or Goal`; couple adds `Partner …` five + `Your Couple Question (optional)`). Cart emptied afterwards; nothing submitted.
- **Local Playwright** (static server, 1440×900 and 375×812, Chromium): **ALL LOCAL CHECKS PASSED** (28 assertions). Asserted: 17 paid links on `/` + 6 on `/wealth-test/`; no prefill before entry; all paid links carry the three params after entry; `FIRST10`/`LAUNCH75` + `utm_source`/`utm_medium`/`utm_campaign` preserved per link; free sample link untouched; each param appears once; time-unknown → `Unknown`; custom city → city param omitted; couple CTA gets your + Partner date/time with blank partner time → `Unknown` and no invented city; pricing couple link takes main data; “Try Sample” does not trigger prefill; Payhip alternate untouched; 0 console/page errors; no horizontal overflow at 375px on both pages.
- **Live site check after Pages build** (commit `7852e1f`, built 2026-12-21 14:05 KST; browser, no payment):
  - `https://truesolarsaju.github.io/`: entered `1990-03-07` · `21:30` · `Seoul, South Korea` (the remote browser's ko-KR time field produced 21:30 from the typed entry — the value passed through unchanged) and clicked **Calculate** → all 17 paid Gumroad links carried `Birth Date …=1990-03-07`, `Birth Time …=21%3A30`, `Birth City & Country …=Seoul%2C+South+Korea`, with each link's `utm_source` / `utm_medium` / `utm_campaign` and `/FIRST10` / `/LAUNCH75` path intact.
  - Clicked the result-card `$1` button → new tab opened `…/l/2027-saju-mini/FIRST10?utm_source=calculator&utm_medium=cta&utm_campaign=first10&Birth+Date…=1990-03-07&Birth+Time…=21:30&Birth+City…=Seoul,+South+Korea` (product page showed ₩1,332, “₩10,659 off will be applied at checkout”); its “I want this!” link carried the same params to `/checkout`; checkout showed **Birth Date `1990-03-07`, Birth Time `21:30`, Birth City & Country `Seoul, South Korea`** prefilled, `FIRST10` applied (₩12,160 → ₩1,375, −₩10,785; total ₩1,510 incl. VAT). Full Name / Gender stayed blank. Pay was never clicked; the test cart item was removed afterwards.
  - `https://truesolarsaju.github.io/wealth-test/`: entered `1988-11-02`, ticked “I don't know it”, chose `Tokyo, Japan` → all 6 paid Gumroad links carried `1988-11-02` / `Unknown` / `Tokyo, Japan`; the Payhip alternate link was unchanged.
  - Screenshots: `/workspace/downloads/saju-gumroad-prefill/` (`live-result-cta-prefilled-2026-12-21-140837.png`, `gumroad-product-page-loaded-2026-12-21-140858.png`, `gumroad-checkout-prefilled-fields-2026-12-21-140926.png`).
- Note: `main` had moved to `6dc2109` (ep13 Jensen Huang) while working; the commit was rebased onto it and the three repo checks re-run after the rebase (13 charts now, all OK).

## 3. Mismatches / Open questions / Improvements

- **Name / Gender are not collected by the calculators** — the brief listed "Name, Gender, Birth Date, Birth Time, Birth City", but the site only asks for birth date, birth time and birth city (never a name or gender). Prefill is wired for everything the visitor actually enters; `Full Name (for Report Cover)` and `Gender (Male / Female)` stay blank at checkout. If we want those two prefilled too, the calculator needs two optional inputs (“Name on report cover”, “Gender”); not added here because it adds friction to the free calculator and changes its form. The URL mechanism is already proven for all five fields.
- **Couple teaser has no city inputs** — couple CTAs get dates/times only (city left for checkout); main calculator data fills “your” block on non-couple-section couple links (with city).
- **Offer codes still live in the path** (`/FIRST10`, `/LAUNCH75`) — preserved by rebuilding from the full base href, so prices/UTMs are unchanged; when the Dec 31 offers retire, the prefill script needs no change (it parses whatever href is in the HTML).
- **URL length** — the exact Gumroad field names are long (a prefilled $9 link is ~330 chars); fine for browsers/servers, just noting.
- **`/charts/` pages** stay unprefilled (no inputs there); they link visitors to the homepage calculator, where prefill starts working.
