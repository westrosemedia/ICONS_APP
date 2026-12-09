import type { Metadata } from "next";

const BOOK_URL = "https://westrosemedia.sproutstudio.com/book/64f0d4124d2469.52916980";

export const metadata: Metadata = {
  title: "1:1 Coaching | West Rose Media",
  description: "My strategy, applied to your account and your next launch.",
  alternates: { canonical: "/coaching" },
};

export default function CoachingPage() {
  return (
    <div className="bg-[#020405] text-[#CCCCCE]">
      <section className="flex min-h-[80vh] items-center px-6 py-[120px]">
        <div className="mx-auto w-full max-w-[680px] text-center">
        <p className="mb-4 text-[13px] uppercase tracking-[0.25em]">1:1 Coaching</p>
        <h1 className="font-[family-name:var(--theme-font-display)] text-[length:var(--theme-headline)] leading-none tracking-[-0.015em] text-[#F4F4F4]">
          1:1 Coaching: My strategy, applied to your account and your next launch.
        </h1>
        <p className="mt-8 text-[20px] font-light leading-[1.6]">
          Stephanie looks at your account, tells you exactly what to fix, and builds your content and launch plan with
          you. Book a single 1:1 call for $350 CAD, Strategy Sessions at $1,500 CAD a month, or On Call at $2,500 CAD a
          month.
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
