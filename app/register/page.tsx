import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui";
import SignupForm from "@/components/SignupForm";
import { CheckIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Register | Quantum Prime Profit",
  description:
    "Create your free Quantum Prime Profit account and get access to AI assisted tools for crypto market analysis, pattern recognition and trend insights.",
  alternates: {
    canonical: "https://quantum-primeprofit.net/register",
  },
};

export default function RegisterPage() {
  return (
    <>
      <PageHero
        eyebrow="Register"
        crumb="Register"
        title="Create Your Quantum Prime Profit Account"
        sub="Enter your details below to get started with the Quantum Prime Profit platform. Our team will be in touch with the next steps."
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          {/* Left — journey bullets */}
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">
              Start Your Research Journey
            </h2>
            <p className="mt-4 leading-relaxed text-ink-500">
              Registration is quick and gives you access to AI assisted tools for market
              analysis, pattern recognition and trend insights.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                "No payment required to register",
                "Your details are used only to set up your account",
                "Plain language tools built for investors worldwide",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-ink-700">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-500/10 text-brand-600">
                    <CheckIcon className="h-3 w-3" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-10 rounded-lg border border-line bg-mist p-5">
              <p className="text-sm leading-relaxed text-ink-500">
                <strong className="font-semibold text-ink-900">Trading involves risk.</strong>{" "}
                The value of investments can go down as well as up, and you could lose the
                money you put in. Read our{" "}
                <Link href="/risk-disclaimer" className="font-medium text-brand-700 underline">
                  Risk Disclaimer
                </Link>{" "}
                before you start.
              </p>
            </div>
          </div>

          {/* Right — the registration form */}
          <SignupForm />
        </div>
      </section>
    </>
  );
}
