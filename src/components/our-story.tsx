import Image from "next/image";
import Link from "next/link";
import { coaches } from "@/lib/coaches";
import { site } from "@/lib/site";

/*
  Stat cards. Edit the values here. The coach count comes from the Our Team
  page's coach list, and the Google rating and review count from
  site.reviews (lib/site.ts), so they stay in step with the rest of the site.
*/
const STATS = [
  { value: "2021", label: "Started in March 2021" },
  { value: "50+", label: "Members asked for sessions on day one" },
  { value: String(coaches.length), label: "Qualified coaches" },
  { value: site.reviews.rating, label: `From ${site.reviews.count} Google reviews` },
] as const;

const STEPS = [
  {
    when: "March 2021",
    title: "The gym closes",
    body: "KP was working part time at a gym in St Ives along with the Sydney Swans Academy. Due to COVID, the gym closed down.",
  },
  {
    when: "The next day",
    title: "50+ members reach out",
    body: "Over 50 members asked Kieren to run “bootcamp”-style sessions at a nearby park until the dust had settled.",
  },
  {
    when: "The weeks after",
    title: "Daily sessions in the park",
    body: "Kieren agreed and started running daily sessions for anyone who wanted to participate.",
  },
  {
    when: "Since then",
    title: "Altern8 grows",
    body: "Commitments to equipment, indoor locations, and more trainers with areas of expertise.",
  },
] as const;

const NEXT = [
  {
    when: "Now",
    title: "Move safely and effectively",
    body: "Teaching people how to move safely and effectively to get the most out of each rep and gain results.",
    goal: false,
  },
  {
    when: "Now",
    title: "Strength and confidence",
    body: "Helping anyone looking to improve their fitness, build strength and confidence, and avoid injury.",
    goal: false,
  },
  {
    when: "The goal",
    title: "Dietary and physio rehab",
    body: "One day providing dietary and physiotherapy rehab services, for a holistic approach to fitness, strength, and life.",
    goal: true,
  },
] as const;

const EYEBROW = "m-0 font-sans font-xwide text-[13px] font-bold uppercase tracking-[0.16em]";
const H2 =
  "m-0 font-sans text-[clamp(40px,5vw,60px)] font-extrabold leading-[1] tracking-[-0.04em] text-balance";
const H3 = "m-0 font-sans text-[24px] font-bold leading-[1.15] tracking-[-0.035em]";
const SECTION = "px-[max(5vw,20px)]";
const INNER = "mx-auto w-full max-w-[1216px]";
const CARD = "rounded-[22px] border border-[#2A2A2A] bg-[#1A1A1A]";

