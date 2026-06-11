document.documentElement.classList.add("can-reveal");

const revealElements = document.querySelectorAll(".reveal");

function revealVisibleElements() {
  revealElements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      el.classList.add("is-visible");
    }
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);

revealElements.forEach((el) => observer.observe(el));

const nav = document.querySelector(".nav");
const heroTiles = document.querySelectorAll(".hero-tile");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const inkCanvas = document.querySelector(".ink-canvas");
const modal = document.querySelector(".project-modal");
const projectImage = document.querySelector("#project-image");
const projectTitle = document.querySelector("#project-title");
const projectMeta = document.querySelector("#project-meta");
const projectSummary = document.querySelector("#project-summary");
const projectRole = document.querySelector("#project-role");
const projectProblem = document.querySelector("#project-problem");
const projectProof = document.querySelector("#project-proof");
let lastActiveProject = null;

const projects = {
  mooncake: {
    title: "「天外来物」中秋礼盒",
    meta: "易车 · 2022 · 节日礼盒全案",
    image: "assets/img/mooncake-2022.jpg",
    summary: "以陨石、月球和宇宙探索为概念，把月饼礼盒从包装画面推进到产品造型、开箱体验与传播记忆点。",
    role: "创意概念、包装视觉、选品沟通、文案方向、打样监修与量产跟进。",
    problem: "中秋题材容易落入月亮、桂花、传统纹样的常规表达，需要在节日语境和品牌年轻感之间找到新的叙事。",
    proof: "用太空主题统一视觉、结构与产品内容，让礼盒成为一个完整的品牌故事，而不是单一包装画面。"
  },
  tencentMoon: {
    title: "「桂为伴 脆相随」中秋礼盒",
    meta: "腾讯 · 2021 · 品牌礼赠系统",
    image: "assets/img/tencent-moon-2021.jpg",
    summary: "围绕月、桂、脆点心建立一套温和、克制、可送礼的中秋视觉系统。",
    role: "礼盒视觉系统、物料延展、图形语言与礼赠氛围把控。",
    problem: "大型互联网品牌礼赠需要兼顾品牌体面、节日温度和大批量生产稳定性。",
    proof: "以低饱和色调和节制版式建立高级感，让品牌识别隐藏在礼盒体验里。"
  },
  antfu: {
    title: "「福」高端商务摆件",
    meta: "蚂蚁金服 · 2020 · 高端定制",
    image: "assets/img/antfu-2020.jpg",
    summary: "将手写福字、水墨山水和金属圆框结合，形成适合商务赠礼和桌面陈列的器物。",
    role: "产品概念、视觉叙事、包装搭配、工艺效果判断。",
    problem: "商务摆件需要避免俗套祝福符号，同时保持东方语境和礼赠分量。",
    proof: "把二维书写转成可陈列的立体物件，兼顾文化寓意、材质感和品牌礼仪。"
  },
  baiduDragon: {
    title: "「飞龙在天」端午礼盒",
    meta: "百度 · 2020 · 传统题材重构",
    image: "assets/img/baidu-dragon-2020.jpg",
    summary: "用龙舟、飞龙、端午仪式感重构节日礼盒，让传统题材拥有更强的视觉气势。",
    role: "主题创意、插画方向、包装视觉、结构与开箱体验把控。",
    problem: "端午礼盒很容易只停留在粽子和纹样，需要让礼盒本身成为记忆点。",
    proof: "通过主题命名、画面气势和结构呈现，把节日礼赠做成更完整的叙事。"
  },
  wechatIncense: {
    title: "云朵香插",
    meta: "腾讯 · 2018 · LOGO 立体化",
    image: "assets/img/wechat-incense-2018.jpg",
    summary: "把微信对话气泡转化为铜质香插，让科技品牌拥有一件可以安静使用的桌面器物。",
    role: "品牌符号转译、产品造型判断、材质和包装调性把控。",
    problem: "互联网 LOGO 很容易只被印在物料上，需要找到更有质感的产品化方式。",
    proof: "将品牌符号从平面识别转为可使用物件，保留识别度，也增加触感和仪式感。"
  },
  frisbee: {
    title: "「转速系列」飞盘",
    meta: "易车 · 2022 · 生活方式周边",
    image: "assets/img/frisbee-2022.jpg",
    summary: "把汽车速度感、户外运动和品牌活动结合，形成适合传播和使用的飞盘系列。",
    role: "产品视觉、系列化图形、联名活动物料延展。",
    problem: "活动周边需要既能拍照传播，也要真的好用，不能只停留在贴标。",
    proof: "用速度线、色彩系统和系列化图形，让周边产品具备生活方式属性。"
  },
  xiaodu: {
    title: "小度熊 IP 衍生",
    meta: "百度 · 2018 · IP 产品化",
    image: "assets/img/xiaodu-robots.jpg",
    summary: "围绕小度熊形象进行产品化延展，让 IP 从屏幕角色变成可收藏、可生产的实体周边。",
    role: "IP 造型延展、比例判断、材质效果与产品落地沟通。",
    problem: "IP 衍生要在角色可爱度、品牌识别、生产限制之间取得平衡。",
    proof: "通过造型比例、表情、材质和系列感控制，让角色进入真实产品体系。"
  },
  practice: {
    title: "拟物绘画与材质练习",
    meta: "Personal Practice · 材质观察",
    image: "assets/img/practice-strip.jpg",
    summary: "持续练习光影、结构、质感和细节观察，不是为了展示技法，而是让设计判断更敏锐。",
    role: "个人观察训练、材质表达、光影结构和细节复盘。",
    problem: "创意产品设计经常需要判断材质是否成立、比例是否舒服、触感是否可信，这些判断不能只靠软件效果。",
    proof: "拟物练习沉淀了对玻璃、金属、塑料、纸张等材质的观察力，反过来支持产品和礼盒项目。"
  },
  archiveFestival: {
    title: "节日礼盒系统档案",
    meta: "多客户 · 礼盒与包装",
    image: "assets/img/archive/archive-gift-festival-series.jpg",
    summary: "覆盖中秋、新年、端午等多个节日礼盒项目，展示从主题创意到物料系统的连续产出。",
    role: "主题创意、包装系统、插画视觉、物料延展和量产沟通。",
    problem: "节日礼盒高度同质化，需要在固定节日符号里找到客户自己的表达方式。",
    proof: "不同客户、不同节日、不同预算下保持完整度，说明能力不是依赖单一风格。"
  },
  archiveAwards: {
    title: "奖杯与商务摆件档案",
    meta: "奖杯 / 摆件 / 高端商务礼",
    image: "assets/img/archive/archive-product-awards.jpg",
    summary: "从奖杯、桌面摆件到高端礼赠物件，强调造型、工艺、仪式感和交付品质。",
    role: "创意产品造型、渲染表现、材质判断和工艺沟通。",
    problem: "此类项目既要有纪念意义，也要避免廉价装饰感。",
    proof: "用结构比例、材质层次和包装关系建立礼物的分量。"
  },
  archiveTech: {
    title: "科技客户礼赠档案",
    meta: "互联网客户 · 礼赠项目",
    image: "assets/img/archive/archive-gift-tech-clients.jpg",
    summary: "服务百度、腾讯、搜狗、小米等科技客户的礼赠项目，覆盖员工礼、商务礼和活动礼。",
    role: "客户需求拆解、视觉系统、供应链协作和项目监修。",
    problem: "科技客户礼赠需要兼顾品牌调性、批量生产和使用场景。",
    proof: "在多个互联网客户之间形成稳定的交付经验和审美判断。"
  },
  archiveStage: {
    title: "公开场景与仪式物件档案",
    meta: "舞台 / 活动 / 传播现场",
    image: "assets/img/archive/archive-product-stage-and-objects.jpg",
    summary: "作品进入舞台、活动、颁奖等公开场景，证明设计能离开屏幕并承担真实传播任务。",
    role: "仪式物件设计、视觉呈现、现场传播效果判断。",
    problem: "公开场景里的物件需要远看有识别、近看有细节，且能经得住镜头。",
    proof: "舞台奖杯案例强化了作品的真实使用场景和传播价值。"
  },
  archiveDevices: {
    title: "IP 与设备化产品档案",
    meta: "3C / IP / 产品外观",
    image: "assets/img/archive/archive-product-devices-and-ip.jpg",
    summary: "包括充电宝、桌面设备、IP 机器人等项目，体现从图形设计到产品判断的跨界能力。",
    role: "产品外观、3D 表现、IP 转译和生产可行性判断。",
    problem: "设备类周边不能只做视觉贴附，还要考虑形体、比例、使用方式。",
    proof: "能在品牌 IP、功能产品和生产限制之间形成可执行方案。"
  },
  archiveCrossover: {
    title: "IP 跨界与联名档案",
    meta: "联名 / 活动 / 生活方式",
    image: "assets/img/archive/archive-gift-ip-and-crossover.jpg",
    summary: "从品牌联名到生活方式周边，展示将品牌情绪转化为可使用产品的能力。",
    role: "跨界概念、产品视觉、活动物料和系列化表达。",
    problem: "跨界周边需要有新鲜感，也要保证双方品牌语境不互相稀释。",
    proof: "通过图形系统和产品选择，让联名不只是换 logo。"
  },
  archiveRed: {
    title: "新年礼赠与品牌物料档案",
    meta: "新年 / 员工礼 / 品牌物料",
    image: "assets/img/archive/archive-gift-red-set.jpg",
    summary: "以红色节庆体系为主的礼赠与物料组合，展示热闹题材里的秩序和完整度。",
    role: "节庆视觉、物料组合、包装延展和系列管理。",
    problem: "新年视觉很容易变得拥挤和俗，需要在喜庆和高级之间控制分寸。",
    proof: "通过层次、留白和系统化物料控制，让节庆礼赠更完整。"
  },
  archiveGame: {
    title: "游戏 IP 与桌面产品档案",
    meta: "游戏 / IP / 桌面产品",
    image: "assets/img/archive/archive-product-game-and-calendar.jpg",
    summary: "覆盖游戏 IP 周边、桌面日历与小型产品，体现角色、场景和产品功能的结合。",
    role: "IP 衍生、桌面产品设计、系列视觉和渲染呈现。",
    problem: "游戏周边需要粉丝识别度，也要具备产品完成度。",
    proof: "在角色化表达之外，继续处理材质、结构、展示和使用场景。"
  }
};

