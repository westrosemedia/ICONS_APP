import type { Metadata } from "next";
import { iconCopy } from "@/content/icon";
import SiteImage from "@/components/SiteImage";

export const metadata: Metadata = {
  title: "ICON Brand Partnership | West Rose Media",
  description: iconCopy.heroSubtitle,
  alternates: { canonical: "/icon" },
};

const bullets = iconCopy.bullets.filter(
  (bullet) => !bullet.includes("The Vault") && !bullet.includes("ICON Society"),
);

export default function IconPage() {
  return (
    <div className="bg-[#020405] text-[#CCCCCE]">
      <header className="mx-auto grid w-full max-w-[1440px] items-center gap-10 px-6 py-16 lg:grid-cols-2 lg:px-14 lg:py-24">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#CCCCCE]">ICON</p>
          <h1 className="mt-4 font-[family-name:var(--font-wrm-display)] text-[clamp(3rem,6vw,5.4rem)] leading-[0.95] text-[#F4F4F4]">
            {iconCopy.heroTitle}
          </h1>
          <p className="mt-6 max-w-xl text-2xl leading-snug text-[#F4F4F4]">{iconCopy.heroSubtitle}</p>
          <p className="mt-6 max-w-xl text-[17px] leading-[1.75]">{iconCopy.intro}</p>
          <a
            href="/apply"
            className="mt-8 inline-flex bg-[#F4F4F4] px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#020405]"
          >
            Apply for ICON
          </a>
        </div>
        <SiteImage
          src="/icon/partnership.webp"
          alt="ICON Brand Partnership"
          className="h-auto w-full"
        />
      </header>
      <section className="bg-[#111315]">
        <div className="mx-auto grid w-full max-w-[1440px] gap-10 px-6 py-16 lg:grid-cols-2 lg:px-14">
          <h2 className="font-[family-name:var(--font-wrm-display)] text-5xl text-[#F4F4F4]">{iconCopy.bulletsTitle}</h2>
          <ul>
            {bullets.map((bullet) => (
              <li key={bullet} className="border-t border-[#CCCCCE]/25 py-5 text-lg">
                {bullet}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <div className="mx-auto w-full max-w-[1440px] px-6 lg:px-14">
        <img
          src="/bts-wall.webp"
          alt="Prints from a West Rose Media shoot on the studio wall"
          width={1024}
          height={682}
          className="block h-auto w-full"
        />
      </div>
      <section className="mx-auto w-full max-w-[1440px] px-6 py-16 lg:px-14">
        <h2 className="font-[family-name:var(--font-wrm-display)] text-5xl text-[#F4F4F4]">{iconCopy.howTitle}</h2>
        <ol className="mt-8 max-w-xl space-y-4">
          {iconCopy.howSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p className="mt-8 max-w-xl leading-[1.75]">{iconCopy.bigPromise}</p>
      </section>
    </div>
  );
}
