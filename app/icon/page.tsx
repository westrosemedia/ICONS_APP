import type { Metadata } from "next";
import { defaultShareImage } from "@/lib/defaultShare";
import { iconCopy } from "@/content/icon";
import SiteImage from "@/components/SiteImage";
import { Bleed, Split } from "@/components/editorial/Frames";
import { bodyClass, eyebrowClass, headlineClass, pillClass } from "@/lib/theme";

const title = "ICON Brand Partnership | West Rose Media";
const description = iconCopy.heroSubtitle;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/icon" },
  openGraph: { title, description, images: [defaultShareImage] },
  twitter: { card: "summary_large_image", title, description, images: [defaultShareImage.url] },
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
      <section className="on-light bg-white text-black">
        <div className="mx-auto max-w-3xl px-6 py-[120px]">
          <SiteImage
            src="/about/roof-seat.webp"
            alt="Stephanie Rose seated on a rooftop above the city"
            className="mx-auto aspect-[2/3] w-full max-w-md object-cover object-center"
          />
          <h2 className="text-hero text-black mb-4 mt-10">Apply for the ICON Brand Partnership</h2>
          <p className="text-editorial text-gray-700 mb-6">
            ICON Brand Partnership is the West Rose Media inner system for the founder ready to scale past running a business and into being an icon in her industry. Known by name. Sought out by opportunity. Recognized as a leader in her category.
          </p>
          <p className="text-editorial text-gray-700 mb-6">
            The partnership delivers a complete content team inside her business without her having to hire one. Stephanie Rose leads strategic creative direction, brand and offer building, and business coaching. The West Rose Media team handles ongoing photography, video, social content, and launch assets. Aligned execution turns her decisions into work fast enough that every idea ships while it is still hot.
          </p>
          <p className="text-editorial text-gray-700 mb-10">
            ICON runs on a six or twelve month commitment. Applications are reviewed carefully. Every applicant gets a response.
          </p>

          <div className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">Who should apply</h2>
            <div className="space-y-4 text-gray-700">
              <p>This partnership is best suited for founders who:</p>
              <ul className="space-y-2">
                <li>Are already generating consistent revenue</li>
                <li>See brand and visibility as a growth lever, not a nice to have</li>
                <li>Want a strategic partner to handle content end to end</li>
                <li>Are comfortable investing several thousand dollars per month in their brand</li>
              </ul>
              <p>If you are earlier in your business or looking for a single shoot, this will not be the right fit.</p>
            </div>
          </div>

          <img
            src="/icon/icon-proof-01.jpg"
            alt=""
            width={1206}
            height={1425}
            className="mx-auto mb-10 block h-auto w-full max-w-md"
          />
          <img
            src="/icon/icon-proof-02.jpg"
            alt=""
            width={1206}
            height={1375}
            className="mx-auto mb-10 block h-auto w-full max-w-md"
          />
          <img
            src="/icon/icon-proof-03.jpg"
            alt=""
            width={1206}
            height={852}
            className="mx-auto mb-10 block h-auto w-full max-w-md"
          />
          <img
            src="/icon/icon-proof-04.jpg"
            alt=""
            width={1148}
            height={399}
            className="mx-auto mb-10 block h-auto w-full max-w-md"
          />
          <img
            src="/icon/icon-proof-05.jpg"
            alt=""
            width={1206}
            height={849}
            className="mx-auto mb-10 block h-auto w-full max-w-md"
          />

          <img
            src="/bts-screen.webp"
            alt="A camera during a West Rose Media shoot"
            width={682}
            height={1024}
            className="mx-auto mb-10 block h-auto w-full max-w-md"
          />

          <div className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">Location and logistics</h2>
            <div className="space-y-4 text-gray-700">
              <p>
                West Rose Media works with founders across North America, with recurring work in Calgary, Vancouver, and Toronto.
              </p>
              <p>
                ICON Brand Partnership clients collaborate remotely on strategy and planning, with content captured through scheduled travel dates and intentional shoot days.
              </p>
              <p>You do not need to live in the same city to apply.</p>
            </div>
          </div>

          <img
            src="/bts-counter.webp"
            alt="Stephanie Rose on set between shots"
            width={683}
            height={1024}
            className="mx-auto mb-10 block h-auto w-full max-w-md"
          />

          <div className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">The application process</h2>
            <div className="space-y-4 text-gray-700">
              <p>Applications are reviewed carefully.</p>
              <p>
                All applicants will receive a response. If the partnership is aligned, you will be contacted with next steps. If it is not the right fit at this time, you will still hear from us.
              </p>
            </div>
          </div>
          <a href="/apply" className={`${pillClass} mt-4`}>
            Apply for ICON
          </a>
        </div>
      </section>
    </div>
  );
}
