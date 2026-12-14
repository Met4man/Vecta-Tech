/**
 * Renders a JSON-LD block. Structured data costs nothing visually and is what
 * search engines read for rich results.
 */
export default function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      // The data is ours, built in lib/schema.ts  -  never user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\u003c") }}
    />
  )
}
