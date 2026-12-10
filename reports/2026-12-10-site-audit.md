# Live Site Audit — https://truesolarsaju.github.io/ (2026-12-10)

이번 작업에서는 코드를 수정하지 않았습니다. 라이브 사이트를 헤드리스 Chromium(Playwright)으로 열고, 375×812(모바일·터치)와 1440×900(데스크톱)에서 사용자가 하듯 모든 버튼·폼·링크를 눌러 봤습니다. 확인 시점의 라이브 `index.html`은 저장소의 `index.html`과 바이트 단위로 같았습니다.
칭찬은 넣지 않았습니다. 아래는 문제점과 개선 우선순위입니다.

---

## 0. 결론 요약 (한 줄씩)

- **[치명] 데스크톱(Chrome/Edge)에서 계산 버튼을 누르면 결과가 아니라 Couple 섹션으로 화면이 이동합니다.** 결과 카드 5개가 모두 화면 위쪽으로 밀려 보이지 않습니다. 이 상태로는 데스크톱 전환이 거의 0이 됩니다.
- 모바일에서는 결과를 받은 뒤 첫 유료 버튼($19)까지 **약 2,200px(화면 약 2.7개)** 를 스크롤해야 합니다. 화면에 고정된 CTA도 없습니다.
- 사이트에 적힌 페이지 수가 Gumroad와 다릅니다. Mini는 사이트 "10p" / Gumroad "8–10", Couple은 사이트 "16p" / Gumroad "12–16"입니다.
- Gumroad 3개 상품 모두 **리뷰 0건**이고 **"No refunds allowed"** 입니다. 사이트에는 신뢰 근거(후기, 운영자 소개, 연락처, 정책 페이지)가 없습니다.
- SEO 기본 요소가 대부분 없습니다: canonical, og:image, twitter card, favicon이 없고 robots.txt와 sitemap.xml은 404입니다. 색인 가능한 페이지가 1개뿐이고, 처음 보이는 본문은 약 445단어입니다.

---

## 1. 첫 5초 인상 & 도파민/필요성

| # | 문제 | 근거 |
|---|---|---|
| 1-1 | **헤드라인이 용어 설명에 그칩니다.** "Your True Solar Time & Day Master"는 영어권 신규 방문자에게 무엇을 얻는지(성격, 2027년 운, 궁합) 알려 주지 않습니다. 개인적인 결과에 대한 약속(hook)이 없습니다. | 375px 첫 화면: `h1` + lede가 140–300px 영역을 차지 |
| 1-2 | **폼에 예시 값이 미리 채워져 있습니다(1995-05-14 09:30 London).** 사용자는 "내 것"을 입력하기 전에 남의 차트를 계산하게 되고, `Try Sample (Elena Vance)`도 **같은 값**을 다시 넣을 뿐이라 샘플 버튼이 의미가 없습니다. | sampleBtn 클릭 후 date/time/city = 기본값과 동일 |
| 1-3 | **결과 미리보기가 없습니다.** 첫 화면은 장식 SVG(78px)와 입력 폼뿐입니다. 어떤 결과(한자 기둥 카드, Day Master 인장)가 나오는지 보이지 않아 호기심이 생기지 않습니다. | `m375-fold.png` |
| 1-4 | **모바일 결과 순서가 '기술 → 감정' 순입니다.** 계산 후 가장 먼저 보이는 것은 True Solar Time 다이얼(13:29, −61 min)이고, 가장 감정적인 보상인 **Day Master 성격 해석은 약 1,100px 아래 3번째 카드**에 있습니다. | resTops(375): TST 912 → Pillars 1677 → DM 1992 → Elements 2757 → CTA 3119 |
| 1-5 | 결과를 **공유·저장할 방법이 없습니다**("My Day Master is The Vine" 카드, 이미지 저장, 링크 공유 없음). 바이럴 루프가 없고, 재방문할 이유도 없습니다. | 결과 영역에 share/save 요소 없음 |
| 1-6 | **2027 Red Goat 시의성이 첫 화면에 없습니다.** 오늘(2026-12-10)은 연말·신년 수요가 가장 큰 시점인데, 2027 언급은 결과 카드 안쪽에만 있습니다. | eyebrow/h1/lede에 2027 없음 |
| 1-7 | 인위적인 로딩 애니메이션이 1.35초(샘플은 0.95초) 걸립니다. 그 자체는 괜찮지만 **데스크톱에서는 로딩이 끝난 뒤 엉뚱한 위치에 착지합니다**(2-1 참고). 기대감을 만든 직후에 실망을 줍니다. | `startCalc` dur=1350ms |

