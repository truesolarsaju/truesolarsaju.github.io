# True Solar Saju Calculator (`truesolarsaju.github.io`)

This is the public GitHub Pages site for **True Solar Saju** (`https://truesolarsaju.github.io/`), a free Korean Saju (Four Pillars of Destiny) & True Solar Time calculator that funnels English-speaking visitors to Gumroad reports.

## Critical Rules
- **Public repository**: NEVER commit API keys, tokens, emails, or real personal birth dates/cities. Use neutral/fictional defaults (e.g., `1995-05-14 14:30 Seoul` or blank placeholders).
- **Preserve existing calculator accuracy**: Do NOT break the existing True Solar Time longitude adjustment, solar-term (절기) boundary math, or Day Master / Four Pillars calculation in `index.html`.
- **Consistent product lineup & page counts**:
  - Free 21-Page Sample Report (`https://truesolarsaju.gumroad.com/l/true-solar-saju-preview`)
  - Full Personalized Saju Strategy Report — **$19** (`15–23 pages`, Reg. `$49`, `https://truesolarsaju.gumroad.com/l/true-solar-saju`)
  - 2027 Red Goat Year Mini Report — **$9** (`10 pages`, `https://truesolarsaju.gumroad.com/l/2027-saju-mini`)
  - Couple Compatibility Saju Report — **$24** (`16 pages`, `https://truesolarsaju.gumroad.com/l/couple-compatibility-saju`)
- **Mobile-first**: Everything must render cleanly at `375px` width with zero horizontal overflow.

## Prompts
- `prompts/upgrade-calculator.md` — Add the dopamine-driven 2-person Couple Compatibility Teaser and SEO FAQ/Guide section.

## Handoff Report Rule (Required on Every Task)
When finishing any task, write a concise markdown report in `reports/YYYY-MM-DD-{short-topic}.md` (and commit it to your branch) covering:
1. **Changes made** (files, sections, behavior)
2. **Checks run** (375px/1440px, console errors, logic/link checks)
3. **Mismatches / Open questions / Improvements** (anything differing from `CLAUDE.md`, risks, or next improvements)
