"use client";

import { useEffect, useRef, useState } from "react";
import { workClients, type WorkClient, type WorkPhoto } from "@/lib/theWork";

type Filter = "all" | "reels" | "photos";

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "reels", label: "Reels" },
  { id: "photos", label: "Photos" },
];

function NearVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const node = video.current;
        if (!node) return;
        if (entry.isIntersecting) {
          if (!node.getAttribute("src")) {
            node.preload = "metadata";
            node.src = src;
          }
          node.play().catch(() => undefined);
        } else {
          node.pause();
        }
      },
      { rootMargin: "200px", threshold: 0.35 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [src]);

  return (
    <div ref={box} className="flex h-[min(70vh,760px)] w-[78vw] max-w-[420px] shrink-0 items-center justify-center bg-[#020405]">
      <video
        ref={video}
        className="h-full w-full object-contain"
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
      />
    </div>
  );
}

function Lightbox({
  photos,
  index,
  onClose,
  onChange,
}: {
  photos: WorkPhoto[];
  index: number;
  onClose: () => void;
  onChange: (index: number) => void;
}) {
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onChange((index + 1) % photos.length);
      if (event.key === "ArrowLeft") onChange((index - 1 + photos.length) % photos.length);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, onChange, onClose, photos.length]);

  const photo = photos[index];
  if (!photo) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#020405]/95 p-4" role="dialog">
      <button type="button" className="absolute inset-0" aria-label="Close" onClick={onClose} />
      <img src={photo.src} alt={photo.alt} className="relative z-10 max-h-[90vh] max-w-[92vw] object-contain" />
      {photos.length > 1 ? (
        <>
          <button
            type="button"
            className="absolute left-3 top-1/2 z-10 -translate-y-1/2 px-3 py-6 text-3xl text-[#F4F4F4]"
            aria-label="Previous"
            onClick={() => onChange((index - 1 + photos.length) % photos.length)}
          >
            ‹
          </button>
          <button
            type="button"
            className="absolute right-3 top-1/2 z-10 -translate-y-1/2 px-3 py-6 text-3xl text-[#F4F4F4]"
            aria-label="Next"
            onClick={() => onChange((index + 1) % photos.length)}
          >
            ›
          </button>
        </>
      ) : null}
    </div>
  );
}

function ClientBlock({
  client,
  filter,
  onOpen,
}: {
  client: WorkClient;
  filter: Filter;
  onOpen: (photos: WorkPhoto[], index: number) => void;
}) {
  const items: Array<{ key: string; video?: WorkClient["videos"][number]; photo?: WorkPhoto; photoIndex?: number }> = [];
  if (filter !== "photos") {
    client.videos.forEach((video, index) => {
      items.push({ key: video.src, video });
      const photo = filter === "all" ? client.photos[index] : undefined;
      if (photo) items.push({ key: photo.src, photo, photoIndex: index });
    });
  }
  const photoStart = filter === "all" ? client.videos.length : 0;
  if (filter !== "reels") {
    client.photos.slice(photoStart).forEach((photo, offset) => {
      items.push({ key: photo.src, photo, photoIndex: photoStart + offset });
    });
  }

  return (
    <section className="flex min-h-[80vh] flex-col justify-center border-t border-[#CCCCCE]/15 py-[120px]">
      <div className="mx-auto w-full max-w-[680px] px-6 text-center">
        <h2 className="font-[family-name:var(--theme-font-display)] text-[length:var(--theme-headline)] leading-none tracking-[-0.015em] text-[#F4F4F4]">
          {client.name}
        </h2>
        {client.instagram.length > 0 ? (
          <p className="mt-4 text-[20px] font-light leading-[1.6] text-[#CCCCCE]">
            {client.instagram.map((account, index) => (
              <span key={account.handle}>
                {index > 0 ? " and " : null}
                <a href={account.href} className="underline underline-offset-4" target="_blank" rel="noopener noreferrer">
                  {account.handle}
                </a>
              </span>
            ))}
          </p>
        ) : null}
        <p className="mt-6 text-[20px] font-light leading-[1.6] text-[#CCCCCE]">{client.result}</p>
      </div>
      {items.length > 0 ? (
        <div className="mt-12 flex w-full items-stretch overflow-x-auto">
          {items.map((item) =>
            item.video ? (
              <NearVideo key={item.key} src={item.video.src} poster={item.video.poster} label={item.video.label} />
            ) : item.photo ? (
              <button
                key={item.key}
                type="button"
                className="flex h-[min(70vh,760px)] w-[78vw] max-w-[420px] shrink-0 items-center justify-center bg-[#020405]"
                onClick={() => onOpen(client.photos, item.photoIndex ?? 0)}
              >
                <img src={item.photo.src} alt={item.photo.alt} className="h-full w-full object-contain" />
              </button>
            ) : null,
          )}
        </div>
      ) : null}
    </section>
  );
}

export default function TheWorkShowcase() {
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<{ photos: WorkPhoto[]; index: number } | null>(null);

  return (
    <div className="bg-[#020405] text-[#CCCCCE]">
      <header className="flex min-h-[80vh] items-center px-6 py-[120px]">
        <h1 className="mx-auto font-[family-name:var(--theme-font-display)] text-[length:var(--theme-headline)] leading-none tracking-[-0.015em] text-[#F4F4F4]">
          The work.
        </h1>
      </header>
      <div className="sticky top-[72px] z-40 border-y border-[#CCCCCE]/15 bg-[#020405]">
        <div className="mx-auto flex w-full max-w-[1440px] gap-6 px-6 py-3 lg:px-14">
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={filter === item.id}
              className={`text-sm ${filter === item.id ? "text-[#F4F4F4]" : "text-[#CCCCCE]"}`}
              onClick={() => setFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      {workClients.map((client) => (
        <ClientBlock
          key={client.name}
          client={client}
          filter={filter}
          onOpen={(photos, index) => setOpen({ photos, index })}
        />
      ))}
      <section className="flex min-h-[80vh] items-center border-t border-[#CCCCCE]/15 px-6 py-[120px]">
        <div className="mx-auto w-full max-w-[680px] text-center">
          <h2 className="font-[family-name:var(--theme-font-display)] text-[length:var(--theme-headline)] leading-none tracking-[-0.015em] text-[#F4F4F4]">
            Your turn.
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="/apply"
              className="inline-flex bg-[#F4F4F4] px-7 py-3.5 text-sm text-[#020405]"
            >
              Apply for ICON
            </a>
            <a
              href="/contact"
              className="inline-flex border border-[#F4F4F4] px-7 py-3.5 text-sm text-[#F4F4F4]"
            >
              Book a shoot
            </a>
          </div>
        </div>
      </section>
      {open ? (
        <Lightbox
          photos={open.photos}
          index={open.index}
          onClose={() => setOpen(null)}
          onChange={(index) => setOpen({ photos: open.photos, index })}
        />
      ) : null}
    </div>
  );
}
