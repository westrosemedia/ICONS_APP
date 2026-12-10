import type { Metadata } from "next";
import { defaultShareImage } from "@/lib/defaultShare";
import HomePageClient from "./HomePageClient";

const title = "West Rose Media | Social Media Agency and Brand Photography for Women Founders";
const description =
  "West Rose Media is a social media agency and brand photography studio for women founders across Canada and the US. Founded by Stephanie Rose. Content, strategy and coaching that get you seen as the authority.";

export const metadata: Metadata = {
  title,
  description,
  keywords:
    "brand partnership for women founders, content strategy Calgary, personal brand photography Canada, West Rose Media, ICON Brand Partnership, brand photographer Calgary, event photographer Vancouver, Toronto brand photography, Stephanie Rose",
  openGraph: {
    title,
    description,
    url: "https://westrosemedia.com",
    siteName: "West Rose Media",
    locale: "en_CA",
    type: "website",
    images: [
      {
        url: defaultShareImage.url,
        width: defaultShareImage.width,
        height: defaultShareImage.height,
        alt: defaultShareImage.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [
      defaultShareImage.url,
    ],
    creator: "@westrosemedia",
  },
};

export default function HomePage() {
  return (
    <>
      <HomePageClient />
    </>
  );
}
