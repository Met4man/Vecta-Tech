import { Check } from "./icons"

/**
 * Drawn product screens: CSS and SVG only, so the pages stay image-free and
 * fast. Every one is labelled as an illustration  -  it is not a screenshot, and
 * saying so is cheaper than being caught implying it is.
 *
 * TODO(owner): once a product has a real screenshot, set `screenshot` on it in
 * lib/site.ts and the product page renders that instead of the `main` variant.
 */

function Frame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div className="vis" role="img" aria-label={label}>
      <div className="vis-bar" aria-hidden="true">
        <i /><i /><i />
        <span className="vis-tag">Illustration · sample data</span>
      </div>
      <div className="vis-body" aria-hidden="true">{children}</div>
    </div>
  )
}

/* ------------------------------------------------------------------- POS */
function Till() {
  const lines = [
    { n: "Azam juice 500ml", q: 2, p: "3,000" },
    { n: "Sukari 1kg", q: 1, p: "3,400" },
    { n: "Mkate", q: 3, p: "4,500" },
  ]
  return (
    <Frame label="Illustration of a point-of-sale till screen with sample items and a mobile money payment">
      <div className="till">
        <div className="till-items">
          {lines.map((l) => (
            <div key={l.n} className="till-line">
              <span>{l.n}</span>
              <span className="till-q">×{l.q}</span>
              <b>{l.p}</b>
            </div>
          ))}
          <div className="till-line till-total">
            <span>Total</span>
            <span />
            <b>TZS 10,900</b>
          </div>
        </div>
        <div className="till-pay">
          <span className="till-key">Cash</span>
          <span className="till-key on">Mobile money</span>
          <span className="till-key">Card</span>
          <span className="till-key">Split</span>
        </div>
        <div className="till-note"><Check size={14} /> Paid · receipt sent by SMS</div>
      </div>
    </Frame>
  )
}

/* ------------------------------------------------------------------- ERP */
function Invoice() {
  const rows = [
    ["Cement 50kg", "40", "18,500", "740,000"],
    ["Nondo 12mm", "25", "32,000", "800,000"],
    ["Mabati", "60", "21,000", "1,260,000"],
  ]
  return (
    <Frame label="Illustration of an invoice with sample line items, VAT and a total">
      <div className="inv">
        <div className="inv-head">
          <b>Invoice INV-0241</b>
          <span className="c-tag">Unpaid</span>
        </div>
        <table className="inv-tbl">
          <tbody>
            <tr className="inv-th"><td>Item</td><td>Qty</td><td>Price</td><td>Amount</td></tr>
            {rows.map((r) => (
              <tr key={r[0]}>
                <td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="inv-sum">
          <span>Subtotal</span><b>2,800,000</b>
          <span>VAT 18%</span><b>504,000</b>
          <span className="inv-due">Due</span><b className="inv-due">TZS 3,304,000</b>
        </div>
      </div>
    </Frame>
  )
}

/* ---------------------------------------------------------------- Events */
function CheckIn() {
  // A fixed pattern, not random, so the markup is stable between renders.
  const cells = [1,0,1,1,0,1,0,1, 0,1,1,0,1,1,0,0, 1,1,0,1,0,0,1,1, 0,0,1,0,1,1,1,0, 1,0,0,1,1,0,1,1, 0,1,1,0,0,1,0,1, 1,1,0,1,1,0,1,0, 0,1,0,0,1,1,0,1]
  return (
    <Frame label="Illustration of a ticket QR code being checked in at an event door">
      <div className="chk">
        <div className="chk-qr">
          {cells.map((c, i) => <i key={i} data-on={c ? "" : undefined} />)}
        </div>
        <div className="chk-side">
          <b>Neema Mushi</b>
          <small>Ticket · Standard · 2 guests</small>
          <span className="chk-ok"><Check size={14} /> Checked in 19:42</span>
          <div className="chk-count">
            <span>Checked in</span>
            <b>248 / 320</b>
            <div className="chk-bar"><i style={{ width: "77.5%" }} /></div>
          </div>
        </div>
      </div>
    </Frame>
  )
}

/* ------------------------------------------------------------ HR Payroll */
function Payslip() {
  const rows: [string, string][] = [
    ["Basic pay", "1,200,000"],
    ["Transport allowance", "150,000"],
    ["Gross pay", "1,350,000"],
    ["PAYE", "−162,000"],
    ["NSSF (10%)", "−135,000"],
    ["Staff loan", "−50,000"],
  ]
  return (
    <Frame label="Illustration of a payslip showing gross pay, PAYE and NSSF deductions and net pay">
      <div className="slip">
        <div className="slip-head">
          <b>Payslip · November</b>
          <span className="c-tag">Approved</span>
        </div>
        <div className="slip-rows">
          {rows.map(([k, v]) => (
            <div key={k} className="slip-row" data-sum={k === "Gross pay" ? "" : undefined}>
              <span>{k}</span><b>{v}</b>
            </div>
          ))}
          <div className="slip-row slip-net">
            <span>Net pay</span><b>TZS 1,003,000</b>
          </div>
        </div>
        <div className="till-note"><Check size={14} /> Paid to bank · payslip emailed</div>
      </div>
    </Frame>
  )
}

/* --------------------------------------------------------- generic panels */
function Checklist({ items }: { items: string[] }) {
  return (
    <Frame label={`Illustration of a settings panel listing ${items.slice(0, 2).join(" and ")}`}>
      <div className="c-list" style={{ border: 0, padding: 0, gap: 14 }}>
        {items.map((t) => (
          <span key={t} className="c-check"><Check size={16} /> {t}</span>
        ))}
      </div>
    </Frame>
  )
}

function Chart({ label }: { label: string }) {
  const bars = [38, 52, 46, 61, 83, 57, 44]
  return (
    <Frame label={`Illustration of a bar chart showing ${label.toLowerCase()}`}>
      <div className="c-chart" style={{ border: 0, padding: 0 }}>
        <small className="fine">{label}</small>
        <div className="c-bars">
          {bars.map((h, i) => <span key={i} style={{ height: `${h}%` }} />)}
        </div>
      </div>
    </Frame>
  )
}

const mains: Record<string, () => React.ReactElement> = {
  pos: Till,
  erp: Invoice,
  events: CheckIn,
  "hr-payroll": Payslip,
}

export default function ProductVisual({
  slug,
  variant,
  items = [],
  chartLabel = "This week",
}: {
  slug: string
  variant: "main" | "list" | "chart"
  items?: string[]
  chartLabel?: string
}) {
  if (variant === "list") return <Checklist items={items} />
  if (variant === "chart") return <Chart label={chartLabel} />
  const Main = mains[slug]
  return Main ? <Main /> : <Checklist items={items} />
}
