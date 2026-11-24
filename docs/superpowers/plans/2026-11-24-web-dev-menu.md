# 웹 개발 메뉴 (/web) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 상단 메뉴 "웹 개발" + `/web` 페이지를 추가하고, 문의 폼에서 "자사몰·웹사이트 개발 문의"로 받는다.
**Architecture:** 콘텐츠는 `content-defaults.js`의 새 `webDev` 키, 페이지는 ui.jsx 프리미티브 재사용. 메일 라우트는 `defaults.contact.form.serviceOptions`를 읽으므로 옵션 추가만으로 라벨이 반영됨.
**Tech Stack:** React 19, framer-motion, Tailwind v4, lucide-react.
**Spec:** docs/superpowers/specs/2026-11-24-web-dev-menu-design.md

## Global Constraints
- functions/api/contact.js, server/routes/contact.js 수정 금지. 웹스랩 프로젝트 접근 금지.
- JSX 문자열 하드코딩 금지, 라이트 전용(`dark:` 금지), EASE_STANDARD/fadeInUp import 사용.
- 웹스랩 이름·가격·지어낸 수치 노출 금지.

## Review Focus
- `/contact?service=web` → "자사몰·웹사이트 개발 문의" 칩이 선택된 상태. 잘못된 값(`?service=xx`)이면 아무것도 선택 안 됨.
- 메일 라벨: `labelOf(serviceOptions,'web')` === "자사몰·웹사이트 개발 문의" (두 라우트 모두 defaults에서 읽음).
- 데스크톱 헤더에 메뉴 1개 추가 후 lg(1024px)에서 줄바꿈/겹침 없음.
- 모바일 375px에서 /web 가로 스크롤 없음.
- prerender된 /web/index.html에 고유 title/description.

---

### Task 1: 콘텐츠 + 문의 옵션
- Modify: shared/content-defaults.js — `webDev` 키 추가(seo, hero, why, build, process, faq, cta), header.nav에 `{name:"웹 개발", path:"/web"}`(가격 안내 앞), footer "회사" 메뉴에 링크, contact.form.serviceOptions에 `{value:"web", label:"자사몰·웹사이트 개발 문의"}`(기타 앞).
- Verify: `node -e` 로 labelOf 결과 확인.

### Task 2: 페이지 + 라우트 + 프리셀렉트
- Create: src/pages/WebDev.jsx (PageHero / why 카드 / build 그리드 / process 리스트 / FaqAccordion(faq prop) / CTABand to="/contact?service=web").
- Modify: FaqAccordion.jsx — optional `faq` prop, 기본값 home.faq. Contact.jsx — `useSearchParams`로 `service` 읽어 ChoiceChips `defaultValue`(유효 값만).
- Modify: App.jsx 라우트, scripts/prerender.mjs(routes+KEYWORDS), scripts/generate-sitemap.mjs.
- Verify: `npm run build` 성공, 프리뷰 PC/모바일 스크린샷, 가로 overflow 0.

### Task 3: Commit (배포는 사용자 요청 시)
