// Central site data. Links point at the current live site until the
// matching revamp pages exist; swap them here in one place.

const LIVE = "https://www.altern8training.com.au";

export const site = {
  name: "Altern8 Training",
  // The site's domain, for absolute URLs (structured data).
  url: LIVE,
  phone: { display: "0450 909 388", href: "tel:+61450909388" },
  email: "altern8.training@gmail.com",
  // "Claim my 4-week intro" (and "Start 4-week intro"): the Intro to
  // Training Program page, which has the price card and checkout.
  claimIntroHref: "/intro-to-training-programs",
  // "Book a chat with our team": the existing book-a-call page.
  chatWithTeamHref: "https://welcome.altern8training.com.au/book-a-call-3514",
  // The /book-a-chat page, with the live GHL booking calendar. The hero
  // button links here.
  bookAChatHref: "/book-a-chat",
  timetableHref: `${LIVE}/schedule/`,
  // Resources pages (all rebuilt here).
  resources: {
    recipesHref: "/category/free-recipes",
    blogHref: "/category/blog",
    faqHref: "/faqs",
  },
  quizHref: "/quiz",
  // Intro to Training Program page (same URL as on the live site).
  introProgram: {
    href: "/intro-to-training-programs",
    // "Get started today" on the price card: the WellnessLiving checkout.
    getStartedHref:
      "https://app.wellnessliving.com/rs/catalog-view.html?k_business=413685&id_sale=1&k_id=2763186",
  },
  // Members-only "Pause your membership" page: footer link only, not in the menu.
  membershipHoldHref: "/membership-hold",
  directionsHref:
    "https://www.google.com/maps/place/Altern8+Training+-+St+Ives+Gym+%26+Fitness+Center/@-33.7090578,151.1629156,17z/data=!4m8!3m7!1s0x6b0d57d27c27e8cb:0x1f0b99674e9d3430!8m2!3d-33.7090578!4d151.1629156!16s%2Fg%2F11q9l05cm5",
  social: {
    instagram: "https://www.instagram.com/altern8training/",
    facebook: "https://www.facebook.com/altern8training/",
    whatsapp: "https://api.whatsapp.com/message/4K64IS4L5BKII1?autoload=1&app_absent=0",
  },
  legal: {
    privacy: `${LIVE}/privacy-policy/`,
    terms: `${LIVE}/terms-of-use/`,
  },
  nav: [
    {
      label: "Services",
      href: "/intro-to-training-programs",
      // Shown as a dropdown in the header. Internal routes start with "/".
      children: [
        {
          label: "Intro to Training Program",
          note: "4 weeks, $199",
          href: "/intro-to-training-programs",
        },
        {
          label: "Where to start quiz",
          note: "5 questions, 1 minute, a free plan",
          href: "/quiz",
        },
      ],
    },
    { label: "Timetable", href: "/timetable" },
    {
      label: "About",
      href: "/our-story",
      children: [
        { label: "Our story", note: "How Altern8 started", href: "/our-story" },
        { label: "Our team", note: "Meet the coaches", href: "/our-team" },
      ],
    },
    // Also shown as active on recipe and blog posts (SiteHeader section="Resources").
    {
      label: "Resources",
      href: "/category/blog",
      children: [
        { label: "Blog", note: "Training and fitness articles", href: "/category/blog" },
        { label: "Free Recipes", note: "Simple, low-carb recipes", href: "/category/free-recipes" },
        { label: "FAQ", note: "Your questions answered", href: "/faqs" },
        // Not rebuilt yet: the live site's calculator.
        { label: "Macro Calculator", note: "Work out your daily macros", href: `${LIVE}/macro-calculator/` },
      ],
    },
    { label: "Store", href: "/store" },
    { label: "Reviews", href: "/reviews" },
    { label: "Contact", href: "/contact" },
  ],
  offer: {
    title: "4-Week Intro Program",
    price: "$199",
    detail: "8 nutrition lessons · Coached at your level",
    detailShort: "8 nutrition lessons included",
  },
  // Member quote from Rebecca Hill's Google review (shortened with "…",
  // otherwise word for word). The highlight is shown in yellow. Used on the
  // homepage hero card and the Intro to Training page.
  memberQuote: {
    lead: "I joined Altern8 2 months ago thinking that I would try and fit in one session per week. …",
    highlight: "I now attend 3-4 times per week.",
    name: "Rebecca Hill",
    photo: "/images/review-rebecca-hill.jpg",
    source: "Google review",
  },
  // From the Google Business Profile, as of 3 Dec 2026. Update as reviews come in.
  reviews: {
    rating: "5.0",
    count: "143",
    href: "https://www.google.com/maps/place/Altern8+Training+-+St+Ives+Gym+%26+Fitness+Center/@-33.7090578,151.1629156,17z/data=!4m8!3m7!1s0x6b0d57d27c27e8cb:0x1f0b99674e9d3430!8m2!3d-33.7090578!4d151.1629156!9m1!1b1!16s%2Fg%2F11q9l05cm5?hl=en",
    // "Read them on Google" in the Member stories rating bar.
    readMoreHref:
      "https://www.google.com/maps/place/Altern8+Training+-+St+Ives+Gym+%26+Fitness+Center/@-33.7090578,151.1629156,17z/data=!4m8!3m7!1s0x6b0d57d27c27e8cb:0x1f0b99674e9d3430!8m2!3d-33.7090578!4d151.1629156!16s%2Fg%2F11q9l05cm5",
  },
  services: [
    "Indoor group classes",
    "Outdoor classes",
    "Intro to training",
    "8-week strength program",
    "161 Warrimoo Ave, St Ives Chase",
  ],
} as const;
