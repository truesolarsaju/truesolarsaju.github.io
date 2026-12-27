# 2026-12-27 LeBron James chart page (ep19) — /charts/lebron-james/

## 1. What changed

| File | Change |
|---|---|
| `tools/charts-data.json` | New first entry `lebron-james` (episode `ep19`, type `event`, keyword `The Monkey in His Children Seat`): born 1984-12-30, 16:04 (EST), Akron, Ohio, USA (lon -81.5004, mer -75, dst `us`; Rodden AA birth certificate copy, clock 16:04 EST → TST 15:38 = the same 申 hour 庚申; his 4:39 p.m. self-report → TST 16:13, same 申 hour) → Year 甲子 · Month 丙子 · Day 戊戌 · Hour 庚申; highlight `hour`, keyChars 申 · 庚 · 戊; section event 2026-12-25 at Crypto.com Arena, Los Angeles (76ers 126-104 Lakers — LeBron and Bronny became the first father and son to play against each other in an NBA game; hour pillar 庚申 = the children seat, its Monkey branch 申 is Bronny's 2004 甲申 birth-year branch; 2024-10-22 first father-son teammates). `published` 2026-12-26 → 2026-12-27. |
| `charts/lebron-james/index.html`, `charts/lebron-james/og.png` | New page + share image from `node tools/build-charts.js --og` (CORE engine computed `庚申 戊戌 丙子 甲子`, DM 戊, event chart 丙午年 庚子月, TST 15:38). |
| `charts/index.html`, `charts/og.png`, other `charts/*/index.html`, `sitemap.xml` | Rebuilt by the same script: 19-chart list, sibling links, sitemap entry, share image. |
| `index.html` | Homepage match pool 18 → 19: `CELEBS` adds `lebron-james` (pillars 甲子 丙子 戊戌 庚申, keyChars 申 · 庚 · 戊, pattern `The Mountain and the Monkey`, trait "a mountain whose hour pillar carries the Monkey of his son's birth year"); chart chip `LeBron James — Wu Earth` at the top of `/charts/` chips; "18 verified / 18 charts / See all 18 charts" copy → 19. |

## 2. Checks run

- `node tools/build-charts.js --og` → built 19 chart pages; lebron-james `庚申 戊戌 丙子 甲子 DM 戊 event 2026-12-25 = 丙午年 庚子月 TST 15:38`; og images written.
- `python3 tools/verify-charts.py` → **OK** 19 charts × sxtwl + lunar_python, 0 mismatches.
- `node tools/check-core.js` → **OK** CORE block byte-identical, 5,164/5,164 identical results.
- `node tools/test-match.js` → **OK** pool 19/19 in sync; population sample spread 1.3%–9.5% per celebrity (LeBron James 9.5% of the 20,000-chart random sample), all 19 represented; deterministic.
- Live page `https://truesolarsaju.github.io/charts/lebron-james/` → HTTP 200 after push (og.png 200).

## 3. Mismatches / Open questions / Improvements

- Birth time is from a birth certificate copy (Astro-Databank Rodden AA, 4:04 p.m. EST; US DST 1984 ended 28 October, so 30 December is EST). Clock 16:04 → True Solar Time 15:38 (lon -81.5004 vs meridian -75) → 申 hour 庚申; robustness: his own 4:39 p.m. → TST 16:13 → same 庚申; longitude ignored → 庚申; DST wrongly applied (17:04) → TST 16:38 → still 申 → 庚申. Hour boundaries on the TST grid: clock 15:27 = TST 15:00 (未→申), clock 17:27 = TST 17:00 (申→酉); the birth sits 37 min inside 申.
- Born 1984-12-30, after 大雪 1984-12-07 → 子 month 丙子; before 立春 1985-02-04 → year 甲子 (Wood Rat).
- No "zero" claim is made on the page (visible Wood 1 · Fire 1 · Earth 2 · Metal 2 · Water 2; with hidden stems Wood 1 · Fire 2 · Earth 4 · Metal 4 · Water 5).
- The 2026 丙午 year's own relations (子午冲 with his two 子, 丙 = Indirect Resource) are NOT narrated on the page as the episode's relation, because ep18 (2026-12-26) and ep15 (2026-12-23) already used those; the page leads with the hour pillar / children seat relation.
- The match pool is not balanced on purpose (owner rule: do not bend the distribution): LeBron James is the closest pattern for 9.5% of the 20,000-chart random sample; no quota applied.
