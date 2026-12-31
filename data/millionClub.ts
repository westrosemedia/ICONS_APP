export type MillionClubMember = {
  number: number;
  name: string;
  photo: string;
  handle: string;
  reelLink: string;
  result: string;
  program: string;
};

export type MillionClubUpNext = {
  name: string;
  photo: string;
  handle: string;
  reelLink: string;
  result: string;
  program: string;
};

/** Permanent leaderboard numbers. Empty fields stay hidden on the page. */
export const millionClubMembers: MillionClubMember[] = [
  {
    number: 1,
    name: "Stephanie Rose",
    photo: "",
    handle: "",
    reelLink: "",
    result: "1.2 million views per week average on Instagram and TikTok, and 5.6 million views on tiktok in 2026.",
    program: "Founder",
  },
  {
    number: 2,
    name: "Cammy",
    photo: "",
    handle: "",
    reelLink: "",
    result: "200 views a reel to 1.5 million in two months.",
    program: "ICON Brand Partnership",
  },
  {
    number: 3,
    name: "Your name here.",
    photo: "",
    handle: "",
    reelLink: "",
    result: "",
    program: "",
  },
];

/** Up Next names. Empty result and program stay hidden. Do not invent a line. */
export const millionClubUpNext: MillionClubUpNext[] = [
  {
    name: "Tina",
    photo: "",
    handle: "",
    reelLink: "",
    result: "1 million views in 30 days.",
    program: "The Hot & Rich Mastermind",
  },
  {
    name: "Jackie",
    photo: "",
    handle: "",
    reelLink: "",
    result: "stuck at 6k followers for 4 years, just passed 8k and 360,000 views in the last 24 hours",
    program: "ICON Brand Partnership",
  },
];
