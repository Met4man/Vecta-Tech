"use client"

import Link from "next/link"
import { useState } from "react"
import { liveProjects } from "@/lib/site"
import ProjectCard from "./ProjectCard"

const filters = ["All", "Software", "Security"] as const

export default function WorkGrid() {
  const [f, setF] = useState<(typeof filters)[number]>("All")
  const shown = liveProjects.filter((p) => f === "All" || p.category === f)
  return (
    <>
      {/* An h2 here keeps the heading order unbroken: the page's h1 is the hero,
          and the project cards below are h3s. */}
      <h2 className="k" style={{ marginBottom: 20 }}>
        {f === "All" ? "All projects" : f + " projects"}
        <span className="sr">, {shown.length} shown</span>
      </h2>
      <div className="filters" role="group" aria-label="Filter projects">
        {filters.map((x) => (
          <button key={x} type="button" className="filter" aria-pressed={f === x} onClick={() => setF(x)}>
            {x}
          </button>
        ))}
      </div>
      {shown.length > 0 ? (
        <div className="grid g3">
          {shown.map((p, i) => (
            <ProjectCard key={p.title + i + f} p={p} />
          ))}
        </div>
      ) : (
        <p className="muted" style={{ maxWidth: 560 }}>
          {/* TODO(owner): fill in `projects` in lib/site.ts and this note disappears. */}
          Written-up projects are on the way. Much of our work is under NDA  -  ask us
          and we will share references and redacted examples that match what you need.{" "}
          <Link href="/contact" className="ulink">Get in touch</Link>.
        </p>
      )}
    </>
  )
}
