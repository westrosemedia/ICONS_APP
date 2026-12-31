import type { Metadata } from "next";
import { defaultShareImage } from "@/lib/defaultShare";
import { GUARANTEE_TERMS } from "@/data/guaranteeTerms";

const title = "The 1 Million Club Guarantee | West Rose Media";
const description =
  "One reel that hits a million, or a million views in one week. You're there in six months, or we keep making your reels for free until you are.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guarantee/terms" },
  openGraph: {
    title,
    description,
    url: "https://westrosemedia.com/guarantee/terms",
    images: [defaultShareImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [defaultShareImage.url],
  },
};

type Block =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] };

function blocksFromCopy(copy: string): Block[] {
  const blocks: Block[] = [];
  let list: string[] = [];

  function flushList() {
    if (list.length === 0) return;
    blocks.push({ type: "list", items: list });
    list = [];
  }

  for (const raw of copy.split("\n")) {
    const line = raw.trimEnd();
    if (line.trim() === "") {
      flushList();
      continue;
    }
    if (line.startsWith("- ")) {
      list.push(line.slice(2));
      continue;
    }
    flushList();
    if (/^\d+\. /.test(line)) {
      blocks.push({ type: "heading", text: line });
    } else {
      blocks.push({ type: "paragraph", text: line });
    }
  }
  flushList();
  return blocks;
}

export default function GuaranteeTermsPage() {
  const blocks = blocksFromCopy(GUARANTEE_TERMS);

  return (
    <div className="bg-[#020405] text-[#CCCCCE]">
      <section className="px-5 py-16 sm:px-8 lg:px-14">
        <div className="mx-auto w-full max-w-[760px]">
          {blocks.map((block, index) => {
            if (block.type === "heading") {
              return (
                <h2
                  key={index}
                  className="mt-14 font-[family-name:var(--theme-font-display)] text-[clamp(1.75rem,3.8vw,40px)] font-medium leading-[1.05] tracking-[-0.03em] text-[#F4F4F4] first:mt-0"
                >
                  {block.text}
                </h2>
              );
            }
            if (block.type === "list") {
              return (
                <ul key={index} className="mt-6 flex flex-col gap-3">
                  {block.items.map((item) => (
                    <li
                      key={item}
                      className="border-t border-[var(--accent-orange)] pt-3 text-[18px] font-light leading-[1.6] text-[#CCCCCE] md:text-[20px]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              );
            }
            return (
              <p
                key={index}
                className="mt-6 text-[18px] font-light leading-[1.6] text-[#CCCCCE] md:text-[20px]"
              >
                {block.text}
              </p>
            );
          })}
        </div>
      </section>
    </div>
  );
}
