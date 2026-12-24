// Shared building blocks for the Resources pages (Free Recipes, Blog) and
// their posts: hero, featured card, card grid, pagination and CTA band.

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { formatDate } from "@/lib/dates";
import { site } from "@/lib/site";

export const EYEBROW = "m-0 font-sans font-xwide text-[13px] font-bold uppercase tracking-[0.16em]";
export const H2 =
  "m-0 font-sans text-[clamp(40px,5vw,60px)] font-extrabold leading-[1] tracking-[-0.045em] text-balance";
export const H3 = "m-0 font-sans text-[30px] font-extrabold leading-[1.08] tracking-[-0.04em]";
export const SECTION = "px-[max(5vw,20px)]";
export const INNER = "mx-auto w-full max-w-[1216px]";
export const CARD = "border border-[#2A2A2A] bg-[#1A1A1A]";
export const PILL =
  "pressable inline-flex h-11 items-center justify-center whitespace-nowrap rounded-full px-5 text-[15px] font-semibold";
const OUTLINE = "border border-[#2A2A2A] text-[#F5F3EE] hover:border-volt hover:text-volt";
const ZOOM =
  "transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100";

export { formatDate };

// Blog titles run long; these get a smaller size so they stay a few lines.
const isLong = (title: string) => title.length > 44;

export type Photo = { src: string; width: number; height: number };

/** One card: a recipe or an article. */
export type CardItem = {
  href: string;
  title: string;
  /** YYYY-MM-DD */
  date: string;
  /** Extra eyebrow text after the date, e.g. "4 min read". */
  meta?: string;
  intro: string;
  image?: Photo;
  /** CSS object-position for the crop. */
  focus?: string;
};

export function Arrow({ back = false }: { back?: boolean }) {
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
        back ? "group-hover:-translate-x-1" : "group-hover:translate-x-1"
      }`}
    >
      <path d={back ? "M20 12H4M10 6l-6 6 6 6" : "M4 12h16M14 6l6 6-6 6"} />
    </svg>
  );
}

function DateLine({ item }: { item: CardItem }) {
  return (
    <>
      <time dateTime={item.date} className="whitespace-nowrap">
        {formatDate(item.date)}
      </time>
      {item.meta && (
        <>
          {" · "}
          <span className="whitespace-nowrap">{item.meta}</span>
        </>
      )}
    </>
  );
}

/** Pill links between the Resources pages. */
const RESOURCE_LINKS = [
  { key: "recipes", label: "All recipes", href: site.resources.recipesHref },
  { key: "blog", label: "Blog", href: site.resources.blogHref },
  { key: "faq", label: "FAQ", href: site.resources.faqHref },
] as const;

export function ResourcesHero({
  eyebrow,
  title,
  sub,
  active,
  onFirstPage,
}: {
  eyebrow: string;
  title: ReactNode;
  sub: ReactNode;
  active: (typeof RESOURCE_LINKS)[number]["key"];
  /** Page 1 of the listing (the pill is the current page). */
  onFirstPage: boolean;
}) {
  return (
    <section aria-labelledby="resources-title" className={`${SECTION} pb-20 pt-20 max-sm:pb-14 max-sm:pt-12`}>
      <div className={`${INNER} flex flex-wrap items-end justify-between gap-x-16 gap-y-9`}>
        <div className="flex min-w-0 max-w-[780px] flex-[1_1_520px] flex-col gap-6">
          <p className={`${EYEBROW} text-volt`}>{eyebrow}</p>
          <h1
            id="resources-title"
            className="m-0 font-sans text-[clamp(52px,7vw,96px)] font-extrabold leading-[0.94] tracking-[-0.05em]"
          >
            {title}
          </h1>
          <p className="m-0 max-w-[46ch] text-[20px] leading-[1.6] text-[#C9C6BF]">{sub}</p>
        </div>
        <nav aria-label="Resources">
          <ul className="m-0 flex list-none flex-wrap gap-2.5 p-0">
            {RESOURCE_LINKS.map((l) => {
              const isActive = l.key === active;
              const cls = `${PILL} ${isActive ? "bg-[#F5F3EE] text-[#111111] hover:bg-white" : OUTLINE}`;
              return (
                <li key={l.key}>
                  {l.href.startsWith("/") ? (
                    <Link
                      href={l.href}
                      aria-current={isActive ? (onFirstPage ? "page" : "true") : undefined}
                      className={cls}
                    >
                      {l.label}
                    </Link>
                  ) : (
                    <a href={l.href} className={cls}>
                      {l.label}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </section>
  );
}

export function FeaturedCard({
  item,
  eyebrow,
  cta,
}: {
  item: CardItem;
  eyebrow: string;
  cta: string;
}) {
  return (
    <section aria-labelledby="latest-title" className={`${SECTION} pb-24 max-sm:pb-16`}>
      <div className={INNER}>
        <Link
          href={item.href}
          className={`${CARD} group grid overflow-hidden rounded-[32px] ${
            item.image ? "min-[880px]:grid-cols-[57fr_43fr]" : ""
          }`}
        >
          {item.image && (
            <div className="relative aspect-[4/3] overflow-hidden min-[880px]:aspect-auto min-[880px]:min-h-[440px]">
              <Image
                src={item.image.src}
                alt={item.title}
                fill
                preload
                sizes="(min-width: 1360px) 693px, (min-width: 880px) 57vw, 100vw"
                className={`object-cover ${ZOOM}`}
                style={{ objectPosition: item.focus }}
              />
            </div>
          )}
          <div className="flex min-w-0 flex-col justify-center gap-5 p-[clamp(28px,4vw,56px)]">
            <p className={`${EYEBROW} text-[12px] text-volt`}>
              {eyebrow} · <DateLine item={item} />
            </p>
            <h2
              id="latest-title"
              className={`m-0 font-sans font-extrabold leading-[1.02] tracking-[-0.045em] text-balance ${
                isLong(item.title) ? "text-[clamp(30px,2.8vw,40px)]" : "text-[clamp(34px,3.6vw,52px)]"
              }`}
            >
              {item.title}
            </h2>
            <p className="m-0 text-[18px] leading-[1.6] text-[#C9C6BF]">{item.intro}</p>
            <span
              className={`${PILL} mt-2 h-14 gap-3 self-start bg-volt px-7 text-[16px] text-[#111111] group-hover:bg-volt-hi`}
            >
              {cta}
              <Arrow />
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}

