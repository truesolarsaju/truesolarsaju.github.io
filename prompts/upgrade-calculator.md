# Task: Upgrade `truesolarsaju.github.io` with Couple Compatibility Teaser & SEO FAQ

Read `CLAUDE.md` and `index.html` first.

## Goal
Make `index.html` more engaging ("dopamine + clear need") and better for Google search traffic, without breaking the existing single-person calculator or mobile (`375px`) layout.

## Deliverables (edit `index.html` or add clean modular JS/CSS)
1. **Free 2-Person Couple Compatibility Teaser ("Check Your Saju Chemistry")**:
   - Add a second tab or clearly separated section right below/beside the main calculator where a visitor can enter **two birth dates** (Person A & Person B, optional birth time).
   - Compute both Day Masters & Earthly Branches using the existing calculation logic in `index.html` and show an instant, fun, dopamine-sparking chemistry summary:
     - Element dynamic (e.g., Water feeds Wood, Fire clashes Metal, Same-element mirror)
     - Compatibility Archetype & 2–3 punchy sentences on their push-pull dynamic
     - Clear CTA button linking directly to the **$24 Couple Compatibility Saju Report (12–16 pages)** (`https://truesolarsaju.gumroad.com/l/couple-compatibility-saju`).
2. **SEO Guide & FAQ Section (at the bottom of `index.html`)**:
   - Add clean, expandable `<details>` FAQ + short educational guide covering high-intent queries:
     - *What is True Solar Time in Korean Saju?*
     - *Why do two people born 15 minutes apart have different Hour Pillars?*
     - *How does Saju differ from Western Astrology?*
     - *What is included in the 15–23 page Full Report & 21-page Free Sample?*
   - Include clean `FAQPage` JSON-LD schema in `<head>` matching the visible FAQ.
3. **Verification**:
   - Keep existing single-person calculation & all 3 Gumroad CTA links intact.
   - Verify `375px` mobile layout has zero horizontal overflow.
   - Commit to a branch or `main` and summarize what changed.
