import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { ScrollLink } from "./scroll-link";
import { StoreWidget } from "./store-widget";

const EYEBROW = "m-0 font-sans font-xwide text-[13px] font-bold uppercase tracking-[0.16em]";
const H2 =
  "m-0 font-sans text-[clamp(40px,5vw,60px)] font-extrabold leading-[1] tracking-[-0.045em] text-balance";
const H3 = "m-0 font-sans text-[30px] font-extrabold leading-[1.08] tracking-[-0.04em]";
const SECTION = "px-[max(5vw,20px)]";
const INNER = "mx-auto w-full max-w-[1216px]";
const CARD = "rounded-[24px] border border-[#2A2A2A] bg-[#1A1A1A]";

const PILL =
  "pressable group inline-flex h-14 items-center justify-center gap-3 whitespace-nowrap rounded-full px-7 text-[16px] font-semibold";

const GUIDE = [
  {
    eyebrow: "New to Altern8",
    title: "Start with the 4-week intro",
    body: "Get to know the coaches, the program and the community before you commit to a membership.",
    cta: "See intro options",
    highlight: true,
  },
  {
    eyebrow: "Training regularly",
    title: "Choose a membership",
    body: "Foundation for 1–2 sessions a week, Results for 3–4, or Accelerate for unlimited training.",
    cta: "See memberships",
    highlight: false,
  },
  {
    eyebrow: "Dropping in",
    title: "Grab a pass",
    body: "A one-off pass when you just want a single session.",
    cta: "See passes",
    highlight: false,
  },
] as const;

function Arrow({ down = false }: { down?: boolean }) {
  return (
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
      className={`flex-none transition-transform duration-300 ease-[ease] motion-reduce:transition-none ${
        down ? "group-hover:translate-y-0.5" : "group-hover:translate-x-1"
      }`}
    >
      <path d={down ? "M12 4v16M6 14l6 6 6-6" : "M4 12h16M14 6l6 6-6 6"} />
    </svg>
  );
}

function HelpCard({
  eyebrow,
  title,
  children,
  cta,
  href,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
  cta: string;
  href: string;
}) {
  return (
    <div className={`${CARD} flex min-w-0 flex-col gap-4 p-8 max-sm:p-6`}>
      <p className={`${EYEBROW} text-[12px] text-volt`}>{eyebrow}</p>
      <h3 className={H3}>{title}</h3>
      <p className="m-0 mb-3 text-[16px] leading-[1.6] text-[#A9A69F]">{children}</p>
      <Link
        href={href}
        className="group mt-auto inline-flex items-center gap-2 self-start text-[15px] font-semibold text-volt hover:text-volt-hi"
      >
        {cta}
        <Arrow />
      </Link>
    </div>
  );
}

