"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const programs = [
  { href: "/hot-and-viral", label: "Hot & Viral" },
  { href: "/hot-and-rich", label: "Hot & Rich Mastermind" },
  { href: "/cadence", label: "Cadence" },
  { href: "/wwwl", label: "Wildly Wealthy Woman LIVE" },
  { href: "/coaching", label: "1:1 Coaching" },
  { href: "/programs", label: "All programs" },
] as const;

const nav = [
  { href: "/the-work", label: "The Work" },
  { href: "/icon", label: "ICON" },
  { href: "/cadence", label: "Cadence" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

const linkClass =
  "text-[12px] font-normal uppercase tracking-[0.2em] text-[#CCCCCE] transition-colors hover:text-[var(--accent-orange)]";

function navClass(pathname: string, href: string) {
  return pathname === href
    ? "text-[12px] font-normal uppercase tracking-[0.2em] text-[var(--accent-orange)]"
    : linkClass;
}

export default function SiteHeader() {
  const pathname = usePathname() || "/";
  const onGuarantee = pathname === "/guarantee" || pathname.startsWith("/guarantee/");
  const applyHref = onGuarantee ? "/guarantee#application" : "/apply";
  const applyLabel = onGuarantee ? "Apply for the Guarantee" : "Apply for ICON";
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [programsOpen, setProgramsOpen] = useState(false);
  const programsRef = useRef<HTMLDivElement>(null);
  const mobileProgramsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
    setProgramsOpen(false);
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

  useEffect(() => {
    function onPointer(event: MouseEvent) {
      const target = event.target as Node;
      if (programsRef.current?.contains(target) || mobileProgramsRef.current?.contains(target)) return;
      setProgramsOpen(false);
    }
    document.addEventListener("mousedown", onPointer);
    return () => document.removeEventListener("mousedown", onPointer);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-[var(--site-banner-h,40px)] z-50 ${solid || open ? "bg-[#020405]" : "bg-transparent"}`}>
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-6 px-5 py-4 sm:px-8 lg:px-14">
        <Link href="/" aria-label="West Rose Media" className="inline-flex shrink-0 items-center">
          <img src="/brand/wordmark-white.svg" alt="" className="h-4 w-auto md:h-[22px]" />
        </Link>

        <nav className="hidden items-center gap-6 xl:flex" aria-label="Primary">
          <Link href="/the-work" className={navClass(pathname, "/the-work")}>
            The Work
          </Link>
          <Link href="/1-million-club" className={navClass(pathname, "/1-million-club")}>
            1 Million Club
          </Link>
          {onGuarantee ? null : (
            <Link href="/icon" className={navClass(pathname, "/icon")}>
              ICON
            </Link>
          )}
          <Link href="/cadence" className={navClass(pathname, "/cadence")}>
            Cadence
          </Link>
          <div className="relative" ref={programsRef}>
            <button
              type="button"
              className={linkClass}
              aria-expanded={programsOpen}
              aria-controls="programs-menu"
              onClick={() => setProgramsOpen((value) => !value)}
            >
              Programs
            </button>
            {programsOpen ? (
              <div
                id="programs-menu"
                className="absolute left-0 top-full z-50 mt-3 w-[280px] border border-[#CCCCCE]/20 bg-[#020405] py-2"
              >
                {programs.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block px-4 py-3 text-[12px] font-normal uppercase tracking-[0.16em] text-[#CCCCCE] hover:text-[var(--accent-orange)]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
          {nav.slice(3).map((item) => (
            <Link key={item.href} href={item.href} className={navClass(pathname, item.href)}>
              {item.label}
            </Link>
          ))}
          <Link
            href={applyHref}
            className="inline-flex items-center justify-center border border-transparent bg-[#F4F4F4] px-5 py-3 text-[11px] font-normal uppercase tracking-[0.18em] text-[#020405] hover:border-[var(--accent-orange)]"
          >
            {applyLabel}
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
        <div id="site-menu" className="fixed inset-0 top-[calc(65px+var(--site-banner-h,40px))] z-40 overflow-y-auto bg-[#020405] xl:hidden">
          <nav className="flex flex-col px-6 py-8" aria-label="Mobile">
            <Link
              href="/the-work"
              className={`border-b border-[var(--accent-orange)] py-4 font-[family-name:var(--theme-font-display)] text-4xl font-medium tracking-[-0.03em] ${pathname === "/the-work" ? "text-[var(--accent-orange)]" : "text-[#F4F4F4]"}`}
            >
              The Work
            </Link>
            <Link
              href="/1-million-club"
              className={`border-b border-[var(--accent-orange)] py-4 font-[family-name:var(--theme-font-display)] text-4xl font-medium tracking-[-0.03em] ${pathname === "/1-million-club" ? "text-[var(--accent-orange)]" : "text-[#F4F4F4]"}`}
            >
              1 Million Club
            </Link>
            {onGuarantee ? null : (
              <Link
                href="/icon"
                className={`border-b border-[var(--accent-orange)] py-4 font-[family-name:var(--theme-font-display)] text-4xl font-medium tracking-[-0.03em] ${pathname === "/icon" ? "text-[var(--accent-orange)]" : "text-[#F4F4F4]"}`}
              >
                ICON
              </Link>
            )}
            <Link
              href="/cadence"
              className={`border-b border-[var(--accent-orange)] py-4 font-[family-name:var(--theme-font-display)] text-4xl font-medium tracking-[-0.03em] ${pathname === "/cadence" ? "text-[var(--accent-orange)]" : "text-[#F4F4F4]"}`}
            >
              Cadence
            </Link>
            <div className="border-b border-[var(--accent-orange)]" ref={mobileProgramsRef}>
              <button
                type="button"
                className="w-full py-4 text-left font-[family-name:var(--theme-font-display)] text-4xl font-medium tracking-[-0.03em] text-[#F4F4F4]"
                aria-expanded={programsOpen}
                onClick={() => setProgramsOpen((value) => !value)}
              >
                Programs
              </button>
              {programsOpen ? (
                <div className="flex flex-col pb-4">
                  {programs.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="py-2 pl-1 text-[18px] font-light leading-snug text-[#CCCCCE]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
            <Link
              href="/about"
              className={`border-b border-[var(--accent-orange)] py-4 font-[family-name:var(--theme-font-display)] text-4xl font-medium tracking-[-0.03em] ${pathname === "/about" ? "text-[var(--accent-orange)]" : "text-[#F4F4F4]"}`}
            >
              About
            </Link>
            <Link
              href="/contact"
              className={`border-b border-[var(--accent-orange)] py-4 font-[family-name:var(--theme-font-display)] text-4xl font-medium tracking-[-0.03em] ${pathname === "/contact" ? "text-[var(--accent-orange)]" : "text-[#F4F4F4]"}`}
            >
              Contact
            </Link>
            <Link
              href={applyHref}
              className="mt-8 inline-flex w-fit items-center justify-center border border-transparent bg-[#F4F4F4] px-6 py-4 text-[11px] font-normal uppercase tracking-[0.18em] text-[#020405] hover:border-[var(--accent-orange)]"
            >
              {applyLabel}
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
