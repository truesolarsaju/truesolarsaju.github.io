# 2026-12-19 Proof section — real reviews, AI disclosure table, live True Solar Time demo, free-sample pages

Commits: `84613d0` (section + images), `55d27f1` (mobile page descriptors in table labels), `d2e591e` (sample-link arrow stays on the line). Live Pages build `55d27f1` = `built`; live HTML (`https://truesolarsaju.github.io/`) confirmed to include the `d2e591e` sample link.

## 1. What changed

| File | Change |
|---|---|
| `index.html` | New **proof section** `<section class="card proof" id="trust">` inserted right after the `.sheet` block (calculator + results) and before `#couple`. Pre-calc it is the first section below the birth-data card; post-calc it follows the results/CTA block. Sections: heading **“Proof, in the open”** + honest lede; **01 · Verified reviews**; **02 · How the writing is made** — `Yes, AI writes it. The rules are human-made.` + comparison table; **03 · The correction, live** — True Solar Time demo; **04 · Inside the free 21-page sample** — tabbed page preview + Page notes toggle. CSS for `.proof*`, `.rv-*`, `.ai-*`, `.sub-k/.sub-h/.sub-p`, `.demo*`, `.dp-*`, `.pv-*` appended before `</style>`; a new IIFE script before `</body>` wires the demo, tabs, notes and idle prefetch. |
| `trust/sample-cover.webp`, `sample-four-pillars.webp`, `sample-year-timing.webp`, `sample-monthly-roadmap.webp`, `sample-30-day-checklist.webp` | Five preview images rendered at 144 dpi from `saju-automation/samples/free-sample/True-Solar-Saju-Free-Sample.pdf` (pages 1, 2, 3, 13, 21), resized to 900×1274 WebP (total ~417 KB). All carry the PDF's SAMPLE watermark. |

**Placement** — after `.sheet`, before `#couple` (`.wrap` order: `hero → sheet → trust → couple → method → faq → footer`). Pre-calc that is directly beneath the birth-data card; post-calc it sits under the results and CTA.

**Real-data replacements (Muse mockup → live)**

1. **Honest copy / reviews** — the “0 reviews” draft premise is gone (no “0 reviews” text on the page). New copy: *“We're a new one-person studio, so there are no walls of testimonials yet… two verified five-star reviews from Gumroad buyers…”*. Both reviews are verbatim, 5★:
   - Buyer #1 — “I was genuinely impressed by how detailed and accurate the reading was. I didn’t expect to receive this much information for such a reasonable price. The interpretation was clear, insightful, and surprisingly relevant to my personal situation. Everything was beautifully organized in a well-designed PDF that was easy to follow. Definitely worth it, and I’m very happy with my purchase!” — Verified Gumroad review
   - Buyer #2 — “Very good and informative” — Verified Gumroad review

   *Updated 2026-12-19:* Buyer #1 edited their Gumroad review after first posting (the 06:57 KST notification email carried the earlier wording “It was a better review than I expected…”). The quote above is the current text on the live product page (character-for-character), 5★; Buyer #2’s review is unchanged.

   Note under the cards: *“That is the full review history so far: two reviews on Gumroad, both five stars, both from buyers of the 2027 Mini Report. Both are quoted verbatim — only the quotation marks were added.”* No discount copy is tied to reviews (the section contains no prices/discounts at all).
