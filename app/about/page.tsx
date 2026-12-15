import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { founder, founderLive, isPlaceholder, site } from "@/lib/site"
import { Cta, PageHero, SecHead, Statement } from "@/components/blocks"
import { Arrow } from "@/components/icons"
import Avatar from "@/components/Avatar"

export const metadata: Metadata = {
  title: "About",
  description: "A Dar es Salaam team that builds business software and tests it the way an attacker would. How we work, and who we work with.",
  alternates: { canonical: "/about" },
}

const values = [
  { title: "Security is part of quality", text: "A system that leaks data is not finished. Every release we ship is tested the way an attacker would test it." },
  { title: "Built for how Tanzania works", text: "Mobile money, SMS, Swahili, shared devices and patchy networks are design requirements, not afterthoughts." },
  { title: "Plain prices, plain language", text: "You get a scope, a timeline and a price you can read, and reports your management can act on." },
  { title: "We stay after launch", text: "Training, fixes and improvements continue for as long as you use what we built." },
]

export default function About() {
  return (
    <>
      <PageHero kicker="About us" title={`A Tanzanian technology company for *software* and *security*.`} text={`${site.brand} designs and builds software for businesses, runs a family of ready-made business products, and protects both with a dedicated cybersecurity practice.`}>
        <Link href="/contact" className="btn btn-dark">Work with us <Arrow size={16} /></Link>
        <Link href="/work" className="btn btn-ghost">See our work <Arrow size={16} /></Link>
      </PageHero>

      <section className="sec-sm">
        <div className="wrap">
          <Statement text={`We started ${site.brand} in *Dar es Salaam* because local businesses deserve software that fits how they work, and security that does not cost a bank's budget.`} />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SecHead kicker="What we believe" title="Four things we do not compromise on." />
          <div className="grid g2">
            {values.map((v, i) => (
              <div key={v.title} className="card" data-rise>
                <span className="num">0{i + 1}</span>
                <h3 className="h3">{v.title}</h3>
                <p className="muted">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap">
          <SecHead kicker="What we do" title="Three ways we help." />
          <div className="grid g3">
            {[
              { t: "Software engineering", d: "Custom web apps, mobile apps, UI/UX design and enterprise platforms.", h: "/services/software-engineering" },
              { t: "Cybersecurity", d: "Penetration testing, cloud reviews, monitoring, threat intelligence, training and compliance.", h: "/services/cybersecurity" },
              { t: "Products", d: "POS, ERP, Events and HR & Payroll, ready to use under one account.", h: "/products" },
            ].map((x) => (
              <Link key={x.t} href={x.h} className="card" data-rise>
                <h3 className="h3">{x.t}</h3>
                <p className="muted">{x.d}</p>
                <span className="card-foot">Learn more <Arrow size={16} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Who you work with. Hidden until lib/site.ts carries real words. */}
      {founderLive && (
        <section className="sec">
          <div className="wrap">
            <SecHead kicker="Who you work with" title="The person behind the work." />
            <div className="founder" data-rise>
              <figure className="founder-shot">
                {founder.photo ? (
                  <Image
                    src={founder.photo}
                    alt={`${founder.name}, ${founder.role} at ${site.brand}`}
                    width={720}
                    height={900}
                    sizes="(max-width: 860px) 100vw, 340px"
                    className="founder-img"
                    priority={false}
                  />
                ) : (
                  // No photograph yet. See components/Avatar.tsx.
                  <Avatar className="founder-avatar" />
                )}
              </figure>

              <div className="founder-body">
                <h3 className="founder-name">{founder.name}</h3>
                <p className="founder-role">{founder.role}</p>
                <p className="founder-bio">{founder.bio}</p>
                {!isPlaceholder(founder.bioMore) && <p className="founder-bio">{founder.bioMore}</p>}

                {founder.credentials.filter((c) => !isPlaceholder(c)).length > 0 && (
                  <ul className="founder-creds">
                    {founder.credentials.filter((c) => !isPlaceholder(c)).map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                )}

                {founder.links.filter((l) => !isPlaceholder(l.href)).length > 0 && (
                  <p className="founder-links">
                    {founder.links.filter((l) => !isPlaceholder(l.href)).map((l) => (
                      <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer me">
                        {l.label} <Arrow size={14} />
                      </a>
                    ))}
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      <Cta title="Let's build something *together*." primary={{ label: "Contact us", href: "/contact" }} secondary={{ label: "See our work", href: "/work" }} />
    </>
  )
}
