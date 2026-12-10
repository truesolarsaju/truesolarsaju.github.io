# Audit Fixes — Top 1–3 (2026-12-10)

`reports/2026-12-10-site-audit.md`의 우선순위 1–3번과 요청 항목을 `index.html`에 반영하고, 필요한 정적 파일을 추가했습니다. 요청에 따라 Gumroad 표기는 사이트 기준(10p / 16p)을 그대로 두었습니다.

## 1. 변경 내용

### index.html
| 항목 | 변경 |
|---|---|
| **데스크톱 계산 후 스크롤 버그** | 계산이 끝나면 `showResults(false)` 대신 `showResults()`를 호출해, 항상 **Day Master 카드(`#secDm`)로 이동**합니다. 1열→2열 전환 때 브라우저의 scroll anchoring이 화면을 Couple 섹션으로 끌고 가지 않도록 `html{overflow-anchor:none}`을 지정했습니다. reduced-motion 환경에서는 애니메이션 없이 즉시 이동합니다. |
| **Day Master 최상단** | 1열 레이아웃(<940px)에서는 결과가 `.sheet` flex column과 `.col{display:contents}` + `order`로 정렬됩니다. 순서: 입력 → (로딩) → **Day Master** → True Solar Time → Four Pillars → Five Elements → CTA. 2열(≥940px)은 원래대로 오른쪽 열 맨 위가 Day Master입니다. |
| **하단 고정 CTA** | `#stickyCta`: "Full 12-Month Report · $19"(UTM `utm_medium=sticky_cta`)와 "Free sample" 버튼. 결과 카드가 화면에 있을 때만 나타나고, 본문 CTA 카드(`#secCta`)나 Couple 섹션이 보이면 숨습니다(IntersectionObserver). 숨김 상태에서는 `inert`/`aria-hidden`을 적용하고, safe-area 여백과 하단 padding을 넣어 푸터를 가리지 않게 했습니다. |
| **생시 모를 때 계산** | 시간 입력칸 아래에 `I don't know it` 체크박스(`#timeUnknown`)를 추가했습니다. 체크하면 시간 입력이 비활성화되고 **현지 정오**를 기준으로 연·월·일주(Day Master 포함)를 계산합니다. 시주는 `? / Open` 카드로 표시하고, True Solar Time 카드는 숨기며, 오행은 **6글자 기준(/6)** 으로 셉니다. 생일 당일에 절기(입춘·절)가 바뀌면 00:00과 23:59 두 시점을 비교해 "year/month pillar depends on the hour" 경고를 띄웁니다. 샘플 버튼을 누르면 체크가 해제됩니다. |
| 오류 문구 | 시간이 비어 있으면 "…or tick “I don't know my birth time”."로 안내합니다. |
| FAQ (본문과 JSON-LD) | 생시 질문 답변에 체크박스 사용법 한 문장을 추가했습니다. "필수 아님"이라는 기존 설명과 실제 동작의 모순이 해소됐습니다. |
| **Namyangju 제거** | `CITIES`에서 삭제했습니다(44개 옵션 = 43개 도시 + custom). |
| **SEO head** | `canonical`, `og:type/url/site_name/image(+width/height/alt)`, `twitter:card=summary_large_image` 등, favicon(svg/ico), apple-touch-icon, 폰트 preload를 추가했습니다. |
| **웹폰트** | `@font-face`로 자체 호스팅합니다(외부 요청 0). 서체: Bodoni Moda 400 정체·이탤릭, 본문 sans는 `TSS Sans Latin`(Pretendard 라틴 서브셋, 아래 참고). `font-display:swap`. |
| **대비·글자 크기** | `--muted-2` `#6E7C95` → `#8A97AE`(카드 배경 대비 약 3.9:1 → 약 5:1 이상). 8–9.5px 글자는 10–10.5px로, 입력 라벨은 10 → 11px로 올렸습니다. `details summary`의 색과 크기를 올리고 터치 영역을 약 42px로 넓혔습니다. |
| 간격 | 체크박스가 추가돼도 첫 화면에 계산 버튼이 들어오도록 `.calc-actions` 여백을 줄였습니다(18+16 → 12+12px). |

### 새 파일
- `robots.txt` (sitemap 경로 포함), `sitemap.xml`
- `og-image.png` (1200×630, 138KB), `favicon.svg`, `favicon.ico`(16/32/48), `apple-touch-icon.png`(180)
- `fonts/` — `bodoni-moda-latin-400-normal.woff2`(14KB), `bodoni-moda-latin-400-italic.woff2`(17KB), `tss-sans-latin-var.woff2`(32KB, 가변 굵기), OFL 라이선스 2개, `README.md`

## 2. 실행한 검증

**도구**: Playwright Chromium. 저장소를 로컬 정적 서버(`python3 -m http.server`)로 띄워 375×812(모바일·터치), 800×1000, 1024×768, 1440×900에서 사용자처럼 클릭했습니다. 이 브랜치는 아직 GitHub Pages 소스(`main`)에 머지되지 않았기 때문에 라이브 URL이 아닌 동일 파일로 검증했습니다.

