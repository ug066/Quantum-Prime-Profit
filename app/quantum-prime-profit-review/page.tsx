import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui";
import {
  BotIcon,
  ChartIcon,
  CheckIcon,
  FileTextIcon,
  ShieldIcon,
  TrendingUpIcon,
} from "@/components/icons";

export const metadata: Metadata = {
  title: "Quantum Prime Profit Review | An Honest Look At The Platform",
  description:
    "A straightforward review of Quantum Prime Profit — what the platform does, how it works, who it's for, the benefits, things to consider, and the risks of AI trading.",
  alternates: {
    canonical: "https://quantum-primeprofit.net/quantum-prime-profit-review",
  },
};

export default function ReviewPage() {
  return (
    <>
      <PageHero
        eyebrow="Review"
        crumb="Review"
        title="Quantum Prime Profit Review"
        sub="A straightforward look at Quantum Prime Profit. What the platform does, how it works, who it's for, and the things worth thinking about before you start. This is an informational review, not personal financial advice."
      />

      {/* What is */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">
            What Is Quantum Prime Profit?
          </h2>
          <p className="mt-5 leading-relaxed text-ink-500">
            Quantum Prime Profit is an AI assisted platform designed to help you research
            and understand crypto markets. It brings market information together,
            highlights possible patterns and trends, and presents everything in plain,
            clear language.
          </p>
          <p className="mt-4 leading-relaxed text-ink-500">
            It is not a broker, and it does not trade your money on your behalf. It is a
            research and analysis tool. Your decisions, and the risk that comes with them,
            stay with you.
          </p>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-mist py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">
              How Quantum Prime Profit Works
            </h2>
            <p className="mt-5 leading-relaxed text-ink-500">
              The platform follows a simple flow. It gathers market data, runs AI analysis
              on it, surfaces trading insights in plain language, and then leaves the
              final decision to you.
            </p>
            <p className="mt-4 leading-relaxed text-ink-500">
              In short: information in, clarity out, and you stay in charge the whole way.
            </p>
            <div className="mt-8">
              <Link
                href="/how-it-works"
                className="inline-flex h-12 items-center justify-center rounded-md border-2 border-ink-900 bg-ink-900 px-8 text-sm font-medium text-white"
              >
                See The Full Process
              </Link>
            </div>
          </div>
          <ul className="space-y-4">
            {[
              "Market Data is gathered and organised",
              "AI Analysis scans for patterns and trends",
              "Trading Insights are presented clearly",
              "Your Decision stays with you",
            ].map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 rounded-lg border border-line bg-white p-5 text-sm font-medium text-ink-700"
              >
                <CheckIcon className="h-5 w-5 shrink-0 text-brand-600" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Key features */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold tracking-tight text-ink-900 sm:text-4xl">
            Key Features
          </h2>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: TrendingUpIcon,
                title: "Pattern Recognition",
                text: "Scans price data for repeating shapes and structures that may signal a possible market setup.",
              },
              {
                icon: ShieldIcon,
                title: "Risk Management",
                text: "Helps you consider potential risk before you commit, so your decisions are grounded in the full picture.",
              },
              {
                icon: BotIcon,
                title: "AI Crypto Analysis",
                text: "Brings crypto and market information together into a clear, organised view of the data that matters.",
              },
              {
                icon: ChartIcon,
                title: "AI Trend Projection",
                text: "Helps you understand the possible direction of a market based on recent price behaviour.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-lg border border-line bg-white p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-brand-500/10 text-brand-600">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-ink-900">{title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-500">{text}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              href="/features"
              className="inline-flex h-12 items-center justify-center rounded-md border-2 border-ink-900 bg-ink-900 px-8 text-sm font-medium text-white"
            >
              Explore Features In Detail
            </Link>
          </div>
        </div>
      </section>

      {/* Who for + Benefits */}
      <section className="bg-mist py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">
              Who Is Quantum Prime Profit For?
            </h2>
            <p className="mt-5 leading-relaxed text-ink-500">
              Quantum Prime Profit is built for people who want a clearer, more organised
              way to research markets. It can suit a wide range of investors.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Beginners who are still learning how markets work",
                "Experienced traders who want to speed up their research",
                "Investors who prefer to understand why a market might move before they act",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink-500">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-mint-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">Benefits</h2>
            <div className="mt-6 space-y-4">
              {[
                {
                  icon: FileTextIcon,
                  title: "Plain Language",
                  text: "Clear summaries that explain what the data is telling you, without walls of jargon.",
                },
                {
                  icon: TrendingUpIcon,
                  title: "Pattern And Trend Tools",
                  text: "Spot possible setups and momentum shifts that are easy to miss by hand.",
                },
                {
                  icon: ShieldIcon,
                  title: "Risk Awareness",
                  text: "Risk is brought into the conversation early, before you make a decision.",
                },
              ].map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex items-start gap-4 rounded-lg border border-line bg-white p-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-brand-500/10 text-brand-600">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-ink-900">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-500">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Things to consider + risk */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">
              Things To Consider
            </h2>
            <p className="mt-5 leading-relaxed text-ink-500">
              Before you get started, it&apos;s worth keeping a few things in mind.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "AI insights are possibilities, not certainties. Signals and patterns can be wrong.",
                "Markets are unpredictable. Unexpected events can move prices in ways no model can anticipate.",
                "You stay responsible. The platform provides information. You make every decision.",
                "No tool can guarantee returns. Anyone who promises otherwise should be treated with caution.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink-500">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-pink-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-line bg-mist p-8">
            <h2 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">
              AI Trading And Risk
            </h2>
            <p className="mt-5 leading-relaxed text-ink-500">
              AI can help you work with information faster, but it can&apos;t remove the
              risk that comes with trading. Markets move on events no model can predict,
              and the value of any investment can fall.
            </p>
            <p className="mt-4 leading-relaxed text-ink-500">
              AI is a support tool. It should inform your decisions, not make them for
              you. The more you treat it that way, the more useful it becomes.
            </p>
            <div className="mt-8">
              <Link
                href="/risk-disclaimer"
                className="inline-flex h-12 items-center justify-center whitespace-nowrap rounded-md border-2 border-ink-900 bg-ink-900 px-4 text-xs font-medium text-white sm:px-8 sm:text-sm"
              >
                Read The Risk Disclaimer
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Pros and considerations */}
      <section className="bg-mist py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-lg border border-line bg-white p-8">
            <h2 className="text-2xl font-bold text-ink-900">Pros And Considerations</h2>
            <h3 className="mt-6 font-semibold text-mint-500">Pros</h3>
            <ul className="mt-4 space-y-3">
              {[
                "Clear, plain language insights",
                "Pattern and trend recognition tools",
                "Risk awareness built in",
                "Works on most devices",
                "Organised research in one place",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink-500">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-mint-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-line bg-white p-8">
            <h2 className="text-2xl font-bold text-ink-900">&nbsp;</h2>
            <h3 className="mt-6 font-semibold text-pink-500">Considerations</h3>
            <ul className="mt-4 space-y-3">
              {[
                "No guaranteed returns",
                "You make every decision yourself",
                "Trading always involves risk",
                "AI insights can be wrong",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink-500">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-pink-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold tracking-tight text-ink-900 sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-10 space-y-4">
            {[
              {
                q: "Is Quantum Prime Profit legit?",
                a: "Quantum Prime Profit is an informational platform built around honest, transparent market research tools. We do not promise profits or guaranteed returns, and we clearly state the risks involved in trading.",
              },
              {
                q: "What does Quantum Prime Profit do?",
                a: "The platform brings market information together, highlights possible patterns and trends with AI, and presents everything in plain language. It supports your research — it does not trade for you.",
              },
              {
                q: "Does Quantum Prime Profit guarantee profits?",
                a: "No. Quantum Prime Profit does not guarantee profits, returns or any particular outcome. Trading and investing involve risk, including the possible loss of capital.",
              },
              {
                q: "Do I need experience to use Quantum Prime Profit?",
                a: "No. The platform is built for investors of every level, with plain language summaries for beginners and faster research tools for experienced traders.",
              },
            ].map(({ q, a }) => (
              <div key={q} className="rounded-lg border border-line bg-white p-6">
                <h3 className="font-semibold text-ink-900">{q}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-500">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-mist px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-4xl">
            Ready To See It For Yourself?
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-ink-500">
            Explore the platform and decide whether Quantum Prime Profit is a good fit for
            the way you like to research markets.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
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
        </div>
      </section>
    </>
  );
}
