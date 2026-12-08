"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Check,
  X,
  Menu,
  Palette,
  FolderOpen,
  Music2,
  CalendarDays,
  Users,
  Share2,
} from "lucide-react";
import { CadenceLogo } from "@/components/cadence/CadenceLogo";
import { CADENCE_APP, CADENCE_STRIPE, CADENCE_IMAGES } from "@/lib/cadence";

const CHARCOAL = "#141414";
const DISPLAY =
  "font-[family-name:var(--font-cadence-display)] font-normal tracking-[-0.03em]";

const PLATFORMS: { slug: string; label: string }[] = [
  { slug: "facebook", label: "Facebook" },
  { slug: "instagram", label: "Instagram" },
  { slug: "threads", label: "Threads" },
  { slug: "linkedin", label: "LinkedIn" },
  { slug: "tiktok", label: "TikTok" },
  { slug: "pinterest", label: "Pinterest" },
  { slug: "youtube", label: "YouTube" },
  { slug: "googlemaps", label: "Google Business" },
  { slug: "reddit", label: "Reddit" },
  { slug: "telegram", label: "Telegram" },
  { slug: "bluesky", label: "Bluesky" },
  { slug: "tumblr", label: "Tumblr" },
  { slug: "mastodon", label: "Mastodon" },
];

const INCLUDED = [
  {
    title: "Track progress and growth",
    body: "Followers, posting, and which account is moving, across every platform, in one view.",
  },
  {
    title: "One unified inbox",
    body: "Answer WhatsApp, Messenger, Instagram, TikTok, Telegram, SMS, and the chat on your website from one inbox. Comments, mentions, and reviews come in with them.",
  },
  {
    title: "Build full sequences",
    body: "A keyword on a post or Reel can reply to the comment, send the DM, and carry the conversation.",
  },
  {
    title: "Validate leads",
    body: "Tag the people who respond so you can see who is actually a lead.",
  },
  {
    title: "AI filters the comments",
    body: "Spam gets filtered. Hate speech and unhappy comments get marked.",
  },
  {
    title: "Full link in bio",
    body: "Build the page, the short links, and the QR codes, and see which ones get used. It can replace Linktree or Stan Store.",
  },
];

const WORKSPACE = [
  {
    title: "Publishing",
    body: "Write a post once and schedule it to several accounts. Give an account its own version, then add a thread or a first comment. Plan it on the calendar, fill the queue, or use the best times to post. Keep files in the media library, start from a template, upload a batch, or turn an RSS feed into posts. AI can write the post, shorten it, or change the tone.",
  },
  {
    title: "Approvals",
    body: "Share a calendar by link. A client can approve, reject, or comment before a post goes out.",
  },
  {
    title: "Sales",
    body: "Contacts, tags, and a pipeline. Flows from a comment, a message, or an order. Broadcasts to a list, and follow-up sequences over days. AI can answer from your own files and pages, and qualify a lead before it reaches your team.",
  },
  {
    title: "Bookings",
    body: "Appointment types, a public booking page, reminders, and Google Calendar or Zoom on the meeting.",
  },
  {
    title: "Connected tools",
    body: "Canva, Dropbox, and Google Drive for media. Sheets, Slack, HubSpot, and Mailchimp from a flow. Shopify or WooCommerce for orders. Payment links in the chat. Claude, ChatGPT, and the other AI assistants can connect to the workspace.",
  },
];

const SHOTS = [
  {
    src: "/cadence/growth.png",
    width: 2704,
    height: 1490,
    alt: "Cadence growth across accounts, with total followers, follower growth, and posts published.",
    caption: "Progress and growth across every platform",
  },
  {
    src: "/cadence/accounts.png",
    width: 2698,
    height: 1110,
    alt: "Cadence account leaderboard and follower distribution across Instagram, TikTok, Facebook, YouTube, Pinterest, and LinkedIn.",
    caption: "Which account is moving",
  },
  {
    src: "/cadence/account-growth.png",
    width: 2700,
    height: 1486,
    alt: "Cadence audience chart for a connected Instagram account.",
    caption: "Audience over time",
  },
  {
    src: "/cadence/sequence.png",
    width: 3284,
    height: 1840,
    alt: "A Cadence sequence that replies to a comment, sends a direct message, and tags the lead.",
    caption: "A full sequence, from the comment to the lead",
  },
  {
    src: "/cadence/sequence-leads.png",
    width: 2676,
    height: 1052,
    alt: "A Cadence sequence that replies to a comment, sends a message, tags the person, and ends the flow.",
    caption: "Reply, message, and tag",
  },
  {
    src: "/cadence/calendar.png",
    width: 3798,
    height: 1968,
    alt: "The Cadence content calendar with scheduled posts across the month.",
    caption: "The content calendar",
  },
];

