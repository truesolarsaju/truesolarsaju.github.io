# Copy consistency: delivery time, trust notice, page counts (2026-12-12)

## What changed

### Delivery time (measured against the real pipeline)
The automated path is Gumroad → Make relay → GitHub Actions `Saju Report` → `run_order.py` → PDF → email. Recent successful runs completed 1m43s–3m55s end to end (runs of 2026-12-10 and 2026-12-11 on `truesolarsaju/saju-automation`), so "5–15 minutes" overstated the wait.

| Where | Before | After |
|---|---|---|
| 2027 teaser line | personalized PDF emailed `within 5–15 min` (up to 24h) | `usually within 10 min` (up to 24h) |
| $9 Mini CTA card | `within 5–15 min` (up to 24h) | `usually within 10 min` (up to 24h) |
| Couple teaser + couple strip (2 places) | `within 5–15 min` (up to 24h) | `usually within 10 min` (up to 24h) |
| Footer about block | "Most arrive within 5–15 minutes; allow up to 24 hours." | "Most arrive within 10 minutes; allow up to 24 hours." |
| `/wealth-test/` mini line | "Personalized PDFs are emailed within 5–15 min (up to 24h)." | "Personalized PDFs are usually emailed within 10 min (up to 24h)." |

24 hours stays as the outer bound, because a queued or failed GitHub Actions run can need a re-run.

### Trust notice (entertainment & AI-assisted)
- Footer of `/`: "For entertainment and reflection. A reading does not predict guaranteed events and is not medical, legal, financial or psychological advice."
- "How this is calculated" disclosure: "**Writing.** The charts and timings are computed in code; the written reading is drafted with AI writing tools under the studio's direction and reviewed before it is sent."
- `/wealth-test/` footer: same entertainment/not-advice line.
- Wording follows the Etsy listings ("HOW AI IS USED" / "WHAT THIS IS NOT") so the channels agree.

### Page counts
Already consistent before this pass: couple report 16 pages in the FAQ, the couple teaser, the couple strip and the sticky bar; full report 15–23 pages; mini 10 pages; free sample 21 pages. Verified against rendered PDFs: couple 16 pages (15 in one QA run), full sample 21, mini 10. No page-count edit was needed on the site; the mismatch was on Gumroad (`12–16 page`), fixed there.

## Checks

- `CORE` block untouched: `git diff` shows changes only in body copy, the footer, and `CLAUDE.md`.
- No `Reg. $49` or "regularly $49" remains anywhere in the repository (removed earlier today in `74dfc38`); grep returns 0.
- `node` is not installed in the work environment, so `tools/check-core.js` could not run; the CORE block was compared by diff instead (no changes inside `<script>`).
- Live verification after deploy is recorded in the handoff report.

## Rules added to CLAUDE.md

Fixed public copy: delivery is `usually within 10 min (up to 24h)`; every page carries the entertainment/AI-writing notice; no unverified percentage claim (the retired "90% of apps get it wrong" line); no crossed-out or "Reg." price anchor.
