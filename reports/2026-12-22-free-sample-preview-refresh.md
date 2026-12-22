# 2026-12-22 Free sample 22-page refresh — trust previews, mini preview, 22-page copy

Commits: see `git log` for this file's commit (index.html + trust/*.webp + CLAUDE.md).

## 1. What changed

| File | Change |
|---|---|
| `trust/sample-cover.webp`, `sample-four-pillars.webp`, `sample-year-timing.webp`, `sample-monthly-roadmap.webp`, `sample-30-day-checklist.webp` | Re-rendered at 144 dpi from the new 22-page `saju-automation/samples/free-sample/True-Solar-Saju-Free-Sample.pdf` (pages 1, 2, 3, 13, 21 — same tabs as before), resized to 900×1274 WebP. Page 3 now shows the phase-2 2×6 month strip + legend (the old single-row strip is gone); page 21 now ends with the closing block. All still carry the SAMPLE watermark and the page number is `xx / 22`. |
| `trust/sample-operating-manual.webp` (new) | Page 22 — the shareable **MY SAJU OPERATING MANUAL** card (fictional sample chart: Avery Lin), 900×1274 WebP (64 KB). |
| `trust/sample-2027-mini-preview.webp` | Rebuilt from the new 10-page 2027 Mini sample (fictional `Maya Chen`, p.3): masthead + year pillar card + `2027 ONE-LINE VERDICT` sharp; the interaction list and the 2×6 month strip blurred; legend visible. 695×546 WebP (17.9 KB, was 695×514). |
| `index.html` | Copy `21-page` / `21 pages` / `Page N of 21` → `22-page` / `22 pages` / `Page N of 22` everywhere (FAQ JSON-LD + visible FAQ, 2 sample links, trust section, pv captions). `cta_click_sample_21` analytics event names unchanged. Added a 6th sample-pages tab **Operating Manual card** (`pvTab5` / `pvPanel5`, page 22 of 22) — the tab script is generic (`querySelectorAll('.pv-tab')`). Updated the `sample-2027-mini-preview.webp` img to 695×546 and its alt; refreshed the p.3 tab description (four quarters + 2×6 month strip + 10-year luck cycle + key rules) and the checklist page note. |
| `CLAUDE.md` | "Free 21-Page Sample Report" → "Free 22-Page Sample Report"; "free 21-page sample" → "free 22-page sample". Product page ranges unchanged (`8–10` / `15–23` / `12–16` all still contain the measured 10 / 22 / 16). |

## 2. Checks run

- `node tools/check-core.js` — OK: CORE sha256 `75e6cb6c…4907` byte-identical in `index.html` and `wealth-test/index.html`; 5,164/5,164 chart results identical; 1,870 cities · 244 countries · 311 timezones; IANA DST spot-checks 21; `wealthRead` deterministic over 1,032 charts.
- `node tools/test-match.js` — OK (pool sync, deterministic, distributions).
- Local Playwright (`python3 -m http.server`, 1440×900 + 375×812, `scratch/check_site_samples.py`): 6 sample tabs click through, every panel image loads at 900×1274, captions read `Page N of 22`; `#secCta` mini preview loads at 695×546 (attrs match); `scrollWidth - innerWidth = 0` at both widths; console/page errors 0. Screenshots in `downloads/free-sample-redesign-2026-12-22/site-verify/` (`desktop-trust-operating-manual-tab.png`, `desktop-trust-2027-at-a-glance-tab.png`, `mobile-trust-sample-tab.png`).
- Live check after Pages build: `index.html` contains `22-page` and `/trust/sample-operating-manual.webp` returns HTTP 200 image/webp.

## 3. Mismatches / Open questions / Improvements

- The free sample grew 21 → 22 pages (the phase-2 shareable card; the near-empty page 4 that phase 2's 23p figure included was removed in `saju-automation` `05d5ad4`). All `21-page` copy on this site now reads 22.
- Product page **ranges** were left as the fixed public copy (`8–10` / `15–23` / `12–16`); the measured 10 / 22 / 16 are inside them. Store listing descriptions (Gumroad/Payhip) are updated separately where they carried exact `21-page` / `9` / `23` counts.
- `cta_click_sample_21` event name intentionally kept (documented in CLAUDE.md name list) even though the sample is now 22 pages.
- The 6-tab row wraps to two lines at 1440px (and narrow widths) — same pill style as before.
