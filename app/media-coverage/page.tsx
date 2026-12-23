import Link from "next/link";
import type { Metadata } from "next";
import { defaultShareImage } from "@/lib/defaultShare";
import { mediaCoverage } from "@/data/mediaCoverage";

const title = "Media coverage | West Rose Media";
const description =
  "Media coverage of Stephanie Rose and West Rose Media, including interviews and features.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/media-coverage" },
  openGraph: {
    title,
    description,
    url: "https://westrosemedia.com/media-coverage",
    images: [defaultShareImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [defaultShareImage.url],
  },
};

export default function MediaCoveragePage() {
  return (
    <div className="bg-[#020405] text-[#CCCCCE]">
      <section className="px-5 pb-24 pt-16 sm:px-8 lg:px-14">
        <div className="mx-auto w-full max-w-[980px]">
          <img src="/brand/monogram-white.svg" alt="" className="h-10 w-auto" />
          <h1 className="mt-8 font-[family-name:var(--theme-font-display)] text-[length:var(--theme-headline)] font-medium leading-none tracking-[-0.03em] text-[#F4F4F4]">
            Media coverage
          </h1>
          <p className="mt-8 max-w-[680px] text-[20px] font-light leading-[1.6] text-[#CCCCCE] md:text-[22px]">
            If you want to interview Stephanie, or have her speak on your podcast, email{" "}
            <a href="mailto:admin@westrosemedia.com" className="border-b border-[#CCCCCE]/40 text-[#F4F4F4]">
              admin@westrosemedia.com
            </a>{" "}
            and the team will reach out.
          </p>

          <div className="mt-16 flex flex-col gap-16">
            {mediaCoverage.map((item) => (
              <article key={item.href} className="border-t border-[var(--accent-orange)] pt-10">
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                >
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="h-auto w-full"
                  />
                  <p className="mt-8 text-[13px] font-normal uppercase tracking-[0.25em] text-[var(--accent-orange)]">
                    {item.outlet}
                    <span className="text-[#CCCCCE]"> · {item.date}</span>
                  </p>
                  <h2 className="mt-4 font-[family-name:var(--theme-font-display)] text-[clamp(1.75rem,3.8vw,48px)] font-medium leading-[1.05] tracking-[-0.03em] text-[#F4F4F4] group-hover:text-[var(--accent-orange)]">
                    {item.title}
                  </h2>
                  <p className="mt-6 max-w-[680px] text-[20px] font-light leading-[1.6] text-[#CCCCCE] md:text-[22px]">
                    {item.preview}
                  </p>
                  <span className="mt-8 inline-flex items-center justify-center rounded-full border border-[var(--accent-orange)] px-10 py-[18px] text-[13px] font-normal uppercase tracking-[0.2em] text-[#F4F4F4] group-hover:text-[var(--accent-orange)]">
                    Read the article
                  </span>
                </a>
              </article>
            ))}
          </div>

          <p className="mt-20">
            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-full border border-[var(--accent-orange)] px-10 py-[18px] text-[13px] font-normal uppercase tracking-[0.2em] text-[#F4F4F4] hover:text-[var(--accent-orange)]"
            >
              About
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
