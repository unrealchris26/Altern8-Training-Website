"use client";

import { type KeyboardEvent, useRef, useState, useSyncExternalStore } from "react";
import {
  DAYS,
  type Day,
  type Loc,
  type Part,
  type Session,
  focusesOn,
  plural,
  sessionsOn,
} from "@/lib/timetable";
import { Arrow, CARD, EYEBROW, H2, INNER, SECTION, scrollToSection } from "./timetable-ui";

/* ---------- Selected day, kept in the URL hash (/timetable#tue) ---------- */

const subscribeHash = (cb: () => void) => {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
};
const dayFromHash = (hash: string): Day =>
  DAYS.find((d) => d.key.toLowerCase() === hash.replace("#", "").toLowerCase())?.key ?? "Mon";

function useSelectedDay() {
  // The server (and first paint) shows Monday; the hash takes over after.
  const hash = useSyncExternalStore(subscribeHash, () => window.location.hash, () => "");
  const select = (d: Day) => {
    // replaceState doesn't scroll the page or add a history entry per tap.
    history.replaceState(null, "", `#${d.toLowerCase()}`);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  };
  return [dayFromHash(hash), select] as const;
}

/* ---------- Pieces ---------- */

function LocDot({ loc }: { loc: Loc }) {
  return (
    <span
      aria-hidden
      className={`inline-block size-2.5 flex-none rounded-full ${
        loc === "Indoor" ? "bg-volt" : "border-[1.5px] border-volt"
      }`}
    />
  );
}

