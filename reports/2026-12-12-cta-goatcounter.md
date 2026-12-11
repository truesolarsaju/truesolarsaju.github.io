# $9 주력화 · CTA 문구 정비 · GoatCounter 방문자 측정 (2026-12-12)

AI 감사(`reports/2026-12-11-full-business-audit.md`)의 #2·#3 권고와 종욱 님 확정 사항(A안: 정가 $19 통일)에 따라
공개 계산기 `index.html`의 전환 구조를 $9 중심으로 바꾸고, 쿠키 없는 방문 통계(GoatCounter)를 넣었습니다.
계산 엔진(`CORE` 블록, `compute()`)은 **한 글자도 수정하지 않았습니다**.

## 1. 변경 내용

### ① GoatCounter (계정은 저장소 밖, 사이트 코드만 커밋)
- 계정: `https://truesolarsaju.goatcounter.com` (사이트 코드 `truesolarsaju`, 이메일 `truesolarsaju@gmail.com`, 이메일 인증 완료, 대시보드는 비공개).
- `<head>`에 공식 스니펫(`data-goatcounter="https://truesolarsaju.goatcounter.com/count"`, `async src="//gc.zgo.at/count.js"`)을 넣었습니다. 쿠키를 쓰지 않고 개인정보를 저장하지 않습니다.
- 이벤트: `calc_done`(계산 완료), `couple_done`(궁합 결과 표시), `cta_click_mini_9` / `cta_click_full_19` / `cta_click_couple_24`(상품별 CTA 클릭), 그리고 무료 샘플 `cta_click_sample_21`.
  - 링크에는 `data-gc="이벤트명"`만 달고, `<head>`의 캡처 단계 클릭 리스너 하나가 `window.gcEvent()`로 보냅니다(`{path, title, event:true}`).
  - `window.gcEvent`는 `count.js`가 아직 도착하지 않았으면 조용히 아무것도 하지 않습니다(비동기 로드 대비).

### ② $9 주력 CTA
| 위치 | 이전 | 지금 |
|---|---|---|
| 결과 영역 CTA 카드(`#secCta`) | 제목이 "$19 Full Blueprint" 중심, 주 버튼 `$19`, 그 아래 `21-Page Sample` 버튼, 아래쪽에 $9/$24 카드 | 제목 **"2027 Is Weeks Away. Read It for Your Chart."**, 주 버튼 **`Get My 2027 Mini Report · $9`**, 그 아래 $19/$24 카드, 그 아래 "Inside the $19 Full Blueprint"(3가지 가치)와 접이식 "See all six parts" |
| 무료 21p 샘플 | `btn2` 보조 버튼($19 버튼과 같은 무게) | 카드 맨 아래 작은 텍스트 링크 "Not ready to buy? Read the free 21-page sample first →" |
| 모바일 하단 고정 바(`#stickyCta`) | `12-Month Report · $19`(주) + `$9 2027` + `$24 Couple` | **`2027 Mini Report · $9`(주)** + `$19 Full` + `$24 Couple` |
| 2027 티저(`#secY27`) | 이미 $9 주 버튼 | 그대로 두고 이벤트만 추가 |

### ③ 신뢰 저해 문구 정리
- `($19, regularly $49)`(FAQ 본문 + JSON-LD)와 `$19 (Reg. $49)`(CTA 카드) → `$19`만 표기. 정가는 $19로 통일.
- `Instant PDF delivery by email` → `personalized PDF emailed within 5–15 min (up to 24h)` (CTA 카드·2027 티저·커플 티저·커플 스트립 4곳).
- 히어로 `Nothing stored.` → `Your birth data is never stored on our servers.`, 커플 섹션 `nothing is stored` → `nothing you type is sent to a server`.
- "How this is calculated → Privacy"에 "Visits are counted with GoatCounter, which sets no cookies and keeps no personal data — only which page was opened, the country it came from, and which report button was pressed."를 덧붙여 방문 통계와 문구가 모순되지 않게 했습니다. (GoatCounter 설정에서 위치 수집이 켜져 있어 국가 단위만 저장되므로 그대로 문구에 밝혔습니다. 국가 통계가 필요 없으면 Settings → Collect location을 끄고 문구에서 "the country it came from,"만 빼면 됩니다.)
- 푸터에 운영자 소개 3줄(서울 1인 스튜디오 / PDF 발송 시간 / 문의 이메일 `truesolarsaju@gmail.com`, 하루 안에 답변)을 넣었습니다.

