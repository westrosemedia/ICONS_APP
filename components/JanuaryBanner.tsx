"use client";

import { useEffect, useRef } from "react";

const CHECKOUT = "https://jackie-mcdonald.mykajabi.com/offers/J8ZFnnFU/checkout";

export default function JanuaryBanner() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const apply = () => {
      document.documentElement.style.setProperty("--site-banner-h", `${el.offsetHeight}px`);
    };
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(el);
    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty("--site-banner-h");
    };
  }, []);

  return (
    <div ref={ref} className="fixed inset-x-0 top-0 z-[60] bg-[#E56B45] text-[#020405]">
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-center gap-3 px-4 py-2">
        <p className="text-center text-[12px] font-normal leading-snug tracking-[-0.01em] text-[#020405] md:text-[13px]">
          Spend 21 days making better content with me in January.
        </p>
        <a
          href={CHECKOUT}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 border border-[#020405] px-3 py-1 text-[11px] font-normal uppercase tracking-[0.16em] text-[#020405]"
        >
          Join
        </a>
      </div>
    </div>
  );
}
