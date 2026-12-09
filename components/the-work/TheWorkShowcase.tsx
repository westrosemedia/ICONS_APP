"use client";

import { useEffect, useRef, useState } from "react";
import { workClients, type WorkClient, type WorkPhoto } from "@/lib/theWork";

type Filter = "all" | "reels" | "photos";

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "reels", label: "Reels" },
  { id: "photos", label: "Photos" },
];

function Reel({ src, poster, label }: { src: string; poster: string; label: string }) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const inView = useRef(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView.current = entry.isIntersecting;
        if (!entry.isIntersecting) video.current?.pause();
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  function arm() {
    const el = video.current;
    if (!el || !inView.current || el.getAttribute("src")) return;
    el.preload = "none";
    el.src = src;
  }

  return (
    <div ref={box} className="aspect-[9/16] w-[78vw] max-w-[280px] shrink-0 snap-start bg-[#111315] md:w-auto md:max-w-none">
      <video
        ref={video}
        className="h-full w-full object-contain"
        poster={poster}
        controls
        playsInline
        preload="none"
        aria-label={label}
        onPointerDown={arm}
      />
    </div>
  );
}

function PhotoGrid({ client, onOpen }: { client: WorkClient; onOpen: (index: number) => void }) {
  const photos = client.photos.length > 0 ? client.photos : [null];
  return (
    <ul className="grid grid-cols-3 gap-1 md:grid-cols-6">
      {photos.map((photo, index) => (
        <li key={photo?.src ?? `${client.name}-photo-slot`} className="aspect-square bg-[#111315]">
          {photo ? (
            <button type="button" className="h-full w-full" onClick={() => onOpen(index)}>
              <img src={photo.src} alt={photo.alt} className="h-full w-full object-contain" />
            </button>
          ) : null}
        </li>
      ))}
    </ul>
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
  const showVideos = filter !== "photos";
  const showPhotos = filter !== "reels";
  const videos = client.videos.length > 0 ? client.videos : [null];

  return (
    <section className="border-t border-[#CCCCCE]/15 py-16">
      <div className="mx-auto w-full max-w-[1440px] px-6 lg:px-14">
        <h2 className="font-[family-name:var(--font-wrm-display)] text-[clamp(2.6rem,6vw,4.5rem)] leading-none tracking-[-0.03em] text-[#F4F4F4]">
          {client.name}
        </h2>
        {client.instagram.length > 0 ? (
          <p className="mt-4 text-sm text-[#CCCCCE]">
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
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#CCCCCE]">{client.result}</p>
      </div>
      {showVideos ? (
        <div className="mx-auto mt-8 w-full max-w-[1440px] px-6 lg:px-14">
          <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto md:grid md:grid-cols-3 md:overflow-visible">
            {videos.map((item) =>
              item ? (
                <Reel key={item.src} src={item.src} poster={item.poster} label={item.label} />
              ) : (
                <div
                  key={`${client.name}-video-slot`}
                  className="aspect-[9/16] w-[78vw] max-w-[280px] shrink-0 bg-[#111315] md:w-auto md:max-w-none"
                  aria-hidden="true"
                />
              ),
            )}
          </div>
        </div>
      ) : null}
      {showPhotos ? (
        <div className="mx-auto mt-3 w-full max-w-[1440px] px-6 lg:px-14">
          <PhotoGrid client={client} onOpen={(index) => onOpen(client.photos, index)} />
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
      <header className="mx-auto w-full max-w-[1440px] px-6 pb-8 pt-16 lg:px-14">
        <h1 className="font-[family-name:var(--font-wrm-display)] text-[clamp(3.4rem,8vw,6.5rem)] leading-none tracking-[-0.03em] text-[#F4F4F4]">
          The work.
        </h1>
      </header>
      <div className="sticky top-[60px] z-40 border-y border-[#CCCCCE]/15 bg-[#020405] xl:top-[77px]">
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
      <section className="border-t border-[#CCCCCE]/15 py-20">
        <div className="mx-auto w-full max-w-[1440px] px-6 lg:px-14">
          <h2 className="font-[family-name:var(--font-wrm-display)] text-[clamp(2.6rem,6vw,4.5rem)] leading-none tracking-[-0.03em] text-[#F4F4F4]">
            Your turn.
          </h2>
          <div className="mt-8 flex flex-wrap gap-3">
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
