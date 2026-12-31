import Link from "next/link";
import type { Metadata } from "next";
import { defaultShareImage } from "@/lib/defaultShare";
import { millionClubMembers, millionClubUpNext } from "@/data/millionClub";
import {
  GOAL,
  MEMBER_COUNT,
  SHOW_UP_NEXT,
  formatClubCount,
  guaranteeOfferReady,
  CLUB_PROOF,
} from "@/lib/millionClub";
import MemberCard from "@/components/million-club/MemberCard";
import ProofPhones from "@/components/ProofPhones";

const title = "1 Million Club | West Rose Media";
const description = "The 1 Million Club is our mission to get 1,000 brands seen by a million people.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/1-million-club" },
  openGraph: {
    title,
    description,
    url: "https://westrosemedia.com/1-million-club",
    images: [defaultShareImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [defaultShareImage.url],
  },
};

const waysIn = [
  "One reel that hits a million views",
  "A million views in one week",
  "A million followers",
] as const;

const paths = [
  {
    name: "The Hot & Rich Mastermind",
    line: "Go for it with a room full of women doing the same.",
    href: "/hot-and-rich",
    standOut: false,
  },
  {
    name: "1:1 Coaching",
    line: "Work directly with Stephanie on your strategy.",
    href: "/coaching",
    standOut: false,
  },
  {
    name: "The 1 Million Club Guarantee",
    line: "We make the reels, and we guarantee the million.",
    href: "/guarantee",
    standOut: true,
  },
] as const;

export default function MillionClubPage() {
  const showGuarantee = guaranteeOfferReady();
  const visiblePaths = paths.filter((path) => path.href !== "/guarantee" || showGuarantee);

  return (
    <div className="bg-[#020405] text-[#CCCCCE]">
      <section className="px-5 pb-20 pt-16 sm:px-8 lg:px-14">
        <div className="mx-auto w-full max-w-[980px]">
          <h1 className="font-[family-name:var(--theme-font-display)] text-[length:var(--theme-headline)] font-medium leading-none tracking-[-0.03em] text-[#F4F4F4]">
            1,000 brands. One million views each.
          </h1>
          <p className="mt-8 max-w-[680px] text-[20px] font-light leading-[1.6] text-[#CCCCCE] md:text-[22px]">
            The 1 Million Club is our mission to get 1,000 brands seen by a million people.
          </p>
          <p className="mt-12 font-[family-name:var(--theme-font-display)] text-[clamp(3rem,10vw,96px)] font-medium leading-none tracking-[-0.03em] text-[#F4F4F4]">
            {formatClubCount(MEMBER_COUNT)} of {formatClubCount(GOAL)}
          </p>
        </div>
      </section>

      <section className="on-light bg-white px-5 py-20 text-[#141414] sm:px-8 lg:px-14">
        <div className="mx-auto w-full max-w-[980px]">
          <h2 className="font-[family-name:var(--theme-font-display)] text-[length:var(--theme-h2)] font-medium leading-none tracking-[-0.03em] !text-[#141414]">
            How you get in
          </h2>
          <ul className="mt-10 flex flex-col gap-6">
            {waysIn.map((item) => (
              <li
                key={item}
                className="border-t border-[var(--accent-maroon)] pt-6 text-[20px] font-light leading-[1.6] text-[#141414] md:text-[22px]"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 lg:px-14">
        <div className="mx-auto w-full max-w-[980px]">
          <h2 className="font-[family-name:var(--theme-font-display)] text-[length:var(--theme-h2)] font-medium leading-none tracking-[-0.03em] text-[#F4F4F4]">
            The leaderboard
          </h2>
          <div className="mt-12 flex flex-col gap-12">
            {millionClubMembers.map((member) => (
              <MemberCard key={member.number} member={member} />
            ))}
          </div>
          {SHOW_UP_NEXT ? (
            <div className="mt-16">
              <h3 className="font-[family-name:var(--theme-font-display)] text-[clamp(1.75rem,3.8vw,48px)] font-medium leading-[1.05] tracking-[-0.03em] text-[#F4F4F4]">
                Up Next
              </h3>
              <div className="mt-8 flex flex-col gap-12">
                {millionClubUpNext.map((person) => (
                  <MemberCard key={person.name} member={person} label="Up Next" />
                ))}
              </div>
            </div>
          ) : null}
          <ProofPhones shots={[...CLUB_PROOF]} />
        </div>
      </section>

      <section className="on-light bg-white px-5 py-20 text-[#141414] sm:px-8 lg:px-14">
        <div className="mx-auto w-full max-w-[980px]">
          <h2 className="font-[family-name:var(--theme-font-display)] text-[length:var(--theme-h2)] font-medium leading-none tracking-[-0.03em] !text-[#141414]">
            Pick your way in
          </h2>
          <ul className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
            {visiblePaths.map((path) => (
              <li key={path.href} className={path.standOut ? "md:col-span-2" : ""}>
                <Link
                  href={path.href}
                  className={`flex h-full flex-col p-8 ${
                    path.standOut
                      ? "border-2 border-[var(--accent-maroon)] bg-[#4C1114] text-white"
                      : "border border-[#141414]/15 bg-white text-[#141414]"
                  }`}
                >
                  <h3
                    className={`font-[family-name:var(--theme-font-display)] text-[2rem] font-medium leading-none tracking-[-0.03em] ${
                      path.standOut ? "!text-white" : "!text-[#141414]"
                    }`}
                  >
                    {path.name}
                  </h3>
                  <p
                    className={`mt-4 text-[18px] font-light leading-[1.6] md:text-[20px] ${
                      path.standOut ? "text-white" : "text-[#141414]"
                    }`}
                  >
                    {path.line}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
