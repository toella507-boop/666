const WORKS = [
  {
    id: "project-typo-main",
    title: "祝您服刑愉快｜標準字設計",
    category: "專題",
    src: "專題/標準字設計.png",
    contain: true,
    darkBg: false,
    desc: "專題主標題標準字設計，將鐵窗、齒輪與飛鳥意象融入筆畫轉折之中，以黑紅對比勾勒出禁錮與掙脫並存的戲劇張力。"
  },
  {
    id: "project-typo-white",
    title: "祝您服刑愉快｜反白標準字識別",
    category: "專題",
    src: "專題/白 標準字1.png",
    contain: true,
    darkBg: true,
    desc: "專為深色展場與海報版面配置的反白標準字版本，在純黑背景上維持極細筆畫與裝飾結構的清晰辨識度。"
  },
  {
    id: "project-poster-1",
    title: "祝您服刑愉快｜一審主視覺 A4 DM",
    category: "專題",
    src: "專題/一審A4_DM _第十三組_祝您服刑愉快.png",
    contain: false,
    darkBg: false,
    desc: "一審階段 A4 宣傳單張設計，運用舞台布幕、懸吊鳥籠與黑白棋盤格視錯覺營造深邃的視覺引力。"
  },
  {
    id: "project-poster-2",
    title: "祝您服刑愉快｜二審主視覺 A4 DM",
    category: "專題",
    src: "專題/二審A4_DM _第十三組_祝您服刑愉快.png",
    contain: false,
    darkBg: false,
    desc: "二審定稿主視覺，強化中央紅色巨型鳥籠與剪影人物的比例對比，並融入對稱花紋與機械齒輪細節。"
  },
  {
    id: "project-board",
    title: "祝您服刑愉快｜第十五組展板視覺",
    category: "專題",
    src: "專題/第十五組_祝您服刑愉快_展板.png",
    contain: false,
    darkBg: false,
    desc: "展覽現場大型展板輸出設計，統整專題論述與視覺符號，作為觀者步入展區的第一道視線引導。"
  },
  {
    id: "kuro-01",
    title: "黑團新年賀卡｜獅頭迎福",
    category: "黑糰",
    src: "黑團01.jpg",
    contain: false,
    darkBg: false,
    desc: "原創角色「黑團」農曆新年主題插畫，結合舞獅頭飾、紅燈籠、祥雲與郵戳構圖，呈現溫暖喜慶的節慶氛圍。"
  },
  {
    id: "kuro-02",
    title: "黑團聖誕賀卡｜冬夜贈禮",
    category: "黑糰",
    src: "黑團02.jpg",
    contain: false,
    darkBg: false,
    desc: "原創角色「黑團」聖誕主題插畫，深藍星空下戴著聖誕帽的黑團與雪白夥伴相依，搭配手寫祝詞與聖誕樹郵票。"
  },
  {
    id: "kuro-03",
    title: "雙節慶對折賀卡｜立體展示",
    category: "黑糰",
    src: "黑團03.jpg",
    contain: false,
    darkBg: false,
    desc: "將新年與聖誕插畫延伸為實體對折賀卡，搭配牛皮信封與封蠟章，呈現紙本印刷的細膩質感。"
  },
  {
    id: "kuro-04",
    title: "鋸齒郵票邊明信片｜平拍陳列",
    category: "黑糰",
    src: "黑團04.jpg",
    contain: false,
    darkBg: false,
    desc: "以復古郵票鋸齒邊裁型製作的明信片系列，正反面皆設計專屬書寫格線與小樹郵戳圖樣。"
  },
  {
    id: "kuro-05",
    title: "冬日聖誕明信片｜實景攝影",
    category: "黑糰",
    src: "黑團05.jpg",
    contain: false,
    darkBg: false,
    desc: "聖誕主題明信片套組與信封實拍，透過松果、冷杉枝葉與木質桌面襯托插畫的暖心色調。"
  },
  {
    id: "kuro-06",
    title: "聖誕賀卡與郵票貼紙企劃",
    category: "其他",
    src: "黑團06.jpg",
    contain: false,
    darkBg: false,
    desc: "延伸聖誕插畫製作的木質小畫架展示卡與聖誕樹郵票貼紙組，強化節慶禮贈與收藏樂趣。"
  },
  {
    id: "kuro-07",
    title: "黑團節慶全系列｜實體周邊合集",
    category: "其他",
    src: "黑團07.jpg",
    contain: false,
    darkBg: false,
    desc: "涵蓋木軸掛畫、帆布托特包、壓克力立牌、馬克杯、紙膠帶與禮品吊牌的完整插畫周邊開發實景。"
  },
  {
    id: "kuro-08",
    title: "雙主題文創周邊｜商品型錄",
    category: "其他",
    src: "黑團08.jpg",
    contain: false,
    darkBg: false,
    desc: "將新年系列與聖誕系列分別規劃為兩組完整文創品項，包含 A6 賀卡、金屬徽章、和紙膠帶與封蠟信封。"
  },
  {
    id: "3d-stairs",
    title: "雙層複合空間與旋轉樓梯",
    category: "3D",
    src: "3D/旋轉樓梯.jpg",
    contain: false,
    darkBg: false,
    desc: "雙層商業空間 3D 剖面建模，以中央旋轉樓梯串聯一樓木質座位區與二樓大理石閱讀工作區，兼顧動線與採光。"
  },
  {
    id: "3d-arc",
    title: "2 點圓弧空間與吧台配置",
    category: "3D",
    src: "3D/2點圓弧工具1110practice.jpg",
    contain: false,
    darkBg: false,
    desc: "運用曲線弧面牆體搭配金屬壁燈與石材檯面打造的休憩吧台空間，建立流暢的空間尺度與座椅配置。"
  },
  {
    id: "3d-bed",
    title: "弧形背板雙人床組建模",
    category: "3D",
    src: "3D/床組.jpg",
    contain: false,
    darkBg: false,
    desc: "居家臥室家具 3D 建模練習，整合木質弧形床頭背板、對稱三層床頭櫃與多層次織品材質貼圖。"
  },
  {
    id: "3d-cabinet",
    title: "木質收納系統櫃體設計",
    category: "3D",
    src: "3D/櫃子.jpg",
    contain: false,
    darkBg: false,
    desc: "多款實木與石材檯面收納櫃單品建模，細緻刻畫開闔門片、層板隔間與陰影投射關係。"
  }
];

