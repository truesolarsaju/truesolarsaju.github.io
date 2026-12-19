# 2026-12-19 Celebrity match card — phase 2 (`#tools` card · calculator result · share image)

Commits: `552ef35` — `celebrity match card: CELEB_MATCH engine (10 /charts/ people), result card + share image + UTM/GoatCounter, #tools hub card, $1 2027 CTA`; `e920094` — `match card: read pool size for the 'current N verified celebrity chart files' line from CELEB_MATCH`. GitHub Pages build of `e920094` = **built** (2026-12-19 03:37 UTC). Repo: `truesolarsaju/truesolarsaju.github.io` `main` (source report: `truesolarsaju/saju-automation` `reports/2026-12-19-celebrity-match-card.md`).

## 1. What changed

| Area | Change |
|---|---|
| Match engine — `MATCH` script block in `index.html` | New global `CELEB_MATCH` (pure data + functions, no DOM, deterministic). Pool = the same 10 people as `/charts/` (`tools/charts-data.json`): slug · name · pillars (year·month·day, hour only where the birth time is public: Timothée Chalamet 辛亥, Zendaya 丙申) · keyChars. Score = Day Master relation **22** (same stem 100% · same element 72% · generating 40% · else 10%) + Five-Element distribution cosine **20** + Ten-God profile cosine **18** (stems + branch main-qi, 10 categories) + key chars **5** each (max 2) + key-star category **3** each (max 3) + same dominant element **4** + exact pillar stem/branch **4** (same trine 0.45, six-harmony 0.35) + hour pillar **2** (only when both charts have a known hour) + shared stem/branch in another position **1** (max 3 each) + same day branch **3** (same trine 0.30). **No balancing quota** — per the owner's mid-task steering, the closest pattern wins on its merits. Shown "Pattern match %" = `clamp(60 + (score − 30) × 0.85, 62…98)`, display only. |
| Result card `#secMatch` | Placed right after the Day Master card (mobile result order: Day Master → **Match** → launch offer → 2027 teaser → TST → pillars → elements → CTA). Two gold Day Master seals `You 乙 ≈ 甲 Them`, verdict line **"Your chart pattern matches [Name] — [one-line pattern trait]."**, pattern title (e.g. *The Tree Under Pressure*), pattern-match meter, up to 4 "why" chips (Same Day Master · Shares their 戊 Wu Earth stem · Also carries the Seven Killings 七殺 star · Wood-dominant chart, like theirs · Same day branch …), **⤓ Save match card / ↗ Share match**, link to `/charts/{slug}/` (`data-gc="cta_click_match_chart"`), `$1` 2027 Mini Report CTA (`FIRST10`, ends Dec 31, `utm_source=calculator&utm_medium=match_card&utm_campaign=first10`, `data-gc="cta_click_mini_1_match"`), the honest pool line **"Matched against our current 10 verified celebrity chart files — new charts are added every week."** (number interpolated from `CELEB_MATCH.people.length`), and the disclaimer **"Entertainment and pattern comparison only, from public birth charts. Not affiliated with, endorsed by, or a prediction about the person named."** |
| Share image (canvas) | New `drawMatchCard()` 1080×1350 (same frame/fonts/colours as the existing Day Master share card): gold header, both Day Master hanja seals with `≈`, celebrity name (auto-fit), pattern title, verdict sentence, up to 3 reasons, the user's four pillars (hour cell shows a dashed `?` when time is unknown), the pool line + disclaimer, footer "Find your match → truesolarsaju.github.io". **No celebrity photos** — typography + hanja only. Download name `saju-match-{slug}.jpg`. Time-unknown charts and full charts both render. |
| Share link · UTM · GoatCounter | Share URL `https://truesolarsaju.github.io/?utm_source=share&utm_medium=match_card&utm_campaign=celebrity_match&utm_content={slug}` (incoming visits are recorded by the existing `source:medium` → `share:match_card` event + `utm_campaign=celebrity_match`). Events: `match_card_view` (first reveal of results), `match_card_save` (save image), `cta_click_match_share` (share button), `cta_click_match_chart` (`data-gc` on the chart link), `cta_click_mini_1_match` (`data-gc` on the offer). Share rate for the 2-week test: (`match_card_save` + `cta_click_match_share`) ÷ calculator page views; or ÷ `match_card_view` for share-of-matched-users. |
| `#tools` Free Tools hub | New full-width featured card **Celebrity Match Card** at the top of the 2-column grid (icon `≈`, eyebrow "New · free with your reading", "SHARE CARD" pill, 1-line description, example preview `乙 ≈ 壬` + "Your chart pattern matches Timothée Chalamet — …", CTA "Find my match ↓" → `#calculator`). Couple Compatibility + Wealth Archetype stay 2-up; Celebrity Saju Charts stays full width. Lede: "Three free readings" → "Four free readings". |
| Docs / tests | `tools/test-match.js` added (pool sync against `charts-data.json` · determinism · distribution on the 5,164 check-core grid and a 20,000-chart random population sample · time-unknown path). `CLAUDE.md`: GoatCounter event list updated (incl. earlier `cta_click_mini_1_*` names) and a new bullet for the `MATCH` block / pool sync / `test-match.js`. Untouched: `CORE` block, couple teaser, pricing, trust tabs, `/charts/` pages, `wealth-test/`. |

