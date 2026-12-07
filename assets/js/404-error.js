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

// NAVIGATION PANEL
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
  link.addEventListener("click", () => setMenuOpen(false));
});

// HEADER SHADOW
function scrollHeader() {
  const header = document.getElementById("header");
  if (!header) return;

  header.classList.toggle("scroll-header", window.scrollY >= 80);
}
window.addEventListener("scroll", scrollHeader, { passive: true });

// DARK/LIGHT THEME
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
