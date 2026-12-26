# 2026-12-26 Jake Paul chart page (ep18) — /charts/jake-paul/

## 1. What changed

| File | Change |
|---|---|
| `tools/charts-data.json` | New first entry `jake-paul` (episode `ep18`, type `event`, keyword `Why December Knocks Him Out`): born 1997-01-17, 12:49 (EST), Cleveland, Ohio, USA (lon -81.69, mer -75, dst `us`; Rodden AA birth record, clock 12:49 → TST 12:22 = same 午 hour) → Year 丙子 · Month 辛丑 · Day 己未 · Hour 庚午; highlight `day`, keyChars 己 · 子 · 午; section event 2026-12-24 = 丙午 year 庚子 month (Cédric Doumbé knocked Jake Paul out cold in round six at Coca-Cola Arena, Dubai; a year earlier, 2025-12-19, Anthony Joshua broke his jaw — both in the 子 month; born before 立春 1997-02-04, so his Saju year is the Fire Rat 丙子, not the Ox of the 1997 calendar year; 2026 year branch 午 clashes his birth-year branch 子, 子午冲). `published` 2026-12-25 → 2026-12-26. |
| `charts/jake-paul/index.html`, `charts/jake-paul/og.png` | New page + share image from `node tools/build-charts.js --og` (CORE engine computed `庚午 己未 辛丑 丙子`, DM 己, event chart 丙午年 庚子月, TST 12:22). |
| `charts/index.html`, `charts/og.png`, other `charts/*/index.html`, `sitemap.xml` | Rebuilt by the same script: 18-chart list, sibling links, sitemap entry, share image. |
| `index.html` | Homepage match pool 17 → 18: `CELEBS` adds `jake-paul` (pillars 丙子 辛丑 己未 庚午, keyChars 己 · 子 · 午, pattern `The Winter Garden`, trait "a garden soil whose birth sign comes back every December and clashes with the Fire Horse"); chart chip `Jake Paul — Ji Earth` at the top of `/charts/` chips; "17 verified / 17 charts / See all 17 charts" copy → 18. |

## 2. Checks run

- `node tools/build-charts.js --og` → built 18 chart pages; jake-paul `庚午 己未 辛丑 丙子 DM 己 event 2026-12-24 = 丙午年 庚子月 TST 12:22`; og images written.
- `python3 tools/verify-charts.py` → **OK** 18 charts × sxtwl + lunar_python, 0 mismatches.
- `node tools/check-core.js` → **OK** CORE byte-identical, 5,164/5,164 identical results.
- `node tools/test-match.js` → **OK** pool 18/18 in sync; population sample spread 1.9%–11.5% per celebrity (Jake Paul 7.6% of the 20,000-chart random sample), all 18 represented; deterministic.
- Live page `https://truesolarsaju.github.io/charts/jake-paul/` → HTTP 200 after push.

## 3. Mismatches / Open questions / Improvements

- Birth time is from a birth record (Astro-Databank Rodden AA, 12:49 p.m. EST; no US DST in January). Clock 12:49 → True Solar Time 12:22 (lon -81.69 vs meridian -75) → same 午 hour 庚午; robustness: longitude ignored → 庚午, DST wrongly applied (11:22) → 庚午. Hour boundaries on the TST grid: clock 11:27 = TST 11:00 (巳→午), clock 13:27 = TST 13:00 (午→未); the birth sits 38 min inside 午.
- Born before 立春 1997-02-04: Saju year is 丙子 (Fire Rat), not the Ox of the 1997 calendar year — confirmed with the engine at 1997-02-03 / 1997-02-04 KST.
- No "zero" claim is made on the page (visible Wood is 0, but 乙 is hidden in 未 and the hour branch 午 carries Fire).
- The match pool is not balanced on purpose (owner rule: do not bend the distribution): Jake Paul is the closest pattern for 7.6% of the 20,000-chart random sample; no quota applied.
