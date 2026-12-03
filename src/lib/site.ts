// Central site data. Links point at the current live site until the
// matching revamp pages exist; swap them here in one place.

const LIVE = "https://www.altern8training.com.au";

export const site = {
  name: "Altern8 Training",
  phone: { display: "0450 909 388", href: "tel:+61450909388" },
  email: "altern8.training@gmail.com",
  // "Claim my 4-week intro" lands on the live intro-offer page for now.
  claimIntroHref: `${LIVE}/intro-offer/`,
  // "Book a chat with KP": the existing book-a-call page.
  chatWithKpHref: "https://welcome.altern8training.com.au/book-a-call-3514",
  timetableHref: `${LIVE}/schedule/`,
  nav: [
    { label: "Services", href: `${LIVE}/intro-to-training-programs/` },
    { label: "About", href: `${LIVE}/our-story/` },
    { label: "Resources", href: `${LIVE}/category/blog/` },
    { label: "Store", href: `${LIVE}/store/` },
    { label: "Reviews", href: `${LIVE}/reviews/` },
    { label: "Contact", href: `${LIVE}/contact/` },
  ],
  offer: {
    title: "4-Week Intro Program",
    price: "$159",
    detail: "8 nutrition lessons · Coached at your level",
    detailShort: "8 nutrition lessons included",
  },
  // SAMPLE TEXT ONLY: the owner will replace this with a real member's quote
  // (word for word), their name and their own context line.
  testimonial: {
    quote: "I finally found training that fits around school drop-offs. The coaches know my name and my limits.",
    name: "Sarah M.",
    context: "Trains before the kids wake up",
  },
  // From the Google Business Profile, as of 3 Dec 2026. Update as reviews come in.
  reviews: {
    rating: "5.0",
    count: "143",
    href: "https://www.google.com/maps/place/Altern8+Training+-+St+Ives+Gym+%26+Fitness+Center/@-33.7090578,151.1629156,17z/data=!4m8!3m7!1s0x6b0d57d27c27e8cb:0x1f0b99674e9d3430!8m2!3d-33.7090578!4d151.1629156!9m1!1b1!16s%2Fg%2F11q9l05cm5?hl=en",
  },
  services: [
    "Group classes",
    "Outdoor classes",
    "Intro to training",
    "8-week strength program",
    "161 Warrimoo Ave, St Ives Chase",
  ],
} as const;
