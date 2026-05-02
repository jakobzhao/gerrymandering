// ============================================================
// Lines That Bind — main entry point
// Boots i18n, wires the language toggle, then mounts every
// visualization module. Modules listen on the "i18n:change"
// custom event and re-render themselves when the language flips.
// ============================================================

import { setLang, getLang, t } from "./i18n.js";
import { initShapes }        from "./modules/shapes.js";
import { initPackCrack }     from "./modules/pack-crack.js";
import { initMidtermMap }    from "./modules/midterm-map.js";
import { initMathDetection } from "./modules/math-detection.js";
import { initCourtTimeline } from "./modules/court-timeline.js";
import { initMaParadox }     from "./modules/ma-paradox.js";
import { initRcvSimulator }  from "./modules/rcv-simulator.js";

function ready(fn) {
  if (document.readyState !== "loading") fn();
  else document.addEventListener("DOMContentLoaded", fn);
}

function whenD3Ready(cb, attempts = 0) {
  if (window.d3) return cb();
  if (attempts > 100) return console.error("d3 failed to load");
  setTimeout(() => whenD3Ready(cb, attempts + 1), 50);
}

ready(() => {
  // First, paint the static text in the active language so the page
  // never shows raw English to a Chinese visitor.
  setLang(getLang());
  initLangToggle();
  initMobileMenu();
  initReadingProgress();
  initBackToTop();

  whenD3Ready(() => {
    initShapes("#shapes-gallery");
    initPackCrack("#pack-crack");
    initMidtermMap("#midterm-map");
    initMathDetection({
      compactness: "#viz-compactness",
      efficiency:  "#viz-efficiency",
      mcmc:        "#viz-mcmc",
    });
    initCourtTimeline("#court-timeline");
    initMaParadox("#ma-paradox");
    initRcvSimulator("#rcv-simulator");

    initNavHighlight();
  });
});

function initLangToggle() {
  const buttons = document.querySelectorAll(".site-header__lang button");
  function reflect(lang) {
    buttons.forEach(b => b.classList.toggle("is-active", b.dataset.lang === lang));
  }
  buttons.forEach(b => b.addEventListener("click", () => {
    setLang(b.dataset.lang);
    reflect(b.dataset.lang);
  }));
  reflect(getLang());
}

function initMobileMenu() {
  const header = document.querySelector(".site-header");
  const nav = document.getElementById("primary-nav");
  const menuBtn = document.querySelector(".site-header__menu-btn");
  if (!header || !nav || !menuBtn) return;

  const reflectMenuA11y = () => {
    const open = header.classList.contains("is-nav-open");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute("aria-label", open ? t("ui.menu.close") : t("ui.menu.open"));
  };

  const closeMenu = () => {
    header.classList.remove("is-nav-open");
    reflectMenuA11y();
  };

  menuBtn.addEventListener("click", () => {
    header.classList.toggle("is-nav-open");
    reflectMenuA11y();
  });

  nav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => closeMenu());
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 720) closeMenu();
  });

  window.addEventListener("i18n:change", reflectMenuA11y);
  reflectMenuA11y();
}

function initReadingProgress() {
  const bar = document.querySelector(".reading-progress__bar");
  if (!bar) return;

  let ticking = false;
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    bar.style.width = `${(ratio * 100).toFixed(1)}%`;
    ticking = false;
  };

  const request = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  };

  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", request);
  request();
}

function initBackToTop() {
  const btn = document.querySelector(".back-to-top");
  if (!btn) return;

  const update = () => {
    const show = window.scrollY > window.innerHeight * 0.6;
    btn.classList.toggle("is-visible", show);
  };

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
}

// Highlight current section in the sticky nav as the reader scrolls.
function initNavHighlight() {
  const links = document.querySelectorAll(".site-header__nav a");
  const sections = Array.from(links).map(a => {
    const id = a.getAttribute("href").slice(1);
    return { link: a, el: document.getElementById(id) };
  }).filter(s => s.el);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        sections.forEach(s => {
          const active = s.el === e.target;
          s.link.classList.toggle("is-active", active);
          if (active) s.link.setAttribute("aria-current", "page");
          else s.link.removeAttribute("aria-current");
        });
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px", threshold: 0 });

  sections.forEach(s => observer.observe(s.el));
}
