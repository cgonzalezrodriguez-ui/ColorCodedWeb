"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Container from "./Container";

type MobileLink = { label: string; href: string; cta?: boolean };
const MOBILE_LINKS_BASE: MobileLink[] = [
  { label: "How it works", href: "/#how-it-works" },
  { label: "FAQ", href: "/#faq" },
  { label: "Privacy", href: "/privacy" },
  { label: "Support", href: "/support" },
  { label: "Download", href: "https://apps.apple.com/us/app/colorcoded-music/id6759799607", cta: true },
];

export default function Nav({ onJoinBeta }: { onJoinBeta?: () => void }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const mobileLinks: MobileLink[] = isHome
    ? MOBILE_LINKS_BASE
    : [{ label: "Home", href: "/" }, ...MOBILE_LINKS_BASE];

  function handleJoinBetaClick(e: React.MouseEvent<HTMLAnchorElement>) {
    if (isHome) {
      e.preventDefault();
      if (onJoinBeta) {
        onJoinBeta();
        return;
      }
      const el = document.getElementById("updates");
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 80; // clear sticky header
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }
  }

  function closeMobileMenu() {
    setMobileMenuOpen(false);
  }

  const navLinkClass = "text-sm font-extrabold text-[#1b1b1f] hover:underline whitespace-nowrap";

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b-[3px] border-[#1b1b1f] bg-[#f4f6ff] py-3 md:py-3.5 ${isScrolled ? "shadow-[0_4px_0_rgba(27,27,31,0.12)]" : ""}`}
    >
      <Container>
        <div className="flex items-center justify-between">
          {/* Left group: logo + primary nav (Vision, How it works, FAQ) */}
          <div className="flex items-center gap-8">
            <Link href="/" className="-ml-1 flex shrink-0 items-center gap-2 md:-ml-0.5">
              <Image
                src="/app-icon.png"
                alt=""
                width={44}
                height={44}
                className="h-9 w-9 rounded-[10px] border-[2.5px] border-[#1b1b1f] md:h-11 md:w-11"
              />
              <span className="text-2xl font-black tracking-tight text-[#1b1b1f] md:text-3xl">ColorCoded</span>
            </Link>
            <nav
              className="hidden items-center gap-8 md:flex"
              aria-label="Primary"
            >
              <Link className={navLinkClass} href="/#how-it-works">
                How it works
              </Link>
              <Link className={navLinkClass} href="/#faq">
                FAQ
              </Link>
            </nav>
          </div>

          {/* Right group: Privacy, Support, Join Beta */}
          <div className="hidden items-center gap-7 md:ml-auto md:flex md:shrink-0">
            {!isHome && (
              <Link className={navLinkClass} href="/">
                Home
              </Link>
            )}
            <Link className={navLinkClass} href="/privacy">
              Privacy
            </Link>
            <Link className={navLinkClass} href="/support">
              Support
            </Link>
            <Link
              href="https://apps.apple.com/us/app/colorcoded-music/id6759799607" target="_blank" rel="noopener noreferrer"
              onClick={handleJoinBetaClick}
              className="stk-btn sm" style={{ background: "#F7D11F" }}
            >
              Download
            </Link>
          </div>

          {/* Mobile: hamburger button */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-[2.5px] border-[#1b1b1f] bg-white md:hidden"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </Container>

      {/* Mobile menu panel */}
      <div
        className={`md:hidden ${
          mobileMenuOpen ? "visible opacity-100" : "invisible opacity-0"
        } absolute left-0 right-0 top-full z-40 border-b-[3px] border-[#1b1b1f] bg-[#f4f6ff] transition-[visibility,opacity] duration-200 ease-out`}
        aria-hidden={!mobileMenuOpen}
      >
        <nav className="flex flex-col py-4">
          {mobileLinks.map(({ label, href, cta }) => (
            <Link
              key={href + label}
              href={href}
              onClick={(e) => {
                if (label === "Download") handleJoinBetaClick(e as React.MouseEvent<HTMLAnchorElement>);
                closeMobileMenu();
              }}
              className={
                cta
                  ? "stk-btn mx-4 mt-2 bg-[#F7D11F] text-sm"
                  : "block px-6 py-3 text-base font-extrabold text-[#1b1b1f] hover:bg-white"
              }
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>

      {/* Backdrop when menu open (tap to close) */}
      {mobileMenuOpen && (
        <button
          type="button"
          aria-label="Close menu"
          className="fixed inset-0 z-30 bg-black/30 md:hidden"
          onClick={closeMobileMenu}
        />
      )}
    </header>
  );
}