export function Card({ item, cta }: { item: CardItem; cta: string }) {
  return (
    <li className="flex min-w-0">
      <Link href={item.href} className={`${CARD} group flex w-full flex-col overflow-hidden rounded-[24px]`}>
        {item.image && (
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={item.image.src}
              alt={item.title}
              fill
              loading="lazy"
              sizes="(min-width: 1360px) 392px, (min-width: 1000px) 30vw, (min-width: 640px) 45vw, 100vw"
              className={`object-cover ${ZOOM}`}
              style={{ objectPosition: item.focus }}
            />
          </div>
        )}
        <div className="flex flex-1 flex-col gap-3 p-6">
          <p className={`${EYEBROW} text-[11px] text-[#8A877F]`}>
            <DateLine item={item} />
          </p>
          <h3 className="m-0 font-sans text-[24px] font-extrabold leading-[1.12] tracking-[-0.035em] text-balance">
            {item.title}
          </h3>
          <p className="m-0 text-[15px] leading-[1.6] text-[#A9A69F]">{item.intro}</p>
          <span className="mt-auto inline-flex items-center gap-2 self-start pt-3 text-[15px] font-semibold text-volt group-hover:text-volt-hi">
            {cta}
            <Arrow />
          </span>
        </div>
      </Link>
    </li>
  );
}

export function CardGrid({ items, cta }: { items: readonly CardItem[]; cta: string }) {
  return (
    <ul className="m-0 grid list-none grid-cols-1 gap-5 p-0 min-[640px]:grid-cols-2 min-[1000px]:grid-cols-3">
      {items.map((item) => (
        <Card key={item.href} item={item} cta={cta} />
      ))}
    </ul>
  );
}

// Page numbers to show: all of them up to 7, else the first, the last and
// the current page with its neighbours, with gaps (null) between.
function pageWindow(page: number, pages: number): (number | null)[] {
  if (pages <= 7) return Array.from({ length: pages }, (_, i) => i + 1);
  const keep = new Set([1, pages, page - 1, page, page + 1].filter((n) => n >= 1 && n <= pages));
  if (page <= 3) [2, 3, 4].forEach((n) => keep.add(n));
  if (page >= pages - 2) [pages - 3, pages - 2, pages - 1].forEach((n) => keep.add(n));
  const list = [...keep].sort((x, y) => x - y);
  const out: (number | null)[] = [];
  list.forEach((n, i) => {
    if (i > 0 && n - list[i - 1] > 1) out.push(n - list[i - 1] === 2 ? n - 1 : null);
    out.push(n);
  });
  return out;
}

