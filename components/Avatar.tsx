/**
 * A drawn stand-in for a portrait, used on the about page until there is a
 * real photograph.
 *
 * It is deliberately an abstraction, not a face: a generated likeness of a
 * named, real person would be a small lie on a page whose whole job is to say
 * who you actually are. This reads as "portrait goes here" while still looking
 * like it belongs to the site  -  it is built from the same violet token as
 * everything else, so it follows the theme in light and dark.
 *
 * Server-rendered static SVG, same as components/TechArt.tsx: no client
 * JavaScript, no hydration wait, sharp at any size.
 */

export default function Avatar({ className = "" }: { className?: string }) {
  return (
    <svg
      className={"avatar " + className}
      viewBox="0 0 320 400"
      role="img"
      aria-label="Illustrated portrait placeholder"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="avatar-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--violet)" stopOpacity=".17" />
          <stop offset="1" stopColor="var(--violet)" stopOpacity=".04" />
        </linearGradient>
        <linearGradient id="avatar-figure" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="var(--violet)" stopOpacity=".8" />
          <stop offset="1" stopColor="var(--violet)" stopOpacity=".46" />
        </linearGradient>
      </defs>

      <rect width="320" height="400" fill="url(#avatar-bg)" />

      {/* Two faint rings centred on the head. They give the panel some depth
          without turning into decoration that competes with the text. */}
      <g fill="none" stroke="var(--violet)">
        <circle cx="160" cy="168" r="98" strokeWidth="1" opacity=".4" />
        <circle cx="160" cy="168" r="126" strokeWidth="1" opacity=".22" />
      </g>

      {/* Shoulders, then head: the gap between them is what makes the shape
          read as a person rather than a blob. */}
      <path d="M160 258c-70 0-128 48-128 142h256c0-94-58-142-128-142z" fill="url(#avatar-figure)" />
      <circle cx="160" cy="168" r="58" fill="url(#avatar-figure)" />

      {/* One lit arc on the outer ring, with its node. */}
      <path
        d="M160 70a98 98 0 0 1 84 49"
        fill="none"
        stroke="var(--violet)"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity=".9"
      />
      <circle cx="244" cy="119" r="5" fill="var(--violet)" />
    </svg>
  )
}
