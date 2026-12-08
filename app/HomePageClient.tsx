"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown } from "lucide-react";
import { homePageFaqItems } from "@/data/homePageFaq";
import { homePageAssets } from "@/lib/homePageAssets";
import { HEADSHOT_URL } from "@/lib/founderProfile";

const FREE_VIDEO_URL =
  "https://westrosemedia.sproutstudio.com/lead/sprout6aa1d6124e8a56.13706570";

const WILDLY_WEALTHY_URL = "https://wildlywealthywomanlive.com";

/**
 * No page on this site lists the three twelve-month levels.
 * Placeholder until that URL exists.
 */
const LEVELS_PAGE_URL = "#levels-page-placeholder";

const PROBLEM_BG_POSITION = "72% 36%";

const ICON_IMAGE =
  "https://firebasestorage.googleapis.com/v0/b/iconsapp-fa44c.firebasestorage.app/o/Mastermind%2F_VWR6863.jpg?alt=media&token=749b0527-f85a-4f9c-8133-0d31d25306ef";

const WORK_PHOTOS = [
  {
    src: "https://firebasestorage.googleapis.com/v0/b/iconsapp-fa44c.firebasestorage.app/o/_VWR6059.jpg?alt=media&token=59d64374-c968-4afa-88e2-5020841da75b",
    alt: "Editorial brand portrait",
    position: "50% 22%",
  },
  {
    src: "https://firebasestorage.googleapis.com/v0/b/iconsapp-fa44c.firebasestorage.app/o/_VWR5932.jpg?alt=media&token=980dbfd2-d3d7-4517-9830-686f3a9b53d0",
    alt: "Brand portrait in natural light",
    position: "50% 28%",
  },
  {
    src: "https://firebasestorage.googleapis.com/v0/b/iconsapp-fa44c.firebasestorage.app/o/_VWR5775.jpg?alt=media&token=30d2adca-c45d-46b1-9972-30b87c4f27d4",
    alt: "On-location brand photograph",
    position: "50% 26%",
  },
  {
    src: "https://firebasestorage.googleapis.com/v0/b/iconsapp-fa44c.firebasestorage.app/o/_VWR5303.jpg?alt=media&token=7e4aad5b-45a7-4f6e-a3d2-70ff74515c62",
    alt: "Portrait from a West Rose Media shoot",
    position: "50% 55%",
  },
] as const;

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
  size = "lg",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "default" | "outline";
  className?: string;
  external?: boolean;
  size?: "lg" | "sm";
}) {
  const content = (
    <>
      {children}
      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
    </>
  );

  return (
    <Button asChild size={size} variant={variant} className={`group ${className ?? ""}`}>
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

function TextLink({
  href,
  children,
  external = false,
  light = false,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  light?: boolean;
}) {
  const className = `inline-flex items-center gap-2 text-sm uppercase tracking-[0.22em] ${
    light ? "text-white" : "text-black"
  } border-b border-current pb-1 hover:opacity-70`;
  const content = (
    <>
      {children}
      <ArrowRight className="h-4 w-4" />
    </>
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}

export default function HomePageClient() {
  const problemSectionRef = useRef<HTMLElement | null>(null);
  const [problemParallaxY, setProblemParallaxY] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const onScroll = () => {
      const el = problemSectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.bottom < 0 || rect.top > vh) return;
      const sectionMid = rect.top + rect.height / 2;
      setProblemParallaxY((sectionMid - vh / 2) * 0.15);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main className="w-full bg-white text-black">
      <section className="w-full">
        <div className="relative min-h-[80vh] w-full flex flex-col items-center justify-center overflow-hidden">
          <video
            className="absolute inset-0 w-full h-full object-cover z-0"
            src={homePageAssets.topVideo}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster={homePageAssets.topVideoStill}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center center",
            }}
          />
          <div className="absolute inset-0 bg-black/50 z-10 pointer-events-none" />

          <div
            className="relative z-20 flex flex-col items-center text-center px-4 sm:px-8 py-8 sm:py-12 lg:py-24 max-w-5xl mx-auto"
            data-aos="fade-up"
          >
            <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-4 sm:mb-6 lg:mb-8 drop-shadow-lg px-2 leading-tight">
              The art of being impossible to ignore.
            </h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/90 max-w-3xl leading-relaxed mb-6 sm:mb-8 lg:mb-10 px-4">
              We build you and your brand the social capital that opens doors, with luxury content and strategy.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3">
              <OfferCta href="/apply" className="bg-white text-black hover:bg-gray-100">
                Apply for ICON
              </OfferCta>
              <OfferCta
                href={FREE_VIDEO_URL}
                external
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-black"
              >
                Send me the video
              </OfferCta>
            </div>
          </div>
        </div>
      </section>

      <section ref={problemSectionRef} className="relative section-padding overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-no-repeat parallax-bg pointer-events-none -top-[8%] -bottom-[8%]"
          style={{
            backgroundImage: `url('${homePageAssets.behindProblem}')`,
            backgroundPosition: PROBLEM_BG_POSITION,
            transform: `translateY(${problemParallaxY}px) scale(1.1)`,
          }}
          aria-hidden
        />
        <div
          className="absolute inset-0 pointer-events-none md:hidden"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.94) 0%, rgba(0,0,0,0.78) 42%, rgba(0,0,0,0.48) 100%)",
          }}
          aria-hidden
        />
        <div
          className="absolute inset-0 pointer-events-none hidden md:block"
          style={{
            background:
              "linear-gradient(100deg, rgba(0,0,0,0.93) 0%, rgba(0,0,0,0.82) 24%, rgba(0,0,0,0.42) 46%, rgba(0,0,0,0.08) 62%, transparent 76%)",
          }}
          aria-hidden
        />
        <div className="container-elegant relative z-10" data-aos="fade-up">
          <div className="max-w-2xl text-left">
            <h2 className="text-display mb-6 text-balance text-white drop-shadow sm:mb-8">
              Your business works. Your calendar is the problem.
            </h2>
            <div className="space-y-6 text-lg leading-[1.75] text-white/90">
              <p>You are filming reels between meetings, in the only quiet minutes the day gives you.</p>
              <p>The captions get written at 11pm, after everyone else is asleep.</p>
              <p className="font-semibold text-white">
                You built a business that can afford a team. It&apos;s time your content had one.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative min-h-[80vh] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-no-repeat"
          style={{
            backgroundImage: `url('${homePageAssets.behindHowItWorks}')`,
            backgroundPosition: "50% 28%",
          }}
          aria-hidden
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.72) 34%, rgba(0,0,0,0.28) 58%, rgba(0,0,0,0.15) 100%)",
          }}
          aria-hidden
        />
        <div className="relative z-10 container-elegant section-padding">
          <div className="max-w-3xl">
            <h2 className="text-display text-white mb-8">What social capital buys you.</h2>
            <div className="space-y-6 text-lg leading-[1.75] text-white/90">
              <p>
                It buys the stage. It buys the collaboration. It buys the ask for your advice, because your name already
                walked into the room. That is authority.
              </p>
              <p>
                That&apos;s what happens when your brand looks like the business you actually run. We build that for you.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-black text-white">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {WORK_PHOTOS.map((photo) => (
            <div key={photo.src} className="relative aspect-[3/4] overflow-hidden">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover"
                style={{ objectPosition: photo.position }}
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
            </div>
          ))}
        </div>
        <div className="relative min-h-[88vh] overflow-hidden">
          <Image
            src={WORK_PHOTOS[0].src}
            alt=""
            fill
            className="object-cover"
            style={{ objectPosition: "50% 18%" }}
            sizes="100vw"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.72) 42%, rgba(0,0,0,0.88) 100%)",
            }}
            aria-hidden
          />
          <div className="relative z-10 container-elegant py-20 md:py-28">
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
        </div>
      </section>

      <section className="section-padding bg-black text-white" data-aos="fade-up">
        <div className="container-elegant">
          <div className="max-w-3xl mx-auto text-center">
            <p className="mb-4 text-sm uppercase tracking-[0.28em] text-white/70">The full agency</p>
            <h2 className="text-display text-white mb-8">ICON Brand Partnership</h2>
            <div
              className="relative mb-10 h-[50vh] min-h-[320px] overflow-hidden rounded-3xl bg-cover bg-no-repeat shadow-2xl"
              style={{
                backgroundImage: `url('${ICON_IMAGE}')`,
                backgroundPosition: "center 33%",
              }}
              role="img"
              aria-label="ICON Brand Partnership"
            />
            <div className="space-y-6 text-editorial text-white/90 mb-10 text-left md:text-center">
              <p>
                The team handles the social. You show up on shoot day, you approve the work, and you go back to the work
                only you can do.
              </p>
              <p>
                Then the book comes in. The bigger offer sells. The stage asks for you. And you take a full weekend off.
              </p>
            </div>
            <OfferCta href="/apply" className="bg-white text-black hover:bg-gray-100">
              Apply for ICON
            </OfferCta>
          </div>
        </div>
      </section>

      <section id="levels-page-placeholder" className="relative section-padding overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-no-repeat"
          style={{
            backgroundImage: `url('${homePageAssets.behindMastermind}')`,
            backgroundPosition: "center center",
          }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-black/65" />
        <div className="relative z-10 container-elegant text-center" data-aos="fade-up">
          <p className="mb-4 text-sm uppercase tracking-[0.28em] text-white/70">Grow with Stephanie and Jackie</p>
          <h2 className="text-hero text-white mb-8 drop-shadow-lg max-w-5xl mx-auto">
            A year for the woman running a business and a household at the same time.
          </h2>
          <div className="max-w-3xl mx-auto space-y-6 mb-10 text-editorial text-white/90">
            <p>With Jackie McDonald. Three levels. Twelve months.</p>
            <p>
              The outer work is the brand the market can see: the content, the offer, and the authority that walks into
              the room before you do.
            </p>
            <p>The inner work is for the woman holding the business and the household at the same time.</p>
          </div>
          <TextLink href={LEVELS_PAGE_URL} light>
            See the three ways to join
          </TextLink>
          <p className="mt-6 text-sm text-white/70">[Placeholder] No levels page is on this site yet.</p>
        </div>
      </section>

      <section className="bg-white">
        <div className="grid lg:grid-cols-2 min-h-[80vh]">
          <div className="relative min-h-[70vh]">
            <Image
              src={HEADSHOT_URL}
              alt="Stephanie Rose"
              fill
              className="object-cover"
              style={{ objectPosition: "center 20%" }}
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="flex items-center section-padding px-6 md:px-16">
            <div className="max-w-xl">
              <h2 className="text-display text-black mb-8">Stephanie Rose, founder and creative director</h2>
              <p className="text-editorial text-gray-700 mb-10">
                She built West Rose Media while leaving religion, getting divorced, coming out, and raising three kids.
                She met her partner, built a team, and the business kept working.
              </p>
              <OfferCta href="/about" variant="outline">
                Read the full story
              </OfferCta>
            </div>
          </div>
        </div>
      </section>

      <section className="relative min-h-[80vh] overflow-hidden">
        <Image
          src={homePageAssets.behindReadyToStart}
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 container-elegant section-padding text-center">
          <h2 className="text-hero text-white mb-8">Wildly Wealthy Woman Live</h2>
          <div className="max-w-3xl mx-auto space-y-6 text-editorial text-white/90 mb-10">
            <p>March 4 to 6, 2027. Fairmont Banff Springs.</p>
            <p>Co-created by Stephanie Rose and Jackie McDonald.</p>
            <p>Collective, Woman to Watch, and Household Name tickets included.</p>
          </div>
          <OfferCta href={WILDLY_WEALTHY_URL} external className="bg-white text-black hover:bg-gray-100">
            Get your ticket
          </OfferCta>
        </div>
      </section>

      <section className="section-padding bg-white border-t border-gray-200" data-aos="fade-up">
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
