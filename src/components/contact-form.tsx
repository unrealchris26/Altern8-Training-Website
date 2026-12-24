"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";

/*
  TODO(contact-form): paste the GHL Inbound Webhook URL here (the same kind
  of setup as WEBHOOK_URL in quiz.tsx). The payload includes the chosen
  "I'm interested in" option as `interest`.

  Until it's set, messages are NOT sent anywhere. In development the form
  still shows its confirmation so the page can be checked; in production it
  shows the error message (call or email us) instead, so no one thinks a
  message went through when it didn't.
*/
const WEBHOOK_URL = "";

const INTERESTS = [
  "4-Week Intro",
  "One-on-one coaching",
  "Small group",
  "Nutrition",
  "Something else",
] as const;

type Field = "firstName" | "lastName" | "email" | "phone";
type Values = Record<Field, string> & { message: string };
type Errors = Partial<Record<Field, string>>;

const FIELDS: {
  name: Field;
  label: string;
  type: string;
  autoComplete: string;
  inputMode?: "tel" | "email";
}[] = [
  { name: "firstName", label: "First name", type: "text", autoComplete: "given-name" },
  { name: "lastName", label: "Last name", type: "text", autoComplete: "family-name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email", inputMode: "email" },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel", inputMode: "tel" },
];

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.firstName.trim()) e.firstName = "Please enter your first name.";
  if (!v.lastName.trim()) e.lastName = "Please enter your last name.";
  if (!v.email.trim()) e.email = "Please enter your email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim()))
    e.email = "Please check your email address.";
  // Phone is optional; if given, it needs to look like a number.
  if (v.phone.trim() && v.phone.replace(/\D/g, "").length < 8)
    e.phone = "Please check your phone number.";
  return e;
}

const INPUT =
  "box-border h-[54px] w-full rounded-[14px] border border-[#2E2E2E] bg-[#111111] px-4 text-[16px] text-[#F5F3EE] transition-colors duration-200 placeholder:text-[#6E6B64] focus:border-volt focus-visible:outline-none aria-[invalid=true]:border-[#E5484D]";
const LABEL = "text-[14px] font-semibold text-[#C9C6BF]";
const ERROR = "m-0 text-[13px] text-[#FF8A8A]";

