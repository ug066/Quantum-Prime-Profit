import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Terms And Conditions | Quantum Prime Profit",
  description:
    "These terms explain how the Quantum Prime Profit website may be used, your responsibilities, and the limits of the information we provide.",
  alternates: {
    canonical: "https://quantum-primeprofit.net/terms-and-conditions",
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

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        crumb="Terms And Conditions"
        title="Terms And Conditions"
        sub="These terms explain how this website may be used, your responsibilities, and the limits of the information we provide."
      />

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-5xl space-y-12 px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-ink-400">Last updated: October 2026</p>

          <Block title="1. Acceptance Of Terms">
            <p>
              By using this website, you agree to these Terms And Conditions. If you do
              not agree, please stop using the site.
            </p>
          </Block>

          <Block title="2. About The Platform">
            <p>
              Quantum Prime Profit provides informational tools and content about AI
              assisted trading, market analysis and research. The platform is not a
              broker, investment adviser or financial services provider, and it does not
              execute trades or hold funds.
            </p>
          </Block>

          <Block title="3. No Financial Advice">
            <p>
              Nothing on this website is personal financial advice. All content is
              provided for general information only and does not take into account your
              personal objectives, financial situation or needs.
            </p>
          </Block>

          <Block title="4. No Guarantees">
            <p>
              We do not guarantee profits, returns or any particular outcome from using
              our platform or the information we provide. Trading and investing involve
              risk.
            </p>
          </Block>

          <Block title="5. Your Responsibilities">
            <p>
              You are responsible for your own trading and investment decisions, and for
              the risk that comes with them. You should do your own research and, where
              appropriate, seek professional advice before acting.
            </p>
          </Block>

          <Block title="6. Intellectual Property">
            <p>
              All content on this website, including text, graphics, logos and design, is
              owned by or licensed to Quantum Prime Profit. You may not copy or reuse it
              without permission, except for personal, non commercial use.
            </p>
          </Block>

          <Block title="7. Acceptable Use">
            <p>
              You agree not to misuse this website, attempt to gain unauthorised access,
              or use it for any unlawful purpose.
            </p>
          </Block>

          <Block title="8. Limitation Of Liability">
            <p>
              To the extent permitted by law, Quantum Prime Profit is not liable for any
              loss or damage arising from your use of this website or reliance on its
              content.
            </p>
          </Block>

          <Block title="9. Third Party Services">
            <p>
              This website may reference or link to third party services. We are not
              responsible for those services or their content.
            </p>
          </Block>

          <Block title="10. Changes To These Terms">
            <p>
              We may update these terms from time to time. Any changes will be posted on
              this page with an updated date.
            </p>
          </Block>

          <Block title="11. Governing Law">
            <p>
              These terms are governed by the laws applicable to the jurisdiction in which
              Quantum Prime Profit operates. Any disputes are subject to the jurisdiction
              of the competent courts in that jurisdiction.
            </p>
          </Block>

          <Block title="12. Contact Us">
            <p>
              If you have any questions about these terms, please reach out through{" "}
              <Link href="/contact" className="text-brand-700 underline hover:text-brand-600">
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
