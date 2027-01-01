# 모바일(375px) 첫 화면 · 결과 전환 흐름 개선 보고서 — 2027-01-01

대상: `index.html` (홈 계산기). 사주 엔진(CORE), MATCH 블록, `FIRST10` Gumroad URL, GoatCounter 기존 이벤트명, Gumroad prefill 로직은 건드리지 않았습니다.
브랜치: `claude/dreamy-ride-wayxkx` (배포 전)

---

## 1. 변경 요약

| 영역 | 변경 |
|---|---|
| 히어로 eyebrow | `Free 2027 Solar Check` → **`Free Korean Saju · 2027 Fire Goat starts Feb 4`** (375px에서 한 줄, 좁은 화면에서는 `·` 에서만 줄바꿈) |
| 모바일 첫 화면 (<640px) | 폼 제목 `Your birth data`와 `Free · instant…` 안내 줄을 숨기고(핵심 가치는 eyebrow가 전달), `No sign-up. Your birth data is never stored…` 줄은 히어로에서 **`Check My 2027` 버튼 바로 아래**(`.calc-safe`)로 이동. 데스크톱은 히어로에 그대로 유지 |
| 데스크톱 첫 화면 | 히어로 orbit 일러스트 520px → 280px (폼이 위로 올라와 1440×900에서 버튼이 fold 안에 들어옴) |
| 계산 직후 착지 위치 | 고정 nav 높이만큼 더 내려서 Day Master 카드 머리(인장·이름)가 nav 아래로 숨지 않게 수정 |
| Day Master 카드 | 이름 바로 아래에 **`Your 2027 · SPOTLIGHT YEAR — What it means ↓`** 칩(`#dm27`) 추가 → 탭하면 Pressure-or-Payoff 카드로 스크롤. 모바일에서는 본문을 3줄로 줄이고 `Read my full Day Master ▾`로 펼치기(특성 칩·전체 본문·`2027 · Red Goat Year` 박스는 펼쳤을 때 표시) |
| Pressure-or-Payoff 카드 | 순서 재배치: `2027 Fire Goat · starts Feb 4` → 스탬프(모바일 한 줄) → **한자 없는 영어 한 줄 설명** → `Saju term: an Output year` → 잠긴 월(peak / tricky) → **`$1` 오퍼 박스** → `Your 2027 at a glance`(Career/Money/Love) → 유명인 → 고지문 |
| `$1` 오퍼 박스 (`#poBuy`) | 어두운 배경 + 금색 테두리 박스 안에 위: `Launch price for our first 10 readers · code FIRST10 auto-applied · ends Jan 31` / 버튼: 기존 `Unlock My 2027 Report · $9 $1` (패딩 13→16px, 글자 14→16px, 그림자 강화) / 아래: `8–10-page PDF · all 12 months of your 2027 · emailed usually within 10 min (up to 24h)` |
| 스티키 바 | 착지 화면에서는 그대로 보이고, `$1` 오퍼 박스가 화면에 있을 때만 숨김 → 같은 화면에 `$1` 버튼이 두 개 겹치지 않음 (결제 클릭이 payoff 버튼으로 모여 `cta_click_mini_1_payoff`가 제대로 집계됨) |
| 만료된 문구 | `2027 Is Weeks Away. Read It for Your Chart.` → `The Fire Goat Year Starts Feb 4. Read It for Your Chart.` / 가격표 설명 `2027 is weeks away…` → `The Fire Goat year starts Feb 4 (立春). Read your 2027 month by month.` |
| GoatCounter (신규 2개, 기존 이름 변경 없음) | `payoff_cta_view` — `$1` 오퍼 박스가 60% 이상 보였을 때 페이지당 1회 (클릭률의 분모) / `payoff_jump` — `Your 2027` 칩 탭 |
| `CLAUDE.md` | eyebrow 고정 문구, 버튼 y 위치(≈563), 새 결과 흐름 규칙, 신규 이벤트 2개 반영 |

### 한자 줄이기 — 스탬프별 새 설명 문구
| 스탬프 | Before | After |
|---|---|---|
| SPOTLIGHT YEAR | Your 乙 Wood Day Master feeds 2027’s 丁 Fire — an Output (食傷) year of visible work. | 2027’s Fire Goat **pulls your work into view**: what your **Yi Wood** Day Master publishes, pitches or launches gets noticed. |
| WEALTH WINDOW | …channels 2027’s 丁 Fire — a Wealth (財) year of deals and pricing. | Your **Ren Water** Day Master can **turn 2027’s Fire Goat into money**: deals, pricing and offers move fast. |
| PRESSURE TEST | …forges your 庚 Metal Day Master — an Officer (官) year… | 2027’s Fire Goat **tests and forges** your **Xin Metal** Day Master: deadlines, standards and people in charge. |
| BACKING YEAR | …feeds your 戊 Earth Day Master — a Resource (印) year… | 2027’s Fire Goat **feeds and backs** your **Wu Earth** Day Master: mentors, credentials and support come easier. |
| RESET YEAR | …matches your 丙 Fire Day Master — a Companion (比劫) year… | 2027’s Fire Goat **is your own element**: for your **Bing Fire** Day Master, peers, partners and rivals shape the year. |

