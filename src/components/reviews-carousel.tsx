"use client";

import { Children, type ReactNode, useCallback, useEffect, useId, useRef, useState } from "react";

function Arrow({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      aria-hidden
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={flip ? "-scale-x-100" : undefined}
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

const BUTTON =
  "pressable grid size-12 place-items-center rounded-full border border-[#2A2A2A] bg-[#1A1A1A] text-[#F5F3EE] enabled:hover:border-volt enabled:hover:text-volt disabled:cursor-default disabled:opacity-35";

/*
  Horizontal row of cards that moves sideways: swipe or trackpad-scroll it,
  or use the arrow buttons. Shows 1 card (with the next one peeking) on
  phones, 2 on tablets, 3 from 1024px. The arrows step one card at a time,
  disable at either end, and only appear when the cards don't all fit.
*/
export function ReviewsCarousel({ label, children }: { label: string; children: ReactNode }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const trackId = useId();
  const [edges, setEdges] = useState({ atStart: true, atEnd: true });

  const update = useCallback(() => {
    const t = trackRef.current;
    if (!t) return;
    const max = t.scrollWidth - t.clientWidth;
    setEdges({ atStart: t.scrollLeft <= 2, atEnd: t.scrollLeft >= max - 2 });
  }, []);

  useEffect(() => {
    const t = trackRef.current;
    if (!t) return;
    t.addEventListener("scroll", update, { passive: true });
    // Fires once on observe, then whenever the track's size changes.
    const ro = new ResizeObserver(update);
    ro.observe(t);
    return () => {
      t.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, [update]);

  const step = (dir: 1 | -1) => {
    const t = trackRef.current;
    if (!t) return;
    const card = t.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(t).columnGap) || 0;
    const distance = card ? card.getBoundingClientRect().width + gap : t.clientWidth;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    t.scrollBy({ left: dir * distance, behavior: reduce ? "auto" : "smooth" });
  };

  const scrollable = !(edges.atStart && edges.atEnd);

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <ul
        ref={trackRef}
        id={trackId}
        tabIndex={0}
        className="flex items-start snap-x snap-mandatory gap-6 overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {Children.map(children, (child) => (
          <li className="flex shrink-0 basis-[85%] snap-start md:basis-[calc((100%-24px)/2)] lg:basis-[calc((100%-48px)/3)]">
            {child}
          </li>
        ))}
      </ul>
      {scrollable && (
        <div className="mt-6 flex justify-end gap-3 max-sm:justify-center">
          <button
            type="button"
            aria-label="Previous reviews"
            aria-controls={trackId}
            disabled={edges.atStart}
            onClick={() => step(-1)}
            className={BUTTON}
          >
            <Arrow flip />
          </button>
          <button
            type="button"
            aria-label="Next reviews"
            aria-controls={trackId}
            disabled={edges.atEnd}
            onClick={() => step(1)}
            className={BUTTON}
          >
            <Arrow />
          </button>
        </div>
      )}
    </div>
  );
}
