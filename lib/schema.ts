import { SITE_URL, billing, faqs, legal, packages, advisory, products, site, real, type Product } from "./site"

const ORG_ID = `${SITE_URL}/#organisation`

/** Only include a field when we actually have the fact. */
function prune<T extends Record<string, unknown>>(obj: T): T {
  for (const k of Object.keys(obj)) if (obj[k] === undefined) delete obj[k]
  return obj
}

export function organisationSchema() {
  const socials = site.social.map((s) => real(s.href)).filter(Boolean)
  return prune({
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORG_ID,
    name: site.brand,
    legalName: real(site.legalName),
    url: SITE_URL,
    logo: `${SITE_URL}/icon.svg`,
    image: `${SITE_URL}/opengraph-image`,
    description: site.description,
    email: real(site.email),
    telephone: real(site.phone),
    areaServed: [
      { "@type": "Country", name: "Tanzania" },
      { "@type": "Place", name: "East Africa" },
    ],
    knowsAbout: [
      "Software engineering",
      "Web application development",
      "Mobile application development",
      "Penetration testing",
      "Cloud security",
      "ISO 27001",
      "Tanzania Personal Data Protection Act",
    ],
    sameAs: socials.length ? socials : undefined,
    address: prune({
      "@type": "PostalAddress",
      streetAddress: real(site.address.street),
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: real(site.address.postal),
      addressCountry: site.address.country,
    }),
    contactPoint: real(site.email)
      ? [
          prune({
            "@type": "ContactPoint",
            contactType: "sales",
            email: real(site.email),
            telephone: real(site.phone),
            areaServed: "TZ",
            availableLanguage: ["en", "sw"],
          }),
          prune({
            "@type": "ContactPoint",
            contactType: "security",
            email: real(legal.securityEmail) || real(site.email),
          }),
        ]
      : undefined,
  })
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: site.brand,
    publisher: { "@id": ORG_ID },
    inLanguage: "en",
  }
}

export function breadcrumbSchema(crumbs: { label: string; href?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) =>
      prune({
        "@type": "ListItem",
        position: i + 1,
        name: c.label,
        item: c.href ? `${SITE_URL}${c.href === "/" ? "" : c.href}` : undefined,
      }),
    ),
  }
}

export function faqSchema(items: { q: string; a: string }[] = faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  }
}

/**
 * Product + Offer. Offers are emitted only where a real price exists, so the
 * markup never claims a price we have not set.
 */
export function productSchema(p: Product) {
  // No offers: these products have no published price yet, and inventing one in
  // structured data is still inventing one.
  return prune({
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `${site.brand} ${p.name}`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, Android, iOS",
    url: `${SITE_URL}/products/${p.slug}`,
    description: p.text,
    publisher: { "@id": ORG_ID },
    featureList: p.features.map((f) => f.title),
  })
}

/** The project packages, as an offer catalogue on the pricing page. */
export function offerCatalogueSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: `${site.brand} services`,
    url: `${SITE_URL}/pricing`,
    itemListElement: [...packages, ...advisory].map((p, i) =>
      prune({
        "@type": "Offer",
        position: i + 1,
        name: p.name,
        description: p.text,
        url: `${SITE_URL}/pricing`,
        price: typeof p.price === "number" ? String(p.price) : undefined,
        priceCurrency: typeof p.price === "number" ? billing.currency : undefined,
        availability: "https://schema.org/InStock",
        itemOffered: {
          "@type": "Service",
          name: p.name,
          description: p.text,
          provider: { "@id": ORG_ID },
        },
      }),
    ),
  }
}

export function serviceSchema(name: string, description: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${SITE_URL}${path}`,
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "Tanzania" },
  }
}

export { products }
