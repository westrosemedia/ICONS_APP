"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function ParallaxBleed({
  src,
  alt,
  position = "center center",
  children,
}: {
  src: string;
  alt: string;
  position?: string;
  children: ReactNode;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const img = imgRef.current;
    if (!section || !img) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const travel = window.innerHeight + rect.height;
      const passed = window.innerHeight - rect.top;
      const progress = travel > 0 ? passed / travel : 0.5;
      const shift = (0.5 - progress) * rect.height * 0.22;
      img.style.transform = `translate3d(0, ${shift}px, 0)`;
    };
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[80vh] w-full items-center justify-center overflow-hidden"
    >
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className="absolute left-0 top-[-18%] h-[136%] w-full max-w-none object-cover will-change-transform"
        style={{ objectPosition: position }}
      />
      <div className="absolute inset-0 bg-[var(--theme-overlay)]" />
      <div className="relative z-10 w-full px-6 py-[120px] text-center">{children}</div>
    </section>
  );
}
