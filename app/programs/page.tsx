import type { Metadata } from "next";
import { defaultShareImage } from "@/lib/defaultShare";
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
    images: [defaultShareImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [defaultShareImage.url],
  },
};

export default function ProgramsPage() {
  return (
    <div className="bg-[#020405] text-[#CCCCCE]">
      <section className="mx-auto flex min-h-[80vh] w-full max-w-[1440px] flex-col justify-center px-6 py-[120px]">
        <h1 className="text-center font-[family-name:var(--theme-font-display)] text-[length:var(--theme-headline)] leading-none tracking-[-0.015em] text-[#F4F4F4]">
          Programs
        </h1>
        <p className="mx-auto mt-6 max-w-[680px] text-center text-[20px] font-light leading-[1.6] text-[#CCCCCE]">
          Start today. Everything here you can buy on your own.
        </p>
        <div className="mt-12">
          <ProgramCards size="page" />
        </div>
      </section>
    </div>
  );
}
