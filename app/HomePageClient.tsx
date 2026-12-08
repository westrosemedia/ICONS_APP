"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown } from "lucide-react";
import { homePageFaqItems } from "@/data/homePageFaq";
import { STRATEGY_BOOK_URL } from "@/lib/workWithUsLinks";

const FREE_VIDEO_URL =
  "https://westrosemedia.sproutstudio.com/lead/sprout6aa1d6124e8a56.13706570";

const HOT_AND_RICH_CHECKOUT = "/hot-and-rich#pricing";

const VIP_BOOK_URL =
  "https://westrosemedia.sproutstudio.com/book/67883caf9df9e7.28270695";

const WILDLY_WEALTHY_URL = "https://wildlywealthywomanlive.com";

const proofStats = [
  "2.7M views in 30 days",
  "One client reel: 1.4M views",
  "12,157 new followers from one post",
  "One client's views grew 483.6% from August to November",
  "86k followers across Instagram and TikTok",
  "More than 1,000 founders photographed",
  "10 years in business",
  "Every post built for views, saves and shares",
] as const;

function OfferCta({
  href,
  children,
  variant = "default",
  className,
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "default" | "outline";
  className?: string;
  external?: boolean;
}) {
  const content = (
    <>
      {children}
      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
    </>
  );

  return (
    <Button asChild size="lg" variant={variant} className={`group ${className ?? ""}`}>
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer">
          {content}
        </a>
      ) : (
        <Link href={href}>{content}</Link>
      )}
    </Button>
  );
}

