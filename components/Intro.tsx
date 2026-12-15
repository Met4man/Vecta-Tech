"use client"

import { usePathname } from "next/navigation"
import { useLayoutEffect } from "react"

/**
 * The route this has already armed. Module scope, not a ref: React Strict Mode
 * mounts, unmounts and remounts in development, so a per-instance guard sees
 * its own second mount as a navigation and replays the entrance on top of the
 * one the layout script is already running.
 */
let armed: string | null = null

/** The entrance keyframes, so stray animations elsewhere cannot end the run. */
const OURS = new Set(["wordRise", "copyIn", "copyFlat", "liftIn", "pillIn", "deviceIn", "floatIn"])

/**
 * Re-arms the hero entrance on a client-side navigation.
 *
 * The first load is armed by the inline script in app/layout.tsx, which runs
 * before the page paints and then detaches itself. A client-side navigation
 * paints new markup into that same document, long after the apparatus is gone,
 * so without this the second page's headline would simply be there.
 *
 * useLayoutEffect, not useEffect: the offstage state has to be in place before
 * the browser paints the new route, or the headline flashes in position and
 * then drops to animate it. The `now` class zeroes --intro-at, because there is
 * no loader overlay to wait behind on a route change.
 *
 * The run ends on the last entrance animation rather than on a named one: the
 * tail debounce fires once no further keyframe has finished for 180ms, so
 * retiming the sequence in CSS cannot strand an element half-animated. The
 * ceiling is the backstop for a tab that was hidden throughout.
 */
export default function Intro() {
  const path = usePathname()

  useLayoutEffect(() => {
    // First mount: the inline script in app/layout.tsx owns this load.
    if (armed === null || armed === path) {
      armed = path
      return
    }
    armed = path
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const root = document.documentElement
    let tail = 0
    let ceiling = 0

    const clean = () => {
      window.clearTimeout(tail)
      window.clearTimeout(ceiling)
      root.removeEventListener("animationend", onEnd, true)
      root.classList.remove("anim", "go", "now")
    }

    function onEnd(e: AnimationEvent) {
      if (!OURS.has(e.animationName)) return
      window.clearTimeout(tail)
      tail = window.setTimeout(clean, 180)
    }

    root.classList.add("anim", "now")
    root.addEventListener("animationend", onEnd, true)
    ceiling = window.setTimeout(clean, 3200)
    root.classList.add("go")

    return clean
  }, [path])

  return null
}
