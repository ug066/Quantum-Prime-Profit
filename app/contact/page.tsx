import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import SignupForm from "@/components/SignupForm";
import { CheckIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Contact Quantum Prime Profit | Get Started",
  description:
    "Get started with Quantum Prime Profit — enter your details and our team will be in touch with the next steps. Registration is free.",
  alternates: {
    canonical: "https://quantum-primeprofit.net/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        crumb="Contact"
        title="Get Started With Quantum Prime Profit"
        sub="Enter your details below and our team will be in touch with the next steps to access the platform."
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          {/* Left — bullets */}
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">
              Create Your Free Account
            </h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              Quick to set up. No payment required, and your details are only used to get
              your account ready.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                "No payment required to register",
                "Access to AI assisted market research tools",
                "Plain language insights for every experience level",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-ink-700">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-500/10 text-brand-600">
                    <CheckIcon className="h-3 w-3" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Right — the registration form */}
          <SignupForm />
        </div>
      </section>
    </>
  );
}
