"use client";

import { useEffect, useRef, useState } from "react";

// Review text shown as a fixed four-line preview, so every card is the same
// size. When the review is longer, "Read more" opens the whole of it in that
// card only. The full text is always in the page; the clamp only hides the
// overflow visually.
export function ReviewText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [clamped, setClamped] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || expanded) return;
    const measure = () => setClamped(el.scrollHeight > el.clientHeight + 1);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [expanded]);

  return (
    <div className="flex flex-col items-start">
      <p
        ref={ref}
        className={[
          "min-h-20 whitespace-pre-line text-[14px] leading-5 text-[#3C4043]",
          !expanded && "line-clamp-4",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {text}
      </p>
      {/* Fixed-height row so cards with and without the link match. */}
      <div className="flex h-8 items-end">
        {(clamped || expanded) && (
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded((v) => !v)}
            className="-mx-1.5 -mb-1 rounded px-1.5 py-1 text-[14px] font-medium text-[#1A73E8] hover:underline focus-visible:outline-2 focus-visible:outline-[#1A73E8]"
          >
            {expanded ? "Show less" : "Read more"}
          </button>
        )}
      </div>
    </div>
  );
}
