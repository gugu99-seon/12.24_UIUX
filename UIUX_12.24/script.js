"use strict";

const app = document.querySelector("#app");
const assetPath = "assets/";
const views = {
  splash: { id: "1010:9712", title: "OLIUNI" },
  "onboarding-1": { id: "1010:9677", title: "함께하는 공간, 각자의 편안함" },
  "onboarding-2": { id: "1010:9643", title: "우리 집에 자연스럽게 연결되는 가구" },
  "onboarding-3": { id: "1010:9604", title: "가구로 연결되는 우리의 일상" },
  home: { id: "1010:7592", title: "Home", tab: "home" },
  shop: { id: "1010:7857", title: "Shop", tab: "shop" },
  "stories-pets": { id: "1010:8282", title: "Stories", tab: "stories" },
  "stories-interior": { id: "1010:8181", title: "Stories", tab: "stories" },
  "care-furniture": { id: "1010:8383", title: "CARE", tab: "care" },
  "care-guide": { id: "1010:8488", title: "CARE", tab: "care" },
};
const symbols = {
  logo: "8b9ddffcd05d2d42.svg",
  wordmark: "40e1a897c7971063.svg",
  bell: "022f0e940e159d75.svg",
  bed: "891976edeec7ade1.svg",
  plus: "e6a7ffb73787ff39.svg",
  listBack: "e8be377ba07a8a3d.svg",
  listFront: "f912cb12370d814e.svg",
  calendar: "ae24e90f8aa12682.svg",
  search: "0581fbd6df5d53ac.svg",
  pencil: "34d3ca15c39848d6.svg",
  library: "7c6acec9f01b5ef0.svg",
  tune: "fe2a344a40af3438.svg",
  compose: "dae17d532b001344.svg",
  composePlus: "1d3a36a35a09d371.svg",
  more: "df5454b3935e8833.svg",
  storyMore: "6847342772e7fd54.svg",
  arrowWhite: "9426d127b93eb3fd.svg",
  skip: "fa81c36a0ce37ce4.svg",
  furniture: "d1ce8c12994e4a3b.svg",
  petHouseShadow: "3265f2dee6815681.svg",
  heart: "5e63851612580202.svg",
  heartOn: "b25161fef85e642d.svg",
  bookmark: "cd941f3293db2160.svg",
  bookmarkOn: "e7e0fc8ed7c04c88.svg",
};
const photos = {
  homeHero: "65efc0238c984d25.png",
  petBed: "666aea45ba3f4cf6.png",
  petHouse: "db937250b1f04006.png",
  storage: "ee4327c1f5234c1c.png",
  offerBanner: "ecb488abaad40082.png",
  homePetStory: "05d51a1ece6dadca.png",
  livingRoom: "7908786930b59810.png",
  specialOffer: "9a751904d1870976.png",
  shopPetBed: "a03c2c5510b50a85.png",
  scratchPanel: "7c01b6e7eca97d87.png",
  cabinet: "ddd73b14f6799332.png",
  stairs: "b3133f82f4d3c3d5.png",
  storiesPets: "13fed414e94755c2.png",
  storiesInterior: "591d714d670f6c52.png",
  storyBed: "a6597fc6c0176876.png",
  storySofa: "1ea9b45afebd181e.png",
  careHouse: "e048a040a0e7e7c8.png",
  careTable: "96494a3a3cdc9d59.png",
  careChair: "84f7a4fa91d8a697.png",
  fabric: "99d7d0c413b87f12.png",
  nest: "a0140c872596aa3d.png",
  guideHouse: "44ce1945f3b396da.png",
  guideTable: "0c821232ab45d878.png",
  guideChair: "e61a71bcde02d62b.png",
  material: "322dcc4e32aa7518.png",
  introSide: "7e84e0c2a7be978c.png",
  introMain: "1fc1b62514febe84.png",
  introCare: "198a7d5c23e7dae6.png",
  introModular: "6b3f91c29f8fe265.png",
  introProduct: "f0bda509098089ad.png",
};
const products = {
  bed: { name: "모듈형 펫베드", tags: "#모듈형　#커버분리", photo: photos.petBed },
  house: { name: "모듈형 펫하우스", tags: "#모듈형　#커버분리", photo: photos.petHouse },
  storage: { name: "확장형 수납 모듈", tags: "#모듈형　#수납", photo: photos.storage },
  panel: { name: "스크래치 보호 패널", tags: "#교체형　#보호", photo: photos.scratchPanel },
  cabinet: { name: "밀착형 슬림 서랍장", tags: "#수납　#하우스", photo: photos.cabinet },
  stairs: { name: "저상형 계단", tags: "#안전　#관절보호", photo: photos.stairs },
};
const careItems = [
  {
    key: "house", name: "모듈형 펫하우스", photo: photos.careHouse, guidePhoto: photos.guideHouse,
    description: "공간에 맞춰 연결하고 확장하는 펫하우스", guide: "모듈을 연결해 쉼터를<br>만들어 보세요.",
  },
  {
    key: "table", name: "사이드 테이블", photo: photos.careTable, guidePhoto: photos.guideTable,
    description: "수납과 반려동물의 휴식 공간을 담은 협탁", guide: "상판은 소품을 올리고<br>하부는 쉼터로 활용하세요.",
  },
  {
    key: "chair", name: "라운지 체어", photo: photos.careChair, guidePhoto: photos.guideChair,
    description: "사이드 테이블과 연결하여 확장 가능한 의자", guide: "사이드 테이블과 연결해<br>휴식 공간을 넓혀 보세요.",
  },
];
const careTopics = [
  ["커버 세탁", "e8c192d2378e5393.svg"], ["쿠션 관리", "6ba256af57aaf2d5.svg"],
  ["원목 관리", "31954e1979add22b.svg"], ["오염 제거", "f331c2cc9232ca44.svg"],
  ["냄새 관리", "0e257a35da883c0a.svg"], ["연결부 점검", "c71670b2f55012a9.svg"],
];
const stories = [
  { key: "bed", title: "우리 집 가장 편안한 자리", body: "햇살이 들어오는 창가, 우리 아이가 가장 좋아하는 휴식 공간이에요.", photo: photos.storyBed },
  { key: "sofa", title: "우리 아이의 작은 쉼터", body: "마음 편히 쉴 수 있도록 아늑한 공간을 만들어 주었어요.", photo: photos.storySofa },
];
const setup = [
  { title: "함께하는 공간,<br>각자의 편안함", body: "함께하는 순간도, 각자의 공간도<br>소중하게 이어지는 일상을 만나보세요" },
  { title: "우리 집에 자연스럽게<br>연결되는 가구", body: "따로 두거나 하나로 연결할 수 있어요<br>우리 집에 맞는 가구 조합을 찾아보세요" },
  { title: "가구로 연결되는<br>우리의 일상", body: "우리 집에 어울리는 가구를 찾고 관리하며,<br>서로의 취향과 영감을 나눠보세요" },
];
const navItems = [
  ["home", "Home", "home", "9732226ba7976478.svg", "a4786867d7fe8528.svg"],
  ["care", "Care", "care-furniture", "ea500038028cf37c.svg", "0639ad0ca1b1e82e.svg"],
  ["shop", "Shop", "shop", "8bc1886ff363a64f.svg", "43e1965c70952d7e.svg"],
  ["stories", "Stories", "stories-pets", "660626082fb68abd.svg", "f08e4ab1416431eb.svg"],
  ["my", "My", "", "57da8226ba31dc43.svg", ""],
];
const selected = new Set();
try {
  for (const key of JSON.parse(localStorage.getItem("oliuni-favorites") || "[]")) {
    if (typeof key === "string") selected.add(key);
  }
} catch {
  // The app still works when browser storage is disabled.
}