const LOOKS: {
  n: string;
  title: string;
  body: string;
  shot?: (typeof SHOTS)[number];
  also?: (typeof SHOTS)[number][];
}[] = [
  { n: "01", ...INCLUDED[0], shot: SHOTS[0], also: [SHOTS[1], SHOTS[2]] },
  { n: "02", ...INCLUDED[1] },
  { n: "03", ...INCLUDED[2], shot: SHOTS[3] },
  { n: "04", ...INCLUDED[3], shot: SHOTS[4] },
  { n: "05", ...INCLUDED[4] },
  { n: "06", ...INCLUDED[5] },
];

const FEATURES = [
  {
    icon: Share2,
    title: "Schedule Across 13 Platforms",
    body: "Plan and publish to every platform your brand lives on from a single dashboard. No switching tabs, no separate logins.",
  },
  {
    icon: Palette,
    title: "Canva Integration",
    body: "Design in Canva, schedule in Cadence. Your content goes from creation to calendar without a single download or upload.",
  },
  {
    icon: FolderOpen,
    title: "Dropbox Integration",
    body: "Connect your Dropbox and pull media files directly into Cadence. Your entire content library, ready when you are.",
  },
  {
    icon: Music2,
    title: "Native TikTok Publishing",
    body: "Browse trending TikTok sounds inside Cadence and schedule posts direct to TikTok, including Trial Reels. No workarounds, no manual uploads.",
  },
  {
    icon: CalendarDays,
    title: "Content Calendar",
    body: "See everything in one view. Plan ahead, move things around, and make sure your schedule always reflects your priorities.",
  },
  {
    icon: Users,
    title: "Team Access",
    body: "Add team members so your social media manager, content coordinator, or VA can work inside Cadence without needing your logins.",
  },
];

const FOR_LIST = [
  "You are running a real business and content keeps falling through the cracks",
  "You are on multiple platforms and managing them separately is costing you hours",
  "Your brand presence needs to match the level of work you are doing behind the scenes",
  "You have a team and need one shared space to manage content without chaos",
  "You want to schedule once and stay visible all week without thinking about it",
  "You work with a social media manager and need a proper tool for them to work in",
];

const NOT_FOR_LIST = [
  "You are just starting out and posting twice a month is working fine",
  "You want a tool that holds your hand through content strategy (that is what West Rose Media is for)",
  "You need something free (Cadence is built for professionals, not hobbyists)",
];

const PRICING = [
  {
    id: "entrepreneur",
    label: "Entrepreneur",
    popular: false,
    monthlyUsd: 29,
    annualUsd: 290,
    saveUsd: 58,
    monthlyUrl: CADENCE_STRIPE.entrepreneur.monthly,
    annualUrl: CADENCE_STRIPE.entrepreneur.annual,
    for: "Solo business owners and creators managing their own presence.",
    includes: [
      "Complete ManyChat replacement",
      "1 user",
      "4 social profiles",
      "All 13 supported platforms",
      "Canva + Dropbox integration",
      "Native TikTok publishing and Trial Reels",
      "West Rose Media Telegram community",
    ],
  },
  {
    id: "founder",
    label: "Founder",
    popular: true,
    monthlyUsd: 45,
    annualUsd: 450,
    saveUsd: 90,
    monthlyUrl: CADENCE_STRIPE.founder.monthly,
    annualUrl: CADENCE_STRIPE.founder.annual,
    for: "Growing businesses managing multiple accounts or working with a small team.",
    includes: [
      "Complete ManyChat replacement",
      "2 users",
      "10 social accounts",
      "All 13 supported platforms",
      "Canva + Dropbox integration",
      "Native TikTok publishing and Trial Reels",
      "West Rose Media Telegram community",
    ],
  },
  {
    id: "promoter",
    label: "Promoter",
    popular: false,
    monthlyUsd: 99,
    annualUsd: 990,
    saveUsd: 198,
    monthlyUrl: CADENCE_STRIPE.promoter.monthly,
    annualUrl: CADENCE_STRIPE.promoter.annual,
    for: "Agencies and teams managing content across multiple brands at scale.",
    includes: [
      "Complete ManyChat replacement",
      "5 users",
      "50 social accounts",
      "All 13 supported platforms",
      "Canva + Dropbox integration",
      "Native TikTok publishing and Trial Reels",
      "West Rose Media Telegram community",
    ],
  },
];

