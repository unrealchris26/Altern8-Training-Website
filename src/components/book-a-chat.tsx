import Image from "next/image";
import Script from "next/script";
import { site } from "@/lib/site";

// GoHighLevel booking calendar ("Altern8 Training Info Call"). Its colours and
// the "Book my call" button text are set in GHL, not here.
const BOOKING_ID = "N1MDA5OR5q6B6tOrLah8";
const BOOKING_SRC = `https://api.leadconnectorhq.com/widget/booking/${BOOKING_ID}`;
// Resizes the iframe to the widget's height. Loaded on this page only.
const FORM_EMBED_JS = "https://link.msgsndr.com/js/form_embed.js";

const KICKER =
  "font-sans font-xwide text-[13px] font-bold tracking-[0.16em] text-volt";
const H2 =
  "m-0 font-sans text-[clamp(32px,3.6vw,48px)] font-extrabold leading-[1.02] tracking-[-0.03em] text-balance";
const SECTION = "px-[max(5vw,20px)]";
const INNER = "mx-auto max-w-[1216px]";

const POINTS = [
  "Free, no-pressure phone call",
  "10–15 minutes, at a time that suits you",
  "Talk to one of our coaches about what you need",
] as const;

const STEPS = [
  {
    title: "A quick phone chat",
    body: "10–15 minutes to see if our times and our vibe work for you. Ask anything.",
  },
  {
    title: "Free one-on-one consultation",
    body: "Come into the studio, meet your coach and talk through your goals and any injuries.",
  },
  {
    title: "Start one-on-one, then join a group",
    body: "Around four weeks one-on-one to build your confidence, then ease into small groups, indoors and at the park.",
  },
] as const;

// Google reviews: word for word, never edited.
const REVIEWS = [
  {
    name: "Heather McEvoy",
    photo: "/images/book-a-chat/review-heather-mcevoy.jpg",
    text: "I never thought I would be able to do this kind of workout due to age and injuries. But with the care, expertise, and attention to form, Kieren and all the team at Altern8 show, my health, strength and overall wellbeing is the best it has been in years! It's a great friendly gym community. Highly recommended!!",
  },
  {
    name: "Veenu Bharara",
    photo: "/images/book-a-chat/review-veenu-bharara.jpg",
    text: "I was never a gym person till last year, never liked the closed feeling of it. When I got referred to Altern8 last year, I discovered a format which suits me and the community was the bonus. Thanks to Kieren and team for creating a supportive environment for everyone to achieve their goals.",
  },
] as const;

const FAQS = [
  {
    q: "Do I need to be fit already?",
    a: "No. Everyone starts one-on-one with a coach for around four weeks, so you build confidence before joining a group.",
  },
  {
    q: "What if the class times don’t suit me?",
    a: "That’s exactly what the call is for. We’ll go through the timetable together and find sessions that fit around work and family.",
  },
  {
    q: "Is the call really free?",
    a: "Yes. It’s a free 10–15 minute phone call with no obligation to sign up.",
  },
] as const;

function Tick() {
  return (
    <span className="inline-flex size-[26px] flex-none items-center justify-center rounded-full bg-volt text-[#111111]">
      <svg
        aria-hidden
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      </svg>
    </span>
  );
}

function Stars({ className }: { className: string }) {
  return (
    <span className={`inline-flex gap-0.5 ${className}`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 17.3l6.2 3.7-1.6-7 5.4-4.7-7.2-.6L12 2 9.2 8.7l-7.2.6 5.4 4.7-1.6 7z" />
        </svg>
      ))}
    </span>
  );
}

