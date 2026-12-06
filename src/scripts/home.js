/**
 * ORAA DEVELOPERS — Homepage Hydration
 * Renders asymmetric featured projects spread & separated associated project.
 */

import { PROJECTS_DATA } from "../data/projects.data.js";
import { COMPANY_DATA } from "../data/company.data.js";
import { renderArchitecturalPlate, renderProjectFigure } from "../components/plates.js";
import { initScrollReveals } from "./main.js";

document.addEventListener("DOMContentLoaded", () => {
  hydrateHomeIntro();
  hydrateHomeFeatured();
  hydrateHomeLegacy();
  hydrateHomePhilosophy();
  initScrollReveals();
});

function hydrateHomeIntro() {
  const host = document.getElementById("home-intro-slot");
  if (!host) return;
  const { kicker, headline, body } = COMPANY_DATA.homeIntro;
  host.innerHTML = `
    <div class="home-intro">
      <div data-reveal>
        <div class="kicker" style="margin-bottom:0.85rem;">${kicker}</div>
        <h2 class="h2">${headline}</h2>
      </div>
      <div data-reveal data-reveal-delay="1">
        <p class="lead">${body}</p>
        <div style="margin-top:1.75rem;">
          <a href="about/" class="text-action">About ORAA →</a>
        </div>
      </div>
    </div>
  `;
}

function hydrateHomeFeatured() {
  const spread = document.getElementById("home-featured-spread");
  const assocSlot = document.getElementById("home-associated-slot");
  if (!spread) return;

  const casa = PROJECTS_DATA.find((p) => p.id === "casa-de-patio");
  const secondary = PROJECTS_DATA.filter(
    (p) => !p.isAssociatedFounderExperience && p.id !== "casa-de-patio"
  );
  const zephyr = PROJECTS_DATA.find((p) => p.id === "zephyr");

  const primaryHtml = casa
    ? `
    <article class="featured-spread__primary" data-reveal>
      <a href="${casa.url}" class="project-figure__media" aria-label="${casa.name}">
        <img src="${casa.cardImage}" alt="${casa.name} — ${casa.shortLocation}" loading="lazy" />
      </a>
      <div class="project-figure__meta" style="padding-top:0;">
        <div class="project-figure__tag">${casa.classification}</div>
        <h3 class="project-figure__title" style="font-size:clamp(1.85rem, 2.8vw, 2.5rem);">
          <a href="${casa.url}">${casa.name}</a>
        </h3>
        <div class="project-figure__loc">${casa.location}</div>
        <p class="project-figure__summary">${casa.summary}</p>
        <div style="margin-top:0.85rem;">
          <a href="${casa.url}" class="text-action">View project →</a>
        </div>
      </div>
    </article>
  `
    : "";

  const secondaryHtml = secondary
    .map(
      (p) => `
    <div class="featured-spread__half">
      ${renderProjectFigure(p, ".")}
    </div>
  `
    )
    .join("");

  spread.innerHTML = primaryHtml + secondaryHtml;

  if (assocSlot && zephyr) {
    assocSlot.innerHTML = `
      <div class="associated-divider">
        <div class="arch-grid" style="align-items:center;">
          <div class="span-7" data-reveal>
            <a href="${zephyr.url}" class="project-figure__media" aria-label="${zephyr.name}">
              <img src="${zephyr.cardImage}" alt="${zephyr.name} — ${zephyr.shortLocation}" loading="lazy" />
            </a>
          </div>
          <div class="span-5" data-reveal data-reveal-delay="1">
            <div class="kicker" style="margin-bottom:0.75rem;">${zephyr.classification}</div>
            <h3 class="h2" style="margin-bottom:0.4rem;">
              <a href="${zephyr.url}">${zephyr.name}</a>
            </h3>
            <div class="project-figure__loc" style="margin-bottom:1rem;">${zephyr.location}</div>
            <p class="prose" style="margin-bottom:1rem;">${zephyr.summary}</p>
            <p style="font-size:0.84rem; color:var(--ink-muted); margin-bottom:1.35rem;">
              ${zephyr.disclosure}
            </p>
            <a href="${zephyr.url}" class="text-action">View architectural study →</a>
          </div>
        </div>
      </div>
    `;
  }
}

function hydrateHomeLegacy() {
  const host = document.getElementById("home-legacy-slot");
  if (!host) return;
  const { kicker, headline, body, image, imageAlt } = COMPANY_DATA.homeLegacy;

  host.innerHTML = `
    <div class="legacy-split">
      <div class="legacy-split__visual" data-reveal>
        <img src="${image}" alt="${imageAlt}" loading="lazy" />
      </div>
      <div data-reveal data-reveal-delay="1">
        <div class="kicker" style="margin-bottom:0.85rem;">${kicker}</div>
        <h2 class="h2" style="margin-bottom:1.15rem;">${headline}</h2>
        <p class="prose" style="margin-bottom:1.75rem;">${body}</p>
        <a href="about/" class="text-action">Explore our lineage →</a>
      </div>
    </div>
  `;
}

function hydrateHomePhilosophy() {
  const host = document.getElementById("home-philosophy-slot");
  if (!host) return;
  const { kicker, statement } = COMPANY_DATA.homePhilosophy;

  host.innerHTML = `
    <div class="philosophy-statement" data-reveal>
      <div class="kicker">${kicker}</div>
      <blockquote class="philosophy-statement__quote">“${statement}”</blockquote>
      <a href="approach/" class="text-action">Our Approach →</a>
    </div>
  `;
}
