/**
 * ORAA DEVELOPERS — Homepage Data Hydration
 * Populates Featured Projects, Associated Project, Values, Legacy,
 * Earlier Experience, Leadership, Professional Network, and Instagram Gallery
 * directly from centralized data & config modules.
 */

import { SITE_CONFIG } from "../config/site.config.js";
import { COMPANY_DATA } from "../data/company.data.js";
import { PROJECTS_DATA, INSTAGRAM_FALLBACK_GALLERY } from "../data/projects.data.js";
import { renderProjectCard } from "../components/plates.js";
import { initScrollReveals } from "./main.js";
import { initLightbox } from "../components/gallery-lightbox.js";

document.addEventListener("DOMContentLoaded", () => {
  hydrateValues();
  hydrateProjects();
  hydrateEarlierExperience();
  hydrateLeadership();
  hydrateNetwork();
  hydrateInstagram();
  initScrollReveals();
});

function hydrateValues() {
  const host = document.getElementById("home-values-list");
  if (!host) return;
  host.innerHTML = COMPANY_DATA.philosophy.values
    .map(
      (v, idx) => `
    <div class="value-row" data-reveal data-reveal-delay="${(idx % 4) + 1}">
      <div class="value-row__num">${v.number}</div>
      <h3 class="value-row__title">${v.title}</h3>
      <p class="value-row__desc">${v.description}</p>
    </div>
  `
    )
    .join("");
}

function hydrateProjects() {
  const oraaHost = document.getElementById("home-oraa-projects");
  const assocHost = document.getElementById("home-associated-projects");
  const base = document.body.dataset.base || ".";

  if (oraaHost) {
    const oraaProjects = PROJECTS_DATA.filter((p) => !p.isAssociatedFounderExperience);
    oraaHost.innerHTML = oraaProjects
      .map((p, i) => renderProjectCard(p, base, { wide: i === 0 }))
      .join("");
  }

  if (assocHost) {
    const assocProjects = PROJECTS_DATA.filter((p) => p.isAssociatedFounderExperience);
    assocHost.innerHTML = assocProjects
      .map((p) => renderProjectCard(p, base, { wide: true }))
      .join("");
  }
}

function hydrateEarlierExperience() {
  const host = document.getElementById("home-earlier-projects");
  if (!host) return;
  host.innerHTML = COMPANY_DATA.earlierExperience.projects
    .map(
      (item, idx) => `
    <div class="archive-item" data-reveal data-reveal-delay="${(idx % 3) + 1}">
      <div class="archive-item__name">${item.name}</div>
      <div class="archive-item__loc">${item.location}</div>
    </div>
  `
    )
    .join("");
}

function hydrateLeadership() {
  const host = document.getElementById("home-leadership-grid");
  if (!host) return;
  const base = document.body.dataset.base || ".";

  host.innerHTML = COMPANY_DATA.leadership.members
    .map(
      (m, idx) => `
    <article class="leader-card" data-reveal data-reveal-delay="${idx + 1}">
      <div class="leader-card__frame">
        ${
          m.portrait
            ? `<img src="${base}/${m.portrait}" alt="${m.name}, ${m.role} at ORAA Developers" loading="lazy" />`
            : `<div class="leader-card__monogram" aria-hidden="true">${m.initials}</div>
               <div class="leader-card__portrait-note">Portrait to be updated</div>`
        }
      </div>
      <div class="leader-card__body">
        <div class="leader-card__role">${m.role} &nbsp;|&nbsp; ${m.credentials}</div>
        <h3 class="leader-card__name">${m.name}</h3>
        <div class="leader-card__bio">
          ${m.bio.map((p) => `<p>${p}</p>`).join("")}
        </div>
      </div>
    </article>
  `
    )
    .join("");
}

function hydrateNetwork() {
  const host = document.getElementById("home-network-grid");
  if (!host) return;

  host.innerHTML = COMPANY_DATA.network.groups
    .map(
      (g, idx) => `
    <div data-reveal data-reveal-delay="${idx + 1}">
      <div class="network-col__title">${g.category}</div>
      <ul class="network-list">
        ${g.names.map((n) => `<li>${n}</li>`).join("")}
      </ul>
    </div>
  `
    )
    .join("");
}

async function hydrateInstagram() {
  const grid = document.getElementById("home-instagram-grid");
  const actionHost = document.getElementById("home-instagram-action");
  if (!grid) return;

  const base = document.body.dataset.base || ".";
  const { profileUrl, handle, feedEndpoint } = SITE_CONFIG.instagram;

  if (actionHost) {
    if (profileUrl) {
      actionHost.innerHTML = `
        <a href="${profileUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--outline">
          Follow ${handle || "ORAA on Instagram"} →
        </a>
      `;
    } else {
      actionHost.innerHTML = `
        <span class="btn btn--outline" style="cursor:default; opacity:0.82;">
          Instagram Profile Link Pending Configuration
        </span>
      `;
    }
  }

  let items = INSTAGRAM_FALLBACK_GALLERY;

  if (feedEndpoint) {
    try {
      const res = await fetch(feedEndpoint);
      if (res.ok) {
        const json = await res.json();
        if (Array.isArray(json?.data) && json.data.length) {
          items = json.data.slice(0, 6).map((post) => ({
            src: post.media_url,
            alt: post.caption || "ORAA Developers Instagram post",
            caption: post.caption || "",
            project: handle || "Instagram",
            external: true,
          }));
        }
      }
    } catch {
      // Fall back gracefully to verified presentation gallery
    }
  }

  grid.innerHTML = items
    .map((item, idx) => {
      const src = item.external ? item.src : `${base}/${item.src}`;
      return `
      <button
        type="button"
        class="insta-tile"
        data-reveal
        data-reveal-delay="${(idx % 3) + 1}"
        data-lightbox-src="${src}"
        data-lightbox-alt="${item.alt}"
        data-lightbox-caption="${item.caption}"
        aria-label="Inspect architectural image: ${item.alt}"
      >
        <img src="${src}" alt="${item.alt}" loading="lazy" />
        <div class="insta-tile__overlay">
          <span class="insta-tile__tag">${item.project}</span>
          <p class="insta-tile__caption">${item.caption}</p>
        </div>
      </button>
    `;
    })
    .join("");

  initLightbox();
}