## 2. 전환 흐름 (무료 → 유료/다음 행동)

| # | 문제 | 근거 |
|---|---|---|
| 2-1 | **[치명·데스크톱] 계산 후 결과가 화면 밖에 있습니다.** 1440px에서 Calculate를 누르면 scrollY가 723 → 980(로딩 카드) → **2378**로 이동합니다. 최종 화면에 보이는 섹션은 `Full report(하단 꼬리)`, `couple`, `Method`, `faq`뿐이고, TST·Pillars·Day Master·Elements는 **하나도 보이지 않습니다**. 원인 추정: `showResults(false)`가 스크롤하지 않는 상태에서 `.sheet.pre` → 2단 레이아웃으로 바뀌며 높이가 급변하고, Chromium의 scroll anchoring이 Couple 섹션에 고정됩니다. 사용자는 "결과가 안 나왔다"고 생각하거나 엉뚱하게 궁합 폼을 보게 됩니다. | `land-1440.png`. 모바일은 898(TST 카드)로 정상 착지 |
| 2-2 | **모바일에서 무료 결과와 결제 버튼 사이가 너무 멉니다.** 결과 착지점(898)에서 $19 버튼(약 3,550)까지 약 2,650px입니다. 중간에 CTA나 고정 바가 없습니다. 5,000px 넘게 이어지는 결과 화면에서 "다음 행동"이 한 번만 나옵니다. | docH 6272, ctaTop 3119, CTA 버튼은 카드 내부 약 440px 아래 |
| 2-3 | **CTA 카드 하나에 선택지가 너무 많습니다**: $19 버튼, 무료 샘플 링크, $9 Mini, $24 Couple, Part 01–06 목록, 신뢰 배지. 결정 피로가 생기고, 가장 싼 $0(샘플)으로 빠지기 쉽습니다. 샘플 다운로드 후 다시 유료로 돌아오는 경로(이메일 후속 등)는 사이트에서 확인할 수 없습니다. | `m-part1.png` |
| 2-4 | **계산한 데이터가 Gumroad로 넘어가지 않습니다.** 모든 링크가 고정 URL(UTM만 있음)이라, 결제 단계에서 생년월일·시간·도시를 다시 입력해야 합니다. 방금 계산한 차트를 '이어서' 산다는 느낌이 없습니다. | 5개 Gumroad 링크 모두 정적 href |
| 2-5 | **Couple 티저의 점수가 무조건 높게 나오는 인상을 줍니다**(샘플 74점, 임의 입력 90점 "The Fated Knot"). 점수 분포를 확인하지는 않았지만, 높은 점수만 나오면 오히려 $24 리포트를 살 동기("문제를 알고 싶다")가 약해집니다. 낮은 점수나 충돌 신호를 활용해 긴장을 주는 카피가 필요합니다. | cp: 74, cp2: 90 |
| 2-6 | **사이트 숫자와 Gumroad 숫자가 다릅니다.** Mini는 사이트 "10p PDF" / Gumroad "8–10 Pages", Couple은 사이트 "16-page" / Gumroad "12–16 page", Full은 사이트 "Instant PDF delivery" / Gumroad "within 5 minutes"입니다. 결제 직전에 "광고와 다르다"는 불신을 줍니다. | Gumroad 페이지 HTML 추출 |
| 2-7 | **Full Report의 가격 데이터가 $49입니다.** Gumroad에 보이는 가격은 $19지만 `price_cents: 4900`, JSON-LD `"price":49.0`입니다. 할인이 만료되거나 할인 코드 조건이 바뀌면 사이트의 "$19 (Reg. $49)"가 틀린 표기가 됩니다. 기간이나 근거 없는 "Reg. $49" 앵커는 신뢰를 깎고 허위 정가 논란 위험도 있습니다. | Gumroad JSON-LD |
| 2-8 | **광고 수익 경로가 없습니다.** 광고 슬롯도 이메일 수집도 없어서, 구매하지 않는 방문자 약 99%의 가치를 하나도 회수하지 못합니다. | 페이지 전체 |
| 2-9 | **분석 도구가 없습니다.** 페이지에 analytics 스크립트나 이벤트 추적이 없어 계산 → CTA 클릭 → 구매 퍼널을 측정할 수 없습니다(Gumroad UTM만 존재). 위 2-1 같은 버그도 데이터로 발견할 수 없습니다. | 외부 요청: 자체 페이지에서 서드파티 0건 |
| 2-10 | **FAQ 내용과 폼 동작이 모순됩니다.** FAQ에는 "생시는 필수가 아님(It is not required)"이라고 적혀 있지만, 시간을 비우고 Calculate를 누르면 `Please enter your birth date and time first.` 오류가 납니다. 생시를 모르는 사용자는 바로 이탈합니다. | misc 테스트: noTimeErr=true |

