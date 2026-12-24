// Real Google reviews, shown in the Member stories review ticker on the
// homepage, in this order, and on the /reviews page. Copy each one word for
// word from Google, including its spelling and punctuation. Never write or
// edit review text.
//
// To add a review, append an entry: the ticker and its "Review X of N" count
// pick it up automatically. `photo` is optional: put the reviewer's Google
// profile photo in public/images/ and give its path, or leave it out and the
// card shows their initial in a coloured circle, as Google does.

import { site } from "./site";

/*
  Settings for the /reviews page. The rating and review count are the ones
  in lib/site.ts (site.reviews), shared with the homepage: update them there
  and both pages follow.
*/
export const reviewsPage = {
  rating: site.reviews.rating,
  reviewCount: site.reviews.count,
  // TODO(reviews): Altern8's Google reviews link, to be supplied.
  // "Read all reviews on Google" goes here.
  googleReviewsUrl: "#TODO-google-reviews-url",
  // TODO(reviews): Google "write a review" link, to be supplied.
  // "Already a member? Leave us a review" goes here.
  leaveReviewUrl: "#TODO-leave-review-url",
  // Shown big at the top of the page (left out of the grid below it).
  featured: "Heather McEvoy",
  // The one yellow card in the grid.
  highlighted: "Veenu Bharara",
};

export type GoogleReview = {
  name: string;
  text: string;
  photo?: string;
};

export const googleReviews: readonly GoogleReview[] = [
  {
    name: "Rebecca Hill",
    photo: "/images/review-rebecca-hill.jpg",
    text: "I joined Altern8 2 months ago thinking that I would try and fit in one session per week. I love the flexibility of the classes and all the trainers are amazing. They are so encouraging and they keep me motivated. I now attend 3-4 times per week.",
  },
  {
    name: "Heather McEvoy",
    photo: "/images/review-heather-mcevoy.jpg",
    text: "I never thought I would be able to do this kind of workout due to age and injuries. But with the care, expertise, and attention to form, Kieren and all the team at Altern8 show, my health, strength and overall wellbeing is the best it has been in years! It's a great friendly gym community. Highly recommended!!",
  },
  {
    name: "Kim Pappas",
    photo: "/images/review-kim-pappas.jpg",
    text: "I swear by Altern8. The team provide a really focused workout. I have a bad back and they are so flexible in changing up my workout to avoid injury and offer suitable alternatives, yet similar intensity. Love the social aspect too. A real community spirit. Means I’m looking forward to going each morning.",
  },
  {
    name: "Veenu Bharara",
    photo: "/images/review-veenu-bharara.jpg",
    text: "I was never a gym person till last year, never liked the closed feeling of it. When I got referred to Altern8 last year, I discovered a format which suits me and the community was the bonus. Thanks to Kieren and team for creating a supportive environment for everyone to achieve their goals.",
  },
  {
    name: "Sue Frawley",
    photo: "/images/review-sue-frawley.jpg",
    text: "Altern8 Training is a hidden gem in St Ives. I highly recommend training here. Classes cater for every age and fitness level. They are fun, quick, ever changing and empowering. … Now in my 50’s I feel so lucky to be at Altern8.",
  },
  {
    name: "Rebecca",
    photo: "/images/review-rebecca.jpg",
    text: "Training with Altern8 has been a game changer for me. For years I trained at the gym with no results or motivation to go. … I love seeing the same friendly faces at each class which motivates me to go.",
  },
  {
    name: "Natali Tchelet",
    photo: "/images/review-natali-tchelet.jpg",
    text: "Altern8 is exactly what I needed as it is more than just a gym- It is training in small groups with a trainer who know me, guide me and check on me regularly. I also like that I can choose the right program for me and choose the lessons that work for me every week.",
  },
];
