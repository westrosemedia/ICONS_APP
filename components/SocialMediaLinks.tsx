import Link from "next/link";
import { SOCIAL_PROFILES } from "@/lib/founderProfile";
import { GOOGLE_REVIEWS_URL } from "@/lib/siteLinks";

const iconClass = "w-5 h-5";

function profileHref(name: string) {
  const profile = SOCIAL_PROFILES.find((item) => item.name.startsWith(name));
  if (!profile) throw new Error(`Missing social profile: ${name}`);
  return profile.href;
}

const instagramIcon = (
  <svg className={iconClass} fill="currentColor" viewBox="0 0 24 24">
    <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm6.5-.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2zM12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z" />
  </svg>
);
const linkedInIcon = (
  <svg className={iconClass} fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);
const tikTokIcon = (
  <svg className={iconClass} fill="currentColor" viewBox="0 0 24 24">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);
const youTubeIcon = (
  <svg className={iconClass} fill="currentColor" viewBox="0 0 24 24">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);
const reviewsIcon = (
  <svg className={iconClass} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
  </svg>
);
const spotifyIcon = (
  <svg className={iconClass} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.84-.179-.84-.66 0-.419.34-.66.719-.48 4.56 1.021 8.52 1.561 11.64 3.48.42.18.479.659.24 1.021zm1.44-3.3c-.3.42-.84.6-1.26.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.359.18.54.78.24 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.42 1.56-.299.421-1.02.599-1.559.3z" />
  </svg>
);

const footerLinks = [
  { name: "LinkedIn", href: profileHref("LinkedIn"), icon: linkedInIcon },
  { name: "TikTok", href: profileHref("TikTok"), icon: tikTokIcon },
  { name: "YouTube", href: profileHref("YouTube"), icon: youTubeIcon },
  { name: "Google Reviews", href: GOOGLE_REVIEWS_URL, icon: reviewsIcon },
  { name: "Podcast", href: "/podcast", icon: spotifyIcon },
];

const contactLinks = [
  { name: "Instagram", href: profileHref("Instagram"), icon: instagramIcon },
  { name: "LinkedIn", href: profileHref("LinkedIn"), icon: linkedInIcon },
  { name: "TikTok", href: profileHref("TikTok"), icon: tikTokIcon },
  { name: "YouTube", href: profileHref("YouTube"), icon: youTubeIcon },
  { name: "Spotify", href: profileHref("Spotify"), icon: spotifyIcon },
  { name: "Google Reviews", href: GOOGLE_REVIEWS_URL, icon: reviewsIcon },
];

export default function SocialMediaLinks({ variant = "footer" }: { variant?: "footer" | "contact" }) {
  const socialLinks = variant === "contact" ? contactLinks : footerLinks;

  return (
    <div className={`flex items-center gap-5 ${variant === "contact" ? "justify-center" : ""}`}>
        {socialLinks.map((social) => (
          <Link
            key={social.name}
            href={social.href}
            target={variant === "footer" || !social.href.startsWith("/") ? "_blank" : undefined}
            rel={variant === "footer" || !social.href.startsWith("/") ? "noopener noreferrer" : undefined}
            className={
              variant === "contact"
                ? "text-[#F4F4F4] transition-colors duration-200 hover:text-[var(--accent-orange)]"
                : "text-gray-500 hover:text-black transition-colors duration-200"
            }
            aria-label={
              social.name === "Google Reviews"
                ? "Read West Rose Media Google reviews"
                : `Follow Stephanie Rose on ${social.name}`
            }
          >
            <div className="w-5 h-5 flex items-center justify-center">
              {social.icon}
            </div>
          </Link>
        ))}
    </div>
  );
}