export function StorePage() {
  return (
    <div className="bg-[#111111] font-inter leading-[normal] text-[#F5F3EE]">
      {/* 1. Hero */}
      <section aria-labelledby="store-title" className={`${SECTION} pb-24 pt-20 max-sm:pb-16 max-sm:pt-12`}>
        <div className={`${INNER} flex flex-wrap items-end justify-between gap-x-16 gap-y-9`}>
          <div className="flex min-w-0 max-w-[780px] flex-[1_1_520px] flex-col gap-6">
            <p className={`${EYEBROW} text-volt`}>Store · Altern8 Training</p>
            <h1
              id="store-title"
              className="m-0 font-sans text-[clamp(52px,7vw,96px)] font-extrabold leading-[0.94] tracking-[-0.05em]"
            >
              Find your <span className="whitespace-nowrap text-volt">perfect fit.</span>
            </h1>
            <p className="m-0 max-w-[48ch] text-[20px] leading-[1.6] text-[#C9C6BF]">
              Memberships, passes, nutrition coaching and Altern8 gear, all in one place. Pick what
              suits your week and buy it right here.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 max-[420px]:w-full max-[420px]:flex-col">
            <ScrollLink to="shop" className={`${PILL} bg-volt text-[#111111] hover:bg-volt-hi`}>
              Shop now
              <Arrow down />
            </ScrollLink>
            <Link
              href={site.bookAChatHref}
              className={`${PILL} border border-[#3A3A3A] text-[#F5F3EE] hover:border-volt hover:text-volt`}
            >
              Book a free chat
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Not sure where to start? */}
      <section aria-labelledby="start-title" className={`${SECTION} pb-24 max-sm:pb-16`}>
        <div className={`${INNER} flex flex-col gap-9`}>
          <h2 id="start-title" className={H2}>
            Not sure <span className="text-volt">where to start?</span>
          </h2>
          <ul className="m-0 grid list-none gap-4 p-0 lg:grid-cols-3">
            {GUIDE.map((c, i) => (
              <li
                key={c.title}
                className={`flex min-w-0 flex-col gap-4 rounded-[24px] p-8 max-sm:p-6 ${
                  c.highlight ? "bg-volt text-[#111111]" : CARD
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <p className={`${EYEBROW} text-[12px] ${c.highlight ? "text-[#111111]" : "text-volt"}`}>
                    {c.eyebrow}
                  </p>
                  <span
                    aria-hidden
                    className={`font-sans text-[15px] font-extrabold ${
                      c.highlight ? "text-[#111111]/60" : "text-[#6E6B64]"
                    }`}
                  >
                    0{i + 1}
                  </span>
                </div>
                <h3 className={H3}>{c.title}</h3>
                <p
                  className={`m-0 mb-4 text-[16px] leading-[1.6] ${
                    c.highlight ? "text-[#2B2503]" : "text-[#A9A69F]"
                  }`}
                >
                  {c.body}
                </p>
                <ScrollLink
                  to="shop"
                  className={`${PILL} mt-auto self-start ${
                    c.highlight
                      ? "bg-[#111111] text-volt hover:bg-[#222222]"
                      : "border border-[#3A3A3A] text-[#F5F3EE] hover:border-volt hover:text-volt"
                  }`}
                >
                  {c.cta}
                  <Arrow />
                </ScrollLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Shop: the live WellnessLiving store */}
      <section id="shop" aria-labelledby="shop-title" className={`${SECTION} scroll-mt-6 pb-24 max-sm:pb-16`}>
        <div className={`${INNER} flex flex-col gap-8`}>
          <div className="grid items-end gap-x-16 gap-y-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,44ch)]">
            <div className="flex min-w-0 flex-col gap-4">
              <p className={`${EYEBROW} text-[#8A877F]`}>Shop</p>
              <h2 id="shop-title" className={H2}>
                Memberships, passes <span className="text-volt">&amp; gear.</span>
              </h2>
            </div>
            <p className="m-0 max-w-[44ch] text-[16px] leading-[1.6] text-[#A9A69F]">
              Secure checkout through WellnessLiving. Already a member? Log in inside the store to
              see your account.
            </p>
          </div>
          <div className="min-w-0 rounded-[28px] border border-[#242424] bg-[#161616] p-[clamp(16px,3vw,36px)]">
            <StoreWidget />
          </div>
        </div>
      </section>

      {/* 4. Help cards */}
      <section aria-label="Help" className={`${SECTION} pb-6`}>
        <div className={`${INNER} grid gap-4 md:grid-cols-2`}>
          <HelpCard
            eyebrow="Going away?"
            title="Pause your membership"
            cta="Request a hold"
            href={site.membershipHoldHref}
          >
            Travelling, injured or busy? Put your membership on hold in a few clicks.
          </HelpCard>
          <HelpCard eyebrow="Questions?" title="Talk to a coach first" cta="Contact us" href="/contact">
            Not sure which option fits your goals and schedule? Call{" "}
            <a
              href="tel:0450909388"
              className="whitespace-nowrap font-semibold text-[#F5F3EE] underline underline-offset-2 hover:text-volt"
            >
              {site.phone.display}
            </a>{" "}
            or send us a message.
          </HelpCard>
        </div>
      </section>

      {/* 5. Yellow CTA band */}
      <section aria-labelledby="begin-title" className={`${SECTION} pb-[112px] pt-[72px] max-sm:pb-20 max-sm:pt-14`}>
        <div
          className={`${INNER} flex flex-col items-start gap-6 rounded-[36px] bg-volt p-[clamp(32px,5vw,64px)] text-[#111111]`}
        >
          <h2 id="begin-title" className={`${H2} text-[#111111]`}>
            Just the beginning.
          </h2>
          <p className="m-0 max-w-[58ch] text-[18px] leading-[1.6] text-[#2B2503]">
            Our goal is to one day create a &ldquo;one-stop shop&rdquo; for anyone looking to
            improve their fitness. Start yours with a free chat.
          </p>
          <Link
            href={site.bookAChatHref}
            className="pressable mt-2 inline-flex items-center gap-4 rounded-full bg-[#111111] py-2 pl-7 pr-2 text-[16px] font-semibold text-volt hover:bg-[#222222] max-sm:w-full max-sm:justify-between"
          >
            Book a free chat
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
        </div>
      </section>
    </div>
  );
}
