"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MenuIcon, XIcon } from "./icons";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "AI Trading", href: "/ai-trading" },
  { label: "Features", href: "/features" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Review", href: "/quantum-prime-profit-review" },
  { label: "FAQ", href: "/faq" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  // Clicking the logo or the Home link while already on "/" doesn't trigger a
  // route change, so Next.js won't scroll — scroll to top manually.
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          onClick={() => {
            if (pathname === "/") scrollToTop();
          }}
          className="flex items-center"
          aria-label="Quantum Prime Profit — Home"
        >
          <Image
            src="/logo-dark.webp"
            alt="Quantum Prime Profit logo"
            width={350}
            height={81}
            priority
            className="h-8 w-auto sm:h-9"
          />
        </Link>

        {/* Desktop nav (also on tablet) */}
        <nav className="hidden items-center gap-4 md:flex lg:gap-6" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={link.href === "/" && pathname === "/" ? scrollToTop : undefined}
                className={`inline-block py-2 text-[13px] font-medium hover:text-brand-800 lg:text-sm ${
                  isActive ? "text-brand-800" : "text-ink-500"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          className="rounded-md p-2 text-ink-900 hover:text-brand-700 md:hidden"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="border-t border-line bg-white px-4 pb-6 pt-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => {
                    setMenuOpen(false);
                    if (pathname === "/" && link.href === "/") scrollToTop();
                  }}
                  className={`rounded-md px-3 py-2.5 text-sm font-medium hover:bg-mist hover:text-brand-800 ${
                    isActive ? "text-brand-800" : "text-ink-900"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
