import type { Metadata } from "next";
import { defaultShareDescription, defaultShareImage } from "@/lib/defaultShare";

export const metadata: Metadata = {
  title: { absolute: "Privacy | West Rose Media" },
  openGraph: {
    title: "Privacy | West Rose Media",
    description: defaultShareDescription,
    images: [defaultShareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy | West Rose Media",
    description: defaultShareDescription,
    images: [defaultShareImage.url],
  },
};

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
