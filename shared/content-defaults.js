/**
 * Default content for every page.
 *
 * Mirrors `content-schema.js`. Each top-level key corresponds to ONE row
 * in `content_entries` (key → JSONB value). Used:
 *   • as the seed when the DB is empty,
 *   • as the in-memory fallback when /api/content fails or DB is off,
 *   • as the starting point for the admin UI if a page has never been saved.
 *
 * Extracted verbatim from the original JSX (Nov 2024).
 */

import { videoPackages, shortformPackages, otherPackages } from "./pricing-packages.js";

export const defaults = {
  // ───────────────────────────────────────────────────────────── Home
  home: {
    seo: {
      title: "광주 영상제작·유튜브 채널 운영 대행 MCN",
      description:
        "광주 MCN 더퍼스트제너레이션. 유튜브 채널 운영 대행, 숏폼 영상 제작, 인플루언서 섭외, 기업 홍보영상까지 기획·촬영·편집을 올인원으로 제공합니다. 누적 조회수 3억 1천만 회.",
    },
    hero: {
      badge: "Creative Content & MCN",
      headlineLine1: "THE FIRST",
      headlineLine2: "GENERATION.",
      subhead:
        "세상을 사로잡는 콘텐츠 제작 파트너.\n기업과 소비자의 마음을 움직이는 성공적인 콘텐츠를 만듭니다.",
      ctaButton: "Start Project",
    },
    heroSlides: {
      bgVideo: "/hero/bg.mp4",
      bgVideoPoster: "/hero/bg-poster.jpg",
      viewfinder: {
        rec: "REC",
        settings: ["4K", "F/2.8", "1/50", "ISO 800"],
      },
      items: [
        {
          eyebrow: "GWANGJU MCN",
          title: "광주 MCN,\n더퍼스트제너레이션입니다",
          accent: "더퍼스트제너레이션",
          desc: "영상 제작부터 크리에이터 매니지먼트, 광고 콘텐츠까지.\n세상을 사로잡는 콘텐츠 제작 파트너.",
          image: "/hero/brand-dark.jpg",
        },
        {
          eyebrow: "TOTAL VIEWS 310,000,000+",
          title: "유튜브 7년차의 노하우로\n채널 성장을 돕습니다",
          accent: "7년차",
          desc: "성장하지 않는 채널에는 이유가 있습니다.\n채널에 맞는 성장 전략을 제안합니다.",
          image: "/hero/galaxy.jpg",
        },
        {
          eyebrow: "CASE · 크리에이터",
          title: "총합 팔로워 72만, 24명의 크리에이터들은\n왜 더퍼스트제너레이션과 함께할까요?",
          accent: "더퍼스트제너레이션",
          desc: "단순 조회수가 아닌,\n지속 가능한 성장을 만들기 때문입니다.",
          image: "/hero/building.jpg",
        },
        {
          eyebrow: "CREATIVE · VALUE · IMAGINE",
          title: "좋은 회사보다 잘 발견되는 회사가\n성공할 확률이 높습니다",
          accent: "잘 발견되는 회사",
          desc: "나의 브랜드를 세상에 알리세요.\n이제는 콘텐츠가 경쟁력입니다.",
          image: "/hero/brand-light.jpg",
        },
      ],
      // Player window on the right of each hero slide (slide N → stage[N]); the phone keeps `short`.
      stage: [
        { videoId: "9mGcuTiI7P8", tag: "푸드", creator: "광주일번 인싸영감", title: "살아있는 고등어를 회로 먹으면 맛이 어떨까?" },
        { videoId: "iZ-c1SCAOrY", tag: "푸드", creator: "바다다 장주선", title: "마트 연어, 숙성부터 스테이크까지" },
        { videoId: "gYeA97-rdbk", tag: "비즈니스", creator: "원다마린산업", title: "보트 출고하는 날, 선주님과 첫 항해" },
        { videoId: "Ub3Wi5MKbcI", tag: "기업 홍보영상", creator: "빛고을스타", title: "프리모모터스 회사 홍보 영상" },
      ],
      short: { videoId: "t3CiTdjY2hE", tag: "푸드 쇼츠", creator: "1분 광주맛집", title: "첨단 돌짜장 맛집 소개" },
      ctaPrimary: "무료 상담 받기",
      ctaSecondary: "제작 사례 보기",
    },
    scarcity: {
      viewingPrefix: "지금",
      viewingSuffix: "명이 함께 보고 있어요",
      baseViewers: 11,
      remainingLabel: "이번 달 잔여 제작",
      remainingCount: 2,
      remainingUnit: "건",
      monthlyTotal: 20,
      note: "매월 20건 한정",
      button: "빠른 문의",
    },
    // Scroll interlude between the hero and brandIntro (camera iris opens onto the next section)
    statement: {
      eyebrow: "THE FIRST GENERATION",
      text: "카메라를 켜기 전에,\n채널이 커질 이유부터 설계합니다.",
      accent: "채널이 커질 이유부터",
      fstops: ["F/16", "F/11", "F/8", "F/5.6", "F/4", "F/2.8", "F/2", "F/1.4"],
    },
    brandIntro: {
      eyebrow: "Growth, Not Just Pretty",
      headline: "화려한 영상은 많습니다.\n채널을 키우는 영상은 드뭅니다.",
      accent: "채널을 키우는",
      body: "보기 좋은 편집만으로는 조회수가 오르지 않습니다.\n더퍼스트제너레이션은 기획 단계부터 성장을 설계하고, 그 결과를 숫자로 증명합니다.",
      compare: {
        vs: "VS",
        before: {
          label: "화려하기만 한 영상",
          items: [
            "편집 효과와 자막에 공을 들입니다",
            "업로드하면 그걸로 끝입니다",
            "터지면 운, 안 터지면 알고리즘 탓",
          ],
        },
        after: {
          label: "더퍼스트제너레이션의 영상",
          items: [
            "시청자가 떠나는 첫 3초부터 설계합니다",
            "조회수·시청 지속률을 보고 다음 영상을 고칩니다",
            "반응이 온 기획을 반복 가능한 공식으로 만듭니다",
          ],
        },
      },
      proofTitle: "결과는 숫자로 남습니다.",
      proofNote: "소속 크리에이터 채널 합산 기준",
      nowLabel: "지금",
      stats: [
        {
          value: "3.1억+", label: "누적 조회수", desc: "소속 크리에이터 채널이 만든 실제 조회수",
          times: 6, note: "대한민국 국민 모두가\n6번씩 본 셈입니다", base: "대한민국 인구 약 5,100만 명 기준",
        },
        { value: "24명", label: "소속 크리에이터", desc: "맛집·푸드부터 비즈니스·반려동물까지" },
        {
          value: "72만", label: "총합 팔로워", desc: "유튜브·인스타그램 합산",
          ratio: 0.51, note: "광주 인구의 절반이 넘는 규모", base: "광주 인구 약 140만 명",
        },
        { value: "7년", label: "유튜브 운영 경력", desc: "채널을 직접 운영하며 쌓은 노하우" },
      ],
    },
    cases: {
      eyebrow: "실제 콘텐츠",
      headline: "더퍼스트제너레이션은 지금까지\n1000개 이상의 영상을 제작했습니다",
      accent: "1000개 이상",
      subhead: "썸네일을 누르면 소속 크리에이터의 실제 콘텐츠를 바로 확인하실 수 있습니다.",
      moreLabel: "제작 사례 더 보기",
      morePath: "/portfolio",
      playLabel: "영상 보기",
      items: [
        { videoId: "9mGcuTiI7P8", tag: "푸드", creator: "광주일번 인싸영감", title: "살아있는 고등어를 회로 먹으면 맛이 어떨까?" },
        { videoId: "tPocanxfvyU", tag: "푸드", creator: "제대로농수산", title: "제철 맞은 통영 굴, 이건 꼭 드셔야 합니다" },
        { videoId: "QZJFJAOKglQ", tag: "여행", creator: "옥빈관 인숙이", title: "담양 메타프로방스, 20년 만에 가봤습니다" },
        { videoId: "iZ-c1SCAOrY", tag: "푸드", creator: "바다다 장주선", title: "마트 연어, 숙성부터 스테이크까지" },
        { videoId: "Ub3Wi5MKbcI", tag: "기업 홍보영상", creator: "빛고을스타", title: "프리모모터스 회사 홍보 영상" },
        { videoId: "6HE9piaR9zU", tag: "기업 홍보영상", creator: "칭찬모아", title: "칭찬모아 서비스 홍보 영상" },
        { videoId: "hAYRu6sdANA", tag: "기업 홍보영상", creator: "스커드", title: "올댓뷰티아카데미 광고 영상" },
        { videoId: "RYGg_WwEPkc", tag: "기업 홍보영상", creator: "성공인사이드", title: "32살에 150억 CEO가 된 이유" },
      ],
    },
    partners: {
      eyebrow: "Our Creators",
      headline: "브랜드와 크리에이터를 연결하고,\n크리에이터와 함께 성장합니다.",
      accent: "함께 성장",
      subhead: "카드를 누르면 각 크리에이터의 실제 채널로 이동합니다.",
      moreLabel: "회사 소개 보기",
      morePath: "/company",
      data: {
        eyebrow: "Creator Data",
        title: "{channels}명의 크리에이터와\n함께하고 있습니다.",
        channelsLabel: "함께하는 크리에이터",
        categoriesLabel: "콘텐츠 분야",
        platformLabel: "플랫폼 구성",
        topLabel: "팔로워 TOP 5",
        youtube: "유튜브",
        instagram: "인스타그램",
        note: "소속 크리에이터 명단 기준 · 자동 집계",
      },
      items: [
        { name: "1분 광주맛집", channel: "유튜브", followers: "9.73만명", desc: "맛집 소개", href: "https://www.youtube.com/@1분광주맛집", image: "/creators/1min-matjib.png" },
        { name: "광주푸드스탑", channel: "인스타", followers: "12.8만명", desc: "맛집 소개", href: "https://www.instagram.com/gwangju_food_stop", image: "/creators/gwangju-foodstop.png" },
        { name: "광주일번 인싸영감", channel: "유튜브", followers: "6.25천명", desc: "맛집 소개", href: "https://www.youtube.com/@광주일번", image: "/creators/gwangju-inssa.png" },
        { name: "광주스토리", channel: "인스타", followers: "3.3만명", desc: "맛집 소개", href: "https://www.instagram.com/gwangju.story", image: "/creators/gwangju-story.png" },
        { name: "제대로농수산", channel: "유튜브", followers: "3.34천명", desc: "농수산물 유통", href: "https://www.youtube.com/@제대로농수산", image: "/creators/jedaero.png" },
        { name: "태인핏", channel: "인스타", followers: "1.4만명", desc: "헬스 인플루언서", href: "https://www.instagram.com/taein_fit/", image: "/creators/taein-fit.png" },
        { name: "예찬하다 | YECHAN", channel: "유튜브", followers: "2.66천명", desc: "일상", href: "https://www.youtube.com/@예찬하다94", image: "/creators/yechan.png" },
        { name: "로드니", channel: "인스타", followers: "7.1만명", desc: "맛집 소개", href: "https://www.instagram.com/roadney_", image: "/creators/roadney.png" },
        { name: "스튜디오워매", channel: "인스타", followers: "5.3만명", desc: "맛집 소개", href: "https://www.instagram.com/studio_wamae/", image: "/creators/studio-wamae.png" },
        { name: "아따광주", channel: "인스타", followers: "2.4만명", desc: "맛집 소개", href: "https://www.instagram.com/adda_gwangju", image: "/creators/adda-gwangju.png" },
        { name: "성공인사이드", channel: "유튜브", followers: "1.42만명", desc: "사업가 소개", href: "https://www.youtube.com/@성공인사이드", image: "/creators/success-inside.png" },
        { name: "하늘고마", channel: "유튜브", followers: "4.76만명", desc: "부업/어플/가상화폐", href: "https://www.youtube.com/@skygoma062", image: "/creators/haneulgoma.png" },
        { name: "김수민 작가", channel: "인스타", followers: "3.5만명", desc: "작가/에세이", href: "https://www.instagram.com/youloveday/", image: "/creators/kim-sumin.png" },
        { name: "장첸-길출신 아기고양이", channel: "유튜브", followers: "1.82만명", desc: "반려동물/고양이", href: "https://www.youtube.com/@장첸", image: "/creators/jangchen.png" },
        { name: "무명감독이지만", channel: "유튜브", followers: "1.27천명", desc: "맛집 소개", href: "https://www.youtube.com/@아직무명감독이지만", image: "/creators/mumyeong.png" },
        { name: "광주핫걸", channel: "인스타", followers: "6.6천명", desc: "맛집 소개", href: "https://www.instagram.com/gwangju_hotgirl", image: "/creators/gwangju-hotgirl.png" },
        { name: "수드래곤형님", channel: "유튜브", followers: "121명", desc: "수산물/요리", href: "https://www.youtube.com/@sudragonpark", image: "/creators/sudragon.png" },
        { name: "스커드", channel: "유튜브", followers: "2.7만명", desc: "맛집 소개 / 게임", href: "https://www.youtube.com/@스커드", image: "/creators/skud.png" },
        { name: "남자 정대웅", channel: "유튜브", followers: "209명", desc: "일상/여행/인테리어", href: "https://www.youtube.com/@남자정대웅", image: "/creators/namja-jeongdaeung.png" },
        { name: "바다다 장주선", channel: "유튜브", followers: "6.83천명", desc: "요리/장사 노하우", href: "https://www.youtube.com/@badada_pocha", image: "/creators/badada-pocha.png" },
        { name: "핑크썸", channel: "인스타", followers: "5.2천명", desc: "맛집/요리/육아", href: "https://www.instagram.com/pinksomme/", image: "/creators/pinksomme.png" },
        { name: "옥빈관 인숙이", channel: "유튜브", followers: "18명", desc: "담양 한정식/떡갈비", href: "https://www.youtube.com/@damyang_okbingwan", image: "/creators/okbingwan.png" },
        { name: "원다마린산업", channel: "유튜브", followers: "603명", desc: "선박/보트 제조", href: "https://www.youtube.com/@wonda0026", image: "/creators/wonda-marine.png" },
        { name: "우리끼리", channel: "유튜브", followers: "546명", desc: "일상/예능", href: "https://www.youtube.com/@우리끼리-b2p", image: "/creators/urikkiri.png" },
      ],
    },
    testimonials: {
      eyebrow: "더퍼스트제너레이션이 자신감이 넘치는 이유?",
      headline: "실시간 이용 고객 분들의\n실제 후기입니다",
      accent: "실제 후기",
      items: [
        {
          name: "임**",
          rating: 5.0,
          brand: "",
          body: "제 채널의 컨셉에 맞는 콘텐츠를 쉽게 만들 수 있었어요. 이전에 다른 업체에서 작업한 경험이 있는데, 제가 원하는 스타일을 잘 이해하지 못했거든요. 그래서 답답한 마음에 찾았는데, 제가 원하는 스타일을 파악하고, 퀄리티 좋게 뽑아주셨습니다 :)",
        },
        {
          name: "김**",
          rating: 5.0,
          brand: "",
          body: "AI 자동편집이 아무리 발전했다고 해도, 영상의 완성도는 결국 누가 어떻게 만드느냐에 따라 달라진다는 것을 많이 체감하고 있습니다.\n\n콘텐츠의 방향성을 고민하고 장면마다 적절한 연출을 더하는 것은 여전히 사람의 역할입니다. 채널의 성장과 브랜드의 가치를 함께 고민한다면, 더퍼스트제너레이션에 맡기는 것이 현명한 선택!",
        },
        {
          name: "지**",
          rating: 5.0,
          brand: "",
          body: "유튜브 대행하는 타 업체들이 너무 못해서 직접 영상을 제작해야 한다고 생각했습니다. 영상 하나에 2~3일 정도 편집했었는데.. 더퍼스트제너레이션에 맡기고 난 이후로는 영상 편집할 시간에 다른 일을 할 수 있어서 정말 만족합니다!",
        },
        {
          name: "박**",
          rating: 5.0,
          brand: "",
          body: "기획안부터 남달랐습니다. 그냥 '영상 만들어 드릴게요'가 아니라, 우리 브랜드가 어떤 메시지를 줘야 하는지를 먼저 고민해 주셨어요. 덕분에 조회수뿐 아니라 실제 문의까지 늘었습니다.",
        },
        {
          name: "최**",
          rating: 5.0,
          brand: "",
          body: "수정 요청에도 빠르고 정확하게 반영해 주셔서 일정에 차질이 없었습니다. 무한 수정으로 지치는 경험이 많았는데, 집중 구간을 명확히 잡아주시니 결과물 완성도가 확실히 달랐어요.",
        },
        {
          name: "정**",
          rating: 5.0,
          brand: "",
          body: "공공기관 특성상 까다로운 요구가 많았는데도 끝까지 책임감 있게 진행해 주셨습니다. 사후 관리까지 챙겨주셔서 다음 프로젝트도 믿고 맡길 생각입니다.",
        },
      ],
    },
    finalCta: {
      eyebrow: "영상만 필요하다면\n다른 회사를 선택하셔도 됩니다.",
      headline: "크리에이터가 되고 싶다면\n아래 버튼을 클릭하세요",
      bullets: [
        "상세하고 정확하게 문의 폼을 작성해주셔야 정확한 상담이 가능합니다.",
        "문의 및 작업량이 많아 순차적으로 답변을 진행하고 있습니다.",
        "레퍼런스 채널들을 미리 준비해주세요.",
      ],
      closing: "좋은 콘텐츠는 절대 우연히 만들어지지 않습니다.\n지금 당신의 이야기를 들려주세요.",
      button: "상담 받기",
    },
    marquee: {
      clients: [
        { name: "Samsung" },
        { name: "LG" },
        { name: "Hyundai" },
        { name: "SK" },
        { name: "Naver" },
        { name: "Kakao" },
        { name: "Coupang" },
        { name: "Woowa Bros" },
        { name: "Toss" },
        { name: "Krafton" },
      ],
    },
    secrets: {
      eyebrow: "Why Us",
      headline: "더퍼스트제너레이션의\n비결은 무엇일까요?",
      items: [
        {
          title: "잘팔리는 영상만 취급합니다",
          desc: "단순히 예쁜 영상이 아닌, 시청자의 행동을 유도하고 구매로 이어지는 '성과 중심'의 영상을 제작합니다.",
        },
        {
          title: "더퍼스트제너레이션과 함께합니다",
          desc: "24명의 소속 크리에이터와 함께하며 얻은 노하우로 클라이언트의 성장을 함께 고민합니다.",
        },
        {
          title: "실제 후기입니다",
          desc: "소비자 중심 경영철칙을 바탕으로 수많은 클라이언트와 신뢰를 쌓아가고 있습니다.",
        },
      ],
    },
    growth: {
      eyebrow: "Growth Strategy",
      headline: "유튜브 성장만을\n추구합니다.",
      steps: [
        {
          step: "Step 1",
          title: "유튜브의 채널 자체를 직접 기획합니다.",
          desc: [
            { value: "영상 기획부터 촬영, 편집까지 원스톱으로 진행 가능" },
            { value: "단순히 감으로 하는게 아닌 데이터 분석을 통해 소재를 발굴하고 기획" },
            { value: "맛집, 관광지, 자동차, 교육, 비즈니스 등 다양한 카테고리 경험 및 운영중" },
          ],
        },
        {
          step: "Step 2",
          title: "모든 영상이 조회수가 잘 나온다고 하면 그건 사기입니다.",
          desc: [
            { value: "조회수가 잘 나올 수 있도록 '확률'을 높여드립니다" },
            { value: "시청자에게 유익하거나 재밌는 영상들이 구독으로 연결됩니다" },
            { value: "채널에 출연하는 당사자가 얼마나 몰입하고 있는가가 중요합니다" },
          ],
        },
        {
          step: "Step 3",
          title: "논리적인 편집 프로세스.",
          desc: [
            { value: "단순히 눈에 즐거운 편집이 아닌, 프레임마다 명확한 기획 의도 반영" },
            { value: "컷 구성과 디자인 방향을 심리학적 요소 기반으로 판단" },
            { value: "회사 내부에서 꼼꼼한 작업과 검수를 통해 결과물을 전달드립니다" },
          ],
        },
        {
          step: "Step 4",
          title: "영상을 완성했다고, '띡' 하고 끝내지 않습니다.",
          desc: [
            { value: "영상 완성 후 책임 없는 작업 종료가 대부분인 기존 편집 시스템" },
            { value: "롱폼 제작시 최대한 숏폼을 많이 만들어드립니다" },
            { value: "제작하신 영상이 바이럴 될 수 있도록 돕습니다" },
          ],
        },
        {
          step: "Step 5",
          title: "쿼터제로 협업합니다.",
          desc: [
            { value: "유튜브는 양보다 '영상 하나의 완성도'가 더욱 중요시" },
            { value: "공장처럼 많은 채널과 영상들을 작업하게 되면 퀄리티 저하" },
            { value: "기존 고객 품질 유지를 위해 월 제한된 수량만 제작 진행" },
          ],
        },
      ],
    },
    safety: {
      headline: "안심하셔도 좋습니다",
      accent: "안심",
      subhead: "돈을 지불하고 나면 불안해.. 의견이 잘 반영 안되던데...?",
      card1Title: "자체 영상 제작",
      card1Body:
        "우리는 프리랜서나 다른 회사에 99% 외주 작업을 주지 않습니다.\n직접 영상을 제작하기 때문에 수정 작업과 피드백이 빠릅니다.",
      card2Title: "납품이 아닌 성장이 목표",
      card2Body:
        "더퍼스트제너레이션은 크리에이터와 함께 성장합니다.\n크리에이터의 성공이 저희 회사의 성공입니다.",
      metrics: [
        { value: "99", unit: "%", label: "직접 제작 (외주 없음)", ring: 99 },
        { value: "0", unit: "건", label: "저작권 문제 발생", ring: 100 },
        { value: "20", unit: "건", label: "월 한정 제작", ring: 100 },
        { value: "7", unit: "년", label: "유튜브 운영 노하우", ring: 100 },
      ],
    },
    process: {
      eyebrow: "Workflow",
      headline: "작업 프로세스",
      title: "고객 만족도를\n최우선합니다.",
      subhead: "상담부터 완성까지, 더퍼스트제너레이션의 체계적인 {n}단계 작업 프로세스.",
      ctaTitle: "첫 단계는 상담입니다.",
      ctaBody: "채널의 목적부터 함께 정리해 드립니다.",
      ctaButton: "상담 신청하기",
      steps: [
        { step: "01", title: "상담", desc: "채널의 목적을 명확히 하고 방향을 잡아드립니다." },
        { step: "02", title: "계약", desc: "모든 프로젝트는 선입금 확인 후 진행됩니다." },
        { step: "03", title: "기획안 전달", desc: "프로젝트 시작 전, 진행 계획이 담긴 기획안을 제공해드립니다." },
        { step: "04", title: "촬영 진행", desc: "일정을 조율하여 촬영을 진행합니다." },
        { step: "05", title: "영상 편집", desc: "크리에이터 또는 브랜드의 개성을 살린 편집스타일로 편집을 진행합니다." },
        { step: "06", title: "피드백 및 수정작업", desc: "검수 작업 및 수정작업을 진행합니다." },
        { step: "07", title: "완성", desc: "최종본을 전달하고 업로드를 진행합니다." },
      ],
    },
    pricing: {
      eyebrow: "Pricing",
      headline: "가격이 궁금하신가요?",
      subhead: "옵션은 더하고, 부담은 줄였습니다. 투명한 가격으로 안내드립니다.",
      videoSectionTitle: "유튜브 패키지",
      shortformSectionTitle: "숏폼 패키지",
      staffLabel: "참여 인원:",
      periodLabel: "제작 기간:",
      videoPackages,
      shortformPackages,
    },
    servicesIntro: {
      eyebrow: "Services",
      headline: "서비스를\n소개합니다",
      accent: "소개",
      subhead: "채널 운영부터 숏폼, 인플루언서, 기업 홍보 영상까지. 필요한 범위만 골라 맡기실 수 있습니다.",
      moreLabel: "서비스 더 보기",
      detailLabel: "자세히 보기",
    },
    faq: {
      eyebrow: "Q&A",
      headline: "자주 묻는 질문",
      subhead: "더 궁금한 점은 상담에서 바로 답해드립니다.",
      ctaLabel: "상담 신청하기",
      items: [
        {
          q: "영상이 마음에 들지 않으면 어떡하나요?",
          a: "걱정하지 마세요. 만족하실 때까지 수정 작업해드립니다.",
        },
        {
          q: "작업절차를 알고 싶어요",
          a: "더퍼스트제너레이션은 총 8개의 작업 절차가 있습니다.\n1. 전문 설문지 작성\n2. 상담\n3. 계약\n4. 기획안 전달\n5. 촬영 진행\n6. 영상 편집\n7. 피드백 및 수정 작업\n8. 완성",
        },
        {
          q: "기한은 얼마나 걸리나요?",
          a: "원하시는 서비스에 따라 기간은 다르게 책정됩니다. 편집 영업일 기준 평균 7-10일 소요. 촬영 포함 영업일 기준 평균 15일 소요.\n상위에 기재되어 있는 기한은 평균적인 수치입니다.\n고객사의 피드백 속도에 따라 더 당겨지거나, 늘어날 수 있는 점 참고 부탁드립니다",
        },
        {
          q: "저작권은 어떻게 관리하시나요?",
          a: "영상의 경우 엄중한 저작권 관리가 필수입니다.\n지금까지 진행한 프로젝트 중 저작권 문제 발생은 0건입니다.",
        },
        {
          q: "서비스 종류랑 범위는 어떻게 되나요?",
          a: "저희는 고객님이 원하는 깊이에 따라 크게 세 가지로 나눠서 도와드립니다.\n- 유튜브 채널 운영 대행: 채널 기획부터 촬영, 편집, 운영 전략까지 한꺼번에 맡기시는 서비스입니다. 유튜브 7년 노하우로 채널을 성장시킵니다.\n- 숏폼 영상 제작: 틱톡, 릴스, 쇼츠, 클립에 올라갈 짧은 영상들을 제작해드립니다. 해당 서비스는 '편집'만 의뢰도 가능합니다.\n- 인플루언서 섭외: 소속 크리에이터 또는 영향력 있는 인플루언서를 빠른 일정으로 섭외해드립니다.",
        },
        {
          q: "채널 성장이나 성과를 보장해 주시나요?",
          a: "솔직하게 말씀드리면, 유튜브 알고리즘은 변수가 많고 고객사별 성향이 다르기 때문에 '구독자 몇 명 달성!'이라고 수치로 보장해 드리긴 어렵습니다.\n하지만 저희의 강점은 '성과를 만드는 전략'에 있습니다. 단순히 예쁜 영상이 아니라, '시청자가 원하는 영상'과 '유튜브가 원하는 영상'이라는 두 가지 핵심에 집중해서 기획합니다. 이에 성장할 수밖에 없는 구조를 만들어 드리는 데 초점을 맞추고 있습니다.\n그리고 이렇게 기획 된 채널은 평균적으로 6개월 안에 큰 효과를 보십니다.",
        },
        {
          q: "영상 수정은 몇 번까지 가능하고, 추가 비용은 없나요?",
          a: "저희 프로세스에 피드백 및 수정 작업은 기본으로 들어가 있습니다.일반적으로 계약하실 때 수정 횟수(3회 정도)를 정하고 진행하며, 이 횟수 내에서는 추가 비용이 발생하지 않습니다.다만, 이미 편집이 거의 끝났는데 '처음 기획했던 내용과 완전히 다르게 바꿔주세요' 같은 대대적인 수정을 요청하시면, 추가 비용이 발생할 수 있으니 참고바랍니다.",
        },
        {
          q: "유튜브 콘텐츠를 의뢰하고 싶은데 어떤 걸 준비하면 될까요?",
          a: "상세하고 정확하게 문의 폼을 작성해주셔야 정확한 상담이 가능합니다.\n문의 및 작업량이 많아 순차적으로 답변을 진행하고 있습니다.\n레퍼런스 채널들을 미리 준비해주세요.",
        },
      ],
    },
  },

  // ───────────────────────────────────────────────────────────── Company
  company: {
    figures: [
      { label: "누적 조회수", value: "3.1억+", desc: "소속 크리에이터 채널이 만든 누적 조회수" },
      { label: "제작 영상", value: "1,000+", desc: "직접 기획·촬영·편집한 영상" },
      { label: "유튜브 운영", value: "7년", desc: "채널을 직접 운영하며 쌓은 노하우" },
      { label: "소속 크리에이터", value: "24명", desc: "맛집·푸드부터 비즈니스·반려동물까지" },
    ],
    seo: {
      title: "광주 MCN 회사 소개",
      description:
        "광주광역시 서구에 위치한 MCN 더퍼스트제너레이션. 소속 크리에이터 24명, 누적 조회수 3억 1천만 회. 회사의 정체성과 팀 구성, 일하는 방식을 소개합니다.",
    },
    hero: {
      eyebrow: "About Us",
      headline: "과하게 포장된\n말이 아닌,\n결과로 증명합니다.",
      subhead:
        "더퍼스트제너레이션은 유튜브 플랫폼의 분석과 콘텐츠 제작, 크리에이터 매니지먼트까지 각 분야별 세부적인 부분을 다룹니다.\n단순하게 시간을 녹여 낸 작업이 아닌, 항상 소비자의 시선을 생각해서 콘텐츠를 제작합니다.",
    },
    whyObsessed: {
      headline: "왜 그렇게 집착할까요?",
      subhead: "더퍼스트제너레이션의 핵심 가치",
      card1Title: "01. CREATIVE · VALUE",
      card1Strong: "우리는 프로젝트마다 창의적인 기획으로, 진짜 도움이 되는 가치 있는 콘텐츠를 만듭니다.",
      card1Body:
        "주변에서 말렸습니다. 시장에서 살아남을 수 없을 것이라고 했습니다. 하지만 우리는 '단순하게 사고하기'로 했습니다. 과장하지 않고 겸손하게 본질만 생각하기로 했습니다. 우리는 단순함이라는 무기를 가진, 본질과 기본에 충실한 팀입니다.",
      card2Title: "02. IMAGINE",
      card2Strong: "우리는 기업과 소비자의 마음을 움직이는 상상을 현실로 만듭니다.",
      card2Body:
        '우리가 생각하는 트렌드는 "돈의 흐름과 사람들의 심리를 파악하고 가장 우리의 것을 제작하는 것"입니다. 젊지만 수많은 경험으로 다져진 감각으로 브랜드 가치를 만드는 것, 그것이 더퍼스트제너레이션만의 차별점입니다.',
    },
    teamwork: {
      headline: "우리는 함께 언제나 도전합니다.",
      subhead:
        "광주에서 시작한 더퍼스트제너레이션은 지금 24명의 크리에이터, 그리고 뜻을 함께하는 동료들과 함께합니다.\n혼자의 힘으로는 모든 사람들을 만족시킬 수 없었지만, 팀의 힘으로 광고주분들이 추구하는 가치를 전달할 수 있었습니다.",
    },
    team: {
      eyebrow: "Our Team",
      headline: "당신을 위한 최고의 팀",
      members: [
        {
          role: "콘텐츠 기획자",
          desc: "클라이언트의 요구를 뛰어넘는 최고의 기획을 목표로 합니다. 브랜드 특성과 트렌드에 맞는 마케팅 전략을 세워 새로운 소재를 기획합니다.",
        },
        {
          role: "콘텐츠 디자이너",
          desc: "색채 심리학과 논리적인 근거를 바탕으로 디자인을 진행합니다. 눈에 보기 예쁜 디자인이 아닌, 팔리는 디자인을 추구합니다.",
        },
        {
          role: "크리에이터 매니저",
          desc: "소속 크리에이터 24명의 채널 방향과 성장을 함께 설계합니다. 콘텐츠 기획부터 브랜드 광고 협업까지 크리에이터의 모든 순간을 지원합니다.",
        },
        {
          role: "수치 분석가",
          desc: "모든 마케팅 중 분석이 가장 중요합니다. 더퍼스트제너레이션은 분석에 큰 비중을 두어 철저히 분석하여 간단한 지표로 그립니다.",
        },
      ],
    },
    cta: {
      headline: "돈되는 유튜브,\n그 비결을 알고 싶으신가요?",
      subhead: "더퍼스트제너레이션의 모든 연구 성과, 이제는 당신이 주인공이 될 차례입니다.",
      button: "전문상담 받기",
    },
  },

  // ───────────────────────────────────────────────────────────── Service
  service: {
    seo: {
      title: "광주 영상 제작 서비스 — 유튜브·숏폼·홍보영상",
      description:
        "광주 영상 제작 전문 더퍼스트제너레이션의 서비스 안내. 유튜브 채널 운영 대행, 숏폼 영상 제작, 인플루언서 섭외, 기업 홍보 영상 제작을 제공합니다.",
    },
    hero: {
      eyebrow: "Our Service",
      headlineLine1: "콘텐츠 기획형",
      headlineLine2: "MCN",
      subhead:
        "94%가 이용하고 월 평균 사용시간 1136억분인 유튜브를.. 아직도 시작하지 않으셨나요?\n시대가 바뀌었습니다. 이제는 식당 사장님들도 의사도 변호사도 '크리에이터'로 활동하는 시대입니다.",
    },
    failure: {
      eyebrow: "Problem",
      headline: "왜 지금까지 실패했을까요?",
      subhead: "당신의 유튜브 채널이 성장하지 못했던 이유를 알려드립니다.",
      reasons: [
        {
          title: "콘텐츠가 재미없습니다.",
          desc: "하고 싶은 말만 구구절절 하는 대부분의 콘텐츠들은 사람들이 원하지 않기 때문에 체류 시간이 떨어집니다.",
        },
        {
          title: "유튜브를 해보지 않은 편집자",
          desc: "유튜브 채널 경험이 없는 편집자가 영상을 편집하면 유튜브 지식은 일체 없이 작업을 끝내기에 급합니다. 당연히 전문성이 떨어질 수밖에 없습니다.",
        },
        {
          title: "채널 방향성 부재",
          desc: "예쁜 영상에 현혹되면 안 됩니다. 운전할 때, 내가 어디로 가야 할지 목적지를 정확하게 설정하는 것이 중요합니다.",
        },
        {
          title: "개성을 살리지 못하는 영상",
          desc: "사람마다, 그리고 브랜드마다 각자의 개성이 있습니다. 개성을 놓친 영상은 결국 누구의 기억에도 남지 않습니다.",
        },
      ],
    },
    principles: {
      eyebrow: "Focus",
      headline: "유튜브에서 중요한 것",
      subhead: "좋은 콘텐츠는 기본에서 시작됩니다.",
      items: [
        {
          num: "01",
          title: "기획 (Direction)",
          desc: "내가 만들고 싶은 영상보다는 '대중들이 좋아하는 영상'을 기획해야 합니다.",
        },
        {
          num: "02",
          title: "촬영 (Shoot)",
          desc: "유튜브에서 좋은 촬영은 단순히 화질이 좋은 것이 아니라 시청자가 끝까지 보게 만드는 영상을 촬영하는 것입니다.",
        },
        {
          num: "03",
          title: "컷 편집 (The Core)",
          desc: "컷 편집이 영상 완성도의 80%를 좌우합니다. 기본에 충실한 편집만이 성공 확률을 200% 높입니다.",
        },
        {
          num: "04",
          title: "알고리즘 (Human Context)",
          desc: "우리는 유튜브의 입장에서 생각해봐야 합니다. '이 영상을 추천했을 때, 사람들이 만족할까?'",
        },
      ],
    },
    scope: {
      eyebrow: "Scope",
      headline: "기획부터 업로드까지,\n한 팀에서 끝냅니다.",
      accent: "한 팀",
      subhead: "가격 안내의 패키지에 들어가는 작업 범위입니다. 필요한 부분만 골라 맡기실 수 있습니다.",
      items: [
        { label: "촬영 전 기획안", icon: "plan" },
        { label: "미러리스·오즈모 촬영", icon: "camera" },
        { label: "컷 편집", icon: "cut" },
        { label: "BGM 삽입", icon: "music" },
        { label: "기본 자막", icon: "caption" },
        { label: "포인트 자막", icon: "highlight" },
        { label: "색보정", icon: "color" },
        { label: "썸네일 제작", icon: "thumbnail" },
        { label: "숏폼 제작", icon: "shorts" },
        { label: "업로드 대행", icon: "upload" },
        { label: "인플루언서 섭외", icon: "influencer" },
        { label: "채널 진단·컨설팅", icon: "consulting" },
      ],
    },
    process: {
      eyebrow: "Workflow",
      headline: "작업 프로세스",
      steps: [
        { step: "01", title: "상담", desc: "채널의 목적을 명확히 하고 방향을 잡아드립니다." },
        { step: "02", title: "계약", desc: "모든 프로젝트는 선입금 확인 후 진행됩니다." },
        { step: "03", title: "기획안 전달", desc: "프로젝트 시작 전, 진행 계획이 담긴 기획안을 제공해드립니다." },
        { step: "04", title: "촬영 진행", desc: "일정을 조율하여 촬영을 진행합니다." },
        { step: "05", title: "영상 편집", desc: "크리에이터 또는 브랜드의 개성을 살린 편집스타일로 편집을 진행합니다." },
        { step: "06", title: "피드백 및 수정작업", desc: "검수 작업 및 수정작업을 진행합니다." },
        { step: "07", title: "완성", desc: "최종본을 전달하고 업로드를 진행합니다." },
      ],
    },
  },

  // ───────────────────────────────────────────────────────────── Service Detail (4)
  serviceDetail: {
    shared: {
      notFoundTitle: "Service Not Found",
      notFoundLink: "Back to Services",
      pricingEyebrow: "Pricing",
      pricingHeadline: "가격 안내",
      priceUnit: "/ 건",
      currencySymbol: "₩",
      inquiryButton: "문의하기",
      ctaHeadline: "돈되는 유튜브,\n그 비결을 알고 싶으신가요?",
      ctaSubhead: "더퍼스트제너레이션의 모든 연구 성과, 이제는 당신이 주인공이 될 차례입니다.",
      ctaButton: "전문상담 받기",
      breadcrumb: "서비스 소개",
      otherTitle: "다른 서비스도 살펴보세요",
    },
    services: {
      items: [
        {
          id: "service-1",
          forWhom: {
            "title": "이런 분께 권합니다",
            "items": [
              "채널은 만들었는데 무엇을 올려야 할지 매번 막히는 대표님",
              "영상은 꾸준히 올리는데 조회수가 특정 구간에서 멈춘 채널",
              "편집 인력을 채용하기엔 부담스럽지만 퀄리티는 포기하기 싫은 경우",
              "본업에 집중해야 해서 채널 운영에 쓸 시간이 절대적으로 부족한 경우"
            ]
          },
          steps: {
            "title": "운영 대행 진행 방식",
            "items": [
              {
                "t": "채널 진단",
                "d": "기존 영상의 유입 경로, 시청 지속 시간, 이탈 구간을 확인해 지금 무엇이 문제인지부터 특정합니다."
              },
              {
                "t": "방향 설계",
                "d": "채널이 어떤 검색어와 어떤 시청자에게 닿아야 하는지 정하고, 그에 맞는 콘텐츠 축을 잡습니다."
              },
              {
                "t": "기획·촬영",
                "d": "매 회차 기획안을 먼저 전달드리고 확인을 받은 뒤 촬영에 들어갑니다."
              },
              {
                "t": "편집·업로드",
                "d": "컷 편집과 썸네일·제목까지 작업해 업로드하고, 반응에 따라 다음 회차 기획을 조정합니다."
              },
              {
                "t": "성과 리뷰",
                "d": "조회수만이 아니라 유입 키워드와 시청 지속 시간을 함께 보고 다음 달 방향을 제안합니다."
              }
            ]
          },
          faq: {
            "title": "자주 묻는 질문",
            "items": [
              {
                "q": "촬영을 위해 저희가 준비할 게 많나요?",
                "a": "장소와 일정만 정해주시면 됩니다. 구성과 질문지는 저희가 미리 만들어 전달드리고, 촬영 당일에는 안내에 따라 말씀만 해주시면 됩니다."
              },
              {
                "q": "얼굴 노출 없이도 채널 운영이 가능한가요?",
                "a": "가능합니다. 제품 중심, 화면 녹화, 내레이션 기반 등 얼굴 노출 없이 운영하는 채널 포맷을 함께 설계해드립니다."
              },
              {
                "q": "몇 개월 정도 해야 결과가 보이나요?",
                "a": "채널 상태에 따라 다르지만 통상 3개월 차부터 유입 경로가 정리되기 시작합니다. 첫 달은 방향을 잡는 기간으로 보시는 편이 정확합니다."
              },
              {
                "q": "기존에 운영하던 채널도 맡길 수 있나요?",
                "a": "네. 오히려 데이터가 쌓여 있어 진단이 정확합니다. 기존 영상의 성과를 먼저 분석한 뒤 개선안을 제안드립니다."
              }
            ]
          },
          title: "유튜브 채널 운영 대행",
          seoTitle: "광주 유튜브 채널 운영 대행",
          seoDesc: "광주 유튜브 채널 운영 대행. 채널 기획·촬영·편집·업로드·운영 전략까지 한 팀이 맡습니다. 유튜브 7년 운영 경험, 소속 크리에이터 24명, 누적 조회수 3억 1천만 회의 노하우로 채널 성장을 설계합니다.",
          subtitle: "YouTube Channel Management",
          desc: "채널 기획부터 촬영·편집·운영 전략까지, 유튜브 7년차 노하우로 채널의 성장을 책임집니다.",
          heroImage: "/services/youtube-management.jpg",
          introTitle: "성장 속도가 확연히 다릅니다",
          introText:
            '혹시 그거 아시나요? 인스타그램으로 팔로워 수십만을 달성해도 유튜브로 성공하기는 하늘에 별따기입니다. 각 플랫폼마다 원하는 바가 다르기 때문입니다. 더퍼스트제너레이션은 유튜브를 7년간 직접 운영해 온 노하우로, 소속 크리에이터 24명과 누적 조회수 3억 1천만 회를 만들었습니다. 우리의 목적은 간단합니다. 오로지 "채널의 성공"입니다.',
          pricing: [
            {
              name: "종합관리형 250",
              price: "2,500,000",
              vat: "VAT별도",
              features: [
                { value: "전담 에디터 1인" },
                { value: "전문 기획 1인" },
                { value: "디자이너 1인" },
                { value: "분석 1인" },
                { value: "촬영 1인" },
              ],
            },
            {
              name: "프리미엄 종합관리형 350",
              price: "3,500,000",
              vat: "VAT별도",
              features: [
                { value: "전담 에디터 1인" },
                { value: "전문 기획 1인" },
                { value: "디자이너 1인" },
                { value: "분석 1인" },
                { value: "촬영 1인" },
                { value: "고급 퀄리티 보장" },
              ],
            },
            {
              name: "초격차 종합관리형 550",
              price: "5,500,000",
              vat: "VAT별도",
              features: [
                { value: "대표 참여" },
                { value: "전담 에디터 1인" },
                { value: "전문 기획 1인" },
                { value: "디자이너 1인" },
                { value: "분석 1인" },
                { value: "촬영 1인" },
                { value: "최상위 퀄리티" },
              ],
            },
          ],
        },
        {
          id: "service-2",
          forWhom: {
            "title": "이런 분께 권합니다",
            "items": [
              "인스타그램·유튜브 쇼츠를 시작해야 하는데 제작 인력이 없는 경우",
              "매장이나 제품을 짧고 강하게 알려야 하는 지역 사업자",
              "긴 영상은 부담스럽고 우선 반응부터 확인해보고 싶은 경우",
              "촬영 소스는 있는데 편집만 맡기고 싶은 경우"
            ]
          },
          steps: {
            "title": "숏폼 제작 진행 방식",
            "items": [
              {
                "t": "후킹 설계",
                "d": "숏폼은 첫 2초에서 대부분이 이탈합니다. 어떤 장면으로 시작할지부터 정하고 촬영 구성을 짭니다."
              },
              {
                "t": "현장 촬영",
                "d": "세로 화면 기준으로 촬영합니다. 한 번 방문해 여러 편 분량을 확보하는 방식으로 진행합니다."
              },
              {
                "t": "편집·자막",
                "d": "소리를 끄고 보는 시청자를 기준으로 자막과 리듬을 맞춰 편집합니다."
              },
              {
                "t": "업로드·반응 확인",
                "d": "어떤 편이 저장·공유가 많았는지 확인하고 다음 회차 구성에 반영합니다."
              }
            ]
          },
          faq: {
            "title": "자주 묻는 질문",
            "items": [
              {
                "q": "한 번 촬영으로 몇 편까지 나오나요?",
                "a": "구성에 따라 다르지만 현장 상황이 허락하면 한 번 방문으로 여러 편 분량을 확보하는 방식으로 진행합니다. 사전 기획 단계에서 목표 편수를 정하고 그에 맞춰 촬영합니다."
              },
              {
                "q": "인스타 릴스와 유튜브 쇼츠를 같이 올려도 되나요?",
                "a": "네. 동일 소스로 두 플랫폼에 맞게 내보내드립니다. 다만 플랫폼마다 반응이 다르므로 초반에는 양쪽 데이터를 함께 보시는 것을 권합니다."
              },
              {
                "q": "촬영 없이 편집만 맡길 수 있나요?",
                "a": "가능합니다. 보유하신 원본을 전달해주시면 편집만 진행하는 단가로 작업해드립니다."
              },
              {
                "q": "저희 직원이 찍은 영상도 쓸 수 있나요?",
                "a": "쓸 수 있습니다. 다만 세로 화면과 흔들림 여부에 따라 결과 차이가 커서, 촬영 가이드를 먼저 전달드립니다."
              }
            ]
          },
          title: "숏폼 영상 제작",
          seoTitle: "광주 숏폼 영상 제작 (릴스·쇼츠)",
          seoDesc: "광주 숏폼 영상 제작. 유튜브 쇼츠·인스타그램 릴스·틱톡용 세로 영상을 기획부터 촬영·편집까지 제작합니다. 첫 3초 후킹과 전환 구조로 매장·브랜드 홍보에 맞춘 숏폼을 만듭니다.",
          subtitle: "Short Form Video Production",
          desc: "SNS에서 살아남는 숏폼 영상 제작, 핵심인 거 모르는 사람도 있나요?",
          heroImage: "/services/shortform.jpg",
          introTitle: "핵심인 거 모르는 사람도 있나요..?",
          introText:
            "혹시 그거 아시나요? 짧은 영상은 이제 인스타그램에서만 사용하고 있지 않습니다. 네이버, 유튜브, 틱톡 등 현재 SNS에서 가장 큰 영향력을 가지고 있습니다. 숏폼 제작 서비스는 더퍼스트제너레이션에서 릴스를 직접 기획부터 편집까지 진행하는 서비스입니다. 소비자의 구매 포인트 분석을 통해 구매전환이 이루어질 수 있도록 제작해 드립니다.",
          pricing: [], // 가격 비공개 — 영상 분량·카테고리·섭외 대상에 따라 달라 상담 후 견적 (2026-11-24)
        },
        {
          id: "service-3",
          forWhom: {
            "title": "이런 분께 권합니다",
            "items": [
              "신규 매장을 열어 단기간에 인지도를 올려야 하는 경우",
              "광고 티가 나는 콘텐츠로는 반응이 없었던 경우",
              "어떤 크리에이터가 우리 업종에 맞는지 판단이 어려운 경우",
              "광주·전남 지역 고객에게 집중적으로 알리고 싶은 경우"
            ]
          },
          steps: {
            "title": "섭외 진행 방식",
            "items": [
              {
                "t": "타깃 정리",
                "d": "알리려는 대상이 누구인지부터 좁힙니다. 연령대와 지역에 따라 맞는 채널이 완전히 달라집니다."
              },
              {
                "t": "크리에이터 매칭",
                "d": "소속 크리에이터 24명의 시청자층과 과거 협업 반응을 기준으로 후보를 제안드립니다."
              },
              {
                "t": "콘텐츠 기획",
                "d": "광고처럼 보이지 않으면서 핵심 메시지가 남도록 구성을 잡습니다."
              },
              {
                "t": "촬영·업로드",
                "d": "크리에이터 채널 톤에 맞춰 제작하고 업로드까지 진행합니다."
              },
              {
                "t": "반응 정리",
                "d": "조회수와 함께 댓글·문의 흐름을 정리해 전달드립니다."
              }
            ]
          },
          faq: {
            "title": "자주 묻는 질문",
            "items": [
              {
                "q": "어떤 크리에이터가 있는지 미리 볼 수 있나요?",
                "a": "네. 홈페이지에 소속 크리에이터 24명의 채널과 팔로워 수를 공개하고 있습니다. 상담 시 업종에 맞는 후보를 추려 제안드립니다."
              },
              {
                "q": "섭외 비용은 어떻게 책정되나요?",
                "a": "크리에이터의 채널 규모와 콘텐츠 형태(숏폼·롱폼), 촬영 범위에 따라 달라집니다. 상담 후 후보별로 안내드립니다."
              },
              {
                "q": "원하는 대사를 넣을 수 있나요?",
                "a": "핵심 메시지는 반드시 반영합니다. 다만 대본을 그대로 읽는 방식은 반응이 크게 떨어지기 때문에, 채널 톤에 맞춰 자연스럽게 녹이는 방향을 권해드립니다."
              },
              {
                "q": "우리 지역이 아닌 곳도 가능한가요?",
                "a": "가능합니다. 다만 지역 기반 채널은 해당 지역 시청자 비중이 높아, 광주·전남권 홍보에서 효율이 가장 좋습니다."
              }
            ]
          },
          title: "인플루언서 섭외",
          seoTitle: "인플루언서 섭외·마케팅 대행",
          seoDesc: "인플루언서 섭외·마케팅 대행. 소속 크리에이터 24명의 시청자층을 기준으로 업종에 맞는 채널을 매칭하고, 광고 티 나지 않는 콘텐츠 기획부터 촬영·업로드·반응 정리까지 진행합니다. 광주·전남 매장 홍보에 효과적입니다.",
          subtitle: "Influencer Marketing",
          desc: "영향력 있는 인플루언서들을 빠른 일정으로 섭외해드립니다.",
          heroImage: "/services/promo-video.jpg",
          introTitle: "전문가의 편집스타일은 뭐가 다를까요?",
          introText:
            '혹시 그거 아시나요? 요즘 영상 하나 잘 만들면, 브랜드 인지도가 확 올라갑니다. 지금 유행하는 편집 스타일, 그 흐름을 정확히 읽고 있어야 가능한 이야기죠. 더퍼스트제너레이션은 트렌디한 영상미와 빠른 전달력을 갖춘 전문 영상 편집 대행 서비스를 제공합니다. 기획부터 편집, 자막 디자인까지 "딱 요즘 스타일"이 필요하다면, 바로 저희입니다.',
          pricing: [], // 가격 비공개 — 영상 분량·카테고리·섭외 대상에 따라 달라 상담 후 견적 (2026-11-24)
        },
        {
          id: "service-4",
          forWhom: {
            "title": "이런 분께 권합니다",
            "items": [
              "회사 소개서만으로는 설명이 부족하다고 느끼는 기업",
              "제품의 사용 장면을 눈으로 보여줘야 설득이 되는 경우",
              "채용·투자·입찰 등 특정 목적에 쓸 영상이 필요한 경우",
              "기존 홍보 영상이 오래되어 교체가 필요한 경우"
            ]
          },
          steps: {
            "title": "제작 진행 방식",
            "items": [
              {
                "t": "목적 확인",
                "d": "영상을 어디에 쓸지부터 확인합니다. 홈페이지용, 채용용, 전시회용은 길이와 구성이 전부 다릅니다."
              },
              {
                "t": "기획안 전달",
                "d": "촬영 전에 구성안과 예상 장면을 문서로 전달드리고 확인을 받습니다."
              },
              {
                "t": "촬영",
                "d": "현장·인터뷰·제품 컷을 목적에 맞춰 촬영합니다. 필요 시 드론과 스튜디오 촬영을 병행합니다."
              },
              {
                "t": "편집·수정",
                "d": "1차 편집본을 확인하신 뒤 수정 요청을 반영합니다."
              },
              {
                "t": "납품",
                "d": "용도별 규격(가로·세로, 길이)으로 함께 내보내드립니다."
              }
            ]
          },
          faq: {
            "title": "자주 묻는 질문",
            "items": [
              {
                "q": "제작 기간은 얼마나 걸리나요?",
                "a": "기획 확정 이후 통상 15일 내외로 진행됩니다. 촬영 회차와 출연자 일정에 따라 달라질 수 있어 상담 시 일정을 함께 조율합니다."
              },
              {
                "q": "수정은 몇 번까지 가능한가요?",
                "a": "3회까지 반영해드립니다. 다만 방향 자체를 바꾸는 수정은 기획 단계에서 잡는 편이 결과가 좋아, 기획안 확인을 꼼꼼히 부탁드립니다."
              },
              {
                "q": "드론 촬영도 포함되나요?",
                "a": "필요한 경우 진행합니다. 촬영 지역의 비행 허가 여부를 사전에 확인한 뒤 일정을 잡습니다."
              },
              {
                "q": "영상 저작권은 누구에게 있나요?",
                "a": "납품된 영상의 사용 권한은 클라이언트에 있습니다. 홈페이지·SNS·전시 등 용도 제한 없이 사용하실 수 있습니다."
              }
            ]
          },
          title: "기업 홍보 영상 제작",
          seoTitle: "광주 기업 홍보 영상 제작",
          seoDesc: "광주 기업 홍보 영상 제작. 회사 소개 영상, 제품·서비스 홍보 영상, 인터뷰·브랜드 필름을 기획부터 촬영·편집까지 제작합니다. 유튜브·SNS·행사 등 쓰임새에 맞춰 완성합니다.",
          subtitle: "Corporate Video",
          desc: "브랜드의 가치를 영상으로 전달합니다.",
          heroImage: "/services/video-editing.jpg",
          introTitle: "프로덕션을 거쳐 수치 분석까지",
          introText:
            "혹시 그거 아시나요? 요즘 영상은 그냥 '예쁘게'만 만들면 안 됩니다. 기획부터 촬영, 편집, 자막, 음악, 콘텐츠 전략까지 요즘 유행하는 영상 제작의 모든 과정, 더퍼스트제너레이션에서 올인원으로 제공합니다. 콘텐츠 하나를 만들더라도 브랜드의 목적, 고객의 반응, SNS 알고리즘까지 전부 고려해서 제작해야 제대로 퍼질 수 있습니다.",
          pricing: [], // 가격 비공개 — 영상 분량·카테고리·섭외 대상에 따라 달라 상담 후 견적 (2026-11-24)
        },
      ],
    },
  },

  // ───────────────────────────────────────────────────────────── Portfolio
  portfolio: {
    seo: {
      title: "광주 영상 제작 사례·포트폴리오",
      description:
        "광주 영상 제작 사례 모음. 맛집·푸드 콘텐츠부터 기업 홍보영상, 비즈니스 인터뷰까지 더퍼스트제너레이션이 실제로 제작한 영상을 직접 확인해 보세요.",
    },
    hero: {
      eyebrow: "Portfolio",
      headline: "백문이\n불여일견",
      subhead: "눈으로 직접 확인하시는 것이 좋습니다.",
    },
    filters: {
      items: [
        { name: "전체" },
        { name: "푸드" },
        { name: "일상" },
        { name: "홍보영상" },
        { name: "비즈니스" },
      ],
    },
    projects: {
      moreLabel: "제작 사례 더 보기",
      items: [
        { videoId: "Ub3Wi5MKbcI", category: "홍보영상", title: "프리모모터스 회사 홍보 영상", creator: "빛고을스타", desc: "기업의 서비스 흐름을 1화 구성으로 풀어낸 브랜드 홍보 영상. 기획·촬영·편집 전 과정 진행." },
        { videoId: "RuF7v9K-Qac", category: "푸드", title: "담양 국수거리 맛집 검증", creator: "아직 무명감독이지만", desc: "현장 검증 포맷의 맛집 콘텐츠. 몰입도를 유지하는 컷 편집과 자막 구성에 집중." },
        { videoId: "k9OJDQQ3Crs", category: "홍보영상", title: "긋시아케어링 요양원 홍보 영상", creator: "빛고을스타", desc: "요양 시설의 신뢰감을 전달하기 위해 공간과 종사자 중심으로 촬영한 홍보 영상." },
        { videoId: "RYGg_WwEPkc", category: "비즈니스", title: "32살에 150억 CEO가 된 이유", creator: "성공인사이드", desc: "사업가 인터뷰 콘텐츠. 서사 구조를 설계해 끝까지 이탈 없이 보게 만드는 편집." },
        { videoId: "gYeA97-rdbk", category: "비즈니스", title: "보트 출고하는 날, 선주님과 첫 항해", creator: "원다마린산업", desc: "출고 현장을 선주와 함께 담아 제품에 대한 신뢰를 보여주는 선박 제조사 브랜드 콘텐츠." },
        { videoId: "2f4wo1po2MI", category: "푸드", title: "전복 손질부터 전복버터구이까지", creator: "바다다 장주선", desc: "집에서 바로 따라 할 수 있도록 손질 과정을 단계별로 보여주는 요리 콘텐츠." },
        { videoId: "kmsxR9iq8Dg", category: "일상", title: "관광객이 끊이지 않는 담양 죽녹원", creator: "옥빈관 인숙이", desc: "3대째 담양 한정식집을 이어가는 사장님이 직접 소개하는 지역 명소 콘텐츠." },
        { videoId: "91koGLbtAdQ", category: "푸드", title: "광주에서 가장 매운 함흥식 냉면", creator: "광주일번 인싸영감", desc: "단정적 후킹 문장으로 시작해 클릭률을 높인 광주 맛집 콘텐츠." },
        { videoId: "6HE9piaR9zU", category: "홍보영상", title: "칭찬모아 서비스 홍보 영상", creator: "칭찬모아", desc: "타깃(원장)의 문제 상황에서 출발해 해결책을 제시하는 구성의 서비스 홍보 영상." },
        { videoId: "jFswrZtc4_I", category: "홍보영상", title: "안자고곱창 오픈 광고 영상", creator: "스커드", desc: "신규 오픈 매장의 인지도 확보를 목표로 제작한 광고 영상." },
        { videoId: "t3CiTdjY2hE", category: "푸드", title: "첨단 돌짜장 맛집 소개", creator: "1분 광주맛집", desc: "등장 컷의 임팩트로 초반 이탈을 잡은 숏폼 맛집 콘텐츠." },
        { videoId: "hAYRu6sdANA", category: "홍보영상", title: "올댓뷰티아카데미 광고 영상", creator: "스커드", desc: "교육 기관의 커리큘럼과 현장 분위기를 담은 광주 지역 광고 영상." },
        { videoId: "pp2CMg6DTGM", category: "일상", title: "덕자회·덕자찜 먹방", creator: "수드래곤형님", desc: "수산물 전문 크리에이터의 현장 먹방. 재료의 질감을 살린 촬영." },
        { videoId: "Y6qX9NDxAAM", category: "비즈니스", title: "남들은 안하는 일", creator: "인생역쩐", desc: "43살에 찾은 의외의 돈벌이. 인물의 전환점을 따라가며 편집한 비즈니스 인터뷰." },
        { videoId: "EWSLTiMcxUo", category: "푸드", title: "가족·연인과 가볼 나주 맛집", creator: "아직 무명감독이지만", desc: "방문 상황을 구체적으로 제안해 저장률을 높인 맛집 콘텐츠." },
        { videoId: "EHdhUTT_3ng", category: "비즈니스", title: "2대째 농사지은 나주 배 당도 검증", creator: "제대로농수산", desc: "검증 포맷으로 신뢰를 쌓는 농산물 브랜딩 콘텐츠." },
        { videoId: "86w43p_3ND4", category: "비즈니스", title: "벤처기업인증 방법과 혜택 총정리", creator: "경영컨설턴트 주하준", desc: "대표라면 알아야 할 인증 제도를 한 편으로 정리한 정보형 비즈니스 콘텐츠." },
        { videoId: "6Y6ahn6hL1E", category: "푸드", title: "충장로 숨은 양꼬치 맛집", creator: "1분 광주맛집", desc: "골목 진입 컷으로 공간의 분위기를 먼저 전달한 광주 맛집 영상." },
      ],
    },
  },

  // ───────────────────────────────────────────────────────────── Column
  column: {
    seo: {
      title: "미디어 인사이트 칼럼 — 유튜브·숏폼 운영 노하우",
      description:
        "유튜브 채널 성장, 숏폼 제작, 인플루언서 마케팅 노하우. 크리에이터 24명·누적 조회수 3억 1천만 회의 실제 운영 경험에서 나온 인사이트를 공유합니다.",
    },
    hero: {
      eyebrow: "Insights",
      headline: "미디어 인사이트",
      subhead: "크리에이터 24명, 누적 조회수 3억 1천만 회의 운영 경험에서 나온 인사이트를 공유합니다.",
    },
    detail: {
      backLabel: "칼럼 목록으로",
      readMore: "READ MORE",
      relatedTitle: "함께 읽어보면 좋은 글",
      tocLabel: "목차",
      readingUnit: "분 분량",
      notFoundTitle: "글을 찾을 수 없습니다",
      ctaHeadline: "콘텐츠로 성장할 준비가 되셨나요?",
      ctaSubhead: "채널 진단부터 제작까지, 무엇이 필요한지 함께 정리해드립니다.",
      ctaButton: "상담 받기",
    },
    list: {
      intro: [
        "이 칼럼은 광주에서 유튜브 채널을 운영하고 영상을 제작하면서 실제로 겪은 것들을 정리한 기록입니다. 일반론보다는 상담과 작업 현장에서 반복해서 나온 질문에 답하는 쪽에 가깝습니다.",
      ],
      readMore: "READ MORE →",
      items: [
        {
          badge: "MCN 인사이트",
          title: "크리에이터 24명, 누적 조회수 3억 1천만: 광주에서 만든 숫자입니다",
          desc: "MCN은 정확히 무슨 일을 할까요? 채널 기획부터 광고 연결까지, 크리에이터와 함께 성장하는 구조를 공개합니다.",
          date: "2026.06.15",
          slug: "gwangju-mcn-numbers",
          sections: [
            [
              "MCN은 정확히 무슨 일을 하나요",
              [
                "MCN을 '유튜버 소속사'로만 아는 분이 많습니다. 실제로 하는 일은 훨씬 넓습니다. 채널의 방향을 잡고, 매 회차 콘텐츠를 기획하고, 촬영과 편집을 진행하고, 광고주와 크리에이터를 연결합니다.",
                "크리에이터 입장에서는 콘텐츠에만 집중할 수 있습니다. 광고주 입장에서는 이미 검증된 채널에 한 번에 접근할 수 있습니다. 양쪽의 시간을 아껴주는 것이 MCN의 본질적인 역할입니다."
              ]
            ],
            [
              "광주에서 만든 숫자",
              [
                "더퍼스트제너레이션은 광주를 기반으로 소속 크리에이터 24명과 함께합니다. 이들의 누적 조회수는 3억 1천만 회, 총합 팔로워는 72만 명입니다.",
                "맛집과 푸드가 가장 큰 축이고 그 외에 반려동물, 사업가 인터뷰, 농수산물 유통, 헬스처럼 분야가 나뉘어 있습니다. 분야가 나뉘어 있다는 점은 광고주에게 특히 중요합니다. 알리려는 대상이 다르면 맞는 채널도 완전히 달라지기 때문입니다."
              ]
            ],
            [
              "조회수보다 먼저 보는 지표",
              [
                "조회수는 결과이지 목적이 아닙니다. 저희가 채널을 진단할 때 가장 먼저 확인하는 것은 유입 경로와 시청 지속 시간입니다.",
                "어떤 검색어로 들어왔는지, 어느 구간에서 나갔는지를 알아야 다음 영상에서 무엇을 바꿔야 할지가 나옵니다. 조회수만 보면 잘 된 영상이 왜 잘 됐는지 끝내 알 수 없고, 그러면 같은 성과를 두 번 만들지 못합니다."
              ]
            ],
            [
              "지역 기반이라는 강점",
              [
                "서울 업체에 맡기면 촬영 한 번에 출장비와 일정 조율이 따라붙습니다. 자주 못 가면 콘텐츠가 얇아집니다.",
                "지역에 기반을 두면 현장을 자주 갈 수 있고, 자주 갈 수 있으면 콘텐츠의 밀도가 올라갑니다. 광주·전남 지역 사업자에게는 이 차이가 그대로 결과로 이어집니다."
              ]
            ],
            [
              "크리에이터를 모으는 기준",
              [
                "팔로워 숫자만 보고 영입하지 않습니다. 채널의 시청자층이 명확한지, 콘텐츠를 꾸준히 만들 수 있는 사람인지를 먼저 봅니다.",
                "숫자는 광고 단가를 정할 때 쓰는 지표일 뿐입니다. 실제로 광고 효과를 만드는 것은 그 채널을 신뢰하는 시청자가 얼마나 되는지입니다."
              ]
            ],
            [
              "함께 일한다는 의미",
              [
                "저희는 크리에이터를 관리 대상으로 보지 않습니다. 채널이 성장해야 저희도 의미가 있기 때문에, 방향을 함께 정하고 결과를 함께 봅니다.",
                "광고주에게도 같은 기준을 적용합니다. 한 번 집행하고 끝나는 관계보다, 반응을 확인하고 다음을 조정하는 관계가 양쪽 모두에게 남는 것이 많습니다."
              ]
            ]
          ],
        },
        {
          badge: "채널 성장",
          title: "유튜브 7년의 결론: 채널이 크는 속도는 '구조'가 결정합니다",
          desc: "열심히만 올리는 채널과 설계된 채널의 성장 곡선은 다릅니다. 직접 운영하며 검증한 채널 설계 원칙을 정리했습니다.",
          date: "2026.03.25",
          slug: "youtube-7years-structure",
          sections: [
            [
              "열심히 올리는데 왜 안 클까",
              [
                "유튜브를 7년 하면서 가장 많이 본 실패 유형은 게으름이 아닙니다. 오히려 반대입니다.",
                "매주 성실하게 올리는데 조회수가 제자리인 채널이 훨씬 많습니다. 문제는 양이 아니라 구조입니다."
              ]
            ],
            [
              "구조가 없다는 것의 의미",
              [
                "구조가 없는 채널은 영상마다 시청자가 다릅니다. 이번엔 맛집, 다음엔 일상, 그다음엔 정보. 각 영상은 나쁘지 않은데 채널에는 아무것도 쌓이지 않습니다.",
                "유튜브는 '이 채널을 누구에게 보여주면 되는가'를 학습해야 추천을 시작합니다. 매번 다른 주제를 올리면 그 판단 근거를 주지 않은 셈입니다."
              ]
            ],
            [
              "먼저 정해야 하는 세 가지",
              [
                "채널을 시작하기 전에 세 가지를 정합니다. 첫째, 어떤 검색어로 들어오게 할 것인가. 둘째, 들어온 사람이 다음에 볼 영상은 무엇인가. 셋째, 그 사람이 구독할 이유는 무엇인가.",
                "이 셋이 이어지면 영상 한 편의 성과가 채널 전체로 옮겨갑니다. 이어지지 않으면 잘 된 영상 하나가 그냥 그것으로 끝납니다."
              ]
            ],
            [
              "편집 퀄리티는 생각보다 뒤에 있다",
              [
                "편집이 화려하면 좋지만, 그것 때문에 채널이 크는 경우는 드뭅니다. 시청자는 예쁜 자막을 보려고 들어오지 않습니다.",
                "먼저 볼 이유가 있어야 하고, 그다음에 끝까지 볼 이유가 있어야 합니다. 편집은 두 번째 문제를 푸는 도구이지 첫 번째 문제의 답이 아닙니다."
              ]
            ],
            [
              "속도는 구조가 결정한다",
              [
                "같은 편수를 올려도 구조가 잡힌 채널은 3개월 차부터 유입 경로가 정리되기 시작합니다.",
                "구조가 없으면 1년을 올려도 매번 처음부터 다시 시작합니다. 채널이 크는 속도를 결정하는 건 결국 이 구조입니다."
              ]
            ],
            [
              "지금 채널을 점검하는 방법",
              [
                "가장 빠른 점검법은 최근 영상 10개의 제목을 나란히 써보는 것입니다. 하나의 주제로 묶이면 구조가 있는 것이고, 제각각이면 없는 것입니다.",
                "묶이지 않는다면 새 영상을 올리기 전에 방향부터 다시 잡는 편이 결과적으로 빠릅니다."
              ]
            ]
          ],
        },
        {
          badge: "숏폼",
          title: "콘텐츠 하나로 달라지는 경쟁력과 힘",
          desc: "광주 맛집 쇼츠가 수백만 조회수를 만드는 이유. 후킹·전개·CTA로 이어지는 전환형 숏폼 구조를 공개합니다.",
          date: "2026.02.10",
          slug: "content-as-competitiveness",
          sections: [
            [
              "이제는 검색부터 시작한다",
              [
                "사람들은 매장에 가기 전에, 제품을 사기 전에, 업체를 고르기 전에 먼저 찾아봅니다.",
                "그때 나오는 것이 없으면 후보에서 빠집니다. 좋은 회사인지 아닌지 이전에, 발견되는 회사인지가 먼저입니다."
              ]
            ],
            [
              "콘텐츠는 영업사원처럼 일한다",
              [
                "한 번 만든 영상은 사라지지 않습니다. 검색에 걸려 있는 동안 계속 노출되고, 새벽에도 문의를 만듭니다.",
                "광고는 돈을 넣는 동안만 돌지만 콘텐츠는 쌓입니다. 이 차이가 1년, 2년이 지나면 되돌리기 어려운 격차로 벌어집니다."
              ]
            ],
            [
              "작은 회사일수록 유리한 이유",
              [
                "콘텐츠는 예산 규모로만 이기는 싸움이 아닙니다. 대기업이 못 하는 것이 분명히 있습니다.",
                "대표가 직접 나와서 말하는 것, 현장을 그대로 보여주는 것, 결정을 빨리 바꾸는 것. 규모가 작을수록 이 세 가지가 쉽습니다."
              ]
            ],
            [
              "'보여줄 게 없다'는 오해",
              [
                "상담에서 가장 자주 듣는 말이 '우리는 보여줄 게 없다'입니다. 그런데 매일 하는 일이 밖에서는 처음 보는 장면인 경우가 대부분입니다.",
                "어떤 재료를 쓰는지, 어떻게 만드는지, 왜 그렇게 하는지. 익숙해서 안 보이는 것이 대부분 콘텐츠가 됩니다."
              ]
            ],
            [
              "한 편이 여러 곳에서 일한다",
              [
                "잘 만든 영상 한 편은 홈페이지, 인스타그램, 유튜브, 상담 자료, 심지어 채용 공고에서까지 쓰입니다.",
                "제작 단계에서 용도를 미리 정해두면 가로·세로 규격과 길이를 함께 뽑을 수 있어 추가 비용 없이 활용 범위가 넓어집니다."
              ]
            ],
            [
              "언제 시작해야 하나",
              [
                "콘텐츠는 쌓이는 자산이라 늦게 시작할수록 불리합니다. 완벽한 기획을 기다리다 1년을 보내는 경우를 자주 봅니다.",
                "방향만 정해졌다면 시작하는 편이 낫습니다. 데이터는 올려봐야 나오고, 조정은 데이터가 있어야 가능합니다."
              ]
            ]
          ],
        },
        {
          badge: "광고·브랜디드",
          title: "광고는 레퍼런스가 전부입니다: 눈으로 확인시켜야 팔립니다",
          desc: "브랜드 광고 영상을 맡기기 전 반드시 봐야 할 것. 좋은 광고 레퍼런스를 구별하는 기준을 정리했습니다.",
          date: "2026.01.20",
          slug: "ad-needs-reference",
          sections: [
            [
              "말로 하는 설명의 한계",
              [
                "'좋습니다', '믿을 만합니다'라는 말은 아무 정보도 주지 않습니다.",
                "듣는 사람은 이미 같은 말을 수십 번 들었습니다. 설득이 되려면 눈으로 확인시켜야 합니다."
              ]
            ],
            [
              "레퍼런스가 하는 일",
              [
                "레퍼런스는 결과물을 보여주는 것 이상의 역할을 합니다. 이 업체가 어떤 수준으로 일하는지, 우리 업종을 이해하는지, 비슷한 문제를 풀어본 적이 있는지를 한 번에 전달합니다.",
                "저희가 홈페이지에 제작 사례를 전부 공개하는 이유가 여기에 있습니다. 설명을 길게 쓰는 것보다 영상 한 편을 보여주는 편이 빠릅니다."
              ]
            ],
            [
              "광고 영상에도 같은 원리가 적용된다",
              [
                "제품 광고에서 가장 강한 장면은 제품을 예쁘게 찍은 컷이 아니라 실제로 쓰는 장면입니다.",
                "음식이라면 먹는 장면, 장비라면 작동하는 장면. 시청자는 설명을 믿지 않고 장면을 믿습니다."
              ]
            ],
            [
              "기획 단계에서 가장 오래 붙잡는 질문",
              [
                "광고를 만들 때 저희가 가장 오래 고민하는 질문은 '무엇을 보여줄 것인가'입니다.",
                "보여줄 장면이 정해지면 나머지는 기술 문제입니다. 정해지지 않으면 아무리 잘 찍어도 남는 게 없습니다."
              ]
            ],
            [
              "후기와 사례의 차이",
              [
                "후기는 남의 말이고 사례는 눈에 보이는 결과입니다. 둘 다 필요하지만 무게가 다릅니다.",
                "후기만 잔뜩 있고 실제 결과물이 없으면 오히려 의심을 삽니다. 사례를 먼저 갖추고 후기를 붙이는 순서가 자연스럽습니다."
              ]
            ],
            [
              "지금 당장 만들 수 있는 레퍼런스",
              [
                "거창한 촬영이 아니어도 됩니다. 작업 과정, 사용 전후, 실제 사용 장면은 지금도 찍을 수 있습니다.",
                "중요한 것은 완성도보다 '확인 가능한가'입니다. 확인시키지 못하는 광고는 아무리 다듬어도 팔리지 않습니다."
              ]
            ]
          ],
        },
        {
          badge: "로컬 마케팅",
          title: "사장님이 인플루언서 마케팅으로 매출을 올리는 법",
          desc: "지역 기반 크리에이터와의 협업은 비용 대비 효과가 다릅니다. 로컬 인플루언서 마케팅 실전 가이드입니다.",
          date: "2025.12.05",
          slug: "influencer-marketing-for-owners",
          sections: [
            [
              "광고 티가 나면 안 본다",
              [
                "협찬 콘텐츠가 실패하는 가장 큰 이유는 대본입니다.",
                "사장님이 원하는 문장을 그대로 읽게 하면 시청자는 3초 만에 알아챕니다. 알아채는 순간 영상은 그대로 끝납니다."
              ]
            ],
            [
              "채널 선택이 절반이다",
              [
                "팔로워가 많은 채널이 항상 맞는 것은 아닙니다. 20대 여성이 주 시청자인 채널에 40대 대상 제품을 올리면 숫자는 나와도 매출은 안 나옵니다.",
                "저희가 섭외 전에 시청자층부터 확인하는 이유입니다. 도달 범위보다 도달 대상이 먼저입니다."
              ]
            ],
            [
              "지역 채널의 효율",
              [
                "광주 매장이라면 전국 대상 채널보다 광주·전남 시청자 비중이 높은 채널이 훨씬 유리합니다.",
                "조회수는 적어도 실제로 방문할 수 있는 사람에게 닿기 때문입니다. 같은 비용이면 이쪽이 남는 게 많습니다."
              ]
            ],
            [
              "메시지는 하나만",
              [
                "한 영상에 전하고 싶은 말을 여러 개 넣으면 결국 아무것도 안 남습니다.",
                "가격이면 가격, 신메뉴면 신메뉴 하나만 정하시는 편이 좋습니다. 나머지는 다음 회차로 미루면 됩니다."
              ]
            ],
            [
              "한 번으로 끝내지 않기",
              [
                "협찬 한 편으로 매출이 바뀌는 경우는 드뭅니다. 첫 회차는 테스트로 보시는 편이 정확합니다.",
                "반응이 온 채널을 확인한 뒤 그 방향으로 이어가는 것이 훨씬 효율적입니다. 데이터를 남기는 것을 첫 목표로 잡으시길 권합니다."
              ]
            ],
            [
              "결과를 어떻게 확인할까",
              [
                "조회수만 보면 판단이 어렵습니다. 영상이 올라간 날의 문의 수, 저장 수, 댓글의 질문 내용을 함께 보셔야 합니다.",
                "특히 댓글에서 '어디예요?', '영업시간이요?' 같은 질문이 나온다면 조회수와 무관하게 잘 된 콘텐츠입니다."
              ]
            ]
          ],
        },
        {
          badge: "채널 시작",
          title: "유튜브 채널 0에서 시작하기: 첫 90일 성장 로드맵",
          desc: "구독자 0에서 시작하는 채널을 위한 90일 플랜. 무엇을, 어떤 순서로 해야 하는지 단계별로 안내합니다.",
          date: "2025.11.12",
          slug: "youtube-first-90-days",
          sections: [
            [
              "0~30일: 방향을 정하는 기간",
              [
                "첫 달에 조회수를 기대하면 대부분 포기합니다. 이 기간의 목표는 성과가 아니라 방향입니다.",
                "누구에게 보여줄 것인지, 어떤 검색어로 들어오게 할 것인지, 어떤 포맷으로 갈 것인지를 정합니다. 영상은 이 방향을 확인하는 도구입니다."
              ]
            ],
            [
              "30~60일: 반복 가능한 포맷 만들기",
              [
                "방향이 정해지면 같은 포맷을 반복합니다. 매번 새로운 시도를 하면 무엇이 통했는지 알 수 없습니다.",
                "포맷을 고정하고 소재만 바꾸면 비교가 가능해지고, 제작 시간도 회차가 갈수록 크게 줄어듭니다."
              ]
            ],
            [
              "60~90일: 데이터로 조정",
              [
                "이 시점이면 유입 경로와 시청 지속 시간 데이터가 쌓입니다.",
                "어떤 제목이 클릭됐는지, 어느 구간에서 이탈했는지를 보고 조정합니다. 여기서부터 채널이 방향을 잡기 시작합니다."
              ]
            ],
            [
              "첫 영상은 무엇으로 할까",
              [
                "가장 자신 있는 주제로 시작하시는 것을 권합니다. 완성도가 낮아도 아는 이야기를 하면 말이 자연스럽습니다.",
                "첫 영상이 잘 되는 경우는 거의 없습니다. 첫 영상의 목적은 성과가 아니라 다음 영상을 만드는 것입니다."
              ]
            ],
            [
              "90일 동안 하지 말아야 할 것",
              [
                "구독자 수를 매일 확인하는 것, 조회수가 안 나온다고 포맷을 바꾸는 것, 다른 채널을 그대로 따라 하는 것.",
                "세 가지 모두 데이터가 쌓이기 전에 판단을 내리게 만듭니다. 최소 3개월은 같은 방향으로 가면서 데이터를 모으는 편이 결과가 좋습니다."
              ]
            ],
            [
              "90일 이후에 생기는 것",
              [
                "3개월을 채우면 어떤 소재가 반응이 좋은지 감이 생깁니다. 이 감은 남의 조언으로는 얻을 수 없습니다.",
                "그때부터는 편수를 늘리든 퀄리티를 올리든 판단이 훨씬 쉬워집니다. 90일은 그 판단 근거를 만드는 기간입니다."
              ]
            ]
          ],
        },
      ],
    },
  },

  // ───────────────────────────────────────────────────────────── Web Development
  webDev: {
    seo: {
      title: "크리에이터 자사몰·웹사이트 제작",
      description:
        "유튜버·인플루언서를 위한 자사몰, 브랜드 웹사이트, 클래스·멤버십 판매 페이지 제작. 기획부터 디자인·개발·오픈 후 운영까지 더퍼스트제너레이션이 함께합니다.",
    },
    hero: {
      eyebrow: "Web Development",
      title: "팬을,\n내 사이트의 고객으로.",
      accent: "고객",
      subhead:
        "조회수는 플랫폼에 쌓이지만, 매출은 내 사이트에 쌓입니다.\n크리에이터를 아는 팀이 자사몰과 웹사이트를 만듭니다.",
      button: "웹 개발 상담 신청",
    },
    why: {
      eyebrow: "Why",
      headline: "왜 내 사이트가\n필요할까요?",
      accent: "내 사이트",
      subhead: "채널이 커질수록, 플랫폼 밖에도 내 자리가 있어야 합니다.",
      items: [
        {
          title: "수수료와 정책에 묶인 매출",
          desc: "오픈마켓·플랫폼 판매는 수수료와 정책이 바뀔 때마다 남는 돈이 달라집니다. 자사몰에서는 가격과 혜택을 직접 정합니다.",
        },
        {
          title: "알고리즘이 바뀌면 끊기는 관계",
          desc: "추천이 끊기면 팬과의 연결도 끊깁니다. 내 사이트에 쌓인 회원과 구매 데이터는 플랫폼이 바뀌어도 남습니다.",
        },
        {
          title: "링크 하나로는 부족한 첫인상",
          desc: "협업 제안을 받을 때도, 상품을 팔 때도 브랜드를 보여줄 곳이 필요합니다. 프로필 링크 너머의 공식 창구를 만듭니다.",
        },
        {
          title: "팬심이 구매로 이어지는 동선",
          desc: "영상에서 본 그 상품을 몇 번의 클릭 안에 살 수 있어야 합니다. 콘텐츠에서 구매까지 끊기지 않게 동선을 설계합니다.",
        },
      ],
    },
    build: {
      eyebrow: "What we build",
      headline: "크리에이터에게 필요한\n사이트를 만듭니다.",
      accent: "필요한",
      subhead: "채널의 성격과 판매하려는 것에 맞춰 구성을 제안드립니다.",
      items: [
        {
          icon: "shop",
          title: "자사몰",
          desc: "굿즈, 자체 제작 상품, 공동구매 상품을 직접 판매하는 쇼핑몰. 결제·배송·회원 관리까지 갖춥니다.",
        },
        {
          icon: "brand",
          title: "브랜드·포트폴리오 사이트",
          desc: "크리에이터 소개, 대표 콘텐츠, 협업 문의를 한곳에 모은 공식 홈페이지.",
        },
        {
          icon: "class",
          title: "클래스·멤버십 판매 페이지",
          desc: "강의, 전자책, 유료 멤버십처럼 지식과 경험을 상품으로 판매하는 페이지.",
        },
        {
          icon: "launch",
          title: "런칭·공구 랜딩 페이지",
          desc: "신상품 런칭이나 기간 한정 공구에 맞춘 한 페이지. 영상 속 링크에서 바로 구매로 이어집니다.",
        },
      ],
    },
    process: {
      eyebrow: "Workflow",
      headline: "작업 프로세스",
      accent: "프로세스",
      steps: [
        { step: "01", title: "상담", desc: "채널과 판매하려는 상품, 목표를 듣고 필요한 사이트의 형태를 정합니다." },
        { step: "02", title: "기획", desc: "메뉴 구조와 상품 구성, 구매 동선을 담은 기획안을 먼저 전달드립니다." },
        { step: "03", title: "디자인 시안", desc: "채널의 분위기를 살린 메인 시안을 확인하신 뒤 다음 단계로 넘어갑니다." },
        { step: "04", title: "개발", desc: "PC와 모바일 어디서든 깨지지 않게 만들고, 결제·회원 기능을 연결합니다." },
        { step: "05", title: "오픈·운영", desc: "오픈 후에도 상품 등록, 수정, 이벤트 페이지 같은 운영을 이어서 도와드립니다." },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      headline: "자주 묻는 질문",
      accent: "질문",
      subhead: "궁금한 점이 더 있다면 상담에서 편하게 물어보세요.",
      items: [
        {
          q: "비용은 어떻게 되나요?",
          a: "사이트 형태와 기능, 상품 수에 따라 달라 상담 후 견적을 안내드립니다. 문의 폼에 원하시는 사이트를 적어주시면 더 정확하게 안내드릴 수 있습니다.",
        },
        {
          q: "제작 기간은 얼마나 걸리나요?",
          a: "페이지 수와 기능에 따라 달라집니다. 상담 단계에서 오픈 희망일을 함께 듣고 일정을 맞춰 잡습니다.",
        },
        {
          q: "상품 등록이나 수정은 제가 직접 할 수 있나요?",
          a: "네. 관리자 화면에서 상품, 가격, 공지 등을 직접 수정하실 수 있게 만들고 사용법도 안내드립니다.",
        },
        {
          q: "영상 제작·채널 운영과 함께 맡길 수 있나요?",
          a: "가능합니다. 영상에서 사이트로 이어지는 흐름까지 함께 설계해 콘텐츠와 판매가 따로 놀지 않게 합니다.",
        },
        {
          q: "이미 쓰고 있는 쇼핑몰도 리뉴얼할 수 있나요?",
          a: "네. 기존 사이트를 먼저 살펴보고, 유지할 부분과 바꿀 부분을 나눠 리뉴얼 방향을 제안드립니다.",
        },
      ],
    },
    cta: {
      eyebrow: "Web Development",
      headline: "내 채널에 맞는 사이트,\n상담부터 시작하세요.",
      subhead: "채널과 판매하려는 것을 알려주시면 맞는 구성과 견적을 안내드립니다.",
      button: "웹 개발 상담 신청",
      secondary: "서비스 소개 보기",
      secondaryTo: "/service",
    },
  },

  // ───────────────────────────────────────────────────────────── Pricing
  pricing: {
    compare: {
      title: "한눈에 비교",
      featureLabel: "포함 항목",
      included: "포함",
      excluded: "미포함",
      swipeHint: "좌우로 밀어 비교해 보세요",
    },
    seo: {
      title: "영상 제작 비용·가격 안내",
      description:
        "광주 영상 제작 비용 안내. 유튜브 채널 운영 대행·영상 편집 단독 패키지의 가격과 구성을 공개하고, 숏폼·인플루언서·기업 홍보 영상은 상담 후 맞춤 견적으로 안내합니다.",
    },
    hero: {
      eyebrow: "Pricing",
      headline: "가격이\n궁금하신가요?",
      subhead: "옵션은 더하고, 부담은 줄였습니다.\n투명한 가격으로 안내드립니다.",
    },
    videoSection: {
      title: "유튜브 패키지",
      staffLabel: "참여 인원:",
      periodLabel: "제작 기간:",
      packages: videoPackages,
    },
    // 숏폼은 영상 분량·카테고리에 따라 공수가 달라 고정가 대신 "이 외 서비스"에서 견적 안내 (2026-11-24)
    shortformSection: {
      title: "숏폼 패키지",
      packages: [],
    },
    otherSection: {
      title: "이 외 서비스",
      packages: otherPackages,
    },
  },

  // ───────────────────────────────────────────────────────────── Contact
  contact: {
    seo: {
      title: "영상 제작 문의·견적 상담",
      description:
        "광주 영상 제작·유튜브 채널 운영 상담 문의. 프로젝트 내용을 남겨주시면 담당자가 빠르게 연락드립니다. 광주광역시 서구 매월2로15번길 16, 010-5208-0048.",
    },
    hero: {
      headline: "Contact Us",
      subhead: "성공적인 프로젝트의 시작, 더퍼스트제너레이션과 함께하세요.",
    },
    info: {
      sectionTitle: "Get in Touch",
      items: [
        { title: "Email", value: "dlwjdghks1107@naver.com" },
        { title: "Phone", value: "010-5208-0048" },
        { title: "Address", value: "광주광역시 서구 매월2로15번길 16 매월종합상가 205동 3층 330호" },
        { title: "Business Hours", value: "Mon - Fri, 10:00 - 19:00" },
      ],
    },
    form: {
      sectionTitle: "프로젝트 문의",
      notice:
        "더퍼스트제너레이션은 무엇보다 진정성을 원합니다. 상세하고 정확하게 작성해주셔야 정확한 상담이 가능합니다.",
      brandLabel: "브랜드명",
      brandPlaceholder: "브랜드 / 회사명을 입력해주세요",
      managerLabel: "담당자 성함",
      managerPlaceholder: "홍길동",
      positionLabel: "담당자 직책",
      positionPlaceholder: "예) 마케팅팀 매니저 (선택)",
      phoneLabel: "연락처",
      phonePlaceholder: "010-0000-0000",
      channelLabel: "운영 중인 채널 URL",
      channelPlaceholder: "https://youtube.com/@yourchannel",
      bizLabel: "현재 운영 중인 기업·사업체 소개",
      bizPlaceholder: "어떤 사업을 하고 계신지 간단히 소개해주세요.",
      benchLabel: "벤치마킹 중인 채널 URL",
      benchPlaceholder: "참고하고 싶은 채널이 있다면 남겨주세요.",
      budgetLabel: "투자 가능한 월 예산",
      budgetPlaceholder: "선택해주세요",
      budgetOptions: [
        { value: "over_30m", label: "3,000만원 이상" },
        { value: "20_30m", label: "2,000만원 ~ 3,000만원" },
        { value: "10_20m", label: "1,000만원 ~ 2,000만원" },
        { value: "3_10m", label: "300만원 ~ 1,000만원" },
        { value: "under_3m", label: "300만원 이하" },
      ],
      serviceLabel: "어떤 서비스를 원하시나요?",
      servicePlaceholder: "선택해주세요",
      serviceOptions: [
        { value: "ad", label: "광고·브랜디드 콘텐츠 문의" },
        { value: "creator", label: "크리에이터 소속 문의" },
        { value: "production", label: "유튜브 영상 제작 문의" },
        { value: "management", label: "유튜브 채널 매니지먼트 문의" },
        { value: "web", label: "자사몰·웹사이트 개발 문의" },
        { value: "etc", label: "기타 문의" },
      ],
      reasonLabel: "더퍼스트제너레이션에게 의뢰하신 이유",
      reasonPlaceholder: "저희를 선택해주신 이유를 알려주세요.",
      goalLabel: "유튜브를 운영하는 가장 큰 이유",
      goalPlaceholder: "유튜브를 통해 이루고 싶은 목표를 적어주세요.",
      sourceLabel: "더퍼스트제너레이션을 어떻게 알게 되셨나요?",
      sourcePlaceholder: "선택해주세요",
      sourceOptions: [
        { value: "naver", label: "네이버 검색" },
        { value: "blog", label: "블로그" },
        { value: "community", label: "온라인 커뮤니티" },
        { value: "referral", label: "지인 추천" },
        { value: "google", label: "구글" },
        { value: "etc", label: "기타" },
      ],
      consentLabel: "개인정보 수집 및 이용에 동의합니다.",
      submitButton: "작성 완료",
      steps: ["기본 정보", "채널 정보", "의뢰 내용"],
      optionalBadge: "선택",
      requiredBadge: "필수",
      submitNote: "문의 및 작업량이 많아 순차적으로 답변드립니다.",
    },
    aside: {
      headline: "콘텐츠 상담,\n지금 시작하세요.",
      lead: "채널과 목표를 알려주시면",
      leadStrong: "맞는 방향과 구성",
      leadTail: "을 제안해 드립니다.",
      openLabel: "지금 상담 가능해요",
      closedLabel: "운영 시간 외 · 남겨주시면 순차 회신",
      hours: { days: [1, 2, 3, 4, 5], open: 10, close: 19 },
      sentTitle: "문의가 접수되었습니다",
      sentBody: "소중한 문의 감사합니다. 담당자가 순차적으로 빠르게 답변드리겠습니다.",
      promises: [
        "만족하실 때까지 수정 작업",
        "99% 직접 제작 · 외주 없음",
        "촬영 전 기획안 먼저 전달",
      ],
    },
  },

  // ───────────────────────────────────────────────────────────── NotFound
  notFound: {
    seo: { title: "페이지를 찾을 수 없음" },
    main: {
      code: "404",
      headline: "Page Not Found",
      body: "요청하신 페이지를 찾을 수 없습니다.\n입력하신 주소가 정확한지 다시 한 번 확인해주세요.",
      homeButton: "Back to Home",
    },
  },

  // ───────────────────────────────────────────────────────────── Privacy
  privacy: {
    seo: {
      title: "개인정보처리방침",
      description: "더퍼스트제너레이션 홈페이지의 개인정보 수집·이용, 처리 위탁, 행태정보(Google Analytics) 수집에 관한 안내입니다.",
    },
    headline: "개인정보처리방침",
    intro:
      "더퍼스트제너레이션(이하 '회사')은 「개인정보 보호법」에 따라 이용자의 개인정보를 보호하고, 관련 고충을 원활하게 처리하기 위해 다음과 같이 개인정보처리방침을 둡니다.",
    sections: [
      {
        title: "1. 수집하는 개인정보 항목",
        body: [
          "홈페이지 문의 양식을 통해 아래 항목을 수집합니다.",
          "필수: 브랜드·회사명, 담당자 성함, 연락처, 운영 중인 채널 URL, 사업체 소개, 벤치마킹 채널 URL, 월 예산, 희망 서비스, 의뢰 이유, 유튜브 운영 목표, 유입 경로",
          "선택: 담당자 직책",
        ],
      },
      {
        title: "2. 수집·이용 목적",
        body: ["문의 내용 확인, 상담 및 견적 안내, 계약 진행을 위한 연락에 이용합니다."],
      },
      {
        title: "3. 보유 및 이용 기간",
        body: [
          "수집 목적이 달성되면 지체 없이 파기합니다. 다만 관계 법령에 따라 보존해야 하는 경우 해당 법령에서 정한 기간 동안 보관합니다.",
        ],
      },
      {
        title: "4. 개인정보 처리 위탁",
        body: [
          "문의 내용을 담당자에게 전달하기 위해 이메일 발송 서비스 Resend(Resend, Inc.)를 이용합니다.",
        ],
      },
      {
        title: "5. 행태정보의 수집·이용",
        body: [
          "회사는 서비스 이용 통계 분석을 위해 Google LLC의 웹 분석 서비스(Google Analytics)를 이용합니다.",
          "이 과정에서 쿠키를 통해 방문 페이지, 이용 기기, 접속 지역 등 개인을 식별할 수 없는 행태정보가 수집될 수 있습니다.",
          "이용자는 브라우저 설정에서 쿠키 저장을 거부하거나, Google Analytics 차단 브라우저 부가기능(https://tools.google.com/dlpage/gaoptout)을 설치해 수집을 거부할 수 있습니다.",
        ],
      },
      {
        title: "6. 이용자의 권리",
        body: [
          "이용자는 언제든지 자신의 개인정보 열람·정정·삭제·처리정지를 요청할 수 있으며, 아래 연락처로 요청하시면 지체 없이 조치합니다.",
        ],
      },
      {
        title: "7. 개인정보 보호책임자",
        body: ["책임자: 대표 이정환", "연락처: 010-5208-0048", "이메일: dlwjdghks1107@naver.com"],
      },
    ],
    effectiveDate: "시행일: 2026년 12월 18일",
  },

  // ───────────────────────────────────────────────────────────── Global
  global: {
    site: {
      siteName: "더퍼스트제너레이션",
      defaultTitle: "더퍼스트제너레이션 | 세상을 사로잡는 콘텐츠 제작 파트너",
      defaultDescription:
        "더퍼스트제너레이션은 영상 제작·크리에이터 매니지먼트·광고 콘텐츠를 원스톱으로 제공하는 광주 기반 MCN 전문 기업입니다.",
      siteUrl: "https://thefirstmcn.com",
      ogImage: "/og-image.png",
    },
    header: {
      brand: "THE FIRST GENERATION",
      nav: [
        { name: "회사 소개", path: "/company" },
        { name: "서비스 소개", path: "/service" },
        { name: "웹 개발", path: "/web" },
        { name: "제작 사례", path: "/portfolio" },
        { name: "칼럼", path: "/column" },
        { name: "가격 안내", path: "/pricing" },
        { name: "문의하기", path: "/contact" },
      ],
      cta: { label: "상담 신청", badge: "매월 20건 한정", path: "/contact" },
      menuLabel: "메뉴",
      themeToggleAria: "Toggle Theme",
    },
    footer: {
      brand: "THE FIRST GENERATION",
      tagline:
        "We create impactful media that drives growth.\nYour partner in digital transformation.",
      ctaButton: "Contact Us",
      ctaSecondary: "제작 사례 보기",
      ctaSecondaryPath: "/portfolio",
      servicesLabel: "서비스",
      menu: [
        {
          title: "회사",
          links: [
            { name: "회사 소개", path: "/company" },
            { name: "제작 사례", path: "/portfolio" },
            { name: "웹 개발", path: "/web" },
            { name: "가격 안내", path: "/pricing" },
          ],
        },
        {
          title: "인사이트",
          links: [
            { name: "칼럼", path: "/column" },
            { name: "문의하기", path: "/contact" },
          ],
        },
      ],
      socials: [
        { type: "instagram", label: "Instagram", href: "https://www.instagram.com/thefirstmcn/" },
        { type: "youtube", label: "YouTube", href: "https://www.youtube.com/@thefirstmcn" },
        { type: "naver", label: "네이버 블로그", href: "https://blog.naver.com/thefirstmcn" },
      ],
      addressLabel: "Address",
      address: "광주광역시 서구 매월2로15번길 16 매월종합상가 205동 3층 330호",
      contactLabel: "Contact",
      phone: "Tel: 010-5208-0048",
      email: "E-mail: dlwjdghks1107@naver.com",
      infoLabel: "Info",
      businessName: "상호명: 더퍼스트제너레이션 | 대표: 이정환",
      businessNumber: "사업자 등록 번호: 867-08-02746",
      copyright: "Copyright ⓒ 2026 THE FIRST GENERATION. All Rights Reserved.",
      termsLink: "Terms of Use",
      termsPath: "/policy",
      privacyLink: "Privacy Policy",
      privacyPath: "/privacy",
    },
  },
};

/** Deep clone helper so callers can mutate without affecting defaults. */
export function cloneDefaults(key) {
  const src = key ? defaults[key] : defaults;
  return JSON.parse(JSON.stringify(src));
}
