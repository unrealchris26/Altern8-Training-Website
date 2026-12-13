// Real Google reviews, shown in the Member stories carousel on the homepage.
// Copy each one word for word from the Google Business Profile, including
// its spelling and punctuation. Never write or edit review text.
//
// To add a review, append an entry. `photo` is optional: put the reviewer's
// Google profile photo in public/images/ and give its path, or leave it out
// and the card shows their initial in a coloured circle, as Google does.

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
    name: "Veenu Bharara",
    photo: "/images/review-veenu-bharara.jpg",
    text: "I was never a gym person till last year, never liked the closed feeling of it. When I got referred to Altern8 last year, I discovered a format which suits me and the community was the bonus. Thanks to Kieren and team for creating a supportive environment for everyone to achieve their goals.",
  },
];
