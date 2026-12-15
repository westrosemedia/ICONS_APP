export type WorkPhoto = { src: string; alt: string };
export type WorkVideo = { src: string; poster: string; label: string };
export type WorkInstagram = { handle: string; href: string };

export type WorkClient = {
  name: string;
  instagram: WorkInstagram[];
  result: string;
  videos: WorkVideo[];
  photos: WorkPhoto[];
};

const otherProjectStills = [
  "vwr0018",
  "vwr0572",
  "vwr0843",
  "vwr1132",
  "vwr1239",
  "vwr1278",
  "vwr1307",
  "vwr1891",
  "vwr2040",
  "vwr2148",
  "vwr2632",
  "vwr2679",
  "vwr2877",
  "vwr2896",
  "vwr2904",
  "vwr3090",
  "vwr3138",
  "vwr3349",
  "vwr3429",
  "vwr4519",
  "vwr4938",
  "vwr5003",
  "vwr5055",
  "vwr5122",
  "vwr5206",
  "vwr5983",
  "vwr6059",
  "vwr7678",
  "vwr7758",
  "vwr7792",
  "vwr8249",
  "vwr8294",
  "vwr8434",
  "vwr8562",
  "vwr9483",
] as const;

export const otherWork: { videos: WorkVideo[]; photos: WorkPhoto[] } = {
  videos: [],
  photos: otherProjectStills.map((id) => ({
    src: `/the-work/other-${id}.webp`,
    alt: "Other clients and projects",
  })),
};

