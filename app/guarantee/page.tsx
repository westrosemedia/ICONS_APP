import Link from "next/link";
import type { Metadata } from "next";
import { defaultShareImage } from "@/lib/defaultShare";
import GuaranteeActions from "@/components/million-club/GuaranteeActions";
import ProofPhones from "@/components/ProofPhones";
import {
  GUARANTEE_HERO,
  GUARANTEE_PORTRAITS,
  GUARANTEE_PROOF,
} from "@/lib/millionClub";

const title = "The 1 Million Club Guarantee | West Rose Media";
const description =
  "One reel that hits a million, or a million views in one week. You're there in six months, or we keep making your reels for free until you are.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guarantee" },
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
  openGraph: {
    title,
    description,
    url: "https://westrosemedia.com/guarantee",
    images: [defaultShareImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [defaultShareImage.url],
  },
};

const months = [
  {
    n: "1",
    title: "Find the story.",
    text: "We dig until we find the one that can hit a million.",
  },
  {
    n: "2",
    title: "Film it.",
    text: "We shoot a bank of reels built around it.",
  },
  {
    n: "3",
    title: "Run it.",
    text: "We write, edit, post and test until one takes off.",
  },
  {
    n: "4",
    title: "Cash in.",
    text: "We point all that attention at what you sell.",
  },
] as const;

const forYou = [
  "You have something to sell and a story you've been sitting on.",
  "You'll show up on camera and post what we make.",
  "You're ready for a million people to know your name.",
] as const;

function Portrait({
  src,
  width,
  height,
}: {
  src: string;
  width: number;
  height: number;
}) {
  return (
    <img
      src={src}
      alt=""
      width={width}
      height={height}
      className="mx-auto mt-10 block h-auto w-full max-w-[683px]"
    />
  );
}

export default function GuaranteePage() {
  return (
    <div className="bg-[#020405] text-[#CCCCCE]">
      <section className="px-5 pb-20 pt-16 sm:px-8 lg:px-14">
        <div className="mx-auto w-full max-w-[1100px]">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
            <img
              src={GUARANTEE_HERO.src}
              alt=""
              width={GUARANTEE_HERO.width}
              height={GUARANTEE_HERO.height}
              className="order-1 mx-auto block h-auto w-full max-w-[683px] shrink-0 lg:order-2 lg:mx-0 lg:w-[340px]"
            />
            <div className="order-2 min-w-0 flex-1 lg:order-1">
              <h1 className="font-[family-name:var(--theme-font-display)] text-[length:var(--theme-headline)] font-medium leading-none tracking-[-0.03em] text-[#F4F4F4]">
                We will get you a million views. Guaranteed.
              </h1>
              <p className="mt-8 max-w-[680px] text-[20px] font-light leading-[1.6] text-[#CCCCCE] md:text-[22px]">
                One reel that hits a million, or a million views in one week. You're there in six months, or we keep making your reels for free until you are.
              </p>
            </div>
          </div>
          <GuaranteeActions />
        </div>
      </section>

      <section className="on-light bg-white px-5 py-20 text-[#141414] sm:px-8 lg:px-14">
        <div className="mx-auto w-full max-w-[980px]">
          <h2 className="font-[family-name:var(--theme-font-display)] text-[length:var(--theme-h2)] font-medium leading-none tracking-[-0.03em] !text-[#141414]">
            The only place we guarantee it
          </h2>
          <p className="mt-8 max-w-[680px] text-[20px] font-light leading-[1.6] text-[#141414] md:text-[22px]">
            Brands join the 1 Million Club through our coaching and our mastermind. This is the one offer where we make the reels and put a guarantee on the million.
          </p>
          {GUARANTEE_PORTRAITS.map((portrait) => (
            <Portrait
              key={portrait.src}
              src={portrait.src}
              width={portrait.width}
              height={portrait.height}
            />
          ))}
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 lg:px-14">
        <div className="mx-auto w-full max-w-[980px]">
          <h2 className="font-[family-name:var(--theme-font-display)] text-[length:var(--theme-h2)] font-medium leading-none tracking-[-0.03em] text-[#F4F4F4]">
            Your six months
          </h2>
          <ol className="mt-12 flex flex-col gap-10">
            {months.map((step) => (
              <li key={step.n} className="border-t border-[var(--accent-orange)] pt-8">
                <p className="text-[13px] font-normal uppercase tracking-[0.25em] text-[var(--accent-orange)]">
                  {step.n}
                </p>
                <h3 className="mt-3 font-[family-name:var(--theme-font-display)] text-[clamp(1.75rem,3.8vw,48px)] font-medium leading-[1.05] tracking-[-0.03em] text-[#F4F4F4]">
                  {step.title}
                </h3>
                <p className="mt-4 max-w-[680px] text-[20px] font-light leading-[1.6] text-[#CCCCCE] md:text-[22px]">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="on-light bg-white px-5 py-20 text-[#141414] sm:px-8 lg:px-14">
        <div className="mx-auto w-full max-w-[980px]">
          <h2 className="font-[family-name:var(--theme-font-display)] text-[length:var(--theme-h2)] font-medium leading-none tracking-[-0.03em] !text-[#141414]">
            The guarantee
          </h2>
          <p className="mt-8 max-w-[680px] text-[20px] font-light leading-[1.6] text-[#141414] md:text-[22px]">
            Your six months start the day your first reel goes live. If you need longer, we keep making your reels for free until you hit a million.
          </p>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 lg:px-14">
        <div className="mx-auto w-full max-w-[980px]">
          <ProofPhones shots={[...GUARANTEE_PROOF]} />
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 lg:px-14">
        <div className="mx-auto w-full max-w-[980px]">
          <h2 className="font-[family-name:var(--theme-font-display)] text-[length:var(--theme-h2)] font-medium leading-none tracking-[-0.03em] text-[#F4F4F4]">
            This is for you if
          </h2>
          <ul className="mt-10 flex flex-col gap-6">
            {forYou.map((item) => (
              <li
                key={item}
                className="border-t border-[var(--accent-orange)] pt-6 text-[20px] font-light leading-[1.6] text-[#CCCCCE] md:text-[22px]"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="on-light bg-white px-5 py-20 text-[#141414] sm:px-8 lg:px-14">
        <div className="mx-auto w-full max-w-[980px]">
          <h2 className="font-[family-name:var(--theme-font-display)] text-[length:var(--theme-h2)] font-medium leading-none tracking-[-0.03em] !text-[#141414]">
            Claim your number
          </h2>
          <p className="mt-8 max-w-[680px] text-[20px] font-light leading-[1.6] text-[#141414] md:text-[22px]">
            When you hit a million, your name goes on the 1 Million Club leaderboard for good.
          </p>
          <GuaranteeActions tone="light" />
          <p className="mt-8">
            <Link
              href="/1-million-club"
              className="text-[16px] font-light leading-[1.6] text-[#141414] underline underline-offset-4 hover:text-[var(--accent-maroon)]"
            >
              See who's in the club
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
