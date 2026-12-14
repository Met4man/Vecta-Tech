import { compareRows, packages } from "@/lib/site"
import { Check, Close } from "./icons"

function Cell({ v }: { v: string | boolean }) {
  if (v === true) {
    return (
      <>
        <Check size={18} className="yes" aria-hidden="true" />
        <span className="sr">Included</span>
      </>
    )
  }
  if (v === false) {
    return (
      <>
        <Close size={16} className="no" aria-hidden="true" />
        <span className="sr">Not included</span>
      </>
    )
  }
  return <>{v}</>
}

export default function CompareTable() {
  return (
    <div className="tbl-scroll">
      <table className="tbl tbl-compare">
        <caption className="sr">
          Feature comparison across the {packages.map((p) => p.name).join(", ")} packages
        </caption>
        <thead>
          <tr>
            <th scope="col">Feature</th>
            {packages.map((p) => (
              <th key={p.slug} scope="col" data-featured={p.featured || undefined}>{p.name}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {compareRows.map((r) => (
            <tr key={r.feature}>
              <th scope="row">{r.feature}</th>
              <td><Cell v={r.website} /></td>
              <td data-featured><Cell v={r.system} /></td>
              <td><Cell v={r.app} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
