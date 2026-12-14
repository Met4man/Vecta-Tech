import { products, site } from "@/lib/site"
import { Check, Logo } from "./icons"

/** The hero's product: a drawn console with illustrative sample data. */
export default function Console() {
  const bars = [42, 58, 51, 66, 88, 61, 47]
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
            </aside>
            <div className="c-main" aria-hidden="true">
              <div className="c-top">
                <b>Good morning, Kariakoo branch</b>
                <span className="c-tag">Sample data</span>
              </div>
              <div className="c-cards">
                <div className="c-card"><small>Today's sales</small><b>TZS 2.4M</b><em>Cash, card and mobile money</em></div>
                <div className="c-card"><small>Low-stock items</small><b>12</b><em>3 branches</em></div>
                <div className="c-card"><small>Payroll</small><b>Ready</b><em>Runs on the 28th</em></div>
              </div>
              <div className="c-row2">
                <div className="c-chart">
                  <small className="fine">Sales this week</small>
                  <div className="c-bars">
                    {bars.map((h, i) => (
                      <span key={i} style={{ height: `${h}%` }} />
                    ))}
                  </div>
                </div>
                <div className="c-list">
                  <small className="fine">Security checks</small>
                  {["Two-step login on", "Backups verified", "Last pentest: all fixed", "Staff phishing training"].map((t) => (
                    <span key={t} className="c-check"><Check size={16} /> {t}</span>
                  ))}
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
              <small>New sale · just now</small>
              <b>TZS 45,000</b>
              <div className="flow-row">
                <span className="flow-chip"><i />POS · Till 2</span>
                <span>→</span>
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