export function ContactForm() {
  const [values, setValues] = useState<Values>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });
  const [interest, setInterest] = useState<(typeof INTERESTS)[number]>(INTERESTS[0]);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  // Move focus to the confirmation so screen readers announce it.
  useEffect(() => {
    if (status === "sent") doneRef.current?.focus();
  }, [status]);

  const set = (name: keyof Values) => (value: string) => {
    setValues((v) => ({ ...v, [name]: value }));
    // Clear a field's error as soon as it's edited.
    if (name in errors) setErrors((e) => ({ ...e, [name]: undefined }));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = FIELDS.find((f) => found[f.name]);
    if (first) {
      formRef.current?.querySelector<HTMLInputElement>(`[name="${first.name}"]`)?.focus();
      return;
    }

    setStatus("sending");
    if (!WEBHOOK_URL) {
      if (process.env.NODE_ENV === "production") {
        setStatus("error");
      } else {
        console.warn("[contact-form] WEBHOOK_URL is not set: this message was not sent.");
        setStatus("sent");
      }
      return;
    }

    try {
      await fetch(WEBHOOK_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify({
          first_name: values.firstName.trim(),
          last_name: values.lastName.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          interest,
          message: values.message.trim(),
          source: "Altern8 contact page",
          page: location.href,
        }),
      });
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div
        ref={doneRef}
        tabIndex={-1}
        role="status"
        className="flex flex-col items-start gap-4 py-6 focus-visible:outline-none"
      >
        <span className="grid size-[46px] place-items-center rounded-[12px] bg-volt text-[#111111]">
          <svg
            aria-hidden
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        <h2 className="m-0 font-sans text-[32px] font-extrabold leading-[1.05] tracking-[-0.035em]">
          Thanks, {values.firstName.trim()}. Your message is on its way.
        </h2>
        <p className="m-0 text-[16px] leading-[1.6] text-[#A9A69F]">
          A coach will get back to you as soon as possible.
        </p>
      </div>
    );
  }

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} className="flex flex-col gap-7">
      <div className="flex flex-col gap-2">
        <h2 className="m-0 font-sans text-[clamp(28px,2.6vw,34px)] font-extrabold leading-[1.05] tracking-[-0.035em]">
          Send us a message
        </h2>
        <p className="m-0 text-[16px] leading-[1.6] text-[#A9A69F]">
          A coach will get back to you as soon as possible.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {FIELDS.map((f) => {
          const id = `contact-${f.name}`;
          const err = errors[f.name];
          return (
            <div key={f.name} className="flex min-w-0 flex-col gap-2">
              <label htmlFor={id} className={LABEL}>
                {f.label}
              </label>
              <input
                id={id}
                name={f.name}
                type={f.type}
                autoComplete={f.autoComplete}
                inputMode={f.inputMode}
                required={f.name !== "phone"}
                value={values[f.name]}
                onChange={(e) => set(f.name)(e.target.value)}
                aria-invalid={err ? true : undefined}
                aria-describedby={err ? `${id}-error` : undefined}
                className={INPUT}
              />
              {err && (
                <p id={`${id}-error`} className={ERROR}>
                  {err}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <fieldset className="m-0 flex min-w-0 flex-col gap-3 border-0 p-0">
        <legend className={`${LABEL} mb-3 p-0`}>I&rsquo;m interested in</legend>
        <div className="flex flex-wrap gap-2.5">
          {INTERESTS.map((opt) => (
            <label key={opt} className="cursor-pointer">
              <input
                type="radio"
                name="interest"
                value={opt}
                checked={interest === opt}
                onChange={() => setInterest(opt)}
                className="peer sr-only"
              />
              <span className="pressable inline-flex h-11 items-center rounded-full border border-[#2E2E2E] bg-[#111111] px-[18px] text-[14px] font-semibold text-[#E6E3DC] hover:border-[#4A4A4A] peer-checked:border-volt peer-checked:bg-volt peer-checked:text-[#111111] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-volt">
                {opt}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-col gap-2">
        <label htmlFor="contact-message" className={LABEL}>
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          value={values.message}
          onChange={(e) => set("message")(e.target.value)}
          placeholder="Tell us a little about your goals, or ask us anything."
          className={`${INPUT} h-[150px] resize-y py-3.5 leading-[1.55]`}
        />
      </div>

      {status === "error" && (
        <p role="alert" className="m-0 rounded-[14px] border border-[#4A2A2A] bg-[#1F1414] p-4 text-[14px] leading-[1.55] text-[#F5F3EE]">
          Sorry, your message didn&rsquo;t send. Please call{" "}
          <a href="tel:0450909388" className="font-bold text-volt underline">
            {site.phone.display}
          </a>{" "}
          or email{" "}
          <a href={`mailto:${site.email}`} className="font-bold text-volt underline [overflow-wrap:anywhere]">
            {site.email}
          </a>
          .
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <p className="m-0 max-w-[34ch] flex-[1_1_220px] text-[13px] leading-[1.5] text-[#8A877F]">
          By sending, you agree to be contacted by Altern8 Training.
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="pressable group inline-flex h-14 items-center justify-center gap-3 whitespace-nowrap rounded-full bg-volt px-7 text-[16px] font-semibold text-[#111111] hover:bg-volt-hi disabled:cursor-wait disabled:opacity-70 max-sm:w-full"
        >
          {status === "sending" ? "Sending…" : "Send message"}
          <svg
            aria-hidden
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-transform duration-300 ease-[ease] group-hover:translate-x-1 motion-reduce:transition-none"
          >
            <path d="M4 12h16M14 6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </form>
  );
}
