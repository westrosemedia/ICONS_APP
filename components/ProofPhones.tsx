"use client";

import { useEffect, useRef, useState } from "react";

type Shot = { src: string; alt: string };

function Phone({ src, alt }: Shot) {
  return (
    <div className="w-fit max-w-[88vw] rounded-[1.7rem] border-[8px] border-[#2c2c2c] bg-[#111111] p-1.5 md:max-w-[28vw]">
      <img
        src={src}
        alt={alt}
        draggable={false}
        className="block h-auto max-h-[58vh] w-auto max-w-full rounded-[1.15rem]"
      />
    </div>
  );
}

export default function ProofPhones({ shots }: { shots: Shot[] }) {
  const [index, setIndex] = useState(0);
  const [perPage, setPerPage] = useState(1);
  const startX = useRef(0);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    const apply = () => setPerPage(media.matches ? Math.min(3, shots.length) : 1);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, [shots.length]);

  const maxIndex = Math.max(0, shots.length - perPage);
  const start = Math.min(index, maxIndex);
  const visible = shots.slice(start, start + perPage);

  function move(delta: number) {
    setIndex((current) => Math.min(maxIndex, Math.max(0, current + delta)));
  }

  return (
    <div className="mt-8">
      <div
        className="touch-pan-y"
        onTouchStart={(event) => {
          startX.current = event.changedTouches[0]?.clientX ?? 0;
        }}
        onTouchEnd={(event) => {
          const end = event.changedTouches[0]?.clientX ?? startX.current;
          const delta = end - startX.current;
          if (delta <= -36) move(1);
          if (delta >= 36) move(-1);
        }}
      >
        <div className="flex items-end justify-center gap-4 px-2 md:gap-10">
          {visible.map((shot) => (
            <Phone key={shot.src} src={shot.src} alt={shot.alt} />
          ))}
        </div>
      </div>
      <div className="mt-5 flex items-center justify-center gap-4">
        <button
          type="button"
          className="px-3 py-2 text-[12px] uppercase tracking-[0.18em] text-[#CCCCCE] disabled:opacity-30"
          onClick={() => move(-1)}
          disabled={start === 0}
          aria-label="Previous screenshots"
        >
          Prev
        </button>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {shots.map((item, itemIndex) => (
            <button
              key={item.src}
              type="button"
              aria-label={`Screenshot ${itemIndex + 1}`}
              aria-current={itemIndex >= start && itemIndex < start + perPage ? "true" : undefined}
              className={`h-2 w-2 rounded-full ${itemIndex >= start && itemIndex < start + perPage ? "bg-[#F4F4F4]" : "bg-[#CCCCCE]/40"}`}
              onClick={() => setIndex(Math.min(itemIndex, maxIndex))}
            />
          ))}
        </div>
        <button
          type="button"
          className="px-3 py-2 text-[12px] uppercase tracking-[0.18em] text-[#CCCCCE] disabled:opacity-30"
          onClick={() => move(1)}
          disabled={start >= maxIndex}
          aria-label="Next screenshots"
        >
          Next
        </button>
      </div>
    </div>
  );
}
