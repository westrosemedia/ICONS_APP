"use client";

import { usePathname } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import JanuaryBanner from "@/components/JanuaryBanner";

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const hideGlobalHeader = pathname === "/cadence";

  const clearMobileOfferBar = pathname === "/hot-and-viral";

  return (
    <div className={`wrm min-h-screen bg-[#020405] ${clearMobileOfferBar ? "pb-28 md:pb-0" : ""}`}>
      <JanuaryBanner />
      {!hideGlobalHeader && <SiteHeader />}
      <main className={hideGlobalHeader ? "w-full pt-[var(--site-banner-h,40px)]" : pathname === "/" || pathname === "/about" || pathname === "/icon" || pathname === "/hot-and-rich" || pathname === "/hot-and-viral" || pathname === "/wwwl" ? "w-full" : "w-full pt-[calc(72px+var(--site-banner-h,40px))]"}>
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
