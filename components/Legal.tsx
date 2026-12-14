import { legal } from "@/lib/site"

/** Shown while legal.reviewed is false, so an unreviewed draft is never passed off as final. */
export function DraftNote() {
  if (legal.reviewed) return null
  return (
    <p className="draft-note" role="note">
      <b>Draft.</b> This page is awaiting review by our legal adviser and may change.
    </p>
  )
}

export function Updated({ date }: { date: string }) {
  return <p className="fine" style={{ marginBottom: 32 }}>Last updated: {date}</p>
}
