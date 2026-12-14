import type { Metadata } from "next"
import Link from "next/link"
import { legal, site, real } from "@/lib/site"
import { PageHero } from "@/components/blocks"
import { DraftNote, Updated } from "@/components/Legal"

export const metadata: Metadata = {
  title: "Terms of service",
  description: "The terms on which we quote for, build, test and support software, including who owns the code.",
}

export default function Terms() {
  const legalName = real(site.legalName) || site.brand
  const email = real(site.email)

  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Terms" }]}
        kicker="Legal"
        title="Terms of *service*."
        text="How we quote, build, test and support work, and what each side is responsible for."
      />
      <section className="sec-sm" style={{ paddingTop: 0 }}>
        <div className="wrap prose">
          <DraftNote />
          <Updated date="December 2026" />

          <h2>1. Who these terms are between</h2>
          <p>
            These terms apply between {legalName} ({site.location}) and the person or organisation that
            engages us. They cover use of this website and any work we agree to carry out, unless a signed
            contract between us says otherwise  -  in which case that contract wins.
          </p>

          <h2>2. Quotes and scope</h2>
          <p>
            Work begins with a scoping conversation. We then give you a written scope, a timeline and a
            price. A quote is valid for 30 days. Anything not written in the scope is not included; if you
            ask for more during the project, we will quote the change before doing it.
          </p>

          <h2>3. What we need from you</h2>
          <p>
            Projects slip when they wait on decisions. You agree to give us the access, content, test data
            and approvals the scope says we need, and to name one person who can make decisions. Delays
            caused by waiting on these move the timeline by at least the length of the delay.
          </p>

          <h2>4. Payment</h2>
          <ul>
            <li>Fixed-scope projects are invoiced in instalments against the milestones in the scope.</li>
            <li>Retainers and product subscriptions are invoiced monthly in advance.</li>
            <li>Invoices are due within 14 days unless the scope says otherwise.</li>
            <li>Prices exclude VAT and any other tax that applies.</li>
            <li>We may pause work on an account that is more than 30 days overdue.</li>
          </ul>

          <h2>5. Who owns the code</h2>
          <p>
            On custom projects, you own the code we write specifically for you once the project is paid for
            in full. Until then we hold the rights to it.
          </p>
          <p>
            We keep ownership of our own pre-existing tools, libraries and our packaged products (POS, ERP,
            Events and HR &amp; Payroll). Where those are part of what we deliver, you get a licence to use
            them for your business for as long as you hold a current subscription. Open-source components
            stay under their own licences.
          </p>

          <h2>6. Security testing</h2>
          <p>
            We test only what you have authorised, in writing, within an agreed window. You confirm that you
            own the systems in scope or have permission from whoever does. Testing can affect a live system;
            where that risk matters, we will say so and recommend testing a staging copy instead.
          </p>
          <p>
            A security assessment describes what we found during the test window. It is not a guarantee that
            a system is free of vulnerabilities, and it does not certify compliance with any standard.
          </p>

          <h2>7. Confidentiality</h2>
          <p>
            Each side keeps the other&apos;s non-public information confidential and uses it only for the
            work. This survives the end of the engagement. We will not name you as a client publicly without
            your written agreement.
          </p>

          <h2>8. Warranty and support</h2>
          <p>
            We fix defects in work we delivered, free of charge, for 30 days after launch, where the defect
            is in what the scope described. This does not cover changes you or a third party made, changes
            in third-party services, or new features.
          </p>

          <h2>9. Limits on liability</h2>
          <p>
            Neither side is liable for indirect or consequential loss, including lost profit, lost revenue or
            lost data, however it arises. Our total liability for any engagement is limited to the fees you
            paid us for that engagement in the 12 months before the claim.
          </p>
          <p>Nothing here limits liability that cannot be limited by law, including for fraud.</p>

          <h2>10. Ending an engagement</h2>
          <p>
            Either side may end an engagement with 30 days&apos; written notice. You pay for work done up to
            that point. Either side may end it immediately if the other is in serious breach and has not put
            it right within 14 days of being told.
          </p>

          <h2>11. Governing law</h2>
          <p>
            These terms are governed by {legal.governingLaw}, and the courts of Tanzania have jurisdiction.
          </p>

          <h2>12. Contact</h2>
          <p>
            Questions about these terms:{" "}
            {email ? (
              <>
                <a href={`mailto:${email}`} className="ulink">{email}</a>, or through our{" "}
              </>
            ) : (
              /* TODO(owner): set site.email in lib/site.ts. */
              <>through our </>
            )}
            <Link href="/contact" className="ulink">contact page</Link>. Our{" "}
            <Link href="/privacy" className="ulink">privacy policy</Link> explains how we handle personal data.
          </p>
        </div>
      </section>
    </>
  )
}
