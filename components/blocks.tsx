import Link from "next/link"
import React from "react"
import { faqs as defaultFaqs, deliverySteps, engagementModels } from "@/lib/site"
import { Arrow, Check, Plus } from "./icons"
import CtaGlow from "./CtaGlow"
import JsonLd from "./JsonLd"
import { breadcrumbSchema, faqSchema } from "@/lib/schema"

/** Splits "Some *marked* words\nnext line" into words; *word* gets the violet accent. */
function words(text: string) {
  return text.split("\n").flatMap((line, li, lines) =>
    line.split(" ").filter(Boolean).map((w, i, arr) => ({
      word: w.replace(/\*/g, ""),
      mark: /\*/.test(w),
      br: li < lines.length - 1 && i === arr.length - 1,
    })),
  )
}

/** Headline whose words rise out of line masks. */
export function Title({ text, as = "h1", className = "h1" }: { text: string; as?: "h1" | "h2"; className?: string }) {
  const Tag = as
  const ws = words(text)
  return (
    <Tag className={className}>
      {ws.map((w, i) => (
        <React.Fragment key={i}>
          <span className="mask">
            {/* --i is the word index. The entrance in globals.css staggers from it, so a
                headline of any length keeps the same per-word cadence. */}
            <span className={"hw" + (w.mark ? " violet" : "")} style={{ "--i": i } as React.CSSProperties}>{w.word}</span>
          </span>
          {w.br ? <br /> : i < ws.length - 1 ? " " : null}
        </React.Fragment>
      ))}
    </Tag>
  )
}

/** A statement that inks in word by word as it scrolls past. */
export function Statement({ text }: { text: string }) {
  const ws = words(text)
  return (
    <p className="statement">
      {ws.map((w, i) => (
        <React.Fragment key={i}>
          <span className={"bword" + (w.mark ? " violet" : "")}>{w.word}</span>
          {i < ws.length - 1 ? " " : null}
        </React.Fragment>
      ))}
    </p>
  )
}

export function PageHero({ crumbs, kicker, title, text, children }: { crumbs?: { label: string; href?: string }[]; kicker?: string; title: string; text?: string; children?: React.ReactNode }) {
  return (
    <section className="phero">
      <span className="hero-grid" aria-hidden="true" />
      <div className="wrap">
        {crumbs ? (
          <nav className="crumbs hf" aria-label="Breadcrumb">
            {crumbs.map((c, i) => (
              <React.Fragment key={c.label}>
                {c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
                {i < crumbs.length - 1 ? <span aria-hidden="true">/</span> : null}
              </React.Fragment>
            ))}
          </nav>
        ) : null}
        {crumbs ? <JsonLd data={breadcrumbSchema(crumbs)} /> : null}
        {kicker ? <p className="k hf" style={{ marginBottom: 18 }}>{kicker}</p> : null}
        <Title text={title} />
        {text ? <p className="lead hf">{text}</p> : null}
        {children ? <div className="hero-ctas hf" style={{ justifyContent: "flex-start" }}>{children}</div> : null}
      </div>
    </section>
  )
}

export function SecHead({ kicker, title, text, action }: { kicker?: string; title: string; text?: string; action?: React.ReactNode }) {
  return (
    <div className={"sec-head" + (action ? " row" : "")}>
      <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 760 }}>
        {kicker ? <p className="k" data-rise>{kicker}</p> : null}
        <h2 className="h2" data-rise>{title}</h2>
        {text ? <p className="lead" data-rise>{text}</p> : null}
      </div>
      {action ? <div data-rise>{action}</div> : null}
    </div>
  )
}

export function Ticks({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map((i) => (
        <li key={i}><Check size={16} /> <span>{i}</span></li>
      ))}
    </ul>
  )
}

export function Steps({ steps = deliverySteps }: { steps?: { title: string; text: string }[] }) {
  return (
    <ol className="steps">
      {steps.map((s) => (
        <li key={s.title} className="step" data-rise>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </li>
      ))}
    </ol>
  )
}

export function Models() {
  return (
    <div className="grid g4">
      {engagementModels.map((m) => (
        <div key={m.title} className="card" data-rise>
          <h3 className="h3">{m.title}</h3>
          <p className="muted">{m.text}</p>
        </div>
      ))}
    </div>
  )
}

export function Faq({ items = defaultFaqs, title = "Questions we hear often" }: { items?: { q: string; a: string }[]; title?: string }) {
  return (
    <section className="sec-sm">
      <JsonLd data={faqSchema(items)} />
      <div className="wrap split">
        <div style={{ order: 2 }}>
          <div className="faq">
            {items.map((f) => (
              <details key={f.q}>
                <summary>
                  {f.q}
                  <span className="plus" aria-hidden="true"><Plus size={16} /></span>
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
        <div style={{ order: 1 }}>
          <p className="k" data-rise style={{ marginBottom: 16 }}>FAQ</p>
          <h2 className="h2" data-rise>{title}</h2>
          <p className="muted" data-rise style={{ marginTop: 16 }}>
            Something else? <Link href="/contact" style={{ textDecoration: "underline", textUnderlineOffset: 3 }}>Ask us directly.</Link>
          </p>
        </div>
      </div>
    </section>
  )
}

export function Cta({ title = "Tell us what you want to *build*, or *protect*.", text = "We reply with a scope, a timeline and a price. Security assessments start with a free 30-minute scoping call.", primary = { label: "Start a project", href: "/contact" }, secondary = { label: "See pricing", href: "/pricing" } }: { title?: string; text?: string; primary?: { label: string; href: string }; secondary?: { label: string; href: string } }) {
  const ws = words(title)
  return (
    <section className="sec-sm">
      <div className="wrap">
        <CtaGlow>
          <h2 className="h2">
            {ws.map((w, i) => (
              <React.Fragment key={i}>
                <span style={w.mark ? { color: "var(--lilac)" } : undefined}>{w.word}</span>
                {i < ws.length - 1 ? " " : null}
              </React.Fragment>
            ))}
          </h2>
          <p>{text}</p>
          <div className="hero-ctas" style={{ marginTop: 8 }}>
            <Link href={primary.href} className="btn btn-light">{primary.label} <Arrow size={16} /></Link>
            <Link href={secondary.href} className="btn btn-outline-light">{secondary.label} <Arrow size={16} /></Link>
          </div>
        </CtaGlow>
      </div>
    </section>
  )
}
