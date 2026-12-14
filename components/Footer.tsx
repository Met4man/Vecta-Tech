import Link from "next/link"
import { site, servicesNav, products, real } from "@/lib/site"
import { Logo } from "./icons"

export default function Footer() {
  const email = real(site.email)
  const phone = real(site.phone)
  // Only render social links that actually point somewhere.
  const social = site.social.filter((s) => real(s.href)).map((s) => ({ label: s.label, href: s.href }))

  const cols = [
    { title: "Services", links: [...servicesNav.map((s) => ({ label: s.label, href: s.href })), { label: "All services", href: "/services" }] },
    { title: "Products", links: [...products.map((p) => ({ label: p.name, href: `/products/${p.slug}` })), { label: "All products", href: "/products" }] },
    { title: "Company", links: [{ label: "About", href: "/about" }, { label: "Work", href: "/work" }, { label: "Pricing", href: "/pricing" }, { label: "Contact", href: "/contact" }] },
    { title: "Legal", links: [{ label: "Privacy", href: "/privacy" }, { label: "Terms", href: "/terms" }, { label: "Security", href: "/security" }] },
    ...(social.length ? [{ title: "Follow", links: social }] : []),
  ]

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Link href="/" className="brand" style={{ marginBottom: 16 }}>
              <Logo /> <span>{site.brand}</span>
            </Link>
            <p style={{ color: "var(--deep-muted)", maxWidth: 320, marginTop: 16 }}>{site.tagline}</p>
            <ul style={{ marginTop: 20, color: "var(--deep-muted)" }}>
              {email ? <li><a href={`mailto:${email}`}>{email}</a></li> : null}
              {phone ? <li><a href={`tel:${phone.replace(/[^\d+]/g, "")}`}>{phone}</a></li> : null}
              <li>{site.location}</li>
            </ul>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              {/* h3, not h4: the page's previous heading is an h2, and skipping a level fails an accessibility audit. */}
              <h3>{c.title}</h3>
              <ul>
                {c.links.map((l) => (
                  <li key={l.label}>
                    {l.href.startsWith("http") ? (
                      <a href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
                    ) : (
                      <Link href={l.href}>{l.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="foot-legal">
          <span>Â© {new Date().getFullYear()} {real(site.legalName) || site.brand}. All rights reserved.</span>
          <span>Built in Tanzania</span>
        </div>
      </div>
      <div className="bigmark" aria-hidden="true">
        {site.brand.split("").map((ch, i) => (
          <span key={i}>{ch}</span>
        ))}
      </div>
    </footer>
  )
}
