"use client";

import { useRef, useState } from "react";

/*
  Inline video player. Shows the poster with a big play button; one tap
  starts it with sound, then the native controls take over. preload="none"
  means nothing downloads until someone presses play. An optional tag (e.g.
  the scarcity note) sits in the top-left corner until playback starts.
*/
export function InlineVideo({
  src,
  poster,
  label,
  caption,
  duration,
  tag,
  aspect = "aspect-video",
  playPosition = "top-1/2",
  shockwave = false,
  className = "",
}: {
  src: string;
  poster: string;
  /** Screen-reader name for the play button. */
  label: string;
  /** Short text along the bottom of the thumbnail. */
  caption?: string;
  /** Shown bottom-right, e.g. "2:45". */
  duration?: string;
  tag?: string;
  /** Tailwind aspect-ratio class, e.g. "aspect-[9/16]". */
  aspect?: string;
  /** Tailwind top-* class for the play button, to keep it off faces. */
  playPosition?: string;
  /** Pulse shockwave rings out of the play button to draw the eye. */
  shockwave?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const play = () => {
    setStarted(true);
    void ref.current?.play();
  };

  return (
    <div
      className={`relative ${aspect} overflow-hidden rounded-[24px] border border-[#2A2A2A] bg-black ${className}`}
    >
      <video
        ref={ref}
        src={src}
        poster={poster}
        preload="none"
        playsInline
        controls={started}
        onPlay={() => setStarted(true)}
        className="block size-full object-cover"
      />
      {!started && (
        <button
          type="button"
          onClick={play}
          aria-label={label}
          className="group absolute inset-0 flex cursor-pointer flex-col items-center justify-end gap-3 bg-[linear-gradient(to_top,rgba(0,0,0,0.75),rgba(0,0,0,0)_45%)] p-5 text-left"
        >
          <span
            aria-hidden
            className={`absolute left-1/2 ${playPosition} size-14 -translate-x-1/2 -translate-y-1/2 sm:size-[72px]`}
          >
            {/* Shockwaves: two rings ripple out on each beat. Hidden for
                reduced motion; gone once the video starts. */}
            {shockwave && (
              <>
                <span className="absolute inset-0 animate-shockwave rounded-full border-[3px] border-volt shadow-[0_0_14px_rgba(251,206,7,0.55)] motion-reduce:hidden" />
                <span className="absolute inset-0 animate-shockwave rounded-full border-[3px] border-volt shadow-[0_0_14px_rgba(251,206,7,0.55)] [animation-delay:320ms] motion-reduce:hidden" />
                <span className="absolute inset-0 animate-shockwave-glow rounded-full bg-volt/50 motion-reduce:hidden" />
              </>
            )}
            <span
              className={`relative flex size-full items-center justify-center rounded-full bg-volt text-[#111111] shadow-[0_10px_30px_rgba(0,0,0,0.45)] ${shockwave ? "animate-thump" : ""} motion-reduce:animate-none`}
            >
              <span className="flex size-full items-center justify-center rounded-full transition-transform duration-200 ease-out group-hover:scale-105 group-active:scale-95 motion-reduce:transition-none">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" className="size-[22px] translate-x-0.5 sm:size-[26px]">
                  <path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5z" />
                </svg>
              </span>
            </span>
          </span>
          {(caption || duration) && (
            <span aria-hidden className="flex w-full items-center justify-between text-[13px] font-semibold text-white">
              <span>{caption}</span>
              {duration && (
                <span className="rounded-full bg-black/60 px-2.5 py-1 tabular-nums">{duration}</span>
              )}
            </span>
          )}
        </button>
      )}
      {!started && tag && (
        <span className="pointer-events-none absolute left-3.5 top-3.5 inline-flex max-w-[calc(100%-28px)] items-center gap-2 rounded-full border border-volt/40 bg-[#111111]/85 px-3 py-1.5 text-[12px] font-semibold leading-tight text-volt shadow-[0_6px_18px_rgba(0,0,0,0.35)] backdrop-blur-sm">
          <span aria-hidden className="relative flex size-2 flex-none">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-volt opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex size-2 rounded-full bg-volt" />
          </span>
          {tag}
        </span>
      )}
    </div>
  );
}

// Kieren's walk-through of the 4-week intro (2:45, portrait, captions burned
// in). Web copy of 4-Week-Intro.mp4: 720p with fast start, so it streams.
export function IntroVideo({ className = "", tag }: { className?: string; tag?: string }) {
  return (
    <InlineVideo
      src="/videos/4-week-intro.mp4"
      poster="/images/4-week-intro-poster.jpg"
      label="Play: Kieren explains how the 4-week intro works (2 minutes 45)"
      caption="Watch Kieren explain"
      duration="2:45"
      tag={tag}
      aspect="aspect-[9/16]"
      playPosition="top-[62%]"
      shockwave
      className={className}
    />
  );
}
