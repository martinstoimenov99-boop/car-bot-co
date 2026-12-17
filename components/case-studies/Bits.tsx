import type { ReactNode } from "react";
import { LOCALE_LABELS, type Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";

/** "[ CASE 01 ]" label: monospace, orange brackets. */
export function Bracket({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("mono inline-flex items-center gap-1.5 text-[12.5px] uppercase", className)}>
      <span aria-hidden="true" className="text-accent">
        [
      </span>
      {children}
      <span aria-hidden="true" className="text-accent">
        ]
      </span>
    </span>
  );
}

/** Two-letter country code in a small outlined box (no emoji flags: Windows shows letters anyway). */
export function CountryBadge({ code, label }: { code: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-2">
      <abbr
        title={label}
        className="mono border-accent/60 text-accent rounded-[6px] border px-1.5 py-px text-[11.5px] font-semibold no-underline"
      >
        {code}
      </abbr>
    </span>
  );
}

export function Chip({ children, tone = "dark" }: { children: ReactNode; tone?: "dark" | "cream" }) {
  return (
    <li
      className={cn(
        "rounded-pill border px-2.5 py-1 text-[12.5px] font-semibold whitespace-nowrap",
        tone === "dark" ? "border-line text-soft" : "border-cream-ink/20 text-cream-ink",
      )}
    >
      {children}
    </li>
  );
}

export function ChipList({ items, tone }: { items: string[]; tone?: "dark" | "cream" }) {
  return (
    <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
      {items.map((it) => (
        <Chip key={it} tone={tone}>
          {it}
        </Chip>
      ))}
    </ul>
  );
}

/** "German", "Dutch" … in the page language, from the runtime's ICU data. */
export function languageNames(codes: string[], locale: Locale) {
  const names = new Intl.DisplayNames([LOCALE_LABELS[locale].htmlLang], { type: "language" });
  return codes.map((c) => {
    const n = names.of(c) ?? c;
    // Macedonian writes language names in lowercase ("германски"), as the native review asked.
    if (locale === "mk") return n.toLocaleLowerCase("mk");
    return n.charAt(0).toLocaleUpperCase(LOCALE_LABELS[locale].htmlLang) + n.slice(1);
  });
}

export function Arrow({ className }: { className?: string }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
