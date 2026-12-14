"use client";

import { useId, useState } from "react";

const FREE_DAYS = 7;
const PER_DAY = 2;
const DAY_MS = 86_400_000;

const LABEL = "text-[13px] text-[#C9C6BF]";
const INPUT =
  "box-border h-12 w-full rounded-[12px] border border-[#333333] bg-[#111111] px-3.5 font-inter text-[15px] text-[#F5F3EE] [color-scheme:dark] focus:border-volt focus:outline-none";

// Works out the estimate shown under the two dates.
function estimate(leaving: string, back: string) {
  if (!leaving || !back) return { text: "Pick both dates to see an estimate", fee: "–" };
  // Whole days between the two dates, at local midnight. Rounding absorbs
  // the hour gained or lost when daylight saving starts or ends.
  const days = Math.round(
    (new Date(`${back}T00:00:00`).getTime() - new Date(`${leaving}T00:00:00`).getTime()) / DAY_MS,
  );
  if (days <= 0) return { text: "Coming back should be after leaving", fee: "–" };
  const paid = Math.max(0, days - FREE_DAYS);
  return {
    text:
      `${days}${days === 1 ? " day" : " days"} on hold` +
      (paid ? `: 7 free + ${paid} × $2` : ", all within your 7 free days") +
      ". Assumes no other holds this contract.",
    fee: `$${paid * PER_DAY}`,
  };
}

export function HoldFeeEstimator() {
  const [leaving, setLeaving] = useState("");
  const [back, setBack] = useState("");
  const id = useId();
  const result = estimate(leaving, back);

  return (
    <div className="flex flex-col gap-3 pt-1.5">
      <span className="text-[13px] font-semibold text-[#8A877F]">Estimate your fee</span>
      <div className="grid grid-cols-2 gap-2.5 max-[561px]:grid-cols-1">
        <div className="flex min-w-0 flex-col gap-1.5">
          <label htmlFor={`${id}-leave`} className={LABEL}>
            Leaving
          </label>
          <input
            id={`${id}-leave`}
            type="date"
            value={leaving}
            onChange={(e) => setLeaving(e.target.value)}
            className={INPUT}
          />
        </div>
        <div className="flex min-w-0 flex-col gap-1.5">
          <label htmlFor={`${id}-back`} className={LABEL}>
            Coming back
          </label>
          <input
            id={`${id}-back`}
            type="date"
            value={back}
            onChange={(e) => setBack(e.target.value)}
            className={INPUT}
          />
        </div>
      </div>
      {/* Announced as a whole whenever either date changes. */}
      <div aria-live="polite" className="flex items-center justify-between gap-3">
        <span className="text-[14px] text-[#C9C6BF]">{result.text}</span>
        <span className="font-sans text-[32px] font-extrabold tracking-[-0.03em] text-volt">
          {result.fee}
        </span>
      </div>
    </div>
  );
}
