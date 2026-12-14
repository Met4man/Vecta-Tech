import { NextResponse } from "next/server"
import { products, site, isPlaceholder } from "@/lib/site"

export const runtime = "nodejs"

/**
 * Receives the contact form and emails it on with Resend.
 *
 * Set in .env.local (never commit it):
 *   RESEND_API_KEY=re_...
 *   CONTACT_TO_EMAIL=leads@yourdomain
 *   CONTACT_FROM_EMAIL=website@yourdomain   (must be a verified Resend sender)
 */

const MAX = { name: 120, company: 160, email: 200, interest: 80, message: 4000 }

const INTERESTS = new Set<string>([
  "Software engineering",
  "Cybersecurity",
  ...products.map((p) => `${p.name} demo`),
  "Something else",
])

function clean(v: unknown, max: number): string {
  return typeof v === "string" ? v.trim().slice(0, max) : ""
}

/** Keeps header-injection out of the subject line. */
function oneLine(v: string): string {
  return v.replace(/[\r\n]+/g, " ").trim()
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export async function POST(req: Request) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: "Malformed request." }, { status: 400 })
  }

  // Honeypot: real people never see this field, so anything in it is a bot.
  if (clean(body.company_website, 200) !== "") {
    // Answer as if it worked, so the bot does not learn to adapt.
    return NextResponse.json({ ok: true })
  }

  // Time trap: a human takes longer than three seconds to fill this in.
  const elapsed = Number(body.elapsed)
  if (Number.isFinite(elapsed) && elapsed > 0 && elapsed < 3000) {
    return NextResponse.json({ ok: true })
  }

  const name = clean(body.name, MAX.name)
  const company = clean(body.company, MAX.company)
  const email = clean(body.email, MAX.email)
  const interest = clean(body.interest, MAX.interest)
  const message = clean(body.message, MAX.message)

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Please fill in your name, email and message." }, { status: 400 })
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "That email address does not look right." }, { status: 400 })
  }
  if (interest && !INTERESTS.has(interest)) {
    return NextResponse.json({ error: "Unknown enquiry type." }, { status: 400 })
  }

  const key = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO_EMAIL || (isPlaceholder(site.email) ? "" : site.email)
  const from = process.env.CONTACT_FROM_EMAIL

  if (!key || !to || !from) {
    // Nothing is configured yet: log it so a dev submission is still visible,
    // and tell the visitor honestly rather than pretending it was sent.
    console.warn("[contact] not configured  -  set RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL")
    console.info("[contact] submission", { name, company, email, interest, message })
    return NextResponse.json(
      { error: "Our contact form is not connected yet. Please email us directly." },
      { status: 503 },
    )
  }

  const subject = oneLine(`${interest || "Enquiry"}: ${company || name}`)
  const text = [
    `Name: ${name}`,
    `Company: ${company || " - "}`,
    `Email: ${email}`,
    `Interested in: ${interest || " - "}`,
    "",
    message,
  ].join("\n")

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], reply_to: email, subject, text }),
    })
    if (!res.ok) {
      console.error("[contact] resend returned", res.status, await res.text())
      return NextResponse.json({ error: "We could not send that just now. Please try again." }, { status: 502 })
    }
  } catch (err) {
    console.error("[contact] send failed", err)
    return NextResponse.json({ error: "We could not send that just now. Please try again." }, { status: 502 })
  }

  return NextResponse.json({ ok: true })
}
