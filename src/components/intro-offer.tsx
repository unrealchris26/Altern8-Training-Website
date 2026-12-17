import { site } from "@/lib/site";
import { ClaimIntroButton } from "./pill-button";

const INCLUDED = [
  {
    title: "Unlimited small-group classes",
    body: "Come as often as your week allows.",
  },
  {
    title: "8 nutrition lessons",
    body: "Short lessons on eating for your goals.",
  },
  {
    title: "Indoor and outdoor sessions",
    body: "Train in the St Ives studio or at the park.",
  },
  {
    title: "A coach who knows your name",
    body: "Every class coached, every move adapted to you.",
  },
] as const;

export function IntroOffer() {
  return (
    <section
      aria-labelledby="intro-offer-title"
      className="bg-[#111111] px-[max(5vw,20px)] py-[72px] max-sm:py-14 font-inter leading-[normal]"
    >
      <div className="mx-auto flex max-w-[1216px] flex-wrap items-stretch gap-12 rounded-[36px] bg-volt p-5 text-[#111111] sm:p-[clamp(28px,5vw,64px)]">
        {/* Checklist. The price card wraps below it once both can't fit. */}
        <div className="flex min-w-0 flex-[999_1_520px] flex-col gap-10">
          <div className="flex flex-col gap-4 max-sm:text-center">
            <div className="font-sans font-xwide text-[13px] font-bold tracking-[0.16em]">
              THE INTRO OFFER
            </div>
            <h2
              id="intro-offer-title"
              className="font-sans text-[56px] font-extrabold leading-none tracking-[-0.035em] max-sm:text-[40px] max-sm:text-balance"
            >
              What&apos;s in your 4-week intro.
            </h2>
          </div>
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-x-8 gap-y-7">
            {INCLUDED.map((item) => (
              <li key={item.title} className="flex items-start gap-3.5">
                <span className="inline-flex size-8 flex-none items-center justify-center rounded-full bg-[#111111]">
                  <svg
                    aria-hidden
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#FBCE07"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
                <div className="flex flex-col gap-1">
                  <div className="font-sans text-[20px] font-bold tracking-[-0.01em]">
                    {item.title}
                  </div>
                  <div className="text-[15px] leading-[1.5] text-[#3B3404]">
                    {item.body}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Price card. On phones (< 640px) this card uses 16px and the yellow panel
            20px padding instead of the design's 40px/28px: at 375px wide that
            is the only way the full-width button keeps its arrow inside the
            pill. From 640px up the design values apply. */}
        <div className="flex min-w-0 flex-[1_1_360px] flex-col justify-between gap-8 rounded-[28px] bg-[#111111] p-4 text-[#F5F3EE] sm:p-10">
          <div className="flex flex-col gap-3">
            <div className="font-sans font-xwide text-[13px] font-bold tracking-[0.16em] text-volt">
              4-WEEK INTRO
            </div>
            <div className="flex flex-wrap items-baseline gap-x-2.5">
              <span className="font-sans text-[96px] font-extrabold leading-none tracking-[-0.03em] [font-variation-settings:'wdth'_80]">
                {site.offer.price}
              </span>
              <span className="whitespace-nowrap text-[16px] text-[#C9C6BF]">all in</span>
            </div>
            <p className="text-[16px] leading-[1.6] text-[#C9C6BF]">
              Under $50 a week for unlimited classes and nutrition coaching.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <ClaimIntroButton className="flex justify-between gap-3 pl-[22px] text-[16px] sm:whitespace-nowrap" />
            <a
              href={site.chatWithTeamHref}
              className="self-center text-[15px] font-medium text-[#F5F3EE] underline"
            >
              Not sure yet? Book a chat with our team
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
