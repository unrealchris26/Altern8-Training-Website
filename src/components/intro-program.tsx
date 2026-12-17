import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { InlineVideo, IntroVideo } from "./intro-video";

const EYEBROW = "font-sans font-xwide text-[11px] font-semibold tracking-[0.24em] text-volt";

const PRICE_POINTS = [
  "Free consultation",
  "Learn the basic exercises",
  "Unlimited sessions",
  "8 nutrition lessons",
  "Extra core focus",
  "Trainer support anytime",
  "Progress review at the end",
];

// "What's included" checklist, in reading order: left column top to bottom
// on phones, then row by row in two columns.
const INCLUDED = [
  "One-on-one start with a coach",
  "Small group training, indoor and at the park",
  "Core strength with our own techniques",
  "Workouts modified for injuries",
  "Nutrition guidance for busy lives",
  "Round-the-clock support",
  "A community on the same journey",
  "Workshops and VIP member perks",
];

// Member video testimonials (video1-1.mp4 and video2-1.mp4 from the live
// intro-offer page, as 720p web copies). Quotes are what each member says in
// their clip, word for word. Add a name once the member has OK'd it.
const TESTIMONIALS = [
  {
    src: "/videos/intro-testimonial-1.mp4",
    poster: "/images/intro-testimonial-1-poster.jpg",
    duration: "0:07",
    quote:
      "I came in with the intention to lose weight and in those six months I’ve lost about 10 kilos ahead of target.",
  },
  {
    src: "/videos/intro-testimonial-2.mp4",
    poster: "/images/intro-testimonial-2-poster.jpg",
    duration: "0:14",
    quote:
      "I like how it’s changed the way that I think about fitness training. I have always been focused very much on weight loss and it’s sort of changed my focus to thinking more about I guess the shape of my body and strength.",
  },
];

const PASS_CHIPS = ["4 weeks", "Coached from day one", "Indoor + outdoor"];

