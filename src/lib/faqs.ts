// FAQs (Resources → FAQ), from the live /faqs/ page, grouped by topic.
//
// Answers are word for word from the live page apart from three typo fixes:
// "you can still et your workout in" → "get", "a 8 module course" →
// "an 8-module course", and "how does the … classes work" → "how do".
// Question capitalisation is made consistent ("How Often Should I Train?").

export type Faq = {
  q: string;
  a: string;
  /** Optional next step shown under the answer. */
  link?: { label: string; href: string };
};

export type FaqGroup = { id: string; title: string; faqs: readonly Faq[] };

export const faqGroups: readonly FaqGroup[] = [
  {
    id: "getting-started",
    title: "Getting started",
    faqs: [
      {
        q: "Do I need to be fit to start?",
        a: "Not at all! That's what we're here for. Many of our members are returning to training after a break or are beginners.",
      },
      {
        q: "Can I join if I have an injury?",
        a: "Absolutely! Our trainers excel at customizing exercises to work around injuries, ensuring everyone can safely participate while still being challenged.",
      },
      {
        q: "How do I start?",
        a: "Kickstart your fitness journey with our highly recommended 4-Week Intro Program. This program is expertly designed to ease you into training progressively and with precision, a proven formula for success.",
        link: { label: "Start now", href: "/intro-to-training-programs" },
      },
      {
        q: "How often should I train?",
        a: "To begin, we suggest committing to 2 sessions per week. Once you start feeling the difference and have built some consistency, most of our members aim for 3-4 sessions weekly, depending on individual goals and schedules.",
      },
    ],
  },
  {
    id: "sessions-and-programs",
    title: "Sessions & programs",
    faqs: [
      {
        q: "How long are sessions and how do the “turn up anytime” classes work?",
        a: "Our sessions are designed to fit seamlessly into your day, running for around 45 minutes. They include a warm-up, the workout, and an optional cool-down for those who want that extra TLC. Our “turn up anytime” classes are unique. They still take 45 minutes and we've designed them to give you the freedom to start at your convenience. No need to stress about being a tad late due to family or traffic; you can still get your workout in!",
        link: { label: "See the timetable", href: "/timetable" },
      },
      {
        q: "When's your next 4-week and 8-week program?",
        a: "Our 4-week programs are ongoing, ready for you to start at any time. Our 8-week programs are thoughtfully scheduled to align with certain school terms for maximum commitment. Get in touch to discover when the next program is starting!",
        link: { label: "Get in touch", href: "/contact" },
      },
      {
        q: "Do you provide nutritional support?",
        a: "We provide valuable guidance through our 8-week program, although please note that we are not certified nutritionists. For a deeper dive into nutrition, we offer an 8-module course from a qualified dietitian and regularly host educational workshops with a registered dietitian. Contact us to discover when the next workshop is happening!",
        link: { label: "Contact us", href: "/contact" },
      },
      {
        q: "Can I train with my kids?",
        a: "Train with your kids at Altern8! We handle this on a case-by-case basis, but typically, we welcome children over 14 years old, with a legal guardian always present. If your kids are over 16, they can train independently with your consent. Join us and make fitness a thrilling part of your life at Altern8! Your journey begins here.",
      },
    ],
  },
  {
    id: "membership",
    title: "Membership & reviews",
    faqs: [
      {
        q: "What are the contract terms?",
        a: "We value your freedom, which is why our membership contracts are short-term. They run for just 3 months and automatically renew, but you can opt out with just 28 days' notice. Plus, each 3-month contract allows for up to 7 days of suspension, perfect for school holidays and more. Should you need longer suspension, it's just a small fee of $2 per day.",
        link: { label: "Request a hold", href: "/membership-hold" },
      },
      {
        q: "What are people saying about Altern8?",
        a: "Curious about the Altern8 experience? Check out our trove of reviews and testimonials. Our members are our best storytellers!",
        link: { label: "See reviews", href: "/reviews" },
      },
    ],
  },
];

export const allFaqs = faqGroups.flatMap((g) => g.faqs);
