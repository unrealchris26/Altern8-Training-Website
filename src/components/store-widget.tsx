"use client";

import Script from "next/script";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

/*
  WellnessLiving store widget (memberships, passes, gear, checkout). Values
  exactly as supplied by WellnessLiving: don't change k_business or
  k_schema. Its dark theme is set in WellnessLiving. widget.js is a module
  script, loaded on this page only. The custom element renders in the
  browser only, so the server HTML and the first client render match.
*/
const WIDGET_JS = "https://widgets.wellnessliving.com/store/widget.js";
const K_BUSINESS = "413685";
const K_SCHEMA = "019ff521-8627-7022-88db-f90236a8449c";

// The widget's iframe starts at 150px and grows once the store has loaded.
// Past this height it counts as loaded and replaces the skeleton.
const READY_HEIGHT = 260;
// Show the widget anyway after this long, so it's never hidden for good.
const READY_TIMEOUT_MS = 10_000;

const noop = () => () => {};
const useIsClient = () =>
  useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );

function Skeleton() {
  return (
    <div aria-hidden className="flex flex-col gap-4">
      <div className="flex gap-3">
        <div className="h-10 w-28 rounded-full bg-[#1E1E1E]" />
        <div className="h-10 w-28 rounded-full bg-[#1E1E1E]" />
        <div className="h-10 w-28 rounded-full bg-[#1E1E1E] max-sm:hidden" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} className={`h-[220px] rounded-[18px] bg-[#1E1E1E] ${i > 2 ? "max-sm:hidden" : ""}`} />
        ))}
      </div>
    </div>
  );
}

export function StoreWidget() {
  const isClient = useIsClient();
  const [ready, setReady] = useState(false);
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!isClient || !host || ready) return;
    const done = () => setReady(true);
    const ro = new ResizeObserver(() => {
      if (host.getBoundingClientRect().height >= READY_HEIGHT) done();
    });
    ro.observe(host);
    const t = window.setTimeout(done, READY_TIMEOUT_MS);
    return () => {
      ro.disconnect();
      window.clearTimeout(t);
    };
  }, [isClient, ready]);

  return (
    <div className="relative" aria-busy={!ready}>
      {!ready && (
        <>
          <Skeleton />
          <span className="sr-only" role="status">
            Loading the store…
          </span>
        </>
      )}
      {/* Laid out but invisible until loaded, so the iframe can load and
          size itself behind the skeleton. */}
      <div
        ref={hostRef}
        className={ready ? "" : "pointer-events-none absolute inset-x-0 top-0 opacity-0"}
        aria-hidden={!ready}
      >
        {isClient && <wl-store-widget k_business={K_BUSINESS} k_schema={K_SCHEMA} />}
      </div>
      {/* crossOrigin matches Next's preload to how module scripts are
          fetched, so the browser reuses it instead of fetching twice. */}
      <Script type="module" src={WIDGET_JS} strategy="afterInteractive" crossOrigin="anonymous" />
    </div>
  );
}
