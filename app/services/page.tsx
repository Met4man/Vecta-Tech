import type { Metadata } from "next"
import Link from "next/link"
import { securityServices, softwareServices } from "@/lib/site"
import { Cta, Models, PageHero, SecHead } from "@/components/blocks"
import { Arrow, Code, Shield } from "@/components/icons"

export const metadata: Metadata = {
  title: "Services",
  description: "Software engineering and cybersecurity from one team: web and mobile apps, enterprise systems, penetration testing, monitoring and compliance.",
  alternates: { canonical: "/services" },
}

export default function Services() {
  return (
    <>
      <PageHero crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]} kicker="Services" title="We build it. Then we try to *break* it." text="Two practices that work as one: engineers who build your systems, and security analysts who test them before anyone else can." />

      <section className="sec-sm">
        <div className="wrap grid g2">
          <Link href="/services/software-engineering" className="practice light" data-rise>
            <span className="drop-ic" style={{ width: 52, height: 52, borderRadius: 14 }}><Code size={24} /></span>
            <h2 className="h2">Software engineering</h2>
            <p className="muted">Software for the way your business already works.</p>
            <ul>{softwareServices.map((s) => <li key={s.title} className="chip">{s.title}</li>)}</ul>
            <span className="card-foot">Explore software engineering <Arrow size={16} /></span>
          </Link>
          <Link href="/services/cybersecurity" className="practice darkp dark" data-rise>
            <span className="practice-orb" aria-hidden="true" />
            <span className="drop-ic" style={{ width: 52, height: 52, borderRadius: 14, background: "rgba(240,232,255,.1)", color: "var(--lilac)" }}><Shield size={24} /></span>
            <h2 className="h2">Cybersecurity</h2>
            <p style={{ color: "var(--deep-muted)" }}>Find the weak spots before someone else does.</p>
            <ul>{securityServices.map((s) => <li key={s.title} className="chip">{s.title}</li>)}</ul>
            <span className="card-foot" style={{ color: "var(--lilac)" }}>Explore cybersecurity <Arrow size={16} /></span>
          </Link>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SecHead kicker="Ways to work with us" title="Choose what fits your team." />
          <Models />
        </div>
      </section>

      <Cta />
    </>
  )
}
