import type { Metadata } from "next"
import Link from "next/link"
import { legal, site, real } from "@/lib/site"
import { PageHero } from "@/components/blocks"
import { DraftNote, Updated } from "@/components/Legal"

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What personal data this site collects, why we hold it, how long we keep it and how to ask us to delete it.",
}

export default function Privacy() {
  const privacyEmail = real(legal.privacyEmail) || real(site.email)
  const controller = real(site.legalName) || site.brand

  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Privacy" }]}
        kicker="Legal"
        title="Privacy *policy*."
        text="What we collect when you use this website, why we hold it, and how to get it removed."
      />
      <section className="sec-sm" style={{ paddingTop: 0 }}>
        <div className="wrap prose">
          <DraftNote />
          <Updated date="December 2026" />

          <h2>Who is responsible for your data</h2>
          <p>
            {controller} ({site.location}) decides how the personal data described here is used. In the
            language of Tanzania&apos;s Personal Data Protection Act, 2022, we are the data controller.
          </p>
          <p>
            For anything on this page, write to{" "}
            {privacyEmail ? (
              <a href={`mailto:${privacyEmail}`} className="ulink">{privacyEmail}</a>
            ) : (
              /* TODO(owner): set legal.privacyEmail in lib/site.ts. */
              <Link href="/contact" className="ulink">us through our contact page</Link>
            )}
            .
          </p>

          <h2>What we collect</h2>
          <h3>When you send us a message</h3>
          <p>
            Our contact form asks for your name, your company, your email address, what you are interested
            in and your message. We use these only to answer you and to keep a record of the enquiry. We
            ask for nothing else, and we do not ask for payment details anywhere on this site.
          </p>
          <h3>When you simply read the site</h3>
          <p>
            This site sets no advertising or tracking cookies, and we do not profile visitors. Our hosting
            provider records ordinary server logs, including IP addresses, as part of running the service
            and protecting it from abuse.
          </p>

          <h2>Why we are allowed to hold it</h2>
          <ul>
            <li><b>Your request.</b> You filled in a form asking us to get in touch.</li>
            <li><b>Our legitimate interest</b> in answering enquiries, keeping records of who we have
              spoken to, and keeping the site available and secure.</li>
            <li><b>Legal obligation,</b> where tax or company law requires us to keep records of work we
              have quoted for or carried out.</li>
          </ul>

          <h2>How long we keep it</h2>
          <p>{legal.retention} Where an enquiry becomes a contract, we keep the records for as long as the
            law requires us to keep business records.</p>

          <h2>Who else sees it</h2>
          <p>We do not sell personal data and we do not share it for advertising. We use a small number of
            service providers to run the site:</p>
          <table className="tbl">
            <caption className="sr">Service providers that process data on our behalf</caption>
            <thead>
              <tr><th scope="col">Provider</th><th scope="col">What they do</th><th scope="col">Where</th></tr>
            </thead>
            <tbody>
              {legal.subprocessors.map((s) => (
                <tr key={s.name}>
                  <td>{s.name}</td>
                  <td>{s.use}</td>
                  <td>{s.where}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="fine">
            Because these providers operate outside Tanzania, answering your message involves transferring
            your details abroad. We only use providers that commit to protecting the data they hold for us.
          </p>

          <h2>Your rights</h2>
          <p>Under the Personal Data Protection Act you may ask us to:</p>
          <ul>
            <li>tell you what we hold about you, and give you a copy;</li>
            <li>correct anything that is wrong;</li>
            <li>delete what we hold, where we have no obligation to keep it;</li>
            <li>stop using it for a particular purpose;</li>
            <li>complain to the Personal Data Protection Commission if you are not satisfied with our answer.</li>
          </ul>
          <p>
            We answer these requests free of charge, and within the time the Act allows. We may ask you to
            confirm who you are first, so that we do not hand your data to someone else.
          </p>

          <h2>Security</h2>
          <p>
            The site is served over HTTPS. Enquiries reach us by email over an encrypted connection and are
            stored in mailboxes protected by two-step login. Our own practices are described on our{" "}
            <Link href="/security" className="ulink">security page</Link>, which also explains how to report
            a vulnerability to us.
          </p>

          <h2>Changes</h2>
          <p>
            If we change this policy we will update the date at the top. Material changes will be announced
            on this page.
          </p>
        </div>
      </section>
    </>
  )
}
