import { homePageFaqItems } from "@/data/homePageFaq";
import HeroVideo from "@/components/HeroVideo";
import InViewVideo from "@/components/InViewVideo";
import ProgramCards from "@/components/ProgramCards";
import ProofPhones from "@/components/ProofPhones";
import { Bleed, Split } from "@/components/editorial/Frames";
import ParallaxBleed from "@/components/editorial/ParallaxBleed";
import { CADENCE_STARTING_MONTHLY_USD } from "@/lib/cadence";
import { programOffers } from "@/lib/programOffers";
import { bodyClass, eyebrowClass, headlineClass, pillClass, statLabelClass, statNumberClass } from "@/lib/theme";

function requireGuaranteeOffer() {
  const offer = programOffers.find((item) => item.href === "/guarantee");
  if (!offer) {
    throw new Error("Guarantee offer is missing from the homepage programs");
  }
  return offer;
}

const guaranteeOffer = requireGuaranteeOffer();

const TICKETS_URL = "https://www.jackiemcdonald.ca/wildly-wealthy-woman-live";
const EVENT_VIDEO = "/wwwl/hero.mp4";

const BOOK_URL = "https://westrosemedia.sproutstudio.com/book/64f0d4124d2469.52916980";
const LEAD_URL = "https://westrosemedia.sproutstudio.com/lead/sprout6aa1d6124e8a56.13706570";

const proof = [
  { number: "4.5M", caption: "views in the last 30 days across the accounts we run" },
  { number: "101k", caption: "followers across our own Instagram and TikTok" },
  { number: "1,000+", caption: "founders photographed" },
  { number: "10 years", caption: "in business" },
];

const results = [
  {
    number: "1.4M",
    label: "CAMMY",
    story: "Six months of posting averaged 200 views. Two months after we fixed her messaging, one reel hit 1.4 million.",
  },
  {
    number: "94,337",
    label: "ERIN",
    story: "Views on a single reel for her tapping business for kids.",
  },
  {
    number: "483.6%",
    label: "Jackie",
    story: "Growth in one client's views from August to November.",
  },
];

const steps = [
  { num: "01", title: "Strategy.", text: "We map your goals, your offers and what your audience needs to see before they buy." },
  { num: "02", title: "Shoot.", text: "We plan the concepts and run your photo and video shoot days." },
  { num: "03", title: "Publish.", text: "We write, edit, schedule and post across Instagram, TikTok, LinkedIn and more." },
  { num: "04", title: "Report.", text: "Every month you see what worked and what we're making next." },
];

const work = [
  { name: "Cammy", src: "/homepage/cammy-insights.webp", alt: "Cammy insights" },
  { name: "Erin", src: "/hot-and-viral/erin-after.webp", alt: "Erin brand content" },
  {
    name: "Studio",
    src: "/homepage/studio-rack-reel.mp4",
    poster: "/homepage/studio-rack-reel-poster.webp",
    alt: "A woman in a long black leather coat beside a clothing rack",
    video: true,
  },
  {
    src: "/homepage/work-reel-empires.webp",
    alt: "Reel insights showing 12,928 views",
    phone: true,
  },
  { src: "/the-work/aditi-vwr2848.webp", alt: "Aditi in a pink blazer at a marble counter" },
  {
    name: "Jen",
    src: "/homepage/jen-hangar-reel.mp4",
    poster: "/homepage/jen-hangar-poster.webp",
    alt: "Jen event reel",
    video: true,
  },
  {
    src: "/homepage/work-reel-jersey.webp",
    alt: "Reel insights showing 401,091 views",
    phone: true,
  },
  { src: "/the-work/aditi-vwr3658.webp", alt: "Aditi in an olive jacket on a sidewalk" },
  {
    name: "Rooftop",
    src: "/homepage/rooftop-reel.mp4",
    poster: "/homepage/rooftop-reel-poster.webp",
    alt: "A woman walking across a rooftop in a black top and wide-leg pants",
    video: true,
  },
  {
    src: "/the-work/aditi-07.mp4",
    poster: "/the-work/aditi-07-poster.webp",
    alt: "Aditi sitting at a bar",
    video: true,
  },
  {
    src: "/homepage/work-reel-pink.webp",
    alt: "Reel insights showing 28,216 views",
    phone: true,
  },
  { src: "/homepage/vwr2961.webp", alt: "A woman in a pale pink floral dress and lace gloves" },
  {
    name: "Monique",
    src: "/homepage/monique-reel.mp4",
    poster: "/homepage/monique-reel-poster.webp",
    alt: "Monique reel",
    video: true,
  },
  {
    src: "/homepage/testimonials/06.webp",
    alt: "Reel insights showing 91,004 views",
    phone: true,
  },
  { src: "/homepage/vwr7385.webp", alt: "A woman in a red top with long braids against a red wall" },
  { name: "Cammy", src: "/hot-and-viral/cammy-reel-157k.webp", alt: "Cammy reel" },
  { src: "/homepage/vwr7441.webp", alt: "A woman in a red top with long braids against a light wall" },
  { name: "Cammy", src: "/hot-and-viral/cammy-reel-68k.webp", alt: "Cammy reel" },
];

