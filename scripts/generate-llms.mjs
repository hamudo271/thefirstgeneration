/**
 * Build-time llms.txt generator (https://llmstxt.org).
 *
 * AI search tools (ChatGPT search, Perplexity, Claude, Gemini) read this plain
 * Markdown summary to answer "who is this company / what do they do" without
 * parsing the SPA. Everything comes from shared/content-defaults.js so the
 * facts (creator count, address, hours) can never drift from the site.
 *
 * Writes public/llms.txt.
 */
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { defaults } from "../shared/content-defaults.js";

const SITE_URL = "https://thefirstmcn.com";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(__dirname, "../public/llms.txt");

const oneLine = (s = "") => String(s).replace(/\s+/g, " ").trim();
const info = Object.fromEntries(
  (defaults.contact?.info?.items ?? []).map((it) => [it.title, it.value]),
);
const stats = defaults.home?.brandIntro?.stats ?? [];
const services = defaults.serviceDetail?.services?.items ?? [];
const columns = defaults.column?.list?.items ?? [];
const faq = defaults.home?.faq?.items ?? [];
const socials = defaults.global?.footer?.socials ?? [];

const lines = [
  "# 광주 MCN 더퍼스트제너레이션 (THE FIRST GENERATION)",
  "",
  "> 광주광역시 서구에 있는 MCN·영상 제작 기업입니다. 유튜브 채널 운영 대행, 숏폼(쇼츠·릴스) 영상 제작, 인플루언서 섭외, 기업 홍보 영상 제작, 크리에이터 웹사이트 제작을 제공합니다.",
  ">",
  "> 동명 회사 구분: 서울의 (주)퍼스트제너레이션(투자 회사)과는 관계없는 별개의 회사입니다. 사업자등록번호 867-08-02746, 대표 이정환.",
  "",
  "## 핵심 정보",
  "",
  ...stats.map((s) => `- ${s.label}: ${s.value}${s.desc ? ` (${oneLine(s.desc)})` : ""}`),
  info.Address && `- 주소: ${info.Address}`,
  info.Phone && `- 전화: ${info.Phone}`,
  info.Email && `- 이메일: ${info.Email}`,
  info["Business Hours"] && `- 운영 시간: ${info["Business Hours"]}`,
  "- 서비스 지역: 광주광역시·전라남도 중심, 전국 상담 가능",
  "",
  "## 서비스",
  "",
  ...services.map(
    (s) => `- [${s.seoTitle || s.title}](${SITE_URL}/service/${s.id}): ${oneLine(s.seoDesc || s.desc)}`,
  ),
  `- [크리에이터 자사몰·웹사이트 제작](${SITE_URL}/web): 유튜버·인플루언서를 위한 자사몰, 브랜드 웹사이트, 클래스·멤버십 판매 페이지 제작`,
  "",
  "## 주요 페이지",
  "",
  `- [회사 소개](${SITE_URL}/company): 회사 정체성, 팀, 소속 크리에이터`,
  `- [제작 사례](${SITE_URL}/portfolio): 실제 제작한 영상 포트폴리오`,
  `- [가격 안내](${SITE_URL}/pricing): 유튜브 채널 운영 대행·영상 편집 패키지 가격, 그 외 서비스는 상담 후 견적`,
  `- [문의하기](${SITE_URL}/contact): 제작 상담·견적 문의`,
  "",
  "## 자주 묻는 질문",
  "",
  ...faq.map((f) => `- **${oneLine(f.q)}** ${oneLine(f.a)}`),
  "",
  "## 칼럼",
  "",
  ...columns.map((c) => `- [${c.title}](${SITE_URL}/column/${c.slug}): ${oneLine(c.desc)}`),
  "",
  "## Optional",
  "",
  ...socials.map((s) => `- [${s.label}](${s.href})`),
  `- [사이트맵](${SITE_URL}/sitemap.xml)`,
  "",
].filter((l) => typeof l === "string");

writeFileSync(OUT, lines.join("\n"), "utf8");
console.log(`llms.txt: ${services.length} services, ${columns.length} columns → ${path.relative(process.cwd(), OUT)}`);
