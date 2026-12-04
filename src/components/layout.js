/**
 * ORAA DEVELOPERS — Shared Layout Components
 * Renders Navbar, Projects Dropdown, Mobile Drawer, Footer, and Floating WhatsApp FAB
 */

import { SITE_CONFIG, getWhatsAppContext } from "../config/site.config.js";
import { PROJECTS_DATA } from "../data/projects.data.js";

function getBasePath() {
  return document.body.dataset.base || ".";
}

function resolveUrl(relPath) {
  const base = getBasePath();
  if (!relPath || relPath === "./") return `${base}/`;
  return `${base}/${relPath.replace(/^\/+/, "")}`;
}

export function initLayout() {
  const currentPage = document.body.dataset.page || "home";
  const headerMode = document.body.dataset.header || "solid"; // "transparent" | "solid"
  const projectName = document.body.dataset.projectName || "";

  renderHeader(currentPage, headerMode, projectName);
  renderFooter();
  renderWhatsAppFab(projectName);
  bindNavigationInteractions();
}

function renderHeader(currentPage, headerMode, projectName) {
  const host = document.getElementById("site-header-mount");
  if (!host) return;

  const oraaProjects = PROJECTS_DATA.filter((p) => !p.isAssociatedFounderExperience);
  const associatedProjects = PROJECTS_DATA.filter((p) => p.isAssociatedFounderExperience);
  const wa = getWhatsAppContext(projectName);

  const navLinks = [
    { id: "home", label: "HOME", href: resolveUrl("") },
    { id: "about", label: "ABOUT US", href: resolveUrl("about/") },
    { id: "projects", label: "PROJECTS", href: resolveUrl("projects/"), hasDropdown: true },
    { id: "philosophy", label: "OUR PHILOSOPHY", href: resolveUrl("philosophy/") },
    { id: "gallery", label: "GALLERY", href: resolveUrl("gallery/") },
    { id: "contact", label: "CONTACT", href: resolveUrl("contact/") },
  ];

  const headerClass =
    headerMode === "transparent"
      ? "site-header site-header--transparent"
      : "site-header site-header--solid";

  host.innerHTML = `
    <a class="skip-link" href="#main-content">Skip to main content</a>
    <header class="${headerClass}" id="site-header" role="banner">
      <div class="container nav-inner">
        <a href="${resolveUrl("")}" class="brand-mark" aria-label="ORAA Developers — Home">
          <img
            src="${resolveUrl("assets/brand/oraa-logo-transparent.png")}"
            alt="ORAA Developers"
            width="150"
            height="50"
          />
        </a>

        <nav class="nav-menu" aria-label="Primary navigation">
          ${navLinks
            .map((item) => {
              const activeCls = currentPage === item.id ? "is-active" : "";
              if (!item.hasDropdown) {
                return `
                  <div class="nav-item">
                    <a class="nav-link ${activeCls}" href="${item.href}">${item.label}</a>
                  </div>
                `;
              }
              return `
                <div class="nav-item nav-item--has-dropdown" id="nav-projects-item">
                  <a
                    class="nav-link ${activeCls}"
                    href="${item.href}"
                    aria-haspopup="true"
                    aria-expanded="false"
                    id="nav-projects-trigger"
                  >
                    ${item.label}
                    <svg class="nav-chevron" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                      <path d="M2 4.25L6 8.25L10 4.25" stroke="currentColor" stroke-width="1.4"/>
                    </svg>
                  </a>
                  <div class="nav-dropdown" role="menu" aria-label="ORAA Projects">
                    <div class="nav-dropdown__group-label">ORAA Developments</div>
                    ${oraaProjects
                      .map(
                        (p) => `
                      <a class="nav-dropdown__link" href="${resolveUrl(p.url)}" role="menuitem">
                        <span class="nav-dropdown__title">${p.name}</span>
                        <span class="nav-dropdown__meta">${p.shortLocation} • ${p.classification}</span>
                      </a>
                    `
                      )
                      .join("")}
                    <div class="nav-dropdown__divider"></div>
                    <div class="nav-dropdown__group-label">Founder's Associated Experience</div>
                    ${associatedProjects
                      .map(
                        (p) => `
                      <a class="nav-dropdown__link" href="${resolveUrl(p.url)}" role="menuitem">
                        <span class="nav-dropdown__title">${p.name}</span>
                        <span class="nav-dropdown__meta">${p.shortLocation} • Associated Project</span>
                      </a>
                    `
                      )
                      .join("")}
                    <div class="nav-dropdown__divider"></div>
                    <a class="nav-dropdown__link" href="${resolveUrl("projects/")}" role="menuitem">
                      <span class="nav-dropdown__meta" style="color: var(--color-forest); font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase;">View Full Portfolio →</span>
                    </a>
                  </div>
                </div>
              `;
            })
            .join("")}
        </nav>

        <div class="nav-actions">
          <a href="${resolveUrl("contact/#enquiry")}" class="btn btn--primary nav-cta">Enquire</a>
        </div>

        <button
          type="button"
          class="nav-toggle"
          id="mobile-menu-open"
          aria-label="Open navigation menu"
          aria-expanded="false"
          aria-controls="mobile-drawer"
        >
          <span class="nav-toggle__line"></span>
          <span class="nav-toggle__line"></span>
        </button>
      </div>
    </header>

    <div class="mobile-drawer" id="mobile-drawer" aria-hidden="true" role="dialog" aria-label="Mobile Navigation">
      <div class="mobile-drawer__top">
        <a href="${resolveUrl("")}" class="brand-mark" aria-label="ORAA Developers">
          <img src="${resolveUrl("assets/brand/oraa-logo-transparent.png")}" alt="ORAA Developers" width="132" height="44" />
        </a>
        <button type="button" class="mobile-drawer__close" id="mobile-menu-close" aria-label="Close navigation menu">×</button>
      </div>

      <nav class="mobile-drawer__nav" aria-label="Mobile navigation links">
        <a class="mobile-drawer__link" href="${resolveUrl("")}"><span>Home</span><span>01</span></a>
        <a class="mobile-drawer__link" href="${resolveUrl("about/")}"><span>About Us</span><span>02</span></a>
        <a class="mobile-drawer__link" href="${resolveUrl("projects/")}"><span>Projects</span><span>03</span></a>
        <div class="mobile-drawer__sublinks">
          ${PROJECTS_DATA.map(
            (p) => `<a class="mobile-drawer__sublink" href="${resolveUrl(p.url)}">${p.name}</a>`
          ).join("")}
        </div>
        <a class="mobile-drawer__link" href="${resolveUrl("philosophy/")}"><span>Our Philosophy</span><span>04</span></a>
        <a class="mobile-drawer__link" href="${resolveUrl("gallery/")}"><span>Gallery</span><span>05</span></a>
        <a class="mobile-drawer__link" href="${resolveUrl("contact/")}"><span>Contact</span><span>06</span></a>
      </nav>

      <div class="mobile-drawer__actions">
        <a href="${resolveUrl("contact/#enquiry")}" class="btn btn--ivory">Enquire Now</a>
        ${
          wa.configured
            ? `<a href="${wa.url}" target="_blank" rel="noopener noreferrer" class="btn btn--outline-ivory">WhatsApp Enquiry</a>`
            : `<button type="button" class="btn btn--outline-ivory" data-open-whatsapp-modal>WhatsApp Enquiry</button>`
        }
      </div>
    </div>
  `;
}

