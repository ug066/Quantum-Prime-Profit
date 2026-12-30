import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Privacy Policy | Quantum Prime Profit",
  description:
    "This policy explains what information Quantum Prime Profit collects, how we use it, and the choices you have about your personal data.",
  alternates: {
    canonical: "https://quantum-primeprofit.net/privacy-policy",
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

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        crumb="Privacy Policy"
        title="Privacy Policy"
        sub="This policy explains what information we collect, how we use it, and the choices you have about your personal data."
      />

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-5xl space-y-12 px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-ink-500">Last updated: October 2026</p>

          <Block title="1. Who We Are">
            <p>
              Quantum Prime Profit operates this website (quantum-primeprofit.net). This
              Privacy Policy explains how we handle information when you visit our site or
              get in touch with us. Registered business details are available on request
              through our contact page.
            </p>
          </Block>

          <Block title="2. Information We Collect">
            <p>We aim to collect as little information as possible. The information we may collect includes:</p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>Contact details you choose to provide through our registration or contact forms, such as your name, email address and phone number.</li>
              <li>Usage information collected automatically, such as your device type, browser, approximate location and the pages you visit.</li>
              <li>Cookies and similar technologies that help us understand how the site is used.</li>
            </ul>
          </Block>

          <Block title="3. How We Use Your Information">
            <p>We use the information we collect to:</p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>Respond to your enquiries and messages.</li>
              <li>Set up and manage your account.</li>
              <li>Improve the website and understand how it is used.</li>
              <li>Maintain the security and performance of the site.</li>
            </ul>
          </Block>

          <Block title="4. Cookies">
            <p>
              We use a small number of cookies to help the site function and to understand
              how visitors use it. You can control or block cookies through your browser
              settings. Blocking cookies may affect some features of the site.
            </p>
          </Block>

          <Block title="5. Sharing Your Information">
            <p>
              We do not sell your personal information. We may share information with
              trusted service providers who help us run the site, and where we are
              required to do so by law. We do not share your contact details with third
              parties for their own marketing.
            </p>
          </Block>

          <Block title="6. Data Security">
            <p>
              We take reasonable steps to protect your information from unauthorised
              access or loss. However, no method of transmission over the internet is
              completely secure, and we cannot guarantee absolute security.
            </p>
          </Block>

          <Block title="7. Data Retention">
            <p>
              We keep personal information only for as long as it is needed for the
              purposes described in this policy, or as required by law.
            </p>
          </Block>

          <Block title="8. Your Rights">
            <p>
              Depending on where you live, you may have the right to access, correct or
              delete your personal information, or to object to how it is used. To make a
              request, contact us through our contact page.
            </p>
          </Block>

          <Block title="9. Third Party Links">
            <p>
              This website may link to external sites. We are not responsible for the
              privacy practices of those sites, and we encourage you to read their
              policies.
            </p>
          </Block>

          <Block title="10. Changes To This Policy">
            <p>
              We may update this policy from time to time. Any changes will be posted on
              this page with an updated date.
            </p>
          </Block>

          <Block title="11. Contact Us">
            <p>
              If you have any questions about this policy, please reach out through{" "}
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
