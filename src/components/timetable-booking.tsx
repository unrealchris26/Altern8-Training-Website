"use client";

import Script from "next/script";
import { useSyncExternalStore } from "react";
import { CARD, EYEBROW, H2, INNER, SECTION } from "./timetable-ui";

/*
  WellnessLiving class schedule widget (live booking). Values exactly as
  supplied by WellnessLiving: don't change k_business or k_schema. Its
  dark theme (#161616 background, yellow buttons) is set in WellnessLiving.
  widget.js is a module script, loaded on this page only. The custom
  element renders in the browser only, so the server HTML and the first
  client render match.
*/
const WIDGET_JS = "https://widgets.wellnessliving.com/schedule/widget.js";
const K_BUSINESS = "413685";
const K_SCHEMA = "019ff51d-9921-71b6-b7dc-c7d3ef9d16f4";

const noop = () => () => {};
const useIsClient = () =>
  useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );

export function TimetableBooking() {
  const isClient = useIsClient();
  return (
    <section id="book" aria-labelledby="book-title" className={`${SECTION} scroll-mt-6 pb-16`}>
      <div className={`${INNER} flex flex-col gap-7`}>
        <div className="flex flex-col gap-3.5">
          <p className={`${EYEBROW} text-[#8A877F]`}>Book a class</p>
          <h2 id="book-title" className={H2}>
            Book your spot.
          </h2>
          <p className="m-0 text-[18px] leading-[1.6] text-[#9C998F]">
            Pick a session and reserve your place.
          </p>
        </div>

        {/* Same card as the schedule. The widget sets its own height.
            Its toolbar needs ~356px, so on phones the card runs edge to
            edge with no side padding (the widget pads its own content);
            otherwise its search button is pushed out of view. */}
        <div
          className={`${CARD} min-h-[480px] min-w-0 max-sm:-mx-[max(5vw,20px)] max-sm:rounded-none max-sm:border-x-0 max-sm:px-0`}
        >
          <div>
            {isClient && <wl-schedule-widget k_business={K_BUSINESS} k_schema={K_SCHEMA} />}
          </div>
        </div>
      </div>
      {/* crossOrigin matches Next's preload to how module scripts are
          fetched, so the browser reuses it instead of fetching twice. */}
      <Script type="module" src={WIDGET_JS} strategy="afterInteractive" crossOrigin="anonymous" />
    </section>
  );
}
