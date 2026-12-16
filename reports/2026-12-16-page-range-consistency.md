# Page counts: fixed numbers → ranges (4-channel consistency)

## Changes made

Every fixed page count for the `$9` 2027 Mini and the `$24` Couple report was replaced with the ranges already used on Gumroad, so all four sales surfaces state the same spec.

- `index.html`
  - `2027 Mini: 10-page PDF` → `8–10-page PDF` (y27 teaser footnote)
  - `10-page English PDF · every month of 2027` → `8–10-page English PDF` (offers card)
  - `$9 for 10 pages` → `$9 for 8–10 pages` (visible FAQ + FAQPage JSON-LD)
  - `Couple Compatibility Saju Report ($24, 16 pages)` → `($24, 12–16 pages)` (visible FAQ + JSON-LD)
  - `aria-label="… $24, 16 page PDF"` → `12–16 page PDF`
  - `16p PDF · compare 2 charts` → `12–16p PDF · compare 2 charts`
  - `16-page English PDF · Both charts …` → `12–16-page English PDF` (couple teaser + couple strip)
- `wealth-test/index.html`: aria-label `16 page PDF` → `12–16 page PDF`, `16p PDF` → `12–16p PDF`, `10-page PDF` → `8–10-page PDF`
- `CLAUDE.md`: canonical lineup now lists `8–10 pages` ($9) and `12–16 pages` ($24) so future copy does not reintroduce the fixed numbers.
- `prompts/upgrade-calculator.md`: `(16 pages)` → `(12–16 pages)`.

Unchanged on purpose: `15–23 page` Full Report, `21-page Free Sample`, `15–23p` badges — those are already ranges or describe a real sample file.

## Checks run

- `grep -rniE "10[ -]?pages?|16[ -]?pages?|10p\b|16p\b"` over `*.html`/`*.md`/`*.js` (excluding `.git` and `reports/`): no fixed counts left.
- No change to the `CORE` script block, so `tools/check-core.js` parity is untouched.
- Live verification of the deployed pages after push.

## Mismatches / Open questions

- `reports/2026-12-10-site-audit.md` and `2026-12-12-copy-consistency.md` still record the old fixed numbers as historical findings; they are left as-is because they are dated records.
- Gumroad / Payhip / Etsy listings were checked separately on the same day; see the handoff report.
