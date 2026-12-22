# 2026-12-22 Donald Trump chart page (ep14) — /charts/donald-trump/

## 1. What changed

| File | Change |
|---|---|
| `tools/charts-data.json` | New first entry `donald-trump` (episode `ep14`, type `event`, keyword `Fire Backs Him`): born 1946-06-14 10:54 EDT, Jamaica Hospital, Queens, New York City (lon −73.8164, mer −75, dst `us`; hospital birth record, Rodden AA; true solar time 09:59 = same 巳 hour) → Year 丙戌 · Month 甲午 · Day 己未 · Hour 己巳; highlight `day`, keyChars 丙 · 己; section event 2026-11-23 = 丙午 year 己亥 month (Nvidia reinstates Jensen Huang 12 days after he resigned; Trump on CNBC "I made the deal"; NVDA +31% that day; December: "the board did it. I didn't do it." — Nvidia's Senate answer does not name him). `published` 2026-12-21 → 2026-12-22. |
| `charts/donald-trump/index.html`, `charts/donald-trump/og.png` | New page + share image from `node tools/build-charts.js --og` (CORE engine computed 己巳 己未 甲午 丙戌, DM 己, event chart 丙午年 己亥月, TST 09:59). |
| `charts/index.html`, `charts/og.png`, other `charts/*/index.html`, `sitemap.xml` | Rebuilt by the same script: 14-chart list, sibling links, sitemap entry, share image. |
| `index.html` | Homepage match pool 13 → 14: `CELEBS` adds `donald-trump` (pillars 丙戌 甲午 己未 己巳, keyChars 丙 · 己, pattern `The Sunlit Garden`, trait "a garden soil that flourishes when the right fire backs it"); chart chip `Donald Trump — Ji Earth` at the top of `/charts/` chips; "13 verified / 13 charts / See all 13 charts" copy → 14. |

## 2. Checks run

- `node tools/build-charts.js --og` → built 14 chart pages; donald-trump `己巳 己未 甲午 丙戌 DM 己 event 2026-11-23 = 丙午年 己亥月 TST 09:59`; og images written.
- `python3 tools/verify-charts.py` → **OK** 14 charts × sxtwl + lunar_python, 0 mismatches (donald-trump page 己巳 己未 甲午 丙戌, solar 1946-06-14 09:58).
- `node tools/check-core.js` → **OK** CORE byte-identical, 5,164/5,164 identical results.
- `node tools/test-match.js` → **OK** pool 14/14 in sync; population sample spread 2.2%–14.3% per celebrity (Donald Trump 14.3%), all 14 represented; deterministic; check-core grid Donald Trump 7.4%.
- Live page `https://truesolarsaju.github.io/charts/donald-trump/` → HTTP 200 after push.

## 3. Mismatches / Open questions / Improvements

- The match pool is not balanced on purpose: Donald Trump (己 Yin Earth, 4 Earth characters, three Fire) is the closest pattern for 14.3% of the 20,000-chart random sample — the highest share in the pool but well under the 25% sanity cap; no balancing quota applied.
- The chart entry uses the China/New York clock birth time 10:54 EDT and the same 己巳 hour pillar at true solar time 09:59, so no hour-boundary ambiguity for the page.
- The "Your chart pattern matches …" sentence on the share card reads "a garden soil that flourishes when the right fire backs it" — tone is pattern-only, no verdict on the person.
