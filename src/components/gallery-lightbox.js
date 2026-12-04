/**
 * ORAA DEVELOPERS — Architectural Image Lightbox
 */

export function initLightbox() {
  const triggers = document.querySelectorAll("[data-lightbox-src]");
  if (!triggers.length) return;

  let backdrop = document.getElementById("oraa-lightbox");
  if (!backdrop) {
    backdrop = document.createElement("div");
    backdrop.id = "oraa-lightbox";
    backdrop.className = "oraa-modal-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-label", "Architectural image preview");
    backdrop.innerHTML = `
      <button type="button" class="oraa-modal__close" style="color:var(--color-ivory); border-color:rgba(248,247,243,0.3); top:1.5rem; right:1.5rem;" aria-label="Close image preview">×</button>
      <figure class="lightbox-figure">
        <img src="" alt="" />
        <figcaption class="lightbox-caption"></figcaption>
      </figure>
    `;
    document.body.appendChild(backdrop);
  }

  const imgEl = backdrop.querySelector("img");
  const capEl = backdrop.querySelector(".lightbox-caption");
  const closeBtn = backdrop.querySelector(".oraa-modal__close");

  const close = () => {
    backdrop.classList.remove("is-open");
    document.body.style.overflow = "";
  };

  closeBtn?.addEventListener("click", close);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && backdrop.classList.contains("is-open")) {
      close();
    }
  });

  triggers.forEach((el) => {
    el.addEventListener("click", () => {
      imgEl.src = el.dataset.lightboxSrc;
      imgEl.alt = el.dataset.lightboxAlt || "";
      capEl.textContent = el.dataset.lightboxCaption || "";
      backdrop.classList.add("is-open");
      document.body.style.overflow = "hidden";
      closeBtn?.focus();
    });
  });
}
