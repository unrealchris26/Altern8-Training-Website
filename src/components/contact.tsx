import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { ContactForm } from "./contact-form";

const EYEBROW =
  "m-0 font-sans font-xwide text-[13px] font-bold uppercase tracking-[0.16em]";
const H2 =
  "m-0 font-sans text-[clamp(32px,3.6vw,48px)] font-extrabold leading-[1.02] tracking-[-0.035em] text-balance";
const SECTION = "px-[max(5vw,20px)]";
const INNER = "mx-auto max-w-[1216px]";
const CARD = "rounded-[28px] border border-[#2A2A2A] bg-[#1A1A1A]";

const PHONE_HREF = "tel:0450909388";
const ADDRESS = "161 Warrimoo Avenue, St Ives Chase NSW";
const DIRECTIONS_HREF = "https://maps.google.com/?q=161+Warrimoo+Avenue+St+Ives+Chase+NSW";
// Google's keyless embed. It can't take a map style, so the card darkens
// it with a CSS filter instead.
const MAP_EMBED_SRC =
  "https://www.google.com/maps?q=161+Warrimoo+Avenue,+St+Ives+Chase+NSW&z=15&output=embed";

// TODO(contact): member consultation booking link, to be supplied. Until
// then the card's button scrolls to the message form below.
const MEMBER_CONSULTATION_HREF = "#message";

const HELP = [
  {
    eyebrow: "New to Altern8",
    title: "Trials & enquiries",
    body: "Thinking about starting? Book a free 10–15 min chat and we'll find the right fit, one-on-one or small group.",
    cta: "Book a free chat",
    href: site.bookAChatHref,
    highlight: true,
  },
  {
    eyebrow: "Current members",
    title: "Member consultation",
    body: "Book a check-in with your coach to review your goals, program or nutrition.",
    cta: "Book a consultation",
    href: MEMBER_CONSULTATION_HREF,
    highlight: false,
  },
  {
    eyebrow: "Going away?",
    title: "Pause your membership",
    body: "Travelling, injured or busy? Put your membership on hold in a few clicks.",
    cta: "Request a hold",
    // The existing "Pause your membership" page.
    href: site.membershipHoldHref,
    highlight: false,
  },
] as const;

const DETAILS = [
  { label: "Phone", value: site.phone.display, href: PHONE_HREF, Icon: Phone },
  { label: "Email", value: site.email, href: `mailto:${site.email}`, Icon: Mail },
  { label: "Studio", value: ADDRESS, href: "#map", Icon: MapPin },
] as const;

const WEEKDAY = ["6:15–10:00 am", "5:00–6:30 pm"];
const HOURS: { day: string; times: readonly string[] }[] = [
  { day: "Monday", times: WEEKDAY },
  { day: "Tuesday", times: WEEKDAY },
  { day: "Wednesday", times: WEEKDAY },
  { day: "Thursday", times: WEEKDAY },
  { day: "Friday", times: ["6:15–10:00 am"] },
  { day: "Saturday", times: ["7:00–10:00 am"] },
  { day: "Sunday", times: [] },
];

function Arrow({ className = "" }: { className?: string }) {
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
      className={`flex-none transition-transform duration-300 ease-[ease] group-hover:translate-x-1 motion-reduce:transition-none ${className}`}
    >
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  );
}

// Internal routes and in-page anchors; next/link handles both.
function ButtonLink({
  href,
  className,
  children,
}: {
  href: string;
  className: string;
  children: ReactNode;
}) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}

const BTN =
  "pressable group inline-flex h-14 items-center justify-center gap-3 whitespace-nowrap rounded-full px-7 text-[16px] font-semibold";
const BTN_YELLOW = `${BTN} bg-volt text-[#111111] hover:bg-volt-hi`;
const BTN_OUTLINE = `${BTN} border border-[#3A3A3A] text-[#F5F3EE] hover:border-volt hover:text-volt`;

