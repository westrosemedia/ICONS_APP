import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { defaultShareImage } from "@/lib/defaultShare";
import GuaranteeLeadForm from "@/components/million-club/GuaranteeLeadForm";
import {
  GUARANTEE_HERO,
  GUARANTEE_PORTRAITS,
  GUARANTEE_PROOF,
} from "@/lib/millionClub";
import { pillClass } from "@/lib/theme";

const title = "One million views. Guaranteed. | West Rose Media";
const description =
  "One Instagram Reel or TikTok video that reaches 1 million views. Or 1 million combined views across Instagram and TikTok in seven days.";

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

function ApplyJump() {
  return (
    <p className="mt-8">
      <a href="#application" className={pillClass}>
        Apply for the Guarantee
      </a>
    </p>
  );
}

function ApplyForm() {
  return (
    <div id="application" className="mt-8 scroll-mt-36">
      <GuaranteeLeadForm />
    </div>
  );
}

function GuaranteePortrait({
  src,
  width,
  height,
  children,
}: {
  src: string;
  width: number;
  height: number;
  children: ReactNode;
}) {
  return (
    <section className="bg-[#020405] px-5 py-16 sm:px-8 lg:px-14">
      <img
        src={src}
        alt=""
        width={width}
        height={height}
        className="mx-auto block h-auto w-full max-w-[683px]"
      />
      <div className="mx-auto mt-10 w-full max-w-[760px] text-center">{children}</div>
    </section>
  );
}

function ProofSplit({
  src,
  width,
  height,
  photo = "left",
  panel = "dark",
  children,
}: {
  src: string;
  width: number;
  height: number;
  photo?: "left" | "right";
  panel?: "dark" | "light";
  children: ReactNode;
}) {
  const light = panel === "light";
  return (
    <section className="grid w-full grid-cols-1 overflow-visible md:grid-cols-2">
      <div
        className={`flex items-center justify-center overflow-visible bg-[#0b0d10] px-4 py-6 md:px-8 md:py-10 ${
          photo === "right" ? "md:order-2" : ""
        }`}
      >
        <img
          src={src}
          alt=""
          width={width}
          height={height}
          className="block h-auto w-full max-w-full object-contain object-center"
        />
      </div>
      <div
        className={`flex items-center px-6 py-16 md:px-16 md:py-20 ${
          light ? "on-light bg-white text-[#141414]" : "bg-[#020405] text-[#CCCCCE]"
        }`}
      >
        <div className="mx-auto w-full max-w-[680px] text-center">{children}</div>
      </div>
    </section>
  );
}

const bodyDark = "mt-6 max-w-[720px] text-[18px] font-light leading-[1.6] text-[#CCCCCE] md:text-[20px]";
const bodyLight = "mt-6 max-w-[720px] text-[18px] font-light leading-[1.6] text-[#141414] md:text-[20px]";
const h2Dark =
  "font-[family-name:var(--theme-font-display)] text-[length:var(--theme-h2)] font-medium leading-none tracking-[-0.03em] text-[#F4F4F4]";
const h2Light =
  "font-[family-name:var(--theme-font-display)] text-[length:var(--theme-h2)] font-medium leading-none tracking-[-0.03em] !text-[#141414]";
const h3Dark =
  "mt-10 font-[family-name:var(--theme-font-display)] text-[clamp(1.5rem,3.2vw,36px)] font-medium leading-[1.1] tracking-[-0.03em] text-[#F4F4F4]";

