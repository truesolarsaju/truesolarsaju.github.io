# 2026-12-17 Homepage `/charts/` link and chart disclosure in the body

## 1. What changed

| File | Change |
|---|---|
| `index.html` | Added one paragraph under the hero lede (`p.hero-feature`): **"New Explore Celebrity Charts — free Saju (BaZi) birth charts of Jung Kook, Zendaya, Taylor Swift and more →"**, with a link to `/charts/`. The existing small `couple-jump` link below the Calculate button stays. CORE block untouched. |
| `tools/build-charts.js` | The chart source / entertainment notice was moved out of `<footer>` into a body `<section class="card notice">` ("Chart source & disclaimer") just above the footer, for both the person pages and `/charts/index.html`. The attribution sentence ("Chart based on … Not affiliated with …") and the trust notice now sit in the same `<p>`. `TRUST` wording now includes "For entertainment and self-reflection only; not financial, medical, legal, or psychological advice." plus the code/AI-writing disclosure. |
| `charts/*` (9 HTML) | Rebuilt with `node tools/build-charts.js` from `tools/charts-data.json` (no data change; pillars identical). |

Notes:
- The CSS class was first named `hero-nav`; the `web_fetch` text extractor dropped the paragraph (its boilerplate filter skips class names containing `nav`). Renamed to `hero-feature` and confirmed `web_fetch` now outputs the line and the `/charts/` link.
- The notice was kept in one `<p>` inside the body section so crawler text extraction does not cut it with the footer.

## 2. Checks run

- `node tools/build-charts.js`: 8 person pages + `/charts/index.html` + sitemap rebuilt, all `expect` pillars matched.
- `python3 tools/verify-charts.py`: **OK — 8 charts × sxtwl + lunar_python, 0 mismatches**.
- `node tools/check-core.js origin/main`: **OK — CORE block sha256 `a06ae680…e58ab` byte-identical across `index.html`, `wealth-test/index.html`, `origin/main` index.html; 5,164/5,164 chart results identical; wealthRead deterministic over 1,032 charts**.
- Live (2026-12-17 10:30 KST, Pages build `built` at 10:28 KST):
  - Live HTML SHA-256 == local for `/`, `/charts/`, `/charts/jung-kook/`, `/charts/zendaya/`.
  - `web_fetch https://truesolarsaju.github.io/`: text output now contains `New Explore Celebrity Charts — free Saju (BaZi) birth charts of Jung Kook, Zendaya, Taylor Swift and more →`, and `links` contains `https://truesolarsaju.github.io/charts/`.
  - `web_fetch https://truesolarsaju.github.io/charts/jung-kook/`: outputs "## Chart source & disclaimer" with the full notice including "For entertainment and self-reflection only; not financial, medical, legal, or psychological advice." in the body text (previously missing).
  - `web_fetch https://truesolarsaju.github.io/charts/`: outputs the same notice text in the body.
  - Browser (remote, 1920px): header "Celebrity Charts" link → click → lands on `/charts/`; chart page shows the notice card above the footer; `scrollWidth - innerWidth = -15` (no horizontal overflow).
- All 9 chart pages on live contain `class="card notice"` and the entertainment notice once each.

## 3. Mismatches / Open questions / Improvements

- Homepage footer trust notice (`index.html` line ~1175) and `/wealth-test/` footer notice still sit in `<footer>` and are also dropped by `web_fetch` text extraction. Out of scope for this task; if crawler-visible disclaimers are wanted on those pages too, move them into a body section the same way.
- The footer now keeps only the brand mark and the GoatCounter note; the source/attribution/image-credit lines live in the body notice card.
- No local browser screenshot at 375 px (local Playwright failed to launch due to missing `libnspr4.so`); live remote browser at 1920 px and CSS-only layout checked; mobile styles reuse existing `.card` / 12.5px text and wrap naturally.
