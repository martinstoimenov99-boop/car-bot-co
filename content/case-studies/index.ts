import type { Locale } from "@/i18n/config";
import { CASE_STUDIES } from "./meta";
import type { CaseStudyCopy, CaseStudyCopyMap, CaseStudyMeta } from "./types";
import { en } from "./copy/en";
import { de } from "./copy/de";
import { mk } from "./copy/mk";
import { sq } from "./copy/sq";
import { sr } from "./copy/sr";

export type { CaseStudyCopy, CaseStudyMeta } from "./types";
export { CASE_STUDIES } from "./meta";

export const CASE_STUDY_COPY: Record<Locale, CaseStudyCopyMap> = { en, de, mk, sq, sr };

export type CaseStudy = {
  meta: CaseStudyMeta;
  copy: CaseStudyCopy;
  /** 1-based position, shown as "Case 01". */
  index: number;
  /** Locale the copy is actually written in (falls back to English if a translation is missing). */
  copyLocale: Locale;
};

export function getCaseStudies(locale: Locale): CaseStudy[] {
  return CASE_STUDIES.map((meta, i) => {
    const local = CASE_STUDY_COPY[locale]?.[meta.slug];
    return { meta, copy: local ?? en[meta.slug], index: i + 1, copyLocale: local ? locale : "en" };
  });
}

export function getCaseStudy(locale: Locale, slug: string) {
  const all = getCaseStudies(locale);
  const i = all.findIndex((c) => c.meta.slug === slug);
  if (i < 0) return null;
  return { study: all[i], next: all[(i + 1) % all.length], prev: all[(i - 1 + all.length) % all.length] };
}

export const CASE_STUDY_SLUGS = CASE_STUDIES.map((c) => c.slug);

/** "Auto Plac Vardar", or the anonymous label when the dealer asked not to be named. */
export function displayName(study: CaseStudy, anonymousLabel: (city: string) => string) {
  return study.meta.anonymous ? anonymousLabel(study.copy.city) : study.meta.name;
}

export const pad2 = (n: number) => String(n).padStart(2, "0");
