import type { Metadata } from "next";
import { defaultShareDescription, defaultShareImage } from "@/lib/defaultShare";

export const metadata: Metadata = {
  title: { absolute: "Login | West Rose Media" },
  robots: {
    index: false,
    follow: true,
    googleBot: { index: false, follow: true },
  },
  openGraph: {
    title: "Login | West Rose Media",
    description: defaultShareDescription,
    images: [defaultShareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Login | West Rose Media",
    description: defaultShareDescription,
    images: [defaultShareImage.url],
  },
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
