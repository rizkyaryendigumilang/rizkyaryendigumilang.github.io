// Contact form
const form = document.getElementById("contact-form");
let alertTimer;

function showAlert(message) {
  const alertBox = document.querySelector(".alert_style");
  const status = document.getElementById("alert");

  if (!alertBox || !status) return;

  window.clearTimeout(alertTimer);
  status.textContent = message;
  alertBox.style.display = "block";

  alertTimer = window.setTimeout(() => {
    alertBox.style.display = "none";
  }, 4000);
}

async function handleSubmit(event) {
  event.preventDefault();

  const currentForm = event.currentTarget;
  const submitButton = currentForm.querySelector('button[type="submit"]');
  if (submitButton?.disabled) return;

  const fields = [...currentForm.querySelectorAll("input, textarea")];
  let firstInvalid = null;

  fields.forEach((field) => {
    const isValid = field.value.trim().length > 0 && field.checkValidity();
    field.parentElement.classList.toggle("valid", isValid);
    field.parentElement.classList.toggle("invalid", !isValid);
    if (!isValid && !firstInvalid) {
      firstInvalid = field;
    }
  });

  if (firstInvalid) {
    showAlert("Please fill in all fields before sending.");
    firstInvalid.focus();
    return;
  }

  const formData = new FormData(currentForm);
  if (submitButton) submitButton.disabled = true;

  try {
    const response = await fetch(currentForm.action, {
      method: currentForm.method,
      body: formData,
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error("Form submission failed");
    }

    showAlert("Your message has been sent.");
    currentForm.reset();
    fields.forEach((field) => {
      field.parentElement.classList.remove("valid", "invalid", "focusIn");
    });
  } catch (error) {
    showAlert(
      "Oops! There was a problem delivering your message, please contact via other means."
    );
  } finally {
    if (submitButton) submitButton.disabled = false;
  }
}

if (form) {
  form.addEventListener("submit", handleSubmit);

  form.querySelectorAll("input, textarea").forEach((field) => {
    const wrapper = field.parentElement;

    field.addEventListener("input", () => {
      const hasValue = field.value.trim().length > 0;
      wrapper.classList.toggle("valid", hasValue);
      wrapper.classList.toggle("invalid", !hasValue);
    });

    field.addEventListener("focusin", () => {
      wrapper.classList.add("focusIn");
    });

    field.addEventListener("focusout", () => {
      wrapper.classList.remove("focusIn");
    });
  });
}

function bindButtonActivation(element, handler) {
  if (!element) return;

  element.addEventListener("click", handler);
  element.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handler(event);
    }
  });
}

// Mobile navigation
const navMenu = document.getElementById("nav-menu");
const navToggle = document.getElementById("nav-toggle");
const navClose = document.getElementById("nav-close");

function setMenuOpen(isOpen) {
  navMenu?.classList.toggle("show-menu", isOpen);
  navToggle?.setAttribute("aria-expanded", String(isOpen));
}

bindButtonActivation(navToggle, () => setMenuOpen(true));
bindButtonActivation(navClose, () => setMenuOpen(false));

document.querySelectorAll(".nav_link").forEach((link) => {
  link.addEventListener("click", () => {
    setMenuOpen(false);
  });
});

// Skills accordion
const skillContent = [...document.querySelectorAll(".skill")];
const skillHeaders = document.querySelectorAll(".skills_header");

skillHeaders.forEach((header, index) => {
  const skillItem = skillContent[index];
  if (!skillItem) return;

  header.setAttribute("role", "button");
  header.setAttribute("tabindex", "0");
  header.setAttribute("aria-expanded", String(skillItem.classList.contains("skills_open")));

  bindButtonActivation(header, () => {
    const isOpen = skillItem.classList.toggle("skills_open");
    header.setAttribute("aria-expanded", String(isOpen));
  });
});

// Qualification tabs
const education = document.getElementById("education");
const work = document.getElementById("work");
const educationHeader = document.getElementById("educationheader");
const workHeader = document.getElementById("workheader");

