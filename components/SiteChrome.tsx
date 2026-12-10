"use client";

import { usePathname } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const hideGlobalHeader = pathname === "/cadence";

  const clearMobileOfferBar = pathname === "/hot-and-viral";

  return (
    <div className={`wrm min-h-screen bg-[#020405] ${clearMobileOfferBar ? "pb-28 md:pb-0" : ""}`}>
      {!hideGlobalHeader && <SiteHeader />}
      <main className={hideGlobalHeader || pathname === "/" || pathname === "/about" || pathname === "/icon" || pathname === "/hot-and-rich" || pathname === "/hot-and-viral" || pathname === "/wwwl" ? "w-full" : "w-full pt-[72px]"}>
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
