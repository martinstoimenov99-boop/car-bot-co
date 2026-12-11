import { getLocale, getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/config";
import { Link } from "@/i18n/navigation";
import { getCaseStudies } from "@/content/case-studies";
import { Eyebrow } from "@/components/ui/Section";
import { Arrow } from "./Bits";
import { CaseCard } from "./CaseCard";
import { CaseCarousel } from "./CaseCarousel";
import { TrustStrip } from "./TrustStrip";

export async function HomeCaseStudies() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("caseStudies.home");
  const studies = getCaseStudies(locale);
  return (
    <section
      id="cases"
      aria-labelledby="cases-title"
      className="bg-ticker border-line-soft relative overflow-hidden border-y"
    >
      <div aria-hidden="true" className="blueprint pointer-events-none absolute inset-0" />
      <div className="section-y container-x relative">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[760px] min-w-0">
            <Eyebrow>{t("eyebrow")}</Eyebrow>
            <h2 id="cases-title" className="h2 mt-0 mb-3.5">
              {t("title")}
            </h2>
            <p className="text-muted m-0 text-[19px]">{t("lead")}</p>
          </div>
          <Link
            href="/case-studies"
            className="text-ink hover:text-accent-hover flex items-center gap-2 font-bold no-underline"
          >
            {t("all")}
            <Arrow />
          </Link>
        </div>
        <CaseCarousel label={t("carouselLabel")} prevLabel={t("prev")} nextLabel={t("next")}>
          {studies.map((s) => (
            <CaseCard key={s.meta.slug} study={s} />
          ))}
        </CaseCarousel>
        <TrustStrip
          label={t("trustLabel")}
          items={studies.map((s) => ({
            key: s.meta.slug,
            name: s.meta.name,
            anonymous: s.meta.anonymous,
            city: s.copy.city,
            country: s.meta.country,
            countryName: s.copy.countryName,
          }))}
        />
      </div>
    </section>
  );
}
