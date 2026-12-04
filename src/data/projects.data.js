/**
 * ORAA DEVELOPERS — Structured Projects Portfolio Data
 * ------------------------------------------------------------
 * Source of Truth: "ORAA Developers Animated Profile Rev 2"
 *
 * Classifications are strictly preserved:
 * - "ORAA Developers Project" / "Current Development" / "Current Commercial Developments"
 * - "Associated Project / Founder Experience" (Zephyr — explicitly NOT an ORAA project)
 */

export const PROJECTS_DATA = [
  {
    id: "casa-de-patio",
    slug: "casa-de-patio",
    url: "projects/casa-de-patio/",
    name: "Casa de Patio",
    location: "Porvorim, North Goa, India",
    shortLocation: "Porvorim, North Goa",
    classification: "ORAA Developers Project",
    category: "residential",
    isAssociatedFounderExperience: false,
    featuredOrder: 1,
    summary:
      "A residential development with a distinctive architectural identity, expressed through warm brickwork, layered forms, generous balconies and a green setting.",
    architecturalNotes: [
      "The architectural visual communicates the building's massing, roof profile and relationship between built form and landscape.",
      "A closer view of the balconies and brick detailing adds a human-scale perspective to the overall architectural story.",
    ],
    architecturalCharacter: [
      "Warm brickwork",
      "Layered building forms",
      "Generous balconies",
      "Relationship between built form and landscape",
      "Distinctive material expression",
    ],
    heroImage: "assets/projects/casa-de-patio/facade-exterior.jpg",
    cardImage: "assets/projects/casa-de-patio/architectural-massing.jpg",
    gallery: [
      {
        src: "assets/projects/casa-de-patio/facade-exterior.jpg",
        caption: "Exterior facade with warm exposed brickwork, crisp white cantilevered balconies, and green setting",
        tag: "Site View",
      },
      {
        src: "assets/projects/casa-de-patio/architectural-massing.jpg",
        caption: "Architectural visual communicating massing, pitched roof profile, and stepped brick boundary",
        tag: "Architectural Visual",
      },
      {
        src: "assets/projects/casa-de-patio/balcony-detail.jpg",
        caption: "Detail view — balconies, recessed loggias, and masonry craftsmanship at human scale",
        tag: "Detail View / Balconies & Material",
      },
    ],
    specs: {
      typology: "Residential Development",
      location: "Porvorim, North Goa, India",
      status: "ORAA Developers Project",
      configurations: "Details available upon enquiry",
      rera: "Details to be updated",
    },
    brochureUrl: null, // Supply PDF URL when available; UI automatically shows Enquiry option otherwise
  },

  {
    id: "aagamdarshan-phase-2",
    slug: "aagamdarshan-phase-2",
    url: "projects/aagamdarshan-phase-2/",
    name: "Aagamdarshan – Phase 2",
    location: "Pune, India",
    shortLocation: "Pune",
    classification: "Current Development",
    category: "residential",
    isAssociatedFounderExperience: false,
    featuredOrder: 2,
    summary:
      "A residential condominium development in Pune comprising 52 residential flats across thoughtfully planned 2 BHK and 3 BHK homes.",
    knownHighlights: [
      "52 residential flats",
      "2 & 3 BHK condominiums",
      "Location: Pune, India",
    ],
    heroImage: null, // Architectural placeholder plate rendered until verified project images are supplied
    cardImage: null,
    gallery: [],
    specs: {
      typology: "2 & 3 BHK Residential Condominiums",
      scale: "52 Residential Flats",
      location: "Pune, India",
      status: "Current Development",
      rera: "MahaRERA details to be updated prior to formal registration announcement",
    },
    brochureUrl: null,
  },

  {
    id: "commercial-developments",
    slug: "commercial",
    url: "projects/commercial/",
    name: "Commercial Developments",
    location: "Kothrud & Lullanagar, Pune",
    shortLocation: "Kothrud & Lullanagar, Pune",
    classification: "Current Commercial Developments",
    category: "commercial",
    isAssociatedFounderExperience: false,
    featuredOrder: 3,
    summary:
      "Upcoming commercial complexes positioned in established Pune neighbourhoods — Kothrud and Lullanagar. Individual project titles and architectural specifications will be published upon release.",
    subProjects: [
      {
        id: "commercial-kothrud",
        title: "Kothrud Commercial Complex",
        location: "Kothrud, Pune",
        classification: "Current Commercial Development",
        summary:
          "Commercial development planned in Kothrud, Pune. Project name, floor plates, and technical specifications are reserved for upcoming release.",
      },
      {
        id: "commercial-lullanagar",
        title: "Lullanagar Commercial Complex",
        location: "Lullanagar, Pune",
        classification: "Current Commercial Development",
        summary:
          "Commercial development planned in Lullanagar, Pune. Project name, floor plates, and technical specifications are reserved for upcoming release.",
      },
    ],
    heroImage: null,
    cardImage: null,
    gallery: [],
    specs: {
      typology: "Commercial Complexes",
      locations: "Kothrud, Pune • Lullanagar, Pune",
      status: "Current Commercial Developments",
      rera: "Details to be updated",
    },
    brochureUrl: null,
  },

  {
    id: "zephyr",
    slug: "zephyr",
    url: "projects/zephyr/",
    name: "Zephyr",
    location: "Bavdhan, Pune, India",
    shortLocation: "Bavdhan, Pune",
    classification: "Associated Project / Founder Experience",
    category: "associated",
    isAssociatedFounderExperience: true,
    featuredOrder: 4,
    disclosure:
      "Zephyr is presented as an associated project within the founder's wider project experience, not as a project completed under ORAA Developers.",
    summary:
      "An architectural study in façade expression, perforated screens, recessed balconies and the interplay of colour, texture and shadow.",
    architecturalCharacter: [
      "Façade expression & perforated screens",
      "Recessed balconies & geometric relief",
      "Interplay of colour, texture and shadow",
      "Vertical composition & distinctive tower profile",
    ],
    heroImage: "assets/projects/zephyr/tower-profile.jpg",
    cardImage: "assets/projects/zephyr/perforated-facade.jpg",
    gallery: [
      {
        src: "assets/projects/zephyr/perforated-facade.jpg",
        caption: "Material & Form — perforated terracotta screens and stepped olive fenestration",
        tag: "Façade Study",
      },
      {
        src: "assets/projects/zephyr/brick-pavilion.jpg",
        caption: "Sculptural brick arched colonnade and landscaped canopy pavilion",
        tag: "Brickwork & Landscape",
      },
      {
        src: "assets/projects/zephyr/vertical-elevation.jpg",
        caption: "Vertical composition — rhythm of perforated screens, shadow, and glass lift core",
        tag: "Vertical Composition",
      },
      {
        src: "assets/projects/zephyr/tower-profile.jpg",
        caption: "Distinctive tower profile — geometric relief bays and recessed chromatic balconies",
        tag: "Distinctive Tower Profile",
      },
    ],
    specs: {
      typology: "Residential Architecture",
      location: "Bavdhan, Pune, India",
      attribution: "Associated Project — Founder's Wider Project Experience (Not an ORAA Developers Project)",
    },
    brochureUrl: null,
  },
];

