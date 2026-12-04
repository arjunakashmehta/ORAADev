/**
 * ORAA DEVELOPERS — Central Site Configuration
 * ------------------------------------------------------------
 * Update contact channels, WhatsApp number, Instagram profile,
 * form backend endpoints, and media hooks in this single file.
 *
 * IMPORTANT: Do not insert placeholder/fake phone numbers, emails,
 * or RERA numbers. Leave empty strings ("") until verified details
 * are supplied by ORAA Developers.
 */

export const SITE_CONFIG = {
  brand: {
    name: "ORAA Developers",
    legalName: "ORAA Developers",
    brandTagline: "An Aura of its own",
    tagline: "Thoughtful spaces. Considered design. Enduring value.",
    statement: "Creating Landmarks. Building Legacies.",
    pillars: ["Independent", "Design-Led", "Quality-Focused"],
    location: "Pune, India",
    domain: "", // e.g. "https://oraadevelopers.com"
  },

  contact: {
    phoneDisplay: "", // e.g. "+91 20 XXXX XXXX" — leave empty until supplied
    phoneHref: "", // e.g. "+9120XXXXXXXX"
    email: "", // e.g. "concierge@oraadevelopers.com" — leave empty until supplied
    officeAddress: "Pune, Maharashtra, India", // Update with exact street address when available
    officeHours: "Monday – Saturday | By Appointment",
  },

  whatsapp: {
    // Digits only in international format without '+' (e.g. "919822000000").
    // Leave empty ("") until verified number is supplied.
    number: "",
    defaultMessage:
      "Hello ORAA Developers, I would like to know more about your projects.",
    projectMessageTemplate:
      "Hello ORAA Developers, I would like to know more about {projectName}.",
  },

  instagram: {
    // Provide official profile URL and handle when live, e.g. "https://instagram.com/oraadevelopers"
    profileUrl: "",
    handle: "",
    // Optional JSON feed endpoint (e.g., Instagram Graph API proxy) if configured later
    feedEndpoint: "",
  },

  social: {
    linkedinUrl: "",
    youtubeUrl: "",
  },

  media: {
    // Optional MP4/WebM architectural film URL for the homepage hero.
    // When empty, the hero renders the verified presentation architectural photography with cinematic motion.
    heroVideoUrl: "",
    heroVideoPoster: "assets/projects/casa-de-patio/architectural-massing.jpg",
  },

  integrations: {
    // Configure a real backend / Formspree / CRM endpoint URL to enable live submissions.
    // While empty, forms validate inputs honestly and never falsely claim a message was delivered.
    enquiryEndpoint: "",
    siteVisitEndpoint: "",
    customHeaders: {},
  },

  seo: {
    defaultTitle: "ORAA Developers | Independent, Design-Led Real Estate — Pune, India",
    defaultDescription:
      "ORAA Developers is an independent, design-led real-estate development company in Pune, India, emerging from the construction legacy of Akashdeep Construction Pvt. Ltd.",
    ogImage: "assets/projects/casa-de-patio/architectural-massing.jpg",
  },
};

/**
 * Helper to build a prefilled WhatsApp URL or inspect configuration status.
 * @param {string} [projectName]
 * @returns {{ configured: boolean, url: string, message: string }}
 */
export function getWhatsAppContext(projectName = "") {
  const cleanName = (projectName || "").trim();
  const message = cleanName
    ? SITE_CONFIG.whatsapp.projectMessageTemplate.replace("{projectName}", cleanName)
    : SITE_CONFIG.whatsapp.defaultMessage;

  const digits = (SITE_CONFIG.whatsapp.number || "").replace(/[^\d]/g, "");
  const configured = digits.length >= 8;
  const url = configured
    ? `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
    : "";

  return { configured, url, message };
}
