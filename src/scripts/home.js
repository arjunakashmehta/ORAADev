/**
 * ORAA DEVELOPERS — Streamlined Homepage Hydration
 * Populates compact Metrics Strip, Developments (+ Associated Zephyr),
 * Unified Origin/Vision/Legacy split, Scannable Core Values, and Leadership.
 */

import { PROJECTS_DATA } from "../data/projects.data.js";
import { COMPANY_DATA } from "../data/company.data.js";
import { renderProjectFigure } from "../components/plates.js";
import { initScrollReveals } from "./main.js";

document.addEventListener("DOMContentLoaded", () => {
  hydrateMetrics();
  hydrateDevelopments();
  hydrateFoundation();
  hydrateValues();
  hydrateLeadership();
  initScrollReveals();
});

function hydrateMetrics() {
  const host = document.getElementById("home-metrics-slot");
  if (!host) return;
  host.innerHTML = `
    <div class="metrics-strip">
      ${COMPANY_DATA.metrics
        .map(
          (m, idx) => `
        <div class="metric-cell" data-reveal data-reveal-delay="${idx}">
          <div class="metric-cell__eyebrow">${m.eyebrow}</div>
          <div class="metric-cell__figure">${m.figure}</div>
          <p class="metric-cell__desc">${m.desc}</p>
        </div>
      `
        )
        .join("")}
    </div>
  `;
}

function hydrateDevelopments() {
  const grid = document.getElementById("home-developments-grid");
  const assocSlot = document.getElementById("home-associated-slot");

  if (grid) {
    const oraaProjects = PROJECTS_DATA.filter((p) => !p.isAssociatedFounderExperience);
    grid.innerHTML = oraaProjects
      .map((p, i) => renderProjectFigure(p, ".", { wide: oraaProjects.length % 2 === 1 && i === 0 }))
      .join("");
  }

  if (assocSlot) {
    const zephyr = PROJECTS_DATA.find((p) => p.isAssociatedFounderExperience);
    if (!zephyr) return;
    assocSlot.innerHTML = `
      <div class="associated-section">
        <div class="associated-strip" data-reveal>
          <div>
            <div class="kicker" style="margin-bottom:0.6rem;">Founder’s Wider Experience</div>
            <h3 class="h3" style="margin-bottom:0.65rem;">Associated Development <span class="type-accent">Experience.</span></h3>
            <p class="prose" style="margin-bottom:1.15rem;">
              Separately documented founder-associated projects and earlier Pune delivery prior to ORAA Developers.
            </p>
            <a href="projects/#earlier-experience" class="text-action">View earlier 9-project archive →</a>
          </div>
          <div class="developments-grid" style="grid-template-columns:1fr;">
            ${renderProjectFigure(zephyr, ".", { wide: true })}
          </div>
        </div>
      </div>
    `;
  }
}

function hydrateFoundation() {
  const host = document.getElementById("home-foundation-slot");
  if (!host) return;
  const { about, legacy, vision } = COMPANY_DATA;

  host.innerHTML = `
    <div class="legacy-split">
      <div class="legacy-split__visual" data-reveal>
        <img src="${legacy.image}" alt="${legacy.imageAlt}" loading="lazy" decoding="async" />
      </div>
      <div id="our-legacy" data-reveal data-reveal-delay="1">
        <div class="kicker" style="margin-bottom:0.75rem;">${about.kicker}</div>
        <h2 class="h2" style="margin-bottom:0.95rem;">${about.headlineHtml}</h2>
        <p class="prose" style="margin-bottom:1rem;">${about.summary}</p>
        <p class="prose" style="padding-left:1rem; border-left:2px solid var(--accent-bronze); font-family:var(--font-serif); font-style:italic; font-size:1.18rem; color:var(--ink-primary); margin-bottom:1.35rem;">
          “${vision.statement}”
        </p>
        <div style="display:flex; flex-wrap:wrap; gap:1.25rem 2rem; align-items:center;">
          <a href="about/" class="text-action">Company overview &amp; vision →</a>
          <a href="about/#legacy" class="text-action">Akashdeep legacy →</a>
        </div>
      </div>
    </div>
  `;
}

function hydrateValues() {
  const host = document.getElementById("home-values-slot");
  if (!host) return;
  const { kicker, headlineHtml, items } = COMPANY_DATA.values;

  host.innerHTML = `
    <div class="section-head" data-reveal>
      <div>
        <div class="kicker" style="margin-bottom:0.65rem;">${kicker}</div>
        <h2 class="h1">${headlineHtml}</h2>
      </div>
      <a href="approach/" class="text-action">How values guide decisions →</a>
    </div>
    <div class="principles-grid">
      ${items
        .map(
          (item, idx) => `
        <article data-reveal data-reveal-delay="${idx % 3}">
          <div class="principle-card__num">${item.number}</div>
          <h3 class="principle-card__title">${item.title}</h3>
          <p class="principle-card__desc">${item.summary}</p>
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
        <div class="kicker" style="margin-bottom:0.65rem;">Leadership</div>
        <h2 class="h2">Experience guided by <span class="type-accent">accountability.</span></h2>
      </div>
      <a href="about/#network" class="text-action">Consultants &amp; network →</a>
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
