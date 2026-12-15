import type { Metadata } from "next";
import InViewVideo from "@/components/InViewVideo";
import { Bleed } from "@/components/editorial/Frames";
import ParallaxBleed from "@/components/editorial/ParallaxBleed";
import { homePageFaqItems } from "@/data/homePageFaq";
import { defaultShareImage } from "@/lib/defaultShare";
import { bodyClass, eyebrowClass, headlineClass, pillClass, statLabelClass } from "@/lib/theme";

const BOOKINGS_URL = "https://westrosemedia.sproutstudio.com/bookings";

const proof = [
  { number: "2.7M", caption: "views in the last 30 days across the accounts we run" },
  { number: "86k", caption: "followers across our own Instagram and TikTok" },
  { number: "1,000+", caption: "founders photographed" },
  { number: "10 years", caption: "in business" },
];

const work = [
  { name: "Cammy", src: "/homepage/cammy-insights.webp", alt: "Cammy insights" },
  {
    name: "Jackie",
    src: "/homepage/jackie-reel.mp4",
    poster: "/homepage/jackie-reel-poster.webp",
    alt: "Jackie reel",
    video: true,
  },
  {
    name: "Jen",
    src: "/homepage/jen-hangar-reel.mp4",
    poster: "/homepage/jen-hangar-poster.webp",
    alt: "Jen event reel",
    video: true,
  },
  { name: "Erin", src: "/hot-and-viral/erin-after.webp", alt: "Erin brand content" },
  {
    name: "Monique",
    src: "/homepage/monique-reel.mp4",
    poster: "/homepage/monique-reel-poster.webp",
    alt: "Monique reel",
    video: true,
  },
  { name: "Cammy", src: "/hot-and-viral/cammy-reel-157k.webp", alt: "Cammy reel" },
  { name: "Jackie", src: "/agency/_VWR6644.webp", alt: "Jackie event photograph" },
  { name: "Cammy", src: "/hot-and-viral/cammy-reel-68k.webp", alt: "Cammy reel" },
];

const linkClass = "text-[13px] uppercase tracking-[0.2em] text-[#F4F4F4] underline underline-offset-4";

export function cityMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    metadataBase: new URL("https://westrosemedia.com"),
    alternates: { canonical: path },
    keywords: [],
    openGraph: {
      title,
      description,
      url: `https://westrosemedia.com${path}`,
      siteName: "West Rose Media",
      locale: "en_CA",
      type: "website",
      images: [defaultShareImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [defaultShareImage.url],
      creator: "@westrosemedia",
    },
  };
}

export default function CityFounderPage({ h1 }: { h1: string }) {
  return (
    <div className="bg-[var(--theme-bg)] text-[var(--theme-text)]">
      <section className="flex min-h-[80vh] w-full items-center bg-[var(--theme-bg)] px-6 py-[120px]">
        <div className="mx-auto w-full max-w-[680px] text-center">
          <h1 className={headlineClass}>{h1}</h1>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="/apply" className={pillClass}>
              Apply for ICON
            </a>
            <a href={BOOKINGS_URL} className={pillClass} target="_blank" rel="noopener noreferrer">
              Book 1:1 Coaching
            </a>
          </div>
        </div>
      </section>

      <section className="bg-[var(--theme-bg)] px-6 pb-8">
        <ul className="mx-auto grid max-w-[1100px] grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-4">
          {proof.map((item) => (
            <li key={item.number} className="text-center">
              <p className="font-[family-name:var(--theme-font-display)] text-[42px] leading-none text-[#F4F4F4] md:text-[72px]">
                {item.number}
              </p>
              <p className={statLabelClass}>{item.caption}</p>
            </li>
          ))}
        </ul>
      </section>

      <Bleed src="/about/fur-hall.webp" alt="Stephanie Rose seated beside a window" position="center 45%">
        <p className={eyebrowClass}>The full agency</p>
        <h2 className={headlineClass}>ICON Brand Partnership</h2>
        <div className={`${bodyClass} mt-6 space-y-6 text-[#F4F4F4]`}>
          <p>You get your time back to build the legacy you want, because our team handles your social media.</p>
          <p>
            With ICON, that whole job leaves your plate. Our strategists, photographers, videographers and social
            producers plan it, shoot it, write it, edit it and post it. You show up to your shoot day, approve your
            content, and go back to the work only you can do.
          </p>
          <p>We make content that goes viral, looks sexy, and matches the woman it&apos;s for.</p>
        </div>
        <a href="/apply" className={`${pillClass} mt-8`}>
          Apply for ICON
        </a>
      </Bleed>

      <section className="flex min-h-[80vh] w-full flex-col justify-center bg-[var(--theme-bg)] py-[120px]">
        <div className="px-6 text-center">
          <p className={eyebrowClass}>The work</p>
          <h2 className={headlineClass}>Content that looks like the business you run.</h2>
        </div>
        <div className="mt-12 flex w-full items-stretch gap-0 overflow-x-auto">
          {work.map((item) => (
            <figure key={`${item.name}-${item.src}`} className="w-[78vw] max-w-[420px] shrink-0">
              <div className="flex h-[min(70vh,760px)] items-center justify-center bg-[var(--theme-bg)]">
                {item.video ? (
                  <InViewVideo
                    className="h-full w-full object-contain"
                    src={item.src}
                    poster={item.poster ?? "/homepage/jen-hangar-poster.webp"}
                    label={item.alt}
                  />
                ) : (
                  <img src={item.src} alt={item.alt} className="h-full w-full object-contain" />
                )}
              </div>
              <figcaption className="px-3 py-3 text-center text-[18px] font-normal uppercase tracking-[-0.02em] text-[var(--theme-text)] md:text-[20px]">
                {item.name}
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-10 text-center">
          <a href="/the-work" className={linkClass}>
            See all the work
          </a>
        </div>
      </section>

      <ParallaxBleed
        src="/about/roof-walk.webp"
        alt="Stephanie Rose walking across a rooftop with a briefcase"
        position="center 62%"
      >
        <p className={eyebrowClass}>1:1 Coaching</p>
        <h2 className={headlineClass}>Want the strategy and to run it yourself?</h2>
        <p className={`${bodyClass} mt-6 text-[#F4F4F4]`}>
          Book 1:1 coaching with Stephanie. She looks at your account, tells you exactly what to fix, and builds the
          plan for your next launch with you. Book a single call, or keep her in your corner every month.
        </p>
        <a href={BOOKINGS_URL} className={`${pillClass} mt-8`} target="_blank" rel="noopener noreferrer">
          Book 1:1 Coaching
        </a>
      </ParallaxBleed>

      <section className="flex min-h-[80vh] w-full items-center bg-[var(--theme-bg)] px-6 py-[120px]">
        <div className="mx-auto w-full max-w-[680px]">
          <h2 className={`${headlineClass} text-center`}>FAQ</h2>
          <div className="mt-10 divide-y divide-[#CCCCCE]/20 border-y border-[#CCCCCE]/20">
            {homePageFaqItems.map((item) => (
              <details key={item.question} className="py-5 text-left">
                <summary className="cursor-pointer text-[20px] text-[#F4F4F4]">{item.question}</summary>
                <p className="mt-4 text-[20px] font-light leading-[1.6]">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
