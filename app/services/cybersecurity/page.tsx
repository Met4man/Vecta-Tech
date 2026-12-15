import type { Metadata } from "next"
import Link from "next/link"
import { assessmentSteps, securityServices } from "@/lib/site"
import { Cta, Faq, PageHero, SecHead, Statement, Steps } from "@/components/blocks"
import { Arrow } from "@/components/icons"

export const metadata: Metadata = {
  title: "Cybersecurity",
  description: "Penetration testing, cloud security reviews, SOC monitoring, phishing simulation and ISO 27001 and PDPA compliance work in Tanzania.",
  alternates: { canonical: "/services/cybersecurity" },
}

const audiences = [
  { title: "Banks and fintech", text: "Testing and monitoring that supports your regulator's expectations and your customers' trust." },
  { title: "SMEs", text: "Affordable assessments sized to one app, one office network or one cloud account." },
  { title: "Clinics, schools and NGOs", text: "Protection for the personal data you hold, and training for the staff who handle it." },
]

const secFaqs = [
  { q: "Will testing break our live system?", a: "We agree the scope and test window with you first, and can test a staging copy instead of production." },
  { q: "What do we get at the end?", a: "A report with every finding, its risk, proof and fix, plus a short summary for management. A retest is included." },
  { q: "Do you sign an NDA?", a: "Yes. We sign a non-disclosure agreement and a written authorisation to test before any work starts." },
  { q: "Can you help us comply with the data protection law?", a: "Yes. We assess your gaps against Tanzania's Personal Data Protection Act and ISO 27001/27002, and write the policies you need." },
]

export default function Cybersecurity() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "Cybersecurity" }]}
        kicker="Cybersecurity"
        title={"Find the weak spots\nbefore *someone else* does."}
        text="Offensive testing, defensive monitoring and the people and policy side, for banks, SMEs and anyone holding customer data."
      >
        <Link href="/contact" className="btn btn-dark">Book a security assessment <Arrow size={16} /></Link>
        <Link href="/pricing" className="btn btn-ghost">How pricing works <Arrow size={16} /></Link>
      </PageHero>

      <section className="sec-sm">
        <div className="wrap">
          <SecHead kicker="What we do" title="Six services, from the first test to the last policy." />
          <div className="grid g3">
            {securityServices.map((s, i) => (
              <article key={s.title} className="card" data-rise>
                <span className="num">0{i + 1}</span>
                <h3 className="h3">{s.title}</h3>
                <p className="muted">{s.text}</p>
                <p className="out"><strong>You receive:</strong> {s.out}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Statement text="Attackers do not wait for your annual audit. We test the way they do: *manually,* patiently and with your real business logic in mind." />
        </div>
      </section>

      <section className="sec dark">
        <div className="wrap">
          <SecHead kicker="How an assessment runs" title="Five steps, from scope to retest." />
          <Steps steps={assessmentSteps} />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SecHead kicker="Who we protect" title="Security sized to your organisation." />
          <div className="grid g3">
            {audiences.map((a) => (
              <div key={a.title} className="card" data-rise>
                <h3 className="h3">{a.title}</h3>
                <p className="muted">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Faq items={secFaqs} title="Before you book a test" />
      <Cta title="Find out where you are *exposed*." text="Start with a free 30-minute scoping call. We tell you what to test first and what it costs." primary={{ label: "Book a scoping call", href: "/contact" }} />
    </>
  )
}
