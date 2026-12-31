"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckIcon, ChevronDownIcon } from "./icons";
import type { Country } from "@/lib/countries";

/* Minimal inline GB entry so the form can hydrate without the full list.
   The full country list is lazy-loaded when the dropdown opens. */
const GB_COUNTRY: Country = {
  code: "gb",
  name: "United Kingdom",
  dial: "+44",
  digits: [7, 8, 9, 10, 11],
  sample: "07123 456789",
};

type FormState = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  agree: boolean;
};

type Errors = Partial<Record<keyof FormState, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ENDPOINT = "https://meridianc-au.com/webactive-gb.php";

/* Country flag image with graceful fallback when the image can't load */
function Flag({ code }: { code: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://flagcdn.com/w40/${code}.png`}
      alt=""
      className="h-3.5 w-5 shrink-0 rounded-[2px] object-cover"
      loading="lazy"
      onError={(e) => {
        e.currentTarget.style.visibility = "hidden";
      }}
    />
  );
}

/* "exactly 10 digits", "9 or 10 digits", "7–15 digits" etc. */
function formatDigits(list: number[]): string {
  if (list.length === 1) return `exactly ${list[0]} digits`;
  // Collapse consecutive runs: [7,8,9,10,11] -> ["7–11"]
  const runs: string[] = [];
  let start = list[0];
  let prev = list[0];
  for (let i = 1; i <= list.length; i++) {
    const v = list[i];
    if (v !== prev + 1) {
      runs.push(start === prev ? `${start}` : `${start}–${prev}`);
      start = v;
    }
    prev = v;
  }
  if (runs.length === 1) return `${runs[0]} digits`;
  return `${runs.slice(0, -1).join(", ")} or ${runs[runs.length - 1]} digits`;
}

