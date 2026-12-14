"use client"

import { useRef } from "react"

/** Dark call-to-action card whose two glows follow the pointer at different speeds. */
export default function CtaGlow({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const move = (e: React.PointerEvent) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty("--gx", `${((e.clientX - r.left) / r.width) * 100}%`)
    el.style.setProperty("--gy", `${((e.clientY - r.top) / r.height) * 100}%`)
  }
  return (
    <div ref={ref} className="cta" onPointerMove={move}>
      <span className="cta-glow a" aria-hidden="true" />
      <span className="cta-glow b" aria-hidden="true" />
      {children}
    </div>
  )
}
