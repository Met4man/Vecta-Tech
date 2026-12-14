import { billing, money, type Package } from "@/lib/site"
import TrackedLink from "./TrackedLink"
import { Arrow, Check } from "./icons"

/**
 * Pricing cards for one-off project packages. No billing toggle: these are
 * project prices, not subscriptions.
 */
export default function PackageCards({ items, columns = "g3" }: { items: Package[]; columns?: string }) {
  return (
    <div className={"grid " + columns}>
      {items.map((p) => (
        <div key={p.slug} className="plan" data-featured={p.featured || undefined} data-rise>
          {p.featured ? <span className="badge">Most popular</span> : null}
          <h3 className="h3" style={{ fontSize: 24 }}>{p.name}</h3>
          <p className="muted">{p.text}</p>

          <p className="plan-price-row">
            {typeof p.price === "number" ? (
              <>
                <span className="plan-cur">{billing.currency}</span>
                <span className="plan-price">{money(p.price)}</span>
                <br />
                <span className="muted">{p.unit}</span>
              </>
            ) : (
              <>
                <span className="plan-price plan-price-soft">{p.priceLabel || "Price on request"}</span>
                <br />
                <span className="muted">{p.unit}</span>
              </>
            )}
          </p>

          {p.items.length > 0 ? (
            <ul>
              {p.items.map((i) => (
                <li key={i}><Check size={16} /> {i}</li>
              ))}
            </ul>
          ) : null}

          {p.clientCosts?.length ? (
            <div className="plan-costs">
              <p className="fine">Paid directly by you, not to us:</p>
              <ul className="plan-cost-list">
                {p.clientCosts.map((c) => <li key={c}>{c}</li>)}
              </ul>
            </div>
          ) : null}

          <TrackedLink
            href={p.cta.href}
            label={`package_${p.slug}`}
            className={"btn " + (p.featured ? "btn-light" : "btn-dark")}
          >
            {p.cta.label} <Arrow size={16} />
          </TrackedLink>
        </div>
      ))}
    </div>
  )
}
