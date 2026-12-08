import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import AboutStructuredData from "@/components/AboutStructuredData";
import {
  FOUNDER_NAME,
  FOUNDER_ONE_LINE,
  HEADSHOT_URL,
  HOT_AND_VIRAL_URL,
  SOCIAL_PROFILES,
  aboutFaqItems,
} from "@/lib/founderProfile";

const storyParagraphs = [
  "From a young age I was raised religious. I went to Christian school, I didn't know one person who wasn't religious, and I had never met a gay person in real life. My whole world was wrapped up in the church: every friend, every neighbour, every business connection. The choice was to play the part nicely or lose all of it.",
  "So I played the part. For seven years I was either pregnant or breastfeeding, with one loss along the way. My hormones and my body belonged to that life, and none of it felt like mine.",
  "When I weaned my last baby, my body came back online. I looked at the life I was in and knew I was done.",
  "Leaving was terrifying. I had been staying home and working part time, so according to the bank I was making nothing. I had to buy my own house a second time to buy my ex out, with kids to support and almost no income.",
  "Right around the time I was getting divorced, I came out online, which was really scary. The day I did, I lost 11,000 followers across TikTok and Instagram because people were mad that I was gay. My income was tied to my following, so that was hard. Then I rebuilt with people who actually cared about me and loved me for who I am.",
  "A regular nine to five was never going to fit around a school day that runs from nine to three. So I went all in on my business, and within three years I grew it to multi six figures a year.",
  "Then one day I got a really strong feeling that I had to go to Toronto. I had no reason to go, but I booked a ticket anyway. That's where I met my wife. The second I saw her, I knew she was the one, and I fell madly in love. We did long distance for a year and a half, then she moved in and we blended our family. Now the kids love her more than they love me, I think.",
  "On June 15, 2026, 21 days before my wedding, my Instagram account was mass reported and deleted. The account I had spent seven years building held my whole story: my coming out, and my growth from family photographer to working with businesses and huge brands. It was gone overnight with no way to get it back. That night I started a new account. Today it has 37.5K followers, my TikTok has 20K, and my content reaches about 3 million views a month across both. This year I'm on track to almost double my income, and every new sale came from that brand new account.",
  "That happened because I share my story honestly, and people relate to it.",
  "Now I help women make more money so they never get trapped. I would have left sooner if I'd had more money, and leaving with nothing was incredibly stressful. I know so many women who stay because of money.",
  "When you work with me, you get someone who has done big, brave things and will help you do yours. I'm practical, I tell you exactly what to do, and I'm very, very honest. You put in the work, and I put it in just as strongly with you. That's how real change happens.",
];

const offerings = [
  {
    title: "West Rose Media",
    description: "Social media management for women who want their content to make money.",
    href: "/",
    linkLabel: "West Rose Media",
  },
  {
    title: "Hot & Viral",
    description: "My program that teaches women to grow and sell through social media.",
    href: "/hot-and-viral",
    linkLabel: "Hot & Viral",
  },
  {
    title: "Brand photography",
    description: "Brand photography that shows the business you are actually running.",
    href: "/packages",
    linkLabel: "Brand photography",
  },
];

const aboutTitle = `${FOUNDER_NAME} | Founder of West Rose Media`;

