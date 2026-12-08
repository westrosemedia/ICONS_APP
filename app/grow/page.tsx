import type { Metadata } from "next";
import Link from "next/link";

const title = "Grow with Stephanie and Jackie | West Rose Media";
const description =
  "A year-long business and visibility program for ambitious women, from West Rose Media and Jackie McDonald. Three levels: The Collective, The Woman to Watch and The Household Name.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/grow" },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    url: "https://westrosemedia.com/grow",
    siteName: "West Rose Media",
    type: "website",
  },
};

const growFaq = [
  {
    question: "Who is this for?",
    answer:
      "Ambitious women growing a business while carrying a lot at home. Motherhood is at the centre of how the program is built, and every ambitious woman is welcome.",
  },
  {
    question: "What is tapping?",
    answer:
      "Tapping, also called EFT, is a technique where you tap on specific points on the body while talking through what you're feeling. Jackie uses it to work through the emotional side of growth: money blocks, visibility fears and sales confidence.",
  },
  {
    question: "Can I pay monthly?",
    answer: "Yes. Every level is available in full or in 12 monthly payments.",
  },
  {
    question: "What currency are the prices in?",
    answer: "All three levels are priced in US dollars.",
  },
  {
    question: "Do I need to apply?",
    answer:
      "The Collective and The Woman to Watch are open to join directly. The Household Name is by application, because it includes our full agency team.",
  },
  {
    question: "What's the difference between The Household Name and ICON?",
    answer:
      "ICON Brand Partnership is our full agency on its own. The Household Name includes ICON plus everything in The Collective and The Woman to Watch: the community, the events, weekly tapping, and private 1:1 calls with Stephanie and Jackie every month.",
  },
] as const;

