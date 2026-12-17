# 2026-12-17 Celebrity chart pages (`/charts/`): template and first 8 pages

## 1. What was done

| File | Content |
|---|---|
| `tools/charts-data.json` (new) | Source data for the 8 people: public birth date, place, time if public, expected pillars, page copy (lede, core section, three-line summary), title keyword |
| `tools/build-charts.js` (new) | Generator. Builds the list page, the person pages and the sitemap block (`--og` also draws the share images). **Computes the pillars with the CORE engine from `index.html`** and stops if any pillar differs from `expect` |
| `tools/verify-charts.py` (new) | Cross-check. Reads the pillars actually printed on each built page (`data-pillars`) and compares them with **sxtwl** and **lunar_python** |
| `charts/index.html` (new) | List page: 8 cards (Day Master, keyword, pillars) plus a free-calculator CTA. CollectionPage + ItemList JSON-LD |
| `charts/{slug}/index.html` × 8 (new) | Person pages (structure below) |
| `charts/og.png`, `charts/{slug}/og.png` (new) | 1200×630 share images: name, Day Master, keyword, four pillars (hour shown as `?` when unknown) |
| `sitemap.xml` | `/charts/` plus the 8 person URLs (generated block between `<!-- charts:start/end -->`) |
| `index.html` | **One line only**: a link `☉ Celebrity birth charts: Jung Kook, Zendaya, Taylor Swift & more →` below the existing wealth-test link. CORE untouched |
| `CLAUDE.md` | Added the `/charts/` events (`chart_to_calc`, and `cta_click_mini_9` / `cta_click_full_19` with `charts · {slug}` in the title) and a rule: the pages are generated, so edit the data and rebuild instead of editing the HTML |

### Person page structure (one template, two branches)
1. **Summary and four-pillar table.** Columns Hour | Day | Month | Year. Each cell shows the Hanja character, yin/yang and element in English (e.g. `Yang Fire 火`), and the Ten God in English and Hanja (e.g. `Seven Killings · 七殺`).
   - The column behind the key relation is highlighted in gold, and the key character gets a gold outline.
   - Below the table: element count chips, then the Day Master with birth date and place.
   - **Unknown birth time:** the hour column shows a single merged `?` cell, and the page says nothing more about it.
2. **Core section**, chosen by `type`:
   - Event type: "Why This Chart Matches Their Turning Point". One real event, a date badge with that day's year and month pillars (e.g. `2023 · Dec · 癸卯年 · 甲子月`), and one relation.
   - Career type: "What Stands Out in This Chart". One career achievement, plus one key element or Ten God.
3. **The chart in three lines:** Day Master trait, key element or Ten God, and how the 2026 丙午 year meets the chart (no predictions).
4. **CTA.** Headline "Do the same characters show up in your chart?", then the gold button "Check My Chart Free — True Solar Calculator", then `$9` (highlighted) and `$19` cards. All carry UTM tags:
   - Calculator: `?utm_source=charts&utm_medium={slug}&utm_campaign=celebrity_charts`
   - Gumroad links: `utm_campaign=2027_mini` / `full_report`
5. **More charts:** cards for the other 7 people, plus a link to the full list.
6. **Footer notices:**
   - Source of the birth data (publicly reported birth date) and a note that the pillars come from the calculator's engine.
   - Not affiliated with the person.
   - The fixed trust notice from CLAUDE.md (entertainment, computed in code, AI writing tools, not professional advice).
   - Image credit ("chart graphics and share image by True Solar Saju, no photographs").
   - GoatCounter note.

### SEO
- `<title>` follows the requested format exactly, e.g.:
  - Event type: `Elon Musk Birth Chart (Saju / BaZi) — Twitter Takeover 2022 | True Solar Saju`
  - Career type: `Zendaya Birth Chart (Saju / BaZi) — Three Fire Officer Stars | True Solar Saju`
- Each page has a meta description, canonical URL, og:title / description / image (+ twitter card), Article JSON-LD and BreadcrumbList JSON-LD.
  - Article JSON-LD carries `about: Person (birthDate)` and `keywords`: birth chart / BaZi / Saju / Four Pillars.
- Internal links:
  - Calculator → `/charts/`.
  - Each person page → calculator, the list page and the other 7 people.
  - List page → all 8 people and the calculator.

## 2. Pillar checks

**Three independent engines**:
- `build-charts.js` uses the calculator's CORE engine: true solar time, 23:00 day boundary, solar terms.
- `verify-charts.py` uses sxtwl and lunar_python, fed the same true solar time.

