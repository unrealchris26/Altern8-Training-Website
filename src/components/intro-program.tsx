import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

const EYEBROW = "font-sans font-xwide text-[11px] font-semibold tracking-[0.24em] text-volt";
const H2 = "m-0 font-sans text-[clamp(30px,3.4vw,40px)] font-bold leading-[1.05] tracking-[-0.035em]";
const H3 = "m-0 font-sans font-semibold tracking-[-0.02em]";
const BODY = "m-0 text-[#9C998F]";

const TIMELINE = [
  {
    when: "BEFORE YOU START",
    title: "Free consultation",
    text: "We get to understand your needs and your plan.",
    filled: false,
  },
  {
    when: "WEEKS 1–4",
    title: "Learn, train, eat well",
    text: "Learn the basic exercises, join as many sessions as you want, and work through 8 nutrition lessons, with a trainer available for support.",
    filled: true,
  },
  {
    when: "AFTER WEEK 4",
    title: "Review together",
    text: "After the program, we review your progress together.",
    filled: false,
  },
];

const INCLUDED = [
  ["Free consultation", "A free consultation to understand your needs and your plan."],
  ["Learn the basics", "We’ll also teach you the basic exercises before your personalised workouts."],
  ["Unlimited sessions", "You can join as many sessions as you want."],
  ["8 nutrition lessons", "8 nutrition lessons to help you make better food choices for better results."],
  ["Core focus", "Extra focus on developing your core to be stronger than ever with our unique cues."],
  ["Trainer support", "You’ll have a trainer available anytime for support."],
  ["Progress review", "And after the program, we’ll review your progress together."],
];

const PRICE_POINTS = [
  "Free consultation",
  "Learn the basic exercises",
  "Unlimited sessions",
  "8 nutrition lessons",
  "Extra core focus",
  "Trainer support anytime",
  "Progress review at the end",
];

const STAR = "M12 17.3l6.2 3.7-1.6-7 5.4-4.7-7.2-.6L12 2 9.2 8.7l-7.2.6 5.4 4.7-1.6 7z";

