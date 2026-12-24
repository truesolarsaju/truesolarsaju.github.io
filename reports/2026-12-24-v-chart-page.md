# 2026-12-24 V (BTS) chart page (ep16) — /charts/v/

## 1. What changed

| File | Change |
|---|---|
| `tools/charts-data.json` | New first entry `v` (episode `ep16`, type `event`, keyword `Why V Went Full Santa`): born 1995-12-30, Seo District (Bisan-dong), Daegu, South Korea (lon 128.6014, mer 135, dst `none`; birth time not public → hour `null`, shown `?`) → Year 乙亥 · Month 戊子 · Day 乙未 · Hour ?; highlight `day`, keyChars 乙 · 丙; section event 2026-12-22 = 丙午 year 庚子 month (BTS WORLD TOUR 'ARIRANG' Singapore finale, National Stadium — V in a full Santa suit, Jin and Jungkook as reindeer, the suit handed to a fan; he turns 31 on 30 December). `published` 2026-12-23 → 2026-12-24. |
| `charts/v/index.html`, `charts/v/og.png` | New page + share image from `node tools/build-charts.js --og` (CORE engine computed `? 乙未 戊子 乙亥`, DM 乙, event chart 丙午年 庚子月, TST 00:30/22:00 same three pillars — the full-day sweep holds for TST 00:00–22:59). |
| `charts/index.html`, `charts/og.png`, other `charts/*/index.html`, `sitemap.xml` | Rebuilt by the same script: 16-chart list, sibling links, sitemap entry, share image. |
| `index.html` | Homepage match pool 15 → 16: `CELEBS` adds `v` (pillars 乙亥 戊子 乙未, keyChars 乙 · 丙, pattern `The Vine in Firelight`, trait "a climbing vine that keeps growing upward and speaks out when fire finds it"); chart chip `V (BTS) — Yi Wood` at the top of `/charts/` chips; "15 verified / 15 charts / See all 15 charts" copy → 16. |

## 2. Checks run

- `node tools/build-charts.js --og` → built 16 chart pages; v `? 乙未 戊子 乙亥 DM 乙 event 2026-12-22 = 丙午年 庚子月`; og images written; time-unknown check passed (the three pillars hold for every clock hour before 23:00, so `?` is the only honest hour).
- `python3 tools/verify-charts.py` → **OK** 16 charts × sxtwl + lunar_python, 0 mismatches (v page `? 乙未 戊子 乙亥`, solar 1995-12-30 00:30 / 22:00).
- `node tools/check-core.js` → **OK** CORE byte-identical, 5,164/5,164 identical results.
- `node tools/test-match.js` → **OK** pool 16/16 in sync; population sample spread 2.2%–11.5% per celebrity (V 9.6%), all 16 represented; deterministic.
- Live page `https://truesolarsaju.github.io/charts/v/` → HTTP 200 after push.

## 3. Mismatches / Open questions / Improvements

- Birth time is not public: three pillars only, hour shown as `?`. True Solar Time runs 25.6 min behind clock time (lon 128.6014 vs meridian 135), which affects only the hour pillar and is not read. Full-day TST sweep: TST 00:00–22:59 → 乙亥 戊子 乙未; TST 23:00–23:59 (clock 23:26–00:25) rolls the day pillar to 丙申 under the site's 23:00 day rule — logged, not narrated. `build-charts.js` checks the three pillars for any clock time before 23:00 solar, which holds.
- No "zero Fire / zero Metal" claim on the page (未 hides 丁 Fire, and the hour is unknown).
- The match pool is not balanced on purpose (owner rule: do not bend the distribution): V (乙 Yin Wood on 未, with 亥 and 子 Water) is the closest pattern for 9.6% of the 20,000-chart random sample; no quota applied.
