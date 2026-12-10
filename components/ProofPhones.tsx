"use client";

import { useEffect, useRef, useState } from "react";

type Shot = { src: string; alt: string };

function Phone({ src, alt }: Shot) {
  return (
    <div className="mx-auto w-fit max-w-full rounded-[1.7rem] border-[8px] border-[#2c2c2c] bg-[#111111] p-1.5">
      <img
        src={src}
        alt={alt}
        draggable={false}
        className="pointer-events-none block h-auto max-h-[62vh] w-auto max-w-full rounded-[1.15rem]"
      />
    </div>
  );
}

export default function ProofPhones({ shots }: { shots: Shot[] }) {
  const scroller = useRef<HTMLDivElement>(null);
  const drag = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    scrollLeft: number;
    axis: "x" | "y" | null;
  } | null>(null);
  const [index, setIndex] = useState(0);

  function cards() {
    return [...(scroller.current?.querySelectorAll<HTMLElement>("[data-proof-card]") ?? [])];
  }

  function nearestIndex() {
    const el = scroller.current;
    if (!el) return 0;
    const center = el.scrollLeft + el.clientWidth / 2;
    let best = 0;
    let bestDist = Number.POSITIVE_INFINITY;
    cards().forEach((card, cardIndex) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const dist = Math.abs(cardCenter - center);
      if (dist < bestDist) {
        best = cardIndex;
        bestDist = dist;
      }
    });
    return best;
  }

  function scrollToIndex(next: number) {
    const card = cards()[next];
    card?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const sync = () => setIndex(nearestIndex());
    el.addEventListener("scroll", sync, { passive: true });
    sync();
    return () => el.removeEventListener("scroll", sync);
  }, [shots.length]);

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const el = event.currentTarget;
    drag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      scrollLeft: el.scrollLeft,
      axis: null,
    };
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const state = drag.current;
    const el = event.currentTarget;
    if (!state || state.pointerId !== event.pointerId) return;
    const dx = event.clientX - state.startX;
    const dy = event.clientY - state.startY;
    if (!state.axis) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      state.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      if (state.axis === "y") {
        drag.current = null;
        return;
      }
      el.setPointerCapture(event.pointerId);
      el.style.scrollSnapType = "none";
    }
    el.scrollLeft = state.scrollLeft - dx;
  }

  function endDrag(event: React.PointerEvent<HTMLDivElement>) {
    const el = event.currentTarget;
    if (drag.current?.pointerId !== event.pointerId) return;
    drag.current = null;
    el.style.scrollSnapType = "";
    if (el.hasPointerCapture(event.pointerId)) el.releasePointerCapture(event.pointerId);
  }

  return (
    <div className="mt-8">
      <div
        ref={scroller}
        className="flex cursor-grab snap-x snap-mandatory items-end gap-4 overflow-x-auto px-[max(0.75rem,calc(50%-min(42vw,210px)))] pb-1 [scrollbar-width:none] active:cursor-grabbing [&::-webkit-scrollbar]:hidden"
        style={{ touchAction: "pan-y", overscrollBehaviorX: "contain" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {shots.map((shot) => (
          <div key={shot.src} data-proof-card className="w-[min(84vw,420px)] shrink-0 snap-center">
            <Phone src={shot.src} alt={shot.alt} />
          </div>
        ))}
      </div>
      <div className="mt-5 flex items-center justify-center gap-4">
        <button
          type="button"
          className="px-3 py-2 text-[12px] uppercase tracking-[0.18em] text-[#CCCCCE] disabled:opacity-30"
          onClick={() => scrollToIndex(index - 1)}
          disabled={index === 0}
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
              aria-current={itemIndex === index ? "true" : undefined}
              className={`h-2 w-2 rounded-full ${itemIndex === index ? "bg-[#F4F4F4]" : "bg-[#CCCCCE]/40"}`}
              onClick={() => scrollToIndex(itemIndex)}
            />
          ))}
        </div>
        <button
          type="button"
          className="px-3 py-2 text-[12px] uppercase tracking-[0.18em] text-[#CCCCCE] disabled:opacity-30"
          onClick={() => scrollToIndex(index + 1)}
          disabled={index >= shots.length - 1}
          aria-label="Next screenshots"
        >
          Next
        </button>
      </div>
    </div>
  );
}
