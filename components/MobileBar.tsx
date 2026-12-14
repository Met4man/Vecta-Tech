"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { site, isPlaceholder } from "@/lib/site"
import { track } from "@/lib/track"
import { Arrow, Phone } from "./icons"

/**
 * Sticky action bar on phones. Buyers here reach for the phone, not a form.
 * Hidden on the contact page, where those actions are already on screen.
 */
export default function MobileBar() {
  const path = usePathname()
  if (path === "/contact") return null

  const phone = isPlaceholder(site.phone) ? null : site.phone

  return (
    <div className="mbar">
      {phone ? (
        <a
          href={`tel:${phone.replace(/[^\d+]/g, "")}`}
          className="mbar-btn"
          onClick={() => track("call_click", { from: path })}
        >
          <Phone size={18} /> Call
        </a>
      ) : null}
      <Link
        href="/contact"
        className="mbar-btn mbar-primary"
        onClick={() => track("cta_click", { label: "mobile_bar_quote", from: path })}
      >
        Get a quote <Arrow size={16} />
      </Link>
    </div>
  )
}
