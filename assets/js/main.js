// Contact form
const form = document.getElementById("contact-form");

function showAlert(message) {
  const alertBox = document.querySelector(".alert_style");
  const status = document.getElementById("alert");

  if (!alertBox || !status) return;

  status.textContent = message;
  alertBox.style.display = "block";

  window.setTimeout(() => {
    alertBox.style.display = "none";
  }, 4000);
}

async function handleSubmit(event) {
  event.preventDefault();

  const formData = new FormData(event.currentTarget);

  try {
    const response = await fetch(event.currentTarget.action, {
      method: event.currentTarget.method,
      body: formData,
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error("Form submission failed");
    }

    showAlert("Your message has been sent.");
    event.currentTarget.reset();
  } catch (error) {
    showAlert(
      "Oops! There was a problem delivering your message, please contact via other means."
    );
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
      if (slide.includes('data-certificate-template="true"')) {
        return activeType === "all";
      }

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
const sections = document.querySelectorAll("section[id]");

function scrollActive() {
  const scrollY = window.pageYOffset;

  sections.forEach((section) => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 50;
    const sectionId = section.id;
    const navLink = document.querySelector(
      '.nav_menu a[href="#' + sectionId + '"]'
    );

    if (!navLink) return;

    const isActive =
      scrollY > sectionTop && scrollY <= sectionTop + sectionHeight;

    navLink.classList.toggle("active-link", isActive);
  });
}

window.addEventListener("scroll", scrollActive, { passive: true });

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