let currentView = "";
let splashTimer;
let scrollTarget;
let pendingMotion = "";

function img(file, className = "", alt = "") {
  return `<img class="${className}" src="${assetPath}${file}" alt="${alt}" draggable="false">`;
}

function icon(name, className = "") {
  return img(symbols[name], `icon ${className}`);
}

function missing(label, content, className = "") {
  return `<button type="button" class="unlinked ${className}" aria-label="${label}" aria-pressed="false" data-unlinked>${content}</button>`;
}

function goLink(route, content, className = "", attributes = "") {
  return `<a href="#${route}" class="${className}" ${attributes}>${content}</a>`;
}

function actionIcon(name, label) {
  return missing(label, icon(name), "icon-button");
}

function statusBar() {
  return `<div class="status-bar" aria-hidden="true">
    <span class="status-time">12:34</span>
    <span class="status-indicators">
      <span class="cellular"><i></i><i></i><i></i><i></i></span>
      <span class="wifi"><i></i></span>
      <span class="battery"></span>
    </span>
  </div>`;
}

function topBar(view) {
  if (view === "home") {
    return `<header class="top-bar home-top">
      <h1 class="brand" aria-label="OLIUNI">${icon("logo")}${icon("wordmark")}</h1>
      ${actionIcon("bell", "알림")}
    </header>`;
  }
  const tab = views[view].tab;
  const tools = {
    shop: actionIcon("search", "상품 검색"),
    stories: actionIcon("search", "스토리 검색") + actionIcon("pencil", "스토리 작성") + actionIcon("library", "스토리 보관함"),
    care: "",
  };
  return `<header class="top-bar"><h1>${views[view].title}</h1><div class="header-tools">${tools[tab]}</div></header>`;
}

