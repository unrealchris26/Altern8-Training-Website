import Image from "next/image";
import Link from "next/link";
import { coaches } from "@/lib/coaches";

/*
  Homepage "Meet the coaches". Name, role and photo come from the same coach
  list as the Our Team page; each whole card links to that coach's profile
  there (/our-team#<id>).
*/
export function MeetTheCoaches() {
  return (
    <section
      aria-labelledby="coaches-title"
      className="bg-[#111111] px-[max(5vw,20px)] py-[72px] max-sm:py-14 font-inter leading-[normal] text-[#F5F3EE]"
    >
      <div className="mx-auto flex max-w-[1216px] flex-col gap-14">
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
          <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-5 max-sm:items-center max-sm:text-center">
            <div className="flex items-center gap-3">
              <div className="flex size-8 items-center justify-center rounded-full bg-[#3A3205]">
                <svg
                  aria-hidden
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FBCE07"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="9" cy="8" r="3.5" />
                  <path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5" />
                  <path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18.5 14.8c1.6.8 2.6 2.6 3 5.2" />
                </svg>
              </div>
              <div className="text-[15px] text-[#C9C6BF]">Your coaches</div>
            </div>
            <h2
              id="coaches-title"
              className="m-0 font-sans text-[clamp(40px,6vw,64px)] font-extrabold leading-none tracking-[-0.035em] max-sm:text-balance"
            >
              Coached by people who <span className="text-volt">know your name.</span>
            </h2>
          </div>
          <div className="flex min-w-0 flex-[0_1_340px] flex-col gap-3.5 max-sm:items-center max-sm:text-center">
            <p className="m-0 text-[17px] leading-[1.6] text-[#C9C6BF]">
              Qualified coaches run every session, in the studio and at the park.
            </p>
            <Link
              href="/our-team"
              className="text-[15px] font-semibold text-volt underline transition-colors duration-200 hover:text-[#FFE066]"
            >
              Meet the whole team →
            </Link>
          </div>
        </div>

        <ul className="m-0 grid list-none grid-cols-4 gap-6 p-0 max-[901px]:grid-cols-2 max-[901px]:gap-x-3 max-[901px]:gap-y-5">
          {coaches.map((c) => {
            const role = c.cardRole ?? c.role;
            return (
              <li key={c.id} className="min-w-0">
                <Link
                  href={`/our-team#${c.id}`}
                  aria-label={`${c.name}, ${role.replaceAll(" & ", " and ")}: read profile`}
                  className="group flex h-full min-w-0 flex-col gap-4 text-[#F5F3EE] no-underline focus-visible:rounded-[24px] focus-visible:outline-3 focus-visible:outline-offset-[6px] focus-visible:outline-volt"
                >
                  <span className="block overflow-hidden rounded-[24px]">
                    <Image
                      src={c.photo}
                      alt={c.name}
                      width={768}
                      height={768}
                      loading="lazy"
                      sizes="(max-width: 901px) 46vw, 286px"
                      className="block aspect-[4/5] w-full object-cover object-[center_30%] transition-transform duration-[400ms] ease-[ease] group-hover:scale-[1.04]"
                    />
                  </span>
                  <span className="flex items-start justify-between gap-3">
                    <span className="flex min-w-0 flex-col gap-1">
                      <span className="font-sans text-[24px] font-extrabold tracking-[-0.02em]">
                        {c.name}
                      </span>
                      <span className="text-[14px] text-[#A9A69F]">{role}</span>
                      <span className="mt-1.5 text-[14px] leading-[1.45] text-[#E6E3DC]">
                        {c.credential}
                      </span>
                    </span>
                    <span className="inline-flex size-[42px] flex-none items-center justify-center rounded-full border border-[#3A3A3A] text-[#F5F3EE] transition-colors duration-200 group-hover:border-volt group-hover:bg-volt group-hover:text-[#111111]">
                      <svg
                        aria-hidden
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M7 17L17 7M8 7h9v9" />
                      </svg>
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