| Page (source ep) | Birth date (place) | Hour · Day · Month · Year | Day Master | Type |
|---|---|---|---|---|
| jung-kook (ep6) | 1997-09-01 Busan | ? · 丙午 · 戊申 · 丁丑 | 丙 Fire | Event: enlistment Dec 2023 = 癸卯年 **甲子月**, 子午沖 |
| zendaya (ep7) | 1996-09-01 18:01 PDT Walnut Creek | **丙申** · 辛丑 · 丙申 · 丙子 | 辛 Metal | Career: two Emmys, 丙 Direct Officer ×3 |
| kai-cenat (ep8) | 2001-12-16 New York | ? · 癸丑 · 庚子 · 辛巳 | 癸 Water | Career: Twitch subscriber record, 子 Companion |
| taylor-swift (ep5) | 1989-12-13 West Reading | ? · 丁未 · 丙子 · 己巳 | 丁 Fire | Career: four Album of the Year wins, 己/未 Eating God |
| sam-altman (ep4) | 1985-04-22 Chicago | ? · 辛卯 · 庚辰 · 乙丑 | 辛 Metal | Event: Nov 2023 = **癸卯年**, 卯 doubled |
| elon-musk (ep3) | 1971-06-28 Pretoria | ? · 甲申 · 甲午 · 辛亥 | 甲 Wood | Event: Oct 2022 = **壬寅年**, 寅申沖 |
| elizabeth-holmes (ep2) | 1984-02-03 Washington, D.C. | ? · 丁卯 · 乙丑 · **癸亥** | 丁 Fire | Event: 2018 = **戊戌年**, 傷官見官 |
| cristiano-ronaldo (carousel) | 1985-02-05 Funchal | ? · 乙亥 · 戊寅 · 乙丑 | 乙 Wood | Career: international scoring record, 寅 Rob Wealth |

Results:
- `node tools/build-charts.js`: all 8 people match `expect`.
- **Unknown-time charts:** the three pillars hold for every clock time from 00:00 until true solar time reaches 23:00. The check is built into the build, so the `?` is the only open element.
- **Event dates:** the year and month pillars are the same at 01:00 and 22:00 on that day (no boundary days).
- `python3 tools/verify-charts.py`: `OK 8 charts x sxtwl + lunar_python, 0 mismatches`. Unknown-time charts were checked at 3 solar times (00:30, 12:00, 22:00); Zendaya was checked with her hour pillar.
- **Against the saju-automation scripts:** Musk, Altman, Swift, Jung Kook, Zendaya and Ronaldo match the fact-check logs (batch-01/02, `jung-kook-ep6.json`, the ep7 Zendaya report).
  - Holmes and Kai Cenat have no pillars stored in that repo, so they were computed fresh.
  - **Holmes** was born one day before 立春 1984, so her year is **癸亥, not 甲子**.
- **Zendaya:** the clock time 18:01 (PDT) is 16:53 true solar time, so the hour is **申 (丙申)**; the clock-time 酉 hour (丁酉) is not used.
- **Ten Gods:** every Ten God named in the text was checked by hand against the table the build computes (e.g. 甲–申 七殺, 丁–癸 七殺 / 亥 正官 / 戊 傷官, 辛–卯 偏財, 癸–子 比肩, 乙–寅 劫財).
- **Calculator regression:** `node tools/check-core.js origin/main` → CORE byte-identical, **5164/5164** identical, wealthRead deterministic.

### Browser checks (Playwright Chromium, local server, GoatCounter mocked)

| Check | 375px | 1440px |
|---|---|---|
| `/charts/` + 8 person pages: horizontal overflow | 0 | 0 |
| Console errors / 4xx responses (11 pages incl. `/` and `/wealth-test/`) | 0 / 0 | 0 / 0 |
| JSON-LD parses (Article + BreadcrumbList, CollectionPage) | ✅ | ✅ |
| Main page calculate button position | same as before | same |

Other checks:
- **Links:**
  - `/` → `/charts/` → `/charts/zendaya/` navigates.
  - The CTA calculator button reaches `/?utm_source=charts&utm_medium=taylor-swift&utm_campaign=celebrity_charts`.
  - Gumroad `/l/2027-saju-mini` and `/l/true-solar-saju` return 200.
- **Events:** clicking $9 / $19 records `cta_click_mini_9|charts · taylor-swift` and `cta_click_full_19|charts · taylor-swift`.
- `sitemap.xml` parses: 11 URLs.
- All 9 share images were checked by eye; fonts and the `?` cell render correctly.