function bottomNav(active) {
  const links = navItems.map(([key, label, route, normal, highlighted]) => {
    const isActive = active === key;
    const art = img(isActive ? highlighted : normal);
    const paw = key === "shop" ? `<span class="shop-paw">${(isActive
      ? ["1a61aed5cc5c1d0f.svg", "c0222c87748e4f47.svg", "b07a778e9a7c360a.svg", "d9a0b74c114e4e3c.svg", "a7dc5aa7662739c7.svg"]
      : ["b6a1a918ec66d2b9.svg", "58a9684dcc5067d5.svg", "033c463f0019795b.svg", "8ef4fdbc23f6fe42.svg", "79c1a19c4c0e02f1.svg"]
    ).map(file => img(file)).join("")}</span>` : "";
    const content = `<span class="nav-icon">${art}${paw}</span><span>${label}</span>`;
    if (!route) return missing(label, content, "nav-item");
    return goLink(route, content, `nav-item${isActive ? " is-current" : ""}`, isActive ? 'aria-current="page"' : "");
  });
  return `<nav class="bottom-nav" aria-label="하단 메뉴">${links.join("")}</nav>`;
}

function more(label, route, iconName = "more", transition = "") {
  const inner = `<span>MORE</span>${icon(iconName)}`;
  return route
    ? goLink(route, inner, "more", `aria-label="${label}" data-motion="${transition}"`)
    : missing(label, inner, "more");
}

function sectionTitle(title, action) {
  return `<div class="section-title"><h2>${title}</h2>${action}</div>`;
}

function toggleMark(kind, key, label, showCount = false) {
  const active = selected.has(`${kind}:${key}`);
  return `<button type="button" class="mark mark-${kind}" data-mark="${kind}" data-key="${key}"
    aria-label="${label}" aria-pressed="${active}">${icon(active ? `${kind}On` : kind)}${showCount ? `<span>${Number(active)}</span>` : ""}</button>`;
}

function swatches(shop = false) {
  return `<span class="swatches" aria-hidden="true">
    ${["8fd4edc081616d0b.png", "666aea45ba3f4cf6.png", "aee1b167e929fcc9.png"].map(file =>
      `<span>${shop ? `<i>${img(file)}</i>` : img(file)}</span>`).join("")}
  </span>`;
}

