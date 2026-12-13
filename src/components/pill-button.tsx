import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";

/**
 * Yellow pill with a black arrow disc, used in the homepage sections below
 * the marquee (8px inset, 44px disc). Layout and type size per placement
 * come in through className. Internal routes go through next/link.
 */
export function PillButton({
  href,
  className = "",
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  const cls = `pressable items-center rounded-full bg-volt p-2 font-semibold text-[#111111] hover:bg-volt-hi ${className}`;
  const content = (
    <>
      {children}
      <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-[#111111]">
        <svg
          aria-hidden
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#FBCE07"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </span>
    </>
  );
  return href.startsWith("/") ? (
    <Link href={href} className={cls}>
      {content}
    </Link>
  ) : (
    <a href={href} className={cls}>
      {content}
    </a>
  );
}

/** "Claim my 4-week intro": same destination as the hero's button. */
export function ClaimIntroButton({ className = "" }: { className?: string }) {
  return (
    <PillButton href={site.claimIntroHref} className={className}>
      Claim my 4-week intro
    </PillButton>
  );
}
