"use client";

import Image from "next/image";
import { type PointerEvent, useCallback, useEffect, useRef, useState } from "react";
import { googleReviews, type GoogleReview } from "@/lib/reviews";

const N = googleReviews.length;
const CARD = 236; // card height
const GAP = 14;
const STEP = CARD + GAP; // one card up
const EVERY = 5000; // rest between glides
const EASE = "transform 0.9s cubic-bezier(.2,.7,.2,1)";
const DRAG_THRESHOLD = 40;

const STARS = [0, 1, 2, 3, 4];

// Google's letter-avatar colours, for a reviewer without a photo.
const AVATAR_COLOURS = ["#1A73E8", "#E8710A", "#188038", "#A142F4", "#D93025", "#12B5CB"];
function avatarColour(name: string) {
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return AVATAR_COLOURS[h % AVATAR_COLOURS.length];
}

function ReviewCard({ review: r, copy = false }: { review: GoogleReview; copy?: boolean }) {
  return (
    <article
      aria-hidden={copy || undefined}
      className="box-border flex h-[236px] flex-none flex-col gap-2.5 rounded-[8px] border border-[#DADCE0] bg-white px-[22px] py-5 font-roboto">
      <div className="flex items-center gap-3">
        {r.photo ? (
          <Image
            src={r.photo}
            alt={r.name}
            width={40}
            height={40}
            loading="lazy"
            draggable={false}
            className="block size-10 flex-none rounded-full object-cover"
          />
        ) : (
          <span
            aria-hidden
            className="grid size-10 flex-none place-items-center rounded-full text-[18px] font-medium text-white"
            style={{ backgroundColor: avatarColour(r.name) }}
          >
            {r.name.charAt(0).toUpperCase()}
          </span>
        )}
        <div className="flex min-w-0 flex-col gap-0.5">
          <span className="text-[15px] font-medium text-[#202124]">{r.name}</span>
          <span className="text-[12px] text-[#70757A]">Google review</span>
        </div>
      </div>
      <div role="img" aria-label="5 out of 5 stars" className="flex gap-px">
        {STARS.map((i) => (
          <svg key={i} aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="#FBBC04">
            <path d="M12 17.3l6.2 3.7-1.6-7 5.4-4.7-7.2-.6L12 2 9.2 8.7l-7.2.6 5.4 4.7-1.6 7z" />
          </svg>
        ))}
      </div>
      {/* 6 lines is what fits the fixed card height; longer text ends in "…". */}
      <p className="m-0 line-clamp-6 shrink-0 text-[14px] leading-5 text-[#3C4043]">{r.text}</p>
    </article>
  );
}

const NAV =
  "inline-flex size-11 items-center justify-center rounded-full border border-[#3A3A3A] bg-[#1A1A1A] p-0 text-[#F5F3EE] transition-colors duration-200 hover:border-volt hover:bg-volt hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-volt";