function productCard(key, display, overrides = {}) {
  const product = { ...products[key], ...overrides };
  const picture = img(product.photo, "product-photo");
  const home = display === "home";
  const cardLink = home
    ? goLink("shop", picture, "product-picture", `aria-label="${product.name} Shop에서 보기"`)
    : missing(`${product.name} 상세`, picture, "product-picture");
  const tags = home ? `<span>${product.tags}</span>` : `<span class="shop-tags">${product.tags.split(/\s+/)
    .map(tag => `<span>${tag}</span>`).join("")}</span>`;
  const price = home ? "" : `<div class="price"><b>10%</b><strong>259,000</strong>${display === "feature" ? "<s>259,000</s>" : ""}</div>`;
  const classes = ["product-card", display];
  if (product.rounded) classes.push("has-rounded-photo");
  if (product.wideMeta) classes.push("has-wide-meta");
  return `<article class="${classes.join(" ")}">
    ${cardLink}
    <div class="product-info">
      ${home ? swatches() : ""}
      <div class="product-meta">${tags}${toggleMark("heart", `product-${product.markKey ?? key}`, `${product.name} 좋아요`)}</div>
      <h3>${product.name}</h3>
      ${price}
      ${home ? "" : swatches(true)}
    </div>
  </article>`;
}

function rail(cards, label, progress = false) {
  return `<div class="horizontal-rail" tabindex="0" aria-label="${label}">${cards.join("")}</div>
    ${progress ? '<div class="rail-progress" aria-hidden="true"><i></i></div>' : ""}`;
}

function homeScreen() {
  const homeCards = ["bed", "house", "storage", "house"].map((key, index) =>
    productCard(key, "home", index === 2 ? { tags: "#모듈형　#커버분리" } : {}));
  const miniStories = [
    ["stories-pets", photos.homePetStory, "반려동물", "우리 집 가장 편안한 자리"],
    ["stories-interior", photos.livingRoom, "인테리어", "함께 살아가는 우리 집"],
    ["stories-pets", photos.homePetStory, "반려동물", "우리 집 가장 편안한 자리"],
  ].map(([route, photo, category, title]) => goLink(route,
    `${img(photo)}<span class="mini-tag">${category}</span><strong>${title}</strong>`, "mini-story"));
  return `<div class="home-content">
    <section class="home-hero">
      ${img(photos.homeHero, "home-hero-photo")}
      <div class="home-hero-shade"></div>
      <div class="home-hero-copy">
        <p class="eyeline">Connecting Spaces. Expanding Possibilities.</p>
        <h2>공간을 잇고, 일상을 넓히다.</h2>
        <p>함께하는 편안함과 각자의 쉼,<br>사람과 반려동물을 위한 새로운 공간을 제안합니다.</p>
        ${missing("브랜드 이야기", "브랜드 이야기 →", "hero-link")}
      </div>
    </section>
    <section class="home-actions" aria-label="빠른 메뉴">
      ${missing("가구 등록", `<span class="register-mark">${icon("bed")}${icon("plus", "add")}</span>가구 등록`, "quick-action register")}
      ${goLink("care-furniture", `<span class="stack-mark">${icon("listBack")}${icon("listFront", "front")}</span>가구 목록`, "quick-action inventory")}
      ${missing("출석", `${icon("calendar")}출석`, "quick-action attendance")}
    </section>
    <section class="home-section">
      ${sectionTitle("우리 집에 더하는 편안함", more("Shop 추천상품 보기", "shop", "more", "up"))}
      <div class="section-rule">${img("aea4827fab4ba51b.svg")}</div>
      ${rail(homeCards, "홈 추천 상품")}
    </section>
    <section class="home-section home-stories">
      ${missing("신규 회원 혜택", `${img(photos.offerBanner)}<span>신규 회원 혜택 EVENT</span>
        <p>지금 가입하고<br><b>웰컴 혜택</b>을 받아보세요!</p>`, "event-banner")}
      <h2>나누고 싶은 일상의 순간</h2>
      <div class="home-story-intro"><p>평범한 하루 속 소중한 순간을 나누어 보세요</p>${more("Stories 더 보기", "stories-pets", "storyMore", "side")}</div>
      <div class="section-rule">${img("79841e837e2657b5.svg")}</div>
      ${rail(miniStories, "홈 스토리")}
    </section>
    <section class="home-section home-offers">
      ${sectionTitle("지금 만나는 특별한 혜택", more("특별한 혜택 더 보기", "", "storyMore"))}
      ${missing("함께하는 공간, 더 특별한 혜택", `${img(photos.specialOffer)}
        <span class="offer-text"><strong>함께하는 공간, 더 특별한 혜택</strong><span>당신과 반려동물을 위한 작은 선물을 준비했어요</span><small>1 / 4</small></span>`, "offer-card")}
    </section>
  </div>`;
}

