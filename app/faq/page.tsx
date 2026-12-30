import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Quantum Prime Profit FAQ | Answers To Common Questions",
  description:
    "Clear, honest answers to the questions people ask most about Quantum Prime Profit, AI trading and crypto market research.",
  alternates: {
    canonical: "https://quantum-primeprofit.net/faq",
  },
};

const GROUPS = [
  {
    title: "Quantum Prime Profit Questions",
    items: [
      {
        q: "What Is Quantum Prime Profit?",
        a: "Quantum Prime Profit is an AI assisted platform designed to help you research and understand crypto markets. It brings market information together, highlights possible patterns and trends, and presents everything in clear, plain language. It is a research and analysis tool — not a broker.",
      },
      {
        q: "Is Quantum Prime Profit Legit?",
        a: "Quantum Prime Profit is an informational platform built around honest, transparent market research tools. We do not promise profits or guaranteed returns, and we clearly state the risks involved in trading. Read our review page and Risk Disclaimer for a straightforward look at what the platform does and does not do.",
      },
      {
        q: "What Types Of Investors Is Quantum Prime Profit Suitable For?",
        a: "The platform can suit a wide range of investors: beginners who are still learning how markets work, experienced traders who want to speed up their research, and investors who prefer to understand why a market might move before they act.",
      },
      {
        q: "Is Quantum Prime Profit A Broker?",
        a: "No. Quantum Prime Profit is not a broker, investment adviser or financial services provider. It does not execute trades or hold funds. It provides informational tools and market research to support your own decisions.",
      },
    ],
  },
  {
    title: "AI Trading Questions",
    items: [
      {
        q: "What Is AI Trading?",
        a: "AI trading means using artificial intelligence to support market research and analysis. Instead of reviewing every chart by hand, AI processes large amounts of market information quickly and highlights patterns, trends and possible signals.",
      },
      {
        q: "Does AI Trading Work?",
        a: "AI trading tools can help you research faster and notice patterns you might otherwise miss, but they cannot predict the future. AI provides information and analysis — the decision, and the risk, always sit with you.",
      },
      {
        q: "Can AI Predict The Market?",
        a: "No. No tool can tell you with certainty what a market will do next. AI projections are estimates based on past data, not guarantees of future results.",
      },
      {
        q: "What Are The Limits Of AI Trading?",
        a: "AI can't predict the future, markets are unpredictable, and AI insights can be wrong. Signals and patterns are possibilities, not facts. Always check them against your own research.",
      },
    ],
  },
  {
    title: "Trading Tool Questions",
    items: [
      {
        q: "What Features Does Quantum Prime Profit Offer?",
        a: "The platform offers a focused set of research tools: pattern recognition, risk management, AI crypto analysis, AI trend projection, market insights and trading research tools. See the Features page for details.",
      },
      {
        q: "How Does Pattern Recognition Help?",
        a: "AI scans price data for repeating shapes and structures that may signal a possible market setup. It points out patterns worth a closer look, so you can spend your time deciding whether they matter.",
      },
      {
        q: "How Does Risk Management Help?",
        a: "The platform brings risk into the conversation early. It helps you think about the downside, not just the upside, before you commit to any action.",
      },
    ],
  },
  {
    title: "Risk Questions",
    items: [
      {
        q: "Does Quantum Prime Profit Guarantee Profits?",
        a: "No. Quantum Prime Profit does not guarantee profits, returns or any particular outcome. Trading and investing involve risk, including the possible loss of capital.",
      },
      {
        q: "Is AI Generated Information Reliable?",
        a: "AI generated information, insights and signals are provided for informational purposes only. They are not guaranteed to be accurate, complete or suitable for your situation, and they should not be treated as financial advice.",
      },
      {
        q: "What Risks Should I Understand?",
        a: "Trading and investing involve risk, including the possible loss of all of the money you put in. Past performance does not guarantee future results. Read our Risk Disclaimer before getting started.",
      },
    ],
  },
  {
    title: "Account And Getting Started Questions",
    items: [
      {
        q: "Is There An AI Trading App?",
        a: "Yes. Quantum Prime Profit is fully responsive and works on smartphones, tablets and desktops, so you can review markets and manage your research on the go.",
      },
      {
        q: "Do I Need Experience To Use Quantum Prime Profit?",
        a: "No. The platform is built for investors of every level, with plain language summaries for beginners and faster research tools for experienced traders.",
      },
      {
        q: "How Do I Get Started With Quantum Prime Profit?",
        a: "Getting started is simple: visit our registration page, enter your details, and our team will be in touch with the next steps. Registration is free, and no payment is required to create an account.",
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        crumb="FAQ"
        title="Frequently Asked Questions"
        sub="Clear, honest answers to the questions people ask most about Quantum Prime Profit, AI trading and market research."
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-4xl space-y-14 px-4 sm:px-6 lg:px-8">
          {GROUPS.map((group) => (
            <div key={group.title}>
              <h2 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">
                {group.title}
              </h2>
              <div className="mt-6 space-y-4">
                {group.items.map(({ q, a }) => (
                  <div key={q} className="rounded-lg border border-line bg-white p-6">
                    <h3 className="font-semibold text-ink-900">{q}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-500">{a}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Still have questions */}
      <section className="bg-mist px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-4xl">
            Still Have Questions?
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-ink-500">
            If you can&apos;t find the answer you&apos;re looking for, get in touch and
            our team will be happy to help.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center rounded-md border-2 border-ink-900 bg-ink-900 px-8 text-sm font-medium text-white"
            >
              Contact Us
            </Link>
            <Link
              href="/how-it-works"
              className="inline-flex h-12 items-center justify-center rounded-md border-2 border-line bg-white px-8 text-sm font-medium text-ink-900"
            >
              See How It Works
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
