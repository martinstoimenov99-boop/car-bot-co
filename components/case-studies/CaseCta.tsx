import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Arrow } from "./Bits";

/** Closing band on the archive and on every case study: back to the free test on the homepage. */
export async function CaseCta() {
  const t = await getTranslations("caseStudies.detail");
  return (
    <section className="container-x pb-16 sm:pb-24">
      <div className="bg-accent text-on-accent relative overflow-hidden rounded-[26px] px-7 py-10 sm:px-12 sm:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 size-[320px] rounded-full border-[40px] border-black/[.06]"
        />
        <div className="relative flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-[640px] min-w-0">
            <h2 className="h2-sm mt-0 mb-3.5">{t("ctaTitle")}</h2>
            <p className="m-0 text-[18px] opacity-85">{t("ctaText")}</p>
          </div>
          <Link
            href={{ pathname: "/", hash: "try" }}
            className="btn bg-on-accent text-ink hover:text-ink px-7 py-[17px] text-[17px] hover:bg-black"
          >
            {t("ctaButton")}
            <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