function shopScreen() {
  const recommended = [
    productCard("house", "compact", { tags: "#시즌별　#커버분리", rounded: true }),
    productCard("storage", "compact"),
    ...["shop-bed-2", "bed", "shop-bed-3"].map(markKey => productCard("bed", "feature", {
      photo: photos.shopPetBed,
      markKey,
      wideMeta: markKey === "bed",
    })),
  ];
  const living = ["panel", "cabinet", "stairs"].map(key => productCard(key, "compact"));
  return `<div class="shop-content"><section class="shop-intro">
      <div class="shop-hero">${img(photos.livingRoom)}</div>
      <h2>함께하는 공간을 완성하다</h2>
      <div class="shop-intro-copy">
        <p>사람과 반려동물의 편안한 일상을 위한</p>
        <p>모듈형 가구를 만나보세요.</p>
      </div>
    </section>
    ${[["취향으로 채우는 공간", recommended, "shop-recommendations"], ["함께 쓰는 거실 가구", living, "shop-living"]].map(([title, cards, sectionClass]) =>
      `<section class="shop-section ${sectionClass}">${sectionTitle(title, more(`${title} 더 보기`))}
        <div class="section-rule">${img("aea4827fab4ba51b.svg")}</div>
        ${rail(cards, title, true)}
      </section>`).join("")}</div>`;
}

function tabs(entries, active, className = "") {
  return `<div class="tabs ${className}" aria-label="카테고리">${entries.map(([route, label, motion = ""]) =>
    goLink(route, label, `tab${active === route ? " is-current" : ""}`,
      `data-motion="${motion}"${active === route ? ' aria-current="page"' : ""}`)).join("")}</div>`;
}

function storiesScreen(view) {
  const pets = view === "stories-pets";
  const title = pets ? "저마다의 공간,<br>함께하는 이야기" : "나만의 취향으로<br>완성하는 공간";
  const subtitle = pets ? "당신과 반려동물의 소중한 일상을 기록해 보세요." : "우리 집을 꾸미는 새로운 아이디어를 찾아보세요.";
  const hero = pets ? photos.storiesPets : photos.storiesInterior;
  const categoryTabs = tabs([["stories-pets", "반려동물"], ["stories-interior", "인테리어"]], view);
  return `<div class="stories-content">
    <section class="stories-hero ${pets ? "pets" : "interior"}">
      ${img(hero, "stories-hero-photo")}
      <div class="stories-shade"></div>
      <div class="stories-hero-copy"><h2>${title}</h2><p>${subtitle}</p></div>
    </section>
    <div class="stories-controls">
      ${categoryTabs}
      ${missing("스토리 필터", `${icon("tune")}<span>필터</span>`, "filter-button")}
    </div>
    <div class="stories-list">
      ${stories.map(story => `<article class="story-card">
        ${missing(story.title, img(story.photo, "story-photo"), "story-picture")}
        <h3>${story.title}</h3>
        <p>${story.body}</p>
        <div class="story-byline"><span>유구리</span><time datetime="2026-12-15">2026.12.15</time></div>
        <div class="story-marks">${toggleMark("heart", `story-${story.key}`, `${story.title} 좋아요`, true)}
          ${toggleMark("bookmark", `story-${story.key}`, `${story.title} 저장`, true)}</div>
      </article>`).join("")}
    </div>
  </div>`;
}

