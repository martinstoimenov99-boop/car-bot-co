import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { displayName, pad2, type CaseStudy } from "@/content/case-studies";
import { Arrow, Bracket, CountryBadge } from "./Bits";

/** Homepage carousel card: index, place, name, the big number and a one-line hook. The whole card is the link. */
export async function CaseCard({ study }: { study: CaseStudy }) {
  const t = await getTranslations("caseStudies");
  const { meta, copy } = study;
  const name = displayName(study, (city) => t("anonymousName", { city }));
  return (
    <Link
      href={`/case-studies/${meta.slug}`}
      aria-label={t("readCaseAria", { name })}
      className="group bg-raised border-line hover:border-accent/70 text-ink hover:text-ink relative flex h-full flex-col rounded-[20px] border p-6 no-underline transition-colors duration-200 sm:p-7"
    >
      <div className="flex items-center justify-between gap-3">
        <Bracket className="text-muted">{t("caseLabel", { n: pad2(study.index) })}</Bracket>
        <span className="text-muted flex items-center gap-2 text-[13px]">
          <CountryBadge code={meta.country} label={copy.countryName} />
          {copy.city}
        </span>
      </div>

      <h3 className="font-display mt-6 mb-0 text-[22px] leading-tight font-extrabold">{name}</h3>

      <div className="border-line-soft mt-5 border-t border-dashed pt-5">
        <div className="font-display text-accent text-[44px] leading-none font-extrabold">
          {copy.stat.value}
        </div>
        <div className="text-soft mt-2 text-[14.5px] font-semibold">{copy.stat.label}</div>
      </div>

      <p lang={study.copyLocale} className="text-muted mt-4 mb-6 text-[15px] leading-relaxed">
        {copy.hook}
      </p>

      <div className="mt-auto flex items-center justify-between gap-3">
        <span className="mono text-fine truncate text-[11.5px] uppercase">
          {meta.marketplaces.join(" · ")}
        </span>
        <span className="text-accent flex shrink-0 items-center gap-1.5 text-[14.5px] font-bold">
          {t("readCase")}
          <Arrow className="transition-transform duration-200 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
