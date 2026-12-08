import Image from "next/image";
import type { Metadata } from "next";
import {
  FOUNDER_NAME,
  FOUNDER_ONE_LINE,
  HEADSHOT_DOWNLOAD_PATH,
  HEADSHOT_URL,
  MEDIA_BIO,
} from "@/lib/founderProfile";

const title = "Press";

export const metadata: Metadata = {
  title: `${title} | West Rose Media`,
  description: FOUNDER_ONE_LINE,
  authors: [{ name: FOUNDER_NAME, url: "https://westrosemedia.com" }],
  creator: FOUNDER_NAME,
  publisher: "West Rose Media",
  metadataBase: new URL("https://westrosemedia.com"),
  alternates: {
    canonical: "/press",
  },
  openGraph: {
    title: `${title} | West Rose Media`,
    description: FOUNDER_ONE_LINE,
    url: "https://westrosemedia.com/press",
    siteName: "West Rose Media",
    images: [
      {
        url: HEADSHOT_URL,
        width: 1200,
        height: 630,
        alt: FOUNDER_NAME,
      },
    ],
    type: "website",
    locale: "en_CA",
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | West Rose Media`,
    description: FOUNDER_ONE_LINE,
    images: [HEADSHOT_URL],
    creator: "@westrosemedia",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function PressPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-black leading-tight">{title}</h1>
          <p className="text-xl text-gray-600 leading-relaxed">{FOUNDER_ONE_LINE}</p>
        </div>
      </section>

      <section className="px-4 pb-20">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="relative h-96 overflow-hidden rounded-2xl">
            <Image
              src={HEADSHOT_DOWNLOAD_PATH}
              alt={FOUNDER_NAME}
              fill
              className="object-cover object-top"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">Headshot</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">{MEDIA_BIO}</p>
            <a
              href={HEADSHOT_DOWNLOAD_PATH}
              download="stephanie-rose-headshot.jpg"
              className="inline-block bg-black text-white px-8 py-4 rounded-xl text-lg font-medium hover:bg-gray-800 transition-colors"
            >
              Download headshot
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
