import { site } from "@/lib/site";
import { Marquee, type MarqueeItem } from "./marquee";

const { rating, count } = site.reviews;

function Stars() {
  return (
    <span className="mx-[0.35em] inline-flex -translate-y-[0.04em] gap-[0.08em] align-middle">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} aria-hidden viewBox="0 0 24 24" className="size-[0.78em] fill-current">
          <path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z" />
        </svg>
      ))}
    </span>
  );
}

const ITEMS: MarqueeItem[] = [
  { key: "say", content: "WHAT OUR MEMBERS SAY" },
  {
    key: "rating",
    content: (
      <>
        {rating}
        <Stars />
        ON GOOGLE
      </>
    ),
  },
  { key: "testimonials", content: "TESTIMONIALS" },
  { key: "count", content: `${count} GOOGLE REVIEWS` },
  { key: "real", content: "REAL MEMBERS, REAL WORDS" },
];

/*
  Second yellow strip, above Member stories. Same look as the hero strip;
  scrolls the other way and pauses on hover.

  One pass of these items is about 2,120px at desktop size, narrower than
  a 2560px screen, so each loop copy holds two passes. The loop is then
  about 1.91x the hero's (2,221px), so the duration is 1.91 x 48s to keep
  both strips moving at the same speed on screen.
*/
export function ReviewsMarquee() {
  return (
    <Marquee
      items={ITEMS}
      ariaLabel={`What our members say: ${rating} stars from ${count} Google reviews`}
      reverse
      pauseOnHover
      repeat={2}
      duration={91.7}
    />
  );
}
