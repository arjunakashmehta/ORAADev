/**
 * ORAA DEVELOPERS — Brochure & Dossier Handler
 * Links to real brochure PDFs when supplied in projects.data.js.
 * Otherwise converts the CTA cleanly into an Enquiry option (never a broken link).
 */

import { PROJECTS_DATA } from "../data/projects.data.js";

export function initBrochures() {
  const base = document.body.dataset.base || ".";

  document.querySelectorAll("[data-brochure-project]").forEach((slot) => {
    const projectId = slot.dataset.brochureProject;
    const project = PROJECTS_DATA.find((p) => p.id === projectId);
    if (!project) return;

    if (project.brochureUrl) {
      const url = project.brochureUrl.startsWith("http")
        ? project.brochureUrl
        : `${base}/${project.brochureUrl.replace(/^\/+/, "")}`;
      slot.innerHTML = `
        <a href="${url}" class="btn btn--olive" download>
          Download Project Brochure
        </a>
      `;
    } else {
      const enquiryTarget =
        document.getElementById("project-enquiry") || document.getElementById("enquiry");
      if (enquiryTarget) {
        slot.innerHTML = `
          <a href="#${enquiryTarget.id}" class="btn btn--ghost" data-request-dossier>
            Request Brochure via Enquiry
          </a>
          <p style="font-size:0.82rem; color:var(--ink-muted); margin-top:0.6rem;">
            Digital brochure is being finalised. Submit an enquiry to receive the dossier upon release.
          </p>
        `;
        slot.querySelector("[data-request-dossier]")?.addEventListener("click", () => {
          const msgField = enquiryTarget.querySelector('textarea[name="message"]');
          if (msgField && !msgField.value.trim()) {
            msgField.value = `Please share the ${project.name} brochure / architectural dossier when available.`;
          }
        });
      } else {
        slot.innerHTML = `
          <a href="${base}/contact/?project=${encodeURIComponent(project.slug)}&intent=brochure#enquiry" class="btn btn--ghost">
            Request Brochure via Enquiry
          </a>
        `;
      }
    }
  });
}
