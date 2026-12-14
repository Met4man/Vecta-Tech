import { LOGO_PATH } from "./icons"

/**
 * Intro loader, ported from the TriangleLoader SwiftUI template but tracing
 * the Vecta mark instead of a triangle: the stroke runs around the logo's own
 * outline while an indicator springs between the mark's three extremities.
 *
 * Deliberately CSS-only and server-rendered. A client component would mount
 * after hydration, so the page would flash before the loader appeared; and a
 * JS-driven loader would strand anyone whose JS fails behind a permanent
 * overlay. Here the fade-out is a CSS animation with `forwards`, so the
 * overlay always clears itself.
 *
 * Tuning, all in app/globals.css:
 *   --load-cycle  how long one full trace takes (the visible loader time)
 *   --load-fade   the fade-out that follows
 * To remove the loader entirely, drop <Loader /> from app/layout.tsx.
 *
 * Under prefers-reduced-motion the whole overlay is display:none  -  see the
 * media query beside the keyframes.
 */
export default function Loader() {
  return (
    <div className="loader" role="status" aria-label="Loading">
      <svg className="loader-art" viewBox="0 0 324 184" fill="none" aria-hidden="true">
        {/*
          The mark's outline, drawn once. The Swift template draws its triangle
          twice because SwiftUI's .trim() clamps to 0...1 and cannot wrap; SVG
          needs no such trick, because the dash pattern of a CLOSED path carries
          on around the join. (Duplicating the path here would in fact break it:
          stroke-dasharray restarts at every subpath.) pathLength normalises the
          outline to 1, so the phase fractions below are the Swift ones.
        */}
        <path className="loader-trace" d={LOGO_PATH} pathLength={1} />
        <circle className="loader-dot" r={15} cx={0} cy={0} />
      </svg>
    </div>
  )
}
