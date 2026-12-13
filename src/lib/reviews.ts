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
  {
    name: "vanessa gavshon",
    text: "Altern8 is amazing. I couldn’t lift 2kg when I started and 8 months later I have so much more strength! The group sessions are fun, good balance of intensity and the trainers are always there to give guidance and encouragement. Kieran leads the team so well and his involvement from the top is clear in the awesome energy and professional setup he’s created. Join now! No regrets!!!!!",
  },
  {
    name: "Michael Sun",
    text: "I joined Altern8 four months ago after a difficult few years with my health and a spinal injury. With my family's support, I had already started running and doing some light exercise to rebuild my health and develop better habits, but I still felt something was missing. My family persuaded me to give Altern8 a try.\n\nI started with the intro program, watching other members and learning from the incredibly friendly, patient, and encouraging coaches. I began with late-morning sessions and eventually found myself joining the early mornings. I still remember my first session on 4 May and Kieren's kindness and encouragement that day.\n\nNow, seeing the familiar faces of my comrades in the \"5:30 AM Club\" consistently showing up has become one of my biggest motivations to keep coming back. There's something inspiring about seeing that grit, sustained effort, and enthusiasm before most of Sydney has even had its first coffee.\n\nIt reminds me of Robin Sharma's *The 5 AM Club*: working on our mindset, heartset, healthset, and soulset. Altern8 has become more than somewhere I go to exercise— it's a community that helps me become stronger, healthier, and more consistent.\n\nA heartfelt thank you to Kieren, Hayden, Charlie, and Karin for your patience, encouragement, and all the work you put in, and a big shoutout to all the fellow members whose energy, commitment, and encouragement make Altern8 such a great community.\n\nFour months down and hopefully many more to come. May the Force be with me!\n\n\"Own your morning, elevate your life.\"",
  },
  {
    name: "Lyndall De Luca",
    text: "I’ve had an amazing experience at Altern8 Training. Kieren has created a welcoming and motivating environment where everyone feels supported. Karin is absolutely the best , encouraging, knowledgeable, and always pushes you to achieve your goals. Highly recommend Altern8 Training to anyone looking for a friendly and results-driven gym!",
  },
  {
    name: "Sunita Mizar",
    text: "Kieran and team are simply amazing! After years of shying away from PT and gym, and with a back injury to boot, Altern8 is where I have landed and plan to stay for a while for my fitness needs.\n\nSessions are run in the local scout hall at Warrimoo Oval in St Ives (indoor) and Putarri Reserve (outdoor).\n\nWorkout formats are fun and challenging. There are several classes through the week (both indoor and outdoor). Beginner or advanced - they have you covered! Kieran even followed up with my physio through my injury to ensure I could continue to workout and build up strength while doing the rehab. A+!\n\nKieran, Hayden, Charlie and Karin are all wonderful trainers - paying attention to individual form while giving you a little push to challenge yourself when it's needed, even during a busy session.\n\nHighly recommend checking them out. There's a intro program which preps you with the basics for the first month or so, to then ease you into the group workouts.\n\nKieran also runs fun shorter length programs through the year such as weight-loss focused, or strength/consistency ones.",
  },
];
