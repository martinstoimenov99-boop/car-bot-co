import type { Locale } from "@/i18n/config";

/** Facts that are the same in every language. Copy lives in ./copy/<locale>.ts. */
export type CaseStudyMeta = {
  slug: string;
  /** Public company name. Ignored when `anonymous` is true. */
  name: string;
  /**
   * Set to true if the dealer asks not to be named: every page then shows
   * "Importer in <city>" (see caseStudies.anonymousName in messages) instead of the name.
   * Change `slug` too, because it contains the name.
   */
  anonymous: boolean;
  /** ISO 3166 country code, shown as a small badge. */
  country: "MK" | "RS" | "AL" | "XK" | "BA";
  marketplaces: string[];
  /** Languages the bot wrote to sellers in (ISO 639-1), shown as chips. */
  languages: string[];
  /** Display order (lowest first). */
  order: number;
  /** ISO date the case was published, used in JSON-LD. */
  published: string;
};

export type Metric = { value: string; label: string };
export type Block = { title: string; paragraphs: string[] };

export type CaseStudyCopy = {
  city: string;
  countryName: string;
  focus: string;
  /** Page headline (h1). */
  headline: string;
  /** One-line hook used on cards and in meta descriptions. */
  hook: string;
  /** The big number on cards and the hero. */
  stat: Metric;
  keyResult: string;
  /** Three small widgets under the hero. */
  metrics: [Metric, Metric, Metric];
  challenge: Block;
  solution: Block & { steps?: string[] };
  results: Block & { timeline?: { when: string; text: string }[] };
  /** Optional extra section (e.g. "What changed?"). */
  extra?: Block;
  /** Optional "before → after" contrast widget. */
  shift?: { before: string; after: string };
  quote: string;
  takeaway: string;
};

export type CaseStudyCopyMap = Record<string, CaseStudyCopy>;
export type CaseStudyLocaleCopy = Record<Locale, CaseStudyCopyMap>;