const ZOOM_IDS = ["project-poster-2", "kuro-07"];
const SLIDESHOW_IDS = ["kuro-01", "project-poster-2", "3d-stairs", "kuro-07", "project-typo-main"];

let currentFilter = "全部";
let visibleWorks = [...WORKS];
let activeLightboxIndex = 0;

/* DOM */
const worksGrid = document.getElementById("worksGrid");
const worksCount = document.getElementById("worksCount");
const filterPills = document.querySelectorAll(".filter-pill");
const zoomGrid = document.getElementById("zoomGrid");
const carouselViewport = document.getElementById("carouselViewport");
const carouselTrack = document.getElementById("carouselTrack");

const lightbox = document.getElementById("lightbox");
const lightboxBackdrop = document.getElementById("lightboxBackdrop");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxMedia = document.getElementById("lightboxMedia");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCat = document.getElementById("lightboxCat");
const lightboxIndex = document.getElementById("lightboxIndex");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxDesc = document.getElementById("lightboxDesc");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

/* 1. 行動端導覽切換 */
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* 2. 首屏切換（首頁 › 自我介紹 › 作品） */
const heroTabs = document.querySelectorAll(".hero-tab");
const heroPanels = {
  home: document.getElementById("hero-home"),
  intro: document.getElementById("hero-intro"),
  showcase: document.getElementById("hero-showcase")
};

