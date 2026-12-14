"use client"

import { useRef, useState } from "react"
import { products, site, isPlaceholder } from "@/lib/site"
import { track } from "@/lib/track"
import { Arrow, Check } from "./icons"

type State = "idle" | "sending" | "sent" | "error"

export default function ContactForm() {
  const [state, setState] = useState<State>("idle")
  const [error, setError] = useState("")
  const started = useRef<number>(Date.now())
  const email = isPlaceholder(site.email) ? undefined : site.email

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (state === "sending") return
    setState("sending")
    setError("")

    const d = new FormData(e.currentTarget)
    const payload = {
      name: d.get("name"),
      company: d.get("company"),
      email: d.get("email"),
      interest: d.get("interest"),
      message: d.get("message"),
      company_website: d.get("company_website"),
      elapsed: Date.now() - started.current,
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      const data = (await res.json().catch(() => ({}))) as { error?: string }
      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.")
        setState("error")
        track("form_error", { status: res.status })
        return
      }
      setState("sent")
      track("form_submit", { interest: String(d.get("interest") || "") })
    } catch {
      setError("We could not reach the server. Check your connection and try again.")
      setState("error")
      track("form_error", { status: "network" })
    }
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
        {state === "sending" ? "Sending…" : "Send message"} {state === "sending" ? null : <Arrow size={16} />}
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
        ) : (
          site.responsePromise
        )}
      </p>
    </form>
  )
}
