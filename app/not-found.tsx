import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";

export default function NotFound() {
  return (
    <div className="flex min-h-[65vh] flex-col items-center justify-center bg-white px-4 py-20 text-center">
      <Image
        src="/logo-dark.webp"
        alt="Quantum Prime Profit logo"
        width={350}
        height={81}
        className="h-10 w-auto"
      />

      <p className="mt-10 text-8xl font-bold text-brand-600 sm:text-9xl">404</p>
      <h1 className="mt-4 text-2xl font-bold text-ink-900 sm:text-3xl">
        Page Not Found
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-500">
        The page you&apos;re looking for doesn&apos;t exist or may have been moved.
        Let&apos;s get you back on track.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-md bg-brand-600 px-8 py-3.5 text-sm font-bold uppercase tracking-wide text-white hover:bg-brand-700"
        >
          Back to Home
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
        <Link
          href="/contact"
          className="rounded-md border border-line px-8 py-3.5 text-sm font-semibold text-ink-900 hover:border-brand-600 hover:text-brand-600"
        >
          Contact Support
        </Link>
      </div>

      <p className="mt-10 text-xs text-ink-400">quantum-primeprofit.net</p>
    </div>
  );
}
