import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Risk Disclaimer | Quantum Prime Profit",
  description:
    "Trading and investing involve risk. Read the Quantum Prime Profit risk disclaimer — past performance, AI generated information, and what it means for you.",
  alternates: {
    canonical: "https://quantum-primeprofit.net/risk-disclaimer",
  },
};

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-xl font-bold text-ink-900 sm:text-2xl">{title}</h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-ink-500">{children}</div>
    </section>
  );
}

export default function RiskDisclaimerPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        crumb="Risk Disclaimer"
        title="Risk Disclaimer"
        sub="Trading and investing involve risk. Please take a moment to understand what that means before using this website."
      />

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-5xl space-y-12 px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-ink-500">Last updated: October 2026</p>

          <Block title="Trading Involves Risk">
            <p>
              Trading and investing in financial markets involve risk, including the
              possible loss of all of the money you put in. The value of investments can
              go down as well as up, and you may get back less than you invested.
            </p>
          </Block>

          <Block title="Past Performance Does Not Guarantee Future Results">
            <p>
              Any past performance shown or discussed on this website is not a reliable
              indicator of future performance. Markets change, and historical results
              should never be treated as a promise of what will happen next.
            </p>
          </Block>

          <Block title="AI Generated Information Is Not Guaranteed Advice">
            <p>
              AI generated information, insights and signals on this website are provided
              for informational purposes only. They are not guaranteed to be accurate,
              complete or suitable for your situation, and they should not be treated as
              financial advice.
            </p>
          </Block>

          <Block title="Do Your Own Research">
            <p>
              You should always conduct your own research before making any financial
              decision. The tools and content we provide are a starting point, not a
              substitute for your own judgement.
            </p>
          </Block>

          <Block title="Consider Your Financial Circumstances">
            <p>
              Before trading or investing, consider your own financial situation,
              objectives and tolerance for risk. Never risk money you cannot afford to
              lose.
            </p>
          </Block>

          <Block title="Professional Advice May Be Appropriate">
            <p>
              If you are unsure whether a particular investment or trading strategy is
              right for you, consider seeking advice from a licensed financial adviser or
              other qualified professional.
            </p>
          </Block>

          <Block title="No Guarantees">
            <p>
              Quantum Prime Profit does not guarantee profits, returns or any particular
              outcome. No automated tool or AI system can remove the risk that comes with
              financial markets.
            </p>
          </Block>

          <Block title="Questions">
            <p>
              If you have any questions about this disclaimer, please reach out through{" "}
              <Link href="/contact" className="text-brand-800 underline hover:text-brand-700">
                our contact page
              </Link>
              .
            </p>
          </Block>
        </div>
      </section>
    </>
  );
}