function SessionRow({ s }: { s: Session }) {
  return (
    <li className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-2.5 border-t border-[#242424] py-5 sm:grid-cols-[150px_minmax(0,1fr)_auto]">
      {/* Under 640px the time spans the row; focus and tag sit below. */}
      <div className="col-span-2 sm:col-span-1">
        <div className="whitespace-nowrap font-sans text-[26px] font-bold leading-none tracking-[-0.04em]">
          {s.start}
        </div>
        {s.end && <div className="mt-1.5 text-[13px] text-[#9C998F]">until {s.end}</div>}
      </div>
      <div className="flex min-w-0 flex-col gap-1">
        <span className="text-[17px] font-semibold leading-[1.3]">{s.focus}</span>
        <span className="text-[13px] leading-[1.45] text-[#9C998F]">{s.note}</span>
      </div>
      <span
        className={`justify-self-end rounded-full px-3.5 py-1.5 text-[13px] font-semibold ${
          s.loc === "Indoor" ? "bg-volt text-[#111111]" : "border-[1.5px] border-volt text-volt"
        }`}
      >
        {s.loc}
      </span>
    </li>
  );
}

type Filter = "All" | Loc;
const FILTERS: Filter[] = ["All", "Indoor", "Outdoor"];
const PARTS: Part[] = ["Morning", "Evening"];

/* ---------- Page body: intro, day picker, schedule ---------- */

export function TimetableBrowse() {
  const [day, select] = useSelectedDay();
  const [filter, setFilter] = useState<Filter>("All");
  const tabRefs = useRef<Partial<Record<Day, HTMLButtonElement | null>>>({});

  const onTabKey = (e: KeyboardEvent<HTMLDivElement>) => {
    // Move from the focused tab (normally also the selected one).
    const focused = DAYS.findIndex((d) => `tab-${d.key.toLowerCase()}` === (e.target as HTMLElement).id);
    const i = focused >= 0 ? focused : DAYS.findIndex((d) => d.key === day);
    const next =
      e.key === "ArrowRight" ? (i + 1) % DAYS.length
      : e.key === "ArrowLeft" ? (i - 1 + DAYS.length) % DAYS.length
      : e.key === "Home" ? 0
      : e.key === "End" ? DAYS.length - 1
      : -1;
    if (next < 0) return;
    e.preventDefault();
    const key = DAYS[next].key;
    select(key);
    tabRefs.current[key]?.focus();
  };

  const name = DAYS.find((d) => d.key === day)!.name;
  const all = sessionsOn(day);
  const shown = filter === "All" ? all : all.filter((s) => s.loc === filter);

  return (
    <section aria-labelledby="timetable-title" className={`${SECTION} pb-24 pt-24 max-sm:pb-16 max-sm:pt-14`}>
      <div className={`${INNER} flex flex-col`}>
        {/* 1. Intro */}
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
          <div className="flex min-w-0 max-w-[720px] flex-col gap-5">
            <p className={`${EYEBROW} text-volt`}>
              Class timetable <span className="text-[#8A877F]">· St Ives</span>
            </p>
            <h1
              id="timetable-title"
              className="m-0 font-sans text-[clamp(46px,6.4vw,88px)] font-bold leading-[0.94] tracking-[-0.055em]"
            >
              Find your <span className="text-volt">time.</span>
            </h1>
            <p className="m-0 max-w-[50ch] text-[18px] leading-[1.6] text-[#9C998F]">
              Coached sessions in the studio every weekday morning, plus evenings and weekend
              mornings at the park.
            </p>
          </div>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-[14px]">
            <li className="flex items-center gap-2.5">
              <LocDot loc="Indoor" />
              <b className="font-semibold text-[#F5F3EE]">Indoor</b>
              <span className="text-[#9C998F]">The studio, 161 Warrimoo Ave</span>
            </li>
            <li className="flex items-center gap-2.5">
              <LocDot loc="Outdoor" />
              <b className="font-semibold text-[#F5F3EE]">Outdoor</b>
              <span className="text-[#9C998F]">At the park</span>
            </li>
          </ul>
        </div>

        {/* 2. Pick a day */}
        <p id="pick-a-day" className={`${EYEBROW} mt-14 mb-3.5 text-[#8A877F]`}>
          Pick a day
        </p>
        <div
          role="tablist"
          aria-labelledby="pick-a-day"
          onKeyDown={onTabKey}
          className="grid grid-cols-3 gap-2.5 min-[820px]:grid-cols-6"
        >
          {DAYS.map(({ key }) => {
            const selected = key === day;
            return (
              <button
                key={key}
                ref={(el) => {
                  tabRefs.current[key] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${key.toLowerCase()}`}
                aria-selected={selected}
                aria-controls="day-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => select(key)}
                className={`flex min-w-0 cursor-pointer flex-col items-start gap-2 rounded-[18px] p-[18px] text-left transition-colors duration-200 ${
                  selected
                    ? "bg-volt text-[#111111]"
                    : "bg-[#1A1A1A] text-[#F5F3EE] shadow-[inset_0_0_0_1px_#2A2A2A] hover:bg-[#202020]"
                }`}
              >
                <span className="flex w-full flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                  <span className="font-sans text-[22px] font-bold leading-none tracking-[-0.03em]">
                    {key}
                  </span>
                  <span className="whitespace-nowrap text-[12px] font-semibold opacity-75">
                    {plural(sessionsOn(key).length, "session")}
                  </span>
                </span>
                <span
                  className={`text-[13px] leading-[1.4] ${
                    selected ? "text-[#111111]/80" : "text-[#9C998F]"
                  }`}
                >
                  {focusesOn(key).join(" · ")}
                </span>
              </button>
            );
          })}
        </div>

        {/* 3. Schedule */}
        <div
          role="tabpanel"
          id="day-panel"
          aria-labelledby={`tab-${day.toLowerCase()}`}
          className={`${CARD} mt-6 min-w-0`}
        >
          <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-5">
            <h2 className={H2}>{name}</h2>
            <div className="flex flex-col items-start gap-3 sm:items-end">
              <div
                role="group"
                aria-label="Show sessions"
                className="flex rounded-full border border-[#242424] bg-[#111111] p-1"
              >
                {FILTERS.map((f) => {
                  const on = filter === f;
                  return (
                    <button
                      key={f}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setFilter(f)}
                      className={`pressable h-9 cursor-pointer rounded-full px-4 text-[13px] font-semibold ${
                        on ? "bg-[#F5F3EE] text-[#111111]" : "text-[#C9C6BF] hover:text-[#F5F3EE]"
                      }`}
                    >
                      {f}
                    </button>
                  );
                })}
              </div>
              <a
                href="#book"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("book");
                }}
                className="group inline-flex items-center gap-2 text-[14px] font-semibold text-volt hover:text-volt-hi"
              >
                Book this session
                <Arrow />
              </a>
            </div>
          </div>

          <div aria-live="polite">
            {shown.length === 0 ? (
              <p className="m-0 mt-8 border-t border-[#242424] pt-6 text-[16px] leading-[1.6] text-[#9C998F]">
                No {filter.toLowerCase()} sessions on {name}. Try{" "}
                {filter === "Indoor" ? "Outdoor" : "Indoor"} or another day.
              </p>
            ) : (
              PARTS.map((part) => {
                const list = shown.filter((s) => s.part === part);
                if (!list.length) return null;
                return (
                  <section key={part} aria-label={`${part} sessions`} className="mt-8">
                    <h3 className={`${EYEBROW} mb-3 text-volt`}>{part}</h3>
                    <ul className="m-0 list-none p-0">
                      {list.map((s) => (
                        <SessionRow key={s.id} s={s} />
                      ))}
                    </ul>
                  </section>
                );
              })
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
