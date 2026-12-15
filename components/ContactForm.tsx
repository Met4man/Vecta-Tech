"use client"

import { useRef, useState } from "react"
import { products, site, isPlaceholder } from "@/lib/site"
import { track } from "@/lib/track"
import { Arrow, Check, WhatsApp } from "./icons"

type State = "idle" | "sending" | "sent" | "handed" | "error"

/**
 * How this form delivers.
 *
 * With site.whatsapp set, submitting composes the enquiry and opens WhatsApp
 * with it already written, addressed to that number. The visitor presses send
 * in their own WhatsApp, so it arrives as a normal chat from their own number
 * and can be replied to in the same thread. Nothing is sent from a server,
 * which is why this needs no API key and works the moment the site is up.
 *
 * Two things follow from that, both deliberate:
 *   - The enquiry travels in the wa.me URL, so it lands in the visitor's
 *     browser history. Nothing secret should be asked for on this form.
 *   - The visitor needs WhatsApp. Everyone is shown the email address as well,
 *     and the fallback below runs whenever site.whatsapp is empty.
 *
 * With site.whatsapp empty it posts to /api/contact and goes out by email
 * through Resend instead  -  the original path, kept intact.
 *
 * A server-side send through the WhatsApp Business Cloud API would remove the
 * visitor's press-send step, but it needs a Meta Business account, an approved
 * message template, and a phone number dedicated to the API and therefore
 * unusable in the normal WhatsApp app. Not worth it for a contact form.
 */

/** Keeps the wa.me URL inside what browsers and WhatsApp will carry. */
const WA_MESSAGE_MAX = 1200

export default function ContactForm() {
  const [state, setState] = useState<State>("idle")
  const [error, setError] = useState("")
  const started = useRef<number>(Date.now())
  const email = isPlaceholder(site.email) ? undefined : site.email
  const whatsapp = isPlaceholder(site.whatsapp) ? undefined : site.whatsapp.replace(/\D/g, "")

  /** Both paths share these. Returns "" for anything missing. */
  const read = (d: FormData) => ({
    name: String(d.get("name") || "").trim(),
    company: String(d.get("company") || "").trim(),
    email: String(d.get("email") || "").trim(),
    interest: String(d.get("interest") || "").trim(),
    message: String(d.get("message") || "").trim(),
    honeypot: String(d.get("company_website") || "").trim(),
    elapsed: Date.now() - started.current,
  })

  /** The same two traps the API route applies, since this path skips the server. */
  const looksAutomated = (f: ReturnType<typeof read>) =>
    f.honeypot !== "" || (f.elapsed > 0 && f.elapsed < 3000)

  const waText = (f: ReturnType<typeof read>) => {
    const body =
      f.message.length > WA_MESSAGE_MAX
        ? `${f.message.slice(0, WA_MESSAGE_MAX)}… (cut short here; the rest on request)`
        : f.message
    return [
      `New enquiry from the ${site.brand} website`,
      "",
      `Name: ${f.name}`,
      f.company ? `Company: ${f.company}` : null,
      `Email: ${f.email}`,
      f.interest ? `Interested in: ${f.interest}` : null,
      "",
      body,
    ]
      .filter((l) => l !== null)
      .join("\n")
  }

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (state === "sending") return

    const f = read(new FormData(e.currentTarget))

    if (whatsapp) {
      // Answer a bot as if it worked, so it does not learn to adapt.
      if (looksAutomated(f)) {
        setState("handed")
        return
      }

      // This must stay synchronous. Opening a window after an await is no
      // longer tied to the click, and pop-up blockers drop it.
      const url = `https://wa.me/${whatsapp}?text=${encodeURIComponent(waText(f))}`
      const opened = window.open(url, "_blank", "noopener,noreferrer")
      if (!opened) window.location.href = url // blocked: go in this tab instead

      setState("handed")
      track("form_submit", { interest: f.interest, via: "whatsapp" })
      return
    }

    void sendByEmail(f)
  }

  const sendByEmail = async (f: ReturnType<typeof read>) => {
    setState("sending")
    setError("")
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: f.name,
          company: f.company,
          email: f.email,
          interest: f.interest,
          message: f.message,
          company_website: f.honeypot,
          elapsed: f.elapsed,
        }),
      })
      const data = (await res.json().catch(() => ({}))) as { error?: string }
      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.")
        setState("error")
        track("form_error", { status: res.status })
        return
      }
      setState("sent")
      track("form_submit", { interest: f.interest, via: "email" })
    } catch {
      setError("We could not reach the server. Check your connection and try again.")
      setState("error")
      track("form_error", { status: "network" })
    }
  }

  if (state === "handed") {
    return (
      <div className="form-done" role="status">
        <span className="form-done-ic" aria-hidden="true"><WhatsApp size={20} /></span>
        <h3 className="h3">WhatsApp is open</h3>
        <p className="muted">
          Your enquiry is written out and waiting. Press send in WhatsApp and it reaches us
          straight away.
        </p>
        {email ? (
          <p className="fine">
            No WhatsApp on this device? Email{" "}
            <a href={`mailto:${email}`} className="ulink">{email}</a> instead.
          </p>
        ) : null}
      </div>
    )
  }

  if (state === "sent") {
    return (
      <div className="form-done" role="status">
        <span className="form-done-ic" aria-hidden="true"><Check size={20} /></span>
        <h3 className="h3">Message sent</h3>
        <p className="muted">{site.responsePromise}</p>
        {email ? (
          <p className="fine">
            Need us sooner? Email <a href={`mailto:${email}`} className="ulink">{email}</a>.
          </p>
        ) : null}
      </div>
    )
  }

  return (
    <form className="form" onSubmit={submit} noValidate={false}>
      <div className="two">
        <div className="field">
          <label htmlFor="name">Your name</label>
          <input id="name" name="name" required autoComplete="name" maxLength={120} />
        </div>
        <div className="field">
          <label htmlFor="company">Company</label>
          <input id="company" name="company" autoComplete="organization" maxLength={160} />
        </div>
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required autoComplete="email" maxLength={200} />
      </div>
      <div className="field">
        <label htmlFor="interest">I&apos;m interested in</label>
        <select id="interest" name="interest" defaultValue="Software engineering">
          <option>Software engineering</option>
          <option>Cybersecurity</option>
          {products.map((p) => (
            <option key={p.slug}>{`${p.name} demo`}</option>
          ))}
          <option>Something else</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="message">What do you need?</label>
        <textarea id="message" name="message" required maxLength={4000} />
      </div>

      {/* Honeypot: hidden from people, irresistible to bots. Not display:none, which some bots skip. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="company_website">Leave this field empty</label>
        <input id="company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <button type="submit" className="btn btn-dark" style={{ justifySelf: "start" }} disabled={state === "sending"}>
        {whatsapp ? (
          <>Send on WhatsApp <WhatsApp size={16} /></>
        ) : (
          <>{state === "sending" ? "Sending…" : "Send message"} <Arrow size={16} /></>
        )}
      </button>

      <p className="fine" aria-live="polite">
        {state === "error" ? (
          <span className="form-err">
            {error}{" "}
            {email ? (
              <>
                You can also email <a href={`mailto:${email}`} className="ulink">{email}</a>.
              </>
            ) : null}
          </span>
        ) : whatsapp ? (
          <>This opens WhatsApp with your message ready to send. {site.responsePromise}</>
        ) : (
          site.responsePromise
        )}
      </p>
    </form>
  )
}
