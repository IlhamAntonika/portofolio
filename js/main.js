const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");
const header = document.getElementById("site-header");
const progress = document.getElementById("scroll-progress");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function getStoredTheme() {
  try {
    return localStorage.getItem("ilham-theme");
  } catch (error) {
    return null;
  }
}

function storeTheme(theme) {
  try {
    localStorage.setItem("ilham-theme", theme);
  } catch (error) {
    return;
  }
}

function syncThemeControl(theme) {
  const isLight = theme === "light";
  themeToggle.setAttribute("aria-pressed", String(isLight));
  themeToggle.setAttribute("aria-label", isLight ? "Aktifkan mode gelap" : "Aktifkan mode terang");
}

const storedTheme = getStoredTheme();
if (storedTheme === "light" || storedTheme === "dark") {
  root.dataset.theme = storedTheme;
}
syncThemeControl(root.dataset.theme);

themeToggle.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = nextTheme;
  storeTheme(nextTheme);
  syncThemeControl(nextTheme);
});

function closeMenu() {
  nav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Buka menu");
}

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Tutup menu" : "Buka menu");
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("click", (event) => {
  if (!nav.classList.contains("is-open")) return;
  if (nav.contains(event.target) || menuToggle.contains(event.target)) return;
  closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 880) closeMenu();
});

function updateScrollState() {
  const scrollTop = window.scrollY;
  const scrollRange = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = scrollRange > 0 ? Math.min(scrollTop / scrollRange, 1) : 0;
  progress.style.width = `${ratio * 100}%`;
  header.classList.toggle("is-scrolled", scrollTop > 12);
}

window.addEventListener("scroll", updateScrollState, { passive: true });
updateScrollState();

const revealItems = document.querySelectorAll(".reveal");

if (prefersReducedMotion) {
  revealItems.forEach((item) => item.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  revealItems.forEach((item) => revealObserver.observe(item));
}

const navLinks = Array.from(nav.querySelectorAll('a[href^="#"]'));
const observedSections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if (observedSections.length > 0) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const isActive = link.getAttribute("href") === `#${entry.target.id}`;
          link.classList.toggle("is-active", isActive);
          if (isActive) {
            link.setAttribute("aria-current", "true");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      });
    },
    { rootMargin: "-40% 0px -52% 0px", threshold: 0 }
  );
  observedSections.forEach((section) => sectionObserver.observe(section));
}

const aboutSection = document.getElementById("about");
window.addEventListener(
  "scroll",
  () => {
    if (!aboutSection) return;
    if (aboutSection.getBoundingClientRect().top > window.innerHeight * 0.5) {
      navLinks.forEach((link) => {
        link.classList.remove("is-active");
        link.removeAttribute("aria-current");
      });
    }
  },
  { passive: true }
);

const filterButtons = Array.from(document.querySelectorAll(".filter"));
const projectCards = Array.from(document.querySelectorAll(".project"));

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });
    projectCards.forEach((card) => {
      const shouldShow = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !shouldShow);
      if (shouldShow) card.classList.add("is-visible");
    });
  });
});

filterButtons.forEach((button) => {
  button.setAttribute("aria-pressed", String(button.classList.contains("is-active")));
});

const dialog = document.getElementById("project-dialog");
const dialogContent = document.getElementById("dialog-content");
const dialogClose = document.getElementById("dialog-close");
let lastDialogTrigger = null;

document.querySelectorAll(".js-open-project").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".project");
    const template = card ? card.querySelector(".project-detail") : null;
    if (!template) return;
    dialogContent.innerHTML = "";
    dialogContent.appendChild(template.content.cloneNode(true));
    const title = dialogContent.querySelector(".detail-head h2");
    if (title) {
      title.id = "dialog-title";
      dialog.setAttribute("aria-labelledby", title.id);
    }
    lastDialogTrigger = button;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    dialogClose.focus();
  });
});

function closeDialog() {
  if (dialog.open) dialog.close();
}

dialogClose.addEventListener("click", closeDialog);

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) closeDialog();
});

dialog.addEventListener("close", () => {
  document.body.style.overflow = "";
  dialogContent.innerHTML = "";
  if (lastDialogTrigger) lastDialogTrigger.focus();
});

const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());
