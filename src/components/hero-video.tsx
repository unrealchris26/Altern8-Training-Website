"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Play, X } from "lucide-react";
import s from "./hero-collage.module.css";

const VIDEO_SRC = "/videos/hall-session.mp4";

/*
  The collage inset doubles as a video thumbnail. The player is a native
  <dialog>, so focus trapping, Escape-to-close and focus return come free.
  The <video> only mounts while the dialog is open, so nothing downloads
  until someone asks for it and closing always stops playback.
*/
export function HeroVideo() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  const show = () => {
    setOpen(true);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={show}
        aria-haspopup="dialog"
        aria-label="Play video: a small-group class training in the St Ives hall"
        className={s.inset}
      >
        <Image
          src="/images/collage-hall.jpg"
          alt=""
          width={600}
          height={504}
          sizes="250px"
          className={s.insetImg}
        />
        <span aria-hidden className={s.insetShade} />
        <span aria-hidden className={s.play}>
          <Play className={s.playIcon} strokeWidth={0} fill="currentColor" />
        </span>
      </button>

      <dialog
        ref={dialogRef}
        aria-label="St Ives hall class video"
        onClose={() => setOpen(false)}
        onClick={(e) => {
          // A click on the backdrop lands on the dialog element itself.
          if (e.target === e.currentTarget) close();
        }}
        className={s.player}
      >
        <div className={s.playerFrame}>
          {open && (
            <video
              src={VIDEO_SRC}
              controls
              autoPlay
              playsInline
              className={s.playerVideo}
            />
          )}
          <button
            type="button"
            onClick={close}
            aria-label="Close video"
            className={s.playerClose}
          >
            <X aria-hidden className="size-5" strokeWidth={2.5} />
          </button>
        </div>
      </dialog>
    </>
  );
}
