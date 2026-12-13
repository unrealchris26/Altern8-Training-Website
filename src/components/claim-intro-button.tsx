import { site } from "@/lib/site";

/**
 * Yellow "Claim my 4-week intro" pill used in the homepage sections below
 * the marquee. Same destination as the hero's button; sized to the approved
 * section design (8px inset, 44px arrow disc). Layout and type size per
 * placement come in through className.
 */
export function ClaimIntroButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={site.claimIntroHref}
      className={`pressable items-center rounded-full bg-volt p-2 font-semibold text-[#111111] hover:bg-volt-hi ${className}`}
    >
      Claim my 4-week intro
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
    </a>
  );
}
