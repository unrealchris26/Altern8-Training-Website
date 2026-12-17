import Image from "next/image";
import { site } from "@/lib/site";
import { PillButton } from "./pill-button";

/*
  Homepage banner pointing at the Where to start quiz. On wide screens the
  photo, copy and button sit in one row; on phones they wrap into a stack
  (photo, then copy, then button).
*/
export function QuizBanner() {
  return (
    <section
      aria-labelledby="quiz-banner-title"
      className="bg-[#111111] px-[max(5vw,20px)] py-[72px] max-sm:py-14 font-inter leading-[normal] text-[#F5F3EE]"
    >
      <div className="mx-auto flex max-w-[1216px] flex-wrap items-center gap-x-8 gap-y-6 rounded-[32px] border border-[#2A2A2A] bg-[#1A1A1A] px-10 py-8 max-sm:justify-center max-sm:text-center">
        {/* 76px photo inside a 3px ring: 82px overall, as in the design.
            Phones: everything wraps into a centred stack. */}
        <span className="relative block size-[82px] flex-none overflow-hidden rounded-full border-[3px] border-volt">
          <Image
            src="/images/kieren-quiz.jpg"
            alt="Kieren, head coach"
            fill
            sizes="76px"
            className="object-cover"
          />
        </span>
        <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-2">
          <div className="font-sans font-xwide text-[13px] font-bold tracking-[0.16em] text-volt max-sm:text-balance">
            1-MINUTE QUIZ&nbsp;· 5 QUESTIONS
          </div>
          <h2
            id="quiz-banner-title"
            className="font-sans text-[40px] font-extrabold leading-[1.05] tracking-[-0.03em] max-sm:text-[34px] max-sm:text-balance"
          >
            Not sure where to <span className="text-volt">start?</span>
          </h2>
          <p className="text-[17px] leading-[1.55] text-[#C9C6BF]">
            Answer 5 questions and get a free starting plan built around your
            goals and your week.
          </p>
        </div>
        <PillButton
          href={site.quizHref}
          className="inline-flex flex-none gap-4 whitespace-nowrap pl-7 text-[17px]"
        >
          Take the quiz
        </PillButton>
      </div>
    </section>
  );
}
