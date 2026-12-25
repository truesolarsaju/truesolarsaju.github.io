# 2026-12-25 Jimin (BTS) chart page (ep17) — /charts/jimin/

## 1. What changed

| File | Change |
|---|---|
| `tools/charts-data.json` | New first entry `jimin` (episode `ep17`, type `event`, keyword `Why Jimin Shares the Pot`): born 1995-10-13, Geumjeong District (Hoedong-dong), Busan, South Korea (lon 129.0756, mer 135, dst `none`; birth time not public → hour `null`, shown `?`) → Year 乙亥 · Month 丙戌 · Day 丁丑 · Hour ?; highlight `day`, keyChars 丁 · 丙; section event 2026-12-23 = 丙午 year 庚子 month (Big Hit Music: solo song "Like Crazy" passes 1.5 billion Spotify streams; second solo song after "Who"; BTS closed four nights at Singapore National Stadium on 22 December, Jakarta GBK Main Stadium 26/27/29 December). `published` 2026-12-24 → 2026-12-25. |
| `charts/jimin/index.html`, `charts/jimin/og.png` | New page + share image from `node tools/build-charts.js --og` (CORE engine computed `? 丁丑 丙戌 乙亥`, DM 丁, event chart 丙午年 庚子月, TST 00:30/22:00 same three pillars — the full-day sweep holds for TST 00:00–22:59). |
| `charts/index.html`, `charts/og.png`, other `charts/*/index.html`, `sitemap.xml` | Rebuilt by the same script: 17-chart list, sibling links, sitemap entry, share image. |
| `index.html` | Homepage match pool 16 → 17: `CELEBS` adds `jimin` (pillars 乙亥 丙戌 丁丑, keyChars 丁 · 丙, pattern `The Shared Flame`, trait "a steady candle that burns brighter beside other flames"); chart chip `Jimin (BTS) — Ding Fire` at the top of `/charts/` chips; "16 verified / 16 charts / See all 16 charts" copy → 17. |

## 2. Checks run

- `node tools/build-charts.js --og` → built 17 chart pages; jimin `? 丁丑 丙戌 乙亥 DM 丁 event 2026-12-23 = 丙午年 庚子月`; og images written; time-unknown check passed (the three pillars hold for every clock hour before 23:00, so `?` is the only honest hour).
- `python3 tools/verify-charts.py` → **OK** 17 charts × sxtwl + lunar_python, 0 mismatches (jimin page `? 丁丑 丙戌 乙亥`, solar 1995-10-13 00:30 / 22:00).
- `node tools/check-core.js` → **OK** CORE byte-identical, 5,164/5,164 identical results.
- `node tools/test-match.js` → **OK** pool 17/17 in sync; population sample spread 2.2%–11.2% per celebrity (Jimin 4.2% time-unknown sample shown), all 17 represented; deterministic.
- Live page `https://truesolarsaju.github.io/charts/jimin/` → HTTP 200 after push.

## 3. Mismatches / Open questions / Improvements

- Birth time is not public: three pillars only, hour shown as `?`. True Solar Time runs 23.7 min behind clock time (lon 129.0756 vs meridian 135), which affects only the hour pillar and is not read. Full-day TST sweep: TST 00:00–22:59 → 乙亥 丙戌 丁丑; TST 23:00–23:59 (clock 23:24–00:24) rolls the day pillar to 戊寅 under the site's 23:00 day rule — logged, not narrated. `build-charts.js` checks the three pillars for any clock time before 23:00 solar, which holds.
- No "zero" claim is made on the page (visible Metal is 0, but 辛 is hidden in 戌 and 丑, and the hour is unknown).
- The match pool is not balanced on purpose (owner rule: do not bend the distribution): Jimin (丁 Yin Fire on 丑, month stem 丙) is the closest pattern for 4.2% of the 20,000-chart random sample; no quota applied.
