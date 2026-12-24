import Link from "next/link";
import { type Faq, allFaqs, faqGroups } from "@/lib/faqs";
import { site } from "@/lib/site";
import {
  Arrow,
  CARD,
  CtaBand,
  EYEBROW,
  H3,
  INNER,
  PILL,
  ResourcesHero,
  ResourcesShell,
  SECTION,
} from "./resources-ui";

// schema.org FAQPage, for search results.
function FaqJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: allFaqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <script
      type="application/ld+json"
      // "<" escaped so the JSON can't close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

function Question({ faq }: { faq: Faq }) {
  return (
    <li>
      <details className={`${CARD} group rounded-[20px] open:border-[#3A3A3A]`}>
        <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-[20px] px-7 py-6 max-sm:px-5 max-sm:py-5 [&::-webkit-details-marker]:hidden">
          <h3 className="m-0 font-sans text-[20px] font-extrabold leading-[1.25] tracking-[-0.025em] text-[#F5F3EE] max-sm:text-[18px]">
            {faq.q}
          </h3>
          <span
            aria-hidden
            className="inline-flex size-10 flex-none items-center justify-center rounded-full border border-[#2A2A2A] text-[#F5F3EE] transition-[rotate,background-color,color,border-color] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-open:rotate-45 group-open:border-volt group-open:bg-volt group-open:text-[#111111] group-hover:border-volt motion-reduce:transition-none"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </span>
        </summary>
        <div className="flex flex-col items-start gap-5 px-7 pb-7 max-sm:px-5 max-sm:pb-6">
          <p className="m-0 max-w-[68ch] text-[17px] leading-[1.7] text-[#C9C6BF]">{faq.a}</p>
          {faq.link && (
            <Link
              href={faq.link.href}
              className="group/link inline-flex items-center gap-2 text-[15px] font-semibold text-volt hover:text-volt-hi"
            >
              {faq.link.label}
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
                className="flex-none transition-transform duration-300 ease-[ease] group-hover/link:translate-x-1 motion-reduce:transition-none"
              >
                <path d="M4 12h16M14 6l6 6-6 6" />
              </svg>
            </Link>
          )}
        </div>
      </details>
    </li>
  );
}

function Topics() {
  return (
    <nav aria-label="FAQ topics" className="flex min-w-0 flex-col gap-4 lg:col-start-1 lg:row-start-1">
      <p className={`${EYEBROW} text-[11px] text-[#8A877F]`}>Topics</p>
      <ul className="m-0 flex list-none flex-wrap gap-2.5 p-0 lg:flex-col lg:gap-1">
        {faqGroups.map((g) => (
          <li key={g.id}>
            <a
              href={`#${g.id}`}
              className="inline-flex h-11 items-center gap-3 rounded-full border border-[#2A2A2A] px-5 text-[15px] font-semibold text-[#F5F3EE] hover:border-volt hover:text-volt lg:h-auto lg:w-full lg:justify-between lg:rounded-none lg:border-0 lg:px-0 lg:py-2"
            >
              {g.title}
              <span className="text-[13px] font-medium text-[#8A877F]">{g.faqs.length}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function StillStuck() {
  return (
    <aside
      aria-label="Contact"
      className={`${CARD} flex flex-col gap-4 self-start rounded-[24px] p-7 max-sm:p-6 lg:sticky lg:top-8 lg:col-start-1 lg:row-start-2`}
    >
      <p className={`${EYEBROW} text-[12px] text-volt`}>Questions?</p>
      <h2 className="m-0 font-sans text-[24px] font-extrabold leading-[1.1] tracking-[-0.035em]">
        Talk to a coach
      </h2>
      <p className="m-0 text-[15px] leading-[1.6] text-[#A9A69F]">
        Call{" "}
        <a
          href={site.phone.href}
          className="whitespace-nowrap font-semibold text-[#F5F3EE] underline underline-offset-2 hover:text-volt"
        >
          {site.phone.display}
        </a>{" "}
        or send us a message.
      </p>
      <Link
        href="/contact"
        className={`${PILL} group gap-2 self-start border border-[#2A2A2A] text-[#F5F3EE] hover:border-volt hover:text-volt`}
      >
        Contact us
        <Arrow />
      </Link>
    </aside>
  );
}

export function FaqPage() {
  return (
    <ResourcesShell>
      <FaqJsonLd />
      <ResourcesHero
        eyebrow="Resources · FAQ"
        title={
          <>
            Your FAQs <span className="whitespace-nowrap text-volt">answered.</span>
          </>
        }
        sub="Our gym FAQs are designed to provide you with the clarity you need. Feel free to explore this section and get the details you're looking for."
        active="faq"
        onFirstPage
      />
      <section aria-label="Questions" className={`${SECTION} pb-6`}>
        <div
          className={`${INNER} grid gap-x-16 gap-y-12 lg:grid-cols-[260px_minmax(0,1fr)] lg:grid-rows-[auto_1fr]`}
        >
          <Topics />
          <div className="flex min-w-0 flex-col gap-14 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            {faqGroups.map((g) => (
              <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="flex scroll-mt-8 flex-col gap-5">
                <h2 id={`${g.id}-title`} className={H3}>
                  {g.title}
                </h2>
                <ul className="m-0 flex list-none flex-col gap-3 p-0">
                  {g.faqs.map((f) => (
                    <Question key={f.q} faq={f} />
                  ))}
                </ul>
              </section>
            ))}
          </div>
          <StillStuck />
        </div>
      </section>
      <CtaBand
        title="Just the beginning."
        sub="Our goal is to one day create a “one-stop shop” for anyone looking to improve their fitness. Start yours with a free chat."
        link={{ label: "Contact us", href: "/contact" }}
      />
    </ResourcesShell>
  );
}
