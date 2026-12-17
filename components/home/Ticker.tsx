import { getTranslations } from "next-intl/server";

/** Illustrative marquee. The "Example activity" label must always stay visible: this is never live data. */
export async function Ticker() {
  const t = await getTranslations("home.ticker");
  const items = t.raw("items") as string[];
  const row = (hidden: boolean) =>
    items.map((item, i) => (
      <li
        key={`${hidden ? "b" : "a"}${i}`}
        aria-hidden={hidden || undefined}
        className="text-soft inline-flex items-center gap-2 px-7 text-[15px] whitespace-nowrap"
      >
        <span className="bg-wa size-2 rounded-full" aria-hidden="true" />
        {item}
      </li>
    ));
  return (
    <section
      aria-label={t("label")}
      data-testid="ticker"
      className="bg-ticker relative flex overflow-hidden border-y border-[#20262E]"
    >
      {/* A flex item, not an overlay, so a longer label (e.g. Macedonian) never covers the first item. */}
      <div className="bg-ticker text-accent relative z-[2] flex max-w-[50%] shrink-0 items-center px-4 text-xs leading-tight font-bold tracking-[.08em] uppercase shadow-[12px_0_16px_#0B0D10] sm:max-w-none">
        {t("label")}
      </div>
      <p className="sr-only">{t("srNote")}</p>
      <div className="min-w-0 flex-1 overflow-hidden">
        <ul className="marquee m-0 list-none py-4 pr-0 pl-0">
          {row(false)}
          {row(true)}
        </ul>
      </div>
    </section>
  );
}
