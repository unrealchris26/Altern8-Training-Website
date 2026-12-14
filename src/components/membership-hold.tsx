import Script from "next/script";
import { HoldFeeEstimator } from "./hold-fee-estimator";

const EYEBROW = "font-sans font-xwide text-[13px] font-bold tracking-[0.16em] text-volt";
const STAT = "font-sans text-[32px] font-extrabold leading-none tracking-[-0.03em]";

const STEPS = [
  {
    title: "Send the form",
    text: "Pick the day you leave and the day you’ll be back training.",
  },
  {
    title: "We set up the hold",
    text: "We pause your membership in our system and work out any fee.",
  },
  {
    title: "Check your email",
    text: "You’ll get a confirmation with your dates and fee, if there is one.",
  },
];

/*
  The hold request form is GoHighLevel's own form, embedded. Submissions go
  straight into GHL, which sends the "New suspension request" email, adds the
  Suspensions pipeline card and runs the fee / no-fee automations. GHL's embed
  script sizes the iframe to fit the form.
*/
const GHL_FORM_ID = "7t11EQnzzN4zxXQ6WT32";

export function MembershipHold() {
  return (
    <div className="bg-[#111111] font-inter leading-[normal] text-[#F5F3EE]">
      <section className="px-[max(5vw,20px)] pb-[120px] pt-[88px]">
        <div className="mx-auto flex max-w-[1216px] flex-wrap items-start gap-x-16 gap-y-14">
          {/* How holds work, then the fee estimate. Comes first on phones. */}
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-9">
            <div className="flex flex-col gap-5">
              <span className={EYEBROW}>MEMBERS · MEMBERSHIP HOLDS</span>
              <h1 className="m-0 font-sans text-[clamp(44px,5.6vw,72px)] font-extrabold leading-[0.98] tracking-[-0.04em]">
                Going away? <span className="text-volt">Pause your membership.</span>
              </h1>
              <p className="m-0 max-w-[46ch] text-[18px] leading-[1.65] text-[#C9C6BF]">
                Holidays, travel, a busy stretch at work: let us know your dates and we&rsquo;ll
                put your membership on hold.
              </p>
            </div>

            <ol className="flex flex-col gap-[22px]">
              {STEPS.map((step, i) => (
                <li key={step.title} className="flex items-start gap-4">
                  <span
                    aria-hidden
                    className="inline-flex size-10 flex-none items-center justify-center rounded-full border-2 border-volt font-sans text-[15px] font-extrabold text-volt"
                  >
                    {i + 1}
                  </span>
                  <div className="flex flex-col gap-1 pt-1">
                    <span className="font-sans text-[19px] font-bold tracking-[-0.01em]">
                      {step.title}
                    </span>
                    <span className="text-[15px] leading-[1.55] text-[#A9A69F]">{step.text}</span>
                  </div>
                </li>
              ))}
            </ol>

            <div className="flex flex-col gap-4 rounded-[22px] border border-[#2A2A2A] bg-[#1A1A1A] p-[26px]">
              <h2 className="font-sans font-xwide text-[12px] font-bold tracking-[0.16em] text-volt">
                HOW HOLD FEES WORK
              </h2>
              <div className="flex flex-wrap gap-3">
                <div className="flex-[1_1_150px] rounded-[16px] bg-volt p-[18px] text-[#111111]">
                  <div className={STAT}>7 days free</div>
                  <div className="mt-1.5 text-[14px] font-medium">in each 3-month contract</div>
                </div>
                <div className="flex-[1_1_150px] rounded-[16px] border border-[#2A2A2A] bg-[#111111] p-[18px]">
                  <div className={`${STAT} text-volt`}>$2 / day</div>
                  <div className="mt-1.5 text-[14px] font-medium text-[#C9C6BF]">
                    for every day after that
                  </div>
                </div>
              </div>
              <p className="m-0 text-[14px] leading-[1.6] text-[#A9A69F]">
                Example: away for 14 days with no other holds this contract = 7 free days + 7 ×
                $2 = <b className="text-[#F5F3EE]">$14</b>.
              </p>
              <HoldFeeEstimator />
            </div>
          </div>

          {/* The request form (GoHighLevel). */}
          <div className="box-border flex min-w-0 flex-[1.1_1_480px] flex-col gap-5 rounded-[28px] border border-[#2A2A2A] bg-[#1A1A1A] p-[clamp(24px,4vw,40px)]">
            <div className="flex flex-col gap-1.5">
              <h2 className="m-0 font-sans text-[30px] font-extrabold tracking-[-0.03em]">
                Hold request
              </h2>
              <span className="text-[15px] text-[#A9A69F]">Fields marked * are required.</span>
            </div>
            <iframe
              src={`https://api.leadconnectorhq.com/widget/form/${GHL_FORM_ID}`}
              id={`inline-${GHL_FORM_ID}`}
              title="Hold request form"
              className="block h-[1650px] w-full border-0"
              data-layout="{'id':'INLINE'}"
              data-trigger-type="alwaysShow"
              data-trigger-value=""
              data-activation-type="alwaysActivated"
              data-activation-value=""
              data-deactivation-type="neverDeactivate"
              data-deactivation-value=""
              data-form-name="Pause your membership"
              data-height="1650"
              data-layout-iframe-id={`inline-${GHL_FORM_ID}`}
              data-form-id={GHL_FORM_ID}
            />
            <span className="text-center text-[13px] leading-[1.5] text-[#8A877F]">
              Questions? Call or text 0450 909 388.
            </span>
          </div>
        </div>
      </section>
      <Script src="https://link.msgsndr.com/js/form_embed.js" strategy="afterInteractive" />
    </div>
  );
}
