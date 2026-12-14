import type { MetadataRoute } from "next"
import { SITE_URL, products } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  const pages: { path: string; priority: number; freq: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
    { path: "", priority: 1, freq: "weekly" },
    { path: "/services", priority: 0.9, freq: "monthly" },
    { path: "/services/software-engineering", priority: 0.9, freq: "monthly" },
    { path: "/services/cybersecurity", priority: 0.9, freq: "monthly" },
    { path: "/products", priority: 0.9, freq: "monthly" },
    ...products.map((p) => ({ path: `/products/${p.slug}`, priority: 0.8, freq: "monthly" as const })),
    { path: "/pricing", priority: 0.8, freq: "monthly" },
    { path: "/work", priority: 0.7, freq: "monthly" },
    { path: "/about", priority: 0.6, freq: "yearly" },
    { path: "/contact", priority: 0.8, freq: "yearly" },
    { path: "/security", priority: 0.5, freq: "yearly" },
    { path: "/privacy", priority: 0.3, freq: "yearly" },
    { path: "/terms", priority: 0.3, freq: "yearly" },
  ]

  return pages.map((p) => ({
    url: `${SITE_URL}${p.path}`,
    lastModified: now,
    changeFrequency: p.freq,
    priority: p.priority,
  }))
}