export default function HomePageClient() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  return (
    <main className="w-full bg-white text-black">
      <section className="w-full">
        <div className="relative min-h-[80vh] w-full overflow-hidden">
          <video
            className="absolute inset-0 w-full h-full object-cover z-0"
            src="/homepage/hero.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster="/homepage/hero-poster.jpg"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center center",
            }}
          />
          <div className="absolute inset-0 bg-black/50 z-10 pointer-events-none" />
          <div className="relative z-20 flex min-h-[80vh] items-center">
            <div className="container-elegant w-full py-16">
              <div className="max-w-xl text-left">
                <h1 className="text-display mb-6 text-white">
                  The art of being impossible to ignore.
                </h1>
                <p className="mb-8 max-w-lg text-lg leading-[1.75] text-white/90">
                  We build you and your brand the social capital that opens doors, with luxury content and strategy.
                </p>
                <div className="flex flex-col items-start gap-4">
                  <OfferCta href="/apply" className="bg-white text-black hover:bg-gray-100">
                    Apply for ICON
                  </OfferCta>
                  <a
                    href={FREE_VIDEO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white underline underline-offset-4 text-base hover:text-white/80"
                  >
                    Or start with the free video
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-black text-white">
        <div className="grid items-center lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="section-padding">
        <div className="container-elegant">
          <div className="max-w-2xl text-left">
            <h2 className="text-display mb-6 text-balance text-white sm:mb-8">
              Your business works. Your calendar is the problem.
            </h2>
            <div className="space-y-6 text-lg leading-[1.75] text-white/90">
              <p>
                You&apos;ve hit the revenue goal, the clients keep coming, and you&apos;re still the one filming reels in
                the car between meetings and writing captions at 11pm after everyone else is asleep. Every week, social
                media takes the hours you meant to spend on the bigger offer, the book, or a Saturday with your phone in
                your bag.
              </p>
              <p className="font-semibold text-white">
                You built a business that can afford a team. It&apos;s time your content had one.
              </p>
            </div>
          </div>
        </div>
        </div>
        <img
          src="/about/stool.jpg"
          alt="Stephanie Rose seated on a stool"
          className="aspect-[2/3] w-full object-cover object-center"
        />
        </div>
      </section>

      <section className="bg-white">
        <div className="grid items-center lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <img
          src="/about/coat.jpg"
          alt="Stephanie Rose in a coat outdoors"
          className="aspect-[2/3] w-full object-cover object-center"
        />
        <div className="section-padding">
        <div className="container-elegant">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-display text-black mb-8 text-center">What social capital buys you.</h2>
            <div className="space-y-6 text-editorial text-gray-700">
              <p>
                It gets you on stages. People ask you to collaborate. People come to you for advice. Your industry sees
                you as the authority.
              </p>
              <p>
                That&apos;s what happens when your brand looks like the business you actually run. We build that for you.
              </p>
            </div>
          </div>
        </div>
        </div>
        </div>
      </section>

      <section className="bg-black text-white">
        <div className="grid md:grid-cols-2">
          <img
            src="/about/warehouse.jpg"
            alt="Stephanie Rose photographing in a warehouse"
            className="aspect-[2/3] w-full object-cover object-center"
          />
          <img
            src="/about/road.jpg"
            alt="Stephanie Rose standing on a highway with a briefcase"
            className="aspect-[2/3] w-full object-cover object-center"
          />
        </div>
        <div className="container-elegant py-20 md:py-28">
          <h2 className="text-hero text-white max-w-5xl mb-16 md:mb-24">Posts the algorithm pushes.</h2>
          <div className="grid md:grid-cols-2 gap-x-16 gap-y-10 md:gap-y-14 max-w-5xl">
            {proofStats.map((stat) => (
              <p
                key={stat}
                className="text-white border-t border-white/30 pt-5"
                style={{
                  fontFamily: "var(--font-cormorant-garamond), Georgia, serif",
                  fontSize: "clamp(1.85rem, 3.2vw, 3.15rem)",
                  lineHeight: 1.08,
                  fontWeight: 500,
                }}
              >
                {stat}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-black text-white">
        <div className="grid items-center lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <img
          src="/about/crouch.jpg"
          alt="Stephanie Rose crouching on a briefcase at the roadside"
          className="aspect-[2/3] w-full object-cover object-center"
        />
        <div className="section-padding">
        <div className="container-elegant">
          <div className="max-w-3xl mx-auto text-center">
            <p className="mb-4 text-sm uppercase tracking-[0.28em] text-white/70">The full agency</p>
            <h2 className="text-display text-white mb-8">ICON Brand Partnership</h2>
            <div className="space-y-6 text-editorial text-white/90 mb-10 text-left md:text-center">
              <p>You get your time back to build the legacy you want, because our team handles your social media.</p>
              <p>
                Right now, content takes the hours that should go to growing your business. With ICON, that whole job
                leaves your plate. Our strategists, photographers, videographers and social producers plan it, shoot it,
                write it, edit it and post it. You show up to your shoot day, approve your content, and go back to the
                work only you can do.
              </p>
              <p>
                That&apos;s the book, the bigger offer, the stage, and a full weekend off. Your brand keeps showing up,
                and the right women keep finding you.
              </p>
            </div>
            <OfferCta href="/apply" className="bg-white text-black hover:bg-gray-100">
              Apply for ICON
            </OfferCta>
          </div>
        </div>
        </div>
        </div>
      </section>

      <section className="bg-black text-white">
        <div className="grid items-center lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <img
          src="/about/window.jpg"
          alt="Stephanie Rose seated by a window"
          className="aspect-[2/3] w-full object-cover object-center"
        />
        <div className="section-padding px-6 text-center md:px-16">
          <p className="mb-4 text-sm uppercase tracking-[0.28em] text-white/80">Grow with Stephanie and Jackie</p>
          <h2 className="text-hero text-white mb-8 max-w-5xl mx-auto">
            A year for the woman running a business and a household at the same time.
          </h2>
          <div className="max-w-3xl mx-auto space-y-6 mb-10 text-editorial text-white/90">
            <p>
              West Rose Media has partnered with Jackie McDonald, a tapping and somatic coach, on a year-long program
              for ambitious women who want to grow inside the life they already have. It comes in three levels, runs
              for twelve months, and puts you in a room of accomplished women who are going places.
            </p>
            <p>
              We bring the outer work: positioning, content, and the visibility that gets you seen. Jackie brings the
              inner work: money blocks, the fear of being seen, sales confidence, and the nervous system that has to
              catch up every time your business grows.
            </p>
            <p>
              You get the visibility, and you can hold it. You get the sales, and you keep them. You get the big stages,
              and you can handle everything that comes with them.
            </p>
          </div>
          <OfferCta href="/grow" className="bg-white text-black hover:bg-gray-100">
            See the three ways to join
          </OfferCta>
        </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-elegant max-w-5xl">
          <h2 className="text-display text-black mb-6">Want to run it yourself?</h2>
          <p className="mb-10 max-w-3xl text-lg leading-[1.75] text-gray-700">
            Some founders want the keys. Our strategy team shows you exactly what to post, how to film it, and how to
            turn views into launches, so every post you make works as hard as the ones we make for our partners.
          </p>
          <ul className="border-t border-black/15">
            <li className="border-b border-black/15 py-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <h3
                  className="text-black"
                  style={{
                    fontFamily: "var(--font-cormorant-garamond), Georgia, serif",
                    fontSize: "clamp(2rem, 4vw, 3.25rem)",
                    lineHeight: 1.05,
                  }}
                >
                  The Hot & Rich Mastermind
                </h3>
                <p className="mt-3 text-lg text-gray-700">
                  Four months of turning your views into launches and offers.
                </p>
              </div>
              <OfferCta href={HOT_AND_RICH_CHECKOUT}>Join The Hot & Rich Mastermind</OfferCta>
            </li>
            <li className="border-b border-black/15 py-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <h3
                  className="text-black"
                  style={{
                    fontFamily: "var(--font-cormorant-garamond), Georgia, serif",
                    fontSize: "clamp(2rem, 4vw, 3.25rem)",
                    lineHeight: 1.05,
                  }}
                >
                  1:1 Strategy
                </h3>
                <p className="mt-3 text-lg text-gray-700">
                  Our strategy, applied to your business, on your timeline.
                </p>
              </div>
              <OfferCta href={STRATEGY_BOOK_URL} external>
                Book 1:1 Strategy
              </OfferCta>
            </li>
            <li className="border-b border-black/15 py-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <h3
                  className="text-black"
                  style={{
                    fontFamily: "var(--font-cormorant-garamond), Georgia, serif",
                    fontSize: "clamp(2rem, 4vw, 3.25rem)",
                    lineHeight: 1.05,
                  }}
                >
                  VIP Day and VIP Weekend
                </h3>
                <p className="mt-3 text-lg text-gray-700">
                  Your strategy and your shoot, done in person in one or two days.
                </p>
              </div>
              <OfferCta href={VIP_BOOK_URL} external variant="outline">
                Book your VIP
              </OfferCta>
            </li>
          </ul>
        </div>
      </section>

      <section className="bg-white">
        <div className="grid items-center lg:grid-cols-2">
          <img
            src="/about/blazer.jpg"
            alt="Stephanie Rose standing against a white wall in a blazer"
            className="aspect-[3/2] w-full object-cover object-center"
          />
          <div className="flex items-center section-padding px-6 md:px-16">
            <div className="max-w-xl">
              <h2 className="text-display text-black mb-6">Stephanie Rose, founder and creative director</h2>
              <div className="space-y-6 text-editorial text-gray-700 mb-8">
                <p>
                  I built West Rose Media while leaving religion, getting divorced, coming out, and raising three kids
                  on my own. Later, I met my partner and built a life that finally fits me. Through every one of those
                  years, the business kept paying the bills.
                </p>
                <p>Today my team and I build brands for women who have outgrown the way they&apos;re being seen.</p>
              </div>
              <OfferCta href="/about" variant="outline">
                Read the full story
              </OfferCta>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-black text-white">
        <div className="grid items-center lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <img
          src="/about/roof-walk.jpg"
          alt="Stephanie Rose walking across a rooftop with a briefcase"
          className="aspect-[2/3] w-full object-cover object-center"
        />
        <div className="section-padding px-6 text-center md:px-16">
          <h2 className="text-hero text-white mb-6">Wildly Wealthy Woman LIVE</h2>
          <div className="max-w-3xl mx-auto space-y-6 text-editorial text-white/90 mb-10">
            <p>March 4 to 6, 2027. Fairmont Banff Springs.</p>
            <p>
              Three days in the mountains on building generational wealth as a woman in business. The money you make
              this year should still be working for your grandchildren.
            </p>
            <p>
              Co-created by Stephanie Rose and Jackie McDonald. Members of The Collective, The Woman to Watch and The
              Household Name get their ticket included.
            </p>
          </div>
          <OfferCta href={WILDLY_WEALTHY_URL} external className="bg-white text-black hover:bg-gray-100">
            Get your ticket
          </OfferCta>
        </div>
        </div>
      </section>

      <section className="section-padding bg-white border-t border-black/10">
        <div className="container-elegant text-center">
          <h2 className="text-display text-black mb-6">Start here.</h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg leading-[1.75] text-gray-700">
            The free video shows you what to change about your social media to get more views, more followers and more
            opportunities, starting with your next post.
          </p>
          <OfferCta href={FREE_VIDEO_URL} external>
            Send me the video
          </OfferCta>
        </div>
      </section>

      <section className="section-padding bg-white border-t border-gray-200">
        <div className="container-elegant max-w-3xl mx-auto">
          <h2 className="text-display text-black mb-12 text-center">Frequently asked questions</h2>
          <dl className="border-y border-gray-200 divide-y divide-gray-200">
            {homePageFaqItems.map((item, index) => {
              const isOpen = openFaqIndex === index;
              const panelId = `faq-panel-${index}`;
              const triggerId = `faq-trigger-${index}`;
              return (
                <div key={item.question}>
                  <dt className="m-0">
                    <button
                      type="button"
                      id={triggerId}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left font-semibold text-black text-lg hover:text-gray-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
                      onClick={() => setOpenFaqIndex((prev) => (prev === index ? null : index))}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                    >
                      <span className="pr-2">{item.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-gray-500 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                        aria-hidden
                      />
                    </button>
                  </dt>
                  <dd
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    hidden={!isOpen}
                    className="pb-5 pl-0 pr-10 text-editorial text-gray-700 -mt-1"
                  >
                    {item.answer}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </section>
    </main>
  );
}
