/**
 * ORAA DEVELOPERS — Shared Executive Navigation, Mobile Drawer, Footer & Enquire FAB
 * Navigation structure:
 * 1. Home
 * 2. About ORAA
 * 3. Our Developments
 * 4. Our Legacy
 * 5. Our Philosophy
 * 6. Leadership
 * 7. Contact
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
  const headerMode = document.body.dataset.header || "solid";
  const projectName = document.body.dataset.projectName || "";

  renderHeader(currentPage, headerMode);
  renderFooter();
  renderWhatsAppFab(projectName);
  bindNavigationInteractions();
}

function renderHeader(currentPage, headerMode) {
  const host = document.getElementById("site-header-mount");
  if (!host) return;

  const isHome = currentPage === "home";
  const navLinks = [
    { id: "home", label: "Home", href: resolveUrl("") },
    { id: "about", label: "About ORAA", href: isHome ? "#about-oraa" : resolveUrl("about/") },
    { id: "projects", label: "Our Developments", href: resolveUrl("projects/") },
    { id: "legacy", label: "Our Legacy", href: isHome ? "#our-legacy" : resolveUrl("about/#legacy") },
    { id: "approach", label: "Core Values", href: isHome ? "#core-values" : resolveUrl("approach/") },
    { id: "leadership", label: "Leadership", href: isHome ? "#leadership" : resolveUrl("about/#leadership") },
    { id: "contact", label: "Contact", href: resolveUrl("contact/") },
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
            class="brand-mark__dark"
            width="132"
            height="44"
          />
          <img
            src="${resolveUrl("assets/brand/oraa-logo-ivory.png")}"
            alt="ORAA Developers"
            class="brand-mark__light"
            width="132"
            height="44"
          />
        </a>

        <nav class="nav-menu" aria-label="Primary navigation">
          ${navLinks
            .map(
              (item) => `
            <a class="nav-link ${currentPage === item.id ? "is-active" : ""}" href="${item.href}">
              ${item.label}
            </a>
          `
            )
            .join("")}
        </nav>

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

    <div class="mobile-drawer" id="mobile-drawer" aria-hidden="true" role="dialog" aria-label="Navigation Menu">
      <div class="mobile-drawer__top">
        <a href="${resolveUrl("")}" class="brand-mark" aria-label="ORAA Developers">
          <img src="${resolveUrl("assets/brand/oraa-logo-transparent.png")}" alt="ORAA Developers" width="126" height="42" />
        </a>
        <button type="button" class="mobile-drawer__close" id="mobile-menu-close" aria-label="Close navigation menu">×</button>
      </div>

      <nav class="mobile-drawer__nav" aria-label="Mobile navigation">
        ${navLinks
          .map(
            (item, idx) => `
          <a class="mobile-drawer__link" href="${item.href}">
            <span>${item.label}</span>
            <span>0${idx + 1}</span>
          </a>
        `
          )
          .join("")}
      </nav>

      <div class="mobile-drawer__actions">
        <a href="${resolveUrl("contact/")}" class="btn btn--olive">Enquire Now</a>
        <p style="font-size:0.78rem; color:var(--ink-muted); text-align:center;">
          ${SITE_CONFIG.brand.location} · ${SITE_CONFIG.brand.tagline}
        </p>
      </div>
    </div>
  `;
}

function renderFooter() {
  const host = document.getElementById("site-footer-mount");
  if (!host) return;

  const year = new Date().getFullYear();
  const { contact, instagram } = SITE_CONFIG;

  host.innerHTML = `
    <footer class="site-footer" role="contentinfo">
      <div class="container">
        <div class="footer-grid">
          <div>
            <a href="${resolveUrl("")}" aria-label="ORAA Developers">
              <img
                class="footer-logo"
                src="${resolveUrl("assets/brand/oraa-logo-ivory.png")}"
                alt="ORAA Developers"
                width="132"
                height="44"
              />
            </a>
            <p class="footer-tagline">${SITE_CONFIG.brand.tagline}</p>
            <p class="footer-sub">${SITE_CONFIG.brand.descriptor}</p>
            <p class="footer-sub" style="margin-top:0.5rem;">${SITE_CONFIG.brand.location}</p>
          </div>

          <div>
            <div class="footer-heading">Navigation</div>
            <ul class="footer-list">
              <li><a href="${resolveUrl("")}">Home</a></li>
              <li><a href="${resolveUrl("about/")}">About ORAA</a></li>
              <li><a href="${resolveUrl("projects/")}">Our Developments</a></li>
              <li><a href="${resolveUrl("about/#legacy")}">Our Legacy</a></li>
              <li><a href="${resolveUrl("approach/")}">Core Values &amp; Vision</a></li>
              <li><a href="${resolveUrl("about/#leadership")}">Leadership</a></li>
              <li><a href="${resolveUrl("contact/")}">Contact</a></li>
            </ul>
          </div>

          <div>
            <div class="footer-heading">Developments</div>
            <ul class="footer-list">
              ${PROJECTS_DATA.map(
                (p) => `
                <li>
                  <a href="${resolveUrl(p.url)}">
                    ${p.name}${p.isAssociatedFounderExperience ? " (Associated)" : ""}
                  </a>
                </li>
              `
              ).join("")}
            </ul>
          </div>

          <div>
            <div class="footer-heading">Connect</div>
            <ul class="footer-list">
              <li><span>${contact.officeAddress}</span></li>
              <li><span>${contact.officeHours}</span></li>
              ${
                contact.phoneDisplay
                  ? `<li><a href="tel:${contact.phoneHref}">${contact.phoneDisplay}</a></li>`
                  : ""
              }
              ${
                contact.email
                  ? `<li><a href="mailto:${contact.email}">${contact.email}</a></li>`
                  : ""
              }
              ${
                instagram.profileUrl
                  ? `<li><a href="${instagram.profileUrl}" target="_blank" rel="noopener noreferrer">Instagram</a></li>`
                  : ""
              }
              <li><a href="${resolveUrl("contact/#site-visit")}">Book a site visit →</a></li>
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
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
      <path d="M20.5 11.7a8.5 8.5 0 0 1-12.5 7.5L3.5 20.5l1.3-4.3A8.5 8.5 0 1 1 20.5 11.7Z"/>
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
        aria-label="Enquire with ORAA Developers"
      >
        ${iconSvg}
        <span>Enquire</span>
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
      <div class="kicker" style="margin-bottom:0.75rem;">Direct Enquiry</div>
      <h2 class="h3" id="wa-modal-title" style="margin-bottom:0.85rem;">Connect with ORAA Developers</h2>
      <p class="prose" style="margin-bottom:1.25rem; font-size:0.94rem;">
        A verified WhatsApp number has not yet been linked in <code>src/config/site.config.js</code>. You may copy the enquiry note below or submit your request directly on the Contact page.
      </p>
      <div style="padding:1rem; background:var(--bg-stone); font-size:0.9rem; margin-bottom:1.5rem;">
        “${wa.message}”
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:0.85rem;">
        <button type="button" class="btn btn--ghost" id="wa-copy-msg">Copy Note</button>
        <a href="${resolveUrl("contact/")}" class="btn btn--olive">Open Contact Form</a>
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
      e.currentTarget.textContent = "Ready above";
    }
  });
}

function bindNavigationInteractions() {
  const header = document.getElementById("site-header");
  const isTransparent = header?.classList.contains("site-header--transparent");

  if (header && isTransparent) {
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 40);
      document.body.classList.toggle("has-scrolled-hero", window.scrollY > 180);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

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

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open-whatsapp-modal]");
    if (trigger) {
      setDrawer(false);
      openWhatsAppPreviewModal(document.body.dataset.projectName || "");
    }
  });
}