export default function GuaranteePage() {
  return (
    <div className="bg-[#020405] text-[#CCCCCE]">
      <section className="px-5 pb-20 pt-16 sm:px-8 lg:px-14">
        <div className="mx-auto w-full max-w-[1100px]">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
            <div className="relative mx-auto w-full max-w-[683px] shrink-0 lg:order-2 lg:mx-0 lg:w-[340px]">
              <h1 className="mb-6 font-[family-name:var(--theme-font-display)] text-[clamp(2.4rem,8vw,4.5rem)] font-medium leading-none tracking-[-0.03em] text-[#F4F4F4] lg:hidden">
                One million views. Guaranteed.
              </h1>
              <img
                src={GUARANTEE_HERO.src}
                alt=""
                width={GUARANTEE_HERO.width}
                height={GUARANTEE_HERO.height}
                className="block h-auto w-full"
              />
            </div>
            <div className="min-w-0 flex-1 lg:order-1">
              <h1 className="hidden font-[family-name:var(--theme-font-display)] text-[length:var(--theme-headline)] font-medium leading-none tracking-[-0.03em] text-[#F4F4F4] lg:block">
                One million views. Guaranteed.
              </h1>
              <p className="max-w-[680px] text-[20px] font-light leading-[1.6] text-[#CCCCCE] md:text-[22px] lg:mt-8">
                You've spent years becoming exceptional at what you do. Give us six months to make you impossible to ignore.
              </p>
              <p className="mt-8 max-w-[680px] text-[20px] font-medium leading-[1.6] text-[#F4F4F4] md:text-[22px]">
                One Instagram Reel or TikTok video that reaches 1 million views. Or 1 million combined views across Instagram and TikTok in seven days.
              </p>
              <p className="mt-6 max-w-[680px] text-[20px] font-medium leading-[1.6] text-[#E56B45] md:text-[22px]">
                No one else in the industry is offering this. No one ever.
              </p>
              <p className={bodyDark}>We have six months to make it happen.</p>
              <p className={bodyDark}>
                If we don't hit the target, West Rose Media keeps creating your Reels at no additional service fee until we do, provided you meet the guarantee terms.
              </p>
              <p className={bodyDark}>
                You show up. We find your story, film your content, write your hooks, edit your videos, publish your posts and manage the strategy.
              </p>
              <p className={bodyDark}>Your vision stays alive without you chasing it.</p>
            </div>
          </div>
          <ApplyJump />
          <p className="mt-6 max-w-[720px] text-[16px] font-light italic leading-[1.6] text-[#CCCCCE]">
            Six-month partnership. $5,000 CAD/month plus GST. Full guarantee terms and eligibility requirements apply.
          </p>
        </div>
      </section>

      <GuaranteePortrait
        src={GUARANTEE_PORTRAITS[0].src}
        width={GUARANTEE_PORTRAITS[0].width}
        height={GUARANTEE_PORTRAITS[0].height}
      >
        <h2 className="font-[family-name:var(--theme-font-display)] text-[length:var(--theme-h2)] font-medium leading-none tracking-[-0.03em] text-[#F4F4F4]">
          You're brilliant at what you do. So why does nobody know your name?
        </h2>
        <p className="mx-auto mt-6 max-w-[720px] text-[18px] font-light leading-[1.6] text-[#F4F4F4] md:text-[20px]">
          You have the clients. The expertise. The results.
        </p>
      </GuaranteePortrait>

      <section className="on-light bg-white px-5 py-20 text-[#141414] sm:px-8 lg:px-14">
        <div className="mx-auto w-full max-w-[980px]">
          <p className={bodyLight}>People pay you good money, love working with you and tell their friends about you.</p>
          <p className={bodyLight}>But your Instagram Reels are getting 212 views.</p>
          <p className={bodyLight}>
            You've tried the trending audio, the content calendars, the social media tips and the endless advice about posting consistently.
          </p>
          <p className={bodyLight}>
            You've spent evenings filming videos you don't even like. You've watched business owners with half your experience build massive audiences while you're still trying to figure out what the hell Instagram wants.
          </p>
          <p className={bodyLight}>
            And you're starting to wonder how much more successful your business could be if people actually knew you existed.
          </p>
        </div>
      </section>

      <GuaranteePortrait
        src={GUARANTEE_PORTRAITS[1].src}
        width={GUARANTEE_PORTRAITS[1].width}
        height={GUARANTEE_PORTRAITS[1].height}
      >
        <p className="mx-auto max-w-[760px] font-[family-name:var(--theme-font-display)] text-[clamp(1.8rem,4vw,48px)] font-medium leading-[1.05] tracking-[-0.03em] text-[#F4F4F4]">
          Imagine a million views on the story you've been sitting on for years.
        </p>
      </GuaranteePortrait>

      <section className="on-light bg-white px-5 py-20 text-[#141414] sm:px-8 lg:px-14">
        <div className="mx-auto w-full max-w-[980px]">
          <p className={bodyLight}>
            Imagine potential clients recognizing your face before you introduce yourself. Imagine your content reaching people in cities you've never visited. Imagine opening your Instagram to find thousands of people discovering your business while you're doing the work you actually love.
          </p>
          <p className={bodyLight}>That's what we're building.</p>
          <p className={bodyLight}>
            West Rose Media is a full-service social media agency specializing in personal branding, viral Reels, content strategy and done-for-you social media management.
          </p>
          <p className={bodyLight}>
            We take established businesses with extraordinary stories and help them become impossible to overlook.
          </p>

          <h2 className={`${h2Light} mt-16`}>
            I built this agency because I was sick of paying people who couldn't tell me what to say.
          </h2>
          <p className={bodyLight}>I once paid a marketing coach $20,000.</p>
          <p className={bodyLight}>Her advice? Post more. Talk more. Show up more.</p>
          <p className={bodyLight}>Wonderful. About what?</p>
          <p className={bodyLight}>She couldn't tell me.</p>
          <p className={bodyLight}>Then, in June 2026, Instagram deleted my account.</p>
          <p className={bodyLight}>Seven years of building my story, gone while I was driving to a client shoot.</p>
          <p className={bodyLight}>I cried the entire drive there. I did the shoot. I cried all the way home.</p>
          <p className={bodyLight}>And that night, I started again.</p>
          <p className={bodyLight}>This time, I told the truth.</p>
          <p className={bodyLight}>
            About getting married young. About leaving my marriage. About coming out as a lesbian. About rebuilding my life and business after losing almost everything familiar to me.
          </p>
          <p className={bodyLight}>I stopped watering down the parts of my story that made me different.</p>
          <p className={bodyLight}>
            Within six months, I'd rebuilt my Instagram to 50,000 followers. My TikTok content had generated 5 million views in 2026.
          </p>
          <p className={bodyLight}>
            And somewhere along the way, I realized that the same approach I'd used to build my own audience could help other women stop being the best-kept secrets in their industries.
          </p>
          <p className={bodyLight}>Now, that's what we do at West Rose Media.</p>
          <p className={bodyLight}>We find the story people remember and build an entire social media strategy around it.</p>
        </div>
      </section>

      <GuaranteePortrait
        src={GUARANTEE_PORTRAITS[2].src}
        width={GUARANTEE_PORTRAITS[2].width}
        height={GUARANTEE_PORTRAITS[2].height}
      >
        <p className="font-[family-name:var(--theme-font-display)] text-[clamp(2rem,4.5vw,56px)] font-medium leading-none tracking-[-0.03em] text-[#F4F4F4]">
          Stephanie Rose
        </p>
        <p className="mt-4 text-[16px] font-light leading-[1.6] text-[#F4F4F4] md:text-[18px]">
          Founder and Creative Director, West Rose Media
        </p>
      </GuaranteePortrait>

      <section className="px-5 py-20 sm:px-8 lg:px-14">
        <div className="mx-auto w-full max-w-[980px]">
          <h2 className={h2Dark}>Cammy went from 200 views to 1.5 million on one Reel.</h2>
          <p className={bodyDark}>Cammy had been posting for six months.</p>
          <p className={bodyDark}>
            Most of her content was getting around 200 views. She had expertise and a message worth hearing, but her Instagram content wasn't reaching the women who needed it.
          </p>
          <p className={bodyDark}>She came to me for private coaching, and we worked on her messaging.</p>
          <p className={bodyDark}>
            Two months later, one Reel reached <strong className="font-medium text-[#F4F4F4]">1.5 million views.</strong>
          </p>
          <p className={bodyDark}>Now she's No. 2 in the West Rose Media 1 Million Club.</p>
          <p className={bodyDark}>And we're saving the next number for someone who's ready to go bigger.</p>
          <p className="mt-6 max-w-[720px] text-[16px] font-light italic leading-[1.6] text-[#CCCCCE]">
            Cammy's result came from 1:1 coaching. Individual results vary.
          </p>
        </div>
      </section>

      <ProofSplit src={GUARANTEE_PROOF[0].src} width={GUARANTEE_PROOF[0].width} height={GUARANTEE_PROOF[0].height} photo="left" panel="light">
        <h2 className={h2Light}>An Instagram growth agency willing to put its own work on the line.</h2>
        <p className={bodyLight}>Most social media management agencies promise content.</p>
        <p className={bodyLight}>They'll deliver 12 posts, four Reels and a monthly report telling you what happened.</p>
        <p className={bodyLight}>Whether those posts reach 50 people or 500,000, the invoice looks exactly the same.</p>
      </ProofSplit>

      <ProofSplit src={GUARANTEE_PROOF[1].src} width={GUARANTEE_PROOF[1].width} height={GUARANTEE_PROOF[1].height} photo="right" panel="light">
        <p className={bodyLight}>We're doing something different.</p>
        <p className={bodyLight}>We're committing to a measurable visibility goal.</p>
        <p className="mt-8 max-w-[720px] text-[20px] font-medium leading-[1.6] text-[#141414] md:text-[22px]">
          One million views. Six months.
        </p>
        <p className={bodyLight}>
          And if we haven't achieved it by then, we continue creating your Reels without additional service fees until the agreed target is met, as long as you continue meeting your obligations.
        </p>
      </ProofSplit>

      <ProofSplit src={GUARANTEE_PROOF[2].src} width={GUARANTEE_PROOF[2].width} height={GUARANTEE_PROOF[2].height} photo="left" panel="light">
        <p className={bodyLight}>
          We're willing to put our time behind the promise because we've built an entire process around finding stories, testing hooks, creating content and learning from real audience behaviour.
        </p>
        <p className={bodyLight}>That's also why we don't take every application.</p>
        <p className={bodyLight}>
          The right clients already have something valuable to sell. They're willing to be seen, willing to participate and ready to let us lead their content.
        </p>
        <p className={bodyLight}>We're looking for businesses with something worth making famous.</p>
      </ProofSplit>

      <ProofSplit src={GUARANTEE_PROOF[3].src} width={GUARANTEE_PROOF[3].width} height={GUARANTEE_PROOF[3].height} photo="right" panel="dark">
        <h2 className={h2Dark}>Your entire social media content strategy, handled.</h2>
        <h3 className={h3Dark}>1. We find the story everyone else missed.</h3>
        <p className={bodyDark}>Before we pick up a camera, we get to know you.</p>
        <p className={bodyDark}>
          Your business. Your clients. Your expertise. Your history. The things you believe that other people in your industry are too afraid to say.
        </p>
        <p className={bodyDark}>We ask the questions that bring out the stories people will remember, share and talk about.</p>
        <p className={bodyDark}>Then we turn those stories into a personal branding strategy built to attract the right audience.</p>
      </ProofSplit>

      <ProofSplit src={GUARANTEE_PROOF[4].src} width={GUARANTEE_PROOF[4].width} height={GUARANTEE_PROOF[4].height} photo="left" panel="dark">
        <h3 className={h3Dark}>2. We create the content.</h3>
        <p className={bodyDark}>Professional brand photography and video are part of your partnership.</p>
        <p className={bodyDark}>We'll either film together every other month or plan one full-day content shoot each quarter.</p>
        <p className={bodyDark}>
          We develop your concepts, write your hooks and direct your shoots so you know what to say, how to say it and why it matters.
        </p>
        <p className={bodyDark}>You walk into your shoot knowing exactly what we're creating.</p>
        <p className={bodyDark}>You leave with professional content ready to become weeks of social media posts.</p>
      </ProofSplit>

      <ProofSplit src={GUARANTEE_PROOF[5].src} width={GUARANTEE_PROOF[5].width} height={GUARANTEE_PROOF[5].height} photo="right" panel="dark">
        <h3 className={h3Dark}>3. We take over your social media.</h3>
        <p className={bodyDark}>Five posts per week, published across Instagram, TikTok and Facebook.</p>
        <p className={bodyDark}>
          Our team handles your social media content strategy, copywriting, video editing, captions, publishing and ongoing content management.
        </p>
        <p className={bodyDark}>You won't be spending Sunday nights trying to invent another Reel idea.</p>
        <p className={bodyDark}>You won't be editing videos between client meetings.</p>
        <p className={bodyDark}>You get to run your business while we build the audience around it.</p>
      </ProofSplit>

      <ProofSplit src={GUARANTEE_PROOF[6].src} width={GUARANTEE_PROOF[6].width} height={GUARANTEE_PROOF[6].height} photo="left" panel="dark">
        <h3 className={h3Dark}>4. We test, study and improve.</h3>
        <p className={bodyDark}>We track how your content performs.</p>
        <p className={bodyDark}>
          Which Instagram hooks stop people scrolling? Which stories bring new followers? Which videos get shared? Which topics attract the people most likely to become your clients?
        </p>
        <p className={bodyDark}>We use those answers to create your next round of content.</p>
        <p className={bodyDark}>New hooks. Stronger stories. Better angles.</p>
        <p className={bodyDark}>We keep building towards the million-view target.</p>
      </ProofSplit>

      <ProofSplit src={GUARANTEE_PROOF[7].src} width={GUARANTEE_PROOF[7].width} height={GUARANTEE_PROOF[7].height} photo="right" panel="dark">
        <h3 className={h3Dark}>5. We turn attention towards your business.</h3>
        <p className={bodyDark}>A million views can introduce an enormous audience to your brand.</p>
        <p className={bodyDark}>But attention alone doesn't pay the bills.</p>
        <p className={bodyDark}>
          We make sure your social media content clearly communicates who you help, what you offer and how people can work with you.
        </p>
        <p className={bodyDark}>Because we want more than a viral moment.</p>
        <p className={bodyDark}>We want your business to benefit from being seen.</p>
        <p className="mt-6 max-w-[720px] text-[16px] font-light italic leading-[1.6] text-[#CCCCCE]">
          The guarantee covers qualifying organic views, not revenue, followers or sales.
        </p>
      </ProofSplit>

      <ProofSplit src={GUARANTEE_PROOF[8].src} width={GUARANTEE_PROOF[8].width} height={GUARANTEE_PROOF[8].height} photo="left" panel="light">
        <h2 className={h2Light}>We do the heavy lifting. You have to be willing to be seen.</h2>
        <p className={bodyLight}>This is a partnership, and we take it seriously.</p>
        <p className={bodyLight}>To qualify for the 1 Million Views Guarantee, you'll need to:</p>
        <ul className="mt-6 flex max-w-[720px] flex-col gap-4 text-left">
          <li className="text-[18px] font-light leading-[1.6] text-[#141414] md:text-[20px]">
            <strong className="font-medium">Give us creative control.</strong> We lead your content strategy, choose what gets published and manage the agreed social media feeds.
          </li>
          <li className="text-[18px] font-light leading-[1.6] text-[#141414] md:text-[20px]">
            <strong className="font-medium">Show up for your shoots.</strong> We need you on camera, prepared and willing to participate.
          </li>
          <li className="text-[18px] font-light leading-[1.6] text-[#141414] md:text-[20px]">
            <strong className="font-medium">Stay active in your stories.</strong> We manage your feed content, and you continue showing up, building relationships and selling your offers.
          </li>
          <li className="text-[18px] font-light leading-[1.6] text-[#141414] md:text-[20px]">
            <strong className="font-medium">Keep the content strategy consistent.</strong> No unapproved contests, collaboration Reels or additional feed posts during the guarantee period.
          </li>
          <li className="text-[18px] font-light leading-[1.6] text-[#141414] md:text-[20px]">
            <strong className="font-medium">Be willing to tell your story.</strong> The real one. The parts that make you interesting, credible, memorable and human.
          </li>
        </ul>
        <p className={bodyLight}>We will never ask you to manufacture drama or share something you're uncomfortable disclosing.</p>
        <p className={bodyLight}>
          But we will challenge you to stop hiding the very things that make your brand worth paying attention to.
        </p>
        <p className={bodyLight}>If reading this makes you feel relieved, we're probably going to get along beautifully.</p>
      </ProofSplit>

      <ProofSplit src={GUARANTEE_PROOF[9].src} width={GUARANTEE_PROOF[9].width} height={GUARANTEE_PROOF[9].height} photo="right" panel="light">
        <h2 className={h2Light}>Who the 1 Million Views Guarantee is for</h2>
        <p className={bodyLight}>
          This partnership is designed for established entrepreneurs, founders, coaches, consultants and service-based business owners who already have something valuable to sell.
        </p>
        <p className={bodyLight}>You're a strong candidate if:</p>
        <ul className="mt-6 flex max-w-[720px] flex-col gap-4 text-left">
          <li className="text-[18px] font-light leading-[1.6] text-[#141414] md:text-[20px]">
            Your business is established, and clients already love what you offer.
          </li>
          <li className="text-[18px] font-light leading-[1.6] text-[#141414] md:text-[20px]">
            You want more people to discover your expertise and personal brand.
          </li>
          <li className="text-[18px] font-light leading-[1.6] text-[#141414] md:text-[20px]">
            You're ready to invest in professional social media management.
          </li>
          <li className="text-[18px] font-light leading-[1.6] text-[#141414] md:text-[20px]">
            You have a story, perspective or body of work worth sharing.
          </li>
          <li className="text-[18px] font-light leading-[1.6] text-[#141414] md:text-[20px]">
            You want a team handling your content instead of building every post yourself.
          </li>
          <li className="text-[18px] font-light leading-[1.6] text-[#141414] md:text-[20px]">
            You're willing to show up on camera and participate in your own visibility.
          </li>
        </ul>
        <p className={bodyLight}>You don't have to be comfortable on camera yet.</p>
        <p className={bodyLight}>You don't need an existing viral Reel or a massive following.</p>
        <p className={bodyLight}>You do need to be ready for more people to know your name.</p>
      </ProofSplit>

      <section className="px-5 py-20 sm:px-8 lg:px-14">
        <div className="mx-auto w-full max-w-[980px]">
          <h2 className={h2Dark}>The investment in becoming impossible to overlook.</h2>
          <p className="mt-8 text-[22px] font-medium leading-[1.4] text-[#F4F4F4] md:text-[26px]">$5,000 CAD/month + GST</p>
          <p className="mt-3 text-[20px] font-medium leading-[1.4] text-[#F4F4F4] md:text-[22px]">
            Six-month partnership | $30,000 CAD + GST total
          </p>
          <p className={bodyDark}>Your partnership includes:</p>
          <ul className="mt-6 flex max-w-[720px] flex-col gap-4">
            {[
              "Full social media and personal branding strategy",
              "Professional content shoots every other month or one full-day shoot per quarter",
              "Creative direction and on-camera coaching",
              "Viral Reel concept development and hook writing",
              "Professional short-form video editing",
              "Five posts per week across Instagram, TikTok and Facebook",
              "Social media copywriting, captions and publishing",
              "Ongoing content performance review and strategy adjustments",
              "Our 1 Million Views Guarantee, subject to the full terms",
            ].map((item) => (
              <li key={item} className="border-t border-[#E56B45] pt-4 text-[18px] font-light leading-[1.6] text-[#CCCCCE] md:text-[20px]">
                {item}
              </li>
            ))}
          </ul>
          <p className={bodyDark}>
            Professional content shoots are included, along with our travel to Calgary, Banff, Vancouver and Toronto.
          </p>
          <p className={bodyDark}>We can also travel to other locations, with travel expenses billed separately.</p>
          <ApplyJump />
        </div>
      </section>

      <section className="on-light bg-white px-5 py-20 text-[#141414] sm:px-8 lg:px-14">
        <div className="mx-auto w-full max-w-[980px]">
          <h2 className={h2Light}>Frequently asked questions</h2>
          <div className="mt-10 divide-y divide-[#141414]/15 border-y border-[#141414]/15">
            <details className="group py-5">
              <summary className="cursor-pointer list-none font-[family-name:var(--theme-font-display)] text-[clamp(1.4rem,3vw,32px)] font-medium leading-[1.15] tracking-[-0.03em] text-[#141414] [&::-webkit-details-marker]:hidden">
                <span className="flex items-start justify-between gap-6">
                  What exactly counts as one million views?
                  <span aria-hidden="true" className="text-[#E56B45] group-open:hidden">+</span>
                  <span aria-hidden="true" className="hidden text-[#E56B45] group-open:inline">–</span>
                </span>
              </summary>
              <p className={bodyLight}>
                You qualify when either one organic Instagram Reel or TikTok video reaches 1 million views, or your eligible Instagram and TikTok content generates 1 million combined views within any consecutive seven-day period.
              </p>
              <p className={bodyLight}>We use the view counts shown by the platforms.</p>
              <p className={bodyLight}>Views from paid advertising or boosted posts do not count.</p>
            </details>
            <details className="group py-5">
              <summary className="cursor-pointer list-none font-[family-name:var(--theme-font-display)] text-[clamp(1.4rem,3vw,32px)] font-medium leading-[1.15] tracking-[-0.03em] text-[#141414] [&::-webkit-details-marker]:hidden">
                <span className="flex items-start justify-between gap-6">
                  How long do we have to reach one million views?
                  <span aria-hidden="true" className="text-[#E56B45] group-open:hidden">+</span>
                  <span aria-hidden="true" className="hidden text-[#E56B45] group-open:inline">–</span>
                </span>
              </summary>
              <p className={bodyLight}>Six months, beginning on the day your first eligible Reel goes live.</p>
            </details>
            <details className="group py-5">
              <summary className="cursor-pointer list-none font-[family-name:var(--theme-font-display)] text-[clamp(1.4rem,3vw,32px)] font-medium leading-[1.15] tracking-[-0.03em] text-[#141414] [&::-webkit-details-marker]:hidden">
                <span className="flex items-start justify-between gap-6">
                  What happens if we hit one million views in month two?
                  <span aria-hidden="true" className="text-[#E56B45] group-open:hidden">+</span>
                  <span aria-hidden="true" className="hidden text-[#E56B45] group-open:inline">–</span>
                </span>
              </summary>
              <p className={bodyLight}>We celebrate.</p>
              <p className={bodyLight}>
                Your brand earns its place in the 1 Million Club, and we continue working together through the remainder of your six-month agreement.
              </p>
              <p className={bodyLight}>
                Our focus then turns to building on the attention, strengthening your brand and helping more of the right people understand what your business offers.
              </p>
            </details>
            <details className="group py-5">
              <summary className="cursor-pointer list-none font-[family-name:var(--theme-font-display)] text-[clamp(1.4rem,3vw,32px)] font-medium leading-[1.15] tracking-[-0.03em] text-[#141414] [&::-webkit-details-marker]:hidden">
                <span className="flex items-start justify-between gap-6">
                  What happens if we don't reach the target within six months?
                  <span aria-hidden="true" className="text-[#E56B45] group-open:hidden">+</span>
                  <span aria-hidden="true" className="hidden text-[#E56B45] group-open:inline">–</span>
                </span>
              </summary>
              <p className={bodyLight}>
                Provided you've met your obligations under the agreement, we continue creating your eligible Reels at no additional service fee until the agreed million-view target is reached.
              </p>
              <p className={bodyLight}>The complete terms explain the continued services, responsibilities and conditions.</p>
            </details>
            <details className="group py-5">
              <summary className="cursor-pointer list-none font-[family-name:var(--theme-font-display)] text-[clamp(1.4rem,3vw,32px)] font-medium leading-[1.15] tracking-[-0.03em] text-[#141414] [&::-webkit-details-marker]:hidden">
                <span className="flex items-start justify-between gap-6">
                  Are sales and new followers guaranteed too?
                  <span aria-hidden="true" className="text-[#E56B45] group-open:hidden">+</span>
                  <span aria-hidden="true" className="hidden text-[#E56B45] group-open:inline">–</span>
                </span>
              </summary>
              <p className={bodyLight}>No. The guarantee covers qualifying organic video views.</p>
              <p className={bodyLight}>
                We build content to attract attention to your business and help people understand what you sell. Revenue also depends on your offer, pricing, sales process and other factors.
              </p>
            </details>
            <details className="group py-5">
              <summary className="cursor-pointer list-none font-[family-name:var(--theme-font-display)] text-[clamp(1.4rem,3vw,32px)] font-medium leading-[1.15] tracking-[-0.03em] text-[#141414] [&::-webkit-details-marker]:hidden">
                <span className="flex items-start justify-between gap-6">
                  What if I'm uncomfortable on camera?
                  <span aria-hidden="true" className="text-[#E56B45] group-open:hidden">+</span>
                  <span aria-hidden="true" className="hidden text-[#E56B45] group-open:inline">–</span>
                </span>
              </summary>
              <p className={bodyLight}>That's part of why you hire us.</p>
              <p className={bodyLight}>
                We guide you through your shoots, help you find the words and direct your content so you can show up with confidence.
              </p>
              <p className={bodyLight}>You don't have to become an influencer. You get to become a recognizable authority in your own industry.</p>
            </details>
            <details className="group py-5">
              <summary className="cursor-pointer list-none font-[family-name:var(--theme-font-display)] text-[clamp(1.4rem,3vw,32px)] font-medium leading-[1.15] tracking-[-0.03em] text-[#141414] [&::-webkit-details-marker]:hidden">
                <span className="flex items-start justify-between gap-6">
                  Do you work with businesses outside Calgary?
                  <span aria-hidden="true" className="text-[#E56B45] group-open:hidden">+</span>
                  <span aria-hidden="true" className="hidden text-[#E56B45] group-open:inline">–</span>
                </span>
              </summary>
              <p className={bodyLight}>Yes.</p>
              <p className={bodyLight}>
                West Rose Media works with clients in Calgary, Banff, Vancouver and Toronto, with travel to those locations included in the partnership.
              </p>
              <p className={bodyLight}>We can also travel elsewhere, with additional travel costs.</p>
            </details>
            <details className="group py-5">
              <summary className="cursor-pointer list-none font-[family-name:var(--theme-font-display)] text-[clamp(1.4rem,3vw,32px)] font-medium leading-[1.15] tracking-[-0.03em] text-[#141414] [&::-webkit-details-marker]:hidden">
                <span className="flex items-start justify-between gap-6">
                  Can I cancel before six months?
                  <span aria-hidden="true" className="text-[#E56B45] group-open:hidden">+</span>
                  <span aria-hidden="true" className="hidden text-[#E56B45] group-open:inline">–</span>
                </span>
              </summary>
              <p className={bodyLight}>This is a six-month agreement.</p>
              <p className={bodyLight}>
                If you end your partnership early, the remaining contract balance becomes due and the guarantee ends, subject to the full agreement.
              </p>
            </details>
            <details className="group py-5">
              <summary className="cursor-pointer list-none font-[family-name:var(--theme-font-display)] text-[clamp(1.4rem,3vw,32px)] font-medium leading-[1.15] tracking-[-0.03em] text-[#141414] [&::-webkit-details-marker]:hidden">
                <span className="flex items-start justify-between gap-6">
                  How do I apply?
                  <span aria-hidden="true" className="text-[#E56B45] group-open:hidden">+</span>
                  <span aria-hidden="true" className="hidden text-[#E56B45] group-open:inline">–</span>
                </span>
              </summary>
              <p className={bodyLight}>
                Complete the application and tell us about your business, your current social media presence and what you're working towards.
              </p>
              <p className={bodyLight}>
                We'll review whether your business is a fit for the partnership and explain the next steps.
              </p>
            </details>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 lg:px-14">
        <div className="mx-auto w-full max-w-[980px]">
          <h2 className={h2Dark}>Somebody is going to be No. 3.</h2>
          <p className={bodyDark}>We're building the West Rose Media 1 Million Club with a goal of 1,000 brands.</p>
          <p className={bodyDark}>Cammy already has her place.</p>
          <p className={bodyDark}>And there's a number waiting for the next business ready to be seen on a much bigger scale.</p>
          <p className={bodyDark}>
            Imagine what could happen if the right million views introduced people to the work you've spent years becoming brilliant at.
          </p>
          <p className="mt-8 max-w-[720px] text-[20px] font-medium leading-[1.6] text-[#F4F4F4] md:text-[22px]">
            Your brand should walk into the room before you do.
          </p>
          <p className={bodyDark}>Let's make sure it does.</p>
          <p className="mt-8">
            <Link
              href="/guarantee/terms"
              className="text-[16px] font-light leading-[1.6] text-[#CCCCCE] underline underline-offset-4 hover:text-[#F4F4F4]"
            >
              Read the Full Guarantee Terms
            </Link>
          </p>
          <p className="mt-4">
            <Link
              href="/1-million-club"
              className="text-[16px] font-light leading-[1.6] text-[#CCCCCE] underline underline-offset-4 hover:text-[#F4F4F4]"
            >
              Meet the 1 Million Club
            </Link>
          </p>
          <ApplyForm />
        </div>
      </section>
    </div>
  );
}