function careTabs(view) {
  return tabs([["care-furniture", view === "care-guide" ? "My furniture" : "My Furniture", "side"],
    ["care-guide", "Care Guide", "side"]], view, "care-tabs");
}

function furnitureScreen() {
  return `${careTabs("care-furniture")}
    <section class="furniture-section">
      <div class="furniture-intro">
        <div><h2>소중하게, 오래도록</h2><p>소중한 가구를 등록하고,<br>더 편리한 관리를 시작해 보세요.</p></div>
        ${missing("가구 등록하기", `<span class="furniture-register-icon">${icon("furniture")}</span>가구 등록`, "furniture-register")}
      </div>
      ${careItems.map(item => goLink("care-guide", `<span class="furniture-photo ${item.key}">
        ${item.key === "house" ? img(symbols.petHouseShadow, "furniture-shadow") : ""}
        ${img(item.photo, "furniture-product")}
      </span>
        <span class="furniture-copy"><strong>${item.name}</strong><span>${item.description}</span></span>`, "furniture-card", `data-scroll="guide-${item.key}"`)).join("")}
      ${missing("내 가구 모두 보기", `내 가구 모두 보기${icon("arrowWhite")}`, "primary-action")}
    </section>
    <section class="compatible">
      <h2>연결할수록 넓어지는 일상</h2>
      <p>등록된 가구와 호환되는 제품을 만나보세요.</p>
      ${more("호환 가구 Shop에서 보기", "shop", "more")}
      <div class="section-rule">${img("062577774e03da94.svg")}</div>
      <h3>나의 호환 가구</h3>
      <div class="compatible-grid">
        ${goLink("shop", `${img(photos.fabric)}<span><b>교체형</b></span><strong>데일리 패브릭 커버</strong>`, "compatible-card")}
        ${goLink("shop", `${img(photos.nest)}<span><b>휴식형</b><b>독립형</b></span><strong>네스트 펫쿠션</strong>`, "compatible-card")}
      </div>
    </section>`;
}

function guideScreen() {
  return `${careTabs("care-guide")}
    <section class="guide-products">
      <header class="guide-heading"><h2>제품 이용 방법</h2><p>구매한 가구의 활용법을 살펴보세요.</p></header>
      ${careItems.map(item => `<div id="guide-${item.key}">${missing(`${item.name} 이용 방법`,
        `<span class="guide-card-copy"><strong>${item.name}</strong><span>${item.guide}</span></span>
          <span class="guide-card-photo ${item.key}">${img(item.guidePhoto)}</span>`, "guide-card")}</div>`).join("")}
    </section>
    <section class="guide-care">
      <header class="guide-heading"><h2>세탁·관리 방법</h2><p>소재와 부품에 맞는 관리 방법을 확인하세요</p></header>
      <div class="guide-grid">
        ${careTopics.map(([title, file]) => missing(title, `${img(file)}<span>${title}</span>`, "guide-topic")).join("")}
      </div>
      ${missing("소재별 관리 안내", `${img(photos.material)}
        <span><strong>소재별 관리 안내</strong><small>관리 전 제품 라벨을 먼저<br>확인해 보세요!</small></span>`, "material-card")}
      ${missing("설치 및 A/S 신청하기", `설치 및 A/S 신청하기${icon("arrowWhite")}`, "primary-action service-action")}
    </section>`;
}

function splashScreen() {
  return `<section class="splash" aria-label="OLIUNI 시작 화면">
    ${img(photos.storySofa, "splash-photo")}
    <span class="splash-overlay"></span>
    <div class="splash-inner">
      ${img("7abae91fc1673d6d.svg", "splash-line")}
      <div class="splash-copy"><h1>OLIUNI</h1><p>공간을 잇고, 일상을 넓히다.</p></div>
    </div>
  </section>`;
}

