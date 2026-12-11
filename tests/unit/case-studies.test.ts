import { describe, expect, it } from "vitest";
import { LOCALES } from "@/i18n/config";
import { CASE_STUDIES, CASE_STUDY_COPY, getCaseStudies, getCaseStudy } from "@/content/case-studies";

const en = CASE_STUDY_COPY.en;
const digits = (s: string) => s.replace(/\D/g, "");

describe("case studies", () => {
  it("has unique, URL-safe slugs", () => {
    const slugs = CASE_STUDIES.map((c) => c.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const s of slugs) expect(s).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  for (const locale of LOCALES) {
    describe(locale, () => {
      for (const { slug } of CASE_STUDIES) {
        it(`${slug} is complete and has the same shape as English`, () => {
          const c = CASE_STUDY_COPY[locale][slug];
          const base = en[slug];
          expect(c, `missing ${locale}/${slug}`).toBeDefined();
          expect(c.metrics).toHaveLength(3);
          expect(c.solution.steps?.length).toBe(base.solution.steps?.length);
          expect(c.results.timeline?.length).toBe(base.results.timeline?.length);
          expect(!!c.shift).toBe(!!base.shift);
          expect(!!c.extra).toBe(!!base.extra);
          expect(c.challenge.paragraphs.length).toBe(base.challenge.paragraphs.length);
          // Figures must match the English source (only formatting may differ).
          expect(digits(c.stat.value)).toBe(digits(base.stat.value));
          c.metrics.forEach((m, i) => expect(digits(m.value)).toBe(digits(base.metrics[i].value)));
          // Brand is "Car Bot" everywhere.
          expect(JSON.stringify(c)).not.toMatch(/GetCarBot/i);
          for (const v of Object.values(c).flatMap((x) => (typeof x === "string" ? [x] : [])))
            expect(v.trim()).not.toBe("");
        });
      }
    });
  }

  it("falls back to English and links next/prev in a loop", () => {
    expect(getCaseStudies("mk").every((s) => s.copyLocale === "mk")).toBe(true);
    const first = getCaseStudy("en", CASE_STUDIES[0].slug)!;
    expect(first.prev.meta.slug).toBe(CASE_STUDIES.at(-1)!.slug);
    expect(getCaseStudy("en", "nope")).toBeNull();
  });
});