function renderFooter() {
  const host = document.getElementById("site-footer-mount");
  if (!host) return;

  const year = new Date().getFullYear();
  const { contact, instagram } = SITE_CONFIG;

  const phoneHtml = contact.phoneDisplay
    ? `<a class="footer-link" href="tel:${contact.phoneHref}">${contact.phoneDisplay}</a>`
    : `<span class="footer-link" style="opacity:0.78;">Phone: To be updated in site configuration</span>`;

  const emailHtml = contact.email
    ? `<a class="footer-link" href="mailto:${contact.email}">${contact.email}</a>`
    : `<span class="footer-link" style="opacity:0.78;">Email: To be updated in site configuration</span>`;

  const instaHtml = instagram.profileUrl
    ? `<a class="footer-link" href="${instagram.profileUrl}" target="_blank" rel="noopener noreferrer">Instagram${instagram.handle ? ` (${instagram.handle})` : ""}</a>`
    : `<a class="footer-link" href="${resolveUrl("index.html#instagram")}">Instagram (Profile link pending)</a>`;

  host.innerHTML = `
    <footer class="site-footer" role="contentinfo">
      <div class="container">
        <div class="footer-top">
          <div>
            <a href="${resolveUrl("")}" class="footer-brand-plaque" aria-label="ORAA Developers">
              <img src="${resolveUrl("assets/brand/oraa-logo-transparent.png")}" alt="ORAA Developers" width="144" height="48" />
            </a>
            <p style="font-family:var(--font-sans); font-style:normal; font-weight:800; font-size:1rem; letter-spacing:0.1em; color:#F2C94C; margin-bottom:0.55rem;">${SITE_CONFIG.brand.brandTagline}</p>
            <p class="footer-tagline">${SITE_CONFIG.brand.tagline}</p>
            <p class="footer-location">${SITE_CONFIG.brand.location}</p>
          </div>

          <div>
            <div class="footer-col__title">Navigation</div>
            <ul class="footer-links">
              <li><a class="footer-link" href="${resolveUrl("")}">Home</a></li>
              <li><a class="footer-link" href="${resolveUrl("about/")}">About Us</a></li>
              <li><a class="footer-link" href="${resolveUrl("philosophy/")}">Our Philosophy</a></li>
              <li><a class="footer-link" href="${resolveUrl("gallery/")}">Gallery</a></li>
              <li><a class="footer-link" href="${resolveUrl("contact/")}">Contact &amp; Site Visit</a></li>
            </ul>
          </div>

          <div>
            <div class="footer-col__title">Projects</div>
            <ul class="footer-links">
              ${PROJECTS_DATA.map(
                (p) => `
                <li>
                  <a class="footer-link" href="${resolveUrl(p.url)}">
                    ${p.name}${p.isAssociatedFounderExperience ? " (Associated)" : ""}
                  </a>
                </li>
              `
              ).join("")}
            </ul>
          </div>

          <div>
            <div class="footer-col__title">Connect</div>
            <ul class="footer-links">
              <li><span class="footer-link">${contact.officeAddress}</span></li>
              <li>${phoneHtml}</li>
              <li>${emailHtml}</li>
              <li>${instaHtml}</li>
              <li><a class="footer-link" href="${resolveUrl("contact/#site-visit")}">Book a Site Visit</a></li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <div>© ${year} ORAA Developers. All rights reserved.</div>
          <div class="footer-legal">
            <a href="${resolveUrl("legal/privacy-policy/")}">Privacy Policy</a>
            <a href="${resolveUrl("legal/terms/")}">Terms &amp; Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  `;
}

