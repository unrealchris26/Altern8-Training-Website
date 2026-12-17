"use client";

import Image from "next/image";
import { type KeyboardEvent, useEffect, useId, useRef, useState } from "react";
import { coaches } from "@/lib/coaches";
import { site } from "@/lib/site";
import { ClaimIntroButton } from "./pill-button";

const EYEBROW = "font-sans font-xwide text-[13px] font-bold tracking-[0.16em] text-volt";

/*
  Coach picker: the cards are tabs, the profile below is the tab panel.
  Every coach's panel is in the HTML (the unselected ones are hidden), so
  search engines read all four bios. Arrow keys, Home and End move between
  coaches and select as they go.

  The URL hash names the open coach (/our-team#karin), so a coach can be
  linked to or shared: the homepage coach cards link here that way.
*/
export function OurTeam() {
  const [selected, setSelected] = useState(coaches[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();
  const tabId = (id: string) => `${uid}-tab-${id}`;
  const panelId = (id: string) => `${uid}-panel-${id}`;
  const tablistRef = useRef<HTMLDivElement>(null);

  // Open the coach named in the hash, on load and whenever the hash changes,
  // and bring the coach cards into view.
  useEffect(() => {
    const openFromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!coaches.some((c) => c.id === id)) return;
      setSelected(id);
      requestAnimationFrame(() => tablistRef.current?.scrollIntoView({ block: "start" }));
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  // Select a coach and put them in the URL without moving the page.
  const select = (id: string) => {
    setSelected(id);
    window.history.replaceState(null, "", `#${id}`);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = coaches.findIndex((c) => c.id === selected);
    const last = coaches.length - 1;
    const next =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? (i === last ? 0 : i + 1)
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? (i === 0 ? last : i - 1)
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? last
              : null;
    if (next === null) return;
    e.preventDefault();
    select(coaches[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="bg-[#111111] font-inter leading-[normal] text-[#F5F3EE]">
      <section className="px-[max(5vw,20px)] pt-[88px] max-sm:pt-14">
        <div className="mx-auto flex max-w-[1216px] flex-col gap-12">
          <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
            <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-5">
              <span className={EYEBROW}>OUR TEAM</span>
              <h1 className="m-0 font-sans text-[72px] font-extrabold leading-[0.98] tracking-[-0.04em] max-sm:text-[48px] max-sm:text-balance">
                The people behind <span className="text-volt">every session.</span>
              </h1>
            </div>
            <p className="m-0 min-w-0 flex-[0_1_400px] text-[17px] leading-[1.65] text-[#C9C6BF]">
              Qualified trainers, not just gym instructors. Tap a coach to read their story.
            </p>
          </div>

          <div
            ref={tablistRef}
            role="tablist"
            aria-label="Coaches"
            onKeyDown={onKeyDown}
            className="grid scroll-mt-6 grid-cols-4 gap-4 max-[821px]:grid-cols-2 max-[821px]:gap-2.5"
          >
            {coaches.map((c, i) => {
              const on = c.id === selected;
              return (
                <button
                  key={c.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={tabId(c.id)}
                  aria-selected={on}
                  aria-controls={panelId(c.id)}
                  tabIndex={on ? 0 : -1}
                  onClick={() => select(c.id)}
                  className={[
                    "flex min-w-0 cursor-pointer flex-col overflow-hidden rounded-[24px] text-left transition-[background-color,color,box-shadow] duration-200 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-volt",
                    on
                      ? "bg-volt text-[#111111] shadow-[0_0_0_2px_#FBCE07]"
                      : "bg-[#1A1A1A] text-[#F5F3EE] shadow-[0_0_0_1px_#2A2A2A]",
                  ].join(" ")}
                >
                  <Image
                    src={c.photo}
                    alt={c.name}
                    width={768}
                    height={768}
                    sizes="(max-width: 821px) 46vw, 296px"
                    className="block aspect-[4/5] w-full object-cover object-[center_30%]"
                  />
                  <span className="flex items-center justify-between gap-3 px-[18px] py-4">
                    <span className="flex min-w-0 flex-col gap-0.5">
                      <span className="font-sans text-[20px] font-extrabold tracking-[-0.02em]">
                        {c.name}
                      </span>
                      <span className="text-[13px] opacity-80">{c.role}</span>
                    </span>
                    <span aria-hidden className="text-[22px] font-semibold">
                      {on ? "–" : "+"}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {coaches.map((c) => (
            <div
              key={c.id}
              role="tabpanel"
              id={panelId(c.id)}
              aria-labelledby={tabId(c.id)}
              hidden={c.id !== selected}
              tabIndex={0}
              className="flex flex-wrap gap-x-14 gap-y-10 rounded-[32px] border border-[#2A2A2A] bg-[#1A1A1A] p-[clamp(24px,4vw,48px)] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-volt"
            >
              <div className="flex min-w-0 flex-[3_1_460px] flex-col gap-5">
                <span className={`${EYEBROW} uppercase`}>{c.role}</span>
                <h2 className="m-0 font-sans text-[48px] font-extrabold leading-none tracking-[-0.03em] max-sm:text-[38px]">
                  {c.nick ? `${c.name} (${c.nick})` : c.name}
                </h2>
                <div className="flex flex-col gap-5">
                  {c.bio.map((p) => (
                    <p key={p} className="m-0 text-[17px] leading-[1.7] text-[#C9C6BF]">
                      {p}
                    </p>
                  ))}
                </div>
              </div>
              <div className="flex min-w-0 flex-[2_1_320px] flex-col gap-4">
                <div className="flex flex-col gap-3.5 rounded-[20px] border border-[#2A2A2A] bg-[#111111] p-6">
                  <h3 className="m-0 text-[13px] font-semibold text-volt">
                    Qualifications &amp; experience
                  </h3>
                  <ul className="m-0 flex list-none flex-col gap-3.5 p-0">
                    {c.qualifications.map((q) => (
                      <li key={q} className="flex items-start gap-3">
                        <span className="mt-px inline-flex size-[22px] flex-none items-center justify-center rounded-full bg-volt">
                          <svg
                            aria-hidden
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#111111"
                            strokeWidth="3.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                        </span>
                        <span className="text-[15px] leading-[1.5] text-[#E6E3DC]">{q}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col gap-2 rounded-[20px] bg-volt p-6 text-[#111111]">
                  <h3 className="m-0 text-[13px] font-bold">Outside the gym</h3>
                  <p className="m-0 text-[16px] leading-[1.6]">{c.outside}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-[max(5vw,20px)] pb-[120px] pt-24 max-sm:pb-20 max-sm:pt-16">
        <div className="mx-auto flex max-w-[1216px] flex-wrap items-center justify-between gap-x-12 gap-y-6 border-t border-[#222222] pt-14">
          <h2 className="m-0 min-w-0 flex-[1_1_420px] font-sans text-[44px] font-extrabold leading-[1.05] tracking-[-0.03em] max-sm:text-[36px]">
            Ready to train with <span className="text-volt">the team?</span>
          </h2>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3.5">
            <ClaimIntroButton className="inline-flex gap-4 whitespace-nowrap pl-7 text-[17px]" />
            <a
              href={site.chatWithTeamHref}
              className="text-[17px] font-semibold text-volt underline transition-colors duration-200 hover:text-[#FFE066]"
            >
              Book a chat with our team
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