### ④ `CLAUDE.md`
- $19 상품 줄에서 `Reg. $49` 삭제.
- 분석 도구(GoatCounter 전용, 이벤트 이름, 쿠키 기반 트래커 금지)와 오퍼 순서($9 주력, 샘플은 텍스트 링크)를 규칙으로 적었습니다.

## 2. 실행한 검증

- **CORE 회귀**: 새 파일과 직전 커밋의 `index.html`에서 CORE 블록을 추출해 바이트 비교 → 동일. `compute()`에 같은 입력 400건(1900–2100년, 무작위 월·일·시각, 경도 −180~180, 표준경도 21종, DST on/off, seed 42)을 넣어 결과 JSON을 비교 → **불일치 0건**.
- **헤드리스(Chromium) 렌더링**: 320 / 360 / 375 / 414 / 768 / 1024 / 1280 / 1440 / 1920px에서 `scrollWidth == innerWidth`(가로 넘침 0), 모든 `details`를 펼친 상태 포함.
- **이벤트 발생**: 375px·1440px 모두에서 `count.js` 로드 확인, 실제 요청 확인 — `p=%2Findex.html`(페이지뷰), `p=calc_done&e=true`, `p=cta_click_mini_9&e=true`, `p=cta_click_full_19&e=true`, `p=cta_click_sample_21&e=true`, `p=couple_done&e=true`. (로컬 검증은 count.js가 localhost를 무시하므로 테스트에서만 `allow_local`을 켰고, 요청은 가로채 실제 계정에 기록되지 않게 했습니다. 배포 후 라이브에서 실제 1건을 확인합니다.)
- **콘솔/페이지 오류**: 375px·1440px 모두 0건. 실패한 요청 0건.
- **고정 바**: 계산 후 375px·1440px 모두 표시되고 주 버튼이 `2027 Mini Report · $9`임을 확인.
- **배포**: `main`에 푸시(`74dfc38`, 보고서 커밋 `a82d7c2`) → GitHub Pages `pages build and deployment` 성공(46s) → 라이브 `https://truesolarsaju.github.io/` HTML에 스니펫과 새 CTA 반영 확인(HTTP 200, 140,903 bytes, `Reg. $49` 0건).
- **라이브 종단 검증**: 실제 Chrome(Windows)으로 라이브 페이지를 열고 계산·CTA 클릭까지 하자 GoatCounter 대시보드에 `Pages 1 out of 1 visits` — `/` · "True Solar Saju Calculator" · Chrome · Windows · South Korea · Computer monitors 1건이 기록됐습니다. 계산 완료 시 `calc_done` 요청(`?p=calc_done&t=calc_done&e=true`)도 200으로 전송됐습니다.
  - 자동화 테스트(헤드리스 Chrome, curl)로 보낸 히트는 GoatCounter가 봇으로 분류해 통계에서 제외합니다(count.js가 `b:` 파라미터로 봇 신호를 보내고 서버가 걸러냅니다). 그래서 테스트 트래픽이 실제 방문 수를 오염시키지 않았습니다.
- **라이브 스크린샷**: 375px/1440px (히어로·결과·오퍼·전체) — 검증 산출물로 함께 보관.
- 참고: 이벤트는 GoatCounter의 Pages 표에 `calc_done` · `event` 표시로 함께 나옵니다. 라이브 검증 뒤 대시보드에서 `calc_done` 1건과 `/` 1건(합계 2 visits)을 눈으로 확인했습니다.

## 3. 남은 것 / 열린 질문

- 이벤트 이름 `cta_click_sample_21`은 요청 목록(3개 → 5개)에 없던 추가분입니다. 샘플 다운로더가 유일한 이메일 리스트라는 감사 지적 때문에 넣었습니다. 원치 않으면 `data-gc` 한 곳만 지우면 됩니다.
- Gumroad 상품 쪽의 `product:price:amount`(구조화 데이터 $49)와 자동 샘플 메일 본문의 `$49 → $29` 표기는 이 저장소 밖이라 이번에 고치지 않았습니다.
- GoatCounter 대시보드는 비공개입니다. 보시려면 `truesolarsaju@gmail.com`으로 로그인하시면 됩니다(비밀번호는 vault에 저장).
- 다음 개선 후보: 대시보드에서 1~2주 데이터가 쌓인 뒤 `calc_done` → `cta_click_mini_9` 전환율을 보고 CTA 문구를 조정, hero에 2027 훅을 넣는 D3 작업.
