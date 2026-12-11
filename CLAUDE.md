# True Solar Saju Calculator (`truesolarsaju.github.io`)

This is the public GitHub Pages site for **True Solar Saju** (`https://truesolarsaju.github.io/`), a free Korean Saju (Four Pillars of Destiny) & True Solar Time calculator that funnels English-speaking visitors to Gumroad reports.

## Critical Rules
- **Public repository**: NEVER commit API keys, tokens, emails, or real personal birth dates/cities. Use neutral/fictional defaults (e.g., `1995-05-14 14:30 Seoul` or blank placeholders).
- **Preserve existing calculator accuracy**: Do NOT break the existing True Solar Time longitude adjustment, solar-term (절기) boundary math, or Day Master / Four Pillars calculation in `index.html`.
- **Consistent product lineup & page counts**:
  - Free 21-Page Sample Report (`https://truesolarsaju.gumroad.com/l/true-solar-saju-preview`)
  - Full Personalized Saju Strategy Report — **$19** (`15–23 pages`, `https://truesolarsaju.gumroad.com/l/true-solar-saju`)
  - 2027 Red Goat Year Mini Report — **$9** (`10 pages`, `https://truesolarsaju.gumroad.com/l/2027-saju-mini`)
  - Couple Compatibility Saju Report — **$24** (`16 pages`, `https://truesolarsaju.gumroad.com/l/couple-compatibility-saju`)
- **Mobile-first**: Everything must render cleanly at `375px` width with zero horizontal overflow.
- **Analytics**: GoatCounter only (`https://truesolarsaju.goatcounter.com`, site code `truesolarsaju`), loaded from `<head>`; it is cookieless and stores no personal data. Report-button events are sent with `window.gcEvent('name')` and whole links are tagged with `data-gc="name"` (current names: `calc_done`, `couple_done`, `cta_click_mini_9`, `cta_click_full_19`, `cta_click_couple_24`, `cta_click_sample_21`). Do not add a cookie-based or third-party tracking script.
- **Offer order**: the `$9` 2027 Mini is the primary CTA (result area + mobile sticky bar); `$19` and `$24` sit beside it, and the free 21-page sample is always a secondary text link, never a large button.

## Prompts
- `prompts/upgrade-calculator.md` — Add the dopamine-driven 2-person Couple Compatibility Teaser and SEO FAQ/Guide section.

## Handoff Report Rule (Required on Every Task)
When finishing any task, write a concise markdown report in `reports/YYYY-MM-DD-{short-topic}.md` (and commit it to your branch) covering:
1. **Changes made** (files, sections, behavior)
2. **Checks run** (375px/1440px, console errors, logic/link checks)
3. **Mismatches / Open questions / Improvements** (anything differing from `CLAUDE.md`, risks, or next improvements)
