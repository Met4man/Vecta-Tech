import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { products, site } from "@/lib/site"
import { Cta, Faq, PageHero, SecHead } from "@/components/blocks"
import ProductVisual from "@/components/ProductVisual"
import TrackedLink from "@/components/TrackedLink"
import JsonLd from "@/components/JsonLd"
import { productSchema } from "@/lib/schema"
import { Arrow, productIcon } from "@/components/icons"

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const p = products.find((x) => x.slug === slug)
  if (!p) return { title: "Product" }
  return {
    title: p.name,
    description: p.text,
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: { title: `${site.brand} ${p.name}`, description: p.text, url: `/products/${p.slug}` },
  }
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const p = products.find((x) => x.slug === slug)
  if (!p) notFound()
  const others = products.filter((x) => x.slug !== p.slug)
  const Ic = productIcon[p.slug]

  // Three alternating blocks: two features each, with a drawn screen alongside.
  const blocks = [
    { features: p.features.slice(0, 2), visual: "main" as const },
    { features: p.features.slice(2, 4), visual: "list" as const },
    { features: p.features.slice(4, 6), visual: "chart" as const },
  ].filter((b) => b.features.length > 0)

  const demoLive = p.demo === "live" && p.demoUrl

  return (
    <>
      <JsonLd data={productSchema(p)} />

      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Products", href: "/products" }, { label: p.name }]}
        kicker={`${site.brand} ${p.name}`}
        title={p.tagline}
        text={p.text}
      >
        {demoLive ? (
          <TrackedLink href={p.demoUrl as string} label={`demo_${p.slug}`} event="demo_click" className="btn btn-dark" external>
            Try the demo <Arrow size={16} />
          </TrackedLink>
        ) : (
          <TrackedLink href="/contact" label={`demo_request_${p.slug}`} event="demo_click" className="btn btn-dark">
            Request a demo <Arrow size={16} />
          </TrackedLink>
        )}
        <Link href="/pricing" className="btn btn-ghost">See pricing <Arrow size={16} /></Link>
      </PageHero>

      {p.demo === "planned" && !demoLive ? (
        <div className="wrap">
          <p className="demo-note">
            A self-serve demo is on the way. For now we set up a trial account with your own data, usually
            within a working day.
          </p>
        </div>
      ) : null}

      {blocks.map((b, i) => (
        <section key={i} className={"sec-sm" + (i % 2 === 1 ? " tint" : "")}>
          <div className="wrap feature-row" data-flip={i % 2 === 1 ? "" : undefined}>
            <div className="feature-copy">
              {i === 0 ? <p className="k" data-rise>Features</p> : null}
              {b.features.map((f) => (
                <div key={f.title} data-rise>
                  <h2 className="h3 feature-h">
                    <span className="prod-ic" style={{ width: 36, height: 36, borderRadius: 10 }} aria-hidden="true"><Ic size={16} /></span>
                    {f.title}
                  </h2>
                  <p className="muted">{f.text}</p>
                </div>
              ))}
            </div>
            <div className="feature-vis" data-rise>
              {b.visual === "main" && p.screenshot ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.screenshot} alt={`${site.brand} ${p.name} screen`} className="vis-shot" loading="lazy" decoding="async" />
              ) : (
                <ProductVisual
                  slug={p.slug}
                  variant={b.visual}
                  items={p.features.map((f) => f.title)}
                  chartLabel={`${p.name} this week`}
                />
              )}
            </div>
          </div>
        </section>
      ))}

      <section className="sec dark">
        <div className="wrap">
          <SecHead kicker="Who it's for" title="Made for businesses like yours." />
          <div className="chips" data-rise>
            {p.forWho.map((w) => <span key={w} className="chip" style={{ fontSize: 17, padding: "12px 20px" }}>{w}</span>)}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SecHead kicker="Works with" title="Add the rest when you need it." />
          <div className="grid g3">
            {others.map((o) => {
              const OIc = productIcon[o.slug]
              return (
                <Link key={o.slug} href={`/products/${o.slug}`} className="prod" data-rise>
                  <span className="prod-ic"><OIc size={22} /></span>
                  <h3 className="h3">{o.name}</h3>
                  <p className="muted">{o.short}</p>
                  <span className="card-foot">Learn more <Arrow size={16} /></span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <Faq />
      <Cta title={`Try ${p.name} with your own *business*.`} text="Book a demo and we set up a trial account for you." primary={{ label: "Request a demo", href: "/contact" }} />
    </>
  )
}
