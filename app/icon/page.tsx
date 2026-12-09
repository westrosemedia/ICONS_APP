import type { Metadata } from "next";
import { iconCopy } from "@/content/icon";
import { Bleed, Split } from "@/components/editorial/Frames";
import { bodyClass, eyebrowClass, headlineClass, pillClass } from "@/lib/theme";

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
      <Split src="/icon/partnership.webp" alt="ICON Brand Partnership" photo="right">
        <p className={eyebrowClass}>ICON</p>
        <h1 className={headlineClass}>{iconCopy.heroTitle}</h1>
        <p className={`${bodyClass} mt-6 text-[#F4F4F4]`}>{iconCopy.heroSubtitle}</p>
        <p className={`${bodyClass} mt-6`}>{iconCopy.intro}</p>
        <a href="/apply" className={`${pillClass} mt-8`}>
          Apply for ICON
        </a>
      </Split>
      <section className="flex min-h-[80vh] items-center bg-[#020405] px-6 py-[120px]">
        <div className="mx-auto grid w-full max-w-[1100px] gap-10 md:grid-cols-2">
          <h2 className={headlineClass}>{iconCopy.bulletsTitle}</h2>
          <ul>
            {bullets.map((bullet) => (
              <li key={bullet} className="border-t border-[#CCCCCE]/25 py-5 text-[20px] font-light leading-[1.6]">
                {bullet}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Bleed src="/bts-wall.webp" alt="Prints from a West Rose Media shoot on the studio wall" position="center center">
        <h2 className={headlineClass}>{iconCopy.howTitle}</h2>
        <ol className={`${bodyClass} mt-8 space-y-4 text-[#F4F4F4]`}>
          {iconCopy.howSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p className={`${bodyClass} mt-8 text-[#F4F4F4]`}>{iconCopy.bigPromise}</p>
      </Bleed>
    </div>
  );
}
