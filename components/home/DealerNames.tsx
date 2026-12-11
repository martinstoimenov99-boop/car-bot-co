import { getTranslations } from "next-intl/server";
import { DEALERS } from "@/content/dealers";
import { CASE_STUDIES } from "@/content/case-studies";

const caseNames = new Set(CASE_STUDIES.filter((c) => !c.anonymous).map((c) => c.name));

/**
 * Homepage: a quiet band of dealer names in two rows drifting in opposite directions.
 * Small type, muted colour, faded edges, pauses on hover. With reduced motion the rows
 * stop and wrap so every name stays readable. Screen readers get one plain list.
 */
export async function DealerMarquee() {
  const t = await getTranslations("caseStudies.network");
  const half = Math.ceil(DEALERS.length / 2);
  const rows = [DEALERS.slice(0, half), DEALERS.slice(half)];

  const row = (names: string[], hidden: boolean, key: string) =>
    names.map((n) => (
      <li
        key={`${key}${n}`}
        aria-hidden={hidden || undefined}
        className={`dealer-item flex items-center gap-5 pr-5 whitespace-nowrap ${hidden ? "dealer-dup" : ""}`}
      >
        <span>{n}</span>
        <span aria-hidden="true" className="bg-accent/50 size-[3px] rounded-full" />
      </li>
    ));

  return (
    <section
      aria-label={t("label")}
      data-testid="dealer-names"
      className="bg-page border-line-soft border-b py-6 sm:py-7"
    >
      <p className="mono text-fine m-0 mb-4 px-5 text-center text-[11px] uppercase sm:mb-5">{t("label")}</p>
      <div className="dealer-mask group flex flex-col gap-2.5 overflow-hidden">
        {rows.map((names, i) => (
          <ul
            key={i}
            className={`dealer-track text-fine font-display m-0 flex w-max list-none p-0 text-[12.5px] font-extrabold tracking-[.02em] group-hover:[animation-play-state:paused] sm:text-[13px] ${i ? "dealer-rev" : "dealer-fwd"}`}
          >
            {row(names, false, "a")}
            {row(names, true, "b")}
          </ul>
        ))}
      </div>
    </section>
  );
}

/**
 * /case-studies: all names set as one justified paragraph inside a framed block.
 * Dealers that also have a case study are a shade brighter. A slow light sweep moves
 * across the text (off with reduced motion).
 */
export async function DealerCloud() {
  const t = await getTranslations("caseStudies.network");
  return (
    <section aria-labelledby="network-title" className="container-x pb-16 sm:pb-24">
      <div className="corners border-line-soft relative overflow-hidden border px-6 py-9 sm:px-12 sm:py-12">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h2 id="network-title" className="mono text-accent m-0 text-[12px] font-semibold uppercase">
            {t("archiveTitle")}
          </h2>
          <p className="text-fine m-0 text-[13px]">{t("archiveNote")}</p>
        </div>
        <ul
          aria-label={t("label")}
          className="dealer-sweep font-display m-0 list-none p-0 text-center text-[13.5px] leading-[2.1] font-extrabold tracking-[.02em] sm:text-[15px]"
        >
          {DEALERS.map((n, i) => (
            <li key={n} className="inline">
              <span className={`whitespace-nowrap ${caseNames.has(n) ? "text-soft" : "text-fine"}`}>{n}</span>
              {i < DEALERS.length - 1 && (
                <span aria-hidden="true" className="text-accent/45 px-2.5 font-normal">
                  /
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
