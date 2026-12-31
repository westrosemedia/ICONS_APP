"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const programs = [
  { href: "/icon", label: "ICON" },
  { href: "/hot-and-viral", label: "Hot & Viral" },
  { href: "/hot-and-rich", label: "Hot & Rich Mastermind" },
  { href: "/cadence", label: "Cadence" },
  { href: "/wwwl", label: "Wildly Wealthy Woman LIVE" },
  { href: "/coaching", label: "1:1 Coaching" },
  { href: "/programs", label: "All programs" },
] as const;

const contactLinks = [
  { href: "/contact", label: "Contact" },
  { href: "/about", label: "About" },
] as const;

const linkClass =
  "text-[12px] font-normal uppercase tracking-[0.2em] text-[#CCCCCE] transition-colors hover:text-[var(--accent-orange)]";
const activeLinkClass =
  "text-[12px] font-normal uppercase tracking-[0.2em] text-[var(--accent-orange)]";

function navClass(pathname: string, href: string) {
  return pathname === href ? activeLinkClass : linkClass;
}

function menuClass(active: boolean) {
  return active ? activeLinkClass : linkClass;
}

export default function SiteHeader() {
  const pathname = usePathname() || "/";
  const onGuarantee = pathname === "/guarantee" || pathname.startsWith("/guarantee/");
  const applyHref = onGuarantee ? "/guarantee#application" : "/apply";
  const applyLabel = onGuarantee ? "Apply for the Guarantee" : "Apply for ICON";
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [programsOpen, setProgramsOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const programsRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);
  const mobileProgramsRef = useRef<HTMLDivElement>(null);
  const mobileContactRef = useRef<HTMLDivElement>(null);
  const visiblePrograms = onGuarantee ? programs.filter((item) => item.href !== "/icon") : programs;
  const programsActive = visiblePrograms.some((item) => item.href === pathname);
  const contactActive = contactLinks.some((item) => item.href === pathname);

  useEffect(() => {
    setOpen(false);
    setProgramsOpen(false);
    setContactOpen(false);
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
      if (
        programsRef.current?.contains(target) ||
        mobileProgramsRef.current?.contains(target) ||
        contactRef.current?.contains(target) ||
        mobileContactRef.current?.contains(target)
      ) {
        return;
      }
      setProgramsOpen(false);
      setContactOpen(false);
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
          <Link href="/cadence" className={navClass(pathname, "/cadence")}>
            Cadence
          </Link>
          <div className="relative" ref={programsRef}>
            <button
              type="button"
              className={menuClass(programsActive)}
              aria-expanded={programsOpen}
              aria-controls="programs-menu"
              onClick={() => {
                setProgramsOpen((value) => !value);
                setContactOpen(false);
              }}
            >
              Programs
            </button>
            {programsOpen ? (
              <div
                id="programs-menu"
                className="absolute left-0 top-full z-50 mt-3 w-[280px] border border-[#CCCCCE]/20 bg-[#020405] py-2"
              >
                {visiblePrograms.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`block px-4 py-3 text-[12px] font-normal uppercase tracking-[0.16em] hover:text-[var(--accent-orange)] ${
                      pathname === item.href ? "text-[var(--accent-orange)]" : "text-[#CCCCCE]"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
          <div className="relative" ref={contactRef}>
            <button
              type="button"
              className={menuClass(contactActive)}
              aria-expanded={contactOpen}
              aria-controls="contact-menu"
              onClick={() => {
                setContactOpen((value) => !value);
                setProgramsOpen(false);
              }}
            >
              Contact
            </button>
            {contactOpen ? (
              <div
                id="contact-menu"
                className="absolute right-0 top-full z-50 mt-3 w-[200px] border border-[#CCCCCE]/20 bg-[#020405] py-2"
              >
                {contactLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`block px-4 py-3 text-[12px] font-normal uppercase tracking-[0.16em] hover:text-[var(--accent-orange)] ${
                      pathname === item.href ? "text-[var(--accent-orange)]" : "text-[#CCCCCE]"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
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
            <Link
              href="/cadence"
              className={`border-b border-[var(--accent-orange)] py-4 font-[family-name:var(--theme-font-display)] text-4xl font-medium tracking-[-0.03em] ${pathname === "/cadence" ? "text-[var(--accent-orange)]" : "text-[#F4F4F4]"}`}
            >
              Cadence
            </Link>
            <div className="border-b border-[var(--accent-orange)]" ref={mobileProgramsRef}>
              <button
                type="button"
                className={`w-full py-4 text-left font-[family-name:var(--theme-font-display)] text-4xl font-medium tracking-[-0.03em] ${programsActive ? "text-[var(--accent-orange)]" : "text-[#F4F4F4]"}`}
                aria-expanded={programsOpen}
                onClick={() => {
                  setProgramsOpen((value) => !value);
                  setContactOpen(false);
                }}
              >
                Programs
              </button>
              {programsOpen ? (
                <div className="flex flex-col pb-4">
                  {visiblePrograms.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`py-2 pl-1 text-[18px] font-light leading-snug ${pathname === item.href ? "text-[var(--accent-orange)]" : "text-[#CCCCCE]"}`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
            <div className="border-b border-[var(--accent-orange)]" ref={mobileContactRef}>
              <button
                type="button"
                className={`w-full py-4 text-left font-[family-name:var(--theme-font-display)] text-4xl font-medium tracking-[-0.03em] ${contactActive ? "text-[var(--accent-orange)]" : "text-[#F4F4F4]"}`}
                aria-expanded={contactOpen}
                onClick={() => {
                  setContactOpen((value) => !value);
                  setProgramsOpen(false);
                }}
              >
                Contact
              </button>
              {contactOpen ? (
                <div className="flex flex-col pb-4">
                  {contactLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`py-2 pl-1 text-[18px] font-light leading-snug ${pathname === item.href ? "text-[var(--accent-orange)]" : "text-[#CCCCCE]"}`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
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
