/*
  高级交互作品集脚本
  全部为原生 JavaScript，无需后端、无需框架。
  修改作品内容：编辑 worksData 数组即可。
*/

const worksData = [
  {
    title: "静奢护肤品牌视觉",
    category: "brand",
    type: "Brand Identity",
    year: "2026",
    imageClass: "image-one",
    summary: "品牌识别、包装系统、社交媒体视觉延展。",
    description: "为新锐护肤品牌建立低饱和、安静且具备高级感的视觉系统，使产品在官网、包装和社媒中保持统一而克制的辨识度。",
    service: "品牌策略 / 视觉识别 / 包装设计",
  },
  {
    title: "设计工作室官网",
    category: "digital",
    type: "Digital Experience",
    year: "2025",
    imageClass: "image-three",
    summary: "网站视觉、响应式界面、细腻滚动体验。",
    description: "为设计工作室打造极简官网体验，通过清晰内容结构、柔和动效和作品详情弹层，让浏览过程像产品体验一样顺滑。",
    service: "网页设计 / 响应式界面 / 交互动效",
  },
  {
    title: "艺术杂志版式系统",
    category: "editorial",
    type: "Editorial",
    year: "2025",
    imageClass: "image-two",
    summary: "封面方向、内页网格、摄影与文字编排。",
    description: "用严谨网格和大面积留白重塑艺术内容的阅读节奏，让长文、访谈和作品图像在同一套版式语言中自然共存。",
    service: "版式系统 / 封面设计 / 编辑视觉",
  },
  {
    title: "精品买手店视觉",
    category: "brand",
    type: "Space Visual",
    year: "2024",
    imageClass: "image-four",
    summary: "空间导视、活动物料、品牌拍摄指导。",
    description: "围绕精品买手店的线下体验建立视觉识别，将空间导视、活动邀请函和橱窗视觉整合为统一品牌语气。",
    service: "空间视觉 / 导视系统 / 活动物料",
  },
  {
    title: "生活方式品牌大片",
    category: "editorial",
    type: "Campaign",
    year: "2024",
    imageClass: "image-five",
    summary: "视觉概念、摄影美术、传播物料设计。",
    description: "从品牌季节主题出发，完成拍摄视觉概念、美术方向和传播物料设计，形成兼具商业感与情绪感的内容资产。",
    service: "艺术指导 / 摄影美术 / Campaign 视觉",
  },
  {
    title: "文化沙龙品牌升级",
    category: "digital",
    type: "Identity",
    year: "2023",
    imageClass: "image-six",
    summary: "标志优化、字体规范、活动视觉模板。",
    description: "为文化沙龙更新品牌基础系统，并延展到线上活动页、嘉宾海报和内容模板，让长期运营更稳定高效。",
    service: "品牌升级 / 模板系统 / 数字物料",
  },
];

const header = document.querySelector("#siteHeader");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelectorAll(".nav-menu a, .brand, .site-footer a, .hero-actions a");
const sectionLinks = document.querySelectorAll(".nav-menu a");
const sections = document.querySelectorAll("main section[id]");
const revealElements = document.querySelectorAll(".reveal");
const scrollProgress = document.querySelector(".scroll-progress");
const workGrid = document.querySelector("#workGrid");
const filterButtons = document.querySelectorAll(".filter-button");
const modal = document.querySelector("#workModal");
const modalImage = document.querySelector("#modalImage");
const modalMeta = document.querySelector("#modalMeta");
const modalTitle = document.querySelector("#modalTitle");
const modalDescription = document.querySelector("#modalDescription");
const modalService = document.querySelector("#modalService");
const modalYear = document.querySelector("#modalYear");
const visualSurface = document.querySelector("#visualSurface");
const ambientField = document.querySelector(".ambient-field");
const parallaxItems = document.querySelectorAll("[data-parallax]");
const stats = document.querySelector("#stats");
const cursorDot = document.querySelector(".cursor-dot");
const cursorRing = document.querySelector(".cursor-ring");

let activeFilter = "all";
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let ringX = mouseX;
let ringY = mouseY;

function updateScrollState() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;

  header.classList.toggle("is-scrolled", window.scrollY > 12);
  scrollProgress.style.width = `${progress}%`;

  parallaxItems.forEach((item) => {
    const speed = Number(item.dataset.parallax || 0);
    item.style.setProperty("--parallax-y", `${window.scrollY * speed}px`);
  });
}

updateScrollState();
window.addEventListener("scroll", updateScrollState, { passive: true });