2. **Correction formula** — the demo calls the page's own CORE `compute()` (plus `dstActive()` on the selected city's DST rule), so its numbers always equal the calculator. Default Seoul 1995-05-14 07:12 → **06:40, −32 min, longitude −32.1′**, clock hour pillar **庚辰 (辰 Dragon)** → true-solar hour pillar **己卯 (卯 Rabbit)**. The breakdown mirrors the result card (Clock / DST / Longitude / True solar) and the verdict mirrors the result wording (incl. the “stayed inside the same block” case).
3. **Real sample pages** — five tabs (Cover p.1, Four Pillars p.2, 2027 at a glance p.3, Monthly roadmap p.13, 30-day checklist p.21), each with page number, title, description and a hidden “Page notes” annotation toggled by the `Page notes` button. Link: `https://truesolarsaju.gumroad.com/l/true-solar-saju-preview?utm_source=calculator&utm_medium=trust&utm_campaign=sample` (`target=_blank rel=noopener`, `data-gc="cta_click_sample_21"`).
4. **Policy wording** — the existing notice (computed in code / AI writing tools under the studio's direction / entertainment and reflection only / not medical, legal, financial or psychological advice) is repeated in the AI block's note.
5. **AI disclosure block (owner update)** — heading exactly `Yes, AI writes it. The rules are human-made.`; body puts the human-made rules first (rules, prompt, structure, quality checks designed by a person → prose drafted inside them with AI writing tools, “we say so plainly”), explicitly says *“The difference is not how long a report is; it is what governs the text.”* Comparison table (3 columns: row label, `Uncontrolled AI report — 40–70 pages · no rules`, `True Solar Saju report — ~20 pages · human-designed control`; 3 rows: what governs the text / what you actually read / before it is sent to you). Mobile turns each row into a card, and the column label (`.ai-table td::before` from `data-col`) keeps the “40–70 pages” / “~20 pages” descriptors visible. No rule counts appear anywhere.

## 2. Checks run

- `node tools/check-core.js` — **OK**: CORE sha256 `a06ae680…e58ab` byte-identical in `index.html` and `wealth-test/index.html`; 5,164/5,164 chart results identical; `wealthRead` deterministic over 1,032 charts.
- `python3 tools/verify-charts.py` — **OK**: 10 charts × sxtwl + lunar_python, 0 mismatches.
- Local Playwright (repo served on 127.0.0.1:8765) at **1440×900 and 375×812**: pre- and post-calc `scrollWidth === innerWidth` (0 overflow), no console errors; demo default `06:40 / −32 min / LONGITUDE −32.1′`, 06:40 → same-block verdict, London 06:40 → 05:39 / −61 min / DST −60′; all 5 tabs show and images load (naturalWidth 900 after idle prefetch); keyboard ArrowRight changes tab; Page notes toggles; 7 result cards visible after Calculate.
- Live Playwright on `https://truesolarsaju.github.io/` after Pages `built`, at **1440×900 (DPR 1) and 375×812 (DPR 2)**: `scrollWidth === innerWidth` at 1440 and 375 pre-calc and post-calc (0 overflow); 0 console errors, 0 HTTP ≥400; heading `Proof, in the open`; `Yes, AI writes it. The rules are human-made.`; table headers `Uncontrolled AI report — 40–70 pages · no rules` / `True Solar Saju report — ~20 pages · human-designed control`; review quotes exact; demo 06:40 / −32 min / 庚辰→己卯; all 5 tabs render with images; sample link href + `data-gc="cta_click_sample_21"` exact; no “0 reviews” copy.
- Remote browser (`browser_navigate` → `browser_close`): live page snapshot shows the full section, table, demo values and sample tabs as expected.
- Live screenshots (in `/workspace/downloads/saju-trust-section/`):
  - `live-1440-01-top.png`, `live-1440-02-trust-full.png`, `live-1440-03-ai-table.png`, `live-1440-04-demo.png`, `live-1440-05-preview-tab0.png`, `live-1440-05-preview-tab1.png`, `live-1440-06-post-calc-trust.png`
  - `live-375-01-top.png`, `live-375-02-trust-full.png`, `live-375-03-ai-table.png`, `live-375-04-demo.png`, `live-375-05-preview-tab0.png`, `live-375-05-preview-tab1.png`, `live-375-06-post-calc-trust.png`, `live-375-07-preview-link-and-caption.png`

## 3. Mismatches / Open questions / Improvements

- **Muse mockup said “균시차(equation of time)”** — the live engine does NOT apply an equation of time: CORE `compute()` uses only the longitude difference × 4 min/deg + DST, and `tools/verify-charts.py` notes “(no equation of time)”. The demo follows the engine exactly (07:12 → 06:40, −32.1′); the copy says “4 minutes per degree — plus −60 minutes when daylight saving was in effect” and does not mention 균시차. If an equation of time is ever added to CORE, the demo picks it up automatically.
- **AI disclosure language** — the free-sample PDF text does not itself carry an AI/entertainment notice (checked PDF text: 0 hits for “artificial/entertainment”). The section therefore says *“we say so plainly”* here rather than “on every report”, and the note says the prose is “checked against the computed chart before it is sent” (matches `report_qc`, which holds a report when checks fail). Adding a disclosure line to the PDF template is a possible follow-up.
- **Page counts in the table** — “40–70 pages” vs “~20 pages” appear only as descriptors of the two categories (and the sub line states the difference is not length but what governs the text); “~20 pages” matches the Full report's 15–23 page range.
- **Analytics** — new sample link reuses existing event name `cta_click_sample_21` (utm_medium `trust`); no new event names added, so the CLAUDE.md “current names” list stays accurate.
- **Lazy loading** — non-visible tab images are prefetched on idle so tab switches are instant; total added page weight is ~417 KB of images.
- **No schema changes** — no review/AggregateRating structured data was added (reviews stay as visible page content only).