function renderWhatsAppFab(projectName) {
  const wa = getWhatsAppContext(projectName);

  const existing = document.getElementById("whatsapp-fab-container");
  const container = existing || document.createElement("div");
  container.id = "whatsapp-fab-container";

  const iconSvg = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
      <path d="M20.5 11.7a8.5 8.5 0 0 1-12.5 7.5L3.5 20.5l1.3-4.3A8.5 8.5 0 1 1 20.5 11.7Z"/>
      <path d="M9.4 8.9c-.2-.5-.4-.5-.6-.5h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.3s1 2.7 1.1 2.9c.1.2 1.9 3 4.7 4.1 2.3.9 2.8.7 3.3.7.5-.1 1.6-.6 1.8-1.3.2-.6.2-1.2.2-1.3-.1-.1-.3-.2-.6-.3l-1.8-.9c-.2-.1-.4-.1-.6.1l-.8 1c-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.4.3-.6l-.4-1.1Z" stroke-width="1.2"/>
    </svg>
  `;

  if (wa.configured) {
    container.innerHTML = `
      <a
        href="${wa.url}"
        target="_blank"
        rel="noopener noreferrer"
        class="whatsapp-fab"
        aria-label="Enquire on WhatsApp: ${wa.message}"
      >
        ${iconSvg}
        <span>WhatsApp</span>
      </a>
    `;
  } else {
    container.innerHTML = `
      <button
        type="button"
        class="whatsapp-fab"
        data-open-whatsapp-modal
        aria-label="WhatsApp enquiry preview"
      >
        ${iconSvg}
        <span>WhatsApp</span>
      </button>
    `;
  }

  if (!existing) {
    document.body.appendChild(container);
  }
}

function openWhatsAppPreviewModal(projectName) {
  const wa = getWhatsAppContext(projectName);
  let backdrop = document.getElementById("oraa-wa-modal");
  if (!backdrop) {
    backdrop = document.createElement("div");
    backdrop.id = "oraa-wa-modal";
    backdrop.className = "oraa-modal-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-labelledby", "wa-modal-title");
    document.body.appendChild(backdrop);
  }

  backdrop.innerHTML = `
    <div class="oraa-modal">
      <button type="button" class="oraa-modal__close" aria-label="Close modal" id="wa-modal-close">×</button>
      <div class="eyebrow" style="margin-bottom:0.8rem;">WhatsApp Concierge</div>
      <h2 class="h3" id="wa-modal-title" style="margin-bottom:0.85rem;">Direct WhatsApp Configuration Pending</h2>
      <p class="body-copy" style="margin-bottom:1.1rem;">
        ORAA Developers has not yet linked a verified WhatsApp business number in <code>src/config/site.config.js</code>. Once configured, this button will launch WhatsApp directly with the prefilled message below:
      </p>
      <div style="padding:1rem; background:var(--color-offwhite); border:1px solid var(--color-sage-border); font-size:0.9rem; margin-bottom:1.25rem;" id="wa-prefill-text">
        “${wa.message}”
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:0.75rem;">
        <button type="button" class="btn btn--outline" id="wa-copy-msg">Copy Message</button>
        <a href="${resolveUrl("contact/#enquiry")}" class="btn btn--primary">Use Enquiry Form</a>
      </div>
    </div>
  `;

  requestAnimationFrame(() => backdrop.classList.add("is-open"));

  const close = () => backdrop.classList.remove("is-open");
  backdrop.querySelector("#wa-modal-close")?.addEventListener("click", close);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) close();
  });
  backdrop.querySelector("#wa-copy-msg")?.addEventListener("click", async (e) => {
    try {
      await navigator.clipboard.writeText(wa.message);
      e.currentTarget.textContent = "Copied";
    } catch {
      e.currentTarget.textContent = "Copy ready above";
    }
  });
}

function bindNavigationInteractions() {
  const header = document.getElementById("site-header");
  const isTransparent = header?.classList.contains("site-header--transparent");

  if (header && isTransparent) {
    const onScroll = () => {
      if (window.scrollY > 48) {
        header.classList.add("is-scrolled");
      } else {
        header.classList.remove("is-scrolled");
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // Dropdown accessibility toggle
  const projectsItem = document.getElementById("nav-projects-item");
  const projectsTrigger = document.getElementById("nav-projects-trigger");
  if (projectsItem && projectsTrigger) {
    projectsItem.addEventListener("mouseenter", () => projectsTrigger.setAttribute("aria-expanded", "true"));
    projectsItem.addEventListener("mouseleave", () => {
      projectsItem.classList.remove("is-open");
      projectsTrigger.setAttribute("aria-expanded", "false");
    });
  }

  // Mobile drawer
  const openBtn = document.getElementById("mobile-menu-open");
  const closeBtn = document.getElementById("mobile-menu-close");
  const drawer = document.getElementById("mobile-drawer");

  const setDrawer = (open) => {
    if (!drawer || !openBtn) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    openBtn.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  };

  openBtn?.addEventListener("click", () => setDrawer(true));
  closeBtn?.addEventListener("click", () => setDrawer(false));
  drawer?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setDrawer(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      setDrawer(false);
      document.getElementById("oraa-wa-modal")?.classList.remove("is-open");
    }
  });

  // WhatsApp modal buttons
  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open-whatsapp-modal]");
    if (trigger) {
      setDrawer(false);
      openWhatsAppPreviewModal(document.body.dataset.projectName || "");
    }
  });
}
