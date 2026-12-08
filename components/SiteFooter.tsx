import Link from "next/link";
import SocialMediaLinks from "@/components/SocialMediaLinks";

const PHOTO_GALLERIES_URL = "https://westrosemedia.sproutstudio.com/galleries";

const footerLinks = [
  { href: "/about", label: "About" },
  { href: "/packages", label: "Packages" },
  { href: "/cadence", label: "Cadence" },
  { href: "/podcast", label: "Podcast" },
  { href: "/mastermind", label: "Mastermind" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQ" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
] as const;

export default function SiteFooter() {
  return (
    <footer className="w-full border-t border-black/10 bg-white">
      <div className="container-elegant py-20 md:py-28">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p
              className="text-black"
              style={{
                fontFamily: "var(--font-cormorant-garamond), Georgia, serif",
                fontSize: "clamp(3rem, 6vw, 4.75rem)",
                lineHeight: 0.95,
              }}
            >
              West Rose Media
            </p>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-gray-600">
              Schedule smarter with Cadence by West Rose Media. One dashboard for 13 platforms.
            </p>
            <Link
              href="/cadence#pricing"
              className="mt-8 inline-flex border-b border-black pb-1 text-sm uppercase tracking-[0.22em] text-black hover:opacity-70"
            >
              Get Started
            </Link>
          </div>

          <nav className="lg:col-span-7 lg:pt-3" aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-5 sm:grid-cols-3">
              {footerLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm uppercase tracking-[0.18em] text-gray-600 hover:text-black"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={PHOTO_GALLERIES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm uppercase tracking-[0.18em] text-gray-600 hover:text-black"
                >
                  Galleries
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-8 border-t border-black/10 pt-8 md:flex-row md:items-center md:justify-between">
          <SocialMediaLinks />
          <p className="text-sm tracking-wide text-gray-500">© {new Date().getFullYear()} West Rose Media</p>
        </div>
      </div>
    </footer>
  );
}
