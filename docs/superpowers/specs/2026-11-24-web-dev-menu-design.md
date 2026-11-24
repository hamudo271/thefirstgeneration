# 웹 개발 메뉴 (/web) — short design

## Intent
크리에이터 대상 자사몰·웹사이트 개발 문의를 더퍼스트에서 받아 웹스랩에 넘긴다(B안: TFG 문의 폼 → 수동 전달).

## Goals / non-goals
- Goals: 상단 메뉴 "웹 개발" + `/web` 독립 페이지, 기존 디자인 언어 그대로. 문의 폼에 "자사몰·웹사이트 개발 문의" 선택지, `/contact?service=web` 프리셀렉트.
- Non-goals: 가격표, 웹스랩 브랜드 노출, 포트폴리오/수치(없는 것 지어내지 않음).
- Anti-goals: 메일 발송 로직 변경(functions/api/contact.js, server/routes/contact.js 수정 금지), 웹스랩 프로젝트 접근.

## Approaches
1. **독립 페이지 `/web` (채택)** — 크리에이터 맥락에 맞춘 섹션 구성, 홈 2×2 서비스 그리드 영향 없음.
2. serviceDetail 5번째 항목 — 그리드 깨짐, 영상용 공용 문구/가격 shape 불일치.

## Design
- 콘텐츠: `content-defaults.js`에 `webDev` top-level 키(seo, hero, why, build, process, faq, cta). nav/footer에 링크 추가, `contact.form.serviceOptions`에 `{value:"web"}` 추가(메일 라벨은 기존 `labelOf`가 자동 사용).
- 페이지: `src/pages/WebDev.jsx` — ui.jsx의 PageHero / SectionHeader / CTABand / fadeInUp 재사용, 라이트 전용.
- 라우트/SEO: App.jsx, prerender.mjs(라우트+키워드), generate-sitemap.mjs.
- 문의 프리셀렉트: Contact.jsx가 `?service=` 쿼리를 읽어 초기값 설정(유효한 value일 때만).
- 필수 필드(벤치마킹 채널 등)는 메일 검증과 묶여 있어 그대로 둔다.

## Left to builder
섹션별 카피 디테일, 아이콘 선택, 모바일 레이아웃.
