/**
 * ORAA DEVELOPERS — Global Runtime Entry
 * Initializes shared layout, motion reveals, hero cinema playback,
 * parallax, brochures, forms, and lightbox.
 */

import { SITE_CONFIG } from "../config/site.config.js";
import { initLayout } from "../components/layout.js";
import { initForms } from "../components/forms.js";
import { initBrochures } from "../components/brochure.js";
import { initLightbox } from "../components/gallery-lightbox.js";

document.addEventListener("DOMContentLoaded", () => {
  initLayout();
  initScrollReveals();
  initHeroStage();
  initParallax();
  initForms();
  initBrochures();
  initLightbox();
});

export function initScrollReveals() {
  const targets = document.querySelectorAll("[data-reveal]");
  if (!targets.length) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}

function initHeroStage() {
  const stage = document.getElementById("hero-media-stage");
  if (!stage) return;

  const base = document.body.dataset.base || ".";
  const videoUrl = SITE_CONFIG.media.heroVideoUrl;

  if (videoUrl) {
    const poster = SITE_CONFIG.media.heroVideoPoster
      ? `${base}/${SITE_CONFIG.media.heroVideoPoster}`
      : "";
    stage.innerHTML = `
      <video class="hero__video" autoplay muted loop playsinline poster="${poster}">
        <source src="${videoUrl}" type="video/mp4" />
      </video>
    `;
    return;
  }

  const slides = stage.querySelectorAll(".hero__slide");
  if (slides.length <= 1) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;

  let index = 0;
  setInterval(() => {
    slides[index].classList.remove("is-active");
    index = (index + 1) % slides.length;
    slides[index].classList.add("is-active");
  }, 6500);
}

function initParallax() {
  const items = document.querySelectorAll("[data-parallax]");
  if (!items.length) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let ticking = false;
  const update = () => {
    const vh = window.innerHeight;
    items.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > vh) return;
      const progress = (vh - rect.top) / (vh + rect.height);
      const offset = (progress - 0.5) * 28;
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.04)`;
    });
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true }
  );
}