function switchHeroTab(key) {
  heroTabs.forEach((tab) => {
    const active = tab.dataset.hero === key;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  Object.entries(heroPanels).forEach(([panelKey, el]) => {
    const active = panelKey === key;
    el.hidden = !active;
    el.classList.toggle("is-active", active);
  });
}

heroTabs.forEach((tab) => {
  tab.addEventListener("click", () => switchHeroTab(tab.dataset.hero));
});

document.querySelectorAll("[data-filter-jump]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const cat = btn.dataset.filterJump;
    setFilter(cat);
    document.getElementById("works").scrollIntoView({ behavior: "smooth" });
  });
});

/* 首屏自動輪播（作品分頁） */
const slideshowStage = document.getElementById("slideshowStage");
const slideshowDots = document.getElementById("slideshowDots");
const slideshowTag = document.getElementById("slideshowTag");
const slideshowTitle = document.getElementById("slideshowTitle");
const slidePrev = document.getElementById("slidePrev");
const slideNext = document.getElementById("slideNext");

const slideshowItems = SLIDESHOW_IDS.map((id) => WORKS.find((w) => w.id === id)).filter(Boolean);
let slideIdx = 0;
let slideTimer = null;

function renderSlideshow() {
  slideshowStage.innerHTML = "";
  slideshowDots.innerHTML = "";

  slideshowItems.forEach((item, idx) => {
    const slide = document.createElement("div");
    slide.className = `slideshow-slide${idx === 0 ? " is-active" : ""}${item.contain ? " is-contain" : ""}`;
    slide.innerHTML = `<img src="${item.src}" alt="${item.title}" />`;
    slide.addEventListener("click", () => openLightboxById(item.id));
    slideshowStage.appendChild(slide);

    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = `slideshow-dot${idx === 0 ? " is-active" : ""}`;
    dot.setAttribute("aria-label", `切換至第 ${idx + 1} 張`);
    dot.addEventListener("click", () => {
      goToSlide(idx);
      restartSlideTimer();
    });
    slideshowDots.appendChild(dot);
  });

  updateSlideMeta();
}

function updateSlideMeta() {
  const current = slideshowItems[slideIdx];
  if (!current) return;
  slideshowTag.textContent = current.category;
  slideshowTitle.textContent = current.title;

  slideshowStage.querySelectorAll(".slideshow-slide").forEach((el, idx) => {
    el.classList.toggle("is-active", idx === slideIdx);
  });
  slideshowDots.querySelectorAll(".slideshow-dot").forEach((el, idx) => {
    el.classList.toggle("is-active", idx === slideIdx);
  });
}

function goToSlide(idx) {
  slideIdx = (idx + slideshowItems.length) % slideshowItems.length;
  updateSlideMeta();
}

function restartSlideTimer() {
  clearInterval(slideTimer);
  slideTimer = setInterval(() => {
    if (!heroPanels.showcase.hidden) {
      goToSlide(slideIdx + 1);
    }
  }, 3600);
}

slidePrev.addEventListener("click", () => {
  goToSlide(slideIdx - 1);
  restartSlideTimer();
});

slideNext.addEventListener("click", () => {
  goToSlide(slideIdx + 1);
  restartSlideTimer();
});

slideshowStage.addEventListener("mouseenter", () => clearInterval(slideTimer));
slideshowStage.addEventListener("mouseleave", restartSlideTimer);

/* 3. 精選作品 3 欄卡片渲染與篩選 */
function setFilter(category) {
  currentFilter = category;
  filterPills.forEach((pill) => {
    pill.classList.toggle("is-active", pill.dataset.filter === category);
  });
  visibleWorks = category === "全部" ? [...WORKS] : WORKS.filter((w) => w.category === category);
  renderWorksGrid();
}

