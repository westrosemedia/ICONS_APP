import Link from "next/link";
import { Metadata } from "next";
import { Bleed, Split } from "@/components/editorial/Frames";
import ParallaxBleed from "@/components/editorial/ParallaxBleed";
import { bodyClass, headlineClass } from "@/lib/theme";
import {
  FOUNDER_NAME,
  FOUNDER_ONE_LINE,
  HEADSHOT_URL,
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
    title: "1:1 Coaching",
    description: "My strategy, applied to your account and your next launch.",
    href: "/coaching",
    linkLabel: "1:1 Coaching",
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
    "Stephanie Rose, founder of West Rose Media, brand photography, social media management",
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

const inkHeadline =
  "font-[family-name:var(--theme-font-display)] text-[length:var(--theme-headline)] leading-none tracking-[-0.015em] text-[#141414]";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Bleed src="/about/meadow.webp" alt="Two people sitting together in a mountain meadow" position="center 72%">
        <h1 className={headlineClass}>
          <span style={{ color: "#ff914d" }}>{FOUNDER_NAME}</span>
        </h1>
        <p className={`${bodyClass} mt-6 text-[#F4F4F4]`}>{FOUNDER_ONE_LINE}</p>
      </Bleed>

      <section className="on-light flex min-h-[80vh] w-full items-center bg-white px-6 py-[120px]">
        <div className="mx-auto w-full max-w-[680px] text-center">
          <img src="/brand/monogram-black.svg" alt="" className="mx-auto mb-8 h-10 w-auto" />
          <h2 className={inkHeadline}>My Story</h2>
          <div className="mt-8 space-y-6 text-left text-[20px] font-light leading-[1.6] text-[#141414]">
            {storyParagraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <Split src="/proof/yahoo.webp" alt="Client message about a Yahoo story" fit="contain" photo="left" panel="light">
        <h2 className={inkHeadline}>Your story is really powerful.</h2>
        <Link
          href="/media-coverage"
          className="mt-8 inline-flex items-center justify-center rounded-full border border-[#4C1114] px-10 py-[18px] text-[13px] font-normal uppercase tracking-[0.2em] text-[#141414] hover:text-[#4C1114]"
        >
          Media coverage
        </Link>
      </Split>

      <section className="grid min-h-[80vh] w-full grid-cols-1 md:grid-cols-2">
        <div className="relative min-h-[70vh] md:min-h-full">
          <img
            src="/about/about-skate.webp"
            alt="Stephanie Rose and her wife on skateboards"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: "center center" }}
          />
        </div>
        <div className="on-light flex items-center bg-white px-6 py-[120px] md:px-12">
          <div className="w-full">
            <h2 className={`${inkHeadline} text-center`}>What I do now</h2>
            <div className="mt-10 grid gap-8">
              {offerings.map((offering) => (
                <div key={offering.title} className="text-center">
                  <h3 className="font-[family-name:var(--theme-font-display)] text-4xl text-[#141414]">{offering.title}</h3>
                  <p className="mb-6 mt-4 text-[20px] font-light leading-[1.6] text-[#141414]">{offering.description}</p>
                  <Link href={offering.href} className="font-medium text-[#141414] underline underline-offset-4">
                    {offering.linkLabel}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ParallaxBleed src="/about/about-stage.webp" alt="Stephanie Rose speaking on stage" position="center 28%">
        <h2 className={headlineClass}>My Philosophy</h2>
        <div className={`${bodyClass} mt-8 space-y-8 text-[#F4F4F4]`}>
          <p>
            When a founder’s online presence matches their real capability, the market responds faster. Better leads.
            Better opportunities. Cleaner sales conversations.
          </p>
          <p>
            West Rose Media is built for people who want to move. Clear direction, decisive execution, and content that
            looks like leadership.
          </p>
        </div>
      </ParallaxBleed>

      <Bleed src="/about/about-wedding.webp" alt="Stephanie Rose and her wife on their wedding day" position="center 55%">
        <h2 className={headlineClass}>Today</h2>
        <div className={`${bodyClass} mt-8 space-y-6 text-[#F4F4F4]`}>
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
      </Bleed>

      <section className="grid min-h-[80vh] w-full grid-cols-1 md:grid-cols-2">
        <div className="on-light flex items-center bg-white px-6 py-[120px] md:order-1 md:px-12">
          <div className="mx-auto w-full max-w-[680px]">
        <div className="max-w-4xl mx-auto">
          <h2 id="about-faq-heading" className={`${inkHeadline} mb-16 text-center`}>
            FAQ
          </h2>
          <div className="space-y-4">
            {aboutFaqItems.map((item) => (
              <details key={item.question} className="border border-gray-200 rounded-2xl p-6 bg-white" open>
                <summary className="cursor-pointer text-xl font-bold text-black">{item.question}</summary>
                {item.question === "Where can I follow you?" ? (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {SOCIAL_PROFILES.map((profile) => (
                      <a
                        key={profile.href}
                        href={profile.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center rounded-full border border-[#F4F4F4] bg-[#020405] px-4 py-2 text-[11px] uppercase tracking-[0.16em] text-[#F4F4F4]"
                      >
                        {profile.name}
                      </a>
                    ))}
                  </div>
                ) : item.question === "How can I work with you?" ? (
                  <p className="mt-4 text-lg text-gray-700 leading-relaxed">
                    <a href="/coaching" className="underline underline-offset-4">
                      1:1 Coaching: My strategy, applied to your account and your next launch.
                    </a>
                  </p>
                ) : (
                  <p className="mt-4 text-lg text-gray-700 leading-relaxed">{item.answer}</p>
                )}
              </details>
            ))}
          </div>
        </div>
        </div>
        </div>
        <div className="relative min-h-[70vh] md:order-2 md:min-h-full">
          <img
            src="/about/about-grass.webp"
            alt="Stephanie Rose lying in the grass"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: "center center" }}
          />
        </div>
      </section>

    </div>
  );
}