function onboardingArt(step) {
  if (step === 3) {
    return `<div class="onboard-art orbit-art" aria-hidden="true">
      ${img("eb9db11eba25757b.svg", "orbit-halo")}
      ${img("4c2bf77eadbb8bc7.svg", "orbit-ring orbit-outer")}
      ${img("7a588edfbe5df487.svg", "orbit-ring orbit-middle")}
      ${img("55c4bd7f381a85bc.svg", "orbit-ring orbit-inner")}
      ${img(photos.storyBed, "orbit-center")}
      <div class="orbit-bubble orbit-shop">${img(photos.introProduct)}<span>가구 발견</span></div>
      <div class="orbit-bubble orbit-stories">${img(photos.storySofa)}<span>일상 공유</span></div>
      <div class="orbit-bubble orbit-care">${img(photos.introCare)}<span>가구 관리</span></div>
      ${img("3b912d247f5429a1.svg", "orbit-dot orbit-dot-lower")}
      ${img("b38c728d119b6037.svg", "orbit-dot orbit-dot-upper")}
    </div>`;
  }
  const one = step === 1;
  return `<div class="onboard-art collage collage-${step}" aria-hidden="true">
    ${img("3cd9e9532d845168.svg", "collage-halo")}
    <div class="photo-card photo-rear-left">${img(photos.storySofa)}</div>
    <div class="photo-card photo-rear-right">${img(one ? photos.introSide : photos.introCare)}</div>
    <div class="photo-card photo-front">
      <div>${img(one ? photos.storyBed : photos.petBed, "photo-base")}
        ${img(one ? photos.introMain : photos.introModular, "photo-overlay")}</div>
      ${one ? "" : "<strong>모듈형 펫가구</strong><small>독립 사용 · 모듈 연결</small>"}
    </div>
    ${one ? '<span class="floating-label floating-left">각자의 쉼</span>' : ""}
    <span class="floating-label floating-right">${one ? "함께하는 공간" : "연결 + 확장"}</span>
  </div>`;
}

function onboardingScreen(step) {
  const { title, body } = setup[step - 1];
  const last = step === setup.length;
  return `<section class="onboarding">
    <div class="onboarding-inner">
      ${last ? "" : goLink("home", `Skip${icon("skip")}`, "skip-link", 'aria-label="온보딩 건너뛰기" data-motion="up"')}
      ${onboardingArt(step)}
      <div class="onboarding-content">
        <div class="onboarding-message"><h1>${title}</h1><p>${body}</p></div>
        <div class="step-dots" aria-label="${setup.length}단계 중 ${step}단계">
          ${setup.map((_, index) => `<i${index + 1 === step ? ' class="active"' : ""}></i>`).join("")}
        </div>
        ${goLink(last ? "home" : `onboarding-${step + 1}`, last ? "시작하기" : "다음으로", "onboard-next", last ? "" : 'data-motion="side"')}
      </div>
    </div>
  </section>`;
}

function render(view) {
  clearTimeout(splashTimer);
  const { title, id, tab } = views[view];
  app.classList.toggle("is-onboarding", !tab);
  app.dataset.screen = view;
  app.dataset.figmaNode = id;
  document.title = tab ? `OLIUNI · ${title}` : "OLIUNI";
  if (!tab) {
    app.innerHTML = statusBar() + (view === "splash" ? splashScreen() : onboardingScreen(Number(view.slice(-1))));
    if (view === "splash") {
      splashTimer = setTimeout(() => {
        pendingMotion = "side";
        history.replaceState(null, "", "#onboarding-1");
        showCurrentView();
      }, 1000);
    }
  } else {
    const screens = {
      home: homeScreen,
      shop: shopScreen,
      stories: () => storiesScreen(view),
      care: view === "care-guide" ? guideScreen : furnitureScreen,
    };
    const composeButton = tab === "stories"
      ? missing("새 스토리 작성", `${icon("compose")}${icon("composePlus", "compose-plus")}`, "compose-button")
      : "";
    app.innerHTML = `<div class="app-scroll" tabindex="0" role="region" aria-label="${title} 화면">
      ${statusBar()}${topBar(view)}${screens[tab]()}
      </div>${composeButton}${bottomNav(tab)}`;
    setupRails();
  }
  if (pendingMotion) {
    const moving = app.querySelector(".app-scroll, .onboarding");
    moving?.classList.add(`enter-${pendingMotion}`);
    pendingMotion = "";
  }
  if (scrollTarget) {
    const anchor = document.getElementById(scrollTarget);
    const pane = app.querySelector(".app-scroll");
    if (anchor && pane) pane.scrollTop = Math.max(0, anchor.offsetTop - 26);
    scrollTarget = null;
  }
}

