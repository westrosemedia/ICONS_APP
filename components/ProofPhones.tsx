"use client";

import { useRef, useState } from "react";

type Shot = { src: string; alt: string };

function Phone({ src, alt }: Shot) {
  return (
    <div className="mx-auto w-fit max-w-[92vw] rounded-[1.7rem] border-[8px] border-[#2c2c2c] bg-[#111111] p-1.5">
      <img
        src={src}
        alt={alt}
        draggable={false}
        className="block h-auto max-h-[60vh] w-auto max-w-[calc(92vw-20px)] rounded-[1.15rem]"
      />
    </div>
  );
}

export default function ProofPhones({ shots }: { shots: Shot[] }) {
  const [index, setIndex] = useState(0);
  const startX = useRef(0);
  const shot = shots[index];
  if (!shot) return null;

  return (
    <div className="mt-6">
      <div
        className="touch-pan-y"
        onTouchStart={(event) => {
          startX.current = event.changedTouches[0]?.clientX ?? 0;
        }}
        onTouchEnd={(event) => {
          const end = event.changedTouches[0]?.clientX ?? startX.current;
          const delta = end - startX.current;
          if (delta <= -36) setIndex((current) => Math.min(shots.length - 1, current + 1));
          if (delta >= 36) setIndex((current) => Math.max(0, current - 1));
        }}
      >
        <Phone src={shot.src} alt={shot.alt} />
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2 px-4">
        {shots.map((item, itemIndex) => (
          <button
            key={item.src}
            type="button"
            aria-label={`Screenshot ${itemIndex + 1}`}
            aria-current={itemIndex === index ? "true" : undefined}
            className={`h-2 w-2 rounded-full ${itemIndex === index ? "bg-[#F4F4F4]" : "bg-[#CCCCCE]/40"}`}
            onClick={() => setIndex(itemIndex)}
          />
        ))}
      </div>
    </div>
  );
}
