"use client";

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Horizontal scroll-snap track. Works without JavaScript (swipe / scroll / tab through the cards);
 * the arrow buttons and the "01 / 06" counter are an enhancement.
 */
export function CaseCarousel({
  children,
  label,
  prevLabel,
  nextLabel,
}: {
  children: ReactNode;
  label: string;
  prevLabel: string;
  nextLabel: string;
}) {
  const track = useRef<HTMLUListElement>(null);
  const items = Children.toArray(children);
  const [index, setIndex] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const step = useCallback(() => {
    const el = track.current;
    const first = el?.children[0] as HTMLElement | undefined;
    if (!el || !first) return 0;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    return first.offsetWidth + gap;
  }, []);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const s = step();
    setIndex(s ? Math.min(items.length - 1, Math.round(el.scrollLeft / s)) : 0);
    setAtStart(el.scrollLeft < 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, [items.length, step]);

  useEffect(() => {
    update();
    const el = track.current;
    if (!el) return;
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const go = (dir: 1 | -1) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.current?.scrollBy({ left: dir * step(), behavior: reduce ? "auto" : "smooth" });
  };

  const btn =
    "border-line text-ink hover:border-accent hover:text-accent grid size-11 place-items-center rounded-full border bg-transparent transition-colors disabled:pointer-events-none disabled:opacity-35";

  return (
    <div>
      <ul
        ref={track}
        aria-label={label}
        className="no-scrollbar m-0 -mx-5 flex snap-x snap-mandatory scroll-px-5 list-none gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:scroll-px-0 sm:gap-5 sm:px-0"
      >
        {items.map((child, i) => (
          <li key={i} className="w-[82%] max-w-[340px] shrink-0 snap-start sm:w-[340px] sm:max-w-none">
            {child}
          </li>
        ))}
      </ul>
      <div className="mt-6 flex items-center justify-between gap-4">
        <div className="flex min-w-0 flex-1 items-center gap-3" aria-hidden="true">
          <span className="mono text-ink text-[13px]">
            {String(index + 1).padStart(2, "0")}
            <span className="text-fine"> / {String(items.length).padStart(2, "0")}</span>
          </span>
          <span className="bg-line relative h-px max-w-[220px] flex-1 overflow-hidden">
            <span
              className="bg-accent absolute inset-y-0 left-0 transition-[width] duration-300"
              style={{ width: `${((index + 1) / items.length) * 100}%` }}
            />
          </span>
        </div>
        <div className="flex gap-2.5">
          <button
            type="button"
            className={btn}
            onClick={() => go(-1)}
            disabled={atStart}
            aria-label={prevLabel}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              aria-hidden="true"
            >
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
          </button>
          <button
            type="button"
            className={cn(btn)}
            onClick={() => go(1)}
            disabled={atEnd}
            aria-label={nextLabel}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
