import type { Metadata } from "next"
import { advisory, billing, packages, servicePricing, isPlaceholder } from "@/lib/site"
import { Cta, Faq, PageHero, SecHead } from "@/components/blocks"
import PackageCards from "@/components/PackageCards"
import CompareTable from "@/components/CompareTable"
import JsonLd from "@/components/JsonLd"
import { offerCatalogueSchema } from "@/lib/schema"
import { SingleTestimonial } from "@/components/Proof"

export const metadata: Metadata = {
  title: "Pricing",
  description: "Fixed starting prices for websites, systems and apps, and quoted engagements for cybersecurity consultancy and AI automation.",
  alternates: { canonical: "/pricing" },
}

const pricingFaqs = [
  { q: "Is the price fixed?", a: "The price shown is the starting price for that package. We confirm the final scope and price after a free scoping call, before any work begins, so there are no surprises later." },
  { q: "What is not included?", a: "Domains and servers are paid by you, directly to the provider, so you own them and we never mark them up. Each package lists these separately from its price." },
  { q: "How do I pay?", a: "By mobile money, bank transfer or card, in instalments against the milestones agreed in the scope." },
  { q: "What happens after support ends?", a: "You can take a monthly support retainer for ongoing fixes and improvements, or simply call us when you need something. You own the code either way." },
  { q: "Can you work from an existing system?", a: "Yes. We can extend or take over a system someone else built, after reviewing it first. That is quoted rather than packaged." },
  { q: "How are security assessments priced?", a: "By scope: the number of apps, endpoints or hosts in the test. Every assessment starts with a free 30-minute scoping call." },
]

export default function Pricing() {
  return (
    <>
      <JsonLd data={offerCatalogueSchema()} />

      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Pricing" }]}
        kicker="Pricing"
        title={"Starting prices.\n*Clear* scope."}
        text="What each kind of project costs to start, and exactly what you pay for separately."
      />

      <section className="sec-sm" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <SecHead kicker="Build packages" title="Websites, systems and apps." />
          <PackageCards items={packages} />
          {!isPlaceholder(billing.priceNote) ? (
            <ul className="plan-notes"><li>{billing.priceNote}</li></ul>
          ) : null}
        </div>
      </section>

      <section className="sec-sm tint">
        <div className="wrap">
          <SecHead kicker="Compare" title="What each package includes." />
          <CompareTable />
          <div className="quote-slot">
            <SingleTestimonial index={1} />
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SecHead
            kicker="Consultancy and automation"
            title="Quoted by scope."
            text="These depend too much on your situation to carry a fixed price, so we quote them after a free scoping call."
          />
          <PackageCards items={advisory} columns="g2" />
        </div>
      </section>

      <section className="sec-sm tint">
        <div className="wrap">
          <SecHead kicker="Ongoing work" title="After the project ends." text="Most clients keep us close for a while. These are the usual arrangements." />
          <div className="grid g4">
            {servicePricing.map((s) => (
              <div key={s.title} className="card" data-rise>
                <p className="k">{s.price}</p>
                <h3 className="h3">{s.title}</h3>
                <p className="muted">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Faq items={pricingFaqs} title="Pricing questions" />
      <Cta title="Get a *quote* in days, not weeks." primary={{ label: "Request a quote", href: "/contact" }} secondary={{ label: "Browse products", href: "/products" }} />
    </>
  )
}
