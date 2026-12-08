import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Terms | West Rose Media" },
};

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
