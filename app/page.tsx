import Link from "next/link"
import { products, projects, securityServices, softwareServices, site } from "@/lib/site"
import { Cta, Faq, SecHead, Statement, Steps, Title } from "@/components/blocks"
import Console from "@/components/Console"
import MeshGradient from "@/components/MeshGradient"
import ProjectCard from "@/components/ProjectCard"
import { Arrow, Code, Shield, productIcon } from "@/components/icons"

export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <MeshGradient className="hero-mesh" glowColor="var(--violet)" baseColor="var(--page)" speed={0.7} waveWidth={0.42} distortion={0.85} grain={0.06} />
        <span className="hero-grid" aria-hidden="true" />
        <div className="wrap hero-head">
          <p className="pill hf"><i>New</i> POS, ERP, Events and HR &amp; Payroll under one account</p>
          <Title text={"Software that runs your business.\n*Security* that keeps it running."} />
          <p className="hero-text hf">
            {site.brand} builds web and mobile apps, enterprise systems and ready-made business products, and protects them with penetration testing, monitoring and staff training. One team, in Dar es Salaam.
          </p>
          <div className="hero-ctas hf">
            <Link href="/services" className="btn btn-lilac">Explore services</Link>
            <Link href="/contact" className="btn btn-dark">Start a project <Arrow size={16} /></Link>
          </div>
        </div>
        <Console />
      </section>

      <section className="sec">
        <div className="wrap">
          <p className="k" data-rise style={{ marginBottom: 24 }}>Why one team</p>
          <Statement text="Most businesses buy software from one company and security from another, if at all. *We do both,* so everything we ship has already been tested by people who know how it gets attacked." />
          <div className="stats">
            {[
              { n: softwareServices.length, l: "Software engineering services" },
              { n: securityServices.length, l: "Cybersecurity services" },
              { n: products.length, l: "Business products, one account" },
            ].map((s) => (
              <div key={s.l} className="stat">
                <span className="stat-rule" />
                <b className="count" data-to={s.n}>{s.n}</b>
                <span>{s.l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec-sm">
        <div className="wrap">
          <SecHead kicker="Services" title="Two practices, one standard." />
          <div className="grid g2">
            <Link href="/services/software-engineering" className="practice light" data-rise>
              <span className="drop-ic" style={{ width: 52, height: 52, borderRadius: 14 }}><Code size={24} /></span>
              <p className="k">Build</p>
              <h3 className="h2">Software engineering</h3>
              <p className="muted">Websites, mobile apps and enterprise systems designed, built and supported by one team, with security treated as part of quality.</p>
              <ul>{softwareServices.map((s) => <li key={s.title} className="chip">{s.title}</li>)}</ul>
              <span className="card-foot">Software engineering <Arrow size={16} /></span>
            </Link>
            <Link href="/services/cybersecurity" className="practice darkp dark" data-rise>
              <span className="practice-orb" aria-hidden="true" />
              <span className="drop-ic" style={{ width: 52, height: 52, borderRadius: 14, background: "rgba(240,232,255,.1)", color: "var(--lilac)" }}><Shield size={24} /></span>
              <p className="k">Protect</p>
              <h3 className="h2">Cybersecurity</h3>
              <p style={{ color: "var(--deep-muted)" }}>Find the weak spots before someone else does: offensive testing, monitoring, and the people and policy side.</p>
              <ul>{securityServices.map((s) => <li key={s.title} className="chip">{s.title}</li>)}</ul>
              <span className="card-foot" style={{ color: "var(--lilac)" }}>Cybersecurity <Arrow size={16} /></span>
            </Link>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SecHead kicker="Products" title="Ready-made apps for Tanzanian businesses." text="Start with one product and add the rest as you grow. They share one account, one login and one set of data." action={<Link href="/products" className="btn btn-ghost">All products <Arrow size={16} /></Link>} />
          <div className="grid g4">
            {products.map((p) => {
              const Ic = productIcon[p.slug]
              return (
                <Link key={p.slug} href={`/products/${p.slug}`} className="prod" data-rise>
                  <span className="prod-ic"><Ic size={22} /></span>
                  <h3 className="h3">{p.name}</h3>
                  <p className="muted">{p.short}</p>
                  <span className="card-foot">Learn more <Arrow size={16} /></span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="sec dark">
        <div className="wrap">
          <SecHead kicker="How we deliver" title="Working software every week. Security checked at every step." text="You see progress early and often. No long silence, no surprise at the end." />
          <Steps />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SecHead kicker="Work" title="Selected projects." action={<Link href="/work" className="btn btn-ghost">All work <Arrow size={16} /></Link>} />
          <div className="grid g3">
            {projects.slice(0, 3).map((p, i) => <ProjectCard key={i} p={p} />)}
          </div>
        </div>
      </section>

      <Faq />
      <Cta />
    </div>
  )
}
