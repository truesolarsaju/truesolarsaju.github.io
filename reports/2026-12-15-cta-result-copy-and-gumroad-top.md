# 계산기 $9 CTA 문구 + Gumroad $9 설명 상단 정리 (2026-12-15)

근거: `saju-automation`의 `reports/2026-12-15-saju-conversion-audit.md`(Muse) 우선순위 1·2번. 오너 승인 후 실행.

## 1. Changes made

### A. 계산기 결과 화면 `$9` CTA (`index.html`, 1줄)
- `#secCta`(결과 화면 메인 오퍼 카드) 버튼 문구
  - before: `Get My 2027 Mini Report · $9`
  - after: `See What 2027 Does to You — $9`
- 그대로 둔 것: `data-gc="cta_click_mini_9"`, UTM `utm_source=calculator&utm_medium=cta&utm_campaign=2027_mini`, `target="_blank"`, 버튼 클래스·레이아웃.
- 손대지 않은 `$9` CTA 두 곳:
  - 첫 달 티저(`#secY27`): `See My Whole 2027 · Mini Report $9` — 이미 "내 2027 전체"로 결과 연결형.
  - 모바일 스티키 바: `2027 Mini Report · $9` — 375px에서 두 줄로 넘어가지 않게 짧은 문구 유지.
  - `wealth-test/index.html`도 그대로 — 이번 brief 범위 밖(다른 페이지, Payhip 미러 구조).

### B. Gumroad `$9` 상품 설명 상단 (상품 `haaiiu`, `/l/2027-saju-mini`)
- 설명 첫 문단 신규: `12-month timing forecast + 30-day action checklist · Personalized 10-page PDF emailed in about 10 minutes (max 24h).`
- 두 번째 문단 신규(무료 샘플 링크 상단 이동): `Want to see the writing quality before you buy?` + 링크 `Read the free 21-page sample of our full 12-month report →` → `https://truesolarsaju.gumroad.com/l/true-solar-saju-preview`
- 기존 맨 아래에 있던 샘플 안내 문단은 삭제(중복 방지). 나머지 본문(丁未 인트로, What you get, True Solar Time, How delivery works, 보장, AI 고지)은 문구·순서 그대로.
- Summary 필드는 원문 유지(아래 3번 참고).

## 2. Checks run
- `git push` → Pages build `ccae630` **built** (gh api `pages/builds/latest`, 02:52 UTC).
- 라이브 `https://truesolarsaju.github.io/` 실측: 1995-05-14 09:30 London으로 계산 실행 → 결과·티저·오퍼 카드 정상 렌더, CTA 텍스트 `See What 2027 Does to You — $9`, `data-gc=cta_click_mini_9`, UTM 3종 그대로.
- 375px 환산(버튼 내부 폭 267px) 문구 폭 **229px → 1줄**. 데스크톱도 1줄. `scrollWidth == clientWidth`(가로 오버플로 0).
- CORE 블록 SHA-256 `a06ae680…` — `index.html`과 `wealth-test/index.html` 동일(계산 엔진 무변경 확인, `node`가 이 환경에 없어 추출·해시로 대체 확인).
- Gumroad 라이브(`/l/2027-saju-mini`) 재로드 후 확인: 설명 첫 줄 = 산출물·속도 문구, 바로 다음 줄에 샘플 링크(href/target `_blank` 정상), 하단 중복 문단 없음. Summary는 원문.

## 3. Mismatches / Open questions
- **Summary를 잠시 바꿨다가 되돌림**: 새 설명 첫 줄과 거의 같은 문장이 되어 상품 페이지 최상단에 같은 말이 두 번 나왔다. Summary는 원문(丁未·월별 예측·10분 전달 설명) 유지.
- **커버 이미지 표기 불일치(이번에 고치지 않음)**: 상품 커버에 `8-10 PAGE PERSONALIZED PDF`, 설명·CLAUDE.md는 `10 pages`. 커버 이미지 재제작이 필요해 별건으로 남김.
- **Gumroad 결제화면 통화**: 한국 IP에서는 `₩11,982`로 표시된다(상품 가격 자체는 `$9`, 에디터 Amount 9 확인). 해외 구매자에게는 $9로 보인다.
- 라이브 첫 로드 때 브라우저 캐시로 옛 문구가 잠깐 보였다(캐시버스터 재로드에서 신 문구 확인). 배포 파일은 정상.
- 다음 후보(감사 보고서 3·4번, 오너 결정 대기): `$9` 제목에 Gift·시즌 키워드, 후기 인용 배치.
