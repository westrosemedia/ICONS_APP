import Link from "next/link";
import SocialMediaLinks from "@/components/SocialMediaLinks";

const footerLinks = [
  { href: "/the-work", label: "The Work" },
  { href: "/icon", label: "ICON" },
  { href: "/coaching", label: "1:1 Coaching" },
  { href: "/about", label: "About" },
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
  return (
    <footer className="border-t border-[#CCCCCE]/15 bg-[#020405] text-[#CCCCCE]">
      <div className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 lg:px-14">
        <p className="font-[family-name:var(--font-wrm-display)] text-4xl leading-none tracking-[-0.03em] text-[#F4F4F4]">
          West Rose Media
        </p>
        <ul className="mt-10 grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-3">
          {footerLinks.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="text-[11px] uppercase tracking-[0.18em] hover:text-[#F4F4F4]">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-12 flex flex-col gap-8 border-t border-[#CCCCCE]/15 pt-8 md:flex-row md:items-center md:justify-between">
          <SocialMediaLinks />
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#CCCCCE]/70">
            © {new Date().getFullYear()} West Rose Media
          </p>
        </div>
      </div>
    </footer>
  );
}
