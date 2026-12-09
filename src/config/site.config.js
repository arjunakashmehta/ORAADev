/**
 * ORAA DEVELOPERS — Central Site Configuration
 * Single source of truth for contact channels, WhatsApp, Instagram,
 * hero media, and configurable form endpoints.
 */

export const SITE_CONFIG = {
  brand: {
    name: "ORAA Developers",
    legalName: "ORAA Developers",
    tagline: "Creating Landmarks. Building Legacies.",
    expression: "An Aura of its Own.",
    descriptor: "Independent real estate development and construction company.",
    location: "Pune, India",
    domain: "",
  },

  contact: {
    phoneDisplay: "",
    phoneHref: "",
    email: "",
    officeAddress: "Pune, Maharashtra, India",
    officeHours: "Monday – Saturday · By Appointment",
  },

  whatsapp: {
    number: "",
    defaultMessage:
      "Hello ORAA Developers, I would like to know more about your developments.",
    projectMessageTemplate:
      "Hello ORAA Developers, I would like to know more about {projectName}.",
  },

  instagram: {
    profileUrl: "",
    handle: "",
    feedEndpoint: "",
  },

  media: {
    heroVideoUrl: "",
    heroVideoPoster: "assets/projects/casa-de-patio/architectural-massing.jpg",
  },

  integrations: {
    enquiryEndpoint: "",
    siteVisitEndpoint: "",
    customHeaders: {},
  },

  seo: {
    defaultTitle: "ORAA Developers — Real Estate Development & Construction | Pune, India",
    defaultDescription:
      "ORAA Developers is an independent real estate development and construction company in Pune, India, built on over 25 years of founder-associated experience shaped by Akashdeep Construction Pvt. Ltd.",
    ogImage: "assets/projects/casa-de-patio/architectural-massing.jpg",
  },
};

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
