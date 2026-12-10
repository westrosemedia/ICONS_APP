import { Metadata } from "next";
import { defaultShareImage } from "@/lib/defaultShare";

export const metadata: Metadata = {
  title: "Black Friday 2024 | Exclusive Offers | West Rose Media",
  description: "Black Friday specials on Manifesting & Marketing Mastermind, photography packages, and business coaching. Limited time offers - sign up now!",
  openGraph: {
    title: "Black Friday 2024 | Exclusive Offers | West Rose Media",
    description: "Black Friday specials on Manifesting & Marketing Mastermind, photography packages, and business coaching. Limited time offers - sign up now!",
    images: [defaultShareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Black Friday 2024 | Exclusive Offers | West Rose Media",
    description: "Black Friday specials on Manifesting & Marketing Mastermind, photography packages, and business coaching. Limited time offers - sign up now!",
    images: [defaultShareImage.url],
  },
};

export default function BlackFridayLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}


