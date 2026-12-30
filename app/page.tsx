import type { ReactNode } from "react";
import Link from "next/link";
import SignupForm from "@/components/SignupForm";
import Faq from "@/components/Faq";
import {
  ArrowRightIcon,
  BellIcon,
  BotIcon,
  ChartIcon,
  CheckIcon,
  CoinsIcon,
  EyeIcon,
  FileTextIcon,
  ShieldIcon,
  TrendingUpIcon,
  UsersIcon,
  ZapIcon,
} from "@/components/icons";

/* ------------------------------ Section pieces ----------------------------- */

function SectionHeading({
  title,
  sub,
}: {
  title: ReactNode;
  sub?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <h2 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-4xl">{title}</h2>
      {sub && <p className="mt-4 leading-relaxed text-ink-500">{sub}</p>}
    </div>
  );
}

function Card({
  icon: Icon,
  title,
  children,
}: {
  icon: (props: React.ComponentProps<typeof ShieldIcon>) => ReactNode;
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

/* ---------------------------------- Hero ---------------------------------- */

function Hero() {
  return (
    <section id="home" className="hero-tint">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-14 sm:px-6 md:grid-cols-2 lg:gap-14 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="text-center md:text-left">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-500">
            AI-Powered Crypto Trading
          </p>
          <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl xl:text-[3.4rem]">
            Trade Smarter.
            <br />
            Invest Confidently.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg md:mx-0">
            Quantum Prime Profit combines advanced AI algorithms with real-time market data
            to generate trading signals and insights around the clock — so you can trade
            crypto with confidence, any time of day.
          </p>
          <div className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center md:justify-start">
            <a
              href="#register"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-500 px-8 py-3.5 text-sm font-bold uppercase tracking-wide text-ink-900 hover:bg-brand-400"
            >
              Get Registered
              <ArrowRightIcon className="h-4 w-4" />
            </a>
            <Link
              href="/ai-trading"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/25 px-8 py-3.5 text-sm font-semibold text-white hover:border-brand-500 hover:text-brand-500"
            >
              Explore AI Trading
            </Link>
          </div>
          <ul className="mt-10 flex flex-col items-center gap-2.5 text-sm text-white/60 md:items-start">
            <li className="flex items-center gap-2">
              <CheckIcon className="h-4 w-4 text-brand-500" />
              Information and analysis, not financial advice
            </li>
            <li className="flex items-center gap-2">
              <CheckIcon className="h-4 w-4 text-brand-500" />
              You stay in control of your decisions
            </li>
            <li className="flex items-center gap-2">
              <CheckIcon className="h-4 w-4 text-brand-500" />
              Clear risk information included
            </li>
          </ul>
        </div>

        <div id="register" className="scroll-mt-24">
          <SignupForm />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- Page sections ----------------------------- */

function PracticalTools() {
  const tools = [
    {
      icon: ChartIcon,
      title: "Market Analysis",
      text: "Bring market information together so you can see the bigger picture without digging through endless charts.",
    },
    {
      icon: TrendingUpIcon,
      title: "Pattern Recognition",
      text: "Spot possible patterns and setups that are easy to miss when you review markets by hand.",
    },
    {
      icon: EyeIcon,
      title: "Trend Insights",
      text: "Understand the general direction of a market with clear, easy to read signals.",
    },
    {
      icon: ShieldIcon,
      title: "Risk Awareness",
      text: "See potential risk factors before you act, so your decisions are more considered.",
    },
    {
      icon: FileTextIcon,
      title: "Trading Research",
      text: "Organise your research in one place and spend less time chasing scattered information.",
    },
    {
      icon: BotIcon,
      title: "Clear Information",
      text: "Plain language summaries that help you understand what the data is actually telling you.",
    },
  ];

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Practical Tools For Clearer Market Decisions"
          sub="Quantum Prime Profit is built around one idea: making market research easier to understand, so you can act with more confidence."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map(({ icon, title, text }) => (
            <Card key={title} icon={icon} title={title}>
              {text}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhatIsQpp() {
  return (
    <section className="bg-mist py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-4xl">
            What Is Quantum Prime Profit?
          </h2>
          <p className="mt-6 leading-relaxed text-ink-500">
            Quantum Prime Profit is a set of AI assisted tools that help you research and
            understand crypto markets. Instead of scrolling through endless charts and
            headlines, the platform organises market data, highlights possible patterns,
            and presents it in plain English.
          </p>
          <p className="mt-4 leading-relaxed text-ink-500">
            It focuses on three things: bringing market information together, spotting
            possible patterns and trends, and flagging risk so you can make more informed
            choices. You can use it to review cryptocurrencies, market trends and price
            movements, depending on the data sources available. The platform supports
            your research. It doesn&apos;t make decisions for you.
          </p>
        </div>
        <ul className="mx-auto w-full max-w-md space-y-4">
          {[
            { icon: BotIcon, title: "Tools for research, not financial advice" },
            { icon: CheckIcon, title: "You always make the final call" },
            { icon: FileTextIcon, title: "Plain language, no walls of jargon" },
          ].map(({ icon: Icon, title }) => (
            <li
              key={title}
              className="flex items-center gap-4 rounded-lg border border-line bg-white p-5"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-brand-500/10 text-brand-600">
                <Icon className="h-5 w-5" />
              </span>
              <p className="font-semibold text-ink-900">{title}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function HowToUse() {
  const steps = [
    {
      title: "Explore The Market",
      text: "Look through the crypto markets and assets that interest you, and get comfortable with the layout.",
    },
    {
      title: "Analyse Market Patterns",
      text: "Use the platform's tools to review price patterns and market structure.",
    },
    {
      title: "Review AI Based Insights",
      text: "Read the AI assisted summaries and signals to understand what the data suggests.",
    },
    {
      title: "Consider Risk",
      text: "Think about the downside, not just the upside, before you take any action.",
    },
    {
      title: "Make Your Own Decision",
      text: "Use everything you've learned to make a choice that suits your own goals and circumstances.",
    },
  ];

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="How To Use Quantum Prime Profit To Trade Crypto"
          sub="Five simple steps. The tools support your research, but every decision stays with you."
        />
        <ol className="mx-auto mt-14 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, i) => (
            <li key={step.title} className="relative rounded-lg border border-line bg-white p-6">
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
  );
}

function ResearchTools() {
  const tools = [
    {
      icon: TrendingUpIcon,
      title: "Pattern Recognition",
      text: "AI can scan price data for repeating shapes and structures that may signal a possible market setup. It helps you notice patterns you might otherwise miss, so you can decide whether they're worth acting on.",
      points: ["Spot possible chart patterns", "Review setups faster", "Use patterns as a starting point"],
    },
    {
      icon: ShieldIcon,
      title: "Risk Management",
      text: "Good trading is as much about managing downside as chasing upside. Quantum Prime Profit helps you consider potential risk before you commit, so your decisions are grounded in the full picture.",
      points: ["Consider risk before acting", "Understand possible downside", "Trade with more confidence"],
    },
    {
      icon: BotIcon,
      title: "AI Crypto Analysis",
      text: "AI assisted analysis can help you review crypto and market information in one place. Instead of jumping between sources, you get a clearer, organised view of the data that matters.",
      points: ["Review markets efficiently", "Bring data together", "Clear, organised summaries"],
    },
    {
      icon: ChartIcon,
      title: "AI Trend Projection",
      text: "Trend tools help you understand the possible direction of a market based on recent price behaviour. Projections are informational, never guaranteed, and always worth combining with your own research.",
      points: ["Understand market direction", "Spot momentum shifts", "Informational, not guaranteed"],
    },
  ];

  return (
    <section className="bg-mist py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="A Focused Set Of Research Tools"
          sub="Built around patterns, trends, risk and clear analysis. Nothing more than you need."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {tools.map(({ icon: Icon, title, text, points }) => (
            <div key={title} className="rounded-lg border border-line bg-white p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-md bg-brand-500/10 text-brand-600">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-ink-900">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-500">{text}</p>
              <ul className="mt-4 space-y-2">
                {points.map((point) => (
                  <li key={point} className="flex items-center gap-2.5 text-sm text-ink-700">
                    <CheckIcon className="h-4 w-4 shrink-0 text-brand-600" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link
            href="/features"
            className="inline-flex h-12 items-center justify-center rounded-md border-2 border-ink-900 bg-ink-900 px-8 text-sm font-medium text-white"
          >
            Explore All Features
          </Link>
        </div>
      </div>
    </section>
  );
}

function WhatIsAiTrading() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <SectionHeading title="What Is AI Trading?" />
        <p className="mt-6 leading-relaxed text-ink-500">
          AI trading means using artificial intelligence to help with market research and
          analysis. Instead of a person manually reviewing every chart, AI can process
          large amounts of market information quickly and highlight the parts that might
          matter.
        </p>
        <p className="mt-4 leading-relaxed text-ink-500">
          AI tools can assist with pattern recognition, trend analysis and organising
          data. They can process far more information than a person realistically could,
          and they can surface it in a way that&apos;s easier to act on. But AI can&apos;t
          see the future. Markets are unpredictable, and no tool can guarantee an outcome.
          AI provides information and analysis. The decision, and the risk, always sit
          with you.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/ai-trading"
            className="inline-flex h-12 items-center justify-center rounded-md border-2 border-ink-900 bg-ink-900 px-8 text-sm font-medium text-white"
          >
            Explore AI Trading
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
  );
}

function WhyAiTools() {
  const items = [
    { icon: ZapIcon, title: "Faster Market Research", text: "Cover more ground in less time and focus on the opportunities that look most relevant." },
    { icon: TrendingUpIcon, title: "Pattern Analysis", text: "Let AI scan for patterns so you can spend your time thinking, not sorting." },
    { icon: FileTextIcon, title: "Better Organisation", text: "Keep your research in one clear, structured place instead of scattered across tabs." },
    { icon: EyeIcon, title: "Trend Monitoring", text: "Stay aware of how markets are moving without constant manual checking." },
    { icon: ShieldIcon, title: "Risk Awareness", text: "Bring risk into the conversation early, before you make a decision." },
    { icon: CheckIcon, title: "Structured Decisions", text: "Follow a clearer process instead of reacting to market noise." },
  ];

  return (
    <section className="bg-mist py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Why Use AI Trading Tools?"
          sub="AI trading tools don't replace your judgement. They help you do your best thinking, faster."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ icon, title, text }) => (
            <Card key={title} icon={icon} title={title}>
              {text}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowQppWorks() {
  const stages = [
    { icon: ChartIcon, title: "Market Data", text: "The platform gathers and organises market information." },
    { icon: BotIcon, title: "AI Analysis", text: "AI reviews the data for patterns, trends and signals." },
    { icon: BellIcon, title: "Trading Insights", text: "You get clear, plain language insights to review." },
    { icon: CheckIcon, title: "Your Decision", text: "You decide what to do, based on your own research and risk." },
  ];

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="How Quantum Prime Profit Works"
          sub="Four simple stages, from raw market data to your own informed decision."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stages.map(({ icon: Icon, title, text }) => (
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
  );
}

function TopTraders() {
  const traders = [
    {
      initials: "MD",
      avatar: "bg-brand-500 text-ink-900",
      name: "Marcus D.",
      change: "+15.14%",
      risk: 5,
      riskClass: "border-sun-800 text-sun-800",
    },
    {
      initials: "AK",
      avatar: "bg-pink-700 text-white",
      name: "Alina K.",
      change: "+3.85%",
      risk: 3,
      riskClass: "border-mint-700 text-mint-700",
    },
    {
      initials: "LB",
      avatar: "bg-mint-700 text-white",
      name: "Leo B.",
      change: "-1.87%",
      risk: 5,
      riskClass: "border-mint-700 text-mint-700",
    },
  ];

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section title — centered at the top */}
        <h2 className="text-center text-2xl font-semibold leading-[30px] text-ink-500 sm:text-3xl sm:leading-[40px]">
          Try something new on
          <br />
          Quantum Prime Profit
        </h2>

        {/* Follow text + trader rows + phone mock */}
        <div className="mt-10 grid gap-10 md:grid-cols-[1fr_auto] md:gap-2">
          <div className="text-center md:text-left">
            <h3 className="text-3xl font-bold leading-[36px] text-ink-900 sm:text-4xl sm:leading-[40px]">Follow</h3>
            <p className="mt-3 text-sm leading-[22px] text-ink-500">
              Tired of trading crypto 24/7? Follow top performers seamlessly and
              transparently — see their 7-day results and risk rating at a glance.
            </p>

            {/* Trader rows — bare, no card border (like the reference) */}
            <div className="mt-5 space-y-2.5">
              {traders.map((t) => (
                <div key={t.name} className="flex items-start">
                  <span
                    className={`mr-2.5 flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-[10px] text-sm font-bold ${t.avatar}`}
                  >
                    {t.initials}
                  </span>
                  <div className="grid flex-1 grid-cols-[1.75fr_1fr] gap-x-2.5 gap-y-4 px-2.5 py-1.5">
                    <div className="min-w-0">
                      <p className="truncate text-base font-medium text-ink-900">{t.name}</p>
                      <p className="mt-1 text-[30px] font-semibold leading-[38px] text-brand-800">
                        {t.change}
                      </p>
                      <p className="text-sm text-pink-700">Past 7 Days</p>
                    </div>
                    <div className="flex flex-col items-center justify-center border-l border-dashed border-ink-500 px-2.5">
                      <span
                        className={`rounded-md border-2 px-2.5 py-0.5 text-[30px] font-semibold leading-[40px] ${t.riskClass}`}
                      >
                        {t.risk}
                      </span>
                      <span className="mt-2.5 text-sm font-medium text-ink-500">RISK</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/features"
              className="mt-5 inline-flex h-12 items-center justify-center rounded-md border-2 border-ink-900 bg-ink-900 px-8 text-sm font-medium text-white"
            >
              See All Features
            </Link>
          </div>

          {/* Static phone mock standing in for the reference's app GIF */}
          <div className="flex items-center justify-center md:justify-end">
            <div className="w-56 shrink-0 rounded-[2rem] border-8 border-ink-900 bg-white px-4 py-4 shadow-xl shadow-ink-900/10">
              <div className="mx-auto h-1.5 w-16 rounded-full bg-line" aria-hidden />
              <p className="mt-3 text-center text-xs font-bold text-ink-900">Top Traders</p>
              <div className="mt-3 space-y-2.5">
                {traders.map((t) => (
                  <div key={t.name} className="flex items-center gap-2.5">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${t.avatar}`}
                    >
                      {t.initials}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-medium text-ink-900">{t.name}</p>
                      <p className="text-[10px] text-ink-500">Past 7 Days</p>
                    </div>
                    <p className="text-xs font-bold text-brand-800">{t.change}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-md bg-brand-500 py-1.5 text-center text-xs font-bold text-ink-900">
                Follow All
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TradeSection() {
  const markets = [
    { sym: "B", name: "BTC / USD", sub: "$67,284.50", change: "+2.4%", up: true },
    { sym: "E", name: "ETH / USD", sub: "$3,412.80", change: "+1.8%", up: true },
    { sym: "S", name: "SOL / USD", sub: "$152.30", change: "-0.6%", up: false },
    { sym: "N", name: "BNB / USD", sub: "$584.10", change: "+0.9%", up: true },
  ];

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[7fr_5fr] lg:px-8">
        {/* Phone-style trade visual — left, first */}
        <div className="flex items-center justify-center">
          <div className="w-64 shrink-0 rounded-[2rem] border-8 border-ink-900 bg-white px-4 py-4 shadow-xl shadow-ink-900/10">
            <div className="mx-auto h-1.5 w-16 rounded-full bg-line" aria-hidden />
            <p className="mt-3 text-center text-xs font-bold text-ink-900">Live Markets</p>
            <div className="mt-3 space-y-2.5">
              {markets.map((m) => (
                <div key={m.name} className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-500/10 text-[11px] font-bold text-brand-800">
                    {m.sym}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-medium text-ink-900">{m.name}</p>
                    <p className="text-[10px] text-ink-500">{m.sub}</p>
                  </div>
                  <p className={`text-xs font-bold ${m.up ? "text-mint-700" : "text-pink-700"}`}>
                    {m.change}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-md bg-brand-500 py-1.5 text-center text-xs font-bold text-ink-900">
              Start Trading
            </div>
          </div>
        </div>

        {/* Text — right */}
        <div className="text-center lg:text-left">
          <h2 className="text-3xl font-bold leading-[36px] text-ink-900 sm:text-4xl sm:leading-[40px]">Trade</h2>
          <p className="mt-3 text-sm leading-[22px] text-ink-500">
            AI knows what you really want to trade. We want to make trading easy again —
            live charts, BUY / SELL guidance, price alerts and portfolio tracking, all on
            one clean dashboard.
          </p>
          <Link
            href="/features"
            className="mt-5 inline-flex h-12 items-center justify-center rounded-md border-2 border-ink-900 bg-ink-900 px-8 text-sm font-medium text-white"
          >
            Explore Trading Tools
          </Link>
        </div>
      </div>
    </section>
  );
}

function EarnSection() {
  const rewards = [
    { icon: CoinsIcon, title: "HODL Interest", sub: "Up to 2% annually", value: "+2%", up: true },
    { icon: UsersIcon, title: "Invite Friends", sub: "Earn referral rewards", value: "+20%", up: true },
    { icon: BellIcon, title: "Daily Rewards", sub: "Open every day", value: "+$20", up: true },
    { icon: TrendingUpIcon, title: "AI Signals", sub: "Trade anytime", value: "Anytime", up: true },
  ];

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:px-8">
        {/* Text — left, first */}
        <div className="text-center lg:text-left">
          <h2 className="text-3xl font-bold leading-[36px] text-ink-900 sm:text-4xl sm:leading-[40px]">Earn</h2>
          <p className="mt-3 text-sm leading-[22px] text-ink-500">
            <strong className="font-semibold">Earn</strong> with AI trade signals.
            <br />
            <strong className="font-semibold">Earn</strong> by HODLing your crypto.
            <br />
            <strong className="font-semibold">Earn</strong> by inviting friends.
            <br />
            <strong className="font-semibold">Earn</strong> by trading.
            <br />
            <strong className="font-semibold">Earn. Anytime.</strong>
          </p>
          <Link
            href="/how-it-works"
            className="mt-5 inline-flex h-12 items-center justify-center rounded-md border-2 border-ink-900 bg-ink-900 px-8 text-sm font-medium text-white"
          >
            See How It Works
          </Link>
        </div>

        {/* Earn visual — right, hugging the content column */}
        <div className="flex items-center justify-center">
          <div className="w-64 shrink-0 rounded-[2rem] border-8 border-ink-900 bg-white px-4 py-4 shadow-xl shadow-ink-900/10">
            <div className="mx-auto h-1.5 w-16 rounded-full bg-line" aria-hidden />
            <p className="mt-3 text-center text-xs font-bold text-ink-900">Ways to Earn</p>
            <div className="mt-3 space-y-2.5">
              {rewards.map(({ icon: Icon, title, sub, value, up }) => (
                <div key={title} className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-500/10 text-brand-600">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-medium text-ink-900">{title}</p>
                    <p className="text-[10px] text-ink-500">{sub}</p>
                  </div>
                  <p className={`text-xs font-bold ${up ? "text-mint-700" : "text-pink-700"}`}>
                    {value}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-md bg-brand-500 py-1.5 text-center text-xs font-bold text-ink-900">
              Start Earning
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CloserLook() {
  return (
    <section className="bg-mist py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <SectionHeading title="Want A Closer Look First?" />
        <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-ink-500">
          Our review page walks through what Quantum Prime Profit is, how it works, who
          it&apos;s for, and the things worth considering. It&apos;s an honest look at the
          platform, not a sales pitch.
        </p>
        <div className="mt-9">
          <Link
            href="/quantum-prime-profit-review"
            className="inline-flex h-12 items-center justify-center whitespace-nowrap rounded-md border-2 border-ink-900 bg-ink-900 px-4 text-xs font-medium text-white sm:px-8 sm:text-sm"
          >
            Read The Quantum Prime Profit Review
          </Link>
        </div>
      </div>
    </section>
  );
}

function GlobalInvestors() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="text-center lg:text-left">
          <h2 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-4xl">
            Built With Global Investors In Mind
          </h2>
          <p className="mt-5 leading-relaxed text-ink-500">
            Investors around the world approach the market in their own way, and Quantum
            Prime Profit reflects that. The platform is designed for people who want to
            understand crypto markets, research global assets, and make considered
            decisions.
          </p>
          <p className="mt-4 leading-relaxed text-ink-500">
            Whether you&apos;re tracking Bitcoin, Ethereum or a wider basket of digital
            assets, the tools help you bring the information together — in clear, plain
            language — wherever you are in the world.
          </p>
          <div className="mt-8 flex justify-center lg:justify-start">
            <Link
              href="/register"
              className="inline-flex h-12 items-center justify-center rounded-md border-2 border-ink-900 bg-ink-900 px-8 text-sm font-medium text-white"
            >
              Get Started
            </Link>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            { icon: ChartIcon, title: "Global Market Coverage", text: "Review crypto markets and assets from around the world." },
            { icon: BotIcon, title: "AI In Plain Language", text: "Clear summaries you can actually understand." },
            { icon: ShieldIcon, title: "Risk First", text: "Potential downsides flagged before you act." },
            { icon: CheckIcon, title: "You Stay In Charge", text: "Every decision remains yours to make." },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-lg border border-line bg-white p-6">
              <Icon className="h-8 w-8 text-brand-600" />
              <h3 className="mt-4 font-semibold text-ink-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section className="bg-mist py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Frequently Asked Questions"
          sub="Clear, honest answers to the questions people ask most about Quantum Prime Profit and AI trading."
        />
        <div className="mt-12">
          <Faq />
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-4xl">
          Ready To Explore AI Trading?
        </h2>
        <p className="mx-auto mt-4 max-w-xl leading-relaxed text-ink-500">
          Discover practical AI powered tools for crypto market analysis and trading
          research.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="https://vectorai360.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-brand-500 px-8 py-3.5 text-sm font-bold uppercase tracking-wide text-ink-900 hover:bg-brand-400"
          >
            Get Started
            <ArrowRightIcon className="h-4 w-4" />
          </a>
          <Link
            href="/quantum-prime-profit-review"
            className="inline-flex h-12 items-center justify-center rounded-md border-2 border-line bg-white px-8 text-sm font-medium text-ink-900"
          >
            Read The Review
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------- Page ---------------------------------- */

export default function Home() {
  return (
    <>
      <Hero />
      <PracticalTools />
      <WhatIsQpp />
      <HowToUse />
      <ResearchTools />
      <WhatIsAiTrading />
      <WhyAiTools />
      <HowQppWorks />
      <TopTraders />
      <TradeSection />
      <EarnSection />
      <CloserLook />
      <GlobalInvestors />
      <FaqSection />
      <FinalCta />
    </>
  );
}
