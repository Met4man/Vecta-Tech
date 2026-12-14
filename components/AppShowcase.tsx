import Image from "next/image"
import { Arrow } from "@/components/icons"
import { SecHead } from "@/components/blocks"

/**
 * Live work: screenshots of apps that are deployed and reachable right now.
 * Every tile below is a real screen captured from the URL in `apps`, so this
 * section stays honest - add a tile only when the app behind it is live.
 *
 * Layout follows the agency reference the owner supplied: a full-bleed band of
 * screens scrolling vertically at different speeds, with one device held still
 * in the middle of it.
 */

const apps = [
  {
    name: "Lupyana Polyclinic",
    kind: "Health care",
    href: "https://lupyana-polyclinic-gamma.vercel.app",
    text: "A 24-hour health centre in Vwawa, Mbozi. Services, opening hours, directions and appointment enquiries, in English and Swahili.",
  },
  {
    name: "PhishGuard",
    kind: "Email security",
    href: "https://phishguardtz.vercel.app",
    text: "Real-time email threat checking with a personal dashboard, organisation-wide policy controls and a phishing quiz that trains staff.",
  },
]

/** The screen held in the device at the centre of the band. */
const hero = { src: "/apps/lupyana-home.webp", alt: "The Lupyana Polyclinic site running on a phone" }

type Shot = { src: string; alt: string; label?: string }

/** Four columns, each scrolling on its own. Keep them the same length. */
const columns: Shot[][] = [
  [
    { src: "/apps/lupyana-hours.webp", alt: "Lupyana Polyclinic opening hours and contact cards", label: "Lupyana Polyclinic" },
    { src: "/apps/phishguard-features.webp", alt: "PhishGuard feature comparison screen" },
    { src: "/apps/lupyana-services.webp", alt: "Lupyana Polyclinic inpatient care service card" },
  ],
  [
    { src: "/apps/phishguard-quiz.webp", alt: "PhishGuard phishing quiz asking whether an email is genuine", label: "PhishGuard" },
    { src: "/apps/lupyana-contact.webp", alt: "Lupyana Polyclinic contact page with a map of the clinic" },
    { src: "/apps/phishguard-pricing.webp", alt: "PhishGuard pricing plans screen" },
  ],
  [
    { src: "/apps/lupyana-about.webp", alt: "Lupyana Polyclinic about page" },
    { src: "/apps/phishguard-products.webp", alt: "PhishGuard product chooser screen" },
    { src: "/apps/phishguard-contact.webp", alt: "PhishGuard contact screen" },
  ],
  [
    { src: "/apps/phishguard-checklist.webp", alt: "PhishGuard feature checklist" },
    { src: "/apps/lupyana-maternity.webp", alt: "Lupyana Polyclinic maternity and delivery suite card" },
    { src: "/apps/phishguard-enterprise.webp", alt: "PhishGuard enterprise plan screen" },
  ],
]

function Tile({ s, clone }: { s: Shot; clone?: boolean }) {
  return (
    <figure className="app-shot">
      <Image src={s.src} alt={clone ? "" : s.alt} width={420} height={742} sizes="(max-width: 620px) 48vw, (max-width: 1100px) 32vw, 25vw" loading="lazy" />
      {s.label ? <figcaption className="app-badge">{s.label}</figcaption> : null}
    </figure>
  )
}

export default function AppShowcase() {
  return (
    <section className="sec showcase" id="live-work">
      <div className="wrap">
        <SecHead
          kicker="Live work"
          title="Apps we have built, running right now."
          text="Not mockups. Every screen below is from a site you can open in a new tab and use today."
        />
        <div className="showcase-apps" data-rise>
          {apps.map((a) => (
            <a key={a.name} className="app-card" href={a.href} target="_blank" rel="noreferrer noopener">
              <p className="k">{a.kind}</p>
              <h3 className="h3">{a.name}</h3>
              <p className="muted">{a.text}</p>
              <span className="card-foot">
                Open the live site <Arrow size={16} />
              </span>
            </a>
          ))}
        </div>
      </div>

      <div className="showcase-stage">
        <div className="showcase-cols" aria-label="Screens from our live applications">
          {columns.map((col, i) => (
            <div className="app-col" key={i}>
              <div className="app-col-track">
                {col.map((s) => <Tile key={s.src} s={s} />)}
                {/* Second pass makes the loop seamless; it is decorative. */}
                <div aria-hidden="true" className="app-col-clone">
                  {col.map((s) => <Tile key={s.src + "-2"} s={s} clone />)}
                </div>
              </div>
            </div>
          ))}
        </div>
        <span className="showcase-halo" aria-hidden="true" />
        <div className="showcase-phone">
          <Image src={hero.src} alt={hero.alt} width={420} height={742} sizes="320px" priority={false} />
          <span className="showcase-phone-bar" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
