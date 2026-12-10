import type { Metadata } from "next";
import { defaultShareImage } from "@/lib/defaultShare";
import AmbientVideo from "@/components/AmbientVideo";
import { bodyClass, eyebrowClass, headlineClass, pillClass } from "@/lib/theme";

const TICKETS_URL = "https://www.jackiemcdonald.ca/wildly-wealthy-woman-live";

const title = "Wildly Wealthy Woman LIVE 2027 | Banff | West Rose Media";
const description =
  "Wildly Wealthy Woman LIVE, a luxury multi-generational event for women, March 4 to 6, 2027 at the Fairmont Banff Springs.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/wwwl" },
  openGraph: {
    title,
    description,
    url: "https://westrosemedia.com/wwwl",
    images: [defaultShareImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [defaultShareImage.url],
  },
};

const passes = ["General Admission", "Duo Pass", "VIP", "Duo VIP"] as const;

const eventSchema = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: "Wildly Wealthy Woman LIVE",
  startDate: "2027-03-04",
  endDate: "2027-03-06",
  location: {
    "@type": "Place",
    name: "Fairmont Banff Springs",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Banff",
      addressRegion: "AB",
      addressCountry: "CA",
    },
  },
  url: TICKETS_URL,
};

export default function WildlyWealthyWomanLivePage() {
  return (
    <div className="bg-[#020405] text-[#CCCCCE]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventSchema) }} />
      <section className="relative flex min-h-[100vh] w-full items-center justify-center overflow-hidden">
        <AmbientVideo src="/wwwl/hero.mp4" poster="/wwwl/hero-poster.webp" />
        <div className="absolute inset-0 bg-[var(--theme-overlay)]" />
        <div className="relative z-10 w-full px-6 py-[120px] text-center">
          <p className={eyebrowClass}>LIVE EVENT</p>
          <p className="font-[family-name:var(--theme-font-display)] text-[clamp(1.5rem,1.1rem+1.4vw,2.75rem)] italic leading-none tracking-[-0.015em] text-[#F4F4F4]">
            Honour the past. Celebrate the present. Inspire the future.
          </p>
          <h1 className={`${headlineClass} mt-6`}>Wildly Wealthy Woman LIVE</h1>
          <p className={`${bodyClass} mt-6 text-[#F4F4F4]`}>March 4 to 6, 2027. Fairmont Banff Springs.</p>
          <p className={`${bodyClass} mt-6 text-[#F4F4F4]`}>
            Three days in Banff with women who build, lead and believe in each other. Bring your mother, your daughter, your sister or your best friend, or come on your own.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={TICKETS_URL} className={pillClass} target="_blank" rel="noopener noreferrer">
              Get your tickets
            </a>
          </div>
        </div>
      </section>

      <section className="px-6 py-[120px]">
        <h2 className={`${headlineClass} text-center`}>Your tickets</h2>
        <ul className="mx-auto mt-12 grid w-full max-w-[1100px] gap-6 sm:grid-cols-2">
          {passes.map((name) => (
            <li key={name} className="flex min-h-[280px] flex-col items-center justify-center border border-[#CCCCCE]/20 px-6 py-12 text-center">
              <h3 className="font-[family-name:var(--theme-font-display)] text-4xl leading-none tracking-[-0.015em] text-[#F4F4F4]">
                {name}
              </h3>
              <a href={TICKETS_URL} className={`${pillClass} mt-8`} target="_blank" rel="noopener noreferrer">
                Get tickets
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-16 text-center text-[20px] font-light">
          <a href="/contact" className="underline underline-offset-4">
            Questions about the event?
          </a>
        </p>
      </section>
    </div>
  );
}
