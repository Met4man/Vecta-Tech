import type { Metadata } from "next"
import { site, real, isPlaceholder } from "@/lib/site"
import { PageHero } from "@/components/blocks"
import ContactForm from "@/components/ContactForm"
import Booking from "@/components/Booking"
import { Clock, Mail, Phone, Pin } from "@/components/icons"

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell us what you want to build or protect. We reply within one working day with next steps.",
  alternates: { canonical: "/contact" },
}

export default function Contact() {
  const hasBooking = !isPlaceholder(site.bookingUrl)
  const email = real(site.email)
  const phone = real(site.phone)

  const rows = [
    email ? { Ic: Mail, label: "Email", value: email, href: `mailto:${email}` } : null,
    phone ? { Ic: Phone, label: "Phone", value: phone, href: `tel:${phone.replace(/[^\d+]/g, "")}` } : null,
    { Ic: Pin, label: "Office", value: site.location, href: undefined },
    { Ic: Clock, label: "Hours", value: site.hours, href: undefined },
  ].filter(Boolean) as { Ic: (p: { size?: number }) => React.ReactElement; label: string; value: string; href?: string }[]

  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        kicker="Contact"
        title="Start a *project*."
        text={`Tell us what you want to build or protect. ${site.responsePromise}`}
      />

      <Booking />

      <section className="sec-sm" style={{ paddingTop: 0 }}>
        <div className="wrap split">
          <div>
            <h2 className="h3" style={{ marginBottom: 16 }}>{hasBooking ? "Prefer to write?" : "Send us a message"}</h2>
            <ContactForm />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {rows.map(({ Ic, label, value, href }) => (
              <div key={label} className="card contact-row">
                <span className="prod-ic"><Ic size={20} /></span>
                <div>
                  <p className="fine">{label}</p>
                  {href ? <a href={href} className="contact-val">{value}</a> : <p className="contact-val">{value}</p>}
                </div>
              </div>
            ))}
            <p className="fine">
              We never pass your details to anyone else. See our{" "}
              <a href="/privacy" className="ulink">privacy policy</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