function renderWorksGrid() {
  worksGrid.innerHTML = "";
  worksCount.textContent = `共 ${visibleWorks.length} 件作品`;

  visibleWorks.forEach((work) => {
    const card = document.createElement("article");
    card.className = "work-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `檢視作品：${work.title}`);

    const thumbClasses = ["work-thumb"];
    if (work.contain) thumbClasses.push("is-contain");
    if (work.darkBg) thumbClasses.push("is-dark");

    card.innerHTML = `
      <div class="${thumbClasses.join(" ")}">
        <img src="${work.src}" alt="${work.title}" loading="lazy" />
        <span class="work-cat-badge">${work.category}</span>
      </div>
      <h3 class="work-title">${work.title}</h3>
      <p class="work-desc">${work.desc}</p>
    `;

    card.addEventListener("click", () => openLightboxById(work.id));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightboxById(work.id);
      }
    });

    worksGrid.appendChild(card);
  });
}

filterPills.forEach((pill) => {
  pill.addEventListener("click", () => setFilter(pill.dataset.filter));
});

/* 4. 2D 動畫展示區控制 */
const motionStage = document.getElementById("motionStage");
const motionCharacter = document.getElementById("motionCharacter");
const motionTypo = document.getElementById("motionTypo");
const motionModeBtns = document.querySelectorAll(".motion-mode-btn");
const motionToggle = document.getElementById("motionToggle");

motionModeBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const mode = btn.dataset.motion;
    motionModeBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
    motionCharacter.classList.toggle("is-visible", mode === "character");
    motionTypo.classList.toggle("is-visible", mode === "typo");
  });
});

motionToggle.addEventListener("click", () => {
  const paused = motionStage.classList.toggle("is-paused");
  motionToggle.setAttribute("aria-pressed", String(paused));
  motionToggle.textContent = paused ? "繼續播放" : "暫停播放";
});

/* 5. 碰觸縮放大小圖片（2欄卡片 + 游標跟隨縮放重心） */
function renderZoomGrid() {
  zoomGrid.innerHTML = "";
  const items = ZOOM_IDS.map((id) => WORKS.find((w) => w.id === id)).filter(Boolean);

  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "zoom-card";
    card.innerHTML = `
      <div class="zoom-media">
        <img src="${item.src}" alt="${item.title}" loading="lazy" />
      </div>
      <div class="zoom-body">
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      </div>
    `;

    const img = card.querySelector("img");
    card.addEventListener("mousemove", (e) => {
      const rect = card.querySelector(".zoom-media").getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      img.style.transformOrigin = `${Math.max(10, Math.min(90, x))}% ${Math.max(10, Math.min(90, y))}%`;
    });

    card.addEventListener("mouseleave", () => {
      img.style.transformOrigin = "center center";
    });

    card.addEventListener("click", () => openLightboxById(item.id));
    zoomGrid.appendChild(card);
  });
}

/* 6. 滑動和自動滾動圖片（無縫自動巡覽 + 拖曳滑動） */
let carouselOffset = 0;
let isDragging = false;
let dragStartX = 0;
let dragStartOffset = 0;
let dragMoved = false;
let isHoveringCarousel = false;
let singleLoopWidth = 0;

function renderCarousel() {
  carouselTrack.innerHTML = "";
  const doubled = [...WORKS, ...WORKS];

  doubled.forEach((item) => {
    const card = document.createElement("article");
    card.className = "carousel-card";
    const thumbClasses = ["carousel-thumb"];
    if (item.contain) thumbClasses.push("is-contain");
    if (item.darkBg) thumbClasses.push("is-dark");

    card.innerHTML = `
      <div class="${thumbClasses.join(" ")}">
        <img src="${item.src}" alt="${item.title}" loading="lazy" />
      </div>
      <div class="carousel-info">
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      </div>
    `;

    card.addEventListener("click", () => {
      if (!dragMoved) {
        openLightboxById(item.id);
      }
    });

    carouselTrack.appendChild(card);
  });

  singleLoopWidth = (280 + 20) * WORKS.length;
}

function animateCarousel() {
  if (!isDragging && !isHoveringCarousel && singleLoopWidth > 0) {
    carouselOffset -= 0.65;
    if (Math.abs(carouselOffset) >= singleLoopWidth) {
      carouselOffset += singleLoopWidth;
    }
    carouselTrack.style.transform = `translate3d(${carouselOffset}px, 0, 0)`;
  }
  requestAnimationFrame(animateCarousel);
}

