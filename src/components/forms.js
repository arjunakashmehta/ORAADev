/**
 * ORAA DEVELOPERS — Enquiry & Site-Visit Form Components
 * Validates inputs rigorously, supports configurable backend endpoints,
 * and honestly reports when no live backend integration is connected.
 */

import { SITE_CONFIG, getWhatsAppContext } from "../config/site.config.js";
import { PROJECTS_DATA } from "../data/projects.data.js";

function escapeHtml(str) {
  return String(str || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function validateEmail(val) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim());
}

function validatePhone(val) {
  const digits = val.replace(/[^\d]/g, "");
  return digits.length >= 8 && digits.length <= 15;
}

function getTodayIso() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function initForms() {
  document.querySelectorAll("[data-oraa-enquiry-form]").forEach(mountEnquiryForm);
  document.querySelectorAll("[data-oraa-visit-form]").forEach(mountSiteVisitForm);
}

function buildProjectOptions(selectedSlug) {
  const items = [
    ...PROJECTS_DATA.filter((p) => !p.isAssociatedFounderExperience).map((p) => ({
      value: p.name,
      label: `${p.name} (${p.shortLocation})`,
      slug: p.slug,
    })),
    {
      value: "Commercial — Kothrud, Pune",
      label: "Commercial Complex — Kothrud, Pune",
      slug: "commercial-kothrud",
    },
    {
      value: "Commercial — Lullanagar, Pune",
      label: "Commercial Complex — Lullanagar, Pune",
      slug: "commercial-lullanagar",
    },
    {
      value: "General / Corporate Enquiry",
      label: "General / Corporate Enquiry",
      slug: "general",
    },
  ];

  return items
    .map(
      (item) =>
        `<option value="${escapeHtml(item.value)}" ${
          selectedSlug && (selectedSlug === item.slug || selectedSlug === item.value)
            ? "selected"
            : ""
        }>${escapeHtml(item.label)}</option>`
    )
    .join("");
}

function mountEnquiryForm(container) {
  const preselectedProject =
    container.dataset.defaultProject ||
    new URLSearchParams(window.location.search).get("project") ||
    "";
  const prefilledIntent =
    new URLSearchParams(window.location.search).get("intent") === "brochure"
      ? "I would like to request the project brochure / architectural dossier and available information."
      : "";

  container.innerHTML = `
    <form class="oraa-form" novalidate>
      <div class="form-grid">
        <div class="form-field">
          <label class="form-label" for="enq-name">Full Name *</label>
          <input class="form-input" id="enq-name" name="fullName" type="text" autocomplete="name" required placeholder="Your full name" />
          <span class="form-error" data-error-for="fullName"></span>
        </div>

        <div class="form-field">
          <label class="form-label" for="enq-phone">Phone Number *</label>
          <input class="form-input" id="enq-phone" name="phone" type="tel" autocomplete="tel" required placeholder="+91 ..." />
          <span class="form-error" data-error-for="phone"></span>
        </div>

        <div class="form-field">
          <label class="form-label" for="enq-email">Email Address *</label>
          <input class="form-input" id="enq-email" name="email" type="email" autocomplete="email" required placeholder="name@example.com" />
          <span class="form-error" data-error-for="email"></span>
        </div>

        <div class="form-field">
          <label class="form-label" for="enq-project">Project of Interest *</label>
          <select class="form-select" id="enq-project" name="project" required>
            <option value="">Select a development</option>
            ${buildProjectOptions(preselectedProject)}
          </select>
          <span class="form-error" data-error-for="project"></span>
        </div>

        <div class="form-field form-field--full">
          <label class="form-label" for="enq-config">Preferred Configuration</label>
          <select class="form-select" id="enq-config" name="configuration">
            <option value="">Not decided / To be discussed</option>
            <option value="2 BHK Condominium">2 BHK Condominium</option>
            <option value="3 BHK Condominium">3 BHK Condominium</option>
            <option value="Residential Residence (Casa de Patio)">Residential Residence (Casa de Patio)</option>
            <option value="Commercial Space">Commercial Space</option>
          </select>
        </div>

        <div class="form-field form-field--full">
          <label class="form-label" for="enq-msg">Message</label>
          <textarea class="form-textarea" id="enq-msg" name="message" rows="4" placeholder="Share your preferred timeline, questions, or dossier request...">${escapeHtml(prefilledIntent)}</textarea>
          <span class="form-error" data-error-for="message"></span>
        </div>
      </div>

      <div>
        <button type="submit" class="btn btn--primary">Submit Enquiry</button>
      </div>

      <div class="form-status" hidden aria-live="polite"></div>
    </form>
  `;

  const form = container.querySelector("form");
  const statusBox = container.querySelector(".form-status");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearErrors(form);

    const data = Object.fromEntries(new FormData(form).entries());
    const errors = {};
    if (!data.fullName?.trim() || data.fullName.trim().length < 2) {
      errors.fullName = "Please enter your full name.";
    }
    if (!validatePhone(data.phone || "")) {
      errors.phone = "Please enter a valid contact phone number (at least 8 digits).";
    }
    if (!validateEmail(data.email || "")) {
      errors.email = "Please enter a valid email address.";
    }
    if (!data.project) {
      errors.project = "Please select a project or enquiry type.";
    }

    if (Object.keys(errors).length) {
      showErrors(form, errors);
      return;
    }

    await handleSubmission({
      endpoint: SITE_CONFIG.integrations.enquiryEndpoint,
      typeLabel: "Project Enquiry",
      payload: { type: "enquiry", ...data, submittedAt: new Date().toISOString() },
      summaryText: formatSummary("ORAA Developers — Project Enquiry", data),
      projectName: data.project,
      statusBox,
      submitBtn: form.querySelector('button[type="submit"]'),
      form,
    });
  });
}

