import type { CSSProperties, ReactNode } from "react";

export type MarqueeItem = { key: string; content: ReactNode };

function Row({
  items,
  repeat = 1,
  hidden = false,
}: {
  items: readonly MarqueeItem[];
  repeat?: number;
  hidden?: boolean;
}) {
  // Repeats past the first pass are visual filler: hidden from screen readers.
  const passes = Array.from({ length: repeat }, (_, r) =>
    items.map((item) => ({ ...item, pass: r })),
  ).flat();
  return (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center"
    >
      {passes.map((item) => (
        <li
          key={`${item.key}-${item.pass}`}
          aria-hidden={(!hidden && item.pass > 0) || undefined}
          className="flex items-center"
        >
          <span className="font-xwide whitespace-nowrap px-6 text-[19px] font-extrabold uppercase leading-none tracking-[-0.01em] text-ink sm:px-8 lg:px-[30px] lg:text-[23px]">
            {item.content}
          </span>
          <span
            aria-hidden
            className="h-[18px] w-[14px] shrink-0 bg-ink [mask:url(/images/kettle-mark.png)_center/contain_no-repeat] lg:h-6 lg:w-[18px]"
          />
        </li>
      ))}
    </ul>
  );
}

/**
 * Yellow scrolling strip with kettlebell separators. The row is rendered
 * twice and the track slides by half its width, so the loop is seamless;
 * the second copy is hidden from screen readers. Motion stops under
 * prefers-reduced-motion (see .marquee-track in globals.css).
 */
export function Marquee({
  items,
  ariaLabel,
  reverse = false,
  pauseOnHover = false,
  duration,
  repeat = 1,
  children,
}: {
  items: readonly MarqueeItem[];
  /** Accessible name for the whole strip. */
  ariaLabel?: string;
  /** Scroll left-to-right instead of right-to-left. */
  reverse?: boolean;
  pauseOnHover?: boolean;
  /** Seconds per loop; defaults to the .marquee-track value (48s). */
  duration?: number;
  /** Times the items repeat within each loop copy. Raise it when one pass
      of the items is narrower than very wide screens, or a gap shows. */
  repeat?: number;
  /** Extra content inside the strip, e.g. screen-reader text. */
  children?: ReactNode;
}) {
  const trackStyle: CSSProperties | undefined =
    duration !== undefined ? { animationDuration: `${duration}s` } : undefined;
  return (
    <div
      className="relative z-10 overflow-hidden bg-volt"
      {...(ariaLabel && { role: "marquee", "aria-label": ariaLabel })}
    >
      {children}
      <div
        // Plain strings so Tailwind's class scanner sees every class.
        className={[
          "marquee-track flex w-max py-[13px] lg:py-[19px]",
          reverse && "marquee-reverse",
          pauseOnHover && "marquee-pausable",
        ]
          .filter(Boolean)
          .join(" ")}
        style={trackStyle}
      >
        <Row items={items} repeat={repeat} />
        <Row items={items} repeat={repeat} hidden />
      </div>
    </div>
  );
}