const FAQ_ITEMS = [
  {
    q: "Can Cadence replace ManyChat?",
    a: "Yes. ManyChat is the automation tool creators already use for comments and DMs on Instagram, TikTok, WhatsApp, and Messenger. Cadence replaces it, and that is included in every plan. You can track progress and growth across every platform, answer every DM from one inbox, build full sequences from a comment through a DM, and tag the people who respond so you can validate leads. AI filters the spam and marks hate speech or unhappy comments. The full link in bio can replace Linktree or Stan Store.",
  },
  {
    q: "What platforms does Cadence support?",
    a: "Cadence connects to Facebook, Instagram, Threads, LinkedIn, TikTok, Pinterest, YouTube, Google My Business, Reddit, Telegram, Bluesky, Tumblr, and Mastodon.",
  },
  {
    q: "Does Cadence work with Canva and Dropbox?",
    a: "Yes. Cadence integrates directly with both Canva and Dropbox so you can pull in designs and media files without downloading and re-uploading anything.",
  },
  {
    q: "Can I actually post to TikTok, including sounds and Trial Reels?",
    a: "Yes. Cadence supports native TikTok publishing, including browsing and selecting trending TikTok sounds directly inside the platform and publishing Trial Reels without manual uploads.",
  },
  {
    q: "What is the West Rose Media Telegram community?",
    a: "It is a private channel where the West Rose Media team shares content tips, platform updates, and strategy insights. Every Cadence subscriber gets access as part of their plan. Your invite link will be sent in your welcome email after purchase.",
  },
  {
    q: "Can I manage multiple brands or clients in one account?",
    a: "Yes. The Founder plan supports up to 10 social accounts across 2 users. The Promoter plan supports up to 50 social accounts across 5 users, making it the right fit for agencies managing multiple brands.",
  },
  {
    q: "What happens when I pay annually?",
    a: "You are billed once per year and save the equivalent of two months compared to monthly billing. You can cancel before your renewal date and will not be charged again.",
  },
  {
    q: "Can I upgrade or downgrade my plan?",
    a: "Yes. You can change your plan at any time. Changes take effect at your next billing cycle.",
  },
  {
    q: "Is this connected to West Rose Media's photography and video services?",
    a: "Cadence is a standalone tool. You do not need to be a West Rose Media client to subscribe. If you are an existing WRM client, Cadence is the natural way to keep your content schedule consistent between sessions.",
  },
  {
    q: "Who do I contact if I need help?",
    a: "Reach out to the West Rose Media team at admin@westrosemedia.com and we will get you sorted.",
  },
];

function PlatformIcon({ slug, label }: { slug: string; label: string }) {
  const src = `https://cdn.simpleicons.org/${slug}/${CHARCOAL.replace("#", "")}`;
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <div className="flex h-10 w-10 items-center justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" width={28} height={28} className="h-7 w-7 object-contain" loading="lazy" />
      </div>
      <span className="max-w-[6.5rem] text-[10px] uppercase tracking-[0.16em] text-black/55">{label}</span>
    </div>
  );
}

