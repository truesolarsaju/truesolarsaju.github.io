# 2026-12-28 Hoshi (SEVENTEEN) chart page (ep20) — /charts/hoshi/

## 1. What changed

| File | Change |
|---|---|
| `tools/charts-data.json` | New first entry `hoshi` (episode `ep20`, type `event`, keyword `The Tiger With No Tiger`): born 1996-06-15, time `null`, Namyangju, Gyeonggi-do, South Korea (lon 127.2165, mer 135, dst `none`; no published birth time → Hour `?`; TST runs 31.1 min behind clock time, the three pillars hold for TST 00:00–22:59) → Year 丙子 · Month 甲午 · Day 癸未 · Hour null; highlight `month`, keyChars 午 · 甲 · 癸; section event 2026-12-25 (Seoul) — stage name means "tiger's gaze", 2021 Tiger Power, Sept 2026 right ACL tear during Army performance-team rehearsal (announced 09-12, surgery 09-18), 2026-11-30 medically discharged, 2026-12-25 single 'TTEOKBOKKI'; relation: month pillar 甲午 = Wood on the Horse (peak-of-fire month), 2026 丙午 year branch 午 doubles his month branch 午 (午午自刑); his three visible branches 子 · 午 · 未 carry no Tiger 寅. `published` 2026-12-27 → 2026-12-28. |
| `charts/hoshi/index.html`, `charts/hoshi/og.png` | New page + share image from `node tools/build-charts.js --og` (CORE engine computed `? 癸未 甲午 丙子`, DM 癸, event 2026-12-25 = 丙午年 庚子月). |
| `charts/index.html`, `charts/og.png`, other `charts/*/index.html`, `sitemap.xml` | Rebuilt by the same script: 20-chart list, sibling links, sitemap entry, share image. |
| `index.html` | Homepage match pool 19 → 20: `CELEBS` adds `hoshi` (pillars 丙子 甲午 癸未, keyChars 午 · 甲 · 癸, pattern `The Fuel on the Horse`); chart chip `Hoshi (SEVENTEEN) — Gui Water` at the top of `/charts/` chips; "19 verified / 19 charts / See all 19 charts" copy → 20. |
| `tools/test-match.js` | Grid sanity group for the skewed 5,164-check-core grid's 癸 Water share now `['hoshi','anya-taylor-joy','ateez-san']` (Hoshi is 癸 Water, 癸未 day; the random 20,000-chart population sample still holds every chart: Hoshi 8.1%, spread 1.3%–9.3%). |

## 2. Checks run

- `node tools/build-charts.js --og` → built 20 chart pages; hoshi `? 癸未 甲午 丙子 DM 癸 event 2026-12-25 = 丙午年 庚子月`; og images written (Playwright needed `LD_LIBRARY_PATH` to the bundled libs).
- `python3 tools/verify-charts.py` → **OK** 20 charts × sxtwl + lunar_python, 0 mismatches.
- `node tools/check-core.js` → **OK** CORE block byte-identical, 5,164/5,164 identical results.
- `node tools/test-match.js` → **OK** pool 20/20 in sync; population sample spread 1.3%–9.3% per celebrity (Hoshi 8.1%), all 20 represented; deterministic.
- Live page `https://truesolarsaju.github.io/charts/hoshi/` → checked after push.

## 3. Mismatches / Open questions / Improvements

- Birth time is not public (English/Korean Wikipedia, Wikidata Q21825470 give date and Namyangju only; the only time mention is an unofficial 2019 fan tweet "7–9 a.m." that is NOT adopted — and even if true it lands in 卯/辰, still no Tiger 寅). Hour column shows a single `?`; the page says three pillars only.
- True Solar Time correction (127.2165 E vs 135 E) = −31.1 min; no Korean DST in 1996. The build's unknown-hour check confirms 丙子 甲午 癸未 holds for every clock time 00:00–22:59 (at 23:31+ the day rule moves the day on purpose).
- Counts on the page are the six visible characters only (Wood 1 · Fire 2 · Earth 1 · Metal 0 · Water 2); no "zero Metal" claim is made in text because the hour is unknown.
- 午午自刑 is described as the year's branch doubling his month branch — no causal claim about the injury is made on the page.
- Match pool not balanced on purpose (owner rule: do not bend the distribution): Hoshi is the closest pattern for 8.1% of the 20,000-chart random sample.
