import Link from "next/link"
import { caseStudies, logoStrip, testimonials, outcomeStats, integrations, isPlaceholder } from "@/lib/site"
import { Arrow, Quote } from "./icons"

/* ------------------------------------------------------------- logo strip */
/**
 * Client names under the hero. Renders nothing until real names are in
 * lib/site.ts  -  an invented client is worse than no logo strip.
 */
export function LogoStrip() {
  const logos = logoStrip.logos.filter((l) => !isPlaceholder(l.name))
  if (logos.length === 0) return null

  return (
    <section className="sec-xs">
      <div className="wrap">
        <p className="k logo-label">{logoStrip.label}</p>
        <ul className="logos">
          {logos.map((l) => (
            <li key={l.name}>
              {l.src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={l.src} alt={l.name} height={28} loading="lazy" decoding="async" />
              ) : (
                <span className="logo-word">{l.name}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------- outcome stats */
export function OutcomeStats() {
  const stats = outcomeStats.filter((s) => !isPlaceholder(s.n))
  if (stats.length === 0) return null

  return (
    <div className="stats">
      {stats.map((s) => (
        <div key={s.l} className="stat">
          <span className="stat-rule" />
          <b>{s.n}</b>
          <span>{s.l}</span>
        </div>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------ testimonials */
function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("")
}

export const liveTestimonials = testimonials.filter(
  (t) => !isPlaceholder(t.quote) && !isPlaceholder(t.name),
)

export function TestimonialCard({ t, tone = "light" }: { t: (typeof testimonials)[number]; tone?: "light" | "dark" }) {
  return (
    <figure className={"quote" + (tone === "dark" ? " quote-dark" : "")}>
      <span className="quote-mark" aria-hidden="true"><Quote size={22} /></span>
      <blockquote>{t.quote}</blockquote>
      <figcaption>
        {t.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={t.photo} alt="" className="quote-face" width={44} height={44} loading="lazy" decoding="async" />
        ) : (
          <span className="quote-face quote-initials" aria-hidden="true">{initials(t.name)}</span>
        )}
        <span>
          <b>{t.name}</b>
          <small>{[t.role, t.company].filter((x) => x && !isPlaceholder(x)).join(", ")}</small>
        </span>
      </figcaption>
    </figure>
  )
}

/** One quote, for directly under a call to action. */
export function SingleTestimonial({ index = 0, tone = "light" }: { index?: number; tone?: "light" | "dark" }) {
  const t = liveTestimonials[index]
  if (!t) return null
  return <TestimonialCard t={t} tone={tone} />
}

export function Testimonials() {
  if (liveTestimonials.length === 0) return null
  return (
    <section className="sec-sm tint">
      <div className="wrap">
        <p className="k" data-rise style={{ marginBottom: 32 }}>In their words</p>
        <div className="grid g3">
          {liveTestimonials.map((t) => (
            <div key={t.name} data-rise>
              <TestimonialCard t={t} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------ case studies */
export const liveCases = caseStudies.filter(
  (c) => !isPlaceholder(c.headline) && !isPlaceholder(c.body),
)

export function CaseStudies() {
  if (liveCases.length === 0) return null

  return (
    <section className="sec">
      <div className="wrap">
        <div className="sec-head row">
          <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 760 }}>
            <p className="k" data-rise>Results</p>
            <h2 className="h2" data-rise>What changed for them.</h2>
          </div>
          <div data-rise>
            <Link href="/work" className="btn btn-ghost">All work <Arrow size={16} /></Link>
          </div>
        </div>
        <div className="cases">
          {liveCases.map((c) => (
            <article key={c.slug} className="case" data-rise>
              <div className="case-metric">
                {!isPlaceholder(c.metric) ? (
                  <>
                    <b>{c.metric}</b>
                    <span>{isPlaceholder(c.metricLabel) ? "" : c.metricLabel}</span>
                  </>
                ) : null}
              </div>
              <div className="case-body">
                <h3 className="h3">{c.headline}</h3>
                {!isPlaceholder(c.client) ? <p className="k">{c.client}</p> : null}
                <p>{c.body}</p>
                {c.quote && !isPlaceholder(c.quote) ? (
                  <blockquote className="case-quote">
                    {c.quote}
                    {c.attribution && !isPlaceholder(c.attribution) ? <cite>{c.attribution}</cite> : null}
                  </blockquote>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------ integrations */
export function Integrations({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <section className={"sec-sm" + (tone === "dark" ? " dark" : "")}>
      <div className="wrap">
        <div className="sec-head">
          <p className="k" data-rise>Integrations</p>
          <h2 className="h2" data-rise>It has to work with how Tanzania pays.</h2>
          <p className="lead" data-rise>
            Mobile money, bank files and SMS are built in, not bolted on. Anything marked planned is on the
            roadmap, not shipped.
          </p>
        </div>
        <div className="integrations">
          {integrations.map((g) => (
            <div key={g.group} className="integration-group" data-rise>
              <p className="fine">{g.group}</p>
              <ul className="chips">
                {g.items.map((i) => (
                  <li key={i.name} className="chip">
                    {i.name}
                    {i.planned ? <em className="chip-planned">planned</em> : null}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
