/**
 * ORAA DEVELOPERS — Structured Portfolio Data
 * Preserves exact project details and clear distinction between ORAA projects
 * and associated founder experience (Zephyr).
 */

export const PROJECTS_DATA = [
  {
    id: "casa-de-patio",
    slug: "casa-de-patio",
    url: "projects/casa-de-patio/",
    name: "Casa de Patio",
    location: "Porvorim, North Goa, India",
    shortLocation: "Porvorim, North Goa",
    classification: "ORAA Developers",
    category: "residential",
    isAssociatedFounderExperience: false,
    summary:
      "Warm exposed brickwork, layered pitched volumes, and generous shaded balconies anchored within a lush North Goa landscape.",
    heroImage: "assets/projects/casa-de-patio/architectural-massing.jpg",
    cardImage: "assets/projects/casa-de-patio/architectural-massing.jpg",
    gallery: [
      {
        src: "assets/projects/casa-de-patio/architectural-massing.jpg",
        caption: "Building massing, pitched roof profile, and stepped brick boundary wall",
      },
      {
        src: "assets/projects/casa-de-patio/balcony-detail.jpg",
        caption: "Balcony cantilevers and warm masonry detailing at human scale",
      },
    ],
    specs: {
      typology: "Residential Development",
      location: "Porvorim, North Goa, India",
      status: "ORAA Developers Project",
      configurations: "Details available upon enquiry",
      rera: "To be updated",
    },
    brochureUrl: null,
  },

  {
    id: "aagamdarshan-phase-2",
    slug: "aagamdarshan-phase-2",
    url: "projects/aagamdarshan-phase-2/",
    name: "Aagamdarshan – Phase 2",
    location: "Pune, India",
    shortLocation: "Pune",
    classification: "ORAA Developers · 52 Residences · 2 & 3 BHK",
    category: "residential",
    isAssociatedFounderExperience: false,
    summary:
      "A residential condominium development in Pune comprising 52 thoughtfully proportioned 2 and 3 BHK homes.",
    heroImage: null,
    cardImage: null,
    gallery: [],
    specs: {
      typology: "2 & 3 BHK Condominiums",
      scale: "52 Residential Flats",
      location: "Pune, India",
      status: "Current Development",
      rera: "To be updated prior to formal registration announcement",
    },
    brochureUrl: null,
  },

  {
    id: "commercial-developments",
    slug: "commercial",
    url: "projects/commercial/",
    name: "Commercial Complexes",
    location: "Kothrud & Lullanagar, Pune",
    shortLocation: "Kothrud & Lullanagar, Pune",
    classification: "ORAA Developers · Commercial",
    category: "commercial",
    isAssociatedFounderExperience: false,
    summary:
      "Two upcoming commercial developments positioned in established Pune neighbourhoods—Kothrud and Lullanagar.",
    heroImage: null,
    cardImage: null,
    gallery: [],
    specs: {
      typology: "Commercial Complexes",
      locations: "Kothrud, Pune · Lullanagar, Pune",
      status: "Current Commercial Developments",
      rera: "To be updated",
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
    classification: "Associated Project · Founder Experience",
    category: "associated",
    isAssociatedFounderExperience: true,
    disclosure:
      "Presented as an associated project within the founder's wider project experience—not developed under ORAA Developers.",
    summary:
      "An architectural study in perforated terracotta screens, recessed balconies, brick arches, and the interplay of shadow and light.",
    heroImage: "assets/projects/zephyr/brick-pavilion.jpg",
    cardImage: "assets/projects/zephyr/perforated-facade.jpg",
    gallery: [
      {
        src: "assets/projects/zephyr/perforated-facade.jpg",
        caption: "Perforated terracotta screens and stepped olive fenestration",
      },
      {
        src: "assets/projects/zephyr/brick-pavilion.jpg",
        caption: "Twisted brick colonnade beneath a sloped green roof pavilion",
      },
      {
        src: "assets/projects/zephyr/vertical-elevation.jpg",
        caption: "Vertical rhythm of perforated screens and central glass lift core",
      },
      {
        src: "assets/projects/zephyr/tower-profile.jpg",
        caption: "Geometric relief bays and recessed chromatic balconies",
      },
      {
        src: "assets/hero/arch-11-jaali-light-interior.jpg",
        caption: "Interior corridor patterned by afternoon light through perforated jaali",
      },
      {
        src: "assets/hero/arch-08-circular-terrace-stair.jpg",
        caption: "Sculpted terrace stair and circular aperture overlooking Bavdhan",
      },
      {
        src: "assets/hero/arch-01-brick-oculus.jpg",
        caption: "Circular brick oculus and arched masonry opening",
      },
      {
        src: "assets/hero/arch-03-twisted-brick-courtyard.jpg",
        caption: "Courtyard amphitheatre framed by twisted brick columns",
      },
    ],
    specs: {
      typology: "Residential Architecture",
      location: "Bavdhan, Pune, India",
      attribution: "Associated Project — Founder Experience (Not an ORAA Developers Project)",
    },
    brochureUrl: null,
  },
];
