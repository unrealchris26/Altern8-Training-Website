// Shared class names for the /timetable page sections.

export const EYEBROW =
  "m-0 font-sans font-xwide text-[11px] font-semibold uppercase tracking-[0.22em]";
/** Day name ("Monday") and "Book your spot." */
export const H2 =
  "m-0 font-sans text-[clamp(30px,3.4vw,44px)] font-bold leading-[1.05] tracking-[-0.04em]";
export const SECTION = "px-[max(5vw,20px)]";
export const INNER = "mx-auto w-full max-w-[1216px]";
export const CARD =
  "rounded-[28px] border border-[#242424] bg-[#161616] p-[clamp(20px,3.5vw,44px)]";

export const PILL =
  "pressable group inline-flex h-14 items-center justify-center gap-3 whitespace-nowrap rounded-full px-7 text-[16px] font-semibold";

/** Scroll to a section, smoothly unless the visitor prefers reduced motion. */
export function scrollToSection(id: string) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

export function Arrow() {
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
