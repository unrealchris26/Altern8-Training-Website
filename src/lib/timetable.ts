/*
  Class timetable: the one place to edit session times.

  Each row is one class type on one day. Every time in `times` is its own
  session (a row with three times = three sessions). Everything on the
  /timetable page is built from this list: the day cards, their session
  counts and focus summaries, and the session rows.

  - day:   "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat"
  - times: start times, written like "5:30 AM" or "6:00 PM"
  - end:   optional end time ("10:00 AM"). Leave it out for normal sessions.
  - loc:   "Indoor" (the studio) or "Outdoor" (the park)
  - note:  optional. Without one the row says "Studio session" (Indoor) or
           "Park session" (Outdoor).
  - part:  "Morning" or "Evening": which group the session is listed under.
  - inDaySummary: set to false to leave this focus out of the day card's
           summary line (the sessions still show in the schedule).
*/

export type Day = "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat";
export type Loc = "Indoor" | "Outdoor";
export type Part = "Morning" | "Evening";

type Row = {
  day: Day;
  times: string[];
  end?: string;
  focus: string;
  loc: Loc;
  note?: string;
  part: Part;
  inDaySummary?: boolean;
};

const MORNINGS = ["5:30 AM", "6:15 AM", "7:00 AM", "7:45 AM", "8:45 AM", "9:30 AM"];

export const TIMETABLE: Row[] = [
  { day: "Mon", times: MORNINGS, focus: "Legs & Cardio", loc: "Indoor", part: "Morning" },
  { day: "Tue", times: MORNINGS, focus: "Upper Body & Core", loc: "Indoor", part: "Morning" },
  { day: "Wed", times: MORNINGS, focus: "Full Body & Cardio", loc: "Indoor", part: "Morning" },
  { day: "Thu", times: MORNINGS, focus: "Legs & Core", loc: "Indoor", part: "Morning" },
  {
    day: "Fri",
    times: ["5:30 AM", "7:00 AM", "7:45 AM", "8:45 AM", "9:30 AM"],
    focus: "Cardio & Upper Body",
    loc: "Indoor",
    part: "Morning",
  },
  {
    day: "Fri",
    times: ["6:15 AM"],
    focus: "Boxing & Upper Body",
    loc: "Indoor",
    part: "Morning",
    inDaySummary: false,
  },
  {
    day: "Tue",
    times: ["5:30 PM"],
    end: "6:45 PM",
    focus: "Upper Body & Core",
    loc: "Indoor",
    note: "Last start 6:00 PM",
    part: "Evening",
  },
  {
    day: "Thu",
    times: ["5:30 PM"],
    end: "6:45 PM",
    focus: "Legs & Core",
    loc: "Indoor",
    note: "Last start 6:00 PM",
    part: "Evening",
  },
  {
    day: "Tue",
    times: ["6:15 AM"],
    end: "10:00 AM",
    focus: "Upper Body & Core",
    loc: "Outdoor",
    note: "Turn up anytime · last start 9:15 AM",
    part: "Morning",
  },
  {
    day: "Thu",
    times: ["6:15 AM"],
    end: "10:00 AM",
    focus: "Legs & Core",
    loc: "Outdoor",
    note: "Turn up anytime · last start 9:15 AM",
    part: "Morning",
  },
  {
    day: "Sat",
    times: ["7:00 AM"],
    end: "10:00 AM",
    focus: "Full Body & Cardio",
    loc: "Outdoor",
    note: "Turn up anytime · last start 9:15 AM",
    part: "Morning",
  },
  { day: "Mon", times: ["5:30 PM", "6:00 PM"], focus: "Legs & Cardio", loc: "Outdoor", part: "Evening" },
  { day: "Wed", times: ["5:30 PM", "6:00 PM"], focus: "Full Body & Cardio", loc: "Outdoor", part: "Evening" },
];

/* ---------- Everything below is worked out from TIMETABLE ---------- */

export const DAYS: { key: Day; name: string }[] = [
  { key: "Mon", name: "Monday" },
  { key: "Tue", name: "Tuesday" },
  { key: "Wed", name: "Wednesday" },
  { key: "Thu", name: "Thursday" },
  { key: "Fri", name: "Friday" },
  { key: "Sat", name: "Saturday" },
];

export type Session = {
  id: string;
  day: Day;
  start: string;
  end?: string;
  /** Minutes after midnight, for sorting. */
  startMin: number;
  focus: string;
  loc: Loc;
  note: string;
  part: Part;
  inDaySummary: boolean;
};

/** "5:30 PM" -> 1050 */
export function toMinutes(time: string): number {
  const m = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(time.trim());
  if (!m) throw new Error(`Timetable: can't read the time "${time}". Use the form "5:30 PM".`);
  const h = (Number(m[1]) % 12) + (m[3].toUpperCase() === "PM" ? 12 : 0);
  return h * 60 + Number(m[2]);
}

/** Every session on its own, sorted by day, then start time. */
export const SESSIONS: Session[] = TIMETABLE.flatMap((r) =>
  r.times.map((start) => ({
    id: `${r.day}-${start}-${r.loc}-${r.focus}`,
    day: r.day,
    start,
    end: r.end,
    startMin: toMinutes(start),
    focus: r.focus,
    loc: r.loc,
    note: r.note ?? (r.loc === "Indoor" ? "Studio session" : "Park session"),
    part: r.part,
    inDaySummary: r.inDaySummary ?? true,
  })),
).sort(
  (a, b) =>
    DAYS.findIndex((d) => d.key === a.day) - DAYS.findIndex((d) => d.key === b.day) ||
    a.startMin - b.startMin,
);

export const sessionsOn = (day: Day) => SESSIONS.filter((s) => s.day === day);

/** A day's focus areas for its card, in the order they first start. */
export const focusesOn = (day: Day) => [
  ...new Set(
    sessionsOn(day)
      .filter((s) => s.inDaySummary)
      .map((s) => s.focus),
  ),
];

/** 1 -> "1 session", 7 -> "7 sessions" */
export const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;