export function BookAChat() {
  const { rating, count } = site.reviews;

  return (
    <div className="bg-[#111111] font-inter leading-[normal] text-[#F5F3EE]">
      {/* 1. Hero: copy left, live booking calendar right. Stacks when the
          two columns can't both fit (below ~1050px). */}
      <section
        aria-labelledby="book-a-chat-title"
        className={`${SECTION} pb-24 pt-20 max-sm:pb-16 max-sm:pt-12`}
      >
        <div className={`${INNER} flex flex-wrap items-start gap-x-16 gap-y-14`}>
          <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-8">
            <div className="flex flex-col gap-5">
              <p className={`m-0 ${KICKER}`}>BOOK A CHAT · FREE 10–15 MIN PHONE CALL</p>
              <h1
                id="book-a-chat-title"
                className="m-0 font-sans text-[clamp(44px,5.6vw,72px)] font-extrabold leading-[0.98] tracking-[-0.04em] text-balance"
              >
                Not sure where to start?{" "}
                <span className="text-volt">Let’s have a quick chat.</span>
              </h1>
              <p className="m-0 max-w-[46ch] text-[18px] leading-[1.65] text-[#C9C6BF]">
                Pick a time and one of our coaches will give you a call.
                We’ll talk about your goals, your schedule and whether
                Altern8 is the right fit for you.
              </p>
            </div>

            <ul className="m-0 flex list-none flex-col gap-3.5 p-0">
              {POINTS.map((p) => (
                <li key={p} className="flex items-center gap-3 text-[16px] text-[#E6E3DC]">
                  <Tick />
                  {p}
                </li>
              ))}
            </ul>

            <figure className="m-0 flex items-center gap-[18px] rounded-[22px] border border-[#2A2A2A] bg-[#1A1A1A] p-[22px]">
              <Image
                src="/images/team-kieren.jpg"
                alt="Kieren Payne"
                width={64}
                height={64}
                sizes="64px"
                className="size-16 flex-none rounded-full object-cover"
              />
              <div className="flex min-w-0 flex-col gap-1.5">
                <blockquote className="m-0 text-[15px] leading-[1.55] text-[#E6E3DC]">
                  We only bring on{" "}
                  <b className="font-bold text-volt">3 new people a week</b>, so
                  everyone gets proper one-on-one attention from day one.
                </blockquote>
                <figcaption className="text-[13px] text-[#8A877F]">
                  Kieren Payne · Owner &amp; Head Coach
                </figcaption>
              </div>
            </figure>

            <a
              href={site.reviews.href}
              className="flex items-center gap-2.5 self-start text-[14px] text-[#A9A69F] no-underline transition-colors duration-200 hover:text-[#F5F3EE]"
            >
              <Stars className="text-volt" />
              <span>
                <b className="text-[#F5F3EE]">{rating}</b> from {count} Google reviews
              </span>
            </a>
          </div>

          {/* Live GHL calendar. min-height holds the space while it loads;
              form_embed.js then sizes the iframe to the widget. The widget
              ends in a 5px white band, so the iframe tucks 6px under the
              card's clipped bottom edge to hide it. */}
          <div className="box-border w-full min-w-0 flex-[1_1_520px] overflow-hidden rounded-[28px] border border-[#2A2A2A] bg-[#111111] min-h-[520px] md:min-h-[620px]">
            <iframe
              src={BOOKING_SRC}
              id={`${BOOKING_ID}_booking`}
              title="Book a call with Altern8 Training"
              scrolling="no"
              className="-mb-1.5 block w-full border-0"
              style={{ width: "100%", border: "none", overflow: "hidden" }}
            />
          </div>
        </div>
      </section>
      <Script src={FORM_EMBED_JS} strategy="afterInteractive" />

      {/* 2. What happens next */}
      <section aria-labelledby="next-title" className={`${SECTION} pb-24 max-sm:pb-16`}>
        <div className={`${INNER} flex flex-col gap-8`}>
          <div className="flex flex-col gap-3.5">
            <p className={`m-0 ${KICKER}`}>WHAT HAPPENS NEXT</p>
            <h2 id="next-title" className={H2}>
              No big leap. Just three easy steps.
            </h2>
          </div>
          {/* Wrapping flex, not a grid: when only two fit, the third card
              fills the row instead of sitting alone at half width. */}
          <ol className="m-0 flex list-none flex-wrap gap-4 p-0">
            {STEPS.map((s, i) => (
              <li
                key={s.title}
                className="flex min-w-0 flex-[1_1_280px] flex-col gap-3.5 rounded-[22px] border border-[#2A2A2A] bg-[#1A1A1A] p-7"
              >
                <span className="font-sans font-xwide text-[12px] font-bold tracking-[0.16em] text-volt">
                  STEP 0{i + 1}
                </span>
                <h3 className="m-0 font-sans text-[26px] font-extrabold leading-[1.1] tracking-[-0.03em]">
                  {s.title}
                </h3>
                <p className="m-0 text-[15px] leading-[1.6] text-[#A9A69F]">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 3. Reviews */}
      <section aria-labelledby="reviews-title" className={`${SECTION} pb-24 max-sm:pb-16`}>
        <div className={`${INNER} flex flex-col gap-7`}>
          <div className="flex flex-col gap-3.5">
            <p className={`m-0 ${KICKER}`}>WORRIED YOU’RE NOT FIT ENOUGH?</p>
            <h2 id="reviews-title" className={H2}>
              Neither were they.
            </h2>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(360px,100%),1fr))] gap-4">
            {REVIEWS.map((r) => (
              <article
                key={r.name}
                className="flex min-w-0 flex-col gap-3.5 rounded-[22px] bg-[#F5F3EE] p-[26px] text-[#1F1F1F]"
              >
                <div className="flex items-center gap-3">
                  <Image
                    src={r.photo}
                    alt={r.name}
                    width={44}
                    height={44}
                    sizes="44px"
                    className="size-11 flex-none rounded-full object-cover"
                  />
                  <div className="flex min-w-0 flex-col">
                    <span className="text-[15px] font-semibold">{r.name}</span>
                    <span role="img" aria-label="5 out of 5 stars" className="leading-none">
                      <Stars className="text-[#F4B400]" />
                    </span>
                  </div>
                  <span className="ml-auto text-[12px] text-[#6B6B6B]">Google review</span>
                </div>
                <p className="m-0 text-[15px] leading-[1.6]">{r.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Quick questions */}
      <section aria-labelledby="faq-title" className={`${SECTION} pb-[110px] max-sm:pb-20`}>
        <div className="mx-auto flex max-w-[860px] flex-col">
          <h2 id="faq-title" className={`m-0 mb-[18px] ${KICKER}`}>
            QUICK QUESTIONS
          </h2>
          {FAQS.map((f) => (
            <details key={f.q} className="group border-t border-[#2A2A2A] py-[22px]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-sans text-[20px] font-extrabold tracking-[-0.03em] [&::-webkit-details-marker]:hidden">
                {f.q}
                <svg
                  aria-hidden
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FBCE07"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  className="flex-none transition-transform duration-200 ease-out group-open:rotate-45 motion-reduce:transition-none"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <p className="m-0 mt-3 max-w-[70ch] text-[16px] leading-[1.65] text-[#A9A69F]">
                {f.a}
              </p>
            </details>
          ))}
          <p className="m-0 border-t border-[#2A2A2A] pt-7 text-[15px] text-[#A9A69F]">
            Rather talk now? Call or text{" "}
            <a
              href={site.phone.href}
              className="font-bold text-[#F5F3EE] no-underline hover:text-volt"
            >
              {site.phone.display}
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
