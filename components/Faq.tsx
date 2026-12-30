import { ChevronDownIcon } from "./icons";

const FAQS = [
  {
    q: "What is Quantum Prime Profit?",
    a: "Quantum Prime Profit is an AI assisted platform designed to help you research and understand crypto markets. It brings market information together, highlights possible patterns and trends, and presents everything in clear, plain language. It is a research and analysis tool — not a broker, and it does not make trading decisions for you.",
  },
  {
    q: "Is Quantum Prime Profit legit?",
    a: "Quantum Prime Profit is an informational platform built around honest, transparent market research tools. We do not promise profits or guaranteed returns, and we clearly state the risks involved in trading. Read our Risk Disclaimer and our review page for a straightforward look at what the platform does and does not do.",
  },
  {
    q: "What is AI trading?",
    a: "AI trading means using artificial intelligence to support market research and analysis. Instead of reviewing every chart by hand, AI can process large amounts of market information quickly and highlight patterns, trends and possible signals. AI provides information — the decision, and the risk, always stay with you.",
  },
  {
    q: "Does AI trading work?",
    a: "AI trading tools can help you research faster and notice patterns you might otherwise miss, but they cannot predict the future. Markets are unpredictable, and no tool can guarantee an outcome. AI is a support tool: it should inform your decisions, not make them for you.",
  },
  {
    q: "Does Quantum Prime Profit guarantee profits?",
    a: "No. Quantum Prime Profit does not guarantee profits, returns or any particular outcome. Trading and investing involve risk, including the possible loss of capital. Anyone who promises otherwise should be treated with caution.",
  },
  {
    q: "Do I need experience to use Quantum Prime Profit?",
    a: "No. The platform is built for investors of every level. Beginners can use the plain language summaries to understand markets step by step, while experienced traders can use the tools to speed up their research. You always stay in control of your own decisions.",
  },
  {
    q: "How do I get started with Quantum Prime Profit?",
    a: "Getting started is simple: visit our registration page, enter your details, and our team will be in touch with the next steps. Registration is free, and no payment is required to create an account.",
  },
];

/* Zero-JS accordion built on native <details>/<summary> */
export default function Faq() {
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      {FAQS.map((item, i) => (
        <details
          key={item.q}
          open={i === 0}
          className="group overflow-hidden rounded-lg border border-line bg-white open:border-brand-500/60"
        >
          <summary className="flex w-full cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-left [&::-webkit-details-marker]:hidden">
            <span className="flex-1 text-sm font-semibold text-ink-900 group-open:text-brand-800 sm:text-base">
              {item.q}
            </span>
            <ChevronDownIcon className="h-5 w-5 shrink-0 text-brand-800 transition-transform group-open:rotate-180" />
          </summary>
          <div className="px-6 pb-5">
            <p className="text-sm leading-relaxed text-ink-500">{item.a}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