const testimonials = [
  { src: "/homepage/testimonials/07.webp", alt: "Client testimonial screenshot" },
  { src: "/homepage/testimonials/08.webp", alt: "Client testimonial screenshot" },
  { src: "/proof/blewup.webp", alt: "Client message that a reel blew up" },
  { src: "/homepage/testimonials/03.webp", alt: "Client testimonial screenshot" },
  { src: "/homepage/testimonials/04.webp", alt: "Client testimonial screenshot" },
  { src: "/homepage/testimonials/05.webp", alt: "Client testimonial screenshot" },
  { src: "/proof/editing.webp", alt: "Client voice note about editing" },
  { src: "/homepage/testimonials/09.webp", alt: "Client testimonial screenshot" },
];

const linkClass =
  "text-[13px] font-normal uppercase tracking-[0.2em] text-[var(--accent-orange)] underline decoration-[var(--accent-orange)] underline-offset-4";

const heroPillClass =
  "is-outline inline-flex items-center justify-center rounded-full border border-[var(--accent-orange)] bg-transparent px-5 py-2 text-center text-[10px] font-normal uppercase tracking-[0.16em] text-[#F4F4F4] hover:text-[var(--accent-orange)]";

export default function HomePageClient() {
  return (
    <div className="bg-[var(--theme-bg)] text-[var(--theme-text)]">
      <section className="relative flex min-h-[100vh] w-full flex-col justify-end overflow-hidden">
        <HeroVideo />
        <div className="pointer-events-none absolute inset-0 z-[1] bg-[var(--theme-overlay)]" />
        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-10 pt-28 text-center">
          <h1 className={headlineClass}>The art of being impossible to ignore.</h1>
          <img src="/brand/monogram-white.svg" alt="" className="mt-8 h-32 w-auto md:mt-10 md:h-44" />
          <p className="mx-auto mt-5 max-w-[680px] text-center text-[13px] font-normal leading-[1.55] tracking-[-0.02em] text-[#F4F4F4] md:text-[14px]">
            We build you and your brand the social capital that opens doors, with luxury content and strategy.
          </p>
          <div className="mt-5 flex flex-col items-center justify-center gap-2 sm:flex-row">
            <a href="/guarantee" className={heroPillClass}>
              Apply for the Guarantee
            </a>
            <a href="/apply" className={heroPillClass}>
              Apply for ICON
            </a>
            <a href="/programs" className={heroPillClass}>
              Explore Programs
            </a>
          </div>
          <a href={LEAD_URL} className="mt-4 inline-block text-[10px] font-normal uppercase tracking-[0.16em] text-[var(--accent-orange)] underline decoration-[var(--accent-orange)] underline-offset-4" target="_blank" rel="noopener noreferrer">
            Or start with the free video
          </a>
        </div>
        <ul className="relative z-10 grid grid-cols-2 gap-x-4 gap-y-6 px-6 pb-8 md:grid-cols-4">
          {proof.map((item) => (
            <li key={item.number} className="text-center">
              <p className="font-[family-name:var(--theme-font-display)] text-[42px] font-medium leading-none tracking-[-0.03em] text-[var(--accent-orange)] md:text-[72px]">{item.number}</p>
              <p className="mt-3 text-[12px] font-normal uppercase tracking-[0.2em] text-[var(--theme-text)] md:text-[20px]">{item.caption}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-[#020405] px-5 py-16 sm:px-8 lg:px-14">
        <div className="mx-auto w-full max-w-[720px]">
          <article className="flex w-full flex-col border border-[#CCCCCE]/20 bg-[#111315] p-8">
            <h2 className="font-[family-name:var(--font-wrm-display)] text-[2rem] leading-none tracking-[-0.03em] text-[#F4F4F4]">
              {guaranteeOffer.name}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#CCCCCE]">{guaranteeOffer.line}</p>
            {guaranteeOffer.price ? (
              <p className="mt-6 font-[family-name:var(--font-wrm-display)] text-2xl tracking-[-0.03em] text-[#F4F4F4]">
                {guaranteeOffer.price}
              </p>
            ) : null}
            <a
              href={guaranteeOffer.href}
              className="mt-6 inline-flex w-fit items-center justify-center bg-[#F4F4F4] px-5 py-3 text-base text-[#4C1114] hover:bg-[#CCCCCE]"
            >
              {guaranteeOffer.button}
            </a>
          </article>
        </div>
      </section>

      <Split
        src="/about/kay-7053.webp"
        alt="Stephanie Rose standing against a white wall"
        position="center 42%"
        photo="right"
      >
        <p className={eyebrowClass}>Where you are</p>
        <h2 className={headlineClass}>Your business works. Your calendar is the problem.</h2>
        <div className={`${bodyClass} mt-6 space-y-6`}>
          <p>
            You&apos;ve hit the revenue goal, the clients keep coming, and you&apos;re still the one filming reels in the
            car between meetings and writing captions at 11pm after everyone else is asleep. Every week, social media
            takes the hours you meant to spend on the bigger offer, the book, or a Saturday with your phone in your bag.
          </p>
          <p>You built a business that can afford a team. It&apos;s time your content had one.</p>
        </div>
      </Split>

      <Bleed src="/about/coat.webp" alt="A camera filming a woman in a studio" position="center 50%">
        <p className={eyebrowClass}>What you&apos;ve tried</p>
        <h2 className={headlineClass}>You&apos;ve already tried to fix this.</h2>
        <div className={`${bodyClass} mt-6 space-y-6 text-[#F4F4F4]`}>
          <p>
            You paid a coach who told you to post more, but could NOT tell you what to post to get more views, and more sales. You talked to an agency
            and got content so polished and corporate it could have been anyone&apos;s. You booked a photographer, loved
            the photos, and they&apos;re still sitting in a Dropbox folder. You batched content once on a Sunday, and never did it again.
          </p>
          <p>Each of those fixed one piece. Your content needs all of them working together.</p>
        </div>
      </Bleed>

      <Split
        src="/about/warehouse.webp"
        alt="Stephanie Rose photographing in a warehouse"
        position="center 42%"
        photo="right"
        hidePhotoOnMobile
      >
        <p className={eyebrowClass}>Why it hasn&apos;t worked</p>
        <h2 className={headlineClass}>Content that sells takes a full team.</h2>
        <p className={`${bodyClass} mt-6`}>
          Strategy, photography, video, writing and publishing. Most founders hire one of them and do the other four at
          11pm. West Rose Media does all five under one roof, with one strategist reading your numbers every month and
          deciding what we make next.
        </p>
      </Split>

      <ParallaxBleed src="/about/icon-chair.webp" alt="Stephanie Rose seated in a black chair" position="32% 70%">
        <p className={eyebrowClass}>The full agency</p>
        <h2 className={headlineClass}>ICON Brand Partnership</h2>
        <div className={`${bodyClass} mt-6 space-y-6 text-[#F4F4F4]`}>
          <p>You get your time back to build the legacy you want, because our team handles your social media.</p>
          <p>
            With ICON, that whole job leaves your plate. Our strategists, photographers, videographers and social
            producers plan it, shoot it, write it, edit it and post it. You show up to your shoot day, approve your
            content, and go back to the work only you can do.
          </p>
          <p>We make content that goes viral, looks sexy, and matches the woman it&apos;s for.</p>
        </div>
        <a href="/apply" className={`${pillClass} mt-8`}>
          Apply for ICON
        </a>
      </ParallaxBleed>

      <Split
        src="/about/stephanie-car.webp"
        alt="Stephanie Rose with a red convertible"
        position="center 48%"
        photo="left"
      >
        <p className={eyebrowClass}>You stay in control</p>
        <h2 className={headlineClass}>It sounds like you, because you approve all of it.</h2>
        <p className={`${bodyClass} mt-6`}>
          Every month we sit down together and set the strategy. You see everything planned in a shared content
          calendar. We learn how you talk and write your captions in your voice. Nothing goes live until you say yes.
        </p>
      </Split>

      <section className="flex w-full flex-col justify-center bg-[var(--theme-bg)] py-16 md:min-h-[80vh] md:py-[120px]">
        <div className="px-6 text-center">
          <p className={eyebrowClass}>The work</p>
          <h2 className={headlineClass}>Content that looks like the business you run.</h2>
        </div>
        <div className="relative mt-8 md:mt-12">
        <div className="flex w-full items-stretch gap-0 overflow-x-auto">
          {work.map((item) => (
            <figure key={item.src} className="w-[78vw] max-w-[420px] shrink-0">
              <div className="flex h-[34vh] max-h-[280px] items-center justify-center bg-[var(--theme-bg)] md:h-[min(70vh,760px)] md:max-h-none">
                {item.phone ? (
                  <div className="w-[min(70vw,340px)] max-h-full rounded-[1.7rem] border-[8px] border-[#2c2c2c] bg-[#111111] p-1.5">
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="block h-auto max-h-[28vh] w-full rounded-[1.15rem] object-contain md:max-h-[min(54vh,520px)]"
                    />
                  </div>
                ) : item.video ? (
                  <InViewVideo
                    className="h-full w-full object-contain"
                    src={item.src}
                    poster={item.poster ?? "/homepage/jen-hangar-poster.webp"}
                    label={item.alt}
                  />
                ) : (
                  <img src={item.src} alt={item.alt} className="h-full w-full object-contain" />
                )}
              </div>
              {item.name ? (
                <figcaption className="px-3 py-3 text-center text-[18px] font-normal uppercase tracking-[-0.02em] text-[#E56B45] md:text-[20px]">
                  {item.name}
                </figcaption>
              ) : null}
            </figure>
          ))}
        </div>
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[var(--theme-bg)] to-transparent md:hidden"
          aria-hidden="true"
        />
        </div>
        <p className="mt-4 flex items-center justify-center gap-2 text-[13px] uppercase tracking-[0.2em] text-[#E56B45] md:hidden">
          Swipe <span aria-hidden="true">→</span>
        </p>
        <div className="mt-6 text-center md:mt-10">
          <a href="/the-work" className={linkClass}>
            See all the work
          </a>
        </div>
      </section>

      <div className="w-full" aria-hidden="true">
        <img
          src="/brand/break-orange-on-maroon.webp"
          alt=""
          className="block h-auto w-full"
        />
      </div>

      <Bleed src="/bts-gimbal.webp" alt="A woman filming with a camera gimbal" position="center 42%">
        <p className={eyebrowClass}>Client results</p>
        <h2 className={headlineClass}>What happens when the content is right.</h2>
        <ul className="mx-auto mt-10 grid max-w-[1100px] gap-12 md:grid-cols-3">
          {results.map((item) => (
            <li key={item.label}>
              <p className={statNumberClass}>{item.number}</p>
              <p className={statLabelClass}>{item.label}</p>
              <p className="mx-auto mt-3 max-w-[280px] text-[20px] font-light leading-[1.6]">{item.story}</p>
            </li>
          ))}
        </ul>
      </Bleed>

      <section className="w-full bg-[var(--theme-bg)] px-4 py-8 md:min-h-[80vh] md:py-[120px]">
        <div className="px-2 text-center">
          <p className={eyebrowClass}>In their words</p>
          <h2 className={headlineClass}>The women who stopped doing it alone.</h2>
        </div>
        <ProofPhones shots={testimonials} />
      </section>

      <ParallaxBleed src="/bts-hallway.webp" alt="Stephanie Rose photographing a client" position="center 40%">
        <p className={eyebrowClass}>How it works</p>
        <h2 className={headlineClass}>Four steps.</h2>
        <ol className="mx-auto mt-10 grid max-w-[1100px] gap-8 md:grid-cols-4">
          {steps.map((step) => (
            <li key={step.num}>
              <p className="font-[family-name:var(--theme-font-display)] text-[72px] leading-none text-[#E56B45]">{step.num}</p>
              <p className="mt-3 text-[#F4F4F4]">{step.title}</p>
              <p className="mt-2 text-[20px] font-light leading-[1.6]">{step.text}</p>
            </li>
          ))}
        </ol>
        <a href="/apply" className={`${pillClass} mt-10`}>
          Apply for ICON
        </a>
      </ParallaxBleed>

      <ParallaxBleed src="/about/roof-walk.webp" alt="Stephanie Rose walking across a rooftop with a briefcase" position="center 62%">
        <p className={eyebrowClass}>1:1 Coaching</p>
        <h2 className={headlineClass}>Want the strategy and to run it yourself?</h2>
        <p className={`${bodyClass} mt-6 text-[#F4F4F4]`}>
          Book 1:1 coaching with Stephanie. She looks at your account, tells you exactly what to fix, and builds the
          plan for your next launch with you. Book a single call, or keep her in your corner every month.
        </p>
        <a href={BOOK_URL} className={`${pillClass} mt-8`} target="_blank" rel="noopener noreferrer">
          Book 1:1 Coaching
        </a>
      </ParallaxBleed>

      <Split src="/about/window.webp" alt="Stephanie Rose seated by a window" position="center 45%" photo="left">
        <h2 className={headlineClass}>Start now.</h2>
        <div className="mt-8 text-left">
          <ProgramCards size="strip" buttonTone="maroon" />
        </div>
        <a href="/programs" className={`${linkClass} mt-8 inline-block`}>
          See all programs
        </a>
      </Split>

      <Bleed video={EVENT_VIDEO} poster="/wwwl/hero-poster.webp">
        <p className={eyebrowClass}>LIVE EVENT</p>
        <p className="font-[family-name:var(--theme-font-display)] text-[clamp(1.5rem,1.1rem+1.4vw,2.75rem)] italic leading-none tracking-[-0.015em] text-[#F4F4F4]">
          Honour the past. Celebrate the present. Inspire the future.
        </p>
        <h2 className={`${headlineClass} mt-6`}>Wildly Wealthy Woman LIVE</h2>
        <p className={`${bodyClass} mt-6 text-[#F4F4F4]`}>March 4 to 6, 2027. Fairmont Banff Springs.</p>
        <p className={`${bodyClass} mt-6 text-[#F4F4F4]`}>
          Three days in Banff with women who build, lead and believe in each other. Bring your mother, your daughter, your sister or your best friend, or come on your own.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href={TICKETS_URL} className={pillClass} target="_blank" rel="noopener noreferrer">
            Get your tickets
          </a>
          <a href="/wwwl" className={pillClass}>
            Learn more
          </a>
        </div>
      </Bleed>

      <Split src="/about/roof-stand.webp" alt="Stephanie Rose on a rooftop" position="center 40%" photo="left">
        <p className={eyebrowClass}>CADENCE BY WEST ROSE MEDIA</p>
        <h2 className={headlineClass}>Run all your social media from one place.</h2>
        <p className={`${bodyClass} mt-6`}>
          Our scheduling app for founders. Plan, post and manage every account from one dashboard, and start in minutes.
        </p>
        <p className="mt-6 text-[20px] font-light tracking-[0.04em] text-[#E56B45]">
          From ${CADENCE_STARTING_MONTHLY_USD}/month
        </p>
        <a href="/cadence" className={`${linkClass} mt-8 inline-block`}>
          Learn more
        </a>
      </Split>

      <Split
        src="/about/blazer.webp"
        alt="Stephanie Rose standing against a white wall in a blazer"
        position="center 32%"
        photo="right"
      >
        <p className={eyebrowClass}>Who runs it</p>
        <h2 className={headlineClass}>Stephanie Rose, founder and creative director</h2>
        <div className={`${bodyClass} mt-6 space-y-6`}>
          <p>
            I built West Rose Media while leaving religion, getting divorced, coming out, and raising three kids on
            my own. Ten years and more than 1,000 founders later, I lead the strategy and creative direction for
            every client we take on.
          </p>
          <p>I can look at your account and know right away what to fix. My team makes sure it gets fixed, every single week.</p>
        </div>
        <a href="/about" className={`${linkClass} mt-8 inline-block`}>
          Read the full story
        </a>
      </Split>

      <div className="w-full" aria-hidden="true">
        <img
          src="/brand/break-maroon-on-orange.webp"
          alt=""
          className="block h-auto w-full"
        />
      </div>

      <section className="flex min-h-[80vh] w-full items-center bg-[#4C1114] px-6 py-[120px] text-white">
        <div className="mx-auto w-full max-w-[680px] text-center">
          <img src="/brand/monogram-white.svg" alt="" className="mx-auto mb-8 h-10 w-auto" />
          <p className={eyebrowClass}>Your next step</p>
          <h2 className={headlineClass}>Your business already earned a team.</h2>
          <p className={`${bodyClass} mt-6 !text-white`}>
            ICON is by application, and Stephanie reviews every one personally. Want to start with strategy? Book a 1:1
            call this week.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="/apply" className={pillClass}>
              Apply for ICON
            </a>
            <a href={BOOK_URL} className={pillClass} target="_blank" rel="noopener noreferrer">
              Book 1:1 Coaching
            </a>
          </div>
        </div>
      </section>

      <section className="flex min-h-[80vh] w-full items-center bg-[var(--theme-bg)] px-6 py-[120px]">
        <div className="mx-auto w-full max-w-[680px]">
          <h2 className={`${headlineClass} text-center`}>FAQ</h2>
          <div className="mt-10 divide-y divide-[#CCCCCE]/20 border-y border-[#CCCCCE]/20">
            {homePageFaqItems.map((item) => (
              <details key={item.question} className="py-5 text-left">
                <summary className="cursor-pointer text-[20px] text-[#F4F4F4]">{item.question}</summary>
                <p className="mt-4 text-[20px] font-light leading-[1.6]">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="relative flex min-h-[70vh] w-full items-center justify-center overflow-hidden">
        <img
          src="/homepage/treaty-7-meadow.jpg"
          alt=""
          width={1024}
          height={682}
          className="absolute inset-0 h-full w-full object-cover object-[center_68%]"
        />
        <div className="absolute inset-0 bg-[#020405]/70" />
        <p className="relative z-10 mx-auto max-w-[680px] px-6 py-20 text-center text-[22px] font-normal leading-[1.6] tracking-[-0.02em] text-[#F4F4F4] md:py-28 md:text-[24px]">
          We acknowledge that we work and play on Treaty 7 territory—the traditional lands, travelling routes, and gathering places of the Siksikaitsitapi (including the Siksika, Kainai, Piikani, and Amskapi Piikani First Nations), the Tsuut&apos;ina First Nation, and the Îyârhe Nakoda (Chiniki, Bearspaw, and Goodstoney First Nations), alongside the Métis Peoples of Alberta. We honour their enduring relationships with these lands and waters and commit to ongoing respect and reconciliation.
        </p>
      </section>
    </div>
  );
}
