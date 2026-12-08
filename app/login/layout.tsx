import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Login | West Rose Media" },
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
