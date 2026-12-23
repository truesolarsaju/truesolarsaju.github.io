# 2026-12-23 Lisa chart page (ep15) — /charts/lisa/

## 1. What changed

| File | Change |
|---|---|
| `tools/charts-data.json` | New first entry `lisa` (episode `ep15`, type `event`, keyword `Why She Lights Up`): born 1997-03-27, Buriram, Thailand (Satuek district, Buriram province; lon 103.1029, mer 105, dst `none`; birth time not public → hour `null`, shown `?`) → Year 丁丑 · Month 癸卯 · Day 戊辰 · Hour ?; highlight `day`, keyChars 戊 · 丙; section event 2026-12-25 = 丙午 year 庚子 month (SBS "My Genie Secretary" ep.16 Christmas Day episode with Lisa, shot in Las Vegas; teaser released 18–21 Dec 2026 — playful off camera, instant transformation onstage). `published` 2026-12-22 → 2026-12-23. |
| `charts/lisa/index.html`, `charts/lisa/og.png` | New page + share image from `node tools/build-charts.js --og` (CORE engine computed `? 戊辰 癸卯 丁丑`, DM 戊, event chart 丙午年 庚子月, TST 00:30/22:00 same three pillars). |
| `charts/index.html`, `charts/og.png`, other `charts/*/index.html`, `sitemap.xml` | Rebuilt by the same script: 15-chart list, sibling links, sitemap entry, share image. |
| `index.html` | Homepage match pool 14 → 15: `CELEBS` adds `lisa` (pillars 丁丑 癸卯 戊辰, keyChars 戊 · 丙, pattern `The Firelit Mountain`, trait "a quiet mountain that lights up the moment fire finds it"); chart chip `Lisa — Wu Earth` at the top of `/charts/` chips; "14 verified / 14 charts / See all 14 charts" copy → 15. |

## 2. Checks run

- `node tools/build-charts.js --og` → built 15 chart pages; lisa `? 戊辰 癸卯 丁丑 DM 戊 event 2026-12-25 = 丙午年 庚子月`; og images written; time-unknown check passed (the three pillars hold for every clock hour before 23:00, so `?` is the only honest hour).
- `python3 tools/verify-charts.py` → **OK** 15 charts × sxtwl + lunar_python, 0 mismatches (lisa page `? 戊辰 癸卯 丁丑`, solar 1997-03-27 00:30 / 22:00).
- `node tools/check-core.js` → **OK** CORE byte-identical, 5,164/5,164 identical results.
- `node tools/test-match.js` → **OK** pool 15/15 in sync; population sample spread 2.2%–11.5% per celebrity (Lisa 8.9%), all 15 represented; check-core grid Lisa 15.6%; deterministic.
- Live page `https://truesolarsaju.github.io/charts/lisa/` → HTTP 200 after push.

## 3. Mismatches / Open questions / Improvements

- Birth time is not public: three pillars only, hour shown as `?`. True Solar Time runs 7.6 min behind clock time (lon 103.1029 vs meridian 105), which affects only the hour pillar and is not read.
- The match pool is not balanced on purpose (owner rule: do not bend the distribution): Lisa (戊 Yang Earth, three Earth characters) is the closest pattern for 8.9% of the 20,000-chart random sample; no quota applied.
- No "zero Metal" claim on the page (丑 hides 辛 and the hour is unknown).
