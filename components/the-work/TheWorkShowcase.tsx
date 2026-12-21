"use client";

import { useEffect, useRef, useState } from "react";
import { otherWork, workClients, type WorkClient, type WorkPhoto, type WorkVideo } from "@/lib/theWork";

type Filter = "all" | "reels" | "photos";

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "reels", label: "Reels" },
  { id: "photos", label: "Photos" },
];

function NearVideo({
  src,
  poster,
  label,
  tile = false,
}: {
  src: string;
  poster: string;
  label: string;
  tile?: boolean;
}) {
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
    <div
      ref={box}
      className={
        tile
          ? "h-[28vh] w-full bg-[#020405]"
          : "flex h-[min(70vh,760px)] w-[78vw] max-w-[420px] shrink-0 items-center justify-center bg-[#020405]"
      }
    >
      <video
        ref={video}
        className={tile ? "h-full w-full object-cover" : "h-full w-full object-contain"}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        controls={false}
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

type WorkItem = { key: string; video?: WorkVideo; photo?: WorkPhoto; photoIndex?: number };

function buildItems(videos: WorkVideo[], photos: WorkPhoto[], filter: Filter): WorkItem[] {
  const items: WorkItem[] = [];
  if (filter !== "photos") {
    videos.forEach((video, index) => {
      items.push({ key: video.src, video });
      const photo = filter === "all" ? photos[index] : undefined;
      if (photo) items.push({ key: photo.src, photo, photoIndex: index });
    });
  }
  const photoStart = filter === "all" ? videos.length : 0;
  if (filter !== "reels") {
    photos.slice(photoStart).forEach((photo, offset) => {
      items.push({ key: photo.src, photo, photoIndex: photoStart + offset });
    });
  }
  return items;
}

function WorkMedia({
  items,
  photos,
  onOpen,
}: {
  items: WorkItem[];
  photos: WorkPhoto[];
  onOpen: (photos: WorkPhoto[], index: number) => void;
}) {
  if (items.length === 0) return null;

  return (
    <>
      <div className="mt-12 hidden w-full items-stretch overflow-x-auto md:flex">
        {items.map((item) =>
          item.video ? (
            <NearVideo key={item.key} src={item.video.src} poster={item.video.poster} label={item.video.label} />
          ) : item.photo ? (
            <button
              key={item.key}
              type="button"
              className="flex h-[min(70vh,760px)] w-[78vw] max-w-[420px] shrink-0 items-center justify-center bg-[#020405]"
              onClick={() => onOpen(photos, item.photoIndex ?? 0)}
            >
              <img src={item.photo.src} alt={item.photo.alt} className="h-full w-full object-contain" />
            </button>
          ) : null,
        )}
      </div>
      <div className="mt-8 grid grid-cols-2 gap-1.5 px-2 md:hidden">
        {items.map((item) =>
          item.video ? (
            <NearVideo key={item.key} tile src={item.video.src} poster={item.video.poster} label={item.video.label} />
          ) : item.photo ? (
            <button
              key={item.key}
              type="button"
              className="h-[28vh] w-full min-w-0 bg-[#020405]"
              onClick={() => onOpen(photos, item.photoIndex ?? 0)}
            >
              <img src={item.photo.src} alt={item.photo.alt} className="h-full w-full object-cover" />
            </button>
          ) : null,
        )}
      </div>
    </>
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
  const items = buildItems(client.videos, client.photos, filter);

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
      <WorkMedia items={items} photos={client.photos} onOpen={onOpen} />
    </section>
  );
}

function OtherWork({
  filter,
  onOpen,
}: {
  filter: Filter;
  onOpen: (photos: WorkPhoto[], index: number) => void;
}) {
  const items = buildItems(otherWork.videos, otherWork.photos, filter);

  return (
    <section className="flex min-h-[80vh] flex-col justify-center overflow-x-hidden border-t border-[#CCCCCE]/15 py-[120px]">
      <div className="mx-auto w-full max-w-[680px] px-6 text-center">
        <h2 className="font-[family-name:var(--theme-font-display)] text-[length:var(--theme-headline)] leading-none tracking-[-0.015em] text-[#F4F4F4]">
          Other clients and projects.
        </h2>
      </div>
      <WorkMedia items={items} photos={otherWork.photos} onOpen={onOpen} />
    </section>
  );
}

export default function TheWorkShowcase() {
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<{ photos: WorkPhoto[]; index: number } | null>(null);

  return (
    <div className="bg-[#020405] text-[#CCCCCE]">
      <header className="flex flex-col items-center px-6 pb-8 pt-8 text-center md:pb-10 md:pt-12">
        <img src="/brand/monogram-white.svg" alt="" className="h-8 w-auto" />
        <h1 className="mt-5 font-[family-name:var(--theme-font-display)] text-[length:var(--theme-headline)] leading-none tracking-[-0.015em] text-[#F4F4F4]">
          The work.
        </h1>
      </header>
      <div className="sticky top-[calc(72px+var(--site-banner-h,40px))] z-40 border-y border-[#CCCCCE]/15 bg-[#020405]">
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
      <OtherWork filter={filter} onOpen={(photos, index) => setOpen({ photos, index })} />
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
              href="https://westrosemedia.sproutstudio.com/bookings"
              target="_blank"
              rel="noopener noreferrer"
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