export default function GrowPage() {
  return (
    <main className="w-full bg-white text-black">
      <section className="section-padding bg-black text-white">
        <div className="container-elegant max-w-4xl">
          <p className="mb-4 text-sm uppercase tracking-[0.28em] text-white/70">Grow with Stephanie and Jackie</p>
          <h1 className="text-display text-white mb-8">
            A year for the woman running a business and a household at the same time.
          </h1>
          <p className="text-lg leading-[1.75] text-white/90 mb-10">
            West Rose Media has partnered with Jackie McDonald on a year-long program for ambitious women who want to
            grow inside the life they already have. We bring the outer work. Jackie brings the inner work. You get
            both, for twelve months, in a room of accomplished women who are going places.
          </p>
          <Link
            href="#levels"
            className="inline-flex items-center justify-center rounded-md bg-white px-8 py-3 text-sm font-medium text-black hover:bg-gray-100"
          >
            See the three levels
          </Link>
        </div>
      </section>

      <img
        src="/about/fur.webp"
        alt="Stephanie Rose in a fur coat inside a stone hall"
        className="mx-auto aspect-[2/3] w-full max-w-md object-cover object-center"
      />

      <section className="section-padding bg-white">
        <div className="container-elegant max-w-3xl space-y-6 text-editorial text-gray-700">
          <p className="text-display text-black">You&apos;re building something big, and you&apos;re carrying a lot at home while you do it.</p>
          <p>
            You&apos;ve heard the advice: wake up earlier, work harder, post more. You already give your business
            everything the day has left. This year is built around the life you have, with the strategy, the support and
            the people to grow your business inside it.
          </p>
          <p>Motherhood sits at the centre of how we built this. Every ambitious woman is welcome.</p>
        </div>
      </section>

      <section className="section-padding bg-neutral-50">
        <div className="container-elegant grid gap-16 md:grid-cols-2">
          <div>
            <h2 className="text-display text-black mb-6">The outer work, with West Rose Media</h2>
            <p className="text-editorial text-gray-700">
              Personal brand positioning, content strategy and execution, turning your visibility into clients, and
              systems that give you time back.
            </p>
          </div>
          <div>
            <h2 className="text-display text-black mb-6">The inner work, with Jackie McDonald</h2>
            <p className="text-editorial text-gray-700">
              Emotional capacity, money and visibility blocks, sales confidence, and trusting yourself and the people
              around you.
            </p>
          </div>
        </div>
        <div className="container-elegant max-w-3xl mt-16">
          <p className="text-editorial text-gray-700">
            Most women grow one side and stall on the other. You get the visibility, and you can hold it. You get the
            sales, and you keep them. You get the big stages, and you can handle everything that comes with them.
          </p>
        </div>
      </section>

      <section id="levels" className="section-padding bg-white">
        <div className="container-elegant max-w-3xl space-y-20">
          <article>
            <h2 className="text-display text-black mb-4">The Collective</h2>
            <p className="text-editorial text-gray-700 mb-6">
              Belonging and growth. You build your business, expand your capacity, and spend the year around women who
              are going places.
            </p>
            <p className="text-editorial text-gray-700 mb-3">What&apos;s included:</p>
            <ul className="mb-6 list-disc space-y-2 pl-6 text-editorial text-gray-700">
              <li>An annual business and revenue planning session.</li>
              <li>Quarterly growth reviews.</li>
              <li>Two business and marketing implementation calls every month.</li>
              <li>Weekly group tapping with Jackie.</li>
              <li>A curated networking experience every month.</li>
              <li>A matched accountability or tapping partner.</li>
              <li>A private community for collaborations and referrals.</li>
              <li>Two in-person community experiences.</li>
              <li>Access to Tap With Jackie.</li>
              <li>A ticket to Wildly Wealthy Woman LIVE 2027.</li>
            </ul>
            <p className="text-lg text-black">$12,000 USD for the year, or $1,000 USD a month for 12 months</p>
          </article>

          <article>
            <h2 className="text-display text-black mb-4">The Woman to Watch</h2>
            <p className="text-editorial text-gray-700 mb-6">
              Authority and recognition. You become the name people in your industry bring up, with private mentorship
              from both of us.
            </p>
            <p className="text-editorial text-gray-700 mb-3">What&apos;s included:</p>
            <ul className="mb-6 list-disc space-y-2 pl-6 text-editorial text-gray-700">
              <li>Everything in The Collective.</li>
              <li>A private 1:1 call with Stephanie every month.</li>
              <li>A private 1:1 call with Jackie every month.</li>
              <li>Cadence scheduling, Entrepreneur plan.</li>
            </ul>
            <p className="text-lg text-black">$30,000 USD for the year, or $2,500 USD a month for 12 months</p>
          </article>

          <article>
            <h2 className="text-display text-black mb-4">The Household Name</h2>
            <p className="text-editorial text-gray-700 mb-6">
              Expansion and execution. You build a recognizable brand and movement, and our team carries it out with
              you.
            </p>
            <p className="text-editorial text-gray-700 mb-3">What&apos;s included:</p>
            <ul className="mb-6 list-disc space-y-2 pl-6 text-editorial text-gray-700">
              <li>Everything in The Woman to Watch.</li>
              <li>ICON Brand Partnership: our team plans, shoots, writes, edits and posts your content all year.</li>
              <li>Cadence scheduling, Entrepreneur plan.</li>
            </ul>
            <p className="text-lg text-black">
              $85,000 USD for the year, or $7,083.33 USD a month for 12 months. By application.
            </p>
          </article>
        </div>
      </section>

      <section className="section-padding bg-neutral-50">
        <div className="container-elegant grid gap-12 md:grid-cols-2 md:items-center">
          <div className="min-h-[420px] border border-black/10 bg-neutral-100" aria-hidden />
          <div>
            <h2 className="text-display text-black mb-6">Jackie McDonald</h2>
            <p className="text-editorial text-gray-700">
              Jackie is a tapping and somatic coach. She works on the part of growth that strategy can&apos;t reach: the
              money blocks, the fear of being seen, and the nervous system that has to catch up every time your
              business gets bigger. Inside these levels, she leads the weekly group tapping and the private 1:1 calls.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-black text-white">
        <div className="container-elegant max-w-3xl text-center">
          <p className="text-lg leading-[1.75] text-white/90 mb-10">
            Every level includes your ticket to Wildly Wealthy Woman LIVE, March 4 to 6, 2027, at the Fairmont Banff
            Springs.
          </p>
          <a
            href="https://wildlywealthywomanlive.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md bg-white px-8 py-3 text-sm font-medium text-black hover:bg-gray-100"
          >
            See the event
          </a>
        </div>
      </section>

      <section className="section-padding bg-white border-t border-gray-200">
        <div className="container-elegant max-w-3xl">
          <h2 className="text-display text-black mb-12">Frequently asked questions</h2>
          <dl className="border-y border-gray-200 divide-y divide-gray-200">
            {growFaq.map((item) => (
              <div key={item.question} className="py-6">
                <dt className="font-semibold text-lg text-black">{item.question}</dt>
                <dd className="mt-3 text-editorial text-gray-700">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </main>
  );
}
