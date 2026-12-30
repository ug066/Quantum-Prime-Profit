import Link from "next/link";
import type { ComponentType, ReactNode, SVGProps } from "react";

/* Shared page-hero banner used at the top of every inner page */
export function PageHero({
  eyebrow,
  title,
  sub,
  crumb,
}: {
  eyebrow: string;
  title: ReactNode;
  sub?: string;
  crumb: string;
}) {
  return (
    <section className="border-b border-line bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 text-center sm:px-6 lg:px-8 lg:py-16">
        <nav className="text-xs font-medium text-ink-500" aria-label="Breadcrumb">
          <Link href="/" className="inline-block py-1.5 hover:text-brand-800">
            Home
          </Link>
          <span className="mx-2">›</span>
          <span className="text-brand-800">{crumb}</span>
        </nav>
        <p className="mt-6 text-xs font-bold uppercase tracking-[0.22em] text-brand-800">
          {eyebrow}
        </p>
        <h1 className="mx-auto mt-3 max-w-3xl text-3xl font-bold leading-tight tracking-tight text-ink-900 sm:text-5xl">
          {title}
        </h1>
        {sub && <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-ink-500">{sub}</p>}
      </div>
    </section>
  );
}

/* Centered section heading */
export function SectionHeading({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: ReactNode;
  sub?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-800">{eyebrow}</p>
      <h2 className="mt-3 text-2xl font-bold tracking-tight text-ink-900 sm:text-4xl">{title}</h2>
      {sub && <p className="mt-4 leading-relaxed text-ink-500">{sub}</p>}
    </div>
  );
}

/* Feature card */
export function Card({
  icon: Icon,
  title,
  children,
}: {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-lg border border-line bg-white p-7 text-center md:text-left">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-md bg-brand-500/10 text-brand-600 md:mx-0">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mt-5 text-lg font-semibold text-ink-900">{title}</h3>
      <p className="mt-2.5 text-sm leading-relaxed text-ink-500">{children}</p>
    </div>
  );
}

/* Purple CTA strip used at the bottom of inner pages */
export function CtaStrip({
  title,
  text,
  primaryHref,
  primaryLabel,
}: {
  title: string;
  text: string;
  primaryHref: string;
  primaryLabel: string;
}) {
  return (
    <section className="px-4 pb-20 sm:px-6 lg:px-8 lg:pb-28">
      <div className="mx-auto max-w-5xl rounded-2xl border border-brand-500/50 bg-white px-6 py-14 text-center sm:px-12">
        <h2 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-4xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-xl leading-relaxed text-ink-500">{text}</p>
        <Link
          href={primaryHref}
          className="mt-8 inline-flex items-center gap-2 rounded-md bg-brand-500 px-9 py-4 text-sm font-bold uppercase tracking-wide text-ink-900 hover:bg-brand-400"
        >
          {primaryLabel}
        </Link>
      </div>
    </section>
  );
}