function showCurrentView() {
  const hash = location.hash.slice(1);
  const next = Object.hasOwn(views, hash) ? hash : hash ? "home" : "splash";
  if (next === currentView) return;
  currentView = next;
  render(next);
}

function updateMark(button) {
  const { mark, key } = button.dataset;
  const stateKey = `${mark}:${key}`;
  const active = !selected.has(stateKey);
  if (active) selected.add(stateKey);
  else selected.delete(stateKey);
  try {
    localStorage.setItem("oliuni-favorites", JSON.stringify([...selected]));
  } catch {
    // The current tab can still reflect changes.
  }
  for (const control of app.querySelectorAll("[data-mark]")) {
    if (control.dataset.mark === mark && control.dataset.key === key) {
      control.setAttribute("aria-pressed", String(active));
      control.querySelector("img").src = assetPath + symbols[active ? `${mark}On` : mark];
      const count = control.querySelector("span");
      if (count) count.textContent = Number(active);
    }
  }
}

function setupRails() {
  for (const track of app.querySelectorAll(".horizontal-rail")) {
    const progress = track.nextElementSibling?.querySelector("i");
    if (progress) {
      const update = () => {
        const distance = track.scrollWidth - track.clientWidth;
        const fraction = distance > 0 ? track.scrollLeft / distance : 0;
        progress.style.left = `calc((100% - var(--thumb-width)) * ${fraction})`;
      };
      track.addEventListener("scroll", update, { passive: true });
      update();
    }
    let drag;
    let dragged = false;
    track.addEventListener("pointerdown", event => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      drag = { id: event.pointerId, x: event.clientX, left: track.scrollLeft };
      dragged = false;
    });
    track.addEventListener("pointermove", event => {
      if (drag?.id !== event.pointerId || !event.buttons) return;
      const distance = event.clientX - drag.x;
      if (!dragged && Math.abs(distance) < 5) return;
      if (!dragged) track.setPointerCapture(event.pointerId);
      dragged = true;
      track.scrollLeft = drag.left - distance;
    });
    for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
      track.addEventListener(type, () => { drag = null; });
    }
    track.addEventListener("click", event => {
      if (!dragged) return;
      event.preventDefault();
      event.stopPropagation();
      dragged = false;
    }, true);
    track.addEventListener("keydown", event => {
      if (event.target !== track || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
      event.preventDefault();
      track.scrollBy({ left: event.key === "ArrowRight" ? 160 : -160 });
    });
  }
}

app.addEventListener("click", event => {
  const mark = event.target.closest("[data-mark]");
  if (mark) {
    updateMark(mark);
    return;
  }
  const unavailable = event.target.closest("[data-unlinked]");
  if (unavailable) {
    const wasActive = unavailable.getAttribute("aria-pressed") === "true";
    app.querySelector("[data-unlinked][aria-pressed='true']")?.setAttribute("aria-pressed", "false");
    unavailable.setAttribute("aria-pressed", String(!wasActive));
    return;
  }
  const link = event.target.closest("a[href^='#']");
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (link.hash.slice(1) === currentView) {
    event.preventDefault();
    if (link.classList.contains("nav-item")) app.querySelector(".app-scroll")?.scrollTo(0, 0);
    return;
  }
  pendingMotion = link.dataset.motion || "";
  scrollTarget = link.dataset.scroll || null;
});
window.addEventListener("hashchange", showCurrentView);
showCurrentView();
