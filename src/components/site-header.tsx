"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { site } from "@/lib/site";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

/*
  Menu icon: three rows, each three slanted yellow speed stripes leading
  into a long chalk bar (slanted left end, rounded right end).
  Drawn on a 28 x 20 grid: rows 4 high at y = 0, 8, 16; 2.4 of slant.
*/
const ROWS = [0, 8, 16];
function SpeedLines({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 20" className={className} aria-hidden focusable="false">
      {ROWS.map((y) => (
        <g key={y}>
          {[0, 3.8, 7.6].map((x) => (
            <path
              key={x}
              d={`M${x} ${y + 4} L${x + 2.4} ${y} H${x + 4.6} L${x + 2.2} ${y + 4} Z`}
              className="fill-volt"
            />
          ))}
          <path
            d={`M11.6 ${y + 4} L14 ${y} H26 A2 2 0 0 1 26 ${y + 4} Z`}
            className="fill-chalk"
          />
        </g>
      ))}
    </svg>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="relative z-40">
      {/* Utility bar */}
      <div className="hidden border-b border-white/[0.08] md:block">
        <div className="mx-auto flex h-10 max-w-[1408px] items-center justify-end gap-8 px-8 text-[13px]">
          <a
            href={site.phone.href}
            className="inline-flex items-center gap-2 tabular-nums text-stone transition-colors duration-200 hover:text-chalk"
          >
            <Phone aria-hidden className="size-3.5 text-volt" strokeWidth={2.25} />
            {site.phone.display}
          </a>
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-2 text-stone transition-colors duration-200 hover:text-chalk"
          >
            <Mail aria-hidden className="size-3.5 text-volt" strokeWidth={2.25} />
            {site.email}
          </a>
          <a
            href={site.chatWithKpHref}
            className="inline-flex items-center gap-2 font-medium text-volt transition-colors duration-200 hover:text-volt-hi"
          >
            <span aria-hidden className="size-1.5 rounded-full bg-volt" />
            Book a chat with KP
          </a>
        </div>
      </div>

      {/* Main bar */}
      <div className="mx-auto flex h-[76px] max-w-[1408px] items-center justify-between gap-6 px-4 sm:px-8 lg:h-[88px]">
        <Link
          href="/"
          aria-label="Altern8 Training home"
          className="relative z-50 shrink-0"
        >
          <Image
            src="/images/altern8-logo.png"
            alt="Altern8 Training"
            width={640}
            height={418}
            priority
            className="h-[48px] w-auto lg:h-[56px]"
          />
        </Link>

        <div className="relative z-50 flex items-center gap-3 lg:gap-10">
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-8 xl:gap-9">
              {site.nav.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="block py-2 text-[13px] font-bold uppercase tracking-[0.12em] text-chalk/85 transition-colors duration-200 hover:text-volt"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href={site.claimIntroHref}
            className="pressable inline-flex h-11 items-center whitespace-nowrap rounded-[4px] bg-volt px-3.5 text-[11.5px] font-bold uppercase tracking-[0.14em] text-ink hover:bg-volt-hi sm:px-5 lg:h-[50px] lg:px-6 lg:text-[12.5px]"
          >
            Start 4-week intro
          </a>

          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="pressable relative grid size-11 place-items-center rounded-[4px] border border-white/[0.14] bg-ink-2 lg:hidden"
          >
            <span aria-hidden className="relative grid h-6 w-7 place-items-center">
              {/* Closed: speed-line bars, the motion mark of the brand */}
              <SpeedLines
                className={`absolute h-5 w-7 transition-[opacity,transform] duration-200 ease-[var(--ease-out-strong)] ${
                  open ? "scale-75 opacity-0" : "scale-100 opacity-100"
                }`}
              />
              {/* Open: a plain X */}
              <span
                className={`absolute inset-0 transition-[opacity,transform] duration-200 ease-[var(--ease-out-strong)] ${
                  open ? "rotate-0 scale-100 opacity-100" : "-rotate-45 scale-75 opacity-0"
                }`}
              >
                <span className="absolute left-[3px] right-[3px] top-1/2 h-[3px] -translate-y-1/2 rotate-45 rounded-full bg-chalk" />
                <span className="absolute left-[3px] right-[3px] top-1/2 h-[3px] -translate-y-1/2 -rotate-45 rounded-full bg-chalk" />
              </span>
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu: Motion handles the exit, which CSS alone can't */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.24, ease: EASE_OUT } }}
            exit={{ opacity: 0, transition: { duration: 0.16, ease: EASE_OUT, delay: 0.04 } }}
            className="fixed inset-0 z-40 bg-ink/[0.98] lg:hidden"
          >
            <div className="flex h-full flex-col px-4 pb-8 pt-[100px] sm:px-8 md:pt-[140px]">
              <nav aria-label="Mobile">
                <motion.ul
                  initial="hidden"
                  animate="shown"
                  exit="hidden"
                  variants={{
                    shown: { transition: { staggerChildren: 0.04, delayChildren: 0.06 } },
                    hidden: { transition: { staggerChildren: 0.02, staggerDirection: -1 } },
                  }}
                  className="divide-y divide-white/[0.08] border-y border-white/[0.08]"
                >
                  {site.nav.map((item) => (
                    <motion.li
                      key={item.label}
                      variants={{
                        hidden: {
                          opacity: 0,
                          transform: reduceMotion ? "none" : "translateY(12px)",
                          transition: { duration: 0.14, ease: EASE_OUT },
                        },
                        shown: {
                          opacity: 1,
                          transform: "translateY(0px)",
                          transition: { duration: 0.42, ease: EASE_OUT },
                        },
                      }}
                    >
                      <a
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="flex items-center justify-between py-4 text-[15px] font-bold uppercase tracking-[0.12em] text-chalk"
                      >
                        {item.label}
                        <ArrowUpRight
                          aria-hidden
                          className="size-5 text-stone-2"
                          strokeWidth={2.25}
                        />
                      </a>
                    </motion.li>
                  ))}
                </motion.ul>
              </nav>
              <div className="mt-auto flex flex-col gap-4 text-[15px]">
                <a
                  href={site.chatWithKpHref}
                  className="inline-flex items-center gap-3 font-medium text-volt"
                >
                  <span aria-hidden className="size-1.5 rounded-full bg-volt" />
                  Book a chat with KP
                </a>
                <a
                  href={site.phone.href}
                  className="inline-flex items-center gap-3 tabular-nums text-stone"
                >
                  <Phone aria-hidden className="size-4 text-volt" />
                  {site.phone.display}
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-3 text-stone"
                >
                  <Mail aria-hidden className="size-4 text-volt" />
                  {site.email}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
