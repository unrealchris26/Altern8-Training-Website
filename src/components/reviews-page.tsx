import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { type GoogleReview, googleReviews, reviewsPage } from "@/lib/reviews";
import { site } from "@/lib/site";

const EYEBROW = "m-0 font-sans font-xwide text-[13px] font-bold uppercase tracking-[0.16em]";
const H2 =
  "m-0 font-sans text-[clamp(40px,5vw,60px)] font-extrabold leading-[1] tracking-[-0.045em] text-balance";
const SECTION = "px-[max(5vw,20px)]";
const INNER = "mx-auto w-full max-w-[1216px]";

// Links open in a new tab once they're real URLs (the TODO placeholders
// are in-page "#..." links until then).
const external = (href: string) =>
  href.startsWith("http") ? ({ target: "_blank", rel: "noopener noreferrer" } as const) : {};

function Stars({ className = "", size = 16 }: { className?: string; size?: number }) {
  return (
    <span role="img" aria-label="5 out of 5 stars" className={`inline-flex gap-0.5 ${className}`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} aria-hidden width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 17.3l6.2 3.7-1.6-7 5.4-4.7-7.2-.6L12 2 9.2 8.7l-7.2.6 5.4 4.7-1.6 7z" />
        </svg>
      ))}
    </span>
  );
}

/** Member photo, or their initial on a neutral circle if there's no photo. */
function Avatar({ review, size }: { review: GoogleReview; size: number }) {
  if (review.photo) {
    return (
      <Image
        src={review.photo}
        alt=""
        width={size}
        height={size}
        sizes={`${size}px`}
        className="flex-none rounded-full object-cover"
        style={{ width: size, height: size }}
      />
    );
  }
  return (
    <span
      aria-hidden
      className="grid flex-none place-items-center rounded-full bg-[#2A2A2A] font-sans font-bold text-[#F5F3EE]"
      style={{ width: size, height: size, fontSize: size * 0.42 }}
    >
      {review.name.charAt(0)}
    </span>
  );
}

function ExternalNote({ href }: { href: string }) {
  return href.startsWith("http") ? <span className="sr-only"> (opens in a new tab)</span> : null;
}

function Arrow() {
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
      className="flex-none transition-transform duration-300 ease-[ease] group-hover:translate-x-1 motion-reduce:transition-none"
    >
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  );
}

