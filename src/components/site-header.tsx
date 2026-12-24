"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Mail, Phone } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { site } from "@/lib/site";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

/*
  Menu icon: three right-aligned lines, 2px thick with 6px between them.
  Two long chalk lines and a short yellow one. Open, the outer two turn
  into an X and the middle one fades. Reduced motion swaps it instantly.
*/
const LINE =
  "absolute right-0 h-[2px] rounded-full transition-[translate,rotate,width,opacity,background-color] duration-300 ease-[ease] motion-reduce:transition-none";
function MenuIcon({ open }: { open: boolean }) {
  return (
    <span aria-hidden className="relative block h-[18px] w-[22px]">
      <span
        className={`${LINE} top-0 bg-[#F5F3EE] ${open ? "w-[22px] translate-y-2 rotate-45" : "w-5"}`}
      />
      <span className={`${LINE} top-2 w-5 bg-[#F5F3EE] ${open ? "opacity-0" : "opacity-100"}`} />
      <span
        className={`${LINE} top-4 ${open ? "w-[22px] -translate-y-2 -rotate-45 bg-[#F5F3EE]" : "w-3 bg-volt"}`}
      />
    </span>
  );
}

type NavItem = (typeof site.nav)[number];
type NavChild = { label: string; note: string; href: string };
const childrenOf = (item: NavItem): readonly NavChild[] | undefined =>
  "children" in item ? item.children : undefined;

// A menu item is active when the current page is it or one of its children.
// Only internal routes ("/...") can match.
const isActive = (item: NavItem, path: string) =>
  item.href === path || (childrenOf(item)?.some((c) => c.href === path) ?? false);
// "page" for the page itself; "true" when the page is within the item's
// section (see SiteHeader's `section`).
const current = (href: string, path: string, inSection?: boolean) =>
  href === path ? ("page" as const) : inSection ? ("true" as const) : undefined;

