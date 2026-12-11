import { CountryBadge } from "./Bits";

type Item = {
  key: string;
  name: string;
  anonymous: boolean;
  city: string;
  country: string;
  countryName: string;
};

/**
 * "Tested with dealers in …": the dealers' names set as plain text badges with their city.
 * Deliberately no logos: we only show logos a dealer has sent us and agreed to (see README).
 * Anonymous dealers show only their city.
 */
export function TrustStrip({ label, items }: { label: string; items: Item[] }) {
  return (
    <div className="border-line-soft mt-12 border-t pt-8">
      <p className="mono text-fine m-0 mb-5 text-[12px] uppercase">{label}</p>
      <ul className="bg-line-soft border-line-soft m-0 grid list-none grid-cols-2 gap-px overflow-hidden rounded-[16px] border p-0 sm:grid-cols-3 lg:grid-cols-6">
        {items.map((it) => (
          <li key={it.key} className="bg-ticker flex min-w-0 flex-col gap-1.5 px-4 py-4">
            {!it.anonymous && (
              <span className="font-display text-ink text-[15.5px] leading-tight font-extrabold">
                {it.name}
              </span>
            )}
            <span className="text-muted flex items-center gap-2 text-[13px]">
              <CountryBadge code={it.country} label={it.countryName} />
              <span className="truncate">{it.city}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
