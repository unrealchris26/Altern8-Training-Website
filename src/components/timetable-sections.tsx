import Link from "next/link";
import { site } from "@/lib/site";
import { Arrow, INNER, PILL, SECTION } from "./timetable-ui";

/** Yellow "New to Altern8?" band at the bottom of /timetable. */
export function NewToAltern8() {
  return (
    <section aria-labelledby="new-title" className={`${SECTION} pb-[120px] max-sm:pb-20`}>
      <div
        className={`${INNER} flex flex-wrap items-center justify-between gap-x-8 gap-y-5 rounded-[24px] bg-volt px-9 py-8 text-[#111111] max-sm:px-6 max-sm:py-7`}
      >
        <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-1.5">
          <h2
            id="new-title"
            className="m-0 font-sans text-[30px] font-extrabold leading-[1.1] tracking-[-0.04em]"
          >
            New to Altern8?
          </h2>
          <p className="m-0 text-[16px] leading-[1.5] text-[#2B2503]">
            Start with the 4-week intro: unlimited sessions on this timetable.
          </p>
        </div>
        <Link
          href={site.bookAChatHref}
          className={`${PILL} h-[52px] bg-[#111111] text-volt hover:bg-[#222222] max-sm:w-full`}
        >
          Get started today
          <Arrow />
        </Link>
      </div>
    </section>
  );
}