function mountSiteVisitForm(container) {
  const preselectedProject = container.dataset.defaultProject || "";
  const minDate = getTodayIso();

  container.innerHTML = `
    <form class="oraa-form" novalidate>
      <div class="form-grid">
        <div class="form-field">
          <label class="form-label" for="visit-name">Full Name *</label>
          <input class="form-input" id="visit-name" name="name" type="text" autocomplete="name" required placeholder="Your full name" />
          <span class="form-error" data-error-for="name"></span>
        </div>

        <div class="form-field">
          <label class="form-label" for="visit-phone">Phone Number *</label>
          <input class="form-input" id="visit-phone" name="phone" type="tel" autocomplete="tel" required placeholder="+91 ..." />
          <span class="form-error" data-error-for="phone"></span>
        </div>

        <div class="form-field">
          <label class="form-label" for="visit-email">Email Address *</label>
          <input class="form-input" id="visit-email" name="email" type="email" autocomplete="email" required placeholder="name@example.com" />
          <span class="form-error" data-error-for="email"></span>
        </div>

        <div class="form-field">
          <label class="form-label" for="visit-project">Project *</label>
          <select class="form-select" id="visit-project" name="project" required>
            <option value="">Select a project</option>
            ${buildProjectOptions(preselectedProject)}
          </select>
          <span class="form-error" data-error-for="project"></span>
        </div>

        <div class="form-field">
          <label class="form-label" for="visit-date">Preferred Visit Date *</label>
          <input class="form-input" id="visit-date" name="visitDate" type="date" min="${minDate}" required />
          <span class="form-error" data-error-for="visitDate"></span>
        </div>

        <div class="form-field">
          <label class="form-label" for="visit-time">Preferred Time Slot *</label>
          <select class="form-select" id="visit-time" name="visitTime" required>
            <option value="">Select a time window</option>
            <option value="10:30 AM – 12:00 PM">10:30 AM – 12:00 PM</option>
            <option value="12:00 PM – 02:00 PM">12:00 PM – 02:00 PM</option>
            <option value="03:00 PM – 05:00 PM">03:00 PM – 05:00 PM</option>
            <option value="05:00 PM – 06:30 PM">05:00 PM – 06:30 PM</option>
          </select>
          <span class="form-error" data-error-for="visitTime"></span>
        </div>

        <div class="form-field form-field--full">
          <label class="form-label" for="visit-msg">Additional Notes</label>
          <textarea class="form-textarea" id="visit-msg" name="message" rows="3" placeholder="Any specific questions or requirements for your visit..."></textarea>
        </div>
      </div>

      <div>
        <button type="submit" class="btn btn--primary">Request Site Visit</button>
      </div>

      <div class="form-status" hidden aria-live="polite"></div>
    </form>
  `;

  const form = container.querySelector("form");
  const statusBox = container.querySelector(".form-status");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearErrors(form);

    const data = Object.fromEntries(new FormData(form).entries());
    const errors = {};
    if (!data.name?.trim() || data.name.trim().length < 2) {
      errors.name = "Please enter your name.";
    }
    if (!validatePhone(data.phone || "")) {
      errors.phone = "Please enter a valid contact phone number.";
    }
    if (!validateEmail(data.email || "")) {
      errors.email = "Please enter a valid email address.";
    }
    if (!data.project) {
      errors.project = "Please select a project.";
    }
    if (!data.visitDate) {
      errors.visitDate = "Please choose a preferred visit date.";
    } else if (data.visitDate < getTodayIso()) {
      errors.visitDate = "Visit date cannot be in the past.";
    }
    if (!data.visitTime) {
      errors.visitTime = "Please choose a preferred time slot.";
    }

    if (Object.keys(errors).length) {
      showErrors(form, errors);
      return;
    }

    await handleSubmission({
      endpoint: SITE_CONFIG.integrations.siteVisitEndpoint,
      typeLabel: "Site Visit Request",
      payload: { type: "site_visit", ...data, submittedAt: new Date().toISOString() },
      summaryText: formatSummary("ORAA Developers — Site Visit Request", data),
      projectName: data.project,
      statusBox,
      submitBtn: form.querySelector('button[type="submit"]'),
      form,
    });
  });
}

