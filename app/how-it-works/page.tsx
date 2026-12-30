import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui";
import {
  BellIcon,
  BotIcon,
  ChartIcon,
  CheckIcon,
  EyeIcon,
  ShieldIcon,
} from "@/components/icons";

export const metadata: Metadata = {
  title: "How Quantum Prime Profit Works | Setup Guide for Beginners",
  description:
    "Quantum Prime Profit turns market data into clear, plain language insights. See the four stages of the process and your step by step journey, from first look to final decision.",
  alternates: {
    canonical: "https://quantum-primeprofit.net/how-it-works",
  },
};

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How It Works"
        crumb="How It Works"
        title="How Quantum Prime Profit Works"
        sub="Quantum Prime Profit turns market data into clear, plain language insights. Here's the full journey, from your first look to your final decision."
      />

      {/* CTA row */}
      <section className="border-b border-line bg-white px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/register"
            className="inline-flex h-12 items-center justify-center rounded-md border-2 border-ink-900 bg-ink-900 px-8 text-sm font-medium text-white"
          >
            Get Started
          </Link>
          <Link
            href="/features"
            className="inline-flex h-12 items-center justify-center rounded-md border-2 border-line bg-white px-8 text-sm font-medium text-ink-900"
          >
            Explore Features
          </Link>
        </div>
      </section>

      {/* Four stages */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-4xl">
              Four Stages, From Data To Decision
            </h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              Everything Quantum Prime Profit does follows the same simple path.
            </p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: ChartIcon,
                title: "Market Data",
                text: "The platform gathers and organises market information.",
              },
              {
                icon: BotIcon,
                title: "AI Analysis",
                text: "AI reviews the data for patterns, trends and signals.",
              },
              {
                icon: BellIcon,
                title: "Trading Insights",
                text: "You get clear, plain language insights to review.",
              },
              {
                icon: CheckIcon,
                title: "Your Decision",
                text: "You decide what to do, based on your own research and risk.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-lg border border-line bg-white p-7 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-md bg-brand-500/10 text-brand-600">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-ink-900">{title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-500">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Step by step journey */}
      <section className="bg-mist py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-4xl">
              Your Step By Step Journey
            </h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              Here&apos;s what it looks like from your side, one step at a time.
            </p>
          </div>
          <ol className="mx-auto mt-14 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {[
              {
                title: "Get Familiar",
                text: "Spend a little time exploring the platform and how it's laid out.",
              },
              {
                title: "Choose A Market",
                text: "Pick the crypto assets or markets you want to research.",
              },
              {
                title: "Review AI Insights",
                text: "Read the patterns, trends and signals the AI has surfaced.",
              },
              {
                title: "Consider Risk",
                text: "Think about the downside and how it fits your own situation.",
              },
              {
                title: "Make Your Decision",
                text: "Decide what to do, on your own terms and at your own pace.",
              },
            ].map((step, i) => (
              <li key={step.title} className="rounded-lg border border-line bg-white p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-md bg-brand-500 text-base font-bold text-ink-900">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-semibold text-ink-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Honest experience */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-4xl">
              A Clear, Honest Experience
            </h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: ShieldIcon,
                title: "No Guaranteed Outcomes",
                text: "We don't promise profits or certain results. You'll always get an honest view of what AI can and can't do.",
              },
              {
                icon: CheckIcon,
                title: "You Stay In Control",
                text: "Nothing happens without your input. The platform supports your decisions, it never makes them for you.",
              },
              {
                icon: EyeIcon,
                title: "Support For Your Research",
                text: "Every feature is built to make your research clearer and faster, not to replace your own thinking.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-lg border border-line bg-white p-8 text-center">
                <Icon className="mx-auto h-9 w-9 text-brand-600" />
                <h3 className="mt-4 text-lg font-semibold text-ink-900">{title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-500">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-mist px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-4xl">
            See The Process In Action
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-ink-500">
            Explore the features that power the Quantum Prime Profit journey and decide if
            it&apos;s right for you.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/register"
              className="inline-flex h-12 items-center justify-center rounded-md border-2 border-ink-900 bg-ink-900 px-8 text-sm font-medium text-white"
            >
              Get Started
            </Link>
            <Link
              href="/faq"
              className="inline-flex h-12 items-center justify-center rounded-md border-2 border-line bg-white px-8 text-sm font-medium text-ink-900"
            >
              Read The FAQ
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