사주 용어는 그 아래 작은 회색 줄(`Saju term: an Output year`)로만 남겼습니다. 스탬프 판정(丁 대비 십성)과 잠긴 월 계산 로직은 그대로입니다.

---

## 2. Before / After 핵심 개선점 (Playwright 실측, 단위 px, 뷰포트 기준 y)

| 지표 | Before (origin/main) | After |
|---|---|---|
| 375×667 · `Check My 2027` 버튼 위치 | 602–654 | **510–563** |
| 375×620(인앱 브라우저 fold) · 버튼 | **하단이 잘림** (654 > 620) | 완전히 보임 + 아래 No sign-up 줄까지 보임 |
| 390×760 · 버튼 | 605–657 | 513–565 |
| 1440×900 · 버튼 | 904–956 (fold 밖) | **835–888** (fold 안) |
| 핵심 가치 문구 "Free Korean Saju · 2027 Fire Goat starts Feb 4" | 없음 | eyebrow 51–66 (375px 한 줄) |
| 계산 직후 첫 화면에 2027 판정 | 없음 (Day Master 에세이가 화면을 채움) | **`Your 2027 · SPOTLIGHT YEAR` 칩이 y≈180에 표시** |
| 계산 직후 payoff `$1` 버튼 위치 (375×667) | 1594 (fold 아래 927px, 화면 높이 2.4배) | **919 (fold 아래 252px)** |
| 칩 탭 후 | — | 스탬프 → 설명 → 잠긴 월 → `$1` 버튼이 한 화면 (버튼 하단 535 / 667) |
| Day Master 카드 높이 (모바일) | 810 | 429 (펼치면 872) |
| payoff 설명 속 한자 | 乙 · 丁 · 食傷 | **0자** (5개 스탬프 모두 확인) |
| `$1` 버튼 크기 | 패딩 13px · 글자 14px · 앞뒤 안내 없음 | 패딩 16px · 글자 16px · 위 오퍼 줄 + 아래 상품 사실 줄, 전용 박스 |
| `$1` 버튼이 보일 때 스티키 `$1` 바 | 동시에 표시 (CTA 2개 경쟁) | 숨김 (CTA 1개) |
| 가로 오버플로 (320/375/390/1440) | 0 | 0 |
| 콘솔 에러 | 0 | 0 |

Before/After 비교 이미지(세션 스크래치패드, 저장소에는 커밋하지 않음): `/tmp/claude-0/s/681400488370/scratchpad/mob/before-after-375.png`

---

## 3. 확인한 375px 이슈 (Before)

1. **`Check My 2027` 버튼이 인앱 fold에서 잘림.** Instagram/Facebook 인앱 브라우저는 상·하단 UI 때문에 보이는 높이가 약 600–620px인데, 버튼 하단이 654px였습니다.
2. **핵심 가치 문구 부재.** "Free Korean Saju"와 "2027 Fire Goat starts Feb 4"가 첫 화면 어디에도 없었습니다.
3. **버튼 위 불필요한 세로 공간(~70px).** 폼 제목 `Your birth data`와 두 줄짜리 `FREE · INSTANT TRUE SOLAR TIME…` 안내 줄.
4. **계산 후 2027 티저가 늦게 나옴.** 착지 화면이 Day Master 카드(810px: 특성 칩 4개 + 10줄 에세이)로 꽉 찼고, `$1` payoff 버튼은 특성 → 에세이 → 2027 박스 → 공유 → 스탬프 → 3개 행 → 유명인 → 잠긴 월을 모두 지나 **화면 높이 2.4배 아래**에 있었습니다. `calc_done`은 있는데 `cta_click_mini_1_payoff`가 0건인 가장 큰 원인으로 판단했습니다.
5. **한자 남발.** `Your 乙 Wood Day Master feeds 2027’s 丁 Fire — an Output (食傷) year…` — 영어권 릴스 유입자에게 해석 부담이 컸습니다.
6. **스탬프 2줄 줄바꿈.** 44px `SPOTLIGHT / YEAR`가 약 100px를 차지했습니다.
7. **CTA 경쟁/가림.** 착지 화면에서 스티키 바가 `2027 · Red Goat Year` 박스 문장을 덮었고, payoff 버튼이 보일 때도 스티키 `$1` 버튼이 함께 떠 있었습니다. 그래서 클릭이 `cta_click_mini_9`(스티키)로 흘러가 payoff 이벤트가 0으로 보였을 가능성이 있습니다.
8. **착지 스크롤이 nav에 가림.** 카드 상단 14px 오프셋이 42px 고정 nav보다 작아 카드 머리가 nav 밑에 숨었습니다.
9. **날짜 지난 문구.** 1월 1일 기준 `2027 Is Weeks Away`.
10. **`$1` 버튼 답답함.** 잠긴 월 박스와 고지문 사이에 좁은 패딩으로 끼어 있었고, 가격·코드·분량 같은 판단 근거가 버튼 주변에 없었습니다.

