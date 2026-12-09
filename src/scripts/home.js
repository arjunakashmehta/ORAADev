/**
 * ORAA DEVELOPERS — Homepage Hydration
 * Populates Pillars, About ORAA, Our Developments (ORAA + Associated Zephyr),
 * Our Legacy, Our Philosophy, and Leadership from centralized data modules.
 */

import { PROJECTS_DATA } from "../data/projects.data.js";
import { COMPANY_DATA } from "../data/company.data.js";
import { renderProjectFigure } from "../components/plates.js";
import { initScrollReveals } from "./main.js";

document.addEventListener("DOMContentLoaded", () => {
  hydratePillars();
  hydrateAbout();
  hydrateDevelopments();
  hydrateLegacy();
  hydratePhilosophy();
  hydrateLeadership();
  initScrollReveals();
});

function hydratePillars() {
  const host = document.getElementById("home-pillars-slot");
  if (!host) return;
  host.innerHTML = `
    <div class="pillars-grid">
      ${COMPANY_DATA.pillars
        .map(
          (p, idx) => `
        <div class="pillar-block" data-reveal data-reveal-delay="${idx}">
          <div class="pillar-block__label">${p.label}</div>
          <h2 class="pillar-block__title">${p.title}</h2>
          <p class="pillar-block__copy">${p.copy}</p>
        </div>
      `
        )
        .join("")}
    </div>
  `;
}

function hydrateAbout() {
  const host = document.getElementById("home-about-slot");
  if (!host) return;
  const { kicker, headline, summary } = COMPANY_DATA.about;
  host.innerHTML = `
    <div class="arch-grid" style="align-items:start;">
      <div class="span-5" data-reveal>
        <div class="kicker" style="margin-bottom:0.85rem;">${kicker}</div>
        <h2 class="h2">${headline}</h2>
      </div>
      <div class="span-7" data-reveal data-reveal-delay="1">
        <p class="lead" style="margin-bottom:1.5rem;">${summary}</p>
        <a href="about/" class="text-action">Read company overview →</a>
      </div>
    </div>
  `;
}

function hydrateDevelopments() {
  const grid = document.getElementById("home-developments-grid");
  const assocSlot = document.getElementById("home-associated-slot");

  if (grid) {
    const oraaProjects = PROJECTS_DATA.filter((p) => !p.isAssociatedFounderExperience);
    grid.innerHTML = oraaProjects
      .map((p, i) => renderProjectFigure(p, ".", { wide: i === 0 }))
      .join("");
  }

  if (assocSlot) {
    const zephyr = PROJECTS_DATA.find((p) => p.isAssociatedFounderExperience);
    if (!zephyr) return;
    assocSlot.innerHTML = `
      <div class="associated-section">
        <div class="section-head" data-reveal>
          <div>
            <div class="kicker" style="margin-bottom:0.65rem;">Founder’s Wider Experience</div>
            <h3 class="h2">Associated Architectural Work</h3>
          </div>
          <a href="projects/#earlier-experience" class="text-action">View earlier project archive →</a>
        </div>
        <div class="developments-grid">
          ${renderProjectFigure(zephyr, ".", { wide: true })}
        </div>
      </div>
    `;
  }
}

function hydrateLegacy() {
  const host = document.getElementById("home-legacy-slot");
  if (!host) return;
  const { kicker, headline, body, image, imageAlt } = COMPANY_DATA.legacy;

  host.innerHTML = `
    <div class="legacy-split">
      <div class="legacy-split__visual" data-reveal>
        <img src="${image}" alt="${imageAlt}" loading="lazy" decoding="async" />
      </div>
      <div data-reveal data-reveal-delay="1">
        <div class="kicker" style="margin-bottom:0.85rem;">${kicker}</div>
        <h2 class="h2" style="margin-bottom:1.1rem;">${headline}</h2>
        <p class="prose" style="margin-bottom:1.65rem;">${body}</p>
        <a href="about/#legacy" class="text-action">Explore our construction heritage →</a>
      </div>
    </div>
  `;
}

function hydratePhilosophy() {
  const host = document.getElementById("home-philosophy-slot");
  if (!host) return;

  host.innerHTML = `
    <div class="section-head" data-reveal>
      <div>
        <div class="kicker" style="margin-bottom:0.75rem;">${COMPANY_DATA.approach.kicker}</div>
        <h2 class="h1">${COMPANY_DATA.approach.headline}</h2>
      </div>
      <a href="approach/" class="text-action">Explore our philosophy →</a>
    </div>
    <div class="principles-grid">
      ${COMPANY_DATA.approach.principles
        .map(
          (item, idx) => `
        <article data-reveal data-reveal-delay="${idx % 3}">
          <div class="principle-card__num">${item.number}</div>
          <h3 class="principle-card__title">${item.title}</h3>
          <p class="principle-card__desc">${item.description}</p>
        </article>
      `
        )
        .join("")}
    </div>
  `;
}

function hydrateLeadership() {
  const host = document.getElementById("home-leadership-slot");
  if (!host) return;

  host.innerHTML = `
    <div class="section-head" data-reveal>
      <div>
        <div class="kicker" style="margin-bottom:0.75rem;">Leadership</div>
        <h2 class="h1">Experience guided by design and discipline.</h2>
      </div>
      <a href="about/#network" class="text-action">Professional network →</a>
    </div>
    <div class="leadership-spread">
      ${COMPANY_DATA.leadership
        .map(
          (m, idx) => `
        <article class="leader-portrait" data-reveal data-reveal-delay="${idx}">
          <div class="leader-portrait__frame">
            <img src="${m.portrait}" alt="${m.name} — ${m.role}" loading="lazy" decoding="async" />
          </div>
          <div class="leader-portrait__role">${m.role} · ${m.credentials}</div>
          <h3 class="leader-portrait__name">${m.name}</h3>
          <div class="leader-portrait__bio">
            ${m.bio.map((b) => `<p>${b}</p>`).join("")}
          </div>
        </article>
      `
        )
        .join("")}
    </div>
  `;
}