carouselViewport.addEventListener("mouseenter", () => {
  isHoveringCarousel = true;
});

carouselViewport.addEventListener("mouseleave", () => {
  isHoveringCarousel = false;
  isDragging = false;
  carouselViewport.classList.remove("is-dragging");
});

carouselViewport.addEventListener("pointerdown", (e) => {
  isDragging = true;
  dragMoved = false;
  dragStartX = e.clientX;
  dragStartOffset = carouselOffset;
  carouselViewport.classList.add("is-dragging");
});

window.addEventListener("pointermove", (e) => {
  if (!isDragging) return;
  const delta = e.clientX - dragStartX;
  if (Math.abs(delta) > 5) dragMoved = true;

  carouselOffset = dragStartOffset + delta;
  if (carouselOffset > 0) {
    carouselOffset -= singleLoopWidth;
    dragStartOffset -= singleLoopWidth;
  } else if (Math.abs(carouselOffset) >= singleLoopWidth) {
    carouselOffset += singleLoopWidth;
    dragStartOffset += singleLoopWidth;
  }
  carouselTrack.style.transform = `translate3d(${carouselOffset}px, 0, 0)`;
});

window.addEventListener("pointerup", () => {
  if (!isDragging) return;
  isDragging = false;
  carouselViewport.classList.remove("is-dragging");
});

/* 7. 燈箱預覽 */
function openLightboxById(id) {
  let idx = visibleWorks.findIndex((w) => w.id === id);
  if (idx === -1) {
    visibleWorks = [...WORKS];
    idx = visibleWorks.findIndex((w) => w.id === id);
  }
  if (idx === -1) return;
  activeLightboxIndex = idx;
  updateLightbox();
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
}

function updateLightbox() {
  const work = visibleWorks[activeLightboxIndex];
  if (!work) return;
  lightboxImg.src = work.src;
  lightboxImg.alt = work.title;
  lightboxCat.textContent = work.category;
  lightboxIndex.textContent = `${activeLightboxIndex + 1} / ${visibleWorks.length}`;
  lightboxTitle.textContent = work.title;
  lightboxDesc.textContent = work.desc;
  lightboxMedia.classList.toggle("is-dark", Boolean(work.darkBg));
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = "";
}

lightboxClose.addEventListener("click", closeLightbox);
lightboxBackdrop.addEventListener("click", closeLightbox);

lightboxPrev.addEventListener("click", () => {
  activeLightboxIndex = (activeLightboxIndex - 1 + visibleWorks.length) % visibleWorks.length;
  updateLightbox();
});

lightboxNext.addEventListener("click", () => {
  activeLightboxIndex = (activeLightboxIndex + 1) % visibleWorks.length;
  updateLightbox();
});

window.addEventListener("keydown", (e) => {
  if (lightbox.hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") {
    activeLightboxIndex = (activeLightboxIndex - 1 + visibleWorks.length) % visibleWorks.length;
    updateLightbox();
  }
  if (e.key === "ArrowRight") {
    activeLightboxIndex = (activeLightboxIndex + 1) % visibleWorks.length;
    updateLightbox();
  }
});

/* Hero 圖片點擊打開燈箱 */
document.querySelectorAll("[data-open-id]").forEach((el) => {
  el.addEventListener("click", () => openLightboxById(el.dataset.openId));
});

/* 複製 Email 與 Toast 提示 */
const copyEmailBtn = document.getElementById("copyEmailBtn");
const toastEl = document.getElementById("toast");
let toastTimer = null;

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("is-show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("is-show"), 2200);
}

copyEmailBtn.addEventListener("click", async () => {
  const email = copyEmailBtn.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    showToast("已複製信箱：" + email);
  } catch {
    showToast("請手動複製：" + email);
  }
});

/* 初始化 */
renderWorksGrid();
renderSlideshow();
restartSlideTimer();
renderZoomGrid();
renderCarousel();
requestAnimationFrame(animateCarousel);