// Internal routes go through next/link; everything else is a plain link.
function NavLink({
  href,
  inSection,
  className,
  onClick,
  children,
}: {
  href: string;
  inSection?: boolean;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}) {
  const path = usePathname();
  if (href.startsWith("/")) {
    return (
      <Link
        href={href}
        className={className}
        onClick={onClick}
        aria-current={current(href, path, inSection)}
      >
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={className} onClick={onClick} aria-current={current(href, path, inSection)}>
      {children}
    </a>
  );
}

const NAV_LINK =
  "block py-2 text-[13px] font-bold uppercase tracking-[0.12em] text-chalk/85 transition-colors duration-200 hover:text-volt";

/*
  Desktop dropdown. A disclosure button, not an ARIA menu: it opens on
  click or tap, and on hover for a mouse. Escape, a click outside or
  tabbing away closes it.
*/
function NavDropdown({
  label,
  items,
  active = false,
}: {
  label: string;
  items: readonly NavChild[];
  active?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLLIElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduceMotion = useReducedMotion();
  const panelId = useId();

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => cancelClose, []);

  return (
    <li
      ref={rootRef}
      className="relative"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        cancelClose();
        setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        cancelClose();
        closeTimer.current = setTimeout(() => setOpen(false), 140);
      }}
      onBlur={(e) => {
        if (!rootRef.current?.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className={`${NAV_LINK} inline-flex items-center gap-1.5 ${open || active ? "text-volt" : ""}`}
      >
        {label}
        <ChevronDown
          aria-hidden
          strokeWidth={2.5}
          className={`size-3.5 transition-transform duration-200 ease-[var(--ease-out-strong)] ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <div className="absolute left-1/2 top-full -translate-x-1/2 pt-3">
            <motion.div
              id={panelId}
              initial={{ opacity: 0, transform: reduceMotion ? "none" : "translateY(-6px) scale(0.98)" }}
              animate={{
                opacity: 1,
                transform: "translateY(0px) scale(1)",
                transition: { duration: 0.2, ease: EASE_OUT },
              }}
              exit={{
                opacity: 0,
                transform: reduceMotion ? "none" : "translateY(-4px) scale(0.99)",
                transition: { duration: 0.12, ease: EASE_OUT },
              }}
              style={{ transformOrigin: "top center" }}
              className="w-[300px] rounded-[6px] border border-white/[0.1] bg-ink-2 p-2 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.7)]"
            >
              <ul>
                {items.map((child) => (
                  <li key={child.href}>
                    <NavLink
                      href={child.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-start justify-between gap-4 rounded-[4px] px-3.5 py-3 transition-colors duration-150 hover:bg-ink-3 aria-[current=page]:bg-ink-3"
                    >
                      <span>
                        <span className="block text-[14px] font-semibold text-chalk transition-colors duration-150 group-hover:text-volt group-aria-[current=page]:text-volt">
                          {child.label}
                        </span>
                        <span className="mt-0.5 block text-[13px] text-stone">{child.note}</span>
                      </span>
                      <ArrowUpRight
                        aria-hidden
                        strokeWidth={2.25}
                        className="mt-0.5 size-4 shrink-0 text-stone-2 transition-colors duration-150 group-hover:text-volt"
                      />
                    </NavLink>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </li>
  );
}

// `section`: the menu item to mark active on pages that aren't its own link,
// e.g. "Resources" on Free Recipes and blog posts.
export function SiteHeader({ section }: { section?: string } = {}) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();
  const path = usePathname();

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
            href={site.chatWithTeamHref}
            className="inline-flex items-center gap-2 font-medium text-volt transition-colors duration-200 hover:text-volt-hi"
          >
            <span aria-hidden className="size-1.5 rounded-full bg-volt" />
            Book a chat with our team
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

        <div className="relative z-50 flex items-center gap-2 xl:gap-10">
          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-8 xl:gap-9">
              {site.nav.map((item) => {
                const children = childrenOf(item);
                return children ? (
                  <NavDropdown
                    key={item.label}
                    label={item.label}
                    items={children}
                    active={(isActive(item, path) || item.label === section)}
                  />
                ) : (
                  <li key={item.label}>
                    <NavLink
                      href={item.href}
                      inSection={item.label === section}
                      className={`${NAV_LINK} aria-[current=page]:text-volt aria-[current=true]:text-volt`}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                );
              })}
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
            className="grid size-11 place-items-center rounded-[12px] border border-[#3A3A3A] bg-[#1A1A1A] transition-colors duration-200 hover:border-volt focus-visible:border-volt focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-volt xl:hidden"
          >
            <MenuIcon open={open} />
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
            className="fixed inset-0 z-40 bg-ink xl:hidden"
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
                      {childrenOf(item) ? (
                        <div className="py-4">
                          <p
                            className={`text-[15px] font-bold uppercase tracking-[0.12em] ${
                              (isActive(item, path) || item.label === section) ? "text-volt" : "text-chalk"
                            }`}
                          >
                            {item.label}
                          </p>
                          <ul className="mt-2">
                            {childrenOf(item)!.map((child) => (
                              <li key={child.href}>
                                <NavLink
                                  href={child.href}
                                  onClick={() => setOpen(false)}
                                  className="flex items-center justify-between border-l-2 border-white/[0.1] py-2.5 pl-4 text-[15px] font-medium text-stone transition-colors duration-200 hover:border-volt hover:text-chalk aria-[current=page]:border-volt aria-[current=page]:text-chalk"
                                >
                                  {child.label}
                                  <ArrowUpRight
                                    aria-hidden
                                    className="size-5 text-stone-2"
                                    strokeWidth={2.25}
                                  />
                                </NavLink>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : (
                        <NavLink
                          href={item.href}
                          inSection={item.label === section}
                          onClick={() => setOpen(false)}
                          className="flex items-center justify-between py-4 text-[15px] font-bold uppercase tracking-[0.12em] text-chalk aria-[current=page]:text-volt aria-[current=true]:text-volt"
                        >
                          {item.label}
                          <ArrowUpRight
                            aria-hidden
                            className="size-5 text-stone-2"
                            strokeWidth={2.25}
                          />
                        </NavLink>
                      )}
                    </motion.li>
                  ))}
                </motion.ul>
              </nav>
              <div className="mt-auto flex flex-col gap-4 text-[15px]">
                <a
                  href={site.chatWithTeamHref}
                  className="inline-flex items-center gap-3 font-medium text-volt"
                >
                  <span aria-hidden className="size-1.5 rounded-full bg-volt" />
                  Book a chat with our team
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