## 2. Checks run

- `node tools/check-core.js` — **OK**: CORE sha256 `a06ae680…e58ab` unchanged; byte-identical in `index.html` and `wealth-test/index.html`; 5,164/5,164 chart results identical; `wealthRead` deterministic over 1,032 charts.
- `python3 tools/verify-charts.py` — **OK**: 10 charts × sxtwl + lunar_python, 0 mismatches.
- `node tools/test-match.js` — **OK**: pool 10/10 in sync with `tools/charts-data.json` (pillars · names · keyChars · `/charts/{slug}/` page exists); deterministic over 500 repeated calls; population spread 6.2%–14.6% per celebrity, all 10 represented; unknown-time uses 3 pillars.
- Self-match sanity: each of the 10 public birth charts run through the engine matches **itself** (10/10) — e.g. Timothée Chalamet → Timothée Chalamet (Same Day Master Ren Water 壬 · shares 戊 · shares 子 · Seven Killings), Taylor Swift → Taylor Swift, Cristiano Ronaldo → Cristiano Ronaldo.
- Local + live Playwright (**1440×900 DPR 1** and **375×812 DPR 2**), 0 horizontal overflow pre-calc & post-calc, **0 console errors, 0 page errors, 0 HTTP ≥400** on both widths.
  - Sample chart (London 1995-05-14 09:30, Yi Wood 乙): "Your chart pattern matches **Elon Musk** — a tall tree that grows straight and does not bend to pressure." · 87% · chips: Both Wood Day Masters / Also carries the Seven Killings 七殺 star / Wood-dominant chart, like theirs · link `/charts/elon-musk/` · offer `…/2027-saju-mini/FIRST10?utm_source=calculator&utm_medium=match_card&utm_campaign=first10` (`cta_click_mini_1_match`).
  - Time-unknown flow (ATEEZ San's public birth date 1999-07-10, Seoul, "I don't know my birth time"): matches **ATEEZ San** (Same Day Master Gui Water 癸 · Shares their 辛 Xin Metal stem · Indirect Resource 偏印 · Earth-dominant), 98%, canvas hour cells show dashed `?`.
  - Events captured on click: `[match_card_view, calc_done, match_card_save, cta_click_match_share]`; share toast shows `https://truesolarsaju.github.io/?utm_source=share&utm_medium=match_card&utm_campaign=celebrity_match&utm_content=elon-musk`; download `saju-match-elon-musk.jpg`; `data-gc` list includes `cta_click_match_chart`, `cta_click_mini_1_match` alongside the existing names.
- **Live** `https://truesolarsaju.github.io/` (Pages build of `e920094` = built), same checks at 1440×900 and 375×812: `#secMatch` present, hub `a.tool-match[href="#calculator"]`, pool line reads "Matched against our current 10 verified celebrity chart files — new charts are added every week.", offer URL + `cta_click_mini_1_match`, `cta_click_match_chart`, download + toast verified, overflow 0, 0 errors.

### Match distribution (honest similarity, no balancing)

| Celebrity | 5,164 check-core grid | 20,000 random population sample |
|---|---:|---:|
| Timothée Chalamet | 30.0% | 14.6% |
| ATEEZ San | 1.8% | 7.2% |
| Jung Kook | 9.1% | 10.9% |
| Zendaya | 8.8% | 10.3% |
| Kai Cenat | 9.9% | 6.2% |
| Taylor Swift | 12.0% | 10.0% |
| Sam Altman | 0.7% | 9.8% |
| Elon Musk | 14.8% | 9.3% |
| Elizabeth Holmes | 7.7% | 11.5% |
| Cristiano Ronaldo | 5.2% | 10.3% |

- Population sample = 20,000 charts, fixed seed, years 1900–2099, all 24 hours, 43 cities with the calculator's DST rule, 25% time-unknown: **6.2%–14.6%** per celebrity. Winning raw score: p10 47.4 · median 59.1 · p90 74.4; shown match %: p10 75 · median 85.
- The 5,164 check-core grid is **not a representative pool**: its 10 fixed dates cover only a subset of day pillars (庚 0.7%, 己 2.9%, 甲 17.8%, 戊 17.1%) and its 6 fixed times put ~82% of charts in the 子/亥 hour branches, which is why same-pattern matches pile on Timothée (亥·子·辰 chart) there. Per the owner's steering ("사실이 그렇다면 몰려도 어쩔 수 없다"), no 10% quota, bias offset or z-score correction is applied — the distribution above is the honest outcome of the similarity score.

### Screenshots (verified with `read_file`)

`/workspace/downloads/saju-match-card/`
- Live: `live-1440-tools.png`, `live-1440-match.png`, `live-1440-match-card.jpg`, `live-375-tools.png`, `live-375-match.png`, `live-375-match-card.jpg` (plus `live-*-match-viewport.png`).
- Local (pre-push): `local-1440-tools.png`, `local-1440-match.png`, `local-1440-match-card.jpg`, `local-375-tools.png`, `local-375-match.png`, `local-375-match-card.jpg`, `local-375-match-unknown.png`, `local-375-match-card-unknown.jpg`.

## 3. Mismatches / Open questions / Improvements

- **Distribution vs. the original brief**: the brief asked for an even 10-way split verified on the 5,164 grid; the owner's mid-task steering overrode that — forced balance would match people to less similar celebrities. Left un-balanced; the 20,000-chart population sample (6.2–14.6%) is the number to judge the 2-week share test by, and the skewed 5,164 grid numbers are documented above rather than hidden.
- **Pool growth**: the pool line's count is read from `CELEB_MATCH.people.length` on the card and in the canvas, but the name/pillars/keyChars table `CELEBS` in the `MATCH` block is a copy of `tools/charts-data.json`; when a new chart is published, update `CELEBS` too and run `node tools/test-match.js` (it fails on any drift, and on a missing `/charts/{slug}/` page).
- **`CLAUDE.md` analytics list** had drifted earlier (missing `cta_click_mini_1_topstrip/nav/launch`); added those along with the match events.
- **Launch-offer price anchor**: the `$1` match CTA uses `<s>$9</s>` like the other launch CTAs (same Dec-31 retirement sweep as `#secLaunch` / pricing / nav).
- **"Pattern match %"** is a linear display mapping of the raw similarity score (62–98%), labelled "Pattern match" and covered by the entertainment disclaimer — not a statistical probability.
- Not in this brief: linking from `/charts/{slug}/` pages back to the match card, and an `og:` share preview per match (the shared link opens the calculator with UTM only, matching the existing Day Master share flow).
