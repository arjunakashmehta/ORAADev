# ORAA Developers — Official Website

Production website for **ORAA Developers** (Pune, India).

> *"Thoughtful spaces. Considered design. Enduring value."*

## Structure

- `index.html` — Editorial homepage
- `about/` — Company story, vision, leadership, professional network, and earlier project experience
- `philosophy/` — Core brand values and principles
- `projects/` — Portfolio overview and dedicated project pages:
  - `projects/casa-de-patio/` — Casa de Patio (Porvorim, North Goa)
  - `projects/aagamdarshan-phase-2/` — Aagamdarshan – Phase 2 (Pune)
  - `projects/commercial/` — Commercial Complexes (Kothrud & Lullanagar, Pune)
  - `projects/zephyr/` — Zephyr (Bavdhan, Pune — Associated Project / Founder Experience)
- `gallery/` — Filterable architectural visual archive with lightbox
- `contact/` — Enquiry form and dedicated site-visit booking form
- `legal/` — Privacy Policy and Terms & Conditions placeholders
- `assets/` — Brand logo marks and verified project photography
- `src/config/site.config.js` — Central configuration for phone, email, WhatsApp, Instagram, hero video, and form endpoints
- `src/data/` — Structured company and project data modules
- `src/styles/` — Design tokens, base typography, components, and page layouts
- `src/components/` & `src/scripts/` — Shared layout, forms, brochure handling, lightbox, and scroll motion

## Configuration

Update `src/config/site.config.js` to set:
- Contact phone, email, and office street address
- WhatsApp Business number (`whatsapp.number`)
- Instagram profile URL and optional feed endpoint
- Enquiry & site-visit backend endpoints (`integrations.enquiryEndpoint`, `integrations.siteVisitEndpoint`)
- Optional hero video URL (`media.heroVideoUrl`)

## Local Preview

Serve the repository root with any static HTTP server:

```sh
python3 -m http.server 8080
```