export default function CadencePageClient() {
  const [annual, setAnnual] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);

  return (
    <div className="bg-[#f4f1eb] text-[#141414]">
      <header className="sticky top-0 z-50 border-b border-black/10 bg-[#f4f1eb]/90 backdrop-blur-md">
        <div className="container-elegant flex items-center justify-between gap-3 py-3 md:py-4">
          <CadenceLogo variant="dark" href="#top" compact />
          <button
            type="button"
            className="p-1.5 text-[#141414] md:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <Menu className="h-5 w-5" strokeWidth={1.5} />
          </button>
          <div className="hidden items-center gap-3 md:flex">
            <Button
              asChild
              variant="outline"
              size="sm"
              className="rounded-none border-black/20 bg-transparent px-5 text-[11px] uppercase tracking-[0.18em] hover:translate-y-0 hover:shadow-none"
            >
              <a href={CADENCE_APP.login} target="_blank" rel="noopener noreferrer">
                Log in
              </a>
            </Button>
            <Button
              asChild
              size="sm"
              className="rounded-none bg-[#141414] px-5 text-[11px] uppercase tracking-[0.18em] hover:translate-y-0 hover:bg-black hover:shadow-none"
            >
              <Link href="/cadence#pricing" scroll>
                Choose a plan
              </Link>
            </Button>
          </div>
        </div>
        {mobileOpen ? (
          <div className="border-t border-black/10 bg-[#f4f1eb] px-4 pb-4 pt-3 md:hidden">
            <nav className="flex flex-col gap-2">
              <a
                href={CADENCE_APP.login}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-black/15 py-3 text-center text-[11px] uppercase tracking-[0.18em]"
                onClick={() => setMobileOpen(false)}
              >
                Log in
              </a>
              <Link
                href="/cadence#pricing"
                scroll
                className="bg-[#141414] py-3 text-center text-[11px] uppercase tracking-[0.18em] text-[#f4f1eb]"
                onClick={() => setMobileOpen(false)}
              >
                Choose a plan
              </Link>
              <Link
                href="/"
                className="py-2 text-center text-[11px] uppercase tracking-[0.18em] text-black/50"
                onClick={() => setMobileOpen(false)}
              >
                West Rose Media
              </Link>
            </nav>
          </div>
        ) : null}
      </header>

      <div id="top" />

      <section className="border-b border-black/10">
        <div className="grid lg:min-h-[calc(100vh-4.75rem)] lg:grid-cols-2">
          <div className="flex flex-col justify-center px-6 py-14 sm:px-10 lg:px-14 lg:py-16">
            <p className="text-[11px] uppercase tracking-[0.32em] text-black/45">Cadence</p>
            <h1 className={`${DISPLAY} mt-5 text-[2.6rem] leading-[0.92] text-[#141414] sm:text-5xl lg:text-[4.15rem]`}>
              Your content should be as consistent as your <span className="italic">work ethic.</span>
            </h1>
            <p className="mt-6 max-w-md text-base leading-[1.6] text-[#141414]">
              Cadence replaces ManyChat, the automation tool creators already use. That is included in every plan.
            </p>
            <div className="mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              <Button
                asChild
                size="lg"
                className="rounded-none bg-[#141414] px-8 text-[11px] uppercase tracking-[0.2em] hover:translate-y-0 hover:bg-black hover:shadow-none"
              >
                <Link href="/cadence#pricing" scroll>
                  Choose a plan
                </Link>
              </Button>
              <a
                href={CADENCE_APP.login}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] uppercase tracking-[0.2em] underline underline-offset-[6px]"
              >
                Log in
              </a>
            </div>
            <p className="mt-8 max-w-md text-sm leading-[1.65] text-black/60">
              Cadence is a professional social media scheduling platform built for business owners who are done letting inconsistency quietly undermine everything they have built. Schedule across 13 platforms. Stay visible. Show up with the same level of intention every single week.
            </p>
          </div>
          <div className="relative min-h-[78vw] sm:min-h-[520px] lg:min-h-0">
            <Image
              src={CADENCE_IMAGES.hero}
              alt="West Rose Media campaign still"
              fill
              priority
              className="object-cover object-[center_20%]"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <section className="border-b border-black/10" aria-labelledby="manychat-heading">
        <div className="container-elegant py-16 md:py-20">
          <p className="text-[11px] uppercase tracking-[0.32em] text-black/45">The creator tool</p>
          <h2 id="manychat-heading" className={`${DISPLAY} mt-4 max-w-3xl text-4xl leading-[0.98] sm:text-5xl`}>
            Replace ManyChat, LinkTree, Buffer and Hootsuite with one tool, and for a third of the price.
          </h2>
          <div className="mt-10 grid border border-black/10 md:grid-cols-2">
            <div className="bg-white p-8 md:p-12">
              <p className="text-[11px] uppercase tracking-[0.28em] text-black/45">ManyChat</p>
              <h3 className={`${DISPLAY} mt-4 text-3xl leading-none sm:text-4xl`}>Comment to DM.</h3>
              <p className="mt-5 text-base leading-[1.65] text-black/70">
                ManyChat is the automation tool creators use to reply to comments and messages on Instagram, TikTok, WhatsApp, and Messenger, and to turn those conversations into leads.
              </p>
            </div>
            <div className="bg-[#141414] p-8 text-[#f4f1eb] md:p-12">
              <p className="text-[11px] uppercase tracking-[0.28em] text-white/50">Cadence</p>
              <h3 className={`${DISPLAY} mt-4 text-3xl leading-none sm:text-4xl`}>That conversation, on every plan.</h3>
              <p className="mt-5 text-base leading-[1.65] text-white/75">
                Cadence replaces ManyChat, and that replacement is included in every plan. A keyword on a post or Reel replies, sends the DM, and keeps the conversation going. Leads get tagged. The inbox covers WhatsApp, Messenger, Instagram, TikTok, Telegram, SMS, and the chat on your website. AI filters the spam and marks hate speech or unhappy comments.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-black/10" aria-labelledby="included-heading">
        <div className="container-elegant py-16 md:py-24">
          <p className="text-[11px] uppercase tracking-[0.32em] text-black/45">Included in every plan</p>
          <h2 id="included-heading" className={`${DISPLAY} mt-4 max-w-4xl text-4xl leading-[0.98] sm:text-5xl lg:text-[3.4rem]`}>
            Track growth, answer every DM, run sequences, validate leads, filter comments with AI, and replace your link in bio.
          </h2>

          <div className="mt-6">
            {LOOKS.map((look) => (
              <div key={look.n} className="border-t border-black/10 py-12 lg:py-16">
                {look.shot ? (
                  <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                    <div className={look.n === "03" ? "lg:order-2" : undefined}>
                      <p className={`${DISPLAY} text-5xl leading-none text-black/20 sm:text-6xl`}>{look.n}</p>
                      <h3 className={`${DISPLAY} mt-4 text-3xl leading-none sm:text-4xl`}>{look.title}</h3>
                      <p className="mt-5 max-w-md text-base leading-[1.65] text-black/70">{look.body}</p>
                    </div>
                    <figure className={look.n === "03" ? "lg:order-1" : undefined}>
                      <Image
                        src={look.shot.src}
                        alt={look.shot.alt}
                        width={look.shot.width}
                        height={look.shot.height}
                        className="h-auto w-full border border-black/10 bg-white"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                      <figcaption className="mt-3 text-[11px] uppercase tracking-[0.22em] text-black/45">
                        {look.shot.caption}
                      </figcaption>
                    </figure>
                  </div>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-12 sm:items-baseline sm:gap-8">
                    <p className={`${DISPLAY} text-5xl leading-none text-black/20 sm:col-span-2`}>{look.n}</p>
                    <h3 className={`${DISPLAY} text-3xl leading-none sm:col-span-4 sm:text-4xl`}>{look.title}</h3>
                    <p className="text-base leading-[1.65] text-black/70 sm:col-span-6">{look.body}</p>
                  </div>
                )}
                {look.also ? (
                  <div className="mt-10 grid gap-8 md:grid-cols-2">
                    {look.also.map((shot) => (
                      <figure key={shot.src}>
                        <Image
                          src={shot.src}
                          alt={shot.alt}
                          width={shot.width}
                          height={shot.height}
                          className="h-auto w-full border border-black/10 bg-white"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        <figcaption className="mt-3 text-[11px] uppercase tracking-[0.22em] text-black/45">
                          {shot.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </div>

          <figure className="border-t border-black/10 pt-12">
            <Image
              src={SHOTS[5].src}
              alt={SHOTS[5].alt}
              width={SHOTS[5].width}
              height={SHOTS[5].height}
              className="h-auto w-full border border-black/10 bg-white"
              sizes="100vw"
            />
            <figcaption className="mt-3 text-[11px] uppercase tracking-[0.22em] text-black/45">
              {SHOTS[5].caption}
            </figcaption>
          </figure>

          <div className="mt-16 grid border border-black/10 md:mt-20 md:grid-cols-2">
            <div className="bg-white p-8 md:p-12">
              <p className="text-[11px] uppercase tracking-[0.28em] text-black/45">Later</p>
              <h3 className={`${DISPLAY} mt-4 text-3xl leading-none sm:text-4xl`}>A scheduler.</h3>
              <p className="mt-5 text-base leading-[1.65] text-black/70">
                Later&apos;s published Starter plan is a scheduler: a calendar, best times to post, AI captions, analytics, and a link in bio. The social inbox starts on their Growth plan, and that inbox is Instagram, Facebook, and TikTok comments.
              </p>
            </div>
            <div className="bg-[#141414] p-8 text-[#f4f1eb] md:p-12">
              <p className="text-[11px] uppercase tracking-[0.28em] text-white/50">Cadence</p>
              <h3 className={`${DISPLAY} mt-4 text-3xl leading-none sm:text-4xl`}>The scheduler and the conversation.</h3>
              <p className="mt-5 text-base leading-[1.65] text-white/75">
                Every Cadence plan includes the scheduler and the conversation. The inbox covers WhatsApp, Messenger, Instagram, TikTok, Telegram, SMS, and the chat on your website, including comments, mentions, and reviews. Comment-to-DM sequences, lead tags, and the AI comment filter are on every plan. The link in bio includes the page, short links, and QR codes.
              </p>
            </div>
          </div>

          <h3 className={`${DISPLAY} mt-20 text-4xl leading-none sm:text-5xl`}>The rest of the workspace</h3>
          <div className="mt-8 divide-y divide-black/10 border-y border-black/10">
            {WORKSPACE.map((area, index) => (
              <div key={area.title} className="grid gap-3 py-8 md:grid-cols-12 md:items-baseline md:gap-8">
                <p className={`${DISPLAY} text-2xl text-black/25 md:col-span-1`}>
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h4 className={`${DISPLAY} text-3xl leading-none md:col-span-3`}>{area.title}</h4>
                <p className="text-base leading-[1.65] text-black/70 md:col-span-8">{area.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-black/45">
            The deeper sales, store, and broadcast tools depend on the plan.
          </p>
        </div>
      </section>

      {/* Problem */}
      <section className="section-padding" data-aos="fade-up">
        <div className="container-elegant mx-auto max-w-3xl">
          <div className="space-y-6 text-lg leading-[1.7] text-black/70">
            <p>You have built something real. The clients are coming in, the work is strong, the results are there. And your content is still an afterthought.</p>
            <p>
              You care about showing up. The hard part is staying consistent across every platform you are supposed to be on while you run an actual business. Most tools are built for social media managers who live in dashboards all day, or for beginners who post three times a week and call it a strategy.
            </p>
            <p className={`${DISPLAY} text-4xl leading-none text-[#141414] sm:text-5xl`}>Neither of those is you.</p>
            <p>You need one place to plan, schedule, and publish everything, across every platform, without building your week around it. That is what Cadence is.</p>
          </div>
        </div>
      </section>

      {/* WRM connection */}
      <section className="section-padding border-t border-black/10" data-aos="fade-up">
        <div className="container-elegant">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div className="relative aspect-[4/3] w-full overflow-hidden lg:aspect-auto lg:min-h-[480px]">
              <Image
                src={CADENCE_IMAGES.about}
                alt="West Rose Media brand photography"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.32em] text-black/45">West Rose Media</p>
              <h2 className={`${DISPLAY} mt-4 text-4xl leading-[0.98] text-[#141414] sm:text-5xl`}>
                Built by a brand studio. Designed for founders who take their brand seriously.
              </h2>
              <div className="mt-8 space-y-5 text-base leading-[1.7] text-black/70">
                <p>
                  West Rose Media works with established founders to make sure their brand finally matches what they have built. Every shoot, every strategy session, every piece of content we create is built around one idea: your brand presence should communicate your level before you say a word.
                </p>
                <p>
                  Cadence is the tool that keeps that presence consistent between shoots and between seasons. It is what we use and what we recommend to every business owner who is serious about showing up with intention, not just occasionally.
                </p>
                <p>If your brand is a priority, your content schedule should be too.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Loaded Grid companion offer */}
      <section className="section-padding bg-[#141414] text-[#f4f1eb]" data-aos="fade-up">
        <div className="container-elegant">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div className="relative aspect-[4/3] w-full overflow-hidden lg:aspect-auto lg:min-h-[480px]">
              <Image
                src="https://firebasestorage.googleapis.com/v0/b/iconsapp-fa44c.firebasestorage.app/o/the%20loaded%20grid%2FKAY_8505.jpg?alt=media&token=84693866-4afc-4403-b378-61cf0aeb36e8"
                alt="The Loaded Grid by West Rose Media"
                fill
                className="object-cover object-[center_65%]"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.32em] text-white/50">Also from West Rose Media</p>
              <h2 className={`${DISPLAY} mt-4 text-4xl leading-[0.98] sm:text-5xl`}>
                Cadence schedules the posts. The Loaded Grid tells you what is worth posting.
              </h2>
              <div className="mt-8 space-y-5 text-base leading-[1.7] text-white/75">
                <p>
                  A full calendar of weak posts is still a visibility problem. The Loaded Grid is the weekly membership that tests, breaks, and repeats until the views move. Same founders who buy Cadence are the ones who need a system behind the schedule.
                </p>
                <p>
                  You get the room, the weekly play, and the algorithm work. Cadence is how it actually ships. Pair them if you are done guessing on either side.
                </p>
              </div>
              <div className="mt-8">
                <Button
                  asChild
                  size="lg"
                  className="rounded-none bg-[#f4f1eb] text-[11px] uppercase tracking-[0.2em] text-[#141414] hover:translate-y-0 hover:bg-white hover:shadow-none"
                >
                  <Link href="/the-loaded-grid">Get Seen in The Loaded Grid</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platforms */}
      <section className="section-padding border-t border-black/10" data-aos="fade-up">
        <div className="container-elegant">
          <h2 className={`${DISPLAY} text-center text-4xl leading-[0.98] sm:text-5xl`}>One dashboard. Every platform you actually use.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-center text-base leading-[1.7] text-black/65">
            Stop logging in and out just to stay consistent. Cadence connects to 13 platforms so you can plan and schedule everything from one place.
          </p>
          <div className="mt-14 grid grid-cols-3 gap-x-4 gap-y-8 sm:grid-cols-4 md:grid-cols-5 lg:gap-x-8">
            {PLATFORMS.map((p) => (
              <PlatformIcon key={p.slug} slug={p.slug} label={p.label} />
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section-padding border-t border-black/10" data-aos="fade-up">
        <div className="container-elegant">
          <h2 className={`${DISPLAY} max-w-3xl text-4xl leading-[0.98] sm:text-5xl`}>
            Everything you need to post smarter and show up consistently.
          </h2>
          <div className="mt-14 grid gap-px border border-black/10 bg-black/10 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <div key={f.title} className="bg-[#f4f1eb] p-8">
                <f.icon className="h-6 w-6 text-[#141414]" strokeWidth={1.25} aria-hidden />
                <h3 className={`${DISPLAY} mt-6 text-2xl leading-none`}>{f.title}</h3>
                <p className="mt-4 text-base leading-[1.65] text-black/70">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who it is for */}
      <section className="section-padding border-t border-black/10" data-aos="fade-up">
        <div className="container-elegant mx-auto max-w-3xl">
          <h2 className={`${DISPLAY} text-4xl leading-none sm:text-5xl`}>Cadence is for you if...</h2>
          <ul className="mt-8 divide-y divide-black/10 border-y border-black/10">
            {FOR_LIST.map((line) => (
              <li key={line} className="flex gap-4 py-4 text-base leading-[1.6] text-[#141414]">
                <Check className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden />
                <span>{line}</span>
              </li>
            ))}
          </ul>
          <h3 className={`${DISPLAY} mt-16 text-3xl leading-none sm:text-4xl`}>Cadence is not for you if...</h3>
          <ul className="mt-8 divide-y divide-black/10 border-y border-black/10">
            {NOT_FOR_LIST.map((line) => (
              <li key={line} className="flex gap-4 py-4 text-base leading-[1.6] text-black/55">
                <X className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Bonus */}
      <section className="section-padding bg-[#141414] text-[#f4f1eb]" data-aos="fade-up">
        <div className="container-elegant mx-auto max-w-3xl border border-white/15 px-8 py-12 sm:px-14 sm:py-16">
          <p className="text-[11px] uppercase tracking-[0.32em] text-white/50">Included with every plan</p>
          <h2 className={`${DISPLAY} mt-4 text-3xl leading-[1.02] sm:text-4xl`}>
            Every Cadence plan includes access to the West Rose Media Telegram community.
          </h2>
          <div className="mt-6 space-y-4 text-base leading-[1.7] text-white/75">
            <p>
              When you join Cadence, you get added to the private West Rose Media Telegram channel. This is where Stephanie Rose and the WRM team share real-time tips, content insights, platform updates, and strategy notes. No courses, no curriculum. Just the things we are paying attention to and what we are seeing work for the brands we work with.
            </p>
            <p>This is not a Facebook group. It is a direct line to the team behind West Rose Media.</p>
            <p className="text-sm text-white/45">Your invite link is sent in your welcome email after purchase.</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section
        className="scroll-mt-24 section-padding border-t border-black/10 md:scroll-mt-28"
        data-aos="fade-up"
        id="pricing"
      >
        <div className="container-elegant">
          <p className="text-center text-[11px] uppercase tracking-[0.32em] text-black/45">Plans</p>
          <h2 className={`${DISPLAY} mt-4 text-center text-5xl leading-none sm:text-6xl`}>Choose your plan.</h2>
          <p className="mx-auto mt-6 max-w-3xl text-center text-base leading-[1.7] text-black/65">
            Every plan includes a complete ManyChat replacement: progress and growth across all platforms, one inbox for every DM, full sequences, lead validation, AI that filters spam and marks hate speech or unhappy comments, and a full link in bio that can replace Linktree or Stan Store, plus all 13 platforms, Canva and Dropbox integration, native TikTok publishing, and the West Rose Media Telegram community. Save two months when you pay annually.
          </p>

          <div className="mx-auto mt-10 flex justify-center gap-8">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`pb-1 text-[11px] uppercase tracking-[0.22em] ${
                !annual ? "border-b border-[#141414] text-[#141414]" : "text-black/40"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`pb-1 text-[11px] uppercase tracking-[0.22em] ${
                annual ? "border-b border-[#141414] text-[#141414]" : "text-black/40"
              }`}
            >
              Annual
            </button>
          </div>

          <div className="mt-12 grid gap-px border border-black/10 bg-black/10 lg:grid-cols-3">
            {PRICING.map((tier) => {
              const price = annual ? tier.annualUsd : tier.monthlyUsd;
              const period = annual ? "/year" : "/month";
              const href = annual ? tier.annualUrl : tier.monthlyUrl;
              const featured = tier.popular;
              return (
                <div
                  key={tier.id}
                  className={`flex flex-col p-8 sm:p-10 ${featured ? "bg-[#141414] text-[#f4f1eb]" : "bg-[#f4f1eb] text-[#141414]"}`}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className={`${DISPLAY} text-3xl leading-none`}>{tier.label}</h3>
                    {featured ? (
                      <span className="text-[10px] uppercase tracking-[0.2em] text-white/55">Most popular</span>
                    ) : null}
                  </div>
                  <div className="mt-8 flex flex-wrap items-baseline gap-3">
                    <span className={`${DISPLAY} text-5xl leading-none`}>${price}</span>
                    <span className={`text-sm ${featured ? "text-white/60" : "text-black/50"}`}>USD{period}</span>
                    {annual ? (
                      <span className={`text-[10px] uppercase tracking-[0.16em] ${featured ? "text-white/70" : "text-black/60"}`}>
                        Save ${tier.saveUsd}
                      </span>
                    ) : null}
                  </div>
                  <p className={`mt-6 text-base leading-[1.6] ${featured ? "text-white/70" : "text-black/65"}`}>{tier.for}</p>
                  <ul className="mt-8 flex-1 space-y-3 text-sm leading-relaxed">
                    {tier.includes.map((item) => (
                      <li key={item} className="flex gap-3">
                        <Check className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    asChild
                    className={`mt-10 w-full rounded-none text-[11px] uppercase tracking-[0.2em] hover:translate-y-0 hover:shadow-none ${
                      featured
                        ? "bg-[#f4f1eb] text-[#141414] hover:bg-white"
                        : "bg-[#141414] text-[#f4f1eb] hover:bg-black"
                    }`}
                    size="lg"
                  >
                    <a href={href} target="_blank" rel="noopener noreferrer">
                      Get started
                    </a>
                  </Button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Consistency */}
      <section className="section-padding border-t border-black/10" data-aos="fade-up">
        <div className="container-elegant mx-auto max-w-3xl">
          <h2 className={`${DISPLAY} text-4xl leading-[0.98] sm:text-5xl`}>
            Showing up consistently changes how people perceive you.
          </h2>
          <div className="mt-8 space-y-6 text-base leading-[1.7] text-black/70">
            <p>
              When your content is inconsistent, the people who could be your next clients or collaborators cannot get a read on you. They land on your profile, see sporadic posts, and quietly move on. They do not reach out because your presence does not signal that you are operating at a level they want to engage with.
            </p>
            <p>
              Consistency is not about posting more. It is about removing the gap between how serious you are about your business and how serious your content presence looks. When those two things finally match, the right people start noticing, and they stop hesitating.
            </p>
            <p>Cadence is the tool that closes that gap. It handles the scheduling so you can stay focused on the work.</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding border-t border-black/10" data-aos="fade-up">
        <div className="container-elegant mx-auto max-w-3xl">
          <h2 className={`${DISPLAY} text-center text-5xl leading-none`}>FAQ</h2>
          <dl className="mt-12 border-t border-black/10">
            {FAQ_ITEMS.map((item, i) => {
              const open = faqOpen === i;
              return (
                <div key={item.q} className="border-b border-black/10">
                  <dt>
                    <button
                      type="button"
                      className={`${DISPLAY} flex w-full items-center justify-between gap-6 py-6 text-left text-2xl leading-none text-[#141414]`}
                      onClick={() => setFaqOpen(open ? null : i)}
                      aria-expanded={open}
                    >
                      {item.q}
                      <span className="text-lg text-black/35">{open ? "−" : "+"}</span>
                    </button>
                  </dt>
                  {open ? (
                    <dd className="pb-6 text-base leading-[1.7] text-black/70">
                      {item.a}
                    </dd>
                  ) : null}
                </div>
              );
            })}
          </dl>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-padding bg-[#141414] text-[#f4f1eb]" data-aos="fade-up">
        <div className="container-elegant mx-auto max-w-3xl text-center">
          <h2 className={`${DISPLAY} text-4xl leading-[0.98] sm:text-6xl`}>Your brand presence should work as hard as you do.</h2>
          <p className="mt-6 text-base leading-[1.7] text-white/70">
            Cadence gives you the platform to make that happen. One dashboard, 13 platforms, and a team that actually cares about the level your brand shows up at.
          </p>
          <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
            <Button asChild variant="outline" className="rounded-none border-white/40 text-[11px] uppercase tracking-[0.16em] text-[#f4f1eb] hover:translate-y-0 hover:border-[#f4f1eb] hover:bg-[#f4f1eb] hover:text-[#141414] hover:shadow-none">
              <a href={CADENCE_STRIPE.entrepreneur.monthly} target="_blank" rel="noopener noreferrer">
                Entrepreneur, $29
              </a>
            </Button>
            <Button asChild variant="outline" className="rounded-none border-white/40 text-[11px] uppercase tracking-[0.16em] text-[#f4f1eb] hover:translate-y-0 hover:border-[#f4f1eb] hover:bg-[#f4f1eb] hover:text-[#141414] hover:shadow-none">
              <a href={CADENCE_STRIPE.founder.monthly} target="_blank" rel="noopener noreferrer">
                Founder, $45
              </a>
            </Button>
            <Button asChild variant="outline" className="rounded-none border-white/40 text-[11px] uppercase tracking-[0.16em] text-[#f4f1eb] hover:translate-y-0 hover:border-[#f4f1eb] hover:bg-[#f4f1eb] hover:text-[#141414] hover:shadow-none">
              <a href={CADENCE_STRIPE.promoter.monthly} target="_blank" rel="noopener noreferrer">
                Promoter, $99
              </a>
            </Button>
          </div>
          <p className="mt-8 text-sm text-white/50">
            Prefer to pay annually and save? Select your plan and choose annual billing at checkout.
          </p>
          <p className="mt-4 text-sm text-white/70">
            Already have an account?{" "}
            <a href={CADENCE_APP.login} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
              Log in
            </a>
          </p>
        </div>
      </section>

      <div className="border-t border-black/10 py-8 text-center text-[11px] uppercase tracking-[0.22em] text-black/45">
        <Link href="/" className="hover:text-black">
          West Rose Media
        </Link>
      </div>
    </div>
  );
}
