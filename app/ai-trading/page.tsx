import type { Metadata } from "next";
import Link from "next/link";
import { Card, PageHero } from "@/components/ui";
import {
  BotIcon,
  ChartIcon,
  CheckIcon,
  EyeIcon,
  FileTextIcon,
  ShieldIcon,
  TrendingUpIcon,
  ZapIcon,
} from "@/components/icons";

export const metadata: Metadata = {
  title: "What Is AI Trading & How Does It Work? | Quantum Prime Profit",
  description:
    "AI trading uses artificial intelligence to help you research crypto markets faster, spot possible patterns and make more informed decisions. Learn how it works, its benefits and its limits.",
  alternates: {
    canonical: "https://quantum-primeprofit.net/ai-trading",
  },
};

export default function AiTradingPage() {
  return (
    <>
      <PageHero
        eyebrow="AI Trading"
        crumb="AI Trading"
        title="AI Trading"
        sub="AI trading uses technology to help you research markets faster, spot possible patterns, and make more informed decisions. Here's how it works, what it can do, and where its limits are."
      />

      {/* What is AI trading */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">What Is AI Trading?</h2>
          <p className="mt-5 leading-relaxed text-ink-500">
            AI trading means using artificial intelligence to support the way you research
            and understand financial markets. Rather than manually working through every
            chart and data point, AI can process market information quickly and surface
            the parts most likely to matter.
          </p>
          <p className="mt-4 leading-relaxed text-ink-500">
            The goal is simple: help you see patterns, trends and risks more clearly, so
            you can make decisions with better information behind them. AI trading is a
            support tool. It does not trade for you, and it does not remove the need for
            your own judgement.
          </p>
          <p className="mt-4 leading-relaxed text-ink-500">
            At its core, AI trading is about turning a large amount of market information
            into something clearer and easier to act on.
          </p>
        </div>
      </section>

      {/* How AI trading works */}
      <section className="bg-mist py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-4xl">
              How AI Trading Works
            </h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              Most AI trading tools follow the same three stage process.
            </p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              {
                num: "1",
                icon: ChartIcon,
                title: "Collect Market Data",
                text: "AI pulls together price history, market movements and other relevant information into one place.",
              },
              {
                num: "2",
                icon: BotIcon,
                title: "Analyse For Patterns And Trends",
                text: "The AI scans the data for repeating patterns, momentum shifts and possible signals.",
              },
              {
                num: "3",
                icon: FileTextIcon,
                title: "Present Clear Insights",
                text: "You get plain language summaries and signals to review, so you can decide what to do next.",
              },
            ].map(({ num, icon: Icon, title, text }) => (
              <div key={num} className="rounded-lg border border-line bg-white p-8">
                <span className="flex h-10 w-10 items-center justify-center rounded-md bg-brand-500 text-base font-bold text-ink-900">
                  {num}
                </span>
                <h3 className="mt-4 font-semibold text-ink-900">{title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-500">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-4xl">
              AI Trading Benefits
            </h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              AI trading tools don&apos;t replace your judgement. They help you do your
              best thinking, faster.
            </p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Card icon={ZapIcon} title="Faster Research">
              Work through far more market information in a fraction of the time it takes by hand.
            </Card>
            <Card icon={TrendingUpIcon} title="Pattern Detection">
              Notice possible patterns and setups that are easy to miss during manual review.
            </Card>
            <Card icon={EyeIcon} title="Trend Awareness">
              Understand the general direction of a market with clear, easy to read signals.
            </Card>
            <Card icon={ShieldIcon} title="Risk Focus">
              Bring potential risk into the conversation early, before you make a decision.
            </Card>
            <Card icon={FileTextIcon} title="Organised Information">
              Keep your research in one clear, structured place instead of scattered across tabs.
            </Card>
            <Card icon={CheckIcon} title="Consistent Process">
              Follow a repeatable process instead of reacting to market noise.
            </Card>
          </div>
        </div>
      </section>

      {/* AI trading features */}
      <section className="bg-mist py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-4xl">
              AI Trading Features
            </h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              A focused set of tools built around patterns, trends, risk and clear analysis.
            </p>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {[
              {
                icon: BotIcon,
                title: "AI Crypto Analysis",
                text: "Review crypto and market information in one place. AI brings the data together and presents it in a clear, organised way, so you spend less time hunting and more time understanding.",
              },
              {
                icon: TrendingUpIcon,
                title: "Pattern Recognition",
                text: "AI scans price data for repeating shapes and structures that may signal a possible market setup. It helps you notice patterns you might otherwise miss, so you can decide whether they're worth acting on.",
              },
              {
                icon: ChartIcon,
                title: "Trend Projection",
                text: "Trend tools help you understand the possible direction of a market based on recent price behaviour. Projections are informational, never guaranteed, and always worth combining with your own research.",
              },
              {
                icon: ShieldIcon,
                title: "Risk Management",
                text: "Good trading is as much about managing downside as chasing upside. Quantum Prime Profit helps you consider potential risk before you commit, so your decisions are grounded in the full picture.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-lg border border-line bg-white p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-brand-500/10 text-brand-600">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-ink-900">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-500">{text}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              href="/features"
              className="inline-flex h-12 items-center justify-center rounded-md border-2 border-ink-900 bg-ink-900 px-8 text-sm font-medium text-white"
            >
              See All Features In Detail
            </Link>
          </div>
        </div>
      </section>

      {/* Limitations */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-4xl">
              AI Trading Limitations
            </h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              AI trading tools are useful, but they are not magic. It&apos;s worth being
              clear about what they can&apos;t do.
            </p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "AI Can't Predict The Future",
                text: "No tool can tell you with certainty what a market will do next. Projections are estimates, not guarantees.",
              },
              {
                title: "Markets Are Unpredictable",
                text: "Unexpected events can move markets in ways no model can anticipate. Risk is always present.",
              },
              {
                title: "AI Insights Can Be Wrong",
                text: "Signals and patterns are possibilities, not facts. Always check them against your own research.",
              },
            ].map(({ title, text }) => (
              <div key={title} className="rounded-lg border border-line bg-white p-8 text-center">
                <ShieldIcon className="mx-auto h-9 w-9 text-brand-600" />
                <h3 className="mt-4 text-lg font-semibold text-ink-900">{title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-500">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Right for you */}
      <section className="bg-mist py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-lg border border-line bg-white p-8">
            <h2 className="text-2xl font-bold text-ink-900">Is AI Trading Right For You?</h2>
            <h3 className="mt-6 font-semibold text-mint-700">It Might Suit You If</h3>
            <ul className="mt-4 space-y-3">
              {[
                "You like doing your own research before you act",
                "You want a faster way to review market information",
                "You value organised, plain language insights",
                "You understand that risk is part of trading",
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
            <h3 className="mt-6 font-semibold text-pink-700">It Might Not Suit You If</h3>
            <ul className="mt-4 space-y-3">
              {[
                "You expect guaranteed returns",
                "You want a tool that trades automatically for you",
                "You are not comfortable with any risk",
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

      {/* Mini FAQ */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold tracking-tight text-ink-900 sm:text-4xl">
            AI Trading FAQs
          </h2>
          <div className="mt-10 space-y-4">
            {[
              {
                q: "Does AI trading work?",
                a: "AI trading tools can help you research faster and notice patterns you might otherwise miss, but they cannot predict the future. AI provides information and analysis. The decision, and the risk, always sit with you.",
              },
              {
                q: "Is there an AI trading app?",
                a: "Yes. Quantum Prime Profit is fully responsive and works on smartphones, tablets and desktops, so you can review markets and research on the go.",
              },
              {
                q: "Are AI trading apps legit?",
                a: "Many AI trading tools are legitimate research platforms, but it pays to be careful. Look for clear risk information, honest language, and no promises of guaranteed profits. Read our Risk Disclaimer for more.",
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
            Ready To Explore AI Trading?
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-ink-500">
            Discover practical AI powered tools for crypto market analysis and trading
            research.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/register"
              className="inline-flex h-12 items-center justify-center rounded-md border-2 border-ink-900 bg-ink-900 px-8 text-sm font-medium text-white"
            >
              Get Started
            </Link>
            <Link
              href="/quantum-prime-profit-review"
              className="inline-flex h-12 items-center justify-center rounded-md border-2 border-line bg-white px-8 text-sm font-medium text-ink-900"
            >
              Read The Review
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
