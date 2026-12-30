import Image from "next/image";
import Link from "next/link";

const EXPLORE_LINKS = [
  { label: "Home", href: "/" },
  { label: "AI Trading", href: "/ai-trading" },
  { label: "Features", href: "/features" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Review", href: "/quantum-prime-profit-review" },
  { label: "FAQ", href: "/faq" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms And Conditions", href: "/terms-and-conditions" },
  { label: "Risk Disclaimer", href: "/risk-disclaimer" },
];

export default function Footer() {
  return (
    <footer className="bg-ink-900" id="contact">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div className="text-center md:text-left">
            <Image
              src="/logo.webp"
              alt="Quantum Prime Profit logo"
              width={350}
              height={81}
              className="mx-auto h-9 w-auto md:mx-0"
            />
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-white/60 md:mx-0 md:max-w-sm">
              AI assisted tools designed to help you analyse crypto markets, understand
              trends and make more informed trading decisions.
            </p>
          </div>

          {/* Explore */}
          <div className="text-center md:text-left">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-1.5 text-sm text-white/60 hover:text-brand-500"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal + Contact */}
          <div className="text-center md:text-left">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Legal
            </h3>
            <ul className="mt-4 space-y-2.5">
              {LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-1.5 text-sm text-white/60 hover:text-brand-500"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-white/60 hover:text-brand-500"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Risk disclosure */}
        <div className="mt-12 rounded-lg border border-white/10 bg-white/5 p-5">
          <p className="text-center text-sm leading-relaxed text-white/60 md:text-left">
            Quantum Prime Profit provides informational tools and market research. Trading
            and investing involve risk, including the possible loss of capital. Nothing on
            this website is financial advice, and past performance does not guarantee
            future results. Always do your own research and consider seeking professional
            advice before making any financial decision.
          </p>
        </div>

        <div className="mt-8 flex items-center justify-center border-t border-white/10 pt-6">
          <p className="text-xs text-white/60">
            © 2026 Quantum Prime Profit. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
