import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/config";
import { Link } from "@/i18n/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Eyebrow } from "@/components/ui/Section";
import { JsonLd } from "@/components/ui/JsonLd";
import { Arrow, Bracket, CountryBadge } from "@/components/case-studies/Bits";
import { DealerCloud } from "@/components/home/DealerNames";
import { CaseCta } from "@/components/case-studies/CaseCta";
import { displayName, getCaseStudies, pad2 } from "@/content/case-studies";
import { localizedUrl, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "caseStudies.meta" });
  return pageMetadata({ locale, path: "/case-studies", title: t("title"), description: t("description") });
}

export default async function CaseStudiesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("caseStudies");
  const studies = getCaseStudies(locale);
  const name = (s: (typeof studies)[number]) => displayName(s, (city) => t("anonymousName", { city }));

  const countries = new Set(studies.map((s) => s.meta.country)).size;
  const markets = new Set(studies.flatMap((s) => s.meta.marketplaces)).size;
  const counts = [
    { n: studies.length, label: t("counts.dealers", { count: studies.length }) },
    { n: countries, label: t("counts.countries", { count: countries }) },
    { n: markets, label: t("counts.marketplaces", { count: markets }) },
  ];

  return (
    <>
      <Header variant="cases" />
      <main id="main" tabIndex={-1} className="outline-none">
        <section className="relative overflow-hidden">
          <div aria-hidden="true" className="blueprint pointer-events-none absolute inset-0" />
          <div className="container-x relative pt-10 pb-14 sm:pt-20 sm:pb-20">
            <Eyebrow>{t("archive.eyebrow")}</Eyebrow>
            <h1 className="h1-sm mt-0 mb-6 max-w-[900px]">{t("archive.title")}</h1>
            <p className="lead text-soft mt-0 mb-10 max-w-[760px]">{t("archive.lead")}</p>
            <dl className="corners border-line-soft m-0 grid max-w-[720px] grid-cols-3 border p-0">
              {counts.map((c, i) => (
                <div
                  key={c.label}
                  className={`flex flex-col-reverse px-4 py-5 sm:px-7 sm:py-6 ${i ? "border-line-soft border-l" : ""}`}
                >
                  <dt className="text-muted text-[13px] sm:text-sm">{c.label}</dt>
                  <dd className="font-display m-0 text-[36px] leading-none font-extrabold sm:text-[48px]">
                    {c.n}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section aria-labelledby="list-title" className="container-x pb-16 sm:pb-24">
          <h2 id="list-title" className="sr-only">
            {t("archive.listTitle")}
          </h2>
          <div
            aria-hidden="true"
            className="mono text-fine hidden grid-cols-[72px_minmax(0,1.1fr)_minmax(0,1.6fr)_minmax(0,1fr)_40px] gap-6 px-5 pb-3 text-[11.5px] uppercase lg:grid"
          >
            <span>#</span>
            <span>{t("archive.colDealer")}</span>
            <span>{t("archive.colResult")}</span>
            <span>{t("archive.colMarkets")}</span>
            <span />
          </div>
          <ol className="border-line m-0 list-none border-t p-0">
            {studies.map((s) => (
              <li key={s.meta.slug} className="border-line border-b">
                <Link
                  href={`/case-studies/${s.meta.slug}`}
                  aria-label={t("readCaseAria", { name: name(s) })}
                  className="group text-ink hover:text-ink hover:bg-raised grid grid-cols-1 gap-4 px-1 py-7 no-underline transition-colors sm:px-5 lg:grid-cols-[72px_minmax(0,1.1fr)_minmax(0,1.6fr)_minmax(0,1fr)_40px] lg:items-center lg:gap-6"
                >
                  <Bracket className="text-muted">{pad2(s.index)}</Bracket>
                  <div className="min-w-0">
                    <h3 className="font-display m-0 text-[24px] leading-tight font-extrabold">{name(s)}</h3>
                    <p className="text-muted mt-2 mb-0 flex items-center gap-2 text-[14px]">
                      <CountryBadge code={s.meta.country} label={s.copy.countryName} />
                      {s.copy.city}, {s.copy.countryName}
                    </p>
                  </div>
                  <div lang={s.copyLocale} className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="font-display text-accent text-[34px] leading-none font-extrabold">
                        {s.copy.stat.value}
                      </span>
                      <span className="text-soft text-[14.5px] font-semibold">{s.copy.stat.label}</span>
                    </div>
                    <p className="text-muted mt-2.5 mb-0 text-[15.5px]">{s.copy.headline}</p>
                  </div>
                  <p className="mono text-fine m-0 text-[12px] uppercase">
                    {s.meta.marketplaces.join(" · ")}
                  </p>
                  <span className="border-line group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent text-accent hidden size-10 place-items-center rounded-full border transition-colors lg:grid">
                    <Arrow />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
          <p className="text-fine mt-6 mb-0 max-w-[760px] text-[13px]">{t("disclaimer")}</p>
        </section>

        <DealerCloud />

        <CaseCta />
      </main>
      <Footer variant="cases" />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: t("archive.title"),
          url: localizedUrl(locale, "/case-studies"),
          hasPart: studies.map((s) => ({
            "@type": "Article",
            headline: s.copy.headline,
            url: localizedUrl(locale, `/case-studies/${s.meta.slug}`),
          })),
        }}
      />
    </>
  );
}
