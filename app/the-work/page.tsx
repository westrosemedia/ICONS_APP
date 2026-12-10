import type { Metadata } from "next";
import { defaultShareImage } from "@/lib/defaultShare";
import TheWorkShowcase from "@/components/the-work/TheWorkShowcase";
import { workClients } from "@/lib/theWork";

const title = "The Work | Viral Reels and Brand Photography | West Rose Media";
const description =
  "Viral reels and brand photography for women founders across Canada and the US, including event planners, podcasters, designers and activists.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/the-work" },
  openGraph: {
    title,
    description,
    url: "https://westrosemedia.com/the-work",
    images: [defaultShareImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [defaultShareImage.url],
  },
};

const gallery = {
  "@context": "https://schema.org",
  "@type": "ImageGallery",
  name: "The work",
  url: "https://westrosemedia.com/the-work",
  associatedMedia: workClients.map((client) => ({
    "@type": "ImageObject",
    name: client.name,
    ...(client.photos[0]
      ? { contentUrl: `https://westrosemedia.com${client.photos[0].src}` }
      : {}),
  })),
};

export default function TheWorkPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(gallery) }} />
      <TheWorkShowcase />
    </>
  );
}
