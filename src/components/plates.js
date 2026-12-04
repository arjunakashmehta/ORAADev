/**
 * ORAA DEVELOPERS — Architectural Placeholder Plates & Reusable Project Cards
 */

export function renderArchitecturalPlate(title, subtitle) {
  return `
    <div class="arch-plate" role="img" aria-label="${title} — Architectural illustration placeholder">
      <svg class="arch-plate__svg" viewBox="0 0 280 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="20" y="34" width="110" height="90" stroke="#22452B" stroke-width="1.2"/>
        <rect x="130" y="18" width="130" height="106" stroke="#22452B" stroke-width="1.2"/>
        <line x1="10" y1="124" x2="270" y2="124" stroke="#22452B" stroke-width="1.5"/>
        <line x1="42" y1="54" x2="108" y2="54" stroke="#647067" stroke-width="0.9"/>
        <line x1="42" y1="74" x2="108" y2="74" stroke="#647067" stroke-width="0.9"/>
        <line x1="42" y1="94" x2="108" y2="94" stroke="#647067" stroke-width="0.9"/>
        <line x1="154" y1="40" x2="236" y2="40" stroke="#647067" stroke-width="0.9"/>
        <line x1="154" y1="62" x2="236" y2="62" stroke="#647067" stroke-width="0.9"/>
        <line x1="154" y1="84" x2="236" y2="84" stroke="#647067" stroke-width="0.9"/>
        <line x1="195" y1="18" x2="195" y2="124" stroke="#C1CBC3" stroke-width="0.9" stroke-dasharray="3 3"/>
      </svg>
      <div class="arch-plate__label">${title}</div>
      <div class="arch-plate__sub">${subtitle}</div>
    </div>
  `;
}

export function renderProjectCard(project, base = ".", options = {}) {
  const { wide = false } = options;
  const imgUrl = project.cardImage ? `${base}/${project.cardImage}` : "";
  const detailUrl = `${base}/${project.url}`;
  const isAssoc = project.isAssociatedFounderExperience;

  return `
    <article class="project-card ${wide ? "project-card--featured-wide" : ""}" data-reveal>
      <a href="${detailUrl}" class="project-card__media" aria-label="Explore ${project.name}">
        ${
          imgUrl
            ? `<img src="${imgUrl}" alt="${project.name} — ${project.shortLocation}" loading="lazy" />`
            : renderArchitecturalPlate(project.name, "Architectural renders & photography forthcoming")
        }
        <span class="project-card__badge ${isAssoc ? "project-card__badge--associated" : ""}">
          ${project.classification}
        </span>
      </a>
      <div class="project-card__body">
        <div class="project-card__location">${project.location}</div>
        <h3 class="project-card__title">${project.name}</h3>
        <p class="project-card__desc">${project.summary}</p>
        ${
          project.disclosure
            ? `<p class="project-card__disclosure">${project.disclosure}</p>`
            : ""
        }
        <div class="project-card__footer">
          <a href="${detailUrl}" class="btn-link">Explore Project →</a>
        </div>
      </div>
    </article>
  `;
}