function clearErrors(form) {
  form.querySelectorAll("[aria-invalid]").forEach((el) => el.removeAttribute("aria-invalid"));
  form.querySelectorAll(".form-error").forEach((el) => (el.textContent = ""));
}

function showErrors(form, errors) {
  let firstField = null;
  Object.entries(errors).forEach(([field, msg]) => {
    const input = form.querySelector(`[name="${field}"]`);
    const errEl = form.querySelector(`[data-error-for="${field}"]`);
    if (input) {
      input.setAttribute("aria-invalid", "true");
      if (!firstField) firstField = input;
    }
    if (errEl) errEl.textContent = msg;
  });
  firstField?.focus();
}

function formatSummary(title, data) {
  const lines = [title, "---"];
  Object.entries(data).forEach(([k, v]) => {
    if (v && String(v).trim()) {
      lines.push(`${k}: ${String(v).trim()}`);
    }
  });
  return lines.join("\n");
}

async function handleSubmission({
  endpoint,
  typeLabel,
  payload,
  summaryText,
  projectName,
  statusBox,
  submitBtn,
  form,
}) {
  statusBox.hidden = false;

  // Live backend configured -> perform real POST request
  if (endpoint && endpoint.trim()) {
    submitBtn.disabled = true;
    const origText = submitBtn.textContent;
    submitBtn.textContent = "Submitting…";
    try {
      const res = await fetch(endpoint.trim(), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          ...(SITE_CONFIG.integrations.customHeaders || {}),
        },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      statusBox.className = "form-status form-status--verified";
      statusBox.innerHTML = `
        <strong>${escapeHtml(typeLabel)} Recorded</strong>
        <p style="margin-top:0.35rem;">Thank you. Your details have been transmitted to our configured endpoint. Our team will review your request and respond shortly.</p>
      `;
      form.reset();
    } catch (err) {
      statusBox.className = "form-status form-status--error";
      statusBox.innerHTML = `
        <strong>Unable to Deliver ${escapeHtml(typeLabel)}</strong>
        <p style="margin-top:0.35rem;">We could not reach the configured submission service (${escapeHtml(err.message)}). Your entered details have been preserved below so nothing is lost.</p>
        <div class="form-status__actions">
          <button type="button" class="btn btn--outline" data-copy-summary>Copy Details</button>
        </div>
      `;
      bindCopySummary(statusBox, summaryText);
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = origText;
    }
    return;
  }

  // No backend configured -> Honest disclosure (never falsely claim delivery!)
  const wa = getWhatsAppContext(projectName);
  const waCustomUrl = wa.configured
    ? `https://wa.me/${(SITE_CONFIG.whatsapp.number || "").replace(/[^\d]/g, "")}?text=${encodeURIComponent(summaryText)}`
    : "";
  const mailtoUrl = SITE_CONFIG.contact.email
    ? `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(`${typeLabel} — ${projectName || "ORAA Developers"}`)}&body=${encodeURIComponent(summaryText)}`
    : "";

  statusBox.className = "form-status form-status--unconfigured";
  statusBox.innerHTML = `
    <strong>Details Validated — Backend Delivery Not Yet Connected</strong>
    <p style="margin-top:0.4rem;">
      Your ${escapeHtml(typeLabel.toLowerCase())} passed validation, <strong>however no automated email or CRM endpoint is currently configured in <code>src/config/site.config.js</code></strong>, so this form has not been automatically transmitted.
    </p>
    <pre style="margin-top:0.75rem; padding:0.85rem; background:#FFFFFF; border:1px solid var(--color-sage-border); white-space:pre-wrap; font-family:var(--font-sans); font-size:0.82rem;">${escapeHtml(summaryText)}</pre>
    <div class="form-status__actions">
      <button type="button" class="btn btn--outline" data-copy-summary>Copy Formatted Summary</button>
      ${waCustomUrl ? `<a href="${waCustomUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">Send via WhatsApp</a>` : ""}
      ${mailtoUrl ? `<a href="${mailtoUrl}" class="btn btn--primary">Open in Email Client</a>` : ""}
    </div>
  `;
  bindCopySummary(statusBox, summaryText);
}

function bindCopySummary(statusBox, summaryText) {
  statusBox.querySelector("[data-copy-summary]")?.addEventListener("click", async (e) => {
    try {
      await navigator.clipboard.writeText(summaryText);
      e.currentTarget.textContent = "Summary Copied";
    } catch {
      e.currentTarget.textContent = "Select & copy above";
    }
  });
}
