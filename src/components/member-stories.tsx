import Image from "next/image";
import { site } from "@/lib/site";

// Real Google reviews. Keep them word for word.
const REVIEWS = [
  {
    name: "Rebecca Hill",
    photo: "/images/review-rebecca-hill.jpg",
    text: "I joined Altern8 2 months ago thinking that I would try and fit in one session per week. I love the flexibility of the classes and all the trainers are amazing. They are so encouraging and they keep me motivated. I now attend 3-4 times per week.",
  },
  {
    name: "Heather McEvoy",
    photo: "/images/review-heather-mcevoy.jpg",
    text: "I never thought I would be able to do this kind of workout due to age and injuries. But with the care, expertise, and attention to form, Kieren and all the team at Altern8 show, my health, strength and overall wellbeing is the best it has been in years! It's a great friendly gym community. Highly recommended!!",
  },
  {
    name: "Veenu Bharara",
    photo: "/images/review-veenu-bharara.jpg",
    text: "I was never a gym person till last year, never liked the closed feeling of it. When I got referred to Altern8 last year, I discovered a format which suits me and the community was the bonus. Thanks to Kieren and team for creating a supportive environment for everyone to achieve their goals.",
  },
] as const;

const STARS = [0, 1, 2, 3, 4];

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

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] items-stretch gap-6">
          {REVIEWS.map((r) => (
            <article
              key={r.name}
              className="flex min-w-0 flex-col gap-3 rounded-lg border border-[#DADCE0] bg-white px-5 pb-[22px] pt-5 font-roboto"
            >
              <div className="flex items-center gap-3">
                <span className="relative size-10 flex-none overflow-hidden rounded-full">
                  <Image src={r.photo} alt={r.name} fill sizes="40px" className="object-cover" />
                </span>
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
              <p className="text-[14px] leading-5 text-[#3C4043]">{r.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
