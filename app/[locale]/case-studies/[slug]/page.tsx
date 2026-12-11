import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { LOCALES, type Locale } from "@/i18n/config";
import { Link } from "@/i18n/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/ui/JsonLd";
import { Arrow, Bracket, ChipList, CountryBadge, languageNames } from "@/components/case-studies/Bits";
import { CaseCta } from "@/components/case-studies/CaseCta";
import { CASE_STUDY_SLUGS, displayName, getCaseStudy, pad2 } from "@/content/case-studies";
import { localizedUrl, pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => CASE_STUDY_SLUGS.map((slug) => ({ locale, slug })));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const found = getCaseStudy(locale, slug);
  if (!found) notFound();
  const t = await getTranslations({ locale, namespace: "caseStudies" });
  const { study } = found;
  const name = displayName(study, (city) => t("anonymousName", { city }));
  return pageMetadata({
    locale,
    path: `/case-studies/${slug}`,
    title: t("meta.detailTitle", { name, stat: `${study.copy.stat.value} ${study.copy.stat.label}` }),
    description: `${study.copy.headline} ${study.copy.hook}`,
    type: "article",
  });
}

export default async function CaseStudyPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const found = getCaseStudy(locale, slug);
  if (!found) notFound();
  const { study, next } = found;
  const { meta, copy } = study;
  const t = await getTranslations("caseStudies");
  const anon = (city: string) => t("anonymousName", { city });
  const name = displayName(study, anon);
  const lang = study.copyLocale;

  const sections = [
    { id: "challenge", label: t("detail.challenge") },
    { id: "solution", label: t("detail.solution") },
    { id: "results", label: t("detail.results") },
    { id: "voice", label: t("detail.voice") },
  ];

  const spec: { label: string; value: React.ReactNode }[] = [
    {
      label: t("detail.location"),
      value: (
        <span className="flex items-center gap-2">
          <CountryBadge code={meta.country} label={copy.countryName} />
          {copy.city}, {copy.countryName}
        </span>
      ),
    },
    { label: t("detail.marketplaces"), value: <ChipList items={meta.marketplaces} /> },
    { label: t("detail.focus"), value: copy.focus },
    { label: t("detail.languages"), value: <ChipList items={languageNames(meta.languages, locale)} /> },
  ];

  return (
    <>
      <Header variant="cases" />
      <main id="main" tabIndex={-1} className="outline-none">
        {/* ---------- Hero ---------- */}
        <section className="relative overflow-hidden">
          <div aria-hidden="true" className="blueprint pointer-events-none absolute inset-0" />
          <div className="container-x relative pt-8 pb-12 sm:pt-14 sm:pb-16">
            <nav
              aria-label={t("detail.breadcrumb")}
              className="mono text-fine mb-8 text-[12px] uppercase sm:mb-12"
            >
              <ol className="m-0 flex list-none flex-wrap items-center gap-2 p-0">
                <li>
                  <Link href="/case-studies" className="text-muted hover:text-accent-hover no-underline">
                    {t("home.eyebrow")}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-ink">
                  {name}
                </li>
              </ol>
            </nav>

            <div className="grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-start lg:gap-14">
              <div className="min-w-0">
                <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2">
                  <Bracket className="text-soft">{t("caseLabel", { n: pad2(study.index) })}</Bracket>
                  <span className="font-display text-accent text-[17px] font-extrabold">{name}</span>
                </div>
                <h1 lang={lang} className="h2 mt-0 mb-6">
                  {copy.headline}
                </h1>
                <p lang={lang} className="lead text-soft m-0 max-w-[640px]">
                  {copy.hook}
                </p>
                {lang !== locale && (
                  <p className="text-fine mt-4 mb-0 text-sm">{t("detail.translationNote")}</p>
                )}
              </div>

              {/* Spec sheet */}
              <aside
                aria-label={t("detail.atAGlance")}
                className="corners bg-raised/80 border-line-soft relative border p-6 backdrop-blur-sm sm:p-8"
              >
                <p className="mono text-fine m-0 mb-4 text-[11.5px] uppercase">{t("detail.keyResult")}</p>
                <div lang={lang}>
                  <div className="font-display text-accent text-[56px] leading-none font-extrabold sm:text-[68px]">
                    {copy.stat.value}
                  </div>
                  <p className="text-ink mt-3 mb-1 text-[17px] font-semibold">{copy.stat.label}</p>
                  <p className="mono text-fine m-0 text-[11px] uppercase">{t("reported")}</p>
                </div>
                <dl className="mt-7 mb-0">
                  {spec.map((row) => (
                    <div
                      key={row.label}
                      className="border-line grid grid-cols-[minmax(0,110px)_minmax(0,1fr)] gap-4 border-t border-dashed py-3.5 text-[14.5px]"
                    >
                      <dt className="mono text-fine pt-1 text-[11.5px] uppercase">{row.label}</dt>
                      <dd
                        lang={row.label === t("detail.focus") ? lang : undefined}
                        className="text-soft m-0 min-w-0"
                      >
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </aside>
            </div>

            {/* Metric widgets */}
            <ul
              lang={lang}
              className="m-0 mt-10 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-3 sm:gap-4"
            >
              {copy.metrics.map((m, i) => (
                <li key={i} className="bg-raised rounded-[18px] p-5 sm:p-6">
                  <div className="mb-4 flex items-center gap-2" aria-hidden="true">
                    <span className="bg-accent h-[3px] w-6 rounded-full" />
                    <span className="mono text-fine text-[11px]">0{i + 1}</span>
                  </div>
                  <div className="font-display text-[34px] leading-none font-extrabold">{m.value}</div>
                  <p className="text-muted mt-2 mb-0 text-[14.5px]">{m.label}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Story ---------- */}
        <div className="container-x grid gap-10 pb-6 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
          <nav aria-label={t("detail.toc")} className="hidden lg:block">
            <div className="sticky top-8">
              <p className="mono text-fine m-0 mb-4 text-[11.5px] uppercase">{t("detail.toc")}</p>
              <ol className="border-line m-0 list-none border-l p-0">
                {sections.map((s, i) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="text-muted hover:text-ink hover:border-accent -ml-px flex gap-3 border-l-2 border-transparent py-2 pl-4 text-[14.5px] no-underline"
                    >
                      <span className="mono text-accent text-[12px] leading-[22px]">{pad2(i + 1)}</span>
                      {s.label}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <article lang={lang} className="max-w-[760px] min-w-0">
            <StoryBlock id="challenge" n={1} label={t("detail.challenge")} title={copy.challenge.title}>
              <Paragraphs items={copy.challenge.paragraphs} />
              {copy.shift && (
                <figure className="mt-8 mb-0 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:items-stretch">
                  <figcaption className="mono text-fine text-[11.5px] uppercase sm:col-span-3">
                    {t("detail.shiftLabel")}
                  </figcaption>
                  <div className="border-line rounded-[16px] border border-dashed p-5">
                    <p className="mono text-fine m-0 mb-2 text-[11px] uppercase">{t("detail.before")}</p>
                    <p className="text-muted m-0 text-[19px] font-semibold line-through decoration-[#f08a3c]/60">
                      {copy.shift.before}
                    </p>
                  </div>
                  <div className="text-accent grid place-items-center" aria-hidden="true">
                    <Arrow className="rotate-90 sm:rotate-0" />
                  </div>
                  <div className="bg-accent text-on-accent rounded-[16px] p-5">
                    <p className="mono m-0 mb-2 text-[11px] uppercase opacity-70">{t("detail.after")}</p>
                    <p className="m-0 text-[19px] font-bold">{copy.shift.after}</p>
                  </div>
                </figure>
              )}
            </StoryBlock>

            <StoryBlock id="solution" n={2} label={t("detail.solution")} title={copy.solution.title}>
              <Paragraphs items={copy.solution.paragraphs} />
              {copy.solution.steps && (
                <div className="bg-raised mt-8 rounded-[20px] p-6 sm:p-7">
                  <p className="mono text-fine m-0 mb-5 text-[11.5px] uppercase">{t("detail.flow")}</p>
                  <ol className="m-0 list-none p-0">
                    {copy.solution.steps.map((step, i, all) => (
                      <li key={step} className="relative flex gap-4 pb-5 last:pb-0">
                        {i < all.length - 1 && (
                          <span
                            aria-hidden="true"
                            className="bg-line absolute top-7 bottom-0 left-[13px] w-px"
                          />
                        )}
                        <span
                          className={`mono relative grid size-7 shrink-0 place-items-center rounded-full text-[11px] font-bold ${
                            i === all.length - 1
                              ? "bg-wa text-on-wa"
                              : "border-accent text-accent bg-page border"
                          }`}
                        >
                          {i + 1}
                        </span>
                        <span className="text-soft pt-0.5 text-[16.5px]">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </StoryBlock>

            <StoryBlock id="results" n={3} label={t("detail.results")} title={copy.results.title}>
              {copy.results.timeline && (
                <div className="mb-8">
                  <p className="mono text-fine m-0 mb-5 text-[11.5px] uppercase">{t("detail.timeline")}</p>
                  <ol className="m-0 list-none p-0">
                    {copy.results.timeline.map((ev, i, all) => (
                      <li
                        key={ev.when}
                        className="grid grid-cols-[minmax(0,92px)_minmax(0,1fr)] gap-4 sm:grid-cols-[minmax(0,140px)_minmax(0,1fr)]"
                      >
                        <span
                          className={`mono pt-0.5 text-[12px] uppercase ${i === all.length - 1 ? "text-accent font-bold" : "text-fine"}`}
                        >
                          {ev.when}
                        </span>
                        <span
                          className={`border-line relative border-l pb-6 pl-5 text-[16.5px] ${i === all.length - 1 ? "text-ink font-semibold" : "text-soft"}`}
                        >
                          <span
                            aria-hidden="true"
                            className={`absolute top-2 -left-[5px] size-[9px] rounded-full ${i === all.length - 1 ? "bg-accent" : "bg-line border-fine border"}`}
                          />
                          {ev.text}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
              <Paragraphs items={copy.results.paragraphs} />
              {copy.extra && (
                <div className="border-accent mt-8 border-l-2 pl-6">
                  <h3 className="mt-0 mb-3 text-[20px] font-semibold">{copy.extra.title}</h3>
                  <Paragraphs items={copy.extra.paragraphs} />
                </div>
              )}
            </StoryBlock>

            <StoryBlock id="voice" n={4} label={t("detail.voice")}>
              <figure className="bg-chat m-0 overflow-hidden rounded-[22px]">
                <div className="flex items-center gap-3 border-b border-[#22303A] px-5 py-3.5">
                  <span
                    aria-hidden="true"
                    className="bg-accent text-on-accent font-display grid size-9 place-items-center rounded-full text-[15px] font-extrabold"
                  >
                    {name.charAt(0)}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-[15px] font-semibold">{t("detail.quoteBy", { name })}</div>
                    <div className="text-slate text-[12px]">
                      {t("detail.quoteStatus", { city: copy.city })}
                    </div>
                  </div>
                </div>
                <div className="px-4 py-6 sm:px-6 sm:py-8">
                  <blockquote className="bg-bubble m-0 max-w-[92%] rounded-[4px_18px_18px_18px] px-5 py-4 text-[17px] leading-relaxed sm:text-[18px]">
                    <p className="m-0">“{copy.quote}”</p>
                    <div aria-hidden="true" className="text-slate mt-2 text-right text-[11px]">
                      ✓✓
                    </div>
                  </blockquote>
                </div>
                <figcaption className="sr-only">{t("detail.quoteBy", { name })}</figcaption>
              </figure>
            </StoryBlock>
          </article>
        </div>

        {/* ---------- Takeaway ---------- */}
        <section className="container-x pt-4 pb-14 sm:pb-20">
          <div className="bg-cream text-cream-ink relative overflow-hidden rounded-[26px] px-7 py-10 sm:px-14 sm:py-16">
            <span
              aria-hidden="true"
              className="font-display text-accent/25 pointer-events-none absolute -top-8 right-6 text-[200px] leading-none font-extrabold select-none sm:text-[260px]"
            >
              ”
            </span>
            <p className="mono text-accent-dark relative m-0 mb-5 text-[12px] font-semibold uppercase">
              {t("detail.takeaway")}
            </p>
            <p
              lang={lang}
              className="font-display relative m-0 max-w-[920px] text-[26px] leading-[1.15] font-extrabold sm:text-[40px]"
            >
              {copy.takeaway}
            </p>
          </div>
          <p className="text-fine mt-5 mb-0 max-w-[760px] text-[13px]">{t("disclaimer")}</p>
        </section>

        {/* ---------- Next case ---------- */}
        <section className="container-x pb-12 sm:pb-16">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href={`/case-studies/${next.meta.slug}`}
              className="group border-line hover:border-accent text-ink hover:text-ink flex min-w-0 flex-[1_1_420px] items-center justify-between gap-6 rounded-[20px] border p-6 no-underline transition-colors"
            >
              <span className="min-w-0">
                <span className="mono text-fine block text-[11.5px] uppercase">{t("detail.nextCase")}</span>
                <span className="font-display mt-1.5 block text-[22px] font-extrabold">
                  {displayName(next, anon)}
                </span>
                <span lang={next.copyLocale} className="text-muted mt-1 block text-[15px]">
                  <b className="text-accent">{next.copy.stat.value}</b> {next.copy.stat.label}
                </span>
              </span>
              <span className="border-line group-hover:bg-accent group-hover:border-accent group-hover:text-on-accent text-accent grid size-11 shrink-0 place-items-center rounded-full border transition-colors">
                <Arrow />
              </span>
            </Link>
            <Link
              href="/case-studies"
              className="text-ink hover:text-accent-hover px-2 font-bold no-underline"
            >
              {t("detail.allCases")}
            </Link>
          </div>
        </section>

        <CaseCta />
      </main>
      <Footer variant="cases" />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: copy.headline,
          description: copy.hook,
          inLanguage: lang,
          datePublished: meta.published,
          url: localizedUrl(locale, `/case-studies/${slug}`),
          image: `${localizedUrl(locale, `/case-studies/${slug}`)}/opengraph-image`,
          author: { "@type": "Organization", name: "Car Bot", url: SITE_URL },
          publisher: { "@type": "Organization", name: "Car Bot", logo: `${SITE_URL}/icon.svg` },
          about: meta.anonymous
            ? undefined
            : {
                "@type": "AutoDealer",
                name: meta.name,
                address: {
                  "@type": "PostalAddress",
                  addressLocality: copy.city,
                  addressCountry: meta.country,
                },
              },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Car Bot", item: localizedUrl(locale, "/") },
            {
              "@type": "ListItem",
              position: 2,
              name: t("home.eyebrow"),
              item: localizedUrl(locale, "/case-studies"),
            },
            { "@type": "ListItem", position: 3, name, item: localizedUrl(locale, `/case-studies/${slug}`) },
          ],
        }}
      />
    </>
  );
}

function StoryBlock({
  id,
  n,
  label,
  title,
  children,
}: {
  id: string;
  n: number;
  label: string;
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-h`}
      className="border-line-soft border-t py-10 first:border-t-0 sm:py-14"
    >
      <div className="mb-5 flex items-center gap-3">
        <Bracket className="text-accent font-semibold">{pad2(n)}</Bracket>
        <span className="mono text-fine text-[12px] uppercase">{label}</span>
        <span aria-hidden="true" className="bg-line-soft h-px flex-1" />
      </div>
      {title ? (
        <h2
          id={`${id}-h`}
          className="font-display mt-0 mb-6 text-[26px] leading-[1.15] font-extrabold sm:text-[34px]"
        >
          {title}
        </h2>
      ) : (
        <h2 id={`${id}-h`} className="sr-only">
          {label}
        </h2>
      )}
      {children}
    </section>
  );
}

function Paragraphs({ items }: { items: string[] }) {
  return (
    <>
      {items.map((p) => (
        <p key={p.slice(0, 40)} className="text-soft mt-0 mb-4 text-[17.5px] leading-[1.7] last:mb-0">
          {p}
        </p>
      ))}
    </>
  );
}
