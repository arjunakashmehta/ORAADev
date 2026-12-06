/**
 * ORAA DEVELOPERS — Borderless Architectural Plates & Project Figures
 */

export function renderArchitecturalPlate(title, subtitle) {
  return `
    <div class="arch-plate" role="img" aria-label="${title} — Architectural elevation study">
      <svg viewBox="0 0 280 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <line x1="10" y1="104" x2="270" y2="104" stroke="#1E201D" stroke-width="1"/>
        <rect x="28" y="34" width="96" height="70" stroke="#4A5741" stroke-width="0.9"/>
        <rect x="136" y="18" width="116" height="86" stroke="#4A5741" stroke-width="0.9"/>
        <line x1="48" y1="54" x2="104" y2="54" stroke="#82847C" stroke-width="0.7"/>
        <line x1="48" y1="74" x2="104" y2="74" stroke="#82847C" stroke-width="0.7"/>
        <line x1="158" y1="42" x2="230" y2="42" stroke="#82847C" stroke-width="0.7"/>
        <line x1="158" y1="64" x2="230" y2="64" stroke="#82847C" stroke-width="0.7"/>
        <line x1="158" y1="84" x2="230" y2="84" stroke="#82847C" stroke-width="0.7"/>
      </svg>
      <div class="arch-plate__title">${title}</div>
      <div class="arch-plate__sub">${subtitle}</div>
    </div>
  `;
}

export function renderProjectFigure(project, base = ".", variant = "") {
  const imgUrl = project.cardImage ? `${base}/${project.cardImage}` : "";
  const detailUrl = `${base}/${project.url}`;
  const mediaMod = variant === "tall" ? "project-figure__media--tall" : "";

  return `
    <article class="project-figure" data-reveal>
      <a href="${detailUrl}" class="project-figure__media ${mediaMod}" aria-label="${project.name}">
        ${
          imgUrl
            ? `<img src="${imgUrl}" alt="${project.name} — ${project.shortLocation}" loading="lazy" />`
            : renderArchitecturalPlate(project.name, project.classification)
        }
      </a>
      <div class="project-figure__meta">
        <div class="project-figure__top">
          <h3 class="project-figure__title"><a href="${detailUrl}">${project.name}</a></h3>
          <span class="project-figure__loc">${project.location}</span>
        </div>
        <div class="project-figure__tag">${project.classification}</div>
        <p class="project-figure__summary">${project.summary}</p>
        <div style="margin-top:0.55rem;">
          <a href="${detailUrl}" class="text-action">View project →</a>
        </div>
      </div>
    </article>
  `;
}