function ReviewCard({ review, highlight }: { review: GoogleReview; highlight: boolean }) {
  return (
    <figure
      className={`m-0 mb-5 flex break-inside-avoid flex-col gap-5 rounded-[24px] p-7 max-sm:p-6 ${
        highlight ? "bg-volt text-[#111111]" : "border border-[#2A2A2A] bg-[#1A1A1A]"
      }`}
    >
      <Stars className={highlight ? "text-[#111111]" : "text-volt"} />
      <blockquote className="m-0">
        <p className={`m-0 text-[17px] leading-[1.7] ${highlight ? "text-[#111111]" : "text-[#E6E3DC]"}`}>
          {review.text}
        </p>
      </blockquote>
      <figcaption
        className={`flex items-center gap-3 border-t pt-5 ${
          highlight ? "border-[#111111]/15" : "border-[#2A2A2A]"
        }`}
      >
        <Avatar review={review} size={44} />
        <span className="flex min-w-0 flex-col gap-0.5">
          <span className="text-[15px] font-bold">{review.name}</span>
          <span className={`text-[13px] ${highlight ? "text-[#3B3207]" : "text-[#A9A69F]"}`}>
            Google review
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

function BlackPill({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="pressable inline-flex items-center gap-4 rounded-full bg-[#111111] py-2 pl-7 pr-2 text-[16px] font-semibold text-volt hover:bg-[#222222] max-sm:w-full max-sm:justify-between"
    >
      {children}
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
  );
}

export function ReviewsPage() {
  const { rating, reviewCount, googleReviewsUrl, leaveReviewUrl } = reviewsPage;
  const featured = googleReviews.find((r) => r.name === reviewsPage.featured);
  const rest = googleReviews.filter((r) => r !== featured);

  return (
    <div className="bg-[#111111] font-inter leading-[normal] text-[#F5F3EE]">
      {/* 1. Hero */}
      <section aria-labelledby="reviews-title" className={`${SECTION} pb-20 pt-20 max-sm:pb-14 max-sm:pt-12`}>
        <div className={`${INNER} flex flex-wrap items-end justify-between gap-x-16 gap-y-10`}>
          <div className="flex min-w-0 max-w-[760px] flex-[1_1_480px] flex-col gap-6">
            <p className={`${EYEBROW} text-volt`}>Reviews · St Ives</p>
            <h1
              id="reviews-title"
              className="m-0 font-sans text-[clamp(52px,7vw,96px)] font-extrabold leading-[0.94] tracking-[-0.05em] text-balance"
            >
              Real members. <span className="text-volt">Real words.</span>
            </h1>
            <p className="m-0 max-w-[44ch] text-[20px] leading-[1.6] text-[#C9C6BF]">
              Don&rsquo;t just take our word for it. Here&rsquo;s what members say about training
              at Altern8.
            </p>
          </div>

          <div className="flex w-full max-w-[380px] flex-col gap-6 rounded-[28px] border border-[#2A2A2A] bg-[#1A1A1A] p-8 max-sm:max-w-none max-sm:p-6">
            <div className="flex items-center gap-5">
              <span className="font-sans text-[88px] font-extrabold leading-[0.85] tracking-[-0.05em] text-volt">
                {rating}
              </span>
              <span className="flex flex-col gap-2">
                <Stars className="text-volt" size={18} />
                <span className="text-[14px] leading-[1.4] text-[#C9C6BF]">
                  From {reviewCount} Google reviews
                </span>
              </span>
            </div>
            <div className="flex flex-col gap-4">
              <a
                href={googleReviewsUrl}
                {...external(googleReviewsUrl)}
                className="pressable group flex h-14 items-center justify-center gap-3 rounded-full bg-volt px-6 text-[16px] font-semibold text-[#111111] hover:bg-volt-hi"
              >
                Read all reviews on Google
                <ExternalNote href={googleReviewsUrl} />
                <Arrow />
              </a>
              <a
                href={leaveReviewUrl}
                {...external(leaveReviewUrl)}
                className="self-center text-[14px] text-[#C9C6BF] underline underline-offset-4 transition-colors duration-200 hover:text-[#F5F3EE]"
              >
                Already a member? Leave us a review
                <ExternalNote href={leaveReviewUrl} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured review */}
      {featured && (
        <section aria-label="Featured review" className={`${SECTION} pb-28 max-sm:pb-20`}>
          <div className={`${INNER} grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]`}>
            <figure className="m-0 flex min-w-0 flex-col justify-between gap-10 rounded-[32px] bg-volt p-[clamp(32px,4.5vw,60px)] text-[#111111]">
              <div className="flex flex-col gap-6">
                <p className={`${EYEBROW} text-[#111111]`}>Featured review</p>
                <blockquote className="m-0">
                  <p className="m-0 font-sans text-[clamp(26px,2.6vw,36px)] font-extrabold leading-[1.22] tracking-[-0.035em]">
                    &ldquo;{featured.text}&rdquo;
                  </p>
                </blockquote>
              </div>
              <figcaption className="flex items-center gap-4">
                <Avatar review={featured} size={56} />
                <span className="flex min-w-0 flex-col gap-1">
                  <span className="text-[16px] font-bold">{featured.name}</span>
                  <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-[#3B3207]">
                    <Stars className="text-[#111111]" size={14} />
                    Google review
                  </span>
                </span>
              </figcaption>
            </figure>
            <div className="relative min-h-[420px] overflow-hidden rounded-[32px] bg-[#1A1A1A]">
              <Image
                src="/images/studio-floor.jpg"
                alt="Members training together on mats in the Altern8 studio"
                fill
                sizes="(min-width: 1024px) 400px, 90vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>
      )}

      {/* 3. All reviews: masonry columns (3 / 2 / 1), cards never split. */}
      <section aria-labelledby="all-title" className={`${SECTION} pb-28 max-sm:pb-20`}>
        <div className={`${INNER} flex flex-col gap-10`}>
          <div className="grid items-end gap-x-16 gap-y-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,46ch)]">
            <div className="flex min-w-0 flex-col gap-4">
              <p className={`${EYEBROW} text-[#8A877F]`}>From our members</p>
              <h2 id="all-title" className={H2}>
                Every age. <span className="text-volt xl:block">Every fitness level.</span>
              </h2>
            </div>
            <p className="m-0 max-w-[46ch] text-[16px] leading-[1.6] text-[#A9A69F]">
              Every class coached, every move adapted. Here&rsquo;s how that feels from the other
              side.
            </p>
          </div>
          <div className="columns-1 gap-5 min-[640px]:columns-2 min-[1000px]:columns-3 [&>*:last-child]:mb-0">
            {rest.map((r) => (
              <ReviewCard key={r.name} review={r} highlight={r.name === reviewsPage.highlighted} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Yellow CTA band */}
      <section aria-labelledby="write-title" className={`${SECTION} pb-[112px] max-sm:pb-20`}>
        <div
          className={`${INNER} flex flex-col items-start gap-6 rounded-[36px] bg-volt p-[clamp(32px,5vw,64px)] text-[#111111]`}
        >
          <h2 id="write-title" className={`${H2} text-[#111111]`}>
            Write your own story.
          </h2>
          <p className="m-0 max-w-[58ch] text-[18px] leading-[1.6] text-[#2B2503]">
            Book a free chat with our team and find the right fit for you: one-on-one, small group,
            nutrition support, indoors or out.
          </p>
          <div className="mt-2 max-sm:w-full">
            <BlackPill href={site.bookAChatHref}>Book a free chat</BlackPill>
          </div>
        </div>
      </section>
    </div>
  );
}
