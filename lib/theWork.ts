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

export const workClients: WorkClient[] = [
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
    ],
    photos: [
      { src: "/agency/_VWR0367.webp", alt: "Jen, event planner" },
      { src: "/agency/_VWR0418.webp", alt: "Jen, event planner" },
      { src: "/agency/_VWR0426.webp", alt: "Jen, event planner" },
      { src: "/agency/_VWR5907.webp", alt: "Jen, event planner" },
      { src: "/agency/_VWR0384-2.webp", alt: "Jen, event planner" },
    ],
  },
  {
    name: "Cammy",
    instagram: [{ handle: "@cammy.de.speaks", href: "https://www.instagram.com/cammy.de.speaks/" }],
    result: "One reel. 1.4 million views.",
    videos: [],
    photos: [
      { src: "/hot-and-viral/cammy-before-grid.webp", alt: "Cammy reel" },
      { src: "/hot-and-viral/cammy-after-1-4m.webp", alt: "Cammy insights" },
      { src: "/hot-and-viral/cammy-reel-420k.webp", alt: "Cammy reel" },
      { src: "/hot-and-viral/cammy-reel-157k.webp", alt: "Cammy reel" },
      { src: "/hot-and-viral/cammy-reel-68k.webp", alt: "Cammy reel" },
      { src: "/hot-and-viral/cammy-90-days.webp", alt: "Cammy insights" },
    ],
  },
  {
    name: "Jackie McDonald",
    instagram: [{ handle: "@thejackiemcdonald", href: "https://www.instagram.com/thejackiemcdonald/" }],
    result: "Host of Wildly Wealthy Woman LIVE, the biggest women in business event of 2027.",
    videos: [
      {
        src: "/homepage/jackie-reel.mp4",
        poster: "/homepage/jackie-reel-poster.webp",
        label: "Jackie reel",
      },
    ],
    photos: [
      { src: "/agency/_VWR6646.webp", alt: "Jackie event" },
      { src: "/agency/_VWR8910.webp", alt: "Jackie event" },
    ],
  },
  {
    name: "Erin",
    instagram: [{ handle: "@tap.into.sunshine", href: "https://www.instagram.com/tap.into.sunshine/" }],
    result: "Tapping for kids. One reel. 94,337 views.",
    videos: [],
    photos: [
      { src: "/hot-and-viral/erin-summary.webp", alt: "Erin brand content" },
      { src: "/hot-and-viral/erin-profile.webp", alt: "Erin brand content" },
    ],
  },
  {
    name: "Monique",
    instagram: [{ handle: "@livebiggerwithmonique", href: "https://www.instagram.com/livebiggerwithmonique/" }],
    result: "Host of Live Bigger with Monique. We took her podcast from an idea to a live show.",
    videos: [
      {
        src: "/homepage/monique-reel.mp4",
        poster: "/homepage/monique-reel-poster.webp",
        label: "Monique reel",
      },
    ],
    photos: [],
  },
  {
    name: "Aditi Loveridge",
    instagram: [{ handle: "@aditiloveridge", href: "https://www.instagram.com/aditiloveridge/" }],
    result: "Social activist, opening an in-person coffee shop and event space for LGBTQIA+ and BIPOC people.",
    videos: [],
    photos: [],
  },
  {
    name: "Nicole",
    instagram: [
      { handle: "@carverconcierge", href: "https://www.instagram.com/carverconcierge/" },
      { handle: "@wellsupportedwoman", href: "https://www.instagram.com/wellsupportedwoman/" },
    ],
    result:
      "Founder of Carver Concierge, taking the mental load off high-achieving women. We helped her launch The Well Supported Woman, which changes how women feel about getting support.",
    videos: [],
    photos: [],
  },
  {
    name: "Liz Wilde",
    instagram: [{ handle: "@socialbylizwilde", href: "https://www.instagram.com/socialbylizwilde/" }],
    result: "Private strategist to viral creators. We shoot her brand photos and video.",
    videos: [],
    photos: [],
  },
  {
    name: "Jolene",
    instagram: [],
    result: "Interior designer, Vancouver.",
    videos: [],
    photos: [],
  },
];