export function OurStory() {
  return (
    <div className="bg-[#111111] font-inter leading-[normal] text-[#F5F3EE]">
      {/* 1. Hero */}
      <section aria-labelledby="story-title" className={`${SECTION} pb-28 pt-20 max-sm:pb-20 max-sm:pt-12`}>
        <div className={`${INNER} grid items-center gap-x-16 gap-y-12 lg:grid-cols-2`}>
          <div className="flex min-w-0 flex-col gap-6">
            <p className={`${EYEBROW} text-volt`}>Our story · St Ives, since 2021</p>
            <h1
              id="story-title"
              className="m-0 font-sans text-[clamp(48px,6.4vw,84px)] font-extrabold leading-[0.96] tracking-[-0.045em] text-balance"
            >
              From vision <span className="text-volt">to reality.</span>
            </h1>
            <p className="m-0 max-w-[40ch] text-[20px] leading-[1.6] text-[#C9C6BF]">
              Our story is one of determination, passion, and a shared commitment.
            </p>
          </div>
          <figure className="m-0 min-w-0">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-[#1A1A1A]">
              <Image
                src="/images/gallery-group-park.jpg"
                alt="A coach talking a small group through bench dips at the park"
                fill
                priority
                sizes="(min-width: 1024px) 576px, 90vw"
                className="object-cover object-[center_40%]"
              />
            </div>
            <figcaption className="mt-3 text-[14px] text-[#8A877F]">
              Where it started: bootcamp sessions in the park.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 2. How it happened */}
      <section aria-labelledby="how-title" className={`${SECTION} pb-28 max-sm:pb-20`}>
        <div className={`${INNER} flex flex-col gap-12`}>
          <div className="flex flex-col gap-4">
            <p className={`${EYEBROW} text-[#8A877F]`}>How it happened</p>
            <h2 id="how-title" className={H2}>
              When one door closes, <span className="text-volt">another one opens.</span>
            </h2>
          </div>
          {/* Phones and tablets: a vertical timeline (circle left, text
              right). Desktop: four steps in a row. The 2px line runs from
              each circle to the next; none after the last. */}
          <ol className="m-0 grid list-none gap-10 p-0 lg:grid-cols-4 lg:gap-8">
            {STEPS.map((s, i) => {
              const last = i === STEPS.length - 1;
              return (
                <li
                  key={s.title}
                  className="relative grid min-w-0 grid-cols-[44px_minmax(0,1fr)] gap-x-5 lg:flex lg:flex-col lg:gap-0"
                >
                  {!last && (
                    <span
                      aria-hidden
                      className="absolute left-[21px] top-[52px] -bottom-[32px] w-[2px] bg-volt/50 lg:bottom-auto lg:left-[52px] lg:right-[-24px] lg:top-[21px] lg:h-[2px] lg:w-auto"
                    />
                  )}
                  <span
                    aria-hidden
                    className={`relative grid size-11 place-items-center rounded-full border-2 border-volt font-sans text-[16px] font-extrabold ${
                      last ? "bg-volt text-[#111111]" : "bg-[#1A1A1A] text-volt"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <div className="flex min-w-0 flex-col gap-2.5 pt-2 lg:pt-6">
                    <p className={`${EYEBROW} text-[12px] text-volt`}>
                      <span className="sr-only">Step {i + 1}: </span>
                      {s.when}
                    </p>
                    <h3 className={H3}>{s.title}</h3>
                    <p className="m-0 text-[15px] leading-[1.6] text-[#A9A69F]">{s.body}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 3. The full story */}
      <section aria-labelledby="full-title" className={`${SECTION} pb-28 max-sm:pb-20`}>
        <div
          className={`${INNER} grid items-start gap-x-16 gap-y-10 border-t border-[#222222] pt-[72px] max-sm:pt-14 lg:grid-cols-[minmax(0,440px)_minmax(0,1fr)]`}
        >
          <figure className="m-0 w-full max-w-[440px]">
            <div className="relative aspect-square overflow-hidden rounded-[28px] bg-[#1A1A1A]">
              <Image
                src="/images/team-kieren.jpg"
                alt="Kieren Payne"
                fill
                sizes="(min-width: 1024px) 440px, 90vw"
                className="object-cover object-[center_30%]"
              />
            </div>
            <figcaption className="mt-4 flex flex-col gap-1">
              <span className="font-sans text-[22px] font-extrabold tracking-[-0.035em]">
                Kieren Payne (KP)
              </span>
              <span className="text-[14px] text-[#A9A69F]">Owner &amp; head coach</span>
            </figcaption>
          </figure>

          <div className="flex min-w-0 flex-col gap-6">
            <h2 id="full-title" className={`${EYEBROW} text-volt`}>
              The full story
            </h2>
            <div className="flex flex-col gap-5 text-[17px] leading-[1.75] text-[#C9C6BF]">
              <p className="m-0">
                Our story is one of determination, passion, and a shared commitment. The gym
                started in March of 2021, when Kieren Payne, the owner, was working part time at a
                gym in St Ives along with the Sydney Swans Academy. Unfortunately, due to COVID,
                the gym closed down, but when one door closes, another one opens.
              </p>
              <p className="m-0">
                The very next day, over 50 members reached out to Kieren to see if he would run
                &ldquo;bootcamp&rdquo;-style sessions at a nearby park until the dust had settled.
                Kieren agreed and started running daily sessions for anyone who wanted to
                participate.
              </p>
              <p className="m-0">
                Things have snowballed from there with commitments to equipment, indoor locations,
                and more trainers with areas of expertise. Today, every session is coached and
                adapted to you, with small group training, one-on-one coaching, nutrition support,
                and indoor and outdoor sessions.
              </p>
            </div>
            <Link
              href="/our-team"
              className="group inline-flex items-center gap-2 self-start text-[15px] font-semibold text-volt hover:text-volt-hi"
            >
              Meet the team
              <svg
                aria-hidden
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-transform duration-300 ease-[ease] group-hover:translate-x-1 motion-reduce:transition-none"
              >
                <path d="M4 12h16M14 6l6 6-6 6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Stat cards */}
      <section aria-label="Altern8 in numbers" className={`${SECTION} pb-28 max-sm:pb-20`}>
        <dl className={`${INNER} m-0 grid gap-4 sm:grid-cols-2 lg:grid-cols-4`}>
          {STATS.map((s, i) => {
            const highlight = i === 0;
            return (
              <div
                key={s.label}
                className={`flex min-w-0 flex-col gap-3 rounded-[22px] p-7 ${
                  highlight ? "bg-volt text-[#111111]" : CARD
                }`}
              >
                <dt className={`order-2 text-[15px] leading-[1.45] ${highlight ? "text-[#2B2503]" : "text-[#C9C6BF]"}`}>
                  {s.label}
                </dt>
                <dd
                  className={`order-1 m-0 font-sans text-[56px] font-extrabold leading-none tracking-[-0.045em] ${
                    highlight ? "" : "text-volt"
                  }`}
                >
                  {s.value}
                </dd>
              </div>
            );
          })}
        </dl>
      </section>

      {/* 5. What's next */}
      <section aria-labelledby="next-title" className={`${SECTION} pb-28 max-sm:pb-20`}>
        <div className={`${INNER} flex flex-col gap-10`}>
          <div className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-2">
            <div className="flex flex-col gap-4">
              <p className={`${EYEBROW} text-[#8A877F]`}>What&rsquo;s next</p>
              <h2 id="next-title" className={H2}>
                Just the beginning <span className="text-volt">for Altern8.</span>
              </h2>
            </div>
            <p className="m-0 text-[17px] leading-[1.7] text-[#C9C6BF]">
              We believe this is just the beginning for Altern8, and we have big ideas for the
              future. Our goal is to one day create a &ldquo;one-stop shop&rdquo; for anyone
              looking to improve their fitness, build strength and confidence, and avoid injury in
              the North Shore area of Sydney.
            </p>
          </div>
          <ul className="m-0 grid list-none gap-4 p-0 md:grid-cols-3">
            {NEXT.map((c) => (
              <li
                key={c.title}
                className={`flex min-w-0 flex-col gap-3 rounded-[22px] bg-[#1A1A1A] p-7 ${
                  c.goal ? "border border-dashed border-[#5A5030]" : "border border-[#2A2A2A]"
                }`}
              >
                <p className={`${EYEBROW} text-[12px] ${c.goal ? "text-[#C9A800]" : "text-volt"}`}>
                  {c.when}
                </p>
                <h3 className={H3}>{c.title}</h3>
                <p className="m-0 text-[15px] leading-[1.6] text-[#A9A69F]">{c.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. Yellow CTA band */}
      <section aria-labelledby="join-title" className={`${SECTION} pb-[112px] max-sm:pb-20`}>
        <div
          className={`${INNER} flex flex-col items-start gap-6 rounded-[36px] bg-volt p-[clamp(32px,5vw,64px)] text-[#111111]`}
        >
          <h2 id="join-title" className={`${H2} text-[#111111]`}>
            Be part of what&rsquo;s next.
          </h2>
          <p className="m-0 max-w-[56ch] text-[18px] leading-[1.6] text-[#2B2503]">
            Join the St Ives and North Shore community that&rsquo;s all about pushing boundaries
            and achieving fitness goals together.
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-8 gap-y-5 max-sm:w-full">
            <Link
              href={site.bookAChatHref}
              className="pressable inline-flex items-center gap-4 rounded-full bg-[#111111] py-2 pl-7 pr-2 text-[16px] font-semibold text-volt hover:bg-[#222222] max-sm:w-full max-sm:justify-between"
            >
              Claim my 4-week intro
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-volt">
                <svg
                  aria-hidden
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#111111"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </Link>
            <Link
              href={site.bookAChatHref}
              className="text-[16px] font-semibold text-[#111111] underline underline-offset-4 hover:text-[#3B3207]"
            >
              Book a chat with KP
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