| 체크 | 375 | 800 | 1024 | 1440 |
|---|---|---|---|---|
| 계산 후 Day Master 카드 top(px, 목표 ≈14) | 2 | 2 | 2 | 2 |
| 재계산 후 Day Master top | 14 | 14 | 14 | 14 |
| reduced-motion 계산 후 DM top | 14 | – | – | 14 |
| 가로 넘침 (scrollWidth = viewport, 모든 단계) | ✅ | ✅ | ✅ | ✅ |
| 콘솔 오류 / 4xx·5xx 응답 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| 고정 CTA: 결과 위에서 표시 / CTA 카드·Couple·페이지 끝에서 숨김 | ✅ | ✅ | ✅ | ✅ |
| 생시 모름: 시간 입력 비활성, TST 카드 숨김, 시주 `?`, 오행 /6 | ✅ | ✅ | ✅ | ✅ |
| 경계일 경고 (Seoul 2000-02-04, 입춘 당일) | ✅ "year and month pillars depend…" | ✅ | ✅ | ✅ |
| 샘플 버튼이 생시 모름 체크 해제 + TST 카드 복귀 | ✅ | ✅ | ✅ | ✅ |
| Couple 샘플 정상 (The Giver & The Grower 74) | ✅ | ✅ | ✅ | ✅ |
| 웹폰트 로드 (`document.fonts.check`) | ✅ | ✅ | ✅ | ✅ |
| 10px 미만 텍스트 / 대비 4.5:1 미만 텍스트 (버튼·컬러 셀 제외) | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Namyangju 옵션 | 0 | 0 | 0 | 0 |

- **첫 화면에서 계산 버튼 하단 위치**: 375×812에서 793px(수정 전 769), 1440×900에서 895px(수정 전 871). 둘 다 첫 화면 안입니다.
- **계산 엔진 회귀**: 수정 전후 `index.html`의 CORE 스크립트를 Node에서 그대로 실행했습니다. 조건은 43개 도시 × 10개 날짜(1900·입춘 경계·2099 포함) × 6개 시각(00:00, 23:10 자시 경계 등) × DST 켜기/끄기, 그리고 커스텀 경도 4건, 총 **5,164건**입니다. TST, 연·월·일·시주, 오행 카운트가 **바이트 단위로 동일**했습니다. 엔진 코드(CORE 블록)는 Namyangju 데이터 한 줄 외에는 손대지 않았습니다.
- **정적 파일**: robots.txt, sitemap.xml, favicon.ico/svg, apple-touch-icon.png, og-image.png, 폰트 3개 모두 200이고 올바른 MIME 타입입니다. JSON-LD 파싱 정상입니다.

## 3. 불일치 / 열린 질문 / 다음 개선

- **라이브 반영 전**: GitHub Pages는 `main`에서 배포되므로, 이 브랜치를 머지해야 라이브 사이트와 og:image/robots/sitemap이 실제로 바뀝니다. 머지 후 확인할 것: 라이브 URL에서 og:image 미리보기(Facebook Sharing Debugger / X Card Validator)를 확인하고, Search Console에 sitemap을 제출하세요.
- **Pretendard 이름**: Pretendard는 OFL의 Reserved Font Name입니다. 서브셋은 수정본에 해당하므로 내부 폰트 이름을 `TSS Sans Latin`으로 바꿨습니다. CSS 스택에는 `'Pretendard'`를 두 번째로 남겨, 설치된 사용자는 원본을 쓰게 했습니다.
- **한자 폰트**: `Hahmlet`(--cjk)은 한자를 포함하지 않아 로드하지 않았습니다. 기둥 한자는 계속 OS의 CJK 폰트로 렌더링됩니다(기존과 동일). 통일감이 필요하면 Noto Serif SC/KR의 필요한 약 30자만 서브셋해서 추가하면 됩니다(수 KB 수준).
- **생시 모름의 기준 시각**: 현지 시계 정오를 기준으로 계산하며 TST 보정은 일주에 영향을 주지 않습니다. 실제 출생이 자시(23:00 이후 TST)였다면 일주가 다음 날로 넘어갈 수 있는데, 이 점은 FAQ의 기존 설명에만 있고 결과 화면 경고에는 없습니다. 절기 경계만 경고합니다.
- **375×667(iPhone SE 등 작은 화면)**: 계산 버튼이 수정 전(769)에도 첫 화면 밖이었고 지금(793)도 밖입니다. hero 장식(orbit)을 작은 높이에서 줄이는 것이 다음 개선 후보입니다.
- **고정 CTA는 데스크톱에도 표시됩니다**(결과 카드가 보일 때). 데스크톱 전환 데이터를 본 뒤 유지 여부를 판단하는 것을 권장합니다. 현재 사이트에는 분석 도구가 없어 `sticky_cta` UTM으로만 구분할 수 있습니다.
- **미반영(감사 4–5번 중 이번 범위 밖)**: `<title>` 키워드 개선, About/Contact/Privacy/Refund 페이지, Day Master별 개별 페이지, 공유 버튼, analytics, 폼 기본값 비우기 / 샘플 인물 분리.
- **Safari/Firefox 실기기 미검증**: scroll anchoring 이슈는 Chromium에서 재현·수정했습니다. 다른 브라우저에서도 명시적 `scrollTo`로 같은 동작을 기대하지만 확인하지 않았습니다.
