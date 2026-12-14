"use client"

import { useState } from "react"
import { site, isPlaceholder } from "@/lib/site"
import { track } from "@/lib/track"
import { Arrow, Calendar } from "./icons"

/**
 * The primary conversion path: book a call rather than wait for a reply.
 * The iframe is only mounted on click, so an unopened booking widget costs
 * the page nothing.
 */
export default function Booking() {
  const [open, setOpen] = useState(false)
  const url = isPlaceholder(site.bookingUrl) ? null : site.bookingUrl

  if (!url) {
    // TODO(owner): set site.bookingUrl in lib/site.ts (Cal.com or Calendly) and
    // this becomes an embedded booking widget instead of a note.
    return null
  }

  return (
    <section className="sec-sm" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="booking">
          <div className="booking-head">
            <span className="prod-ic"><Calendar size={20} /></span>
            <div>
              <h2 className="h3">{site.bookingLabel}</h2>
              <p className="muted">Pick a time that suits you. No preparation needed  -  bring the problem, not a spec.</p>
            </div>
          </div>

          {open ? (
            <iframe
              src={url}
              title={site.bookingLabel}
              className="booking-frame"
              loading="lazy"
              allow="camera; microphone; fullscreen"
            />
          ) : (
            <div className="booking-actions">
              <button
                type="button"
                className="btn btn-dark"
                onClick={() => {
                  setOpen(true)
                  track("booking_open")
                }}
              >
                Show available times <Arrow size={16} />
              </button>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="ulink fine"
                onClick={() => track("booking_open", { mode: "new_tab" })}
              >
                Or open the calendar in a new tab
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
