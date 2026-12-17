"use client";

import Image from "next/image";
import { type CSSProperties, type FormEvent, useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import s from "./quiz.module.css";

// Paste the GHL Inbound Webhook URL here to send leads to the CRM.
const WEBHOOK_URL = "";
const BOOK = "https://api.leadconnectorhq.com/widget/booking/N1MDA5OR5q6B6tOrLah8";

type TypeKey = "starter" | "routine" | "strength" | "allround";

const TYPES: Record<
  TypeKey,
  { title: string; short: string; prog: string; why: string; plan: string[]; quote: string; who: string }
> = {
  starter: {
    title: "The Fresh Starter",
    short: "Fresh Starter",
    prog: "Recommended: Intro to Training Program",
    why: "You want a proper start, with someone showing you exactly what to do. That's how everyone starts here.",
    plan: [
      "Start 1-on-1 with a coach: injuries, technique, getting to know you.",
      "Join a small group when you feel ready.",
      "Build up slowly and add sessions once it clicks.",
    ],
    quote:
      "I decided I'd try to make it just 1-2 days a week to see how I went. Now a few months later I try and go 3-4 times a week because I enjoy it so much.",
    who: "Rhiannon, member",
  },
  routine: {
    title: "The Routine Builder",
    short: "Routine Builder",
    prog: "Recommended: Small-group classes at a fixed time",
    why: "You don't need more willpower. You need a routine that runs itself, with a crew who notice when you're missing.",
    plan: [
      "Lock in your timeslot like an appointment.",
      "Train with the same small group each week.",
      "Let us keep you accountable until it sticks.",
    ],
    quote:
      "I slotted the 9.30am timeslot into my schedule... I aim to never have a conflicting appointment at this time so that I rarely miss it.",
    who: "Kirsty, member",
  },
  strength: {
    title: "The Strength Seeker",
    short: "Strength Seeker",
    prog: "Recommended: 8-Week Strength Program",
    why: "You're ready for structured, progressive strength work, coached properly so you keep getting stronger without getting hurt.",
    plan: [
      "Start with a technique check so we can load you safely.",
      "Follow the 8-week program with coached sessions.",
      "Track your lifts and watch them climb.",
    ],
    quote:
      "I needed to build strength, not just maintain fitness... I couldn't lift a 2kg weight when I started. Come for a session and you can see what I lift now.",
    who: "Vanessa, member",
  },
  allround: {
    title: "The All-Rounder",
    short: "All-Rounder",
    prog: "Recommended: Indoor and outdoor classes + nutrition",
    why: "You want to feel fitter, healthier and better in your body, and keep it that way.",
    plan: [
      "Mix indoor and outdoor sessions in one week.",
      "Use the nutrition lessons built for busy weeks.",
      "Lean on the community: encouragement and plenty of laughs.",
    ],
    quote:
      "For me, it's the people, the atmosphere and the variety... I love that I can turn up, have my workout planned for me, push myself and walk out feeling accomplished.",
    who: "Lisa, member",
  },
};

const ORDER: TypeKey[] = ["starter", "routine", "strength", "allround"];

// Questions agreed with KP. Q1–Q3 reuse the answer options from the old
// LeadConnector quiz on the live site. Each answer scores one result type.
const QS: { q: string; o: [string, TypeKey][] }[] = [
  {
    q: "How would you describe your fitness level?",
    o: [
      ["Complete beginner, I haven't trained in a while", "starter"],
      ["Some experience, I work out occasionally", "routine"],
      ["Fairly active, I train regularly but want more structure", "allround"],
      ["Advanced, I'm looking to level up seriously", "strength"],
    ],
  },
  {
    q: "What would you like to achieve in 3 months' time?",
    o: [
      ["Lose weight and feel better in my body", "allround"],
      ["Build strength and muscle", "strength"],
      ["Improve my fitness and endurance", "allround"],
      ["Create a consistent routine I can actually stick to", "routine"],
      ["General health, I want to feel good long term", "starter"],
    ],
  },
  {
    q: "What's held you back in the past?",
    o: [
      ["Injuries or niggles", "starter"],
      ["I didn't know where to start", "starter"],
      ["I lost motivation without accountability", "routine"],
      ["I couldn't find a schedule that fit my life", "routine"],
      ["I've tried before but didn't see results", "strength"],
      ["Nothing, this is my first time", "allround"],
    ],
  },
  {
    q: "What would keep you coming back the most?",
    o: [
      ["A coach who can work around my injuries and niggles", "starter"],
      ["A gym environment that's friendly and motivating", "allround"],
      ["Results: hitting my target numbers", "strength"],
      ["Structure and accountability", "routine"],
    ],
  },
  {
    q: "How many sessions would you like to realistically fit in a week?",
    o: [
      ["1 to 2, to start with", "starter"],
      ["3, like clockwork", "routine"],
      ["4 or more", "strength"],
      ["Depends on the week", "allround"],
    ],
  },
];

const TOTAL = QS.length + 1;

type Answer = { j: number; t: TypeKey; text: string };
type View =
  | { kind: "intro" }
  | { kind: "question"; i: number }
  | { kind: "gate" }
  | { kind: "reveal"; k: TypeKey };

function tally(ans: (Answer | undefined)[]) {
  const t: Record<TypeKey, number> = { starter: 0, routine: 0, strength: 0, allround: 0 };
  ans.forEach((a) => a && t[a.t]++);
  return t;
}
function winner(ans: (Answer | undefined)[]): TypeKey {
  const t = tally(ans);
  return ORDER.reduce((b, k) => (t[k] > t[b] ? k : b), ORDER[0]);
}

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

export function Quiz() {
  const [view, setView] = useState<View>({ kind: "intro" });
  const [ans, setAns] = useState<(Answer | undefined)[]>([]);
  const [who, setWho] = useState({ name: "", phone: "", email: "" });
  const [err, setErr] = useState("");
  const [progress, setProgress] = useState(0);
  const [barsOn, setBarsOn] = useState(false);
  const advance = useRef<ReturnType<typeof setTimeout> | null>(null);
  const viewRef = useRef<HTMLDivElement>(null);

  useEffect(() => () => {
    if (advance.current) clearTimeout(advance.current);
  }, []);

  // Each new step: put focus where the user acts next, and animate the reveal bars in.
  useEffect(() => {
    const root = viewRef.current;
    if (!root) return;
    if (view.kind === "question") {
      root.querySelector<HTMLButtonElement>("button")?.focus({ preventScroll: true });
    } else if (view.kind === "gate") {
      root.querySelector<HTMLInputElement>("input")?.focus({ preventScroll: true });
    }
    if (view.kind === "reveal") {
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const t = setTimeout(() => setBarsOn(true), reduce ? 0 : 250);
      return () => clearTimeout(t);
    }
  }, [view]);

  function go(next: View) {
    if (advance.current) clearTimeout(advance.current);
    setView(next);
    setErr("");
    setBarsOn(false);
    if (next.kind === "intro") setProgress(0);
    if (next.kind === "question") setProgress(next.i);
    if (next.kind === "gate") setProgress(QS.length);
    if (next.kind === "reveal") setProgress(TOTAL);
    if (next.kind !== "intro") window.scrollTo({ top: 0 });
  }

  function pick(i: number, j: number) {
    const o = QS[i].o[j];
    setAns((prev) => {
      const next = [...prev];
      next[i] = { j, t: o[1], text: o[0] };
      return next;
    });
    setProgress(i + 1);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (advance.current) clearTimeout(advance.current);
    advance.current = setTimeout(
      () => go(i + 1 < QS.length ? { kind: "question", i: i + 1 } : { kind: "gate" }),
      reduce ? 150 : 420,
    );
  }

  function goBack() {
    if (view.kind === "question") go(view.i === 0 ? { kind: "intro" } : { kind: "question", i: view.i - 1 });
    else if (view.kind === "gate") go({ kind: "question", i: QS.length - 1 });
  }

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const name = who.name.trim();
    const phone = who.phone.trim();
    const email = who.email.trim();
    if (!name) return setErr("Pop your first name in.");
    if (!phone) return setErr("Add your mobile number.");
    if (phone.replace(/\D/g, "").length < 8) return setErr("That mobile number looks a bit short.");
    if (!email) return setErr("Add your email.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setErr("That email doesn't look quite right.");

    const k = winner(ans);
    const payload = {
      first_name: name,
      email,
      phone,
      quiz_result: TYPES[k].title,
      quiz_result_key: k,
      quiz_answers: QS.map((Q, i) => `${Q.q} ${ans[i]?.text ?? ""}`).join(" | "),
      quiz_scores: JSON.stringify(tally(ans)),
      source: "Altern8 quiz (where to start)",
      page: location.href,
    };
    if (WEBHOOK_URL) {
      fetch(WEBHOOK_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify(payload),
      }).catch(() => {});
    }
    go({ kind: "reveal", k });
  }

  const showBack = view.kind === "question" || view.kind === "gate";

  return (
    <div className={s.root}>
      <div className={s.wrap}>
        <div className={s.top}>
          <span className={s.label}>Where to start quiz</span>
          <button type="button" className={cx(s.back, showBack && s.on)} onClick={goBack} tabIndex={showBack ? 0 : -1}>
            ‹ Back
          </button>
        </div>
        <div className={s.bar} aria-hidden>
          <i style={{ width: `${Math.round((progress / TOTAL) * 100)}%` }} />
        </div>

        <div ref={viewRef}>
          {view.kind === "intro" && (
            <section key="intro" className={cx(s.hero, s.in)}>
              <Image
                src="/images/quiz/hall.jpg"
                alt="Kieren coaching a small group class at Altern8"
                width={675}
                height={900}
                sizes="(max-width: 760px) 100vw, 728px"
                priority
              />
              <div className={s.txt}>
                <h1>
                  Answer {QS.length} questions. We&apos;ll tell you <span>exactly where to start.</span>
                </h1>
                <p className={s.lead}>
                  Thinking about getting back into training? Take this 1-minute quiz and get a free starting
                  plan built around your goals, your week and where you&apos;re at right now.
                </p>
                <div className={s.meta}>
                  <span>
                    <b>{QS.length}</b> questions
                  </span>
                  <span>
                    <b>1</b> minute
                  </span>
                  <span>
                    <b>Free</b> starting plan
                  </span>
                </div>
                <button type="button" className={s.btn} onClick={() => go({ kind: "question", i: 0 })}>
                  Show me where to start
                </button>
              </div>
            </section>
          )}

          {view.kind === "question" && (
            <section key={`q${view.i}`} className={s.in}>
              <div className={s.qn}>
                Question {view.i + 1} of {QS.length}
              </div>
              <h2>{QS[view.i].q}</h2>
              <div className={s.tiles}>
                {QS[view.i].o.map(([text], j) => (
                  <button
                    key={j}
                    type="button"
                    className={cx(s.tile, ans[view.i]?.j === j && s.sel)}
                    style={{ "--i": j } as CSSProperties}
                    aria-pressed={ans[view.i]?.j === j}
                    onClick={() => pick(view.i, j)}
                  >
                    <span className={s.letter}>{"ABCDEF"[j]}</span>
                    <span className={s.answer}>{text}</span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {view.kind === "gate" && (
            <section key="gate" className={cx(s.card, s.gate, s.in)}>
              <div className={s.qn}>Your result is ready</div>
              <h2>Where should we send your plan?</h2>
              <p>We&apos;ll show your starting point straight away and send your plan to you.</p>
              <form noValidate onSubmit={submit}>
                <label htmlFor="a8t-n">First name</label>
                <input
                  id="a8t-n"
                  autoComplete="given-name"
                  value={who.name}
                  onChange={(e) => setWho({ ...who, name: e.target.value })}
                />
                <label htmlFor="a8t-m">Mobile</label>
                <input
                  id="a8t-m"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="04xx xxx xxx"
                  value={who.phone}
                  onChange={(e) => setWho({ ...who, phone: e.target.value })}
                />
                <label htmlFor="a8t-e">Email</label>
                <input
                  id="a8t-e"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  value={who.email}
                  onChange={(e) => setWho({ ...who, email: e.target.value })}
                />
                <p className={s.err} aria-live="polite">
                  {err}
                </p>
                <button type="submit" className={cx(s.btn, s.full)}>
                  Show my starting point
                </button>
                <p className={s.fine}>
                  Only used to send your plan and follow up about training. Reply STOP anytime.
                </p>
              </form>
            </section>
          )}

          {view.kind === "reveal" && (
            <Reveal
              k={view.k}
              ans={ans}
              name={who.name.split(" ")[0]}
              barsOn={barsOn}
              onRetake={() => {
                setAns([]);
                go({ kind: "intro" });
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}

function Reveal({
  k,
  ans,
  name,
  barsOn,
  onRetake,
}: {
  k: TypeKey;
  ans: (Answer | undefined)[];
  name: string;
  barsOn: boolean;
  onRetake: () => void;
}) {
  const R = TYPES[k];
  const t = tally(ans);
  const pct = (key: TypeKey) => Math.round((t[key] / QS.length) * 100);
  const rows = [...ORDER].sort((a, b) => t[b] - t[a] || ORDER.indexOf(a) - ORDER.indexOf(b));

  return (
    <section key="reveal" className={s.in}>
      <div className={cx(s.card, s.reveal)}>
        <p>{name}, your starting point is</p>
        <div className={s.big}>{R.title}</div>
        <p className={s.why}>{R.why}</p>
        <div className={s.match}>
          {rows.map((key) => (
            <div key={key} className={key === k ? s.me : undefined}>
              <span>{TYPES[key].short}</span>
              <span className={s.track}>
                <i style={{ width: barsOn ? `${pct(key)}%` : 0 }} />
              </span>
              <b>{pct(key)}%</b>
            </div>
          ))}
        </div>
      </div>

      <div className={cx(s.card, s.plan)}>
        <h3>Your starting plan</h3>
        <p className={s.prog}>{R.prog}</p>
        <ol>
          {R.plan.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ol>
        <blockquote>
          “{R.quote}”<cite>{R.who}</cite>
        </blockquote>
        <div className={s.offer}>
          <span className={s.big}>{site.offer.price}</span>
          <p>4-week intro: unlimited small-group classes plus 8 nutrition lessons.</p>
        </div>
        <div className={s.btns}>
          <a className={cx(s.btn, s.dk, s.full)} href={BOOK} target="_blank" rel="noopener">
            Book a chat with our team
          </a>
          <a className={cx(s.btn, s.ln, s.full)} href={site.claimIntroHref}>
            See the intro offer
          </a>
        </div>
        <div className={s.coach}>
          <Image src="/images/quiz/kieren.jpg" alt="" width={600} height={900} sizes="52px" />
          <p>Kieren, head coach. Questions? Call or text {site.phone.display}.</p>
        </div>
      </div>
      <button type="button" className={s.retake} onClick={onRetake}>
        Retake the quiz
      </button>
    </section>
  );
}