/**
 * Curated fallback gallery sourced strictly from verified presentation photography.
 */
export const INSTAGRAM_FALLBACK_GALLERY = [
  {
    src: "assets/projects/casa-de-patio/facade-exterior.jpg",
    alt: "Casa de Patio exterior brickwork and balconies in Porvorim, North Goa",
    caption: "Warm brickwork & generous balconies — Casa de Patio, North Goa.",
    project: "Casa de Patio",
  },
  {
    src: "assets/projects/casa-de-patio/balcony-detail.jpg",
    alt: "Close-up of brick masonry and crisp balcony soffits at Casa de Patio",
    caption: "Human-scale proportion, shadow, and honest masonry detailing.",
    project: "Casa de Patio",
  },
  {
    src: "assets/projects/zephyr/brick-pavilion.jpg",
    alt: "Brick arched pavilion under sloped green roof at Zephyr (Associated Project)",
    caption: "Tactile brick arches & landscaped canopy — Zephyr (Associated Experience).",
    project: "Zephyr (Associated)",
  },
  {
    src: "assets/projects/casa-de-patio/architectural-massing.jpg",
    alt: "Architectural massing visual of Casa de Patio in lush green surroundings",
    caption: "Dialogue between built mass, pitched roofs, and green topography.",
    project: "Casa de Patio",
  },
  {
    src: "assets/projects/zephyr/perforated-facade.jpg",
    alt: "Upward view of perforated terracotta screens at Zephyr in Bavdhan, Pune",
    caption: "Light filtered through perforated screens — Zephyr (Associated Experience).",
    project: "Zephyr (Associated)",
  },
  {
    src: "assets/projects/zephyr/tower-profile.jpg",
    alt: "Distinctive tower profile with recessed balconies at Zephyr, Bavdhan, Pune",
    caption: "Vertical rhythm, geometric relief, and shadow play.",
    project: "Zephyr (Associated)",
  },
];
