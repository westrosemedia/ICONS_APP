import type { Metadata } from "next";
import { defaultShareImage } from "@/lib/defaultShare";

const BOOK_URL = "https://westrosemedia.sproutstudio.com/book/64f0d4124d2469.52916980";

const title = "1:1 Coaching | West Rose Media";
const description = "My strategy, applied to your account and your next launch.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/coaching" },
  openGraph: { title, description, images: [defaultShareImage] },
  twitter: { card: "summary_large_image", title, description, images: [defaultShareImage.url] },
};

export default function CoachingPage() {
  return (
    <div className="bg-[#4C1114] text-white">
      <section className="flex min-h-[80vh] items-center bg-[#4C1114] px-6 py-[120px] text-white">
        <div className="mx-auto w-full max-w-[680px] text-center">
        <p className="mb-4 text-[13px] uppercase tracking-[0.25em] text-white">1:1 Coaching</p>
        <h1 className="font-[family-name:var(--theme-font-display)] text-[length:var(--theme-headline)] leading-none tracking-[-0.015em] text-white">
          1:1 Coaching: Stephanie's strategy, applied to your account and your next launch.
        </h1>
        <p className="mt-8 text-[20px] font-light leading-[1.6] text-white">
          Stephanie looks at your account, tells you exactly what to fix, and builds your content and launch plan with
          you. Book a single 1:1 call, Strategy Sessions, or On Call.
        </p>
        <a
          href={BOOK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex rounded-full border border-[#F4F4F4] px-10 py-[18px] text-[13px] uppercase tracking-[0.2em] text-[#F4F4F4]"
        >
          Book 1:1 Coaching
        </a>
        </div>
      </section>
    </div>
  );
}