export function Pagination({
  page,
  pages,
  href,
  label,
}: {
  page: number;
  pages: number;
  href: (page: number) => string;
  label: string;
}) {
  if (pages < 2) return null;
  const ROUND =
    "pressable inline-flex size-[46px] items-center justify-center rounded-full text-[15px] font-semibold";
  return (
    <nav aria-label={label} className="flex justify-center">
      <ul className="m-0 flex list-none flex-wrap items-center justify-center gap-2.5 p-0">
        {pageWindow(page, pages).map((n, i) =>
          n === null ? (
            <li key={`gap-${i}`} aria-hidden className="px-1 text-[15px] text-[#8A877F]">
              …
            </li>
          ) : (
          <li key={n}>
            <Link
              href={href(n)}
              aria-label={`Page ${n}`}
              aria-current={n === page ? "page" : undefined}
              className={n === page ? `${ROUND} bg-volt text-[#111111]` : `${ROUND} ${OUTLINE}`}
            >
              {n}
            </Link>
          </li>
          ),
        )}
        {page < pages && (
          <li>
            <Link href={href(page + 1)} rel="next" className={`${PILL} group h-[46px] gap-2 ${OUTLINE}`}>
              Next
              <Arrow />
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
}

/** "More from …" header row plus a card grid and optional pagination. */
export function CardSection({
  id,
  title,
  aside,
  children,
}: {
  id: string;
  title: ReactNode;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className={`${SECTION} pb-6`}>
      <div className={`${INNER} flex flex-col gap-9`}>
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <h2 id={id} className={H2}>
            {title}
          </h2>
          {aside}
        </div>
        {children}
      </div>
    </section>
  );
}

/** Outline pill back to a listing, for the header row of "More from …". */
export function AllLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className={`${PILL} group gap-2 ${OUTLINE}`}>
      {children}
      <Arrow />
    </Link>
  );
}

export function CtaBand({
  title,
  sub,
  link,
}: {
  title: string;
  sub: string;
  link: { label: string; href: string };
}) {
  return (
    <section aria-labelledby="cta-title" className={`${SECTION} pb-[112px] pt-[72px] max-sm:pb-20 max-sm:pt-14`}>
      <div
        className={`${INNER} flex flex-col items-start gap-6 rounded-[36px] bg-volt p-[clamp(32px,5vw,64px)] text-[#111111]`}
      >
        <h2 id="cta-title" className={`${H2} text-[#111111]`}>
          {title}
        </h2>
        <p className="m-0 max-w-[58ch] text-[18px] leading-[1.6] text-[#2B2503]">{sub}</p>
        <div className="mt-2 flex flex-wrap items-center gap-x-8 gap-y-5 max-sm:w-full">
          <Link
            href={site.bookAChatHref}
            className="pressable inline-flex items-center gap-4 rounded-full bg-[#111111] py-2 pl-7 pr-2 text-[16px] font-semibold text-volt hover:bg-[#222222] max-sm:w-full max-sm:justify-between"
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
          <Link
            href={link.href}
            className="text-[16px] font-semibold text-[#111111] underline decoration-2 underline-offset-4 hover:decoration-[#111111]/50"
          >
            {link.label}
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Back link at the top of a post. */
export function BackLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 self-start text-[15px] font-semibold text-[#A9A69F] hover:text-volt"
    >
      <Arrow back />
      {children}
    </Link>
  );
}

/** Two-column post hero: text on the left, photo on the right. */
export function PostHero({
  back,
  eyebrow,
  title,
  children,
  image,
  focus,
}: {
  back: ReactNode;
  eyebrow: ReactNode;
  title: string;
  children?: ReactNode;
  image?: Photo;
  focus?: string;
}) {
  return (
    <section aria-labelledby="post-title" className={`${SECTION} pb-20 pt-16 max-sm:pb-14 max-sm:pt-10`}>
      <div
        className={`${INNER} grid items-end gap-x-16 gap-y-10 ${
          image ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]" : ""
        }`}
      >
        <div className="flex min-w-0 flex-col gap-6">
          {back}
          <p className={`${EYEBROW} text-volt`}>{eyebrow}</p>
          <h1
            id="post-title"
            className={`m-0 font-sans font-extrabold leading-[1] tracking-[-0.05em] text-balance ${
              isLong(title) ? "text-[clamp(34px,3.8vw,54px)]" : "text-[clamp(40px,5vw,72px)]"
            }`}
          >
            {title}
          </h1>
          {children}
        </div>
        {image && (
          <div className="relative aspect-[4/3] min-w-0 overflow-hidden rounded-[32px] border border-[#2A2A2A] bg-[#1A1A1A]">
            <Image
              src={image.src}
              alt={title}
              fill
              preload
              sizes="(min-width: 1360px) 576px, (min-width: 1024px) 45vw, 100vw"
              className="object-cover"
              style={{ objectPosition: focus }}
            />
          </div>
        )}
      </div>
    </section>
  );
}

/** Page wrapper: dark background and body type. */
export function ResourcesShell({ children }: { children: ReactNode }) {
  return <div className="bg-[#111111] font-inter leading-[normal] text-[#F5F3EE]">{children}</div>;
}
