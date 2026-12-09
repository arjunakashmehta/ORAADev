/**
 * ORAA DEVELOPERS — Corporate Architectural Cards & Elevation Plates
 */

export function renderArchitecturalPlate(title, subtitle) {
  return `
    <div class="arch-plate" role="img" aria-label="${title} — Architectural elevation study">
      <svg viewBox="0 0 280 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <line x1="10" y1="104" x2="270" y2="104" stroke="#1B1D1A" stroke-width="1"/>
        <rect x="28" y="34" width="96" height="70" stroke="#283D2D" stroke-width="1"/>
        <rect x="136" y="18" width="116" height="86" stroke="#283D2D" stroke-width="1"/>
        <line x1="48" y1="54" x2="104" y2="54" stroke="#787A72" stroke-width="0.75"/>
        <line x1="48" y1="74" x2="104" y2="74" stroke="#787A72" stroke-width="0.75"/>
        <line x1="158" y1="42" x2="230" y2="42" stroke="#787A72" stroke-width="0.75"/>
        <line x1="158" y1="64" x2="230" y2="64" stroke="#787A72" stroke-width="0.75"/>
        <line x1="158" y1="84" x2="230" y2="84" stroke="#787A72" stroke-width="0.75"/>
      </svg>
      <div class="arch-plate__title">${title}</div>
      <div class="arch-plate__sub">${subtitle}</div>
    </div>
  `;
}

export function renderProjectFigure(project, base = ".", options = {}) {
  const { wide = false } = options;
  const imgUrl = project.cardImage ? `${base}/${project.cardImage}` : "";
  const detailUrl = `${base}/${project.url}`;
  const isAssoc = project.isAssociatedFounderExperience;

  return `
    <article class="project-figure ${wide ? "developments-grid__wide" : ""}" data-reveal>
      <a href="${detailUrl}" class="project-figure__media" aria-label="${project.name}">
        ${
          imgUrl
            ? `<img src="${imgUrl}" alt="${project.name} — ${project.shortLocation}" loading="lazy" decoding="async" />`
            : renderArchitecturalPlate(project.name, project.classification)
        }
        <span class="project-figure__badge ${isAssoc ? "project-figure__badge--associated" : ""}">
          ${project.classification}
        </span>
      </a>
      <div class="project-figure__meta">
        <div class="project-figure__loc">${project.location}</div>
        <h3 class="project-figure__title"><a href="${detailUrl}">${project.name}</a></h3>
        <p class="project-figure__summary">${project.summary}</p>
        ${
          project.disclosure
            ? `<p class="project-figure__disclosure">${project.disclosure}</p>`
            : ""
        }
        <div class="project-figure__footer">
          <a href="${detailUrl}" class="text-action">Explore development →</a>
        </div>
      </div>
    </article>
  `;
}