## 3. Judgment calls
1. **Only seven people appear in ep1~ep8, so one page comes from outside the episodes.**
   - **ep1** ("15 Minutes Apart…") is a true solar time explainer with no celebrity.
   - **The Nicky Hilton version of ep7** was stopped before upload on 12-15 (4 channels: 0 scheduled, not published); the published ep7 is Zendaya.
   - The 8th page is **Cristiano Ronaldo**, whose carousel and fact-check data already exist in the repo (`carousels/samples/ronaldo-rat-vs-ox.json`, batch-02 fact-check log). Nicky Hilton was left out: she was never published, the event is gossip and not verifiable here, and her chart relation was rated weak in `reports/2026-12-15-nicky-vs-jungkook-diagnosis.md`.
2. **Type split.**
   - Event type for the four whose episodes were built on an event: Jung Kook, Altman, Musk, Holmes.
   - Career type for the other four: Swift, Zendaya, Kai Cenat, Ronaldo.
   - Zendaya uses her Emmys rather than an event, because 丙 ×3 explains a career better than one night.
3. **Event choices**, each a verifiable, neutral fact (no verdicts or accusations):
   - **Holmes:** the 2018 SEC charges, indictment and Theranos dissolution, described as filings and an announcement. The 2022 jury verdict was not used.
   - **Kai Cenat:** the November 2024 Mafiathon 2 Twitch subscriber record rather than the Dec 2026 Avengers livestream, because that livestream can't be verified from this environment.
4. **No photographs.** Celebrity photos raise licensing and personality-rights questions on a page with a sales CTA. Each page instead gets a generated chart image, and the credit line says so.
   - A licensed photo (e.g. the CC BY 4.0 Jung Kook photo in saju-automation) could be added later; that would mean adding a photo/credit field to the template.
5. **Birth data in a public repo.** CLAUDE.md forbids committing "real personal birth dates", which is about visitors' data. These pages publish public figures' publicly reported dates, which is the point of the request. The rule now written in CLAUDE.md is "public figures' public records only".
6. **Pages are generated, not hand-written HTML.** This keeps the pillars from drifting and makes adding a page from each new Short one data entry plus `node tools/build-charts.js --og`.
7. **No mobile sticky bar.** These are content pages, and the request asked for a CTA block. CLAUDE.md's "$9 is the primary CTA" rule was followed by highlighting the $9 card first in the CTA block. The free calculator is the large button because the request asked for it.
8. **Branch:** the previous wealth-test work was already merged into `main`, so `claude/dreamy-ride-wayxkx` was restarted from the latest `main` (`ee34a28`). Page counts follow the latest main (8–10p / 15–23p).

## 4. Opinions and suggestions
1. **Fill the next 8 from batch-02:** Trump (birth time public, 己巳 hour), Zuckerberg, Jensen Huang, Drake, Kendrick Lamar, Sydney Sweeney. Their fact-check logs already exist, so each is one data entry. "Ronaldo Rat vs Ox" and "Kendrick's two Saju years one week apart" are strong search angles.
2. **Make it routine:** whenever a Short is published, add its person to `charts-data.json` and link `truesolarsaju.github.io/charts/{slug}/` in the description and first comment. Once the external-link verification (one-time YouTube check) is done, those links become clickable.
3. **Verify Zendaya's birthplace:** Wikipedia gives Oakland, Astro-Databank gives Walnut Creek. The longitude difference is under a minute, so the 丙申 hour does not change; the page uses the repo's source (Walnut Creek, AA).
4. **Check Search Console:** once the pages are live, submit the sitemap and watch which of "{Name} birth chart / BaZi / Saju / Four Pillars" brings traffic, then decide which content to expand (luck cycles, two-person comparisons).
5. **Consider an FAQ block per page** (FAQPage schema, e.g. "What is {Name}'s Day Master?") for a better chance at rich search results.
6. **Cross-links:** a "See this person's chart" link from `/wealth-test/` (with the same Day Master as the visitor's result) would add internal links between the two.

## 5. Post-review note (2026-12-17, review pass before merge)
1. **Kai Cenat's event date was wrong.** The page had "Mafiathon 2 … February 2024". Mafiathon 2 ran **1–30 November 2024** (Kai passed Ironmouse's record on the night of **11 November 2024** and finished the month at about 728,000 subscribers; Forbes / Polygon 2024-11-12, BBC 2024-12-01). `tools/charts-data.json` now carries `section.date = 2024-11-11` and a corrected fact line, so the badge reads `2024 · 甲辰年` with the event month 乙亥 instead of 丙寅. The relation text (子 month, Companion) did not depend on the event date and is unchanged.
2. **Mobile ten-god line break.** On a 375px screen the Hanja pair in the pillar cells broke apart (偏 / 財). `.pillars .t` now uses `word-break:keep-all` and the two Hanja sit in a `nowrap` span, so the label wraps as "Indirect Wealth ·" / "偏財". Rebuilt with `node tools/build-charts.js`; `python3 tools/verify-charts.py` still reports 0 mismatches.
