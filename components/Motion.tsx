"use client"

import { usePathname } from "next/navigation"
import { useEffect } from "react"

type Gsap = typeof import("gsap").default
type ST = typeof import("gsap/ScrollTrigger").ScrollTrigger

/**
 * Every scroll-linked motion on the site, set up again on each page.
 * Mark elements with classes / attributes and they animate:
 *   .device        hero product stands up as it scrolls in
 *   .float-in      floating cards drift
 *
 * The hero entrance (.hw, .hf, .device-wrap, .float) is NOT here: it is armed
 * before first paint in app/globals.css and app/layout.tsx.
 *   .bword         statement words ink in as you scroll
 *   .stat-rule     hairlines draw in;  .count[data-to] counts up
 *   [data-rise]    rises in once, in batches
 *   .cta           grows into its frame
 *   .bigmark span  footer wordmark rises letter by letter
 * Nothing moves under prefers-reduced-motion.
 *
 * GSAP is about 70KB and nothing above the fold depends on it, so it is
 * imported after first paint rather than shipped in the initial bundle.
 */
export default function Motion() {
  const path = usePathname()

  useEffect(() => {
    let cancelled = false
    let cleanup: (() => void) | undefined

    const setup = (gsap: Gsap, ScrollTrigger: ST) => {
      gsap.registerPlugin(ScrollTrigger)
      const q = (s: string) => gsap.utils.toArray<HTMLElement>(s)
      const one = (s: string) => document.querySelector(s)
      const mm = gsap.matchMedia()

      mm.add({ motion: "(prefers-reduced-motion: no-preference)", wide: "(min-width: 900px)" }, (ctx) => {
        const { motion, wide } = ctx.conditions as { motion: boolean; wide: boolean }
        if (!motion) {
          q(".count").forEach((el) => (el.textContent = (el.dataset.to ?? "") + (el.dataset.suffix ?? "")))
          return
        }

        gsap.fromTo(".progress", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.3 } })

        // The hero entrance used to live here. It does not any more: GSAP is
        // imported at idle, so everything above the fold has already been
        // painted in place by the time a `from` tween could pull it offstage,
        // which reads as a flicker rather than an entrance. It is now armed
        // before first paint  -  see the entrance block in app/globals.css,
        // the inline script in app/layout.tsx and components/Intro.tsx  -  and
        // this file keeps only the scroll-linked work.

        const device = one(".device")
        if (device)
          gsap.fromTo(device, { rotateX: wide ? 22 : 10, scale: wide ? 0.9 : 0.96 }, { rotateX: 0, scale: 1, ease: "none", scrollTrigger: { trigger: ".device-wrap", start: "top 96%", end: wide ? "top 18%" : "top 40%", scrub: 0.7 } })
        if (wide && one(".hero"))
          q(".float-in").forEach((el, i) => gsap.to(el, { y: -70 - i * 60, rotate: i ? 2 : -2, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } }))
        // Drifts the hero gradient on scroll. No scale: the mesh is a live
        // canvas, and scaling it would just resample the same pixels.
        if (one(".hero-mesh")) gsap.to(".hero-mesh", { yPercent: 18, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } })

        q(".statement").forEach((st) => {
          const words = st.querySelectorAll(".bword")
          if (words.length) gsap.fromTo(words, { opacity: 0.14 }, { opacity: 1, stagger: 0.05, ease: "none", scrollTrigger: { trigger: st, start: "top 82%", end: "bottom 48%", scrub: true } })
        })
        q(".stats").forEach((s) => {
          gsap.fromTo(s.querySelectorAll(".stat-rule"), { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: "power3.inOut", stagger: 0.12, scrollTrigger: { trigger: s, start: "top 85%", once: true } })
        })
        q(".count").forEach((el) => {
          const to = Number(el.dataset.to ?? 0)
          const o = { v: 0 }
          const suffix = el.dataset.suffix ?? ""
          el.textContent = "0" + suffix
          gsap.to(o, { v: to, duration: 1.6, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 88%", once: true }, onUpdate: () => (el.textContent = Math.round(o.v) + suffix) })
        })

        // Because GSAP arrives after first paint, anything already on screen has
        // been seen  -  hiding it now in order to animate it in would read as a
        // flicker. Only elements still below the fold get the rise treatment.
        const fold = window.innerHeight * 0.92
        const rise = q("[data-rise]").filter((el) => el.getBoundingClientRect().top > fold)
        if (rise.length) {
          gsap.set(rise, { y: 34, autoAlpha: 0 })
          ScrollTrigger.batch(rise, { start: "top 92%", once: true, onEnter: (els) => gsap.to(els, { y: 0, autoAlpha: 1, duration: 0.95, ease: "power3.out", stagger: 0.07, overwrite: true }) })
        }

        q(".plan").forEach((p) => gsap.fromTo(p.querySelectorAll(".check path"), { strokeDashoffset: 26 }, { strokeDashoffset: 0, duration: 0.7, ease: "power2.out", stagger: 0.12, scrollTrigger: { trigger: p, start: "top 80%", once: true } }))

        q(".cta").forEach((c) => gsap.fromTo(c, { scale: 0.9, borderRadius: 48 }, { scale: 1, borderRadius: 28, ease: "none", scrollTrigger: { trigger: c, start: "top 98%", end: "top 45%", scrub: 0.6 } }))

        const big = one(".bigmark")
        if (big) gsap.from(".bigmark span", { yPercent: 105, ease: "none", stagger: 0.04, scrollTrigger: { trigger: big, start: "top bottom", end: "bottom bottom", scrub: 0.6 } })
      })

      let t = 0
      const ro = new ResizeObserver(() => {
        clearTimeout(t)
        t = window.setTimeout(() => ScrollTrigger.refresh(), 160)
      })
      ro.observe(document.body)

      return () => {
        ro.disconnect()
        clearTimeout(t)
        mm.revert()
      }
    }

    const load = async () => {
      const [gsapMod, stMod] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")])
      if (cancelled) return
      cleanup = setup(gsapMod.default, stMod.ScrollTrigger)
    }

    // Wait for an idle moment, but never longer than half a second.
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number
    }
    let timer = 0
    if (w.requestIdleCallback) w.requestIdleCallback(() => void load(), { timeout: 500 })
    else timer = window.setTimeout(() => void load(), 120)

    return () => {
      cancelled = true
      clearTimeout(timer)
      cleanup?.()
    }
  }, [path])

  return null
}