navToggle.addEventListener("click", () => {
  const isOpen = document.body.classList.toggle("nav-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");

    if (!targetId || !targetId.startsWith("#")) return;

    const target = document.querySelector(targetId);
    if (!target) return;

    event.preventDefault();
    document.body.classList.remove("nav-open");
    navToggle.setAttribute("aria-expanded", "false");
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.16,
    rootMargin: "0px 0px -70px 0px",
  }
);

revealElements.forEach((element, index) => {
  element.style.setProperty("--reveal-delay", `${Math.min(index * 45, 220)}ms`);
  revealObserver.observe(element);
});

const activeSectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      sectionLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  { threshold: 0.45 }
);

sections.forEach((section) => activeSectionObserver.observe(section));

function animateCounter(counter) {
  const target = Number(counter.dataset.count);
  const duration = 1200;
  const startTime = performance.now();

  function update(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    counter.textContent = Math.round(target * eased);

    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

const statsObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.querySelectorAll("[data-count]").forEach(animateCounter);
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.45 }
);

if (stats) statsObserver.observe(stats);

function renderWorks() {
  const visibleWorks = activeFilter === "all"
    ? worksData
    : worksData.filter((work) => work.category === activeFilter);

  workGrid.innerHTML = visibleWorks
    .map((work, index) => `
      <article class="work-card reveal is-visible" role="button" tabindex="0" data-index="${worksData.indexOf(work)}" style="--reveal-delay: ${index * 55}ms">
        <div class="work-image ${work.imageClass}"></div>
        <div class="work-info">
          <span>${work.type} / ${work.year}</span>
          <h3>${work.title}</h3>
          <p>${work.summary}</p>
        </div>
      </article>
    `)
    .join("");

  bindCardTilt();
}

renderWorks();

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
    activeFilter = button.dataset.filter;

    workGrid.querySelectorAll(".work-card").forEach((card) => card.classList.add("is-hiding"));
    window.setTimeout(renderWorks, 220);
  });
});

function openModal(work) {
  modalImage.className = `modal-image ${work.imageClass}`;
  modalMeta.textContent = `${work.type} / ${work.year}`;
  modalTitle.textContent = work.title;
  modalDescription.textContent = work.description;
  modalService.textContent = work.service;
  modalYear.textContent = work.year;

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

workGrid.addEventListener("click", (event) => {
  const card = event.target.closest(".work-card");
  if (!card) return;

  openModal(worksData[Number(card.dataset.index)]);
});

workGrid.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;

  const card = event.target.closest(".work-card");
  if (!card) return;

  event.preventDefault();
  openModal(worksData[Number(card.dataset.index)]);
});

modal.addEventListener("click", (event) => {
  if (event.target.matches("[data-close-modal]")) closeModal();
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});

function bindCardTilt() {
  const cards = document.querySelectorAll(".work-card");

  cards.forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const rotateX = ((y / rect.height) - 0.5) * -7;
      const rotateY = ((x / rect.width) - 0.5) * 7;

      card.style.transform = `translateY(-8px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

if (window.matchMedia("(pointer: fine)").matches) {
  window.addEventListener("mousemove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    document.body.classList.add("cursor-ready");

    cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;

    if (ambientField) {
      ambientField.style.setProperty("--pointer-x", `${(mouseX / window.innerWidth) * 100}%`);
      ambientField.style.setProperty("--pointer-y", `${(mouseY / window.innerHeight) * 100}%`);
    }
  });

  document.querySelectorAll("a, button, .work-card").forEach((item) => {
    item.addEventListener("mouseenter", () => document.body.classList.add("cursor-hover"));
    item.addEventListener("mouseleave", () => document.body.classList.remove("cursor-hover"));
  });

  function animateCursor() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    cursorRing.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
    requestAnimationFrame(animateCursor);
  }

  animateCursor();
}

document.querySelectorAll(".magnetic").forEach((item) => {
  item.addEventListener("mousemove", (event) => {
    const rect = item.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;

    item.style.transform = `translate(${x * 0.16}px, ${y * 0.16}px)`;
  });

  item.addEventListener("mouseleave", () => {
    item.style.transform = "";
  });
});

if (visualSurface) {
  visualSurface.addEventListener("mousemove", (event) => {
    const rect = visualSurface.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    visualSurface.style.setProperty("--local-x", `${x}%`);
    visualSurface.style.setProperty("--local-y", `${y}%`);
  });
}