function updateScrollState() {
  const y = window.scrollY;
  nav.classList.toggle("is-scrolled", y > 10);

  if (!reduceMotion && window.innerWidth > 980) {
    heroTiles.forEach((tile, index) => {
      const speed = [0.02, -0.016, 0.028, -0.01, 0.018, -0.014][index] || 0;
      tile.style.transform = `translate3d(0, ${y * speed}px, 0)`;
    });
  }
}

window.addEventListener("scroll", updateScrollState, { passive: true });
window.addEventListener("resize", updateScrollState);
updateScrollState();
requestAnimationFrame(revealVisibleElements);
window.addEventListener("load", revealVisibleElements);

function initInkField() {
  if (!inkCanvas || reduceMotion) return;

  const ctx = inkCanvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  const pointer = {
    x: 0,
    y: 0,
    px: 0,
    py: 0,
    active: false,
    force: 0
  };
  const particles = [];
  let width = 0;
  let height = 0;
  let dpr = 1;
  let frame = 0;
  let running = true;

  function resetParticle(particle, randomize = true) {
    particle.x = Math.random() * width;
    particle.y = Math.random() * height;
    particle.px = particle.x;
    particle.py = particle.y;
    particle.life = randomize ? Math.random() * 240 : 240;
    particle.speed = 0.32 + Math.random() * 0.7;
    particle.ink = 0.18 + Math.random() * 0.46;
  }

  function resizeInk() {
    const rect = inkCanvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 700 ? 1.15 : 1.45);
    width = Math.max(1, Math.floor(rect.width * dpr));
    height = Math.max(1, Math.floor(rect.height * dpr));
    inkCanvas.width = width;
    inkCanvas.height = height;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = "#100d0b";
    ctx.fillRect(0, 0, width, height);

    const targetCount = Math.round(Math.min(260, Math.max(120, (rect.width * rect.height) / 7200)));
    particles.length = 0;
    for (let i = 0; i < targetCount; i += 1) {
      const particle = {};
      resetParticle(particle);
      particles.push(particle);
    }
  }

  function updatePointer(clientX, clientY, active = true) {
    const rect = inkCanvas.getBoundingClientRect();
    pointer.px = pointer.x || (clientX - rect.left) * dpr;
    pointer.py = pointer.y || (clientY - rect.top) * dpr;
    pointer.x = (clientX - rect.left) * dpr;
    pointer.y = (clientY - rect.top) * dpr;
    pointer.active = active;
    pointer.force = Math.min(42, Math.hypot(pointer.x - pointer.px, pointer.y - pointer.py));
  }

  function field(x, y, time) {
    const nx = x / Math.max(width, 1) - 0.5;
    const ny = y / Math.max(height, 1) - 0.5;
    const curlA = Math.sin(ny * 8.0 + time * 0.7) + Math.cos((nx + ny) * 5.0 - time * 0.42);
    const curlB = Math.cos(nx * 7.0 - time * 0.54) - Math.sin((nx - ny) * 4.5 + time * 0.36);
    let vx = curlA * 0.48 + curlB * 0.18;
    let vy = curlB * 0.42 - curlA * 0.16;

    if (pointer.active || pointer.force > 0.1) {
      const dx = x - pointer.x;
      const dy = y - pointer.y;
      const dist2 = dx * dx + dy * dy;
      const radius = Math.max(width, height) * 0.16;
      const influence = Math.exp(-dist2 / (radius * radius));
      const mvx = pointer.x - pointer.px;
      const mvy = pointer.y - pointer.py;
      vx += influence * (mvx * 0.028 - dy * 0.006);
      vy += influence * (mvy * 0.028 + dx * 0.006);
    }

    return { vx, vy };
  }

  function drawInk(timestamp) {
    if (!running) return;

    frame += 1;
    const time = timestamp * 0.001;
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = "rgba(16, 13, 11, 0.105)";
    ctx.fillRect(0, 0, width, height);
    ctx.globalCompositeOperation = "lighter";
    ctx.lineCap = "round";

    for (const particle of particles) {
      particle.px = particle.x;
      particle.py = particle.y;

      const flow = field(particle.x, particle.y, time);
      particle.x += flow.vx * particle.speed * dpr;
      particle.y += flow.vy * particle.speed * dpr;
      particle.life -= 1;

      const margin = 80 * dpr;
      if (
        particle.life <= 0 ||
        particle.x < -margin ||
        particle.x > width + margin ||
        particle.y < -margin ||
        particle.y > height + margin
      ) {
        resetParticle(particle, false);
      }

      const alpha = particle.ink * (0.35 + 0.2 * Math.sin(frame * 0.015 + particle.life));
      ctx.strokeStyle = `rgba(178, 151, 101, ${alpha})`;
      ctx.lineWidth = (0.8 + particle.ink * 2.4) * dpr;
      ctx.beginPath();
      ctx.moveTo(particle.px, particle.py);
      ctx.lineTo(particle.x, particle.y);
      ctx.stroke();
    }

    pointer.force *= 0.92;
    requestAnimationFrame(drawInk);
  }

  window.addEventListener("resize", resizeInk);
  window.addEventListener("mousemove", (event) => updatePointer(event.clientX, event.clientY, true), { passive: true });
  window.addEventListener("touchmove", (event) => {
    if (event.touches[0]) updatePointer(event.touches[0].clientX, event.touches[0].clientY, true);
  }, { passive: true });
  window.addEventListener("mouseleave", () => { pointer.active = false; });
  window.addEventListener("touchend", () => { pointer.active = false; });
  document.addEventListener("visibilitychange", () => {
    running = !document.hidden;
    if (running) requestAnimationFrame(drawInk);
  });

  resizeInk();
  requestAnimationFrame(drawInk);
}

initInkField();

function openProject(projectId, trigger) {
  const project = projects[projectId];
  if (!project) return;

  lastActiveProject = trigger;
  projectImage.src = project.image;
  projectImage.alt = project.title;
  projectTitle.textContent = project.title;
  projectMeta.textContent = project.meta;
  projectSummary.textContent = project.summary;
  projectRole.textContent = project.role;
  projectProblem.textContent = project.problem;
  projectProof.textContent = project.proof;

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("project-open");
  modal.querySelector(".project-close").focus();
}

function closeProject() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("project-open");
  if (lastActiveProject) lastActiveProject.focus();
}

document.querySelectorAll("[data-project]").forEach((trigger) => {
  trigger.addEventListener("click", () => openProject(trigger.dataset.project, trigger));
});

document.querySelectorAll("[data-close-project]").forEach((trigger) => {
  trigger.addEventListener("click", closeProject);
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("is-open")) {
    closeProject();
  }
});
