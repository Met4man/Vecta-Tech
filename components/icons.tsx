type P = { size?: number; className?: string }

function Svg({ size = 18, className, children }: P & { children: React.ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      {children}
    </svg>
  )
}

export const Arrow = (p: P) => <Svg {...p} className={"arrow " + (p.className ?? "")}><path d="M5 12h14M13 6l6 6-6 6" /></Svg>
export const Down = (p: P) => <Svg {...p}><path d="M6 9l6 6 6-6" /></Svg>
export const Menu = (p: P) => <Svg {...p}><path d="M4 7h16M4 12h16M4 17h16" /></Svg>
export const Close = (p: P) => <Svg {...p}><path d="M6 6l12 12M18 6L6 18" /></Svg>
export const Plus = (p: P) => <Svg {...p}><path d="M12 5v14M5 12h14" /></Svg>
export const Check = (p: P) => <Svg {...p} className={"check " + (p.className ?? "")}><path d="M5 12.5l4.5 4.5L19 7.5" /></Svg>
export const Code = (p: P) => <Svg {...p}><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" /></Svg>
export const Shield = (p: P) => <Svg {...p}><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></Svg>
export const Cart = (p: P) => <Svg {...p}><path d="M3 4h2l2.4 11.2a1 1 0 001 .8h9.2a1 1 0 001-.8L20 8H6.2" /><circle cx="9" cy="20" r="1.3" /><circle cx="17" cy="20" r="1.3" /></Svg>
export const Layers = (p: P) => <Svg {...p}><path d="M12 3l9 5-9 5-9-5z" /><path d="M3 13l9 5 9-5" /></Svg>
export const Ticket = (p: P) => <Svg {...p}><path d="M4 7h16v3a2 2 0 000 4v3H4v-3a2 2 0 000-4z" /><path d="M14 7v10" strokeDasharray="2 2" /></Svg>
export const Users = (p: P) => <Svg {...p}><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5" /><path d="M16 4.8a3.5 3.5 0 010 6.4M18 14.8c2 .7 3.2 2.4 3.5 5.2" /></Svg>
export const Mail = (p: P) => <Svg {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3.5 6.5L12 13l8.5-6.5" /></Svg>
export const Phone = (p: P) => <Svg {...p}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" /></Svg>
// A stroked bubble and handset rather than the WhatsApp wordmark glyph: it sits
// with the rest of this set, and avoids shipping someone else's trademark artwork.
export const WhatsApp = (p: P) => <Svg {...p}><path d="M3.4 20.6l1.3-3.9a8.2 8.2 0 113.1 3.1z" /><path d="M9.3 9.1c.2 1 .7 1.9 1.4 2.6.7.7 1.6 1.2 2.6 1.4l.9-1.1 1.7.9-.3 1.4c-1.5.3-3.3-.4-4.7-1.8s-2.1-3.2-1.8-4.7l1.4-.3z" /></Svg>
export const Pin = (p: P) => <Svg {...p}><path d="M12 21s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="9" r="2.5" /></Svg>
export const Quote = (p: P) => <Svg {...p}><path d="M9.5 6C6.8 7.2 5 9.8 5 13v5h5.5v-5.5H8c0-2 .6-3.4 2.3-4.3zM19 6c-2.7 1.2-4.5 3.8-4.5 7v5H20v-5.5h-2.5c0-2 .6-3.4 2.3-4.3z" fill="currentColor" stroke="none" /></Svg>
export const Clock = (p: P) => <Svg {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5.5l3.5 2" /></Svg>
export const Calendar = (p: P) => <Svg {...p}><rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M3.5 10h17M8 3.5v3M16 3.5v3" /></Svg>

export const Sun = (p: P) => <Svg {...p}><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2.2M12 19.3v2.2M4.2 4.2l1.6 1.6M18.2 18.2l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.2 19.8l1.6-1.6M18.2 5.8l1.6-1.6" /></Svg>
export const Moon = (p: P) => <Svg {...p}><path d="M20 14.5A8.5 8.5 0 019.5 4a8.5 8.5 0 1010.5 10.5z" /></Svg>

export const productIcon: Record<string, (p: P) => React.ReactElement> = {
  pos: Cart,
  erp: Layers,
  events: Ticket,
  "hr-payroll": Users,
}

/**
 * The Vecta mark: a single angular V, cut by a slash.
 * Traced from the supplied artwork (32.2 degree diagonals, 10px corner radius).
 * Fills with currentColor so each surface can colour it from the theme  - 
 * see .brand svg in globals.css.
 */
export const LOGO_PATH =
  "M10 0 L124.4 0 A10 10 0 0 1 129.7 18.5 L52.8 66.8 A10.85 10.85 0 0 0 64.4 85.2 L197.5 1.5 A10 10 0 0 1 202.8 0 L314.6 0 A10 10 0 0 1 319.9 18.5 L59 182.5 A10 10 0 0 1 53.7 184 L10 184 A10 10 0 0 1 0 174 L0 10 A10 10 0 0 1 10 0Z"

export const LOGO_RATIO = 324 / 184

export function Logo({ size = 26 }: { size?: number }) {
  return (
    <svg
      width={Math.round(size * LOGO_RATIO)}
      height={size}
      viewBox="0 0 324 184"
      fill="none"
      aria-hidden="true"
    >
      <path d={LOGO_PATH} fill="currentColor" />
    </svg>
  )
}
