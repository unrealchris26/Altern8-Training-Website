// The coaches on the Our Team page, in the order their cards appear. Add or
// edit a coach here and the page updates. Bios and qualifications are
// approved by the coaches: copy them word for word, don't rewrite them.
//
// photo: a square image in public/images/. nick is optional and shows after
// the name in the profile, e.g. "Kieren Payne (KP)".
//
// The homepage "Meet the coaches" cards use cardRole (falls back to role)
// and credential, a one-line summary. Each card links to /our-team#<id>,
// which opens that coach on the Our Team page.

export type Coach = {
  id: string;
  name: string;
  nick?: string;
  role: string;
  cardRole?: string;
  credential: string;
  photo: string;
  bio: readonly string[];
  qualifications: readonly string[];
  outside: string;
};

export const coaches: readonly Coach[] = [
  {
    id: "kp",
    name: "Kieren Payne",
    nick: "KP",
    role: "Owner & head coach",
    credential: "M. Strength & Conditioning · Sydney Swans Academy",
    photo: "/images/team-kieren.jpg",
    bio: [
      "Better known as KP, he has a bachelor’s in sport science from UTS and a master’s in strength and conditioning from ECU. He is also an accredited level 2 strength and conditioning coach with the ASCA, has a level 1 weightlifting accreditation with the AWF, and has a level 1 boxing skills accreditation with the ACE.",
      "KP has a wide range of experience in elite sports from the Manly Marlins Rugby Union, Kubota Spears Japanese Rugby, and the NRL Sydney Roosters Speed and Agility coaching staff. He has also been working with the Sydney Swans Academy for the last five years. Throughout this time, he has also gained over 10 years of experience in commercial gyms with general populations, working both in a personal training and group training setting."
    ],
    qualifications: [
      "Bachelor of Sport Science (UTS)",
      "Master of Strength & Conditioning (ECU)",
      "ASCA accredited Level 2 S&C coach",
      "AWF Level 1 weightlifting",
      "ACE Level 1 boxing skills"
    ],
    outside: "If he isn’t in the gym, these days you will probably find him on the golf course or trying to catch a wave somewhere on the northern beaches."
  },
  {
    id: "karin",
    name: "Karin Amler",
    role: "Coach · Bums & tums",
    cardRole: "Coach",
    credential: "Cert III & IV PT · Bums & tums classes",
    photo: "/images/team-karin.jpg",
    bio: [
      "Karin spent time with the Israeli Army in her early years and was involved in the running and handball teams at the base. This sparked a love for fitness and competition.",
      "She has certificates 3 and 4 in personal training and has experience with group training at Core9 previously. She also ran her own one-on-one and group sessions throughout the COVID period. Karin brings energy and friendly encouragement to each session to help you get the most out of your workouts and specializes in “bums and tums” classes."
    ],
    qualifications: [
      "Certificate III & IV in Personal Training",
      "Group training experience (Core9)",
      "Ran her own one-on-one and group sessions",
      "Bums & tums classes"
    ],
    outside: "She loves spending her weekends keeping active with paddle boarding, finding healthy foods to fuel her body, and helping motivate others to achieve their full fitness potential!"
  },
  {
    id: "hayden",
    name: "Hayden",
    role: "Coach",
    credential: "B. Sports & Exercise Science (UTS)",
    photo: "/images/team-hayden.jpg",
    bio: [
      "Hayden holds a Bachelor of Sports and Exercise Science from UTS and is currently completing his Honours research in Golf. With a strong passion for aerobic training, he’s always gearing up for his next running event.",
      "Through his studies, he’s gained a deep understanding of the importance of both strength and cardio training, and he’s excited to share that knowledge with everyone at Altern8."
    ],
    qualifications: [
      "Bachelor of Sports & Exercise Science (UTS)",
      "Completing Honours research in Golf",
      "Aerobic training and running events"
    ],
    outside: "He loves all things sport and is always on the golf course or watching his beloved Swans compete in the AFL."
  },
  {
    id: "charlie",
    name: "Charlie",
    role: "Coach",
    credential: "Cert III & IV Fitness · Studying at ACU",
    photo: "/images/team-charlie.jpg",
    bio: [
      "Charlie holds a Certificate III & IV in Fitness and is currently studying a Bachelor of Exercise and Sport Science at ACU. With a strong passion for body transformations, he’s been dedicated to training since the age of 14.",
      "Fitness has completely changed Charlie’s life, and now he’s on a mission to help others experience the same transformation."
    ],
    qualifications: [
      "Certificate III & IV in Fitness",
      "Studying Bachelor of Exercise & Sport Science (ACU)",
      "Body transformations"
    ],
    outside: "Aside from the gym, he loves metal music, going to concerts and playing the guitar."
  }
];