export const metadata: Metadata = {
  title: aboutTitle,
  description: FOUNDER_ONE_LINE,
  keywords:
    "Stephanie Rose, founder of West Rose Media, Hot & Viral, brand photography, social media management",
  authors: [{ name: FOUNDER_NAME, url: "https://westrosemedia.com" }],
  creator: FOUNDER_NAME,
  publisher: "West Rose Media",
  metadataBase: new URL("https://westrosemedia.com"),
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: aboutTitle,
    description: FOUNDER_ONE_LINE,
    url: "https://westrosemedia.com/about",
    siteName: "West Rose Media",
    images: [
      {
        url: HEADSHOT_URL,
        width: 1200,
        height: 630,
        alt: FOUNDER_NAME,
      },
    ],
    type: "website",
    locale: "en_CA",
  },
  twitter: {
    card: "summary_large_image",
    title: aboutTitle,
    description: FOUNDER_ONE_LINE,
    images: [HEADSHOT_URL],
    creator: "@westrosemedia",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

function AboutStill({
  src,
  alt,
  priority = false,
}: {
  src: string;
  alt: string;
  priority?: boolean;
}) {
  return (
    <div className="relative h-[70vh] min-h-[420px] overflow-hidden">
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        priority={priority}
        sizes="100vw"
        quality={90}
      />
    </div>
  );
}

const aboutPortraits = [
  { src: "/about/counter.jpg", alt: "Stephanie Rose seated on a kitchen counter beside a camera" },
  { src: "/about/warehouse.jpg", alt: "Stephanie Rose photographing in a warehouse" },
  { src: "/about/wall.jpg", alt: "Stephanie Rose and another woman looking at prints on a wall" },
  { src: "/about/pair.jpg", alt: "Stephanie Rose and another woman against a black backdrop" },
  { src: "/about/road.jpg", alt: "Stephanie Rose standing on a highway with a briefcase" },
  { src: "/about/fur.jpg", alt: "Stephanie Rose in a fur coat inside a stone hall" },
  { src: "/about/crouch.jpg", alt: "Stephanie Rose crouching on a briefcase at the roadside" },
  { src: "/about/roof-seat.jpg", alt: "Stephanie Rose seated on a rooftop above the city" },
  { src: "/about/roof-stand.jpg", alt: "Stephanie Rose standing on a rooftop above the city" },
  { src: "/about/roof-walk.jpg", alt: "Stephanie Rose walking across a rooftop with a briefcase" },
  { src: "/about/roof-jacket.jpg", alt: "Stephanie Rose with a jacket over one shoulder on a rooftop" },
  { src: "/about/window.jpg", alt: "Stephanie Rose seated by a window" },
  { src: "/about/tree.jpg", alt: "Stephanie Rose and another woman standing under a tree" },
  { src: "/about/blazer.jpg", alt: "Stephanie Rose standing against a white wall in a blazer" },
];

function AboutClip({ src, label }: { src: string; label: string }) {
  return (
    <video
      className="aspect-[9/16] w-full bg-black object-cover md:aspect-video"
      src={src}
      controls
      playsInline
      preload="metadata"
      aria-label={label}
    />
  );
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 text-black leading-tight">
                <span className="text-orange-500" style={{ color: "#ff914d" }}>
                  {FOUNDER_NAME}
                </span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">{FOUNDER_ONE_LINE}</p>

              <h2 className="mt-12 text-4xl font-bold text-black">My Story</h2>
              <div className="mt-8 space-y-6 text-lg text-gray-700 leading-relaxed">
                {storyParagraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="relative h-[70vh] min-h-[420px] overflow-hidden md:sticky md:top-24">
              <Image
                src="/about/chair.jpg"
                alt="Stephanie Rose seated in a black chair"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                quality={90}
              />
            </div>
          </div>
        </div>
      </section>

      <AboutStill src="/about/stool.jpg" alt="Stephanie Rose seated on a stool" />
      <AboutStill src="/about/coat.jpg" alt="Stephanie Rose in a coat outdoors" />
      <AboutStill src="/about/cactus.jpg" alt="Stephanie Rose and another woman beside a cactus" />

      <section className="grid grid-cols-1 md:grid-cols-2">
        {aboutPortraits.map((photo) => (
          <div key={photo.src} className="relative aspect-[3/4] overflow-hidden">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              quality={90}
            />
          </div>
        ))}
      </section>

      <section className="bg-black">
        <div className="mx-auto grid max-w-6xl gap-px bg-black md:grid-cols-3">
          <AboutClip src="/about/jackie.mp4" label="Jackie in the studio" />
          <AboutClip src="/about/drone.mp4" label="Two adults beside a red car" />
          <AboutClip src="/about/november.mp4" label="An empty studio bench" />
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-black">What I do now</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {offerings.map((offering) => (
              <div key={offering.title} className="text-center p-8 bg-white border border-gray-200 rounded-2xl">
                <h3 className="text-2xl font-bold mb-4 text-black">{offering.title}</h3>
                <p className="text-gray-600 mb-6">{offering.description}</p>
                <Link href={offering.href} className="text-black underline underline-offset-4 font-medium">
                  {offering.linkLabel}
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <a
              href={HOT_AND_VIRAL_URL}
              className="inline-block bg-black text-white px-8 py-4 rounded-xl text-lg font-medium hover:bg-gray-800 transition-colors"
            >
              Hot & Viral
            </a>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-black text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-12">My Philosophy</h2>

          <div className="space-y-8 text-lg text-white/90 leading-relaxed">
            <p>
              When a founder’s online presence matches their real capability, the market responds faster. Better leads.
              Better opportunities. Cleaner sales conversations.
            </p>
            <p>
              West Rose Media is built for people who want to move. Clear direction, decisive execution, and content that
              looks like leadership.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-black">Today</h2>
          <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
            <p>
              West Rose Media is based in Calgary and works with clients across Canada, including Vancouver and Toronto.
              The work is designed for established entrepreneurs, consultants, and event-led brands who want their
              presence to match their level.
            </p>
            <p>
              Clients leave with assets that create demand now, and a content system that keeps working long after the
              shoot.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 px-4" aria-labelledby="about-faq-heading">
        <div className="max-w-4xl mx-auto">
          <h2 id="about-faq-heading" className="text-4xl md:text-5xl font-bold text-center mb-16 text-black">
            FAQ
          </h2>
          <div className="space-y-4">
            {aboutFaqItems.map((item) => (
              <details key={item.question} className="border border-gray-200 rounded-2xl p-6 bg-white" open>
                <summary className="cursor-pointer text-xl font-bold text-black">{item.question}</summary>
                {item.question === "Where can I follow you?" ? (
                  <ul className="mt-4 space-y-2 text-lg text-gray-700">
                    {SOCIAL_PROFILES.map((profile) => (
                      <li key={profile.href}>
                        {profile.name}:{" "}
                        <a href={profile.href} className="underline underline-offset-4" target="_blank" rel="noopener noreferrer">
                          {profile.href}
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : item.question === "How can I work with you?" ? (
                  <p className="mt-4 text-lg text-gray-700 leading-relaxed">
                    The best place to start is Hot & Viral:{" "}
                    <a href={HOT_AND_VIRAL_URL} className="underline underline-offset-4">
                      {HOT_AND_VIRAL_URL}
                    </a>
                  </p>
                ) : (
                  <p className="mt-4 text-lg text-gray-700 leading-relaxed">{item.answer}</p>
                )}
              </details>
            ))}
          </div>
        </div>
      </section>

      <AboutStructuredData />
    </div>
  );
}
