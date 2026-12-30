import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui";
import {
  BotIcon,
  ChartIcon,
  CheckIcon,
  EyeIcon,
  FileTextIcon,
  ShieldIcon,
  TrendingUpIcon,
} from "@/components/icons";

export const metadata: Metadata = {
  title: "Quantum Prime Profit Features | Pattern Recognition And Risk Tools",
  description:
    "Explore the Quantum Prime Profit AI trading features — pattern recognition, risk management, AI crypto analysis, trend projection, market insights and trading research tools.",
  alternates: {
    canonical: "https://quantum-primeprofit.net/features",
  },
};

const FEATURES = [
  {
    icon: TrendingUpIcon,
    title: "Pattern Recognition",
    text: "Pattern recognition is one of the most practical uses of AI in trading. AI can scan large amounts of price data and pick out repeating shapes and structures that might signal a possible market setup. Instead of manually studying every chart, you get a head start. The tools point out patterns worth a closer look, so you can spend your time deciding whether they matter.",
    points: ["Spot possible chart patterns", "Review setups faster", "Use patterns as a starting point"],
    why: "Instead of manually studying every chart, you get a head start. The tools point out patterns worth a closer look, so you can spend your time deciding whether they matter.",
  },
  {
    icon: ShieldIcon,
    title: "Risk Management",
    text: "Good trading is as much about protecting your capital as it is about growing it. Quantum Prime Profit helps you consider potential risk before you commit, so your decisions are grounded in the full picture. By bringing risk into the conversation early, the platform helps you think about the downside, not just the upside.",
    points: ["Consider risk before acting", "Understand possible downside", "Trade with more confidence"],
    why: "By bringing risk into the conversation early, the platform helps you think about the downside, not just the upside.",
  },
  {
    icon: BotIcon,
    title: "AI Crypto Analysis",
    text: "AI assisted analysis can help you review crypto and market information in one place. Instead of jumping between sources, you get a clearer, organised view of the data that matters. The goal is simple: less time hunting for information, and more time understanding it.",
    points: ["Review markets efficiently", "Bring data together", "Clear, organised summaries"],
    why: "The goal is simple: less time hunting for information, and more time understanding it.",
  },
  {
    icon: ChartIcon,
    title: "AI Trend Projection",
    text: "Trend tools help you understand the possible direction of a market based on recent price behaviour. Projections are informational, never guaranteed, and always worth combining with your own research. Think of it as a compass, not a crystal ball. It points out possible directions, but the journey is still yours to plan.",
    points: ["Understand market direction", "Spot momentum shifts", "Informational, not guaranteed"],
    why: "Think of it as a compass, not a crystal ball. It points out possible directions, but the journey is still yours to plan.",
  },
  {
    icon: EyeIcon,
    title: "Market Insights",
    text: "Market insights bring together what's happening across markets into clear, digestible summaries. Rather than reading through endless headlines, you get the key points in one place. This helps you see the bigger picture and understand how different markets are moving, without the noise.",
    points: ["See the bigger picture", "Track market themes", "Stay informed without the noise"],
    why: "This helps you see the bigger picture and understand how different markets are moving, without the noise.",
  },
  {
    icon: FileTextIcon,
    title: "Trading Research Tools",
    text: "Research tools help you organise your analysis in one place. Keep notes, review watchlists and build a clearer picture of the markets that matter to you. Good research is the foundation of every considered decision. These tools are here to make that research easier.",
    points: ["Organise your research", "Keep everything in one place", "Review at your own pace"],
    why: "Good research is the foundation of every considered decision. These tools are here to make that research easier.",
  },
];

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        eyebrow="Features"
        crumb="Features"
        title="AI Trading Features"
        sub="A focused set of tools built around patterns, trends, risk and clear analysis. Here's what each one does, and how it can help you research markets."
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
            href="/how-it-works"
            className="inline-flex h-12 items-center justify-center rounded-md border-2 border-line bg-white px-8 text-sm font-medium text-ink-900"
          >
            See How It Works
          </Link>
        </div>
      </section>

      {/* Feature blocks */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-5xl space-y-16 px-4 sm:px-6 lg:px-8">
          {FEATURES.map(({ icon: Icon, title, text, points, why }) => (
            <div key={title}>
              <div className="grid items-start gap-8 lg:grid-cols-[1.2fr_1fr]">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-md bg-brand-500/10 text-brand-600">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h2 className="mt-5 text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">
                    {title}
                  </h2>
                  <p className="mt-4 leading-relaxed text-ink-500">{text}</p>
                </div>
                <div className="rounded-lg border border-line bg-mist p-6">
                  <ul className="space-y-3">
                    {points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-ink-700">
                        <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="mt-6 rounded-lg border border-line bg-white p-5">
                <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-brand-800">
                  Why It Helps
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{why}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-mist px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-4xl">
            Ready To Try These Tools?
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-ink-500">
            See how Quantum Prime Profit brings patterns, trends and risk together into
            one clear, organised view.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/register"
              className="inline-flex h-12 items-center justify-center rounded-md border-2 border-ink-900 bg-ink-900 px-8 text-sm font-medium text-white"
            >
              Get Started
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
