import type { Metadata } from "next"
import Link from "next/link"
import { products, site } from "@/lib/site"
import { Cta, PageHero, SecHead, Statement, Ticks } from "@/components/blocks"
import { Arrow, productIcon } from "@/components/icons"

export const metadata: Metadata = {
  title: "Products",
  description: "POS, ERP, Events and HR & Payroll: ready-made business software for Tanzanian companies, sharing one account and one set of data.",
  alternates: { canonical: "/products" },
}

export default function Products() {
  return (
    <>
      <PageHero crumbs={[{ label: "Home", href: "/" }, { label: "Products" }]} kicker="Products" title={"Business apps,\n*one* account."} text={`${products.map((p) => p.name).join(", ")}: ready-made software for Tanzanian businesses, sharing one login and one set of data.`}>
        <Link href="/pricing" className="btn btn-dark">See pricing <Arrow size={16} /></Link>
        <Link href="/contact" className="btn btn-ghost">Request a demo <Arrow size={16} /></Link>
      </PageHero>

      <section className="sec-sm">
        <div className="wrap grid g2">
          {products.map((p) => {
            const Ic = productIcon[p.slug]
            return (
              <Link key={p.slug} href={`/products/${p.slug}`} className="card" data-rise style={{ padding: 36 }}>
                <span className="prod-ic"><Ic size={22} /></span>
                <h2 className="h3" style={{ fontSize: 28 }}>{site.brand} {p.name}</h2>
                <p className="muted">{p.tagline}</p>
                <Ticks items={p.features.slice(0, 3).map((f) => f.title)} />
                <span className="card-foot">Explore {p.name} <Arrow size={16} /></span>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Statement text="Sales at the counter post to the *books*, the books know the *stock*, and payroll knows who worked. One account ties it together." />
        </div>
      </section>

      <section className="sec-sm tint">
        <div className="wrap">
          <SecHead kicker="Included with every product" title="The basics, done properly." />
          <div className="grid g4">
            {[
              { t: "Mobile money", d: "Take and send payments by mobile money where it fits." },
              { t: "English and Swahili", d: "Every screen in both languages." },
              { t: "Secure by default", d: "Two-step login, user roles and daily backups." },
              { t: "Local support", d: "Help by phone, email and WhatsApp from Dar es Salaam." },
            ].map((x) => (
              <div key={x.t} className="card" data-rise>
                <h3 className="h3">{x.t}</h3>
                <p className="muted">{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Cta title="See it with your own *data*." text="Book a demo and we set up a trial account for your business." primary={{ label: "Request a demo", href: "/contact" }} />
    </>
  )
}
