import Image from "next/image";
import { site } from "@/lib/site";
import { googleReviews, type GoogleReview } from "@/lib/reviews";
import { ReviewsCarousel } from "./reviews-carousel";
import { ReviewText } from "./review-text";

const STARS = [0, 1, 2, 3, 4];

// Google's letter-avatar colours, picked from the name so each reviewer
// always gets the same one.
const AVATAR_COLOURS = ["#1A73E8", "#E8710A", "#188038", "#A142F4", "#D93025", "#12B5CB"];
function avatarColour(name: string) {
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return AVATAR_COLOURS[h % AVATAR_COLOURS.length];
}

function ReviewCard({ review: r }: { review: GoogleReview }) {
  return (
    <article className="flex w-full min-w-0 flex-col gap-3 rounded-lg border border-[#DADCE0] bg-white px-5 pb-[22px] pt-5 font-roboto">
      <div className="flex items-center gap-3">
        {r.photo ? (
          <span className="relative size-10 flex-none overflow-hidden rounded-full">
            <Image src={r.photo} alt={r.name} fill sizes="40px" className="object-cover" />
          </span>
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
      <ReviewText text={r.text} />
    </article>
  );
}

export function MemberStories() {
  return (
    <section
      aria-labelledby="member-stories-title"
      className="bg-[#111111] px-[max(5vw,20px)] py-[72px] max-sm:py-14 font-inter leading-[normal] text-[#F5F3EE]"
    >
      <div className="mx-auto flex max-w-[1216px] flex-col gap-14">
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-8">
          <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-5 max-sm:items-center max-sm:text-center">
            <div className="flex items-center gap-3">
              <div className="flex size-8 items-center justify-center rounded-full bg-[#3A3205]">
                <svg
                  aria-hidden
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FBCE07"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 15a2 2 0 0 1-2 2H8l-4 4V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z" />
                </svg>
              </div>
              <div className="text-[15px] text-[#C9C6BF]">Member stories</div>
            </div>
            <h2
              id="member-stories-title"
              className="font-sans text-[64px] font-extrabold leading-none tracking-[-0.035em] max-sm:text-[44px] max-sm:text-balance"
            >
              Busy lives. <span className="text-volt">Still showing up.</span>
            </h2>
          </div>

          <div className="flex min-w-0 flex-[0_1_300px] flex-col gap-2.5 max-sm:items-center max-sm:text-center">
            <div className="flex items-center gap-3">
              <span className="font-sans text-[40px] font-extrabold tracking-[-0.03em]">
                {site.reviews.rating}
              </span>
              <span
                className="inline-flex gap-1"
                role="img"
                aria-label={`Rated ${site.reviews.rating} out of 5`}
              >
                {STARS.map((i) => (
                  <svg key={i} aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="#FBCE07">
                    <path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z" />
                  </svg>
                ))}
              </span>
            </div>
            <div className="text-[15px] text-[#C9C6BF]">
              from {site.reviews.count} Google reviews
            </div>
            <a
              href={site.reviews.readMoreHref}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start max-sm:self-center text-[15px] font-semibold text-volt underline transition-colors duration-200 hover:text-[#FFE066]"
            >
              Read more reviews
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>

        <ReviewsCarousel label="Google reviews">
          {googleReviews.map((r) => (
            <ReviewCard key={r.name} review={r} />
          ))}
        </ReviewsCarousel>
      </div>
    </section>
  );
}