function setQualificationTab(activeSection, inactiveSection, activeHeader, inactiveHeader) {
  activeSection?.classList.remove("qualification-inactive");
  inactiveSection?.classList.add("qualification-inactive");

  if (activeHeader) {
    activeHeader.style.color = "var(--first-color)";
    activeHeader.setAttribute("aria-pressed", "true");
  }
  if (inactiveHeader) {
    inactiveHeader.style.color = "var(--text-color)";
    inactiveHeader.setAttribute("aria-pressed", "false");
  }
}

if (education && work && educationHeader && workHeader) {
  [educationHeader, workHeader].forEach((header) => {
    header.setAttribute("role", "button");
    header.setAttribute("tabindex", "0");
  });

  setQualificationTab(education, work, educationHeader, workHeader);

  bindButtonActivation(educationHeader, () => {
    if (education.classList.contains("qualification-inactive")) {
      setQualificationTab(education, work, educationHeader, workHeader);
    }
  });

  bindButtonActivation(workHeader, () => {
    if (work.classList.contains("qualification-inactive")) {
      setQualificationTab(work, education, workHeader, educationHeader);
    }
  });
}

// Certificate carousel + hierarchical category filters
const swiperElement = document.querySelector(".mySwiper");

if (swiperElement && typeof Swiper !== "undefined") {
  const certificateWrapper = swiperElement.querySelector(".swiper-wrapper");
  const originalCertificateSlides = certificateWrapper
    ? [...certificateWrapper.querySelectorAll(".certificate_content")].map((slide) => slide.outerHTML)
    : [];

  const professionalTitles = new Set([
    "Dynatrace Certified Platform Associate",
    "SecIron Certified Product Specialist: IronWALL",
    "Human Capital Human Resource Management (BNSP)",
    "SAP Certified - SAP Business One",
    "Cisco Certified Network Associate Security (CCNA)",
    "Cisco Certified Network Associate Cyber Ops (CCNA)",
    "Cobit 2019 Framework & Methodology",
  ]);

  const categoryMap = {
    "Dynatrace Certified Platform Associate": "observability",
    "SecIron Certified Product Specialist: IronWALL": "security",
    "Get Started with AI Agent Development on Azure": "ai",
    "Implement a Responsible Generative AI Solution in Microsoft Foundry": "ai",
    "Get Started with Azure SQL Database for Modern Application Development": "data",
    "Describe Cloud Computing": "cloud",
    "Describe the Core Architectural Components of Azure": "cloud",
    "Describe Azure Compute and Networking Services": "cloud",
    "Describe Azure Storage Services": "cloud",
    "Describe Azure Identity, Access, and Security": "security",
    "Describe Features and Tools in Azure for Governance and Compliance": "it-governance",
    "Describe Monitoring Tools in Azure": "cloud",
    "Deploy and Manage Active Directory Domain Services Domain Controllers": "sysadmin",
    "Create and Manage Active Directory Objects": "sysadmin",
    "Create and Configure Group Policy Objects in Active Directory": "sysadmin",
    "Manage Security in Active Directory": "security",
    "The Principles of Sustainable Software Engineering": "devops",
    "Data Science Certificate": "data",
    "Data Analyst Certificate": "data",
    "Introduction To Machine Learning": "data",
    "Introduction to Data Preprocessing": "data",
    "Correlation Analysis": "data",
    "Probability And Distribution": "data",
    "Hypothesis testing": "data",
    "Data Visualization": "data",
    "Statistics Introduction": "data",
    "Descriptive Analysis": "data",
    "Kaggle, GitHub, Kedro": "data",
    "Data Science Introduction": "data",
    "Process Design Thinking UI/UX": "uiux",
    "Fundamental UI/UX": "uiux",
    "Creating Professional Application Database": "data",
    "Basic DevOps": "devops",
    "Computer Networking for Beginners": "networking",
    "Cloud Practitioner Essentials (Belajar Dasar AWS Cloud)": "cloud",
    "Human Capital Human Resource Management (BNSP)": "hr",
    "Competency And Benefit": "hr",
    "HR Competency": "hr",
    "Recruitment Specialist": "hr",
    "Training & Development Human Resource": "hr",
    "SAP Certified - SAP Business One": "erp",
    "Cisco Certified Network Associate Security (CCNA)": "security",
    "Cisco Certified Network Associate Cyber Ops (CCNA)": "security",
    "Cobit 2019 Framework & Methodology": "it-governance",
  };

  const categoryLabels = {
    observability: "Observability",
    ai: "AI",
    cloud: "Cloud",
    sysadmin: "System Admin",
    data: "Data",
    devops: "DevOps",
    security: "Security",
    uiux: "UI/UX",
    hr: "HR",
    networking: "Networking",
    erp: "ERP",
    "it-governance": "IT Governance",
    other: "Other",
  };

  const getCertificateTitle = (slideHtml) => slideHtml
    .match(/<h3[^>]*class="certificate_title"[^>]*>([\s\S]*?)<\/h3>/i)?.[1]
    ?.replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();

  const classifyCertificate = (slideHtml) => {
    const title = getCertificateTitle(slideHtml);
    return {
      type: professionalTitles.has(title) ? "professional" : "course",
      category: categoryMap[title] || "other",
    };
  };

  const filterContainer = document.createElement("div");
  filterContainer.className = "certificate_filters";
  filterContainer.setAttribute("aria-label", "Certificate filters");

  const typeFilters = document.createElement("div");
  typeFilters.className = "certificate_filter_group certificate_filter_group--type";
  typeFilters.setAttribute("role", "group");
  typeFilters.setAttribute("aria-label", "Certificate type");

  const categoryFilters = document.createElement("div");
  categoryFilters.className = "certificate_filter_group certificate_filter_group--category";
  categoryFilters.setAttribute("role", "group");
  categoryFilters.setAttribute("aria-label", "Certificate category");

  const createFilterButton = (key, label, group) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "certificate_filter";
    button.dataset.filter = key;
    button.textContent = label;
    group.appendChild(button);
    return button;
  };

  createFilterButton("all", "All", typeFilters);
  createFilterButton("professional", "Professional", typeFilters);
  createFilterButton("course", "Courses & Training", typeFilters);

  filterContainer.appendChild(typeFilters);
  filterContainer.appendChild(categoryFilters);
  swiperElement.parentElement?.insertBefore(filterContainer, swiperElement);

  const swiper = new Swiper(swiperElement, {
    cssMode: true,
    loop: true,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
      dynamicBullets: true,
      dynamicMainBullets: 1,
    },
    mousewheel: true,
    keyboard: true,
  });

  let activeType = "all";
  let activeCategory = "all";

  const renderCategoryFilters = () => {
    categoryFilters.innerHTML = "";

    if (activeType === "all") {
      categoryFilters.hidden = true;
      return;
    }

    categoryFilters.hidden = false;

    const categories = [...new Set(
      originalCertificateSlides
        .map(classifyCertificate)
        .filter((item) => item.type === activeType)
        .map((item) => item.category)
    )];

    createFilterButton("all", "All", categoryFilters);

    categories.forEach((category) => {
      createFilterButton(category, categoryLabels[category] || "Other", categoryFilters);
    });

    categoryFilters.querySelector(".certificate_filter")?.classList.add("is-active");
  };

  const updateActiveButtons = () => {
    typeFilters.querySelectorAll(".certificate_filter").forEach((button) => {
      const isActive = button.dataset.filter === activeType;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    categoryFilters.querySelectorAll(".certificate_filter").forEach((button) => {
      const isActive = button.dataset.filter === activeCategory;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
  };

  const applyCertificateFilter = () => {
    const selectedSlides = originalCertificateSlides.filter((slide) => {
      const item = classifyCertificate(slide);
      const typeMatches = activeType === "all" || item.type === activeType;
      const categoryMatches = activeCategory === "all" || item.category === activeCategory;
      return typeMatches && categoryMatches;
    });

    const shouldLoop = selectedSlides.length > 1;
    if (swiper.params.loop) {
      swiper.loopDestroy();
    }
    swiper.params.loop = shouldLoop;
    swiper.removeAllSlides();
    swiper.appendSlide(selectedSlides);
    if (shouldLoop) {
      swiper.loopCreate();
    }
    swiper.update();
    if (shouldLoop) {
      swiper.slideToLoop(0, 0);
      [swiper.navigation?.prevEl, swiper.navigation?.nextEl].forEach((btn) => {
        if (!btn) return;
        btn.classList.remove(
          swiper.params.navigation.disabledClass,
          swiper.params.navigation.lockClass
        );
        btn.setAttribute("tabindex", "0");
        btn.setAttribute("aria-disabled", "false");
      });
    } else {
      swiper.slideTo(0, 0);
      swiper.navigation?.update();
    }
    swiper.pagination.render();
    swiper.pagination.update();
    updateActiveButtons();
  };

  typeFilters.querySelectorAll(".certificate_filter").forEach((button) => {
    button.setAttribute("aria-pressed", button.dataset.filter === "all" ? "true" : "false");

    button.addEventListener("click", () => {
      activeType = button.dataset.filter;
      activeCategory = "all";
      renderCategoryFilters();
      applyCertificateFilter();
    });
  });

  categoryFilters.addEventListener("click", (event) => {
    const button = event.target.closest(".certificate_filter");
    if (!button) return;

    activeCategory = button.dataset.filter;
    applyCertificateFilter();
  });

  renderCategoryFilters();
  updateActiveButtons();
}
// Scroll-based navigation state
const sections = [...document.querySelectorAll("section[id]")];

function scrollActive() {
  const scrollY = window.pageYOffset;
  const triggerOffset = window.innerWidth <= 767 ? 50 : 120;
  const atBottom =
    window.innerHeight + scrollY >= document.documentElement.scrollHeight - 2;

  sections.forEach((section, index) => {
    const sectionTop = section.offsetTop - triggerOffset;
    const sectionBottom = sectionTop + section.offsetHeight;
    const navLink = document.querySelector(
      '.nav_menu a[href="#' + section.id + '"]'
    );

    if (!navLink) return;

    const isLast = index === sections.length - 1;
    const isActive = atBottom
      ? isLast
      : scrollY >= sectionTop && scrollY < sectionBottom;

    navLink.classList.toggle("active-link", isActive);
  });
}

window.addEventListener("scroll", scrollActive, { passive: true });
scrollActive();

// 404 Go Back fallback
document.getElementById("go-back")?.addEventListener("click", (event) => {
  if (document.referrer && window.history.length > 1) {
    event.preventDefault();
    window.history.back();
  }
});

// Header shadow
function scrollHeader() {
  const header = document.getElementById("header");

  if (!header) return;

  header.classList.toggle("scroll-header", window.scrollY >= 80);
}

window.addEventListener("scroll", scrollHeader, { passive: true });

// Scroll-to-top button
function scrollUp() {
  const scrollUpButton = document.getElementById("scroll-up");

  if (!scrollUpButton) return;

  scrollUpButton.classList.toggle("show-scroll", window.scrollY >= 560);
}

window.addEventListener("scroll", scrollUp, { passive: true });

// Dark/light theme
const themeButton = document.getElementById("theme-button");
const darkTheme = "dark-theme";

if (themeButton) {
  const selectedTheme = localStorage.getItem("selected-theme");

  function applyTheme(isDark) {
    document.body.classList.toggle(darkTheme, isDark);
    themeButton.classList.toggle("uil-sun", isDark);
    themeButton.classList.toggle("uil-moon", !isDark);
    themeButton.setAttribute("aria-pressed", String(isDark));
  }

  applyTheme(selectedTheme === "dark");

  bindButtonActivation(themeButton, () => {
    const nextIsDark = !document.body.classList.contains(darkTheme);
    applyTheme(nextIsDark);

    localStorage.setItem("selected-theme", nextIsDark ? "dark" : "light");
    localStorage.setItem("selected-icon", nextIsDark ? "uil-sun" : "uil-moon");
  });
}

// Typing animation
const typeTarget = document.querySelector(".type");

if (typeTarget && typeof Typed !== "undefined") {
  new Typed(typeTarget, {
    strings: [
      "Technical Consultant",
      "DevSecOps &amp; Cloud Engineer",
      "Full-Stack &amp; Data Builder",
    ],
    smartBackspace: true,
    startDelay: 1000,
    typeSpeed: 130,
    backDelay: 1000,
    backSpeed: 60,
    loop: true,
  });
}

// Projects pagination
const projectPages = document.getElementById("project-pages");
const projectNumbers = document.getElementById("project-page-numbers");
const projectPrev = document.getElementById("project-prev");
const projectNext = document.getElementById("project-next");

if (projectPages && projectNumbers && projectPrev && projectNext) {
  const perPage = 6;
  const projects = [
    // PAGE 1 — FEATURED ARCHITECTURE, INFRA & SAAS.
    {
      title: "Enterprise Infrastructure Transformation Blueprint",
      category: "Enterprise Architecture",
      description:
        "Designed and developed an Enterprise Infrastructure Transformation Blueprint to modernize IT architecture, improve scalability, and enhance operational efficiency.",
      image: "./assets/img/enterprise-infrastructure-transformation-blueprint.jpg",
      url: "https://docs.google.com/presentation/d/1vfxUEwYCJ9Tv3lRzk4Bh1DT-Righ0IOYAxslNPKX5G8/edit?usp=sharing",
      fit: "contain",
      bg: "#f9fbff",
    },
    {
      title: "Securing ReactJS: Implementing a DevSecOps Pipeline with Snyk & SonarCloud",
      category: "DevSecOps",
      description:
        "Built an automated Shift-Left DevSecOps pipeline for ReactJS using GitHub Actions, Snyk, and SonarCloud. Runs in 39 seconds, detects code and dependency risks in real time, and achieves Security Rating A.",
      image: "./assets/img/devsecops-reactjs-snyk-sonarcloud.webp",
      url: "https://medium.com/@rizkyaryendigumilang/securing-reactjs-implementing-a-devsecops-pipeline-with-snyk-sonarcloud-b10f49d2a6b5",
      fit: "contain",
      bg: "#ffffff",
    },
    {
      title: "Hardened Production VPS & DevOps Automation",
      category: "DevOps & Cloud",
      description:
        "Built a secure multi-app Linux VPS with Caddy, Docker, and systemd. Automated server ops using a Telegram DevOps bot, auto-healing watchdog, and GPG-encrypted nightly backups.",
      image: "./assets/img/hardened-production-vps-devops.jpg",
      url: "https://drive.google.com/drive/folders/1dUbmv9u-Pz9QgOYgLJsYBSWTl46bjnSk?usp=drive_link",
      fit: "contain",
      bg: "#ffffff",
      linkLabel: "View architecture",
    },
    {
      title: "Homelab STB Command Center",
      category: "Infrastructure",
      description:
        "Building a hardened ARM64 Armbian home server with zero-trust Tailscale HTTPS access. This project integrates a FastAPI RBAC NVR with automated cloud archiving, Telegram security alerts, encrypted backups, and self-hosted Vaultwarden, AdGuard, and Gatus.",
      image: "./assets/img/homelab-stb-command-center.jpg",
      url: "https://drive.google.com/drive/folders/1beD0Dfy_M1jQntkAbFzZLI7nnxm88KNl?usp=sharing",
      fit: "contain",
      bg: "#ffffff",
      linkLabel: "View topology",
    },
    {
      title: "Kept",
      category: "Security & Mobile",
      description:
        "Building an offline-first personal vault for Web, Android, and iOS used by 200+ active users to secure passwords, documents, and cards. It uses client-side Argon2id and AES-256-GCM encryption with biometric unlock.",
      image: "./assets/img/kept-vault.jpg",
      url: "https://github.com/rizkyaryendigumilang/Kept",
      fit: "contain",
      bg: "#ffffff",
    },
    {
      title: "LifePlanner",
      category: "Full-Stack SaaS",
      description:
        "Building and operating a personal finance and productivity SaaS platform serving 200+ active users across web and mobile. This project integrates React, Express, and PocketBase with OCR receipt scanning, live portfolio tracking, iOS Shortcuts, and automated VPS CI/CD.",
      image: "./assets/img/life-planner.jpg",
      url: "https://43.156.236.102/life-planner/",
      fit: "contain",
      bg: "#ffffff",
    },

    // PAGE 2 — PLATFORMS, AUTOMATION & SECURITY.
    {
      title: "Helpdesk CRM",
      category: "Full-Stack & Security",
      description:
        "Offline-first, multi-tenant helpdesk CRM that puts tickets from 7 production VPS apps in one place, with HMAC-SHA256 JIT SSO handoff, composite-key tenant isolation, real-time PocketBase outbox sync, and automatic SLA escalation.",
      image: "./assets/img/helpdesk-crm.jpg",
      url: "https://github.com/rizkyaryendigumilang/ticketing-system",
      fit: "contain",
      bg: "#f8fafc",
    },
    {
      title: "Wedding Planner Platform",
      category: "Full-Stack & PWA",
      description:
        "Building an offline-first wedding management app (PWA, Android, iOS) with React, PocketBase, and Capacitor serving 200+ users. It integrates role-based access, budget tracking, WhatsApp invitations, and a real-time reception check-in.",
      image: "./assets/img/wedding-planner-platform.jpg",
      url: "https://43.156.236.102/wedding/login",
      fit: "contain",
      bg: "#f9fafc",
    },
    {
      title: "Autonomous E-Commerce Deal & Affiliate Bot (DiskonBot)",
      category: "Automation & Backend",
      description:
        "Telegram bot that collects deals from multiple marketplaces and shares affiliate links with 200+ active users. Built with Python, FastAPI, SQLite, and an automated scraping pipeline, plus a live web dashboard to verify prices and track clicks.",
      image: "./assets/img/diskonbot-affiliate.jpg",
      url: "https://t.me/infodiskonbykiky",
      fit: "contain",
      bg: "#f8fbff",
    },
    {
      title: "DevSecOps Automated Scanner",
      category: "DevSecOps",
      description:
        "Automated vulnerability scanning for containerized apps. Trivy audits each image in real time, and an SMTP alert sends the security report straight to the administrator's email.",
      image: "./assets/img/devsecops-trivy-scanner.jpg",
      url: "https://medium.com/@rizkyaryendigumilang/devsecops-pipeline-automated-security-scanning-with-trivy-and-docker-80b22e9c4e7b",
      fit: "contain",
      bg: "#f9f8ff",
    },
    {
      title: "Netflix Analytic Dashboard",
      category: "Data Analytics",
      description:
        "Netflix customer behavior analytical dashboard using distribution, rating and viewing data.",
      image: "./assets/img/Netflix-analytics dashbord.png",
      url: "https://public.tableau.com/views/NetflixDashbord_16937407459010/Dashboard1?%3Alanguage=en-US&publish=yes&%3Adisplay_count=n&%3Aorigin=viz_share_link",
    },
    {
      title: "HR Analytic Dashboard",
      category: "Data Analytics",
      description:
        "Tableau HR dashboard covering attrition, employees, gender, satisfaction, age and education.",
      image: "./assets/img/HR Analytics Dashboard.png",
      url: "https://public.tableau.com/views/HRANALYTICSDASHBORD_16934967560170/HRANALYTICSDASHBOARD?%3Alanguage=en-US&publish=yes&%3Adisplay_count=n&%3Aorigin=viz_share_link",
    },

    // PAGE 3 — DATA ANALYTICS & BOOTCAMP APIS.
    {
      title: "US Delay Flight 2017-2023",
      category: "Data Analytics",
      description:
        "Tableau dashboard analyzing delayed flights in the US by airline and year.",
      image: "./assets/img/US Flight Delay 2017-2022.png",
      url: "https://public.tableau.com/views/USFlightDelay2017-2023/map?:language=en-US&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link",
    },
    {
      title: "Restaurants Order Overview Dashboard",
      category: "Data Analytics",
      description:
        "Interactive dashboard presenting key metrics and insights from restaurant order data.",
      image: "./assets/img/Resto-overview-dash.png",
      url: "https://lookerstudio.google.com/reporting/b357af35-231f-44e0-915e-1581a58369e8",
    },
    {
      title: "API Text Cleansing",
      category: "Development",
      description:
        "API for cleaning text and files, with a local /docs interface. Created for my bootcamp class.",
      image: "./assets/img/output.png",
      url: "https://github.com/rizkyaryendigumilang/23001042-15-Kiky-project-gold",
    },
  ];

  let page = 1;
  let timer;
  const total = Math.max(1, Math.ceil(projects.length / perPage));

  function buildCardsHtml(items) {
    return items
      .map(
        (p) => `
      <article class="project-card">
        <a class="project-image" href="${p.url}" tabindex="-1" aria-hidden="true" target="_blank" rel="noopener noreferrer"${p.bg ? ` style="background:${p.bg}"` : ""}>
          <img src="${p.image}" alt="${p.title}" loading="lazy" decoding="async"${p.fit ? ` style="object-fit:${p.fit}"` : ""}>
        </a>
        <div class="project-content">
          <span class="project-category">${p.category}</span>
          <h3>${p.title}</h3>
          <p>${p.description}</p>
          <a class="project-link" href="${p.url}" target="_blank" rel="noopener noreferrer">
            ${p.linkLabel || "View project"} <i class="uil uil-arrow-up-right"></i>
          </a>
        </div>
      </article>`
      )
      .join("");
  }

  function render(nextPage, direction = 1, immediate = false) {
    const start = (nextPage - 1) * perPage;
    const items = projects.slice(start, start + perPage);
    window.clearTimeout(timer);

    if (immediate) {
      projectPages.innerHTML = buildCardsHtml(items);
      projectPages.classList.remove("is-changing");
      return;
    }

    projectPages.dataset.direction = direction > 0 ? "next" : "prev";
    projectPages.classList.add("is-changing");

    timer = window.setTimeout(() => {
      projectPages.innerHTML = buildCardsHtml(items);
      projectPages.classList.remove("is-changing");
    }, 420);
  }

  function paginate() {
    projectNumbers.innerHTML = Array.from({ length: total }, (_, i) => {
      const n = i + 1;
      return `<button class="project-page-number${n === page ? " active" : ""}" type="button" aria-label="Go to page ${n}" ${n === page ? 'aria-current="page"' : ""}>${String(n).padStart(2, "0")}</button>`;
    }).join("");
    projectNumbers.querySelectorAll("button").forEach((b, i) => {
      b.onclick = () => change(i + 1);
    });
    projectPrev.disabled = page === 1;
    projectNext.disabled = page === total;
  }

  function change(nextPage) {
    if (nextPage < 1 || nextPage > total || nextPage === page) return;
    const direction = nextPage > page ? 1 : -1;
    page = nextPage;
    render(page, direction);
    paginate();
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  projectPrev.onclick = () => change(page - 1);
  projectNext.onclick = () => change(page + 1);
  render(page, 1, true);
  paginate();
}