export function IntroProgram() {
  return (
    <div className="bg-[#111111] font-inter leading-[normal] text-[#F5F3EE]">
      {/* Title */}
      <section className="px-[max(5vw,20px)] pb-16 pt-[104px]">
        <div className="mx-auto flex max-w-[1216px] flex-col items-center gap-[26px] text-center">
          <span className="font-sans font-xwide text-[11px] font-semibold tracking-[0.24em] text-[#8A877F]">
            <span className="text-volt">SERVICES</span> · ST IVES / NORTH SHORE
          </span>
          <h1 className="m-0 max-w-[12ch] font-sans text-[clamp(46px,7vw,100px)] font-bold leading-[0.94] tracking-[-0.055em]">
            Intro to Training <span className="text-volt">Program.</span>
          </h1>
          <p className="m-0 max-w-[46ch] text-[19px] leading-[1.65] text-[#9C998F]">
            Four weeks to get back into your fitness journey, with a coach keeping you accountable.
          </p>
        </div>
      </section>

      <section className="px-[max(5vw,20px)] pb-[136px]">
        <div className="mx-auto flex max-w-[1216px] flex-wrap items-start gap-x-20 gap-y-16">
          <div className="flex min-w-0 flex-[1.7_1_520px] flex-col gap-[88px]">
            {/* About */}
            <div className="flex flex-col gap-5">
              <span className={EYEBROW}>ABOUT THE PROGRAM</span>
              <p className="m-0 font-sans text-[clamp(22px,2.4vw,28px)] font-medium leading-[1.45] tracking-[-0.015em] text-[#F5F3EE]">
                Our Introductory Gym Training Program led by our experienced Gym Coach in St
                Ives/North Shore is all about getting back a seamless re-entry into your fitness
                journey.
              </p>
              <p className={`${BODY} text-[17px] leading-[1.75]`}>
                You&rsquo;ll experience not only faster progress but also the benefit of trainer
                accountability – a crucial aspect to stay motivated and on track.
              </p>
            </div>

            {/* Your 4 weeks */}
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-3.5">
                <span className={EYEBROW}>YOUR 4 WEEKS</span>
                <h2 className={H2}>
                  Start, train, <span className="text-volt">review.</span>
                </h2>
              </div>
              <ol>
                {TIMELINE.map((step, i) => {
                  const last = i === TIMELINE.length - 1;
                  return (
                    <li key={step.title} className="grid grid-cols-[28px_minmax(0,1fr)] gap-x-5">
                      <div aria-hidden className="flex flex-col items-center">
                        <span
                          className={[
                            "mt-1.5 size-[18px] flex-none rounded-full border-2 border-volt",
                            step.filled ? "bg-volt" : "bg-[#111111]",
                          ].join(" ")}
                        />
                        {!last && <span className="mt-1.5 w-0.5 flex-auto bg-[#2A2A2A]" />}
                      </div>
                      <div className={["flex flex-col gap-2", last ? "" : "pb-9"].join(" ")}>
                        <span className={EYEBROW}>{step.when}</span>
                        <h3 className={`${H3} text-[24px]`}>{step.title}</h3>
                        <p className={`${BODY} text-[16px] leading-[1.65]`}>{step.text}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* What's included */}
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-3.5">
                <span className={EYEBROW}>WHAT&rsquo;S INCLUDED</span>
                <h2 className={H2}>
                  Your guide to our <span className="text-volt">training program.</span>
                </h2>
              </div>
              <ul className="grid grid-cols-2 gap-x-10 border-b border-[#242424] max-[641px]:grid-cols-1">
                {INCLUDED.map(([title, text]) => (
                  <li key={title} className="flex min-w-0 flex-col gap-1.5 border-t border-[#242424] py-[22px]">
                    <h3 className={`${H3} text-[20px]`}>{title}</h3>
                    <p className={`${BODY} text-[15px] leading-[1.6]`}>{text}</p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Member quote */}
            <figure className="m-0 flex flex-col gap-6 rounded-[24px] border border-[#242424] bg-[#161616] p-10">
              <span className={EYEBROW}>FROM A MEMBER</span>
              <blockquote className="m-0 font-sans text-[clamp(22px,2.4vw,28px)] font-medium leading-[1.35] tracking-[-0.02em]">
                &ldquo;I joined Altern8 2 months ago thinking that I would try and fit in one session
                per week. … <span className="text-volt">I now attend 3-4 times per week.</span>&rdquo;
              </blockquote>
              <figcaption className="flex items-center gap-3.5">
                <Image
                  src="/images/review-rebecca-hill.jpg"
                  alt="Rebecca Hill"
                  width={160}
                  height={160}
                  sizes="44px"
                  className="block size-11 flex-none rounded-full object-cover"
                />
                <div className="flex flex-col gap-1">
                  <span className="text-[15px] font-semibold">Rebecca Hill</span>
                  <span className="flex items-center gap-2 text-[13px] text-[#8A877F]">
                    <span className="inline-flex gap-px" role="img" aria-label="5 stars">
                      {Array.from({ length: 5 }, (_, i) => (
                        <svg key={i} aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="#FBCE07">
                          <path d={STAR} />
                        </svg>
                      ))}
                    </span>
                    Google review
                  </span>
                </div>
              </figcaption>
            </figure>
          </div>

          {/* Price card. Sticky beside the left column on desktop; under
              980px it stops sticking and moves up under the title. */}
          <div className="min-w-0 flex-[1_1_340px] self-stretch max-[981px]:-order-1">
            <aside
              aria-label="Intro offer"
              className="sticky top-8 flex flex-col gap-6 rounded-[28px] border border-[#2A2A2A] bg-[#161616] p-8 max-[981px]:relative"
            >
              {/* The intro pass, tilted over the card's top-right corner. It
                  stays above the price row, so it never covers the text. */}
              <Image
                src="/images/intro-pass.png"
                alt="Altern8 4-Week Intro Pass: 4 weeks, unlimited sessions, all classes"
                width={980}
                height={620}
                loading="eager"
                sizes="150px"
                className="pointer-events-none absolute -top-6 right-[-16px] w-[150px] rotate-6 drop-shadow-[0_12px_24px_rgba(0,0,0,0.5)] max-sm:right-[-10px] max-sm:w-[clamp(100px,33vw,124px)]"
              />
              <div className="flex flex-col gap-2.5">
                <span className={EYEBROW}>INTRO OFFER</span>
                <div className="flex items-baseline gap-2.5">
                  <span className="font-sans text-[72px] font-bold leading-none tracking-[-0.05em]">$199</span>
                  <span className="text-[15px] text-[#9C998F]">for 4 weeks</span>
                </div>
              </div>
              <ul className="m-0 flex flex-col gap-3.5 border-y border-[#262626] py-[22px]">
                {PRICE_POINTS.map((point) => (
                  <li key={point} className="flex items-center gap-3 text-[15px] text-[#E6E3DC]">
                    <span className="inline-flex size-5 flex-none items-center justify-center rounded-full bg-volt">
                      <svg aria-hidden width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#111111" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <a
                href={site.introProgram.getStartedHref}
                target="_blank"
                rel="noopener"
                className="group flex h-14 items-center justify-center gap-3.5 rounded-full bg-volt text-[16px] font-semibold text-[#111111] transition-colors duration-300 ease-[ease] hover:bg-[#FFE066]"
              >
                Get started today
                <span className="sr-only"> (opens in a new tab)</span>
                <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 ease-[ease] group-hover:translate-x-1 motion-reduce:transition-none">
                  <path d="M4 12h16M14 6l6 6-6 6" />
                </svg>
              </a>
              <a
                href={site.chatWithKpHref}
                className="text-center font-sans font-xwide text-[12px] font-semibold tracking-[0.2em] text-[#F5F3EE] transition-colors duration-200 hover:text-[#FFE066]"
              >
                BOOK A CHAT WITH KP
              </a>
              <span className="text-center text-[13px] leading-[1.5] text-[#8A877F]">
                Not sure it&rsquo;s the right fit?{" "}
                <Link
                  href={site.quizHref}
                  className="text-[#E6E3DC] underline transition-colors duration-200 hover:text-[#FFE066]"
                >
                  Take the 1-minute quiz.
                </Link>
              </span>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
