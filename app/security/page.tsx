import type { Metadata } from "next"
import Link from "next/link"
import { assessmentSteps, legal, site, real } from "@/lib/site"
import { Cta, PageHero, SecHead, Steps } from "@/components/blocks"
import { Updated } from "@/components/Legal"

export const metadata: Metadata = {
  title: "Security and disclosure",
  description: "How we run security assessments, how we score and report findings, and how to report a vulnerability to us.",
}

const severities = [
  { band: "Critical", cvss: "9.0  -  10.0", act: "We call you the same day and agree an immediate fix." },
  { band: "High", cvss: "7.0  -  8.9", act: "Reported within 24 hours, fixed before the report is signed off." },
  { band: "Medium", cvss: "4.0  -  6.9", act: "In the report with a recommended fix and a timeframe." },
  { band: "Low", cvss: "0.1  -  3.9", act: "In the report, usually bundled into the next release." },
  { band: "Informational", cvss: "0.0", act: "Noted as hardening advice, not a finding against you." },
]

export default function Security() {
  const securityEmail = real(legal.securityEmail) || real(site.email)

  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Security" }]}
        kicker="Security"
        title="How we *test*, and how to report a problem."
        text="Our assessment method, how we score and report what we find, and the policy for anyone who spots a weakness in our own systems."
      />

      <section className="sec-sm" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <SecHead kicker="Method" title="Every assessment runs the same five steps." text="Scanners find the obvious. The value is in the manual testing of business logic, and in the retest that proves a fix actually worked." />
          <Steps steps={assessmentSteps} />
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap">
          <SecHead kicker="Scoring" title="Findings are scored with CVSS v3.1." text="So that a finding means the same thing to your developers, your board and your auditors  -  and so that two assessments can be compared." />
          <table className="tbl">
            <caption className="sr">Severity bands, CVSS score ranges and what we do at each</caption>
            <thead>
              <tr>
                <th scope="col">Severity</th>
                <th scope="col">CVSS v3.1</th>
                <th scope="col">What happens</th>
              </tr>
            </thead>
            <tbody>
              {severities.map((s) => (
                <tr key={s.band}>
                  <th scope="row">{s.band}</th>
                  <td style={{ whiteSpace: "nowrap" }}>{s.cvss}</td>
                  <td>{s.act}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="sec-sm">
        <div className="wrap">
          <SecHead kicker="Reporting" title="What you receive." />
          <div className="grid g3">
            {[
              { t: "A summary for management", b: "One page: what was tested, what the risk is in business terms, and what to do first. No jargon." },
              { t: "A finding per issue", b: "Severity and CVSS vector, where it is, how we reproduced it, what an attacker gets, and the exact fix." },
              { t: "Evidence", b: "Requests, responses and screenshots, so your developers can reproduce it without guessing." },
              { t: "A retest", b: "After you fix, we test again and mark each finding closed or still open. The retest is included in the price." },
              { t: "A fix walkthrough", b: "A call with your developers to work through the findings, or we make the fixes ourselves if you prefer." },
              { t: "Nothing kept longer than needed", b: "Evidence is deleted after the retest unless you ask us to keep it for an auditor." },
            ].map((c) => (
              <div key={c.t} className="card" data-rise>
                <h3 className="h3">{c.t}</h3>
                <p className="muted">{c.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec dark">
        <div className="wrap prose prose-dark">
          <p className="k">Responsible disclosure</p>
          <h2 className="h2" style={{ marginBottom: 24 }}>Found a weakness in our systems?</h2>
          <Updated date="December 2026" />

          <p>
            We would rather hear it from you than from an attacker. If you believe you have found a
            vulnerability in this website or in a system we run, tell us and we will work with you.
          </p>

          <h3>How to report</h3>
          <p>
            Email{" "}
            {securityEmail ? (
              <a href={`mailto:${securityEmail}`} className="ulink">{securityEmail}</a>
            ) : (
              /* TODO(owner): set legal.securityEmail in lib/site.ts. */
              <Link href="/contact" className="ulink">us through our contact page</Link>
            )}{" "}
            with enough detail to reproduce the issue: the URL or endpoint, the steps, and what you were
            able to do. Machine-readable details are at{" "}
            <a href="/.well-known/security.txt" className="ulink">/.well-known/security.txt</a>.
          </p>

          <h3>What we promise</h3>
          <ul>
            <li>{legal.disclosureSla}</li>
            <li>We tell you our assessment of the severity and our plan to fix it.</li>
            <li>We keep you updated until it is closed, and confirm when it is.</li>
            <li>We will credit you publicly if you want that, and stay quiet if you do not.</li>
            <li>
              We will not pursue legal action against you for research that follows this policy in good
              faith.
            </li>
          </ul>

          <h3>What we ask</h3>
          <ul>
            <li>Give us reasonable time to fix the issue before telling anyone else.</li>
            <li>Do not access, change or delete data that is not yours. If you reach someone&apos;s data,
              stop and tell us what you saw.</li>
            <li>Do not degrade our service: no denial of service, no automated scanning that floods us,
              no spam or social engineering of our staff or clients.</li>
            <li>Test only systems we run. Our clients&apos; systems are not in scope here, even where we
              built them  -  report those to us and we will pass them on.</li>
          </ul>

          <h3>Out of scope</h3>
          <p>
            Missing best-practice headers with no demonstrated impact, reports produced only by a scanner,
            issues requiring a rooted device or a person to be already compromised, rate-limiting on
            non-sensitive endpoints, and vulnerabilities in third-party services we merely use.
          </p>

          <p className="fine" style={{ marginTop: 32 }}>
            We do not run a paid bug bounty. We say so plainly rather than implying a reward that does not
            exist. See also our <Link href="/privacy" className="ulink">privacy policy</Link>.
          </p>
        </div>
      </section>

      <Cta title="Want an independent *test* of your own systems?" text="Assessments start with a free 30-minute scoping call, so you only pay for the scope you need." primary={{ label: "Book a scoping call", href: "/contact" }} secondary={{ label: "Cybersecurity services", href: "/services/cybersecurity" }} />
    </>
  )
}
