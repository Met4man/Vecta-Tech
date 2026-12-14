/**
 * One place to record a conversion event.
 *
 * No analytics provider is wired up yet, so this is a no-op in production and a
 * console line in development. When you pick one (Plausible and Umami are
 * cookie-free, so they need no consent banner), add its script in
 * app/layout.tsx and send the event from the single branch below  -  every call
 * site on the site already goes through here.
 */

type Props = Record<string, string | number | boolean | undefined>

declare global {
  interface Window {
    plausible?: (event: string, opts?: { props?: Props }) => void
    umami?: { track: (event: string, data?: Props) => void }
  }
}

export type TrackEvent =
  | "cta_click"
  | "form_submit"
  | "form_error"
  | "call_click"
  | "email_click"
  | "booking_open"
  | "pricing_toggle"
  | "demo_click"

/** Never pass personal data (names, emails, message text) in props. */
export function track(event: TrackEvent, props?: Props) {
  if (typeof window === "undefined") return
  try {
    if (window.plausible) window.plausible(event, props ? { props } : undefined)
    else if (window.umami) window.umami.track(event, props)
    else if (process.env.NODE_ENV === "development") console.debug("[track]", event, props ?? {})
  } catch {
    // Analytics must never break a click.
  }
}