/*
  Google reviews ticker. Every 5 s the list glides up one card, then rests.
  The list is rendered twice (second copy aria-hidden) so it loops without
  a seam: after passing the last real card it jumps back one full set,
  which looks identical.

  Pauses while the mouse is over it, while focus is on its arrows, while
  the browser tab is hidden, and never moves on its own for people who
  prefer reduced motion. A mouse drag of 40px or more moves one card either
  way. Touch is left alone so the page still scrolls; the arrows cover it.
*/
export function ReviewsTicker() {
  const trackRef = useRef<HTMLDivElement>(null);
  const r = useRef(0); // index of the card at the top (0 … 2N-1)
  const hovering = useRef(false);
  const focused = useRef(false);
  const dragging = useRef(false);
  const startY = useRef(0);
  const drag = useRef(0);
  const snapTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const autoTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const autoTick = useRef<() => void>(() => {});
  const [status, setStatus] = useState(`Review 1 of ${N} · hover to pause`);

  const paint = useCallback((animate: boolean) => {
    const track = trackRef.current;
    if (!track) return;
    track.style.transition = animate ? EASE : "none";
    track.style.transform = `translateY(${-(r.current * STEP) + drag.current}px)`;
    setStatus(
      hovering.current || focused.current || dragging.current
        ? "Paused · drag or use the arrows"
        : `Review ${(r.current % N) + 1} of ${N} · hover to pause`,
    );
  }, []);

  // The next automatic glide comes a full rest after the last move of any
  // kind, so a glide never lands right after someone clicks or drags.
  const restartAuto = useCallback(() => {
    clearTimeout(autoTimer.current);
    autoTimer.current = setTimeout(() => autoTick.current(), EVERY);
  }, []);

  const step = useCallback(
    (d: 1 | -1) => {
      restartAuto();
      clearTimeout(snapTimer.current);
      // Still showing the duplicate set: move to the identical real card first.
      if (r.current >= N) {
        r.current -= N;
        paint(false);
      }
      if (d < 0 && r.current === 0) {
        // Jump to the duplicate of the first card, then glide back one.
        r.current = N;
        paint(false);
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            r.current = N - 1;
            paint(true);
          }),
        );
        return;
      }
      r.current += d;
      paint(true);
      if (r.current >= N) {
        snapTimer.current = setTimeout(() => {
          r.current -= N;
          paint(false);
        }, 950);
      }
    },
    [paint, restartAuto],
  );

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    autoTick.current = () => {
      if (reduce.matches || hovering.current || focused.current || dragging.current || document.hidden) {
        restartAuto();
      } else {
        step(1);
      }
    };
    restartAuto();
    return () => {
      clearTimeout(autoTimer.current);
      clearTimeout(snapTimer.current);
    };
  }, [step, restartAuto]);

  const endDrag = () => {
    if (!dragging.current) return;
    const d = drag.current;
    dragging.current = false;
    drag.current = 0;
    if (d < -DRAG_THRESHOLD) step(1);
    else if (d > DRAG_THRESHOLD) step(-1);
    else paint(true);
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    dragging.current = true;
    startY.current = e.clientY;
    drag.current = 0;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {}
    paint(false);
  };

  return (
    <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-3.5">
      <div
        role="region"
        aria-label="Google reviews, scrolling. Hover to pause, drag to browse."
        className="h-[790px] cursor-grab touch-pan-y select-none overflow-hidden rounded-[12px] active:cursor-grabbing"
        onPointerEnter={(e) => {
          if (e.pointerType === "touch") return;
          hovering.current = true;
          paint(false);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "touch") return;
          hovering.current = false;
          dragging.current = false;
          drag.current = 0;
          paint(true);
          restartAuto();
        }}
        onPointerDown={onPointerDown}
        onPointerMove={(e) => {
          if (!dragging.current) return;
          drag.current = e.clientY - startY.current;
          paint(false);
        }}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div ref={trackRef} className="flex flex-col gap-3.5 will-change-transform">
          {googleReviews.map((rv) => (
            <ReviewCard key={rv.name} review={rv} />
          ))}
          {/* Second copy for the seamless loop; hidden from screen readers. */}
          {googleReviews.map((rv) => (
            <ReviewCard key={`copy-${rv.name}`} review={rv} copy />
          ))}
        </div>
      </div>
      <div
        className="flex items-center justify-between gap-3"
        onFocus={(e) => {
          // Keyboard focus on the arrows pauses it; a mouse click doesn't.
          if (!(e.target as HTMLElement).matches(":focus-visible")) return;
          focused.current = true;
          paint(false);
        }}
        onBlur={(e) => {
          if (e.currentTarget.contains(e.relatedTarget as Node | null)) return;
          focused.current = false;
          paint(false);
        }}
      >
        <span className="text-[13px] text-[#8A877F]">{status}</span>
        <div className="flex gap-2.5">
          <button type="button" aria-label="Previous review" onClick={() => step(-1)} className={NAV}>
            <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 19V5M6 11l6-6 6 6" />
            </svg>
          </button>
          <button type="button" aria-label="Next review" onClick={() => step(1)} className={NAV}>
            <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M6 13l6 6 6-6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
