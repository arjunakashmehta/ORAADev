/**
 * ORAA DEVELOPERS — Global Runtime Entry
 * Restrained reveal animations, calm hero cross-dissolve, forms, brochures, lightbox.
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
    { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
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
      <video class="hero__video" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;" autoplay muted loop playsinline poster="${poster}">
        <source src="${videoUrl}" type="video/mp4" />
      </video>
    `;
    return;
  }

  const slides = stage.querySelectorAll(".hero__slide");
  const dots = document.querySelectorAll(".hero__dot");
  const captionEl = document.getElementById("hero-caption");
  if (slides.length <= 1) return;

  let index = 0;
  const activate = (next) => {
    slides[index].classList.remove("is-active");
    dots[index]?.classList.remove("is-active");
    index = (next + slides.length) % slides.length;
    slides[index].classList.add("is-active");
    dots[index]?.classList.add("is-active");
    if (captionEl) {
      captionEl.textContent = slides[index].dataset.caption || "";
    }
  };

  if (captionEl) {
    captionEl.textContent = slides[0].dataset.caption || "";
  }

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let timer = null;
  const startAuto = () => {
    if (reduced) return;
    clearInterval(timer);
    timer = setInterval(() => activate(index + 1), 5500);
  };

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      activate(i);
      startAuto();
    });
  });

  startAuto();
}
