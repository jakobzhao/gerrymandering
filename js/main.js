// ============================================================
// Lines That Bind — main entry point
// Boots i18n, wires the language toggle, then mounts every
// visualization module. Modules listen on the "i18n:change"
// custom event and re-render themselves when the language flips.
// ============================================================

import { setLang, getLang, applyToDom } from "./i18n.js";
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
        sections.forEach(s => s.link.classList.toggle(
          "is-active", s.el === e.target
        ));
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px", threshold: 0 });

  sections.forEach(s => observer.observe(s.el));
}
