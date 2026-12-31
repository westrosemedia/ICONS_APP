"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import SocialMediaLinks from "@/components/SocialMediaLinks";

const footerLinks = [
  { href: "/the-work", label: "The Work" },
  { href: "/icon", label: "ICON" },
  { href: "/coaching", label: "1:1 Coaching" },
  { href: "/about", label: "About" },
  { href: "/media-coverage", label: "Media coverage" },
  { href: "/contact", label: "Contact" },
  { href: "/hot-and-viral", label: "Hot & Viral" },
  { href: "/hot-and-rich", label: "Hot & Rich" },
  { href: "/programs", label: "Programs" },
  { href: "/cadence", label: "Cadence" },
  { href: "/wwwl", label: "Wildly Wealthy Woman LIVE" },
  { href: "/podcast", label: "Podcast" },
  { href: "/privacy", label: "Privacy" },
] as const;

export default function SiteFooter() {
  const pathname = usePathname() || "/";
  const onGuarantee = pathname === "/guarantee" || pathname.startsWith("/guarantee/");
  const links = onGuarantee ? footerLinks.filter((item) => item.href !== "/icon") : footerLinks;

  return (
    <footer className="border-t border-[var(--accent-orange)] bg-[#4C1114] text-white">
      <div className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 lg:px-14">
        <div className="flex flex-col items-center">
          <img src="/brand/monogram-orange.svg" alt="" className="h-16 w-auto" />
          <img src="/brand/wordmark-white.svg" alt="West Rose Media" className="mt-4 h-5 w-auto" />
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-3">
          {links.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="text-[11px] uppercase tracking-[0.18em] hover:text-[#F4F4F4]">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-12 flex flex-col gap-8 border-t border-[var(--accent-orange)] pt-8 md:flex-row md:items-center md:justify-between">
          <SocialMediaLinks />
          <p className="text-[11px] uppercase tracking-[0.18em] text-white/80">
            © {new Date().getFullYear()} West Rose Media
          </p>
        </div>
      </div>
    </footer>
  );
}