export function Contact() {
  return (
    <div className="bg-[#111111] font-inter leading-[normal] text-[#F5F3EE]">
      {/* 1. Hero: copy left, studio photo right. Stacks below ~1000px. */}
      <section
        aria-labelledby="contact-title"
        className={`${SECTION} pb-24 pt-20 max-sm:pb-16 max-sm:pt-12`}
      >
        <div className={`${INNER} flex flex-wrap items-center gap-x-16 gap-y-12`}>
          <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-8">
            <div className="flex flex-col gap-5">
              <p className={`${EYEBROW} text-volt`}>Contact · St Ives Chase, Sydney</p>
              <h1
                id="contact-title"
                className="m-0 font-sans text-[clamp(44px,5.6vw,72px)] font-extrabold leading-[0.98] tracking-[-0.035em] text-balance"
              >
                Questions? We&rsquo;re one message away.
              </h1>
              <p className="m-0 max-w-[46ch] text-[18px] leading-[1.65] text-[#C9C6BF]">
                Whether you&rsquo;re thinking about starting or you&rsquo;re
                already part of the crew, a real coach will get back to you.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 max-[420px]:flex-col">
              <a href={PHONE_HREF} className={BTN_YELLOW}>
                Call {site.phone.display}
                <Arrow />
              </a>
              <a href="#message" className={BTN_OUTLINE}>
                Send a message
              </a>
            </div>
          </div>

          <figure className="relative m-0 aspect-[5/4] w-full min-w-0 flex-[1_1_440px] overflow-hidden rounded-[28px] bg-[#1A1A1A]">
            <Image
              src="/images/gallery-rower.jpg"
              alt="A member on the rowing machine while a coach sets it up, inside the Altern8 studio"
              fill
              priority
              sizes="(min-width: 1024px) 576px, 90vw"
              className="object-cover object-[40%_50%]"
            />
            <figcaption className="absolute bottom-4 left-4 flex items-center gap-3 rounded-full bg-[rgba(17,17,17,.88)] py-2 pl-2 pr-5 max-sm:bottom-3 max-sm:left-3">
              <Image
                src="/images/team-kieren.jpg"
                alt=""
                width={44}
                height={44}
                sizes="44px"
                className="size-11 flex-none rounded-full object-cover"
              />
              <span className="flex flex-col gap-0.5">
                <span className="font-sans text-[15px] font-bold tracking-[-0.01em]">
                  Kieren Payne
                </span>
                <span className="text-[13px] text-[#A9A69F]">Owner &amp; head coach</span>
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 2. How can we help? */}
      <section aria-labelledby="help-title" className={`${SECTION} pb-24 max-sm:pb-16`}>
        <div className={`${INNER} flex flex-col gap-8`}>
          <h2 id="help-title" className={H2}>
            How can we help?
          </h2>
          <ul className="m-0 grid list-none gap-4 p-0 lg:grid-cols-3">
            {HELP.map((c, i) => (
              <li
                key={c.title}
                className={`flex min-w-0 flex-col gap-4 rounded-[28px] p-8 max-sm:p-6 ${
                  c.highlight
                    ? "bg-volt text-[#111111]"
                    : "border border-[#2A2A2A] bg-[#1A1A1A]"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <p className={`${EYEBROW} ${c.highlight ? "text-[#111111]" : "text-volt"}`}>
                    {c.eyebrow}
                  </p>
                  <span
                    aria-hidden
                    className={`font-sans text-[15px] font-extrabold tracking-[-0.01em] ${
                      c.highlight ? "text-[#111111]/60" : "text-[#6E6B64]"
                    }`}
                  >
                    0{i + 1}
                  </span>
                </div>
                <h3 className="m-0 font-sans text-[28px] font-extrabold leading-[1.08] tracking-[-0.035em]">
                  {c.title}
                </h3>
                <p
                  className={`m-0 mb-4 text-[16px] leading-[1.6] ${
                    c.highlight ? "text-[#2A2600]" : "text-[#A9A69F]"
                  }`}
                >
                  {c.body}
                </p>
                <ButtonLink
                  href={c.href}
                  className={`${BTN} mt-auto self-start ${
                    c.highlight
                      ? "bg-[#111111] text-volt hover:bg-[#222222]"
                      : "border border-[#3A3A3A] text-[#F5F3EE] hover:border-volt hover:text-volt"
                  }`}
                >
                  {c.cta}
                  <Arrow />
                </ButtonLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Contact details + message form. The anchor target for the
          hero's "Send a message" button. */}
      <section
        id="message"
        aria-label="Contact details and message form"
        className={`${SECTION} scroll-mt-6 pb-24 max-sm:pb-16`}
      >
        <div className={`${INNER} grid items-start gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]`}>
          <div className={`${CARD} flex min-w-0 flex-col gap-10 p-8 max-sm:p-6`}>
            <div className="flex flex-col gap-2">
              <h2 className={`${EYEBROW} text-volt`}>Get in touch</h2>
              <ul className="m-0 flex list-none flex-col divide-y divide-[#2A2A2A] p-0">
                {DETAILS.map(({ label, value, href, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="group flex items-center gap-4 py-5 text-[#F5F3EE] no-underline"
                    >
                      <span className="grid size-[46px] flex-none place-items-center rounded-[12px] bg-volt text-[#111111]">
                        <Icon aria-hidden className="size-5" strokeWidth={2} />
                      </span>
                      <span className="flex min-w-0 flex-col gap-1">
                        <span className="text-[13px] text-[#A9A69F]">{label}</span>
                        <span className="text-[16px] font-semibold leading-[1.4] transition-colors duration-200 [overflow-wrap:anywhere] group-hover:text-volt">
                          {value}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-4">
              <h2 className={`${EYEBROW} text-volt`}>Class hours</h2>
              <dl className="m-0 flex flex-col divide-y divide-[#2A2A2A]">
                {HOURS.map(({ day, times }) => (
                  <div key={day} className="flex items-start justify-between gap-4 py-3">
                    <dt className={`text-[15px] font-semibold ${times.length ? "" : "text-[#8A877F]"}`}>
                      {day}
                    </dt>
                    <dd className="m-0 flex flex-col items-end gap-0.5 text-right text-[15px] text-[#C9C6BF]">
                      {times.length ? (
                        times.map((t) => <span key={t}>{t}</span>)
                      ) : (
                        <span className="text-[#8A877F]">Closed</span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="m-0 text-[13px] leading-[1.55] text-[#A9A69F]">
                Holiday hours may differ. Check our{" "}
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F5F3EE] underline transition-colors duration-200 hover:text-volt"
                >
                  socials
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>{" "}
                or the{" "}
                <a
                  href={site.timetableHref}
                  className="text-[#F5F3EE] underline transition-colors duration-200 hover:text-volt"
                >
                  timetable
                </a>
                .
              </p>
            </div>
          </div>

          <div className={`${CARD} min-w-0 p-10 max-sm:p-6`}>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* 4. Map */}
      <section
        id="map"
        aria-label="Map to the studio"
        className={`${SECTION} scroll-mt-6 pb-[110px] max-sm:pb-20`}
      >
        <div
          className={`${INNER} relative h-[380px] overflow-hidden rounded-[28px] border border-[#2A2A2A] bg-[#1A1A1A] max-sm:h-[440px]`}
        >
          <iframe
            src={MAP_EMBED_SRC}
            title="Map: Altern8 Training, 161 Warrimoo Avenue, St Ives Chase NSW"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 size-full border-0 [filter:invert(0.92)_hue-rotate(180deg)_saturate(0.6)_brightness(0.95)]"
          />
          <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 rounded-[20px] bg-[rgba(17,17,17,.92)] p-5 sm:inset-x-4 sm:bottom-4 sm:pl-7">
            <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-1">
              <span className="font-sans text-[19px] font-extrabold tracking-[-0.02em]">
                Altern8 Training Studio
              </span>
              <span className="text-[14px] leading-[1.5] text-[#A9A69F]">
                {ADDRESS} · plus outdoor park sessions
              </span>
            </div>
            <a
              href={DIRECTIONS_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className={`${BTN_YELLOW} max-sm:w-full`}
            >
              Get directions
              <span className="sr-only"> (opens in a new tab)</span>
              <Arrow />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
