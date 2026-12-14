import { site } from "@/lib/site";
import { ReviewsTicker } from "./reviews-ticker";
import { VideoCarousel } from "./video-carousel";

const STARS = [0, 1, 2, 3, 4];

/*
  Member stories: member video reviews (left) and a moving column of real
  Google reviews (right), with the Google rating bar under the videos.
  On narrow screens it stacks: heading, video, rating bar, reviews.
*/
export function MemberStories() {
  return (
    <section
      aria-labelledby="member-stories-title"
      className="bg-[#111111] px-[max(5vw,20px)] py-[72px] max-sm:py-14 font-inter leading-[normal] text-[#F5F3EE]"
    >
      <div className="mx-auto flex max-w-[1216px] flex-wrap items-start gap-x-10 gap-y-12">
        <div className="flex min-w-0 flex-[1.35_1_520px] flex-col gap-7">
          <div className="flex flex-col gap-5 max-sm:items-center max-sm:text-center">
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
              className="m-0 font-sans text-[clamp(42px,5vw,64px)] font-extrabold leading-none tracking-[-0.035em] max-sm:text-balance"
            >
              Busy lives. <span className="text-volt">Still showing up.</span>
            </h2>
          </div>

          <VideoCarousel />

          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-[20px] bg-volt px-6 py-5 text-[#111111]">
            <div className="flex flex-wrap items-center gap-3.5">
              <span className="font-sans text-[40px] font-extrabold leading-none tracking-[-0.03em]">
                {site.reviews.rating}
              </span>
              <span
                role="img"
                aria-label={`Rated ${site.reviews.rating} out of 5`}
                className="inline-flex gap-0.5"
              >
                {STARS.map((i) => (
                  <svg key={i} aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="#111111">
                    <path d="M12 17.3l6.2 3.7-1.6-7 5.4-4.7-7.2-.6L12 2 9.2 8.7l-7.2.6 5.4 4.7-1.6 7z" />
                  </svg>
                ))}
              </span>
              <span className="text-[15px] font-semibold">{site.reviews.count} Google reviews</span>
            </div>
            <a
              href={site.reviews.readMoreHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[15px] font-bold text-[#111111] underline"
            >
              Read them on Google
              <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17L17 7M8 7h9v9" />
              </svg>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>

        <ReviewsTicker />
      </div>
    </section>
  );
}
