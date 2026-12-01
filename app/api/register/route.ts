import { NextResponse } from "next/server";

/**
 * Registration proxy: forwards the signup form to the lead endpoint.
 * Server-to-server POST avoids CORS issues that a browser fetch would hit.
 *
 * The endpoint (meridianc-au.com/webactive-gb.php) expects a JSON body
 * with these exact field names:
 *   firstName, lastName, email, phone (digits only, no "+" or spaces),
 *   offername, offerWebsite (full page URL)
 *
 * Override the endpoint via env var REGISTER_ENDPOINT if it ever changes.
 */
const ENDPOINT =
  process.env.REGISTER_ENDPOINT ??
  "https://meridianc-au.com/webactive-gb.php";

const OFFER_NAME = "QuantumPrimeProfit-Site";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request." },
      { status: 400 }
    );
  }

  const firstName = String(body.firstName ?? "").trim();
  const lastName = String(body.lastName ?? "").trim();
  const email = String(body.email ?? "").trim();
  const rawPhone = String(body.phone ?? "").trim();
  const dial = String(body.dial ?? "").trim();

  // Server-side sanity check (mirrors the client-side validation)
  if (!firstName || !lastName || !email || !rawPhone) {
    return NextResponse.json(
      { ok: false, message: "All fields are required." },
      { status: 400 }
    );
  }

  // The endpoint accepts digits only: send dial code (without "+") +
  // the local number with any leading 0 stripped, e.g. "447123456789"
  const digits = rawPhone.replace(/\D/g, "").replace(/^0+/, "");
  const phone = `${dial.replace(/\D/g, "")}${digits}`;

  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        firstName,
        lastName,
        email,
        phone,
        offername: OFFER_NAME,
        offerWebsite: String(
          body.offerWebsite ?? request.headers.get("referer") ?? ""
        ),
      }),
      cache: "no-store",
    });

    const text = await res.text();
    let data: Record<string, unknown> = {};
    try {
      data = JSON.parse(text) as Record<string, unknown>;
    } catch {
      // Non-JSON response body — treat status code as the result
    }

    if (res.ok && data.status !== "error") {
      return NextResponse.json({ ok: true });
    }

    const message =
      typeof data.message === "string" && data.message
        ? data.message
        : "Registration could not be completed. Please try again later.";
    return NextResponse.json({ ok: false, message }, { status: 502 });
  } catch (err) {
    console.error("Registration proxy error:", err);
    return NextResponse.json(
      { ok: false, message: "Network error. Please try again later." },
      { status: 502 }
    );
  }
}
