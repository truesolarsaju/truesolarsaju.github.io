# 2026-12-21 Country → City selector — mobile touch scroll fix

## 1. What changed

**Root cause (reproduced on a real touch gesture, not just programmatic scroll):** `createSearchCombo` attached
`li.addEventListener('pointerdown', function(e){ e.preventDefault(); pickOption(o); })` to every row. On a touchscreen,
`pointerdown` fires the instant the finger lands — before any movement — so the first touch inside the list immediately
selected the row under the finger, closed the dropdown and blurred the input (`pickOption` also calls `input.blur()`).
No drag could ever reach the scroll gesture; the `preventDefault()` on pointerdown was also the wrong pattern for touch.
Reproduced in Playwright Chromium 375×812 Android touch emulation with CDP `Input.dispatchTouchEvent`
(touchStart → 14 touchMove → touchEnd): before the fix a swipe on `#countryList` picked `Argentina` (input value became
`Argentina`, list closed, `scrollTop` stayed 0) and a swipe on `#wCountryList` picked `South Korea` (same).
The 2026-12-21-country-city-ux verification had only set/wheel-scrolled `scrollTop`, never sent a touch drag, so it did not
catch this. (The document-level outside-close already used `root.contains(e.target)` so touching inside the list never
closed it; no `blur` listener existed on the input; the sticky `.combo-more` hint already had `pointer-events: none`.)

| File | Change |
|---|---|
| `index.html` + `wealth-test/index.html` (CSS) | `.combo-list` adds `touch-action: pan-y; -webkit-overflow-scrolling: touch;` (keeps `overflow-y: auto; overscroll-behavior: contain; max-height: min(340px, 52vh)`). |
| Both pages (JS, shared `createSearchCombo`) | **Selection is on `click` only.** Row `pointerdown` now only records the start point; `pointercancel` resets the guard (the browser took the gesture over for scrolling); a `click` that drifted > 12px from the pointerdown point is ignored; keyboard/AT clicks with no pointerdown still pick. No `preventDefault()` anywhere inside the list. Tapping a row still selects and closes; outside tap/click still calls `commitAndClose()`; `×` and caret buttons are unchanged (their own `pointerdown` `preventDefault` keeps the input focused). |
| Both pages (JS, `layoutList` + listeners) | Measures `window.visualViewport` (`height`, `offsetTop`) when available instead of `window.innerHeight`, and while the list is open re-runs `layoutList` on window `resize` and `visualViewport` `resize` / `scroll` — an open list re-caps itself when a mobile soft keyboard or pinch-zoom changes the visible area. |
| `CLAUDE.md` | Birthplace selector rule records click-only selection, `touch-action: pan-y` / smooth touch scrolling, the visualViewport re-cap, and that touch scrolling must be tested with CDP touch events rather than `scrollTop` assignment. |

**Compatibility (unchanged):** the `createSearchCombo` widget block stays byte-identical between `index.html` and
`wealth-test/index.html` (verified); CORE engine untouched (`check-core.js main` identical); matching, blank default,
direct custom entry, prefill and the proof-section demo behave as before.

## 2. Checks run

- **New mobile touch suite** (`/workspace/tmp/mobile-scroll/test_mobile_scroll.py`, Playwright Chromium 375×812 Android
  touch emulation via CDP `Input.dispatchTouchEvent`, real swipe gestures) → **168 passed, 0 failed, 0 console/page errors**:
  - `#countryList`, `#cityList` (all 43 cities + Other), `#tsCountryList` (Live demo tab), `#wCountryList`, `#wCityList`:
    tap opens → computed `touch-action: pan-y`, `overflow-y: auto`, `overscroll-behavior-y: contain`; list overflows;
    swipe up → **list stays open, `scrollTop` > 0** (e.g. index country 220), input value and hidden select unchanged,
    zero option clicks; swipe down → `scrollTop` decreases; repeated swipes advance further; tapping a visible row →
    exactly one option click, list closes, hidden select and input set to that row.
  - `#tsCityList` (largest country list is 4 cities, so it does not overflow at 375×812): drag across rows picks nothing
    and keeps the list open; tap selects (`melbourne`). At a keyboard-sized 375×320 viewport it overflows and a touch swipe
    gives `scrollTop` > 0 while staying open.
  - Viewport shrink while a list is open (`Emulation.setDeviceMetricsOverride` to 320px + resize) → open list re-caps and
    fits the shrunk viewport.
  - Outside tap closes; `.combo-more` hint `pointer-events: none`; no horizontal overflow; no console/page errors.
  - Desktop 1440×900 mouse: `mousedown` alone does not pick or close; `click` picks and closes; wheel scrolls and keeps
    list open; Escape closes; typing `k` → `Kenya`, `South Korea`, ArrowDown+Enter picks South Korea; scrollbar drag keeps
    the list open and does not change the selection.
- **Existing Country → City selector suites** (`/workspace/tmp/geo2/test_full.py` → 318 passed; `test_extra.py` → 98
  passed, 0 failed): blank default, scrollable full list, prefix matching, direct custom entry, prefill, proof demo,
  regression vs `main`.
- `node tools/check-core.js main` → **OK**: CORE sha256 `b3f60987…34bc` byte-identical in `index.html`,
  `wealth-test/index.html` and `main`; 5,164/5,164 chart results identical; `wealthRead` deterministic.
- `node tools/test-match.js` → **OK**: 13 celebrities in sync, deterministic, population spread 2.3%–13.7%.
- `python3 tools/verify-charts.py` → **OK**: 13 charts × sxtwl + lunar_python, 0 mismatches.
- **Live site after Pages build** (commit `dbaa03c`; Playwright against `https://truesolarsaju.github.io/` and
  `/wealth-test/`, 375×812 Android touch + 1440×900 desktop) → **79/79 assertions passed, 0 console/page errors**:
  touch swipes scroll and keep the list open on `#countryList`, `#cityList`, `#tsCountryList`, `#wCountryList`,
  `#wCityList`; `#tsCityList` drag picks nothing and tap selects; desktop mousedown doesn't pick, click does; no
  horizontal overflow.

## 3. Mismatches / Open questions / Improvements

- The previous 2026-12-21-country-city-ux report's mobile scroll check relied on programmatic `scrollTop` / wheel on
  375px emulation, not a touch drag — the `pointerdown`-select bug slipped through. Verification now uses real CDP touch
  gestures; noted in `CLAUDE.md`.
- `#tsCityList` cannot overflow on a real portrait phone because the largest country list in `CITIES` has 4 cities
  (Australia / United States); scrollability is confirmed only under a keyboard-sized viewport. The Country lists
  (33 rows) and the all-cities list (44 rows) are the genuinely scrollable lists.
- A physical Android soft keyboard was emulated by shrinking the viewport, not on a device; the `visualViewport` re-cap
  is best-effort. If anything still feels off on the phone, knowing whether the list opens over the keyboard or resizes
  would help.
- `-webkit-overflow-scrolling: touch` is a no-op on modern Chrome/Android but kept for older iOS Safari.
- Test scripts live outside the repo (`/workspace/tmp/mobile-scroll/`: `mobile_lib.py`, `repro.py`, `test_mobile_scroll.py`,
  `live_verify.py`); the repo stays script-free.
