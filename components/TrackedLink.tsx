"use client"

import Link from "next/link"
import type { ReactNode } from "react"
import { track, type TrackEvent } from "@/lib/track"

/**
 * A Link that records the click. Lets server components keep their CTAs
 * measurable without turning a whole page into a client component.
 */
export default function TrackedLink({
  href,
  label,
  event = "cta_click",
  className,
  children,
  external,
}: {
  href: string
  /** Short, non-personal name for this button, e.g. "hero_primary". */
  label: string
  event?: TrackEvent
  className?: string
  children: ReactNode
  external?: boolean
}) {
  const onClick = () => track(event, { label })

  if (external) {
    return (
      <a href={href} className={className} onClick={onClick} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    )
  }

  return (
    <Link href={href} className={className} onClick={onClick}>
      {children}
    </Link>
  )
}
