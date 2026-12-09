import { homePageFaqItems } from "@/data/homePageFaq";
import InViewVideo from "@/components/InViewVideo";
import ProgramCards from "@/components/ProgramCards";
import SiteImage from "@/components/SiteImage";

const BOOK_URL = "https://westrosemedia.sproutstudio.com/book/64f0d4124d2469.52916980";
const LEAD_URL = "https://westrosemedia.sproutstudio.com/lead/sprout6aa1d6124e8a56.13706570";

const column = "mx-auto w-full max-w-[720px] px-6 text-left";
const sectionPad = "py-20 md:py-28";
const eyebrow = "mb-4 text-[11px] font-medium uppercase tracking-[0.28em] text-[#CCCCCE]";
const heading =
  "font-[family-name:var(--font-wrm-display)] text-[clamp(2.4rem,5vw,3.5rem)] leading-[1.05] tracking-[-0.03em] text-[#F4F4F4]";
const body = "mt-6 space-y-6 text-lg leading-[1.75] text-[#CCCCCE]";

const solidButton =
  "inline-flex items-center justify-center bg-[#F4F4F4] px-7 py-3.5 text-center text-[11px] font-medium uppercase tracking-[0.22em] text-[#020405] hover:bg-[#CCCCCE]";
const lineButton =
  "inline-flex items-center justify-center border border-[#F4F4F4] bg-transparent px-7 py-3.5 text-center text-[11px] font-medium uppercase tracking-[0.22em] text-[#F4F4F4] hover:bg-[#F4F4F4] hover:text-[#020405]";
const textLink = "text-[11px] font-medium uppercase tracking-[0.18em] text-[#F4F4F4] underline underline-offset-4";

const proof = [
  { number: "2.7M", caption: "views in the last 30 days across the accounts we run" },
  { number: "86k", caption: "followers across our own Instagram and TikTok" },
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
    label: "FOUR MONTHS",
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
  {
    name: "Jackie",
    src: "/homepage/jackie-reel.mp4",
    poster: "/homepage/jackie-reel-poster.webp",
    alt: "Jackie reel",
    video: true,
  },
  {
    name: "Jen",
    src: "/homepage/jen-hangar-reel.mp4",
    poster: "/homepage/jen-hangar-poster.webp",
    alt: "Jen event reel",
    video: true,
  },
  { name: "Erin", src: "/hot-and-viral/erin-after.webp", alt: "Erin brand content" },
  {
    name: "Monique",
    src: "/homepage/monique-reel.mp4",
    poster: "/homepage/monique-reel-poster.webp",
    alt: "Monique reel",
    video: true,
  },
  { name: "Cammy", src: "/hot-and-viral/cammy-reel-157k.webp", alt: "Cammy reel" },
  { name: "Jackie", src: "/agency/_VWR6644.webp", alt: "Jackie event photograph" },
  { name: "Cammy", src: "/hot-and-viral/cammy-reel-68k.webp", alt: "Cammy reel" },
];

const testimonials = [
  { src: "/homepage/testimonials/01.webp", alt: "Client testimonial screenshot" },
  { src: "/homepage/testimonials/02.webp", alt: "Client testimonial screenshot" },
  { src: "/proof/blewup.webp", alt: "Client message that a reel blew up" },
  { src: "/homepage/testimonials/03.webp", alt: "Client testimonial screenshot" },
  { src: "/homepage/testimonials/04.webp", alt: "Client testimonial screenshot" },
  { src: "/homepage/testimonials/05.webp", alt: "Client testimonial screenshot" },
  { src: "/proof/editing.webp", alt: "Client voice note about editing" },
  { src: "/homepage/testimonials/06.webp", alt: "Client testimonial screenshot" },
  { src: "/homepage/testimonials/07.webp", alt: "Client testimonial screenshot" },
  { src: "/homepage/testimonials/08.webp", alt: "Client testimonial screenshot" },
  { src: "/homepage/testimonials/09.webp", alt: "Client testimonial screenshot" },
];

