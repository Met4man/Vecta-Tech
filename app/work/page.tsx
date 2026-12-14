import type { Metadata } from "next"
import { Cta, PageHero } from "@/components/blocks"
import WorkGrid from "@/components/WorkGrid"

export const metadata: Metadata = {
  title: "Work",
  description: "Selected software and security projects, with the outcome for each client.",
  alternates: { canonical: "/work" },
}

export default function Work() {
  return (
    <>
      <PageHero crumbs={[{ label: "Home", href: "/" }, { label: "Work" }]} kicker="Work" title={"Projects we have *built*\nand *secured*."} text="A selection of software we have shipped and security work we have delivered." />
      <section className="sec-sm" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <WorkGrid />
        </div>
      </section>
      <Cta title="Your project could be *next*." />
    </>
  )
}
