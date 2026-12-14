import { isPlaceholder, type Project } from "@/lib/site"
import { Code, Shield } from "./icons"

export default function ProjectCard({ p }: { p: Project }) {
  const isSec = p.category === "Security"
  const result = isPlaceholder(p.result) ? null : p.result
  const body = (
    <>
      {/* Replace this panel with a screenshot: <img src="/work/your-image.jpg" alt="" /> */}
      <div className={"proj-art" + (isSec ? " is-sec" : "")} aria-hidden="true">
        {isSec ? <Shield size={40} /> : <Code size={40} />}
      </div>
      <div className="proj-body">
        <div className="proj-meta">
          <span>{p.client}</span>
          <span>{p.category} · {p.year}</span>
        </div>
        <h3 className="h3">{p.title}</h3>
        <p className="muted">{p.text}</p>
        {result ? <p className="proj-result">{result}</p> : null}
        <div className="chips" style={{ marginTop: 4 }}>
          {p.tags.map((t) => <span key={t} className="chip" style={{ fontSize: "calc(13px * var(--ts, 1))", padding: "5px 12px" }}>{t}</span>)}
        </div>
      </div>
    </>
  )
  return p.href ? (
    <a href={p.href} className="proj card-link" data-rise>{body}</a>
  ) : (
    <article className="proj" data-rise>{body}</article>
  )
}
