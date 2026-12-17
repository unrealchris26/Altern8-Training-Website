import Image from "next/image";
import { ClaimIntroButton } from "./pill-button";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"] as const;

// Three cards at ≥ ~1000px, two at tablet, one on phones.
const CARD_IMAGE_SIZES =
  "(min-width: 1060px) 370px, (min-width: 688px) calc(50vw - 60px), calc(100vw - 64px)";

function StepText({
  step,
  title,
  body,
}: {
  step: string;
  title: string;
  body: string;
}) {
  return (
    <div className="flex flex-col gap-3 px-5 pb-5 pt-7">
      <div className="font-sans font-xwide text-[13px] font-bold tracking-[0.16em] text-volt">
        {step}
      </div>
      <h3 className="font-sans text-[28px] font-bold tracking-[-0.02em] text-[#F5F3EE]">
        {title}
      </h3>
      <p className="text-[16px] leading-[1.6] text-[#A9A69F]">{body}</p>
    </div>
  );
}

const card =
  "flex min-w-0 flex-col rounded-[28px] border border-[#2A2A2A] bg-[#1A1A1A] p-3";

export function HowItWorks() {
  return (
    <section
      aria-labelledby="how-it-works-title"
      className="bg-[#111111] px-[max(5vw,20px)] py-[72px] max-sm:py-14 font-inter leading-[normal] text-[#F5F3EE]"
    >
      <div className="mx-auto flex max-w-[1216px] flex-col gap-16">
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-8">
          <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-5 max-sm:items-center max-sm:text-center">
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
                  <path d="M4 18h5v-5h5V8h6" />
                </svg>
              </div>
              <div className="text-[15px] text-[#C9C6BF]">How it works</div>
            </div>
            <h2
              id="how-it-works-title"
              className="font-sans text-[64px] font-extrabold leading-none tracking-[-0.035em] text-[#F5F3EE] max-sm:text-[44px] max-sm:text-balance"
            >
              Three steps to a <span className="text-volt">confident start.</span>
            </h2>
          </div>
          <div className="flex min-w-0 flex-[0_1_440px] flex-col gap-6 max-sm:items-center max-sm:text-center">
            <p className="text-[18px] leading-[1.6] text-[#C9C6BF]">
              New to training, or coming back after time off? You won&apos;t be
              thrown in the deep end, and it all fits around your week.
              Here&apos;s exactly what happens next.
            </p>
            <ClaimIntroButton className="inline-flex gap-4 self-start pl-7 text-[17px] max-sm:self-center" />
          </div>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-6">
          {/* Step 01: a booking mock-up in place of a photo */}
          <div className={card}>
            <div
              aria-hidden
              className="flex h-[280px] flex-col gap-4 rounded-[20px] bg-[#F4F1EA] p-6 text-[#111111]"
            >
              <div className="font-sans text-[17px] font-bold">
                Book a quick call
              </div>
              <div className="grid grid-cols-5 gap-2">
                {DAYS.map((d) => (
                  <div
                    key={d}
                    className={
                      d === "Wed"
                        ? "rounded-xl border border-[#111111] bg-[#111111] py-2.5 text-center text-[13px] font-semibold text-volt"
                        : "rounded-xl border border-[#E2DDD2] bg-white py-2.5 text-center text-[13px] font-semibold"
                    }
                  >
                    {d}
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between rounded-[14px] border border-[#E2DDD2] bg-white px-4 py-3.5 text-[14px] font-medium">
                  Morning call
                  <span className="text-[13px] text-[#6B675F]">Phone</span>
                </div>
                <div className="flex items-center justify-between rounded-[14px] border border-volt bg-volt px-4 py-3.5 text-[14px] font-semibold">
                  Evening call
                  <span className="inline-flex size-[22px] items-center justify-center rounded-full bg-[#111111]">
                    <svg
                      aria-hidden
                      width="12"
                      height="12"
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
                </div>
              </div>
            </div>
            <StepText
              step="STEP 01"
              title="Book a quick call"
              body="A short phone chat with one of our trainers, to see if our times and our vibe suit you."
            />
          </div>

          <div className={card}>
            <div className="relative h-[280px] overflow-hidden rounded-[20px]">
              <Image
                src="/images/coach-briefing.jpg"
                alt="Coach talking a new group through the session in the St Ives studio"
                fill
                sizes={CARD_IMAGE_SIZES}
                className="object-cover object-[center_30%]"
              />
            </div>
            <StepText
              step="STEP 02"
              title="Your free consultation"
              body="Sit down one-on-one with a trainer. We learn your goals and any old injuries, then pick two training days that fit your week, plus a backup day for when life gets busy."
            />
          </div>

          <div className={card}>
            <div className="relative h-[280px] overflow-hidden rounded-[20px]">
              <Image
                src="/images/studio-floor.jpg"
                alt="Members training on mats in the St Ives studio"
                fill
                sizes={CARD_IMAGE_SIZES}
                className="object-cover object-[center_60%]"
              />
            </div>
            <StepText
              step="STEP 03"
              title="One-on-one, then groups"
              body="For about 4 weeks you follow your own simpler program, coached one-on-one. When you're ready, you join our small groups, indoors at the studio or outdoors at the park."
            />
          </div>
        </div>
      </div>
    </section>
  );
}
