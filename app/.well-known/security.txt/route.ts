import { SITE_URL, legal, site, real } from "@/lib/site"

/**
 * RFC 9116 security.txt. Served as a route so it tracks NEXT_PUBLIC_SITE_URL
 * and never goes stale: Expires is always twelve months ahead.
 */
export const dynamic = "force-dynamic"

export function GET() {
  const contact = real(legal.securityEmail) || real(site.email)
  const expires = new Date()
  expires.setFullYear(expires.getFullYear() + 1)

  const lines = [
    contact ? `Contact: mailto:${contact}` : "# TODO(owner): set legal.securityEmail in lib/site.ts",
    `Expires: ${expires.toISOString().replace(/\.\d{3}Z$/, "Z")}`,
    "Preferred-Languages: en, sw",
    `Canonical: ${SITE_URL}/.well-known/security.txt`,
    `Policy: ${SITE_URL}/security`,
    "",
    "# Please read the policy before testing. We do not run a paid bug bounty.",
    "",
  ]

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  })
}
