import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Work | West Rose Media",
  description: "Photographs from West Rose Media.",
  alternates: { canonical: "/the-work" },
};

const photos = [
  { src: "/agency/_VWR0367.jpg", alt: "Jen, event planner" },
  { src: "/agency/_VWR0418.jpg", alt: "Jen, event planner" },
  { src: "/agency/_VWR0426.jpg", alt: "Jen, event planner" },
  { src: "/agency/_VWR5828.jpg", alt: "Event photograph" },
  { src: "/agency/_VWR5907.jpg", alt: "Jen, event planner" },
  { src: "/agency/_VWR6646.jpg", alt: "Jackie event" },
  { src: "/agency/_VWR8910.jpg", alt: "Jackie event" },
];

export default function TheWorkPage() {
  return (
    <div className="bg-[#020405] text-[#F4F4F4]">
      <h1 className="sr-only">The work</h1>
      <section className="mx-auto grid max-w-[1440px] gap-3 px-3 py-3 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((photo) => (
          <figure key={photo.src} className="bg-[#111315]">
            <img src={photo.src} alt={photo.alt} className="h-auto w-full" />
          </figure>
        ))}
      </section>
    </div>
  );
}
