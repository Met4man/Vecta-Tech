import type { Metadata } from "next"
import Link from "next/link"
import { softwareServices, tech } from "@/lib/site"
import { Cta, Faq, Models, PageHero, SecHead, Steps, Ticks } from "@/components/blocks"
import { Arrow } from "@/components/icons"

export const metadata: Metadata = {
  title: "Software engineering",
  description: "Web apps, mobile apps, UI/UX and enterprise systems built for Tanzanian networks, with mobile money and SMS integrations.",
  alternates: { canonical: "/services/software-engineering" },
}

export default function SoftwareEngineering() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "Software engineering" }]}
        kicker="Software engineering"
        title={"Software built well,\nbuilt to *last*."}
        text="Websites, mobile apps and enterprise systems designed, built and supported by one team, with security treated as part of quality."
      >
        <Link href="/contact" className="btn btn-dark">Start a project <Arrow size={16} /></Link>
        <Link href="/work" className="btn btn-ghost">See our work <Arrow size={16} /></Link>
      </PageHero>

      <section className="sec-sm">
        <div className="wrap">
          <SecHead kicker="What we build" title="Software for the way your business already works." text="Fast and clear on a phone, a laptop or a shop counter, from the first screen to the last release." />
          <div className="grid g2">
            {softwareServices.map((s, i) => (
              <article key={s.title} className="card" data-rise>
                <span className="num">0{i + 1}</span>
                <h3 className="h3" style={{ fontSize: 24 }}>{s.title}</h3>
                <p className="muted">{s.text}</p>
                <p className="k" style={{ marginTop: 6 }}>What you receive</p>
                <Ticks items={s.items} />
              </article>
            ))}
          </div>
          <div className="chips" style={{ marginTop: 32, alignItems: "center" }} data-rise>
            <span className="muted" style={{ marginRight: 6 }}>Technologies</span>
            {tech.map((t) => <span key={t} className="chip">{t}</span>)}
          </div>
        </div>
      </section>

      <section className="sec dark">
        <div className="wrap">
          <SecHead kicker="How we deliver" title="Working software, every week." text="You see progress early and often. No long silence, no surprise at the end, and no feature you did not ask for." />
          <Steps />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SecHead kicker="Ways to work with us" title="Choose what fits your team." />
          <Models />
        </div>
      </section>

      <Faq />
      <Cta title="Tell us what you want to *build*." text="We come back with a scope, a timeline and a price." />
    </>
  )
}
