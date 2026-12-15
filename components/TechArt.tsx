/**
 * Generated artwork for the home page: SVG drawn from the page's own tokens
 * rather than photography.
 *
 * Stock photos of people at laptops say nothing a visitor cannot already
 * guess, and every licensed one costs money and dates fast  -  this repo
 * already carries one watermarked file it cannot use. These cost a few KB,
 * take the theme's violet in either mode, and stay sharp at any size.
 *
 * Server-rendered on purpose: both variants are static SVG whose only motion
 * is a CSS animation, so nothing ships to the client and nothing waits for
 * hydration. Motion stops under prefers-reduced-motion  -  see globals.css.
 *
 * Variants
 *   build    nested frames resolving into a form; the engineering card
 *   protect  concentric arcs under a probe; the security card
 */

type Variant = "build" | "protect"

function Build() {
  return (
    <svg className="art art-card" viewBox="0 0 320 320" aria-hidden="true">
      <g fill="none" stroke="currentColor" opacity=".3">
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={40 + i * 26} y={40 + i * 26} width={240 - i * 52} height={240 - i * 52} rx={10} strokeWidth="1" opacity={1 - i * 0.18} />
        ))}
      </g>
      <g stroke="var(--violet)" strokeWidth="1.5" fill="none" strokeLinecap="round">
        <path d="M40 40h34M40 40v34" opacity=".9" />
        <path d="M280 280h-34M280 280v-34" opacity=".9" />
      </g>
      <circle cx="160" cy="160" r="5" fill="var(--violet)" className="art-pulse" />
    </svg>
  )
}

function Protect() {
  return (
    <svg className="art art-card" viewBox="0 0 320 320" aria-hidden="true">
      <g fill="none" stroke="currentColor" opacity=".3">
        {[52, 86, 120].map((rad, i) => (
          <circle key={rad} cx="160" cy="160" r={rad} strokeWidth="1" opacity={1 - i * 0.22} />
        ))}
      </g>
      {/* the probe: one arc that keeps going round the rings */}
      <g className="art-spin" style={{ transformOrigin: "160px 160px" }}>
        <path d="M160 40a120 120 0 0 1 104 60" fill="none" stroke="var(--violet)" strokeWidth="2" strokeLinecap="round" opacity=".85" />
      </g>
      <circle cx="160" cy="160" r="5" fill="var(--violet)" className="art-pulse" />
    </svg>
  )
}

export default function TechArt({ variant, className = "" }: { variant: Variant; className?: string }) {
  return (
    <span className={"tech-art " + className} aria-hidden="true">
      {variant === "build" ? <Build /> : <Protect />}
    </span>
  )
}