export default function HomePageClient() {
  return (
    <div className="bg-[#020405] text-[#CCCCCE]">
      <section className="relative min-h-[100svh] bg-[#020405]">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src="/homepage/hero.mp4"
          poster="/homepage/hero-poster.webp"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
        <div className="relative z-10 flex min-h-[100svh] items-end bg-gradient-to-t from-[#020405] via-[#020405]/35 to-transparent">
          <div className="w-full max-w-xl px-6 py-16 text-left sm:px-10 lg:px-16">
            <h1 className="font-[family-name:var(--font-wrm-display)] text-[clamp(3.2rem,7vw,5.4rem)] leading-[0.95] tracking-[-0.03em] text-[#F4F4F4]">
              The art of being impossible to ignore.
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-[#F4F4F4]">
              We build you and your brand the social capital that opens doors, with luxury content and strategy.
            </p>
            <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row">
              <a href="/apply" className={solidButton}>
                Apply for ICON
              </a>
              <a href={BOOK_URL} className={lineButton} target="_blank" rel="noopener noreferrer">
                Book 1:1 Coaching
              </a>
            </div>
            <a href={LEAD_URL} className={`${textLink} mt-6 inline-block`} target="_blank" rel="noopener noreferrer">
              Or start with the free video
            </a>
          </div>
        </div>
      </section>

      <section className={sectionPad}>
        <div className={column}>
          <ul className="grid grid-cols-2 gap-x-8 gap-y-10">
            {proof.map((item) => (
              <li key={item.number}>
                <p className="font-[family-name:var(--font-wrm-display)] text-[clamp(2.6rem,5vw,4rem)] leading-none text-[#F4F4F4]">
                  {item.number}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#CCCCCE]">{item.caption}</p>
              </li>
            ))}
          </ul>
          <img
            src="/proof/shares.webp"
            alt="Client message about shares and saves"
            width={1051}
            height={1024}
            className="mx-auto mt-16 block h-auto w-full max-w-md"
          />
        </div>
      </section>

      <section className={sectionPad}>
        <div className={column}>
          <p className={eyebrow}>Where you are</p>
          <h2 className={heading}>Your business works. Your calendar is the problem.</h2>
          <div className={body}>
            <p>
              You&apos;ve hit the revenue goal, the clients keep coming, and you&apos;re still the one filming reels in the
              car between meetings and writing captions at 11pm after everyone else is asleep. Every week, social media
              takes the hours you meant to spend on the bigger offer, the book, or a Saturday with your phone in your bag.
            </p>
            <p>You built a business that can afford a team. It&apos;s time your content had one.</p>
          </div>
          <SiteImage src="/about/stool.webp" alt="Stephanie Rose seated on a stool" className="mx-auto mt-10 h-auto w-full max-w-md" />
        </div>
      </section>

      <section className={sectionPad}>
        <div className={column}>
          <p className={eyebrow}>What you&apos;ve tried</p>
          <h2 className={heading}>You&apos;ve already tried to fix this.</h2>
          <div className={body}>
            <p>
              You paid a coach who told you to post more, but could NOT tell you what to post to get more views, and more sales. You talked to an agency
              and got content so polished and corporate it could have been anyone&apos;s. You booked a photographer, loved
              the photos, and they&apos;re still sitting in a Dropbox folder. You batched content once on a Sunday, and never did it again.
            </p>
            <p>Each of those fixed one piece. Your content needs all of them working together.</p>
          </div>
        </div>
        <SiteImage
          src="/about/coat.webp"
          alt="Stephanie Rose in a coat outdoors"
          className="mx-auto mt-10 h-auto w-full max-w-md md:max-w-none"
        />
      </section>

      <section className={sectionPad}>
        <div className={column}>
          <p className={eyebrow}>Why it hasn&apos;t worked</p>
          <h2 className={heading}>Content that sells takes a full team.</h2>
          <p className={body}>
            Strategy, photography, video, writing and publishing. Most founders hire one of them and do the other four at
            11pm. West Rose Media does all five under one roof, with one strategist reading your numbers every month and
            deciding what we make next.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <SiteImage src="/about/warehouse.webp" alt="Stephanie Rose photographing in a warehouse" className="h-auto w-full" />
            <SiteImage src="/about/road.webp" alt="Stephanie Rose standing on a highway with a briefcase" className="h-auto w-full" />
          </div>
        </div>
      </section>

      <section className={sectionPad}>
        <div className={column}>
          <p className={eyebrow}>The full agency</p>
          <h2 className={heading}>ICON Brand Partnership</h2>
          <div className={body}>
            <p>You get your time back to build the legacy you want, because our team handles your social media.</p>
            <p>
              With ICON, that whole job leaves your plate. Our strategists, photographers, videographers and social
              producers plan it, shoot it, write it, edit it and post it. You show up to your shoot day, approve your
              content, and go back to the work only you can do.
            </p>
            <p>We make content that goes viral, looks sexy, and matches the woman it&apos;s for.</p>
          </div>
          <a href="/apply" className={`${solidButton} mt-8`}>
            Apply for ICON
          </a>
          <SiteImage src="/about/crouch.webp" alt="Stephanie Rose crouching on a briefcase at the roadside" className="mx-auto mt-10 h-auto w-full max-w-md" />
        </div>
      </section>

      <section className={sectionPad}>
        <div className={column}>
          <p className={eyebrow}>You stay in control</p>
          <h2 className={heading}>It sounds like you, because you approve all of it.</h2>
          <p className={body}>
            Every month we sit down together and set the strategy. You see everything planned in a shared content
            calendar. We learn how you talk and write your captions in your voice. Nothing goes live until you say yes.
          </p>
          <SiteImage src="/about/window.webp" alt="Stephanie Rose seated by a window" className="mx-auto mt-10 h-auto w-full max-w-md" />
        </div>
      </section>

      <section className={sectionPad}>
        <div className={column}>
          <p className={eyebrow}>The work</p>
          <h2 className={heading}>Content that looks like the business you run.</h2>
        </div>
        <div className="mt-10 flex gap-4 overflow-x-auto px-6 pb-2 snap-x snap-mandatory">
          {work.map((item) => (
            <figure key={`${item.name}-${item.src}`} className="w-[72vw] max-w-[280px] shrink-0 snap-start">
              <div className="flex aspect-[9/16] items-center justify-center bg-[#111315]">
                {item.video ? (
                  <InViewVideo
                    className="max-h-full max-w-full object-contain"
                    src={item.src}
                    poster={item.poster ?? "/homepage/jen-hangar-poster.webp"}
                    label={item.alt}
                  />
                ) : (
                  <SiteImage src={item.src} alt={item.alt} className="max-h-full max-w-full object-contain" />
                )}
              </div>
              <figcaption className="mt-3 text-[11px] uppercase tracking-[0.22em] text-[#CCCCCE]">{item.name}</figcaption>
            </figure>
          ))}
        </div>
        <div className={`${column} mt-8`}>
          <a href="/the-work" className={textLink}>
            See all the work
          </a>
        </div>
      </section>

      <section className={sectionPad}>
        <div className={column}>
          <p className={eyebrow}>Client results</p>
          <h2 className={heading}>What happens when the content is right.</h2>
          <ul className="mt-10 grid gap-12 md:grid-cols-3">
            {results.map((item) => (
              <li key={item.label}>
                <p className="font-[family-name:var(--font-wrm-display)] text-[clamp(2.4rem,4vw,3.4rem)] leading-none text-[#F4F4F4]">
                  {item.number}
                </p>
                <p className="mt-4 text-[11px] uppercase tracking-[0.22em] text-[#CCCCCE]">{item.label}</p>
                <p className="mt-3 text-base leading-relaxed">{item.story}</p>
              </li>
            ))}
          </ul>
          <img
            src="/bts-gimbal.webp"
            alt="Stephanie Rose filming a client on set"
            width={682}
            height={1024}
            className="mx-auto mt-16 block h-auto w-full max-w-md"
          />
        </div>
      </section>

      <section className={sectionPad}>
        <div className={column}>
          <p className={eyebrow}>In their words</p>
          <h2 className={heading}>The women who stopped doing it alone.</h2>
          <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {testimonials.map((shot) => (
              <li key={shot.src} className="bg-[#111315]">
                {shot.src.startsWith("/proof/") ? (
                  <img src={shot.src} alt={shot.alt} className="block h-auto w-full" />
                ) : (
                  <SiteImage src={shot.src} alt={shot.alt} className="h-auto w-full" />
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={sectionPad}>
        <div className={column}>
          <p className={eyebrow}>How it works</p>
          <h2 className={heading}>Four steps.</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-4">
            {steps.map((step) => (
              <li key={step.num}>
                <p className="font-[family-name:var(--font-wrm-display)] text-3xl text-[#F4F4F4]">{step.num}</p>
                <p className="mt-3 text-[#F4F4F4]">{step.title}</p>
                <p className="mt-2 text-sm leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>
          <a href="/apply" className={`${solidButton} mt-10`}>
            Apply for ICON
          </a>
          <img
            src="/bts-hallway.webp"
            alt="Stephanie Rose photographing a client"
            width={683}
            height={1024}
            className="mx-auto mt-16 block h-auto w-full max-w-md"
          />
        </div>
      </section>

      <section className={sectionPad}>
        <div className={column}>
          <p className={eyebrow}>1:1 Coaching</p>
          <h2 className={heading}>Want the strategy and to run it yourself?</h2>
          <p className={body}>
            Book 1:1 coaching with Stephanie. She looks at your account, tells you exactly what to fix, and builds the
            plan for your next launch with you. Book a single call, or keep her in your corner every month.
          </p>
          <a href={BOOK_URL} className={`${solidButton} mt-8`} target="_blank" rel="noopener noreferrer">
            Book 1:1 Coaching
          </a>
          <SiteImage src="/about/roof-walk.webp" alt="Stephanie Rose walking across a rooftop with a briefcase" className="mx-auto mt-10 h-auto w-full max-w-md" />
        </div>
      </section>

      <section className="border-t border-[#CCCCCE]/15 py-12 md:py-16">
        <div className="mx-auto w-full max-w-5xl px-6">
          <h2 className={heading}>Start now.</h2>
          <div className="mt-8">
            <ProgramCards size="strip" />
          </div>
          <a href="/programs" className="mt-8 inline-block text-[#F4F4F4] underline underline-offset-4">
            See all programs
          </a>
        </div>
      </section>

      <section className={sectionPad}>
        <div className="mx-auto grid w-full max-w-5xl items-start gap-10 px-6 md:grid-cols-2">
          <SiteImage
            src="/about/blazer.webp"
            alt="Stephanie Rose standing against a white wall in a blazer"
            className="h-auto w-full"
          />
          <div className="max-w-[720px] text-left">
            <p className={eyebrow}>Who runs it</p>
            <h2 className={heading}>Stephanie Rose, founder and creative director</h2>
            <div className={body}>
              <p>
                I built West Rose Media while leaving religion, getting divorced, coming out, and raising three kids on
                my own. Ten years and more than 1,000 founders later, I lead the strategy and creative direction for
                every client we take on.
              </p>
              <p>I can look at your account and know right away what to fix. My team makes sure it gets fixed, every single week.</p>
            </div>
            <a href="/about" className={`${textLink} mt-8 inline-block`}>
              Read the full story
            </a>
          </div>
        </div>
      </section>

      <section className={sectionPad}>
        <div className={column}>
          <p className={eyebrow}>Your next step</p>
          <h2 className={heading}>Your business already earned a team.</h2>
          <p className={body}>
            ICON is by application, and Stephanie reviews every one personally. Want to start with strategy? Book a 1:1
            call this week.
          </p>
          <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row">
            <a href="/apply" className={solidButton}>
              Apply for ICON
            </a>
            <a href={BOOK_URL} className={lineButton} target="_blank" rel="noopener noreferrer">
              Book 1:1 Coaching
            </a>
          </div>
        </div>
      </section>

      <section className={sectionPad}>
        <div className={column}>
          <h2 className={heading}>FAQ</h2>
          <div className="mt-10 divide-y divide-[#CCCCCE]/20 border-y border-[#CCCCCE]/20">
            {homePageFaqItems.map((item) => (
              <details key={item.question} className="py-5">
                <summary className="cursor-pointer text-lg text-[#F4F4F4]">{item.question}</summary>
                <p className="mt-4 leading-[1.75]">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
