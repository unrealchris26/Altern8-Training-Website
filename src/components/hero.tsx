import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Star } from "lucide-react";
import { site } from "@/lib/site";
import { HeroCollage } from "./hero-collage";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate mx-auto grid max-w-[1408px] gap-12 px-4 pb-10 pt-5 sm:px-8 md:grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)] md:items-center md:gap-10 md:pb-12 md:pt-10 lg:gap-16 lg:pb-[72px] lg:pt-7"
    >
      {/* Brand kettlebell line art. The layer matches the content box (inside
          the side padding), so the outline is cut at the container's right
          and bottom edges and never reaches the page margins. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-4 right-4 -z-10 hidden overflow-hidden sm:left-8 sm:right-8 md:block"
      >
        <Image
          src="/images/kettle-line-smooth.png"
          alt=""
          width={1700}
          height={2199}
          sizes="(min-width: 1408px) 780px, 58vw"
          className="absolute -top-[4%] right-[-14%] h-auto w-[58%] lg:right-[-8%] xl:right-[-4%] max-w-none rotate-[28deg] opacity-[0.14]"
        />
      </div>

      {/* ---------- Copy column ---------- */}
      <div className="relative z-10">
        <p className="enter-fade flex items-center gap-3 text-[14.5px] text-stone-2">
          <span className="grid size-[30px] shrink-0 place-items-center rounded-full bg-volt-deep">
            <MapPin
              aria-hidden
              className="size-4 fill-volt text-volt [&>circle]:fill-volt-deep [&>circle]:text-volt-deep"
              strokeWidth={2}
            />
          </span>
          Small-group training · St Ives, Sydney
        </p>

        <h1
          id="hero-title"
          className="font-wide mt-6 text-[clamp(2.9rem,4.9vw,4.85rem)] font-bold leading-[0.93] tracking-[-0.04em] text-chalk lg:mt-10"
        >
          <span className="enter-rise block" style={{ ["--i" as string]: 0 }}>
            Fitness that
          </span>
          <span className="enter-rise block" style={{ ["--i" as string]: 1 }}>
            fits your
          </span>
          <span
            className="enter-rise block text-volt"
            style={{ ["--i" as string]: 2 }}
          >
            busy life.
          </span>
        </h1>

        <p
          className="enter-fade mt-7 max-w-[440px] text-[17px] leading-[1.56] text-stone lg:mt-[38px] lg:text-[18px] lg:leading-[1.6]"
          style={{ ["--i" as string]: 1 }}
        >
          Small-group coaching in St Ives, adapted to your level. Flexible
          start times, indoor and outdoor sessions and nutrition support built
          in, made for busy adults and parents.
        </p>

        <div
          className="enter-fade mt-8 flex flex-wrap gap-[11px] lg:mt-[36px]"
          style={{ ["--i" as string]: 2 }}
        >
          <Link
            href={site.claimIntroHref}
            className="pressable group flex h-[60px] w-full items-center justify-between gap-4 rounded-full bg-volt pl-[26px] pr-[7px] text-[16px] font-bold text-ink hover:bg-volt-hi sm:w-auto sm:justify-start sm:pl-7"
          >
            Claim my 4-week intro
            <span className="grid size-[46px] place-items-center rounded-full bg-ink text-volt">
              <ArrowRight
                aria-hidden
                className="size-5 transition-transform duration-300 ease-[var(--ease-out-strong)] [@media(hover:hover)]:group-hover:translate-x-[3px]"
                strokeWidth={2.25}
              />
            </span>
          </Link>
          <Link
            href={site.bookAChatHref}
            className="pressable inline-flex h-[60px] w-full items-center justify-center rounded-full border border-white/[0.16] px-[28px] text-[16px] font-bold text-chalk hover:border-white/35 hover:bg-white/[0.04] sm:w-auto"
          >
            Book a chat with our team
          </Link>
        </div>

        <div
          className="enter-fade mt-6 flex items-center gap-4 rounded-[20px] border border-white/[0.09] bg-ink-2/70 p-[13px] pr-4 sm:mt-[30px] lg:gap-[24px] lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0"
          style={{ ["--i" as string]: 3 }}
        >
          <div className="flex min-w-0 items-center gap-3">
            <span className="relative size-[46px] shrink-0 overflow-hidden rounded-full ring-2 ring-volt ring-offset-[3px] ring-offset-ink">
              <Image
                src="/images/kieren.jpg"
                alt="Kieren Payne, owner and head coach"
                fill
                sizes="46px"
                className="object-cover"
              />
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block text-[15px] font-bold text-chalk sm:text-[15.5px]">
                Coached by Kieren
              </span>
              <span className="mt-0.5 block text-[13.5px] text-stone-2">
                Owner &amp; head coach
              </span>
            </span>
          </div>
          <span aria-hidden className="h-10 w-px shrink-0 bg-white/[0.12]" />
          <div className="min-w-0 leading-tight">
            <span
              className="flex gap-[6px] text-volt"
              role="img"
              aria-label="Rated 5 out of 5"
            >
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} aria-hidden className="size-[14px] fill-current" />
              ))}
            </span>
            <a
              href={site.reviews.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1.5 block text-[13.5px] text-stone-2 underline decoration-white/20 underline-offset-[3px] transition-colors duration-200 hover:text-chalk hover:decoration-volt"
            >
              <b className="font-bold text-chalk">{site.reviews.rating}</b> from{" "}
              {site.reviews.count} Google reviews
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>

      {/* ---------- Photo collage ---------- */}
      <HeroCollage />
    </section>
  );
}
