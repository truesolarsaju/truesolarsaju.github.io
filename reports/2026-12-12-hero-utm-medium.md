# Hero value-proposition copy + GoatCounter utm_medium

Date: 2026-12-12 · Branch: `main` · Commits: `4243ba1`, `639527a`

## 1. Changes made

### `index.html` — first screen (Hero)
- Headline replaced with the agreed value proposition, no em dash:

  ```
  <h1>Korean Saju, calculated<br><em>from the sun, not the clock.</em></h1>
  <p class="lede">Your birthplace longitude and daylight saving, corrected before your chart is built.</p>
  <p class="lede no-signup">No sign-up. Your birth data is never stored on our servers.</p>
  ```
- `h1` font-size changed from `clamp(31px, 8.6vw, 56px)` to `clamp(22px, 7.7vw, 56px)` so the longer
  sentence still locks into two lines on mobile (measured: at 375px the first line is 314px and the
  italic line 330px inside a 339px box; at 31px the italic line overflowed to a third and fourth line).
- New `.lede.no-signup` rule (12px, muted, `text-wrap:balance`). The obvious class name `trust` was
  avoided because `p.trust` already exists further down the page (uppercase, dotted) and applied
  itself to the hero line.
- Privacy sentence kept, in its own small line, so nothing that the old lede carried is lost.
- `og:title` / `twitter:title` left as "Your True Solar Time & Day Master" (social cards only, not the
  first screen).

### `index.html` + `wealth-test/index.html` — GoatCounter `utm_medium`
- New inline script after the `gcEvent` helper on both pages. If `utm_medium` is in the query string it
  sends **one** event per load:

  ```js
  window.goatcounter.count({ path: 'threads:profile', title: 'threads:profile', event: true })
  ```
  Naming: `<utm_source>:<utm_medium>` (falls back to `utm_medium:<value>` when there is no source),
  sanitised to `[\w.:-]` and cut at 80 characters.
- `count.js` is loaded async, so the script polls for `window.goatcounter.count` every 200 ms for up to
  10 s and gives up quietly. No `no_onload` change, so the pageview is still sent exactly once.
- Regex parsing (no `URLSearchParams`) so nothing throws in old browsers; the whole thing is wrapped so a
  failure can never affect the calculator.
- Internal Gumroad links (`utm_source=calculator&utm_medium=cta...`) untouched.

## 2. Checks run (live, https://truesolarsaju.github.io)
URL used: `/?utm_source=threads&utm_medium=profile&utm_campaign=launch2026`

- 375×812: headline 2 lines (28.9px), form top at 322px, Calculate button visible in the first screen,
  no horizontal overflow, 0 console errors / page errors.
  Screenshot: `browser/live-375-fold.png`
- 1440×900: headline 2 lines (56px), form top at 455px, no overflow, 0 console errors.
  Screenshot: `browser/live-1440-fold.png`
- 320px and 768px also rendered: 2 lines each, no overflow.
- Calculator still works: example chart → true solar time `08:29`, shift `−61 min`, 4 pillars, 6 result
  cards, sticky bar on. Buttons intact: 3 × `$9` mini, 3 × `$19` full, 4 × `$24` couple, 1 × sample.
  Screenshot: `browser/live-375-result.png`
- GoatCounter network: `count?p=/&q=...` (pageview, once) plus
  `count?p=threads%3Aprofile&t=threads%3Aprofile&e=true` → HTTP 200. `calc_done` still fires; clicking a
  report button still sends `cta_click_full_19`.
- Control case, no UTM in the URL: only the `p=/` pageview, no event.
- `/wealth-test/?utm_source=x&utm_medium=post...`: pageview `p=/wealth-test/` plus event `x:post`, 200.

## 3. Mismatches / open questions
- Both automated checks ran with `b=153` (navigator.webdriver), which GoatCounter flags as a bot, so these
  test hits may not appear in the dashboard. Real visitors are counted normally.
- The dashboard shows the event under Pages with the name `threads:profile` (`utm_medium:post` when no
  source). If that reads badly next to real page paths later, prefixing all of them is a one-line change.
- The DST hint under the birth form ("Auto-detected from London's DST rule — untick …") still uses an em
  dash. It is pre-existing copy and was outside this task; worth a comma or full stop if the em dash
  policy is extended to the whole page.
- The `h1` no longer contains "True Solar Time"; the phrase stays in the title, description, eyebrow and
  the results section, so search snippets are unchanged.
