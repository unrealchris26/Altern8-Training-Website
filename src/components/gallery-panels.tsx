"use client";

import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";

export type GalleryPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Tailwind classes for the grid tile: column span and height. */
  tile: string;
  /** Tailwind object-position class: the crop, per the design. */
  crop: string;
  sizes: string;
};

export type GalleryPanel = {
  badge: string;
  label: string;
  gridClassName: string;
  photos: GalleryPhoto[];
};

const ROUND_BUTTON =
  "pressable grid size-12 place-items-center rounded-full border border-[#2A2A2A] bg-[#1A1A1A] text-[#F5F3EE] hover:border-volt hover:text-volt";

function Arrow({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      aria-hidden
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={flip ? "-scale-x-100" : undefined}
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

/*
  The two gallery panels. Every photo is a button that opens a full-screen
  viewer (a native modal <dialog>: focus stays inside, Escape closes it and
  focus returns to the photo). In the viewer, arrows, arrow keys or a swipe
  step through all photos in both panels; clicking outside the photo closes.
*/
export function GalleryPanels({ panels }: { panels: GalleryPanel[] }) {
  const all = panels.flatMap((p) => p.photos);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const swipeX = useRef<number | null>(null);
  const [index, setIndex] = useState(0);

  const open = (i: number) => {
    setIndex(i);
    document.documentElement.style.overflow = "hidden";
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const go = (dir: 1 | -1) => setIndex((i) => (i + dir + all.length) % all.length);

  const onPointerDown = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") swipeX.current = e.clientX;
  };
  const onPointerUp = (e: PointerEvent) => {
    if (swipeX.current === null) return;
    const dx = e.clientX - swipeX.current;
    swipeX.current = null;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  };

  const photo = all[index];
  // Position of each panel's first photo in the combined list.
  const offsets = panels.map((_, pi) =>
    panels.slice(0, pi).reduce((sum, p) => sum + p.photos.length, 0),
  );

  return (
    <>
      {/* Indoors first, so it leads when the panels stack on phones. */}
      <div className="flex flex-wrap items-stretch gap-6">
        {panels.map((panel, pi) => (
          <div
            key={panel.badge}
            className="flex min-w-0 flex-[1_1_460px] flex-col gap-4 rounded-[28px] border border-[#2A2A2A] bg-[#1A1A1A] p-4"
          >
            <div className="flex items-center gap-3 px-1.5 pt-1.5">
              <span className="rounded-full bg-volt px-3.5 py-[7px] font-sans font-xwide text-[12px] font-bold tracking-[0.14em] text-[#111111]">
                {panel.badge}
              </span>
              <span className="text-[15px] text-[#C9C6BF]">{panel.label}</span>
            </div>
            <div className={`grid gap-3 ${panel.gridClassName}`}>
              {panel.photos.map((p, j) => {
                const i = offsets[pi] + j;
                return (
                  <button
                    key={p.src}
                    type="button"
                    onClick={() => open(i)}
                    aria-label={`View larger: ${p.alt}`}
                    className={`group block min-w-0 cursor-zoom-in overflow-hidden rounded-2xl ${p.tile}`}
                  >
                    <Image
                      src={p.src}
                      alt={p.alt}
                      width={p.width}
                      height={p.height}
                      sizes={p.sizes}
                      loading="lazy"
                      className={`block h-full w-full object-cover transition-transform duration-500 ease-[var(--ease-out-strong)] [@media(hover:hover)]:group-hover:scale-[1.03] ${p.crop}`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Photo viewer"
        onClose={() => {
          document.documentElement.style.overflow = "";
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-dvw max-w-none bg-transparent p-0 font-inter text-[#F5F3EE] backdrop:bg-[#0B0B0B]/[0.97] open:animate-[fade-in-only_200ms_ease]"
      >
        <div
          className="flex h-full flex-col items-center justify-center gap-4 px-4 pb-24 pt-20 sm:px-24 sm:pb-16"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
        >
          <Image
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes="(min-width: 640px) 85vw, 100vw"
            className="h-auto max-h-[calc(100dvh-14rem)] w-auto max-w-full rounded-2xl object-contain sm:max-h-[calc(100dvh-12rem)]"
          />
          <p aria-live="polite" className="text-[14px] tabular-nums text-[#C9C6BF]">
            {index + 1} / {all.length}
          </p>
        </div>

        <button
          type="button"
          onClick={close}
          aria-label="Close photo viewer"
          className={`${ROUND_BUTTON} absolute right-4 top-4 sm:right-6 sm:top-6`}
        >
          <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous photo"
          className={`${ROUND_BUTTON} absolute bottom-6 left-[calc(50%-60px)] sm:bottom-auto sm:left-6 sm:top-1/2 sm:-translate-y-1/2`}
        >
          <Arrow flip />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next photo"
          className={`${ROUND_BUTTON} absolute bottom-6 right-[calc(50%-60px)] sm:bottom-auto sm:right-6 sm:top-1/2 sm:-translate-y-1/2`}
        >
          <Arrow />
        </button>
      </dialog>
    </>
  );
}