export default function SignupForm() {
  const [form, setForm] = useState<FormState>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    agree: false,
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  // Phone country selector (UK selected by default)
  const [country, setCountry] = useState<Country>(GB_COUNTRY);
  // Full country list — lazy-loaded to keep the initial bundle small
  const [countries, setCountries] = useState<Country[] | null>(null);
  const [countryOpen, setCountryOpen] = useState(false);
  const [search, setSearch] = useState("");
  const phoneRef = useRef<HTMLDivElement>(null);

  // Close the country dropdown when clicking outside of it
  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (phoneRef.current && !phoneRef.current.contains(e.target as Node)) {
        setCountryOpen(false);
      }
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  // Detect the visitor's country by IP and pre-select its dial code + flag.
  // Runs during idle time so it never competes with page load work.
  useEffect(() => {
    let cancelled = false;
    let idleId: number | undefined;

    async function detect() {
      const { COUNTRIES } = await import("@/lib/countries");
      if (cancelled) return;
      setCountries(COUNTRIES);

      function applyCountryCode(code: string | undefined) {
        if (!cancelled && typeof code === "string" && code.length === 2) {
          const match = COUNTRIES.find(
            (c) => c.code === code.toLowerCase() || c.code === code.toUpperCase()
          );
          if (match) setCountry(match);
        }
      }

      try {
        const res = await fetch("https://ipwho.is/", { cache: "no-store" });
        const data = await res.json();
        if (data?.success) applyCountryCode(data.country_code);
      } catch {
        // Primary geo service unavailable — try the fallback
        try {
          const res = await fetch("https://freeipapi.com/api/json", { cache: "no-store" });
          const data = await res.json();
          applyCountryCode(data?.countryCode);
        } catch {
          // Keep the default country when detection fails
        }
      }
    }

    const start = () => {
      idleId = undefined;
      detect();
    };
    const hasIdleCallback =
      typeof window !== "undefined" && "requestIdleCallback" in window;
    if (hasIdleCallback) {
      idleId = window.requestIdleCallback(start, { timeout: 4000 });
    } else {
      idleId = window.setTimeout(start, 4000);
    }

    return () => {
      cancelled = true;
      if (idleId !== undefined) {
        if (hasIdleCallback) window.cancelIdleCallback(idleId);
        else window.clearTimeout(idleId);
      }
    };
  }, []);

  function update(field: keyof FormState, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  }

  // Select a country: update the dial code, clear the typed number
  // (it belonged to the previous country) and reset the phone error.
  function selectCountry(c: Country) {
    setCountry(c);
    setCountryOpen(false);
    setSearch("");
    setErrors((e) => ({ ...e, phone: undefined }));
    setForm((f) => ({ ...f, phone: "" }));
  }

  function validate(): Errors {
    const next: Errors = {};
    if (!form.firstName.trim()) next.firstName = "First name is required.";
    if (!form.lastName.trim()) next.lastName = "Last name is required.";
    if (!form.email.trim()) {
      next.email = "Email address is required.";
    } else if (!EMAIL_RE.test(form.email)) {
      next.email = "Please enter a valid email address.";
    }
    const digits = form.phone.replace(/\D/g, "");
    if (!form.phone.trim()) {
      next.phone = "Phone number is required.";
    } else {
      // Worldwide-friendly validation: accept national numbers with or
      // without the leading trunk "0" (e.g. "0312 3456789" or "3123456789").
      // Leading zeros are stripped before the lead is sent.
      const accepted = new Set<number>();
      country.digits.forEach((d) => {
        accepted.add(d);
        accepted.add(d - 1);
      });
      if (!accepted.has(digits.length)) {
        const lengths = [...accepted].sort((a, b) => a - b);
        next.phone = `${country.name} numbers need ${formatDigits(lengths)} — ${digits.length} entered.`;
      }
    }
    if (!form.agree) {
      next.agree = "You must agree to the Privacy Policy and Terms & Conditions to continue.";
    }
    return next;
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length !== 0) return;

    setSubmitting(true);
    setServerError(null);
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: form.firstName.trim(),
          lastName: form.lastName.trim(),
          email: form.email.trim(),
          phone: `${country.dial.replace(/\D/g, "")}${form.phone.replace(/^0+/, "")}`,
          offerName: "QuantumPrimeProfit-Site",
          // Site's domain only — the full page URL goes in custom2
          offerWebsite: window.location.hostname,
          // Campaign fields — read window.location at submit time
          custom1: window.location.hostname,
          custom2: window.location.href,
          custom3: "a",
        }),
      });
      const data = await res.json().catch(() => null);
      if (data && data.status === "success") {
        setSubmitted(true);
        return;
      }
      setServerError(
        String((data && data.message) || "") ||
          "Something went wrong. Please try again."
      );
    } catch {
      setServerError("Network error. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass = (hasError: boolean) =>
    `w-full rounded-md border bg-white px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 outline-none focus:border-brand-700 ${
      hasError ? "border-pink-500" : "border-line"
    }`;

  const filtered = (countries ?? []).filter((c) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    // Only match the dial code when the query actually contains digits/+,
    // otherwise the empty string would match every country.
    const dialQ = q.replace(/[^\d+]/g, "");
    return (
      c.name.toLowerCase().includes(q) ||
      c.code.includes(q) ||
      (dialQ.length > 0 && c.dial.includes(dialQ))
    );
  });

  if (submitted) {
    return (
      <div className="rounded-lg border border-line bg-white p-8 text-center shadow-xl shadow-ink-900/10">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-brand-500/10 text-brand-600">
          <CheckIcon className="h-7 w-7" />
        </div>
        <h2 className="text-xl font-semibold text-ink-900">Registration received!</h2>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ink-500">
          Thank you, {form.firstName}. Our team will contact you shortly to complete your
          Quantum Prime Profit account setup.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-lg border border-line bg-white px-6 pb-4 pt-6 shadow-xl shadow-ink-900/10 sm:px-8 sm:pb-5 sm:pt-8">
      <h2 className="text-center text-xl font-semibold text-ink-900">
        Create Your Free Account
      </h2>
      <p className="mt-1 text-center text-sm text-ink-500">
        Register now and start trading with Quantum Prime Profit
      </p>

      <div className="mt-6 grid gap-4">
        {/* First + Last name */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="firstName" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-500">
              First Name
            </label>
            <input
              id="firstName"
              type="text"
              autoComplete="given-name"
              placeholder="John"
              value={form.firstName}
              onChange={(e) => update("firstName", e.target.value)}
              className={inputClass(!!errors.firstName)}
            />
            {errors.firstName && <p className="mt-1 text-xs text-pink-700">{errors.firstName}</p>}
          </div>
          <div>
            <label htmlFor="lastName" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-500">
              Last Name
            </label>
            <input
              id="lastName"
              type="text"
              autoComplete="family-name"
              placeholder="Smith"
              value={form.lastName}
              onChange={(e) => update("lastName", e.target.value)}
              className={inputClass(!!errors.lastName)}
            />
            {errors.lastName && <p className="mt-1 text-xs text-pink-700">{errors.lastName}</p>}
          </div>
        </div>

        {/* Email — full width */}
        <div>
          <label htmlFor="email" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-500">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="john@example.com"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            className={inputClass(!!errors.email)}
          />
          {errors.email && <p className="mt-1 text-xs text-pink-700">{errors.email}</p>}
        </div>

        {/* Phone — full width with country selector */}
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-500">
            Phone Number
          </label>
          <div ref={phoneRef} className="relative">
            <div className="flex">
              <button
                type="button"
                onClick={() => {
                  setCountryOpen((v) => !v);
                  setSearch("");
                  if (!countries) {
                    import("@/lib/countries").then((m) => setCountries(m.COUNTRIES));
                  }
                }}
                className={`flex shrink-0 items-center gap-2 rounded-l-md border border-r-0 bg-white px-3 py-3 text-sm text-ink-900 hover:bg-mist focus:border-brand-700 ${
                  errors.phone ? "border-pink-500" : "border-line"
                }`}
                aria-haspopup="listbox"
                aria-expanded={countryOpen}
                aria-label={`Country code ${country.name} ${country.dial}`}
              >
                <Flag code={country.code} />
                <span className="font-medium">{country.dial}</span>
                <ChevronDownIcon
                  className={`h-4 w-4 text-ink-400 ${countryOpen ? "rotate-180" : ""}`}
                />
              </button>
              <input
                id="phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                placeholder={country.sample}
                maxLength={Math.max(...country.digits)}
                value={form.phone}
                onChange={(e) => {
                  // Digits only — separators are stripped and typing stops
                  // at the country's maximum, so extra digits can't be entered.
                  const max = Math.max(...country.digits);
                  update("phone", e.target.value.replace(/\D/g, "").slice(0, max));
                }}
                className={`${inputClass(!!errors.phone)} rounded-l-none`}
              />
            </div>

            {/* Country dropdown */}
            {countryOpen && (
              <div
                className="absolute left-0 right-0 top-full z-20 mt-2 overflow-hidden rounded-md border border-line bg-white shadow-xl"
                role="listbox"
                aria-label="Select country code"
              >
                <div className="border-b border-line p-2">
                  <input
                    type="text"
                    autoFocus
                    placeholder="Search country or code…"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full rounded-md border border-line bg-white px-3 py-2 text-sm text-ink-900 placeholder:text-ink-400 outline-none focus:border-brand-700"
                  />
                </div>
                <ul className="max-h-56 overflow-y-auto py-1">
                  {countries === null && (
                    <li className="px-3 py-3 text-sm text-ink-500">Loading countries…</li>
                  )}
                  {countries !== null && filtered.map((c) => (
                    <li key={c.code}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={c.code === country.code}
                        // onMouseDown (with preventDefault) fires before any
                        // focus/blur churn, so the first tap always selects —
                        // onClick stays as a fallback for keyboard activation.
                        onMouseDown={(e) => {
                          e.preventDefault();
                          selectCountry(c);
                        }}
                        onClick={() => selectCountry(c)}
                        className={`flex w-full items-center gap-3 px-3 py-2 text-left text-sm hover:bg-mist ${
                          c.code === country.code ? "text-brand-800" : "text-ink-900"
                        }`}
                      >
                        <Flag code={c.code} />
                        <span className="flex-1 truncate">{c.name}</span>
                        <span className="text-ink-500">{c.dial}</span>
                      </button>
                    </li>
                  ))}
                  {countries !== null && filtered.length === 0 && (
                    <li className="px-3 py-3 text-sm text-ink-500">
                      No country found for &ldquo;{search}&rdquo;
                    </li>
                  )}
                </ul>
              </div>
            )}
          </div>
          {errors.phone && <p className="mt-1 text-xs text-pink-700">{errors.phone}</p>}
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 w-full rounded-md bg-brand-500 px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-ink-900 hover:bg-brand-400 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? "Creating Account…" : "Create Account"}
      </button>
      {serverError && (
        <p className="mt-3 rounded-md border border-pink-500/40 bg-pink-500/10 px-4 py-2.5 text-center text-xs text-pink-700">
          {serverError}
        </p>
      )}

      {/* Required consent checkbox */}
      <label className="mt-4 flex cursor-pointer items-start gap-2.5">
        <input
          type="checkbox"
          checked={form.agree}
          onChange={(e) => {
            setForm((f) => ({ ...f, agree: e.target.checked }));
            setErrors((er) => ({ ...er, agree: undefined }));
          }}
          className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-line accent-brand-600"
        />
        <span className="text-xs leading-relaxed text-ink-500">
          I agree to the{" "}
          <Link href="/privacy-policy" className="text-ink-700 underline hover:text-brand-700">Privacy Policy</Link>{" "}
          and{" "}
          <Link href="/terms-and-conditions" className="text-ink-700 underline hover:text-brand-700">Terms &amp; Conditions</Link>.
        </span>
      </label>
      {errors.agree && <p className="mt-1.5 text-xs text-pink-700">{errors.agree}</p>}
    </form>
  );
}
