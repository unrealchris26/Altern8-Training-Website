"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { memberVideos } from "@/lib/member-videos";

// Always at least 3 slides; slots without a video show a placeholder.
const SLIDES = Math.max(3, memberVideos.length);
const ORDINALS = ["first", "second", "third", "fourth", "fifth", "sixth"];

const NAV =
  "inline-flex size-11 items-center justify-center rounded-full border border-[#3A3A3A] bg-[#1A1A1A] p-0 text-[#F5F3EE] transition-colors duration-200 hover:border-volt hover:bg-volt hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-volt";

function Play({ size, fill }: { size: number; fill: string }) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 24 24" fill={fill}>
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

/*
  Member video reviews: a slide track moved with ← → or the thumbnails.
  Switching slides pauses any video that is playing. Slides out of view are
  inert, so their video controls can't be tabbed to.
*/
export function VideoCarousel() {
  const [current, setCurrent] = useState(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const show = (i: number) => {
    videoRefs.current.forEach((v) => v?.pause());
    setCurrent((i + SLIDES) % SLIDES);
  };

  return (
    <div className="overflow-hidden rounded-[24px] border border-[#2A2A2A] bg-[#1A1A1A]">
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-[600ms] ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none"
          style={{ transform: `translateX(${-100 * current}%)` }}
        >
          {Array.from({ length: SLIDES }, (_, i) => {
            const video = memberVideos[i];
            return (
              <div
                key={i}
                inert={i !== current}
                aria-hidden={i !== current}
                className="w-full flex-none"
              >
                {video ? (
                  <video
                    ref={(el) => {
                      videoRefs.current[i] = el;
                    }}
                    controls
                    preload="metadata"
                    playsInline
                    poster={video.poster}
                    aria-label={`Member video review ${i + 1}`}
                    className="block aspect-video w-full bg-black object-cover"
                  >
                    <source src={video.src} type="video/mp4" />
                  </video>
                ) : (
                  <div className="flex aspect-video w-full flex-col items-center justify-center gap-2.5 bg-[#0B0B0B] text-center text-[#8A877F]">
                    <span className="inline-flex size-16 items-center justify-center rounded-full border border-[#3A3A3A]">
                      <Play size={22} fill="#8A877F" />
                    </span>
                    <span className="text-[15px] font-semibold text-[#C9C6BF]">
                      Video review {i + 1}
                    </span>
                    <span className="text-[13px]">
                      Add the {ORDINALS[i] ?? `${i + 1}th`} member video here
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 px-5 pb-3.5 pt-[18px]">
        <div className="flex min-w-0 flex-col gap-1">
          <span className="font-sans font-xwide text-[12px] font-bold tracking-[0.16em] text-volt">
            VIDEO REVIEWS · {current + 1} OF {SLIDES}
          </span>
          <span className="font-sans text-[22px] font-bold tracking-[-0.02em]">
            Hear it from our members
          </span>
        </div>
        <div className="flex flex-none gap-2.5">
          <button type="button" aria-label="Previous video" onClick={() => show(current - 1)} className={NAV}>
            <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
          </button>
          <button type="button" aria-label="Next video" onClick={() => show(current + 1)} className={NAV}>
            <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>

      <div className="flex gap-2 px-3 pb-3">
        {Array.from({ length: SLIDES }, (_, i) => {
          const video = memberVideos[i];
          const on = i === current;
          return (
            <button
              key={i}
              type="button"
              aria-label={`Show video review ${i + 1}`}
              aria-pressed={on}
              onClick={() => show(i)}
              className={[
                "flex min-w-0 flex-[1_1_0] cursor-pointer items-center gap-2.5 rounded-[14px] max-sm:flex-col max-sm:items-stretch max-sm:gap-1.5 bg-[#1A1A1A] p-2 text-left focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-volt",
                on ? "shadow-[inset_0_0_0_2px_#FBCE07]" : "shadow-[inset_0_0_0_1px_#2A2A2A]",
              ].join(" ")}
            >
              {/* On phones the thumbnail sits above its label, which won't fit beside it. */}
              <span className="inline-flex h-9 w-16 flex-none items-center justify-center overflow-hidden rounded-[8px] bg-[#0B0B0B] max-sm:aspect-video max-sm:h-auto max-sm:w-full">
                {video ? (
                  <Image
                    src={video.poster}
                    alt=""
                    width={128}
                    height={72}
                    loading="lazy"
                    className="block size-full object-cover"
                  />
                ) : (
                  <Play size={14} fill="#6B675F" />
                )}
              </span>
              <span className={`text-[13px] font-semibold max-sm:text-center ${on ? "text-volt" : "text-[#C9C6BF]"}`}>
                Video {i + 1}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