---

## 4. 사실 확인 (라이브 Gumroad, 2027-01-01 조회)

- 상품 `2027 Saju Mini Report (PDF)`: 정가 `price_cents 900`($9), 설명 "Personalized **8–10-page** PDF emailed in about 10 minutes (max 24h)", 속성 `Length: 8–10 Pages (Custom PDF)` → 사이트 표기 `8–10-page`와 일치합니다.
- `/l/2027-saju-mini/FIRST10` 할인: `fixed 800 cents`($9 → $1)로 적용되는 것을 확인했습니다. URL은 그대로 두었고, 계산 후 prefill 파라미터가 기존 utm 뒤에 붙는 것도 확인했습니다.
- 배송 문구 `usually within 10 min (up to 24h)`, 상품 라인업·가격은 CLAUDE.md와 같습니다.
- 丁未 = Red/Fire Goat. 상품명(`2027 Red Goat Year Mini Report`)은 유지하고, 히어로·카드에서만 사용자 요청대로 "Fire Goat"를 썼습니다. 2027 立春 = 2월 4일.

---

## 5. 실행한 검증

- **Playwright (로컬 `http.server`, GoatCounter·Gumroad는 스텁 처리)**
  - 375×667, 375×620, 390×760, 320×568, 1440×900
  - 첫 화면 위치, 가로 오버플로 0, 콘솔 에러 0
  - 계산 → 착지 위치, 칩 탭 → payoff 카드 스크롤
  - `Read my full Day Master` 펼치기/접기 (`aria-expanded`)
  - 스티키 바: 착지 화면 on, `$1` 박스 위 off
- **12개 가상 생년월일 × 3개 뷰포트로 5개 스탬프 전부 확인**
  - 칩 안 스탬프가 잘리지 않음, 카드 스탬프가 카드 폭 안에 들어감
  - 설명 속 한자 0, 칩과 카드 스탬프 일치
- **`$1` payoff 버튼 클릭 확인**
  - 팝업 URL이 `…/2027-saju-mini/FIRST10?utm_source=calculator&utm_medium=payoff_card&utm_campaign=first10` + prefill
  - GoatCounter 로그: `calc_done` → `payoff_jump` → `payoff_cta_view` → **`cta_click_mini_1_payoff`**
- **개인 데이터 기본값 노출 없음**
  - 로드 직후 국가·도시 빈칸, 결제 링크 prefill 없음
  - `Try Sample (Elena Vance)` 실행 후에도 결제 링크 prefill 없음
  - 생년월일·시간 칸은 기존 가상값(1995-05-14 09:30) 그대로
- **모름(시간 미상) 경로**: New York으로 정상 계산, 오버플로 0
- **`node tools/check-core.js origin/main` → exit 0**
  - CORE 블록 byte-identical (index ↔ wealth-test ↔ origin/main)
  - 5,164/5,164 차트 결과 동일
  - 레거시 도시·`dstActive` 동일

---

## 6. 남은 제안

1. **1주 뒤 퍼널 확인.** GoatCounter에서 `calc_done` → `payoff_cta_view` → `cta_click_mini_1_payoff` 비율을 보세요.
   - view/calc가 낮으면 → 모바일에서 payoff 카드를 Day Master 카드 **앞**으로 올리는 A/B를 권합니다 (착지 화면 안에 `$1` 버튼이 들어옴).
   - click/view가 낮으면 → 오퍼 문구나 가격을 손봐야 합니다.
2. **`FIRST10`은 Gumroad에서 `expires_at: null`입니다.** 사이트 문구는 "ends Jan 31"이지만 Gumroad 쪽에는 자동 종료가 설정돼 있지 않습니다.
   - Gumroad 대시보드에서 만료일과 "first 10" 수량 제한을 설정(확인)하거나, 2월 1일에 사이트의 `$1` 문구를 일괄 교체해야 합니다.
3. **2월 4일(立春) 이후 문구 전환.** `starts Feb 4` 표현(eyebrow, payoff 카드, #secCta 제목, 가격표)은 2월 5일부터 어색해집니다.
   - `2027 Fire Goat year is here` 같은 문구로 바꾸는 작업을 일정에 넣거나, 날짜 기준 자동 전환을 고려해 보세요.
4. **스티키 바 320px 줄바꿈 (기존 이슈).** `2027 Mini Report · $1`이 2줄로 접힙니다. 짧은 라벨(`2027 Report · $1`)을 권합니다.
5. **`/wealth-test/`에 같은 패턴 적용.** 결과 직후 한 줄 판정 + 전용 `$1` 오퍼 박스를 넣어 볼 만합니다. 이번에는 범위 밖이라 손대지 않았습니다.
6. **착지 화면 스탬프 살짝 가림.** 착지 화면 하단에서 payoff 스탬프 윗부분이 스티키 바와 살짝 겹칩니다. 스크롤을 유도하는 "엿보기" 효과로 의도했지만, 거슬리면 착지 오프셋을 조정할 수 있습니다.
