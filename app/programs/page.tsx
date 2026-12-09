import type { Metadata } from "next";
import ProgramCards from "@/components/ProgramCards";

const title = "Programs | Hot & Viral, Hot & Rich, Cadence | West Rose Media";
const description =
  "Group programs, a mastermind and a social media scheduling app from West Rose Media, the social media agency for women founders.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/programs" },
  openGraph: {
    title,
    description,
    url: "https://westrosemedia.com/programs",
    siteName: "West Rose Media",
    type: "website",
  },
};

export default function ProgramsPage() {
  return (
    <div className="bg-[#020405] text-[#CCCCCE]">
      <section className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 lg:px-14 md:py-24">
        <h1 className="font-[family-name:var(--font-wrm-display)] text-[clamp(3rem,6vw,5.4rem)] leading-[0.95] tracking-[-0.03em] text-[#F4F4F4]">
          Programs
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-[1.75] text-[#CCCCCE]">
          Start today. Everything here you can buy on your own.
        </p>
        <div className="mt-12">
          <ProgramCards size="page" />
        </div>
      </section>
    </div>
  );
}