## 3. 모바일 375px · 데스크톱 UX/시각적 답답함

**확인된 정상 동작**(문제 아님, 회귀 방지용 기록): 375/1440 모두 가로 넘침이 0입니다(scrollWidth = viewport). 콘솔 오류 0건, 실패 요청 0건입니다. 빈 값 오류 메시지가 표시되고, `#couple` 앵커 이동도 정상입니다.

| # | 문제 | 근거 |
|---|---|---|
| 3-1 | **웹폰트가 실제로 로드되지 않습니다.** CSS는 `Bodoni Moda`, `Hahmlet`, `Pretendard`를 지정하지만 `@font-face`나 `<link>`가 없어 `document.fonts`가 비어 있습니다. 대부분의 방문자 기기에서는 Georgia/시스템 폰트로 대체되고, 의도한 고급스러운 타이포그래피가 나오지 않습니다(디자이너 PC에서만 예쁘게 보이는 상태일 가능성이 큽니다). | `fonts: []`, `usedFont` fallback |
| 3-2 | **작은 글자와 낮은 대비.** 10–11.5px 텍스트가 16개 있습니다(BIRTH DATE 라벨, DST 힌트, couple-note, footer, "How this is calculated"). `--muted-2`(#6E7C95)는 카드 배경 대비 **3.89:1**로 WCAG AA(4.5:1)에 못 미칩니다. 입력 라벨이 가장 흐려서 폼이 답답하고 읽기 어렵습니다. | contrast 스캔 |
| 3-3 | **터치 영역이 작습니다.** `How this is calculated` summary는 높이 18px, 데스크톱 FAQ summary는 20px, DST 체크박스는 19×19입니다(라벨 클릭으로 보완되긴 함). `Try Sample` 같은 보조 버튼은 41px로 44px 기준에 약간 못 미칩니다. | smallTaps |
| 3-4 | **모바일 결과 화면이 약 6,300px로 매우 깁니다.** 카드마다 섹션 헤더, 장식, 긴 단락이 반복되고 CTA 카드 하나만 약 1,500px입니다. "Inside your report" 목록(Part 01–06)과 value 목록 3개가 같은 내용을 두 번 말합니다. | docH(after calc) 6272 |
| 3-5 | **데스크톱 계산 전 레이아웃**은 1440 화면 가운데 560px 한 줄이라 양옆이 텅 빕니다. 계산 후 갑자기 2단으로 바뀌면서 위치가 튀는데, 이것이 2-1 버그의 원인이기도 합니다. 2단 결과에서도 왼쪽 열 아래에 약 300px 빈 공간이 생깁니다(`d1440-full-after-calc.png`, Four Pillars 아래). | 스크린샷 |
| 3-6 | **Couple 입력이 결과 카드 아래에 있습니다.** 첫 화면의 `♡ Comparing two charts?` 링크로 바로 갈 수는 있지만, 결과를 본 뒤에는 CTA 카드 전체를 지나야 Couple에 도착합니다. Couple A의 생일은 메인 폼 값으로 자동 채워지지 않고, 샘플 버튼을 눌렀을 때만 채워집니다. | `#cpDateA` 기본 빈값 |
| 3-7 | `How this is calculated` 카드가 다른 카드와 폭이 다르고(1440 기준), 글자가 작은 대문자 회색이라 버튼처럼 보이지 않습니다. 신뢰를 주는 핵심 근거인데 사실상 숨겨져 있습니다. | `land-1440.png` |

## 4. SEO · 신뢰도

| # | 문제 | 근거 |
|---|---|---|
| 4-1 | **`<title>`이 "True Solar Saju Calculator" 하나뿐입니다.** 검색어인 "Korean saju calculator", "four pillars of destiny calculator", "bazi calculator", "day master calculator"가 없습니다. 브랜드명은 아직 아무도 검색하지 않습니다. | `<title>` |
| 4-2 | **기술 SEO 기본 요소가 없습니다**: `link rel=canonical`, `og:image`, `twitter:*`, favicon이 없고, `/robots.txt`, `/sitemap.xml`, `/favicon.ico`는 모두 **404**입니다. SNS 공유 시 이미지 없는 카드가 나옵니다. | curl/DOM 검사 |
| 4-3 | **색인 가능한 페이지가 1개입니다.** 처음 보이는 본문은 약 445단어이고, FAQ는 `<details>` 안에 접혀 있습니다. Day Master 10종("Yi Wood personality"), 2027 Red Goat, Saju vs BaZi, 궁합 같은 롱테일 키워드를 받을 개별 페이지가 없습니다. 검색 유입 면적이 매우 작습니다. | wordCount 445, h2 3개 |
| 4-4 | **구조화 데이터가 `FAQPage` 하나뿐입니다.** Google은 2023년부터 FAQ 리치 결과를 정부·의료 등 권위 사이트로 제한해서 효과가 거의 없습니다. `WebApplication`/`SoftwareApplication`, `Organization`, `Product`(가격·오퍼) 스키마가 없습니다. | ld+json 파싱 |
| 4-5 | **운영 주체와 신뢰 근거가 없습니다.** About, 운영자·감수자 소개, 연락처, Privacy, Terms, Refund 페이지가 없습니다. Footer는 "TRUE SOLAR SAJU / Korean astrology, calibrated to the sun." 두 줄뿐입니다. 결제를 판단할 근거가 없습니다. | footer |
| 4-6 | **사회적 증거가 0입니다.** Gumroad 3개 상품 모두 `ratings.count: 0`이고 사이트에 후기나 판매 수가 없습니다. 여기에 Gumroad가 **"No refunds allowed"** 를 표시하고 있어 리스크를 사용자가 전부 떠안는 구조입니다. 무료 샘플 하나로는 부족합니다. | Gumroad JSON |
| 4-7 | **도시 목록 2번째에 `Namyangju, South Korea`가 있습니다.** 서울·도쿄·뉴욕 같은 대도시 사이에 소도시 하나가 끼어 있어 어색하고, CLAUDE.md의 "실제 개인 출생 도시를 커밋하지 말 것" 규칙과 충돌할 수 있습니다. 의도한 것이 아니라면 제거를 검토하세요. 목록은 45개뿐이며 인도·미국 서부·캐나다 동부 이외 지역은 커스텀 경도를 직접 입력해야 합니다. | city options |
| 4-8 | **정확성 근거는 있지만 접근하기 어렵습니다.** VSOP87, 입춘 315°, 子時 규칙 설명은 좋은 신뢰 자산인데 접힌 회색 summary(3-7) 뒤에 숨어 있습니다. 경쟁 계산기와 결과가 왜 다른지 보여 주는 비교(예: "Seoul 13:30 → 실제 태양시 12:58, 시주가 바뀔 수 있음")가 첫 화면에 없습니다. | Method 카드 |

---

## 우선순위 Top 5 개선안

1. **데스크톱 계산 후 착지 버그 수정 (오늘 바로, 영향 최대 / 작업 최소)**
   - `showResults()`에서 2단 레이아웃으로 바꾼 직후 **Day Master 카드(또는 결과 시작점)로 명시적으로 스크롤**하세요. 지금처럼 `false`로 넘기면 안 됩니다.
   - 레이아웃이 바뀌는 구간에서는 `.sheet`에 `overflow-anchor:none`을 지정하세요.
   - 수정 후 1440/1280/1024 각 폭에서 "계산 직후 화면에 Day Master가 보이는지"를 Playwright로 회귀 테스트하세요.

2. **결과 → 결제 거리 단축 + 고정 CTA**
   - 결과 순서를 **Day Master(감정 보상) → 2027 한 줄 → Pillars → TST/Elements**로 바꾸세요.
   - 결과가 보이는 동안 모바일 하단에 고정 바 `Get my 12-month report · $19`를 띄우세요(375px에서 56px 이내, safe-area 대응).
   - CTA 카드는 "$19 메인 + 무료 샘플" 두 개로 줄이고, $9/$24는 각각 2027 카드와 Couple 결과 아래로 분산하세요.
   - 생시를 모를 때 계산할 수 있는 옵션("I don't know my birth time")을 추가해 FAQ와의 모순(2-10)을 해소하세요.

3. **Gumroad와 숫자 완전 일치 + 신뢰 페이지 신설**
   - Mini "8–10 pages", Couple "12–16 pages", "delivered within 5 minutes"로 통일하세요. 아니면 Gumroad 쪽을 사이트 표기에 맞추세요. CLAUDE.md의 표준 표기(10p/16p)와 Gumroad 중 무엇이 맞는지 **운영자가 결정해야 합니다.**
   - "Reg. $49"는 근거(기간 한정 출시가 등)를 표기하거나 삭제하세요.
   - About(운영 주체, 방법론), Contact 이메일, Privacy, Terms, Refund 정책(최소한 "배송 오류 시 재발송/환불") 페이지를 만드세요.
   - 샘플 PDF의 실제 페이지 미리보기 이미지 2–3장을 CTA 근처에 넣으세요.

4. **기술 SEO 기본 세트 + 롱테일 페이지**
   - `<title>`을 "Korean Saju Calculator (Four Pillars / BaZi) with True Solar Time — Free"처럼 바꾸세요.
   - canonical, og:image(1200×630, 결과 카드 예시), twitter card, favicon/apple-touch-icon, `robots.txt`, `sitemap.xml`을 추가하세요.
   - `WebApplication` 스키마와 `Product` 오퍼 스키마를 추가하세요.
   - 2단계: `/day-master/yi-wood/` 같은 10개 Day Master 페이지와 `/2027-red-goat-year/` 페이지를 만드세요. 각 페이지에 계산기와 상품을 연결하면 검색 유입 면적이 수십 배로 늘어납니다.

5. **첫 5초 훅 재설계 + 공유 루프 + 측정**
   - 헤드라인을 결과를 약속하는 문장으로 바꾸세요(예: "Your Korean birth chart, corrected to the real sun — find your Day Master & 2027 forecast in 10 seconds").
   - 첫 화면에 결과 카드 미리보기(Day Master 인장 + 기둥 4개)를 한 줄 넣으세요.
   - 폼 기본값은 비우고, 샘플 버튼은 실제로 **다른** 예시 인물을 넣도록 바꾸세요.
   - 결과에 "Share my Day Master" 버튼(Web Share API + 이미지 카드)을 추가하세요.
   - 개인정보 친화적인 analytics(Plausible/GA4 중 택1)로 `calc_done`, `cta_click_19`, `sample_click`, `couple_done` 이벤트를 측정하세요. 단, 사이트에 "Nothing stored" 문구가 있으므로 문구 조정이 필요합니다.
   - 웹폰트(Bodoni Moda/Pretendard 서브셋)를 실제로 로드하고, 라벨 색 대비를 4.5:1 이상으로 올리세요.

---

## 점검 방법 & 실행한 체크

- **도구**: Playwright Chromium(헤드리스). 375×812(isMobile, hasTouch)와 1440×900 두 환경에서 점검했습니다.
- **흐름**: 첫 화면 → 빈 날짜로 Calculate(오류 노출 확인) → 1995-05-14 14:30 London으로 Calculate → `Try Sample` → Couple 빈 값 제출 → `Try a Sample Couple` → 임의 커플 입력(1990-03-01 / 1992-11-20) → 모든 `<details>` 펼침 → `#couple` 앵커 → $19 CTA 클릭(새 탭에서 Gumroad 열림 확인).
- **콘솔 오류**: 0건(두 뷰포트 모두). 자체 페이지의 실패 요청도 0건입니다.
- **가로 넘침**: 375/1440 모두 모든 단계에서 0입니다.
- **계산 결과 예시**(동작 확인용, 정확성 검증은 범위 밖): London 1995-05-14 14:30 → TST 13:29(−61 min: DST −60, 경도 −0.5), 일간 乙木, 시주 癸未.
- **링크**: Gumroad 4개 상품(true-solar-saju / -preview / 2027-saju-mini / couple-compatibility-saju) 모두 HTTP 200입니다. 표시 가격은 $19 / $0+ / $9 / $24입니다.
- **보조 파일**: `/robots.txt`, `/sitemap.xml`, `/favicon.ico`는 모두 404입니다.
- **한계**:
  - Gumroad 페이지의 정적 자원(assets.gumroad.com)은 이 세션의 네트워크 정책 때문에 차단되어, Gumroad 결제 화면의 시각적 렌더링은 평가하지 못했습니다(HTML 내용만 분석).
  - Safari/iOS 실기기는 테스트하지 않았습니다. 2-1 버그는 Chromium 계열(Chrome/Edge, 데스크톱 점유율 약 70% 이상)에서 재현됐고, scroll anchoring 동작이 다른 Safari/Firefox에서는 결과가 다를 수 있습니다.
  - Couple 점수 분포(2-5)는 2개 표본만 봤습니다.

## CLAUDE.md와의 불일치 / 열린 질문

- **페이지 수**: CLAUDE.md(그리고 사이트)는 Mini 10p, Couple 16p인데 Gumroad 상품 설명은 8–10p, 12–16p입니다. 어느 쪽이 기준인지 운영자 확인이 필요합니다.
- **Full Report 가격**: Gumroad의 기준 가격(price_cents)이 $49이고 $19는 할인 표시입니다. 할인 조건(기간, 코드)을 확인해야 합니다.
- **도시 목록의 `Namyangju`**: 공개 저장소 규칙(실제 개인 출생 도시 금지)에 해당하는지 확인이 필요합니다.
- **"Nothing stored" 문구**: 분석 도구를 도입하면 문구를 정확하게 다듬어야 합니다.
