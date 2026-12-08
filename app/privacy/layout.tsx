import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Privacy | West Rose Media" },
};

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
