import type { ReactNode } from "react";

export function Bleed({
  src,
  alt,
  position = "center center",
  video,
  poster,
  children,
  className = "",
}: {
  src?: string;
  alt?: string;
  position?: string;
  video?: string;
  poster?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`relative flex min-h-[80vh] w-full items-center justify-center overflow-hidden ${className}`}>
      {video ? (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={video}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
      ) : (
        <img
          src={src}
          alt={alt ?? ""}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: position }}
        />
      )}
      <div className="absolute inset-0 bg-[var(--theme-overlay)]" />
      <div className="relative z-10 w-full px-6 py-[120px] text-center">{children}</div>
    </section>
  );
}

export function Split({
  src,
  alt,
  position = "center center",
  photo = "left",
  panel = "dark",
  fit = "cover",
  children,
}: {
  src: string;
  alt: string;
  position?: string;
  photo?: "left" | "right";
  panel?: "dark" | "light";
  fit?: "cover" | "contain";
  children: ReactNode;
}) {
  const light = panel === "light";
  return (
    <section className="grid min-h-[80vh] w-full grid-cols-1 md:grid-cols-2">
      <div className={`relative min-h-[70vh] w-full bg-[#0b0d10] md:min-h-full ${photo === "right" ? "md:order-2" : ""}`}>
        <img
          src={src}
          alt={alt}
          className={`absolute inset-0 h-full w-full ${fit === "contain" ? "object-contain" : "object-cover"}`}
          style={{ objectPosition: position }}
        />
      </div>
      <div
        className={`flex items-center px-6 py-[120px] md:px-16 ${
          light ? "on-light bg-white text-[#141414]" : "bg-[var(--theme-bg)] text-[var(--theme-text)]"
        }`}
      >
        <div className="mx-auto w-full max-w-[680px] text-center">{children}</div>
      </div>
    </section>
  );
}