export const workClients: WorkClient[] = [
  {
    name: "Nicole",
    instagram: [
      { handle: "@carverconcierge", href: "https://www.instagram.com/carverconcierge/" },
      { handle: "@wellsupportedwoman", href: "https://www.instagram.com/wellsupportedwoman/" },
    ],
    result:
      "Founder of Carver Concierge, taking the mental load off high-achieving women. We helped her launch The Well Supported Woman, which changes how women feel about getting support.",
    videos: [
      {
        src: "/the-work/nicole-arizona.mp4",
        poster: "/the-work/nicole-arizona-poster.webp",
        label: "Nicole reel",
      },
      {
        src: "/the-work/nicole-01.mp4",
        poster: "/the-work/nicole-01-poster.webp",
        label: "Nicole reel",
      },
    ],
    photos: [
      { src: "/the-work/nicole-door.webp", alt: "Nicole" },
      { src: "/the-work/nicole-hall.webp", alt: "Nicole" },
      { src: "/the-work/nicole-lean.webp", alt: "Nicole" },
      { src: "/the-work/nicole-table.webp", alt: "Nicole" },
      { src: "/the-work/nicole-black.webp", alt: "Nicole" },
    ],
  },
  {
    name: "Jackie McDonald",
    instagram: [{ handle: "@thejackiemcdonald", href: "https://www.instagram.com/thejackiemcdonald/" }],
    result: "Host of Wildly Wealthy Woman LIVE, the biggest women in business event of 2027.",
    videos: [
      {
        src: "/the-work/jackie-clip-08.mp4",
        poster: "/the-work/jackie-clip-08-poster.webp",
        label: "Jackie reel",
      },
      {
        src: "/the-work/jackie-clip-01.mp4",
        poster: "/the-work/jackie-clip-01-poster.webp",
        label: "Jackie reel",
      },
      {
        src: "/the-work/jackie-wwwl.mp4",
        poster: "/the-work/jackie-wwwl-poster.webp",
        label: "Jackie reel",
      },
    ],
    photos: [
      { src: "/agency/_VWR6646.webp", alt: "Jackie event" },
      { src: "/agency/_VWR8910.webp", alt: "Jackie event" },
      { src: "/the-work/jackie-chair.webp", alt: "Jackie" },
      { src: "/the-work/jackie-pool.webp", alt: "Jackie" },
      { src: "/the-work/jackie-pair.webp", alt: "Jackie" },
      { src: "/the-work/jackie-sofa.webp", alt: "Jackie" },
    ],
  },
  {
    name: "Aditi",
    instagram: [{ handle: "@aditiloveridge", href: "https://www.instagram.com/aditiloveridge/" }],
    result: "Social activist, opening an in-person coffee shop and event space for LGBTQIA+ and BIPOC people.",
    videos: [
      {
        src: "/the-work/aditi-03.mp4",
        poster: "/the-work/aditi-03-poster.webp",
        label: "Aditi reel",
      },
      {
        src: "/the-work/aditi-07.mp4",
        poster: "/the-work/aditi-07-poster.webp",
        label: "Aditi reel",
      },
      {
        src: "/the-work/aditi-09.mp4",
        poster: "/the-work/aditi-09-poster.webp",
        label: "Aditi reel",
      },
    ],
    photos: [
      { src: "/the-work/aditi-vwr2848.webp", alt: "Aditi" },
      { src: "/the-work/aditi-vwr3033.webp", alt: "Aditi" },
      { src: "/the-work/aditi-vwr3438.webp", alt: "Aditi" },
      { src: "/the-work/aditi-vwr3531.webp", alt: "Aditi" },
      { src: "/the-work/aditi-vwr3658.webp", alt: "Aditi" },
      { src: "/the-work/aditi-vwr3781.webp", alt: "Aditi" },
      { src: "/the-work/aditi-vwr3803.webp", alt: "Aditi" },
    ],
  },
  {
    name: "Monique",
    instagram: [{ handle: "@livebiggerwithmonique", href: "https://www.instagram.com/livebiggerwithmonique/" }],
    result: "Host of Live Bigger with Monique. We took her podcast from an idea to a live show.",
    videos: [
      {
        src: "/the-work/monique-show.mp4",
        poster: "/the-work/monique-show-poster.webp",
        label: "Monique reel",
      },
    ],
    photos: [
      { src: "/the-work/monique-cabinet.webp", alt: "Monique" },
      { src: "/the-work/monique-mantel.webp", alt: "Monique" },
      { src: "/the-work/monique-shoe.webp", alt: "Monique" },
      { src: "/the-work/monique-chair.webp", alt: "Monique" },
    ],
  },
  {
    name: "Cammy",
    instagram: [{ handle: "@cammy.de.speaks", href: "https://www.instagram.com/cammy.de.speaks/" }],
    result: "One reel. 1.4 million views.",
    videos: [
      {
        src: "/the-work/cammy-broll-03.mp4",
        poster: "/the-work/cammy-broll-03-poster.webp",
        label: "Cammy reel",
      },
      {
        src: "/the-work/cammy-broll-04.mp4",
        poster: "/the-work/cammy-broll-04-poster.webp",
        label: "Cammy reel",
      },
    ],
    photos: [
      { src: "/the-work/cammy-stairs.webp", alt: "Cammy" },
      { src: "/the-work/cammy-skyline.webp", alt: "Cammy" },
      { src: "/the-work/cammy-ivy.webp", alt: "Cammy" },
      { src: "/the-work/cammy-hall.webp", alt: "Cammy" },
      { src: "/the-work/cammy-chair.webp", alt: "Cammy" },
    ],
  },
  {
    name: "Liz Wilde",
    instagram: [{ handle: "@socialbylizwilde", href: "https://www.instagram.com/socialbylizwilde/" }],
    result: "Private strategist to viral creators. We shoot her brand photos and video.",
    videos: [
      {
        src: "/the-work/liz-27.mp4",
        poster: "/the-work/liz-27-poster.webp",
        label: "Liz reel",
      },
      {
        src: "/the-work/liz-17.mp4",
        poster: "/the-work/liz-17-poster.webp",
        label: "Liz reel",
      },
    ],
    photos: [
      { src: "/the-work/liz-window.webp", alt: "Liz Wilde" },
      { src: "/the-work/liz-street.webp", alt: "Liz Wilde" },
      { src: "/the-work/liz-bag.webp", alt: "Liz Wilde" },
      { src: "/the-work/liz-laugh.webp", alt: "Liz Wilde" },
      { src: "/the-work/liz-bottle.webp", alt: "Liz Wilde" },
    ],
  },
  {
    name: "Jen",
    instagram: [{ handle: "@r3eventsyyc", href: "https://www.instagram.com/r3eventsyyc/" }],
    result:
      "Event planner, R3 Events. She came to us wanting more bookings. She now has more revenue booked for Q1 2027 than she made in all of 2026.",
    videos: [
      {
        src: "/homepage/jen-hangar-reel.mp4",
        poster: "/homepage/jen-hangar-poster.webp",
        label: "Jen reel",
      },
      {
        src: "/the-work/jen-gala.mp4",
        poster: "/the-work/jen-gala-poster.webp",
        label: "Jen gala reel",
      },
      {
        src: "/the-work/jen-r3.mp4",
        poster: "/the-work/jen-r3-poster.webp",
        label: "Jen reel",
      },
    ],
    photos: [
      { src: "/agency/_VWR0367.webp", alt: "Jen, event planner" },
      { src: "/agency/_VWR0418.webp", alt: "Jen, event planner" },
      { src: "/agency/_VWR0426.webp", alt: "Jen, event planner" },
      { src: "/agency/_VWR5907.webp", alt: "Jen, event planner" },
      { src: "/agency/_VWR0384-2.webp", alt: "Jen, event planner" },
      { src: "/the-work/jen-lobby.webp", alt: "Jen, event planner" },
      { src: "/the-work/jen-bridge.webp", alt: "Jen, event planner" },
    ],
  },
  {
    name: "Erin",
    instagram: [{ handle: "@tap.into.sunshine", href: "https://www.instagram.com/tap.into.sunshine/" }],
    result:
      "Erin is building a movement helping parents and children regulate emotions and ease anxiety through accessible EFT tapping.",
    videos: [
      {
        src: "/the-work/erin-chair-reel.mp4",
        poster: "/the-work/erin-chair-reel-poster.webp",
        label: "Erin reel",
      },
      {
        src: "/the-work/erin-broll.mp4",
        poster: "/the-work/erin-broll-poster.webp",
        label: "Erin reel",
      },
    ],
    photos: [
      { src: "/the-work/erin-kitchen.webp", alt: "Erin" },
      { src: "/the-work/erin-balcony.webp", alt: "Erin" },
      { src: "/the-work/erin-side.webp", alt: "Erin" },
      { src: "/the-work/erin-rail.webp", alt: "Erin" },
      { src: "/the-work/erin-chair.webp", alt: "Erin" },
    ],
  },
  {
    name: "Jolene",
    instagram: [],
    result: "Interior designer, Vancouver.",
    videos: [],
    photos: [
      { src: "/the-work/jolene-sofa.webp", alt: "Jolene" },
      { src: "/the-work/jolene-stairs.webp", alt: "Jolene" },
      { src: "/the-work/jolene-lounge.webp", alt: "Jolene" },
      { src: "/the-work/jolene-samples.webp", alt: "Jolene" },
      { src: "/the-work/jolene-chair.webp", alt: "Jolene" },
    ],
  },
];
