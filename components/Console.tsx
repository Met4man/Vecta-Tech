import { products, site } from "@/lib/site"
import { Check, Logo } from "./icons"

/** The hero's product: a drawn console with illustrative sample data. */
export default function Console() {
  const bars = [42, 58, 51, 66, 88, 61, 47]
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
  const activity = [
    { t: "POS sale - Till 2", a: "+ TZS 45,000", s: "Mobile money", tone: "good" },
    { t: "Stock received - Beverages", a: "120 items", s: "Inventory", tone: "" },
    { t: "Payroll run - 18 staff", a: "TZS 6.2M", s: "Scheduled 28th", tone: "" },
    { t: "Supplier payout", a: "- TZS 320,000", s: "NMB settled", tone: "" },
  ]
  return (
    <div className="device-wrap">
      <div className="device">
        <div className="bezel">
          <div className="console" role="img" aria-label={`Illustration of the ${site.brand} console showing sales and security status`}>
            <aside className="c-side" aria-hidden="true">
              <span className="brand"><Logo size={22} /> {site.brand}</span>
              <span className="c-item" data-on><i />Overview</span>
              {products.map((p) => (
                <span key={p.slug} className="c-item"><i />{p.name}</span>
              ))}
              <span className="c-item"><i />Security</span>
              <div className="c-side-foot">
                <span className="c-side-branch">Kariakoo branch</span>
                <span className="c-side-live"><i />All systems normal</span>
              </div>
            </aside>
            <div className="c-main" aria-hidden="true">
              <div className="c-top">
                <div>
                  <b>Good morning, Kariakoo branch</b>
                  <span className="c-sub">Monday, 8 June · Dar es Salaam</span>
                </div>
                <div className="c-top-right">
                  <span className="c-tag">Sample data</span>
                  <span className="c-live"><i />Live</span>
                </div>
              </div>
              <div className="c-cards">
                <div className="c-card"><small>Today&apos;s sales</small><b>TZS 2.4M</b><em>Cash, card and mobile money</em></div>
                <div className="c-card"><small>Mobile money</small><b>TZS 860K</b><em>M-Pesa · Mixx · Airtel</em></div>
                <div className="c-card"><small>Low-stock items</small><b>12</b><em>3 branches need restock</em></div>
                <div className="c-card"><small>Staff on shift</small><b>8</b><em>Payroll ready for 28th</em></div>
              </div>
              <div className="c-row2">
                <div className="c-chart">
                  <div className="c-chart-head">
                    <div>
                      <small className="fine">Sales this week</small>
                      <b className="c-chart-total">TZS 14.8M</b>
                    </div>
                    <span className="c-delta">+12% vs last week</span>
                  </div>
                  <div className="c-bars">
                    {bars.map((h, i) => (
                      <span key={i} className="c-bar-col">
                        <span className="c-bar" style={{ height: `${h}%` }} />
                        <small>{days[i]}</small>
                      </span>
                    ))}
                  </div>
                </div>
                <div className="c-list">
                  <small className="fine">Recent activity</small>
                  {activity.map((r) => (
                    <span key={r.t} className="c-activity">
                      <span className="c-activity-main">
                        <b>{r.t}</b>
                        <small>{r.s}</small>
                      </span>
                      <span className={`c-activity-amt${r.tone ? " good" : ""}`}>{r.a}</span>
                    </span>
                  ))}
                </div>
              </div>
              <div className="c-row3">
                <div className="c-panel">
                  <small className="fine">Security checks</small>
                  <div className="c-checks">
                    {["Two-step login on", "Backups verified", "Last pentest: all fixed", "Staff phishing training"].map((t) => (
                      <span key={t} className="c-check"><Check size={16} /> {t}</span>
                    ))}
                  </div>
                </div>
                <div className="c-panel c-panel-soft">
                  <small className="fine">Branch summary</small>
                  <div className="c-summary">
                    <span className="c-sum-row"><span>Active products</span><b>{products.length} connected</b></span>
                    <span className="c-sum-row"><span>Next payout</span><b>Fri, 12 Jun</b></span>
                    <span className="c-sum-row"><span>Open invoices</span><b>5 pending</b></span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="floats" aria-hidden="true">
        <div className="float">
          <div className="float-in">
            <div className="flow">
              <small>New sale - just now</small>
              <b>TZS 45,000</b>
              <div className="flow-row">
                <span className="flow-chip"><i />POS - Till 2</span>
                <span className="flow-arrow">-&gt;</span>
                <span className="flow-chip b"><i />Mobile money</span>
              </div>
            </div>
          </div>
        </div>
        <div className="float float-2">
          <div className="float-in">
            <div className="flow">
              <small>Security scan finished</small>
              <b>0 critical findings</b>
              <div className="flow-row">
                <span className="flow-chip"><i />Web app</span>
                <span className="flow-chip b"><i />API</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