const QUESTIONS = [
  {
    q: "I haven’t trained in years. Is this for me?",
    a: "Yes. You start one-on-one with a coach and every workout is adjusted to your experience and ability.",
  },
  {
    q: "I have an injury. Can I still join?",
    a: "Yes. Workouts are modified around injuries, and your coach checks in on them at your free consultation.",
  },
  {
    q: "What happens first?",
    a: "You book a free 10–15 minute phone call. If it’s a good fit, we organise your free consultation and get you started.",
  },
];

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
            Start one-on-one with a coach, at your own pace. Then train in small groups that get
            stronger, look healthier and feel happier together.
          </p>
        </div>
      </section>

      <section className="px-[max(5vw,20px)] pb-24 max-sm:pb-16">
        <div className="mx-auto flex max-w-[1216px] flex-col gap-[88px]">
          {/* Kieren's walk-through video and the price card, side by side.
              They stack on phones, card first. */}
          <div className="flex flex-wrap items-center justify-center gap-6">
            <IntroVideo
              tag="Only 3 spots available per week"
              className="w-[min(100%,300px)] flex-none lg:w-[340px]"
            />
            {/* Price card. On phones it comes first, above the video. */}
            <div className="w-full max-w-[440px] min-w-0 flex-[1_1_360px] max-[760px]:-order-1">
              <aside
                aria-label="Intro offer"
                className="relative flex flex-col gap-6 rounded-[28px] border border-[#2A2A2A] bg-[#161616] p-8"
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
                  Claim your spot
                  <span className="sr-only"> (opens in a new tab)</span>
                  <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 ease-[ease] group-hover:translate-x-1 motion-reduce:transition-none">
                    <path d="M4 12h16M14 6l6 6-6 6" />
                  </svg>
                </a>
                <a
                  href={site.chatWithTeamHref}
                  className="text-center font-sans font-xwide text-[12px] font-semibold tracking-[0.2em] text-[#F5F3EE] transition-colors duration-200 hover:text-[#FFE066]"
                >
                  BOOK A CHAT WITH OUR TEAM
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
        </div>
      </section>

      {/* Member testimonials: two short video clips with what they say. */}
      <section
        aria-labelledby="testimonials-title"
        className="px-[max(5vw,20px)] pb-24 max-sm:pb-16"
      >
        <div className="mx-auto flex max-w-[1216px] flex-col gap-10">
          <div className="flex flex-col items-center gap-3.5 text-center">
            <span className={EYEBROW}>FROM OUR MEMBERS</span>
            <h2
              id="testimonials-title"
              className="m-0 font-sans text-[clamp(34px,4vw,52px)] font-extrabold leading-[1.02] tracking-[-0.04em] text-balance"
            >
              Real members. <span className="text-volt">Real results.</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-6 max-[760px]:grid-cols-1">
            {TESTIMONIALS.map((t, i) => (
              <figure
                key={t.src}
                className="m-0 flex min-w-0 flex-col gap-6 rounded-[28px] border border-[#2A2A2A] bg-[#161616] p-3 pb-7"
              >
                <InlineVideo
                  src={t.src}
                  poster={t.poster}
                  label={`Play member testimonial ${i + 1} (${t.duration})`}
                  caption="Member story"
                  duration={t.duration}
                  playPosition="top-[60%]"
                  className="rounded-[20px]"
                />
                <blockquote className="m-0 px-4 font-sans text-[clamp(18px,1.7vw,21px)] font-medium leading-[1.45] tracking-[-0.015em] text-[#F5F3EE]">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="flex items-center gap-2.5 px-4 text-[13px] text-[#8A877F]">
                  <span className="inline-flex gap-px text-volt" role="img" aria-label="5 stars">
                    {Array.from({ length: 5 }, (_, s) => (
                      <svg key={s} aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 17.3l6.2 3.7-1.6-7 5.4-4.7-7.2-.6L12 2 9.2 8.7l-7.2.6 5.4 4.7-1.6 7z" />
                      </svg>
                    ))}
                  </span>
                  Altern8 member
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* What's included: light band under the video and price card. */}
      <section
        aria-labelledby="included-title"
        className="bg-[#F3F1EC] px-[max(5vw,20px)] py-24 text-[#111111] max-sm:py-16"
      >
        <div className="mx-auto flex max-w-[1216px] flex-wrap items-start gap-x-20 gap-y-10">
          <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-5">
            <span className="font-sans font-xwide text-[11px] font-semibold tracking-[0.24em] text-[#111111]">
              WHAT&rsquo;S INCLUDED
            </span>
            <h2
              id="included-title"
              className="m-0 font-sans text-[clamp(40px,4.6vw,58px)] font-extrabold leading-[0.98] tracking-[-0.04em] text-balance"
            >
              Everything you need to start strong.
            </h2>
            <p className="m-0 max-w-[40ch] text-[16px] leading-[1.65] text-[#5F5C55]">
              One program, four weeks, one coach in your corner from the first session.
            </p>
          </div>
          <ul className="m-0 grid min-w-0 flex-[1.3_1_480px] list-none grid-cols-2 gap-x-6 p-0 max-[560px]:grid-cols-1">
            {INCLUDED.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3.5 border-b border-[#DCD8CE] py-4 font-sans text-[15px] font-semibold leading-[1.3] tracking-[-0.01em]"
              >
                <span className="inline-flex size-[22px] flex-none items-center justify-center rounded-full bg-[#111111]">
                  <svg aria-hidden width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#FBCE07" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Intro pass ticket + Good questions. */}
      <section
        aria-labelledby="pass-title"
        className="px-[max(5vw,20px)] pb-28 pt-24 max-sm:pb-20 max-sm:pt-16"
      >
        <div className="mx-auto flex max-w-[1216px] flex-col gap-24 max-sm:gap-16">
          {/* Ticket: dark stub left, yellow price right, joined by a dotted
              tear line. Stacks on phones, with the tear line across. */}
          <div className="mx-auto flex w-full max-w-[820px] overflow-hidden rounded-[28px] border border-[#2A2A2A] max-[720px]:flex-col">
            <div className="flex min-w-0 flex-[1.35_1_0%] flex-col gap-5 bg-[#1A1A1A] p-10 max-sm:p-7">
              <span className={EYEBROW}>YOUR INTRO PASS</span>
              <h2
                id="pass-title"
                className="m-0 font-sans text-[clamp(34px,4vw,44px)] font-extrabold leading-[1.02] tracking-[-0.04em] text-balance"
              >
                4-Week Intro Program
              </h2>
              <p className="m-0 max-w-[44ch] text-[15px] leading-[1.6] text-[#C9C6BF]">
                One-on-one start, small group training, nutrition guidance and support between
                sessions.
              </p>
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                {PASS_CHIPS.map((chip) => (
                  <li
                    key={chip}
                    className="rounded-full border border-[#333333] px-3 py-1.5 text-[12px] font-semibold text-[#E6E3DC]"
                  >
                    {chip}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex min-w-0 flex-[1_1_0%] flex-col justify-center gap-4 border-l-[3px] border-dotted border-[#111111] bg-volt p-10 text-[#111111] max-[720px]:border-l-0 max-[720px]:border-t-[3px] max-sm:p-7">
              <span className="text-[13px] font-semibold">One-off price</span>
              <span className="-mt-1 font-sans text-[72px] font-extrabold leading-none tracking-[-0.05em]">
                {site.offer.price}
              </span>
              <span className="flex items-center gap-2.5 text-[12px] font-bold">
                <span aria-hidden className="flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="size-2.5 rounded-[3px] bg-[#111111]" />
                  ))}
                </span>
                Only 3 spots per week
              </span>
              <a
                href={site.introProgram.getStartedHref}
                target="_blank"
                rel="noopener"
                className="group mt-1 flex h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#111111] text-[15px] font-bold text-volt transition-colors duration-200 hover:bg-[#222222]"
              >
                Claim your spot
                <span className="sr-only"> (opens in a new tab)</span>
                <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 ease-[ease] group-hover:translate-x-1 motion-reduce:transition-none">
                  <path d="M4 12h16M14 6l6 6-6 6" />
                </svg>
              </a>
              <span className="text-[12px] font-medium">Starts with a free 10–15 min phone call.</span>
            </div>
          </div>

          {/* Good questions */}
          <div className="flex flex-col gap-8">
            <h2 className="m-0 font-sans text-[clamp(32px,3.4vw,40px)] font-extrabold leading-[1.02] tracking-[-0.04em]">
              Good questions.
            </h2>
            <dl className="m-0 grid grid-cols-3 gap-x-10 gap-y-8 max-[900px]:grid-cols-1">
              {QUESTIONS.map(({ q, a }) => (
                <div key={q} className="flex flex-col gap-2.5 border-t border-[#2A2A2A] pt-6">
                  <dt className="font-sans text-[17px] font-extrabold leading-[1.2] tracking-[-0.02em] text-[#F5F3EE]">
                    {q}
                  </dt>
                  <dd className="m-0 text-[15px] leading-[1.6] text-[#A9A69F]">{a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
}
