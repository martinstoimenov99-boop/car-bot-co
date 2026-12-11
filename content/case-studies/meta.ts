import type { CaseStudyMeta } from "./types";

/**
 * TODO(Martin): before publishing a new case study, make sure the dealer agreed to be named
 * (otherwise set `anonymous: true` and change the slug). Figures stay "as reported by the dealer".
 */
export const CASE_STUDIES: CaseStudyMeta[] = [
  {
    slug: "auto-plac-vardar",
    name: "Auto Plac Vardar",
    anonymous: false,
    country: "MK",
    marketplaces: ["mobile.de", "AutoScout24"],
    languages: ["de"],
    order: 1,
    published: "2026-12-11",
  },
  {
    slug: "mondo-automobili",
    name: "Mondo Automobili",
    anonymous: false,
    country: "RS",
    marketplaces: ["Kleinanzeigen", "mobile.de"],
    languages: ["de"],
    order: 2,
    published: "2026-12-11",
  },
  {
    slug: "autoselect-europe",
    name: "AutoSelect Europe",
    anonymous: false,
    country: "XK",
    marketplaces: ["AutoScout24", "mobile.de", "Marktplaats"],
    languages: ["de", "nl", "fr"],
    order: 3,
    published: "2026-12-11",
  },
  {
    slug: "eurodrive",
    name: "EuroDrive",
    anonymous: false,
    country: "AL",
    marketplaces: ["AutoScout24", "mobile.de", "Subito"],
    languages: ["de", "it"],
    order: 4,
    published: "2026-12-11",
  },
  {
    slug: "braca-motors",
    name: "Braća Motors",
    anonymous: false,
    country: "BA",
    marketplaces: ["mobile.de", "Kleinanzeigen", "AutoScout24"],
    languages: ["de"],
    order: 5,
    published: "2026-12-11",
  },
  {
    slug: "auto-centar-petro",
    name: "Auto Centar Petro",
    anonymous: false,
    country: "RS",
    marketplaces: ["mobile.de", "AutoScout24", "Kleinanzeigen"],
    languages: ["de"],
    order: 6,
    published: "2026-12-11",
  },
].sort((a, b) => a.order - b.order) as CaseStudyMeta[];
