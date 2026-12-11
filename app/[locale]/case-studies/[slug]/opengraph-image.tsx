import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { LOCALES, type Locale } from "@/i18n/config";
import { CASE_STUDY_SLUGS, displayName, getCaseStudy } from "@/content/case-studies";
import { OG_SIZE, renderOg } from "@/lib/og";

export const alt = "Car Bot case study";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => CASE_STUDY_SLUGS.map((slug) => ({ locale, slug })));
}

export default async function Image({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params;
  const found = getCaseStudy(locale, slug);
  if (!found) notFound();
  const t = await getTranslations({ locale, namespace: "caseStudies" });
  const { study } = found;
  const name = displayName(study, (city) => t("anonymousName", { city }));
  return renderOg({
    locale,
    title: `${study.copy.stat.value} ${study.copy.stat.label}`,
    sub: t("meta.detailOgSub", { name }),
  });
}
