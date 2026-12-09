"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const nav = [
  { href: "/the-work", label: "The Work" },
  { href: "/icon", label: "ICON" },
  { href: "/coaching", label: "1:1 Coaching" },
  { href: "/programs", label: "Programs" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

const linkClass =
  "text-[12px] font-medium uppercase tracking-[0.2em] text-[#CCCCCE] transition-colors hover:text-[#F4F4F4]";

export default function SiteHeader() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 ${solid || open ? "bg-[#020405]" : "bg-transparent"}`}>
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-6 px-5 py-4 sm:px-8 lg:px-14">
        <Link
          href="/"
          className="font-[family-name:var(--font-wrm-display)] text-[1.7rem] leading-none tracking-[-0.03em] text-[#F4F4F4]"
        >
          West Rose Media
        </Link>

        <nav className="hidden items-center gap-6 xl:flex" aria-label="Primary">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className={linkClass}>
              {item.label}
            </Link>
          ))}
          <Link
            href="/apply"
            className="inline-flex items-center justify-center bg-[#F4F4F4] px-5 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#020405] hover:bg-[#CCCCCE]"
          >
            Apply for ICON
          </Link>
        </nav>

        <button
          type="button"
          className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#CCCCCE] xl:hidden"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open ? (
        <div id="site-menu" className="fixed inset-0 top-[65px] z-40 overflow-y-auto bg-[#020405] xl:hidden">
          <nav className="flex flex-col px-6 py-8" aria-label="Mobile">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="border-b border-[#CCCCCE]/15 py-4 font-[family-name:var(--font-wrm-display)] text-4xl tracking-[-0.03em] text-[#F4F4F4]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/apply"
              className="mt-8 inline-flex w-fit items-center justify-center bg-[#F4F4F4] px-6 py-4 text-[11px] font-medium uppercase tracking-[0.18em] text-[#020405]"
            >
              Apply for ICON
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
