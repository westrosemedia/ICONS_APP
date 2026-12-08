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
      <section className="mx-auto w-full max-w-[720px] px-6 py-20 text-left md:py-28">
        <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.28em]">1:1 Coaching</p>
        <h1 className="font-[family-name:var(--font-wrm-display)] text-[clamp(2.6rem,5vw,4rem)] leading-[1.05] text-[#F4F4F4]">
          1:1 Coaching: My strategy, applied to your account and your next launch.
        </h1>
        <p className="mt-8 text-lg leading-[1.75]">
          Stephanie looks at your account, tells you exactly what to fix, and builds your content and launch plan with
          you. Book a single 1:1 call for $350 CAD, Strategy Sessions at $1,500 CAD a month, or On Call at $2,500 CAD a
          month.
        </p>
        <a
          href={BOOK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex bg-[#F4F4F4] px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#020405]"
        >
          Book 1:1 Coaching
        </a>
      </section>
    </div>
  );
}
