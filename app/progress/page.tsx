import type { Metadata } from "next"
import Link from "next/link"

import { study } from "@/lib/study"
import { PixelIcon } from "@/components/ui/pixel-icon"
import { BarChart } from "@/components/research/bar-chart"

export const metadata: Metadata = {
  title: "Findings & Data | The Stillness Project",
  description:
    "Verified descriptive findings from 109 survey responses, with sample details and limitations.",
  alternates: { canonical: "/progress" },
}
export default function Findings() {
  return (
    <div className="research-site">
      <div className="blue-screen interior-screen findings-opening">
        <header className="page-intro">
          <h1>Findings &amp; data</h1>
          <p>
            {study.respondents} people answered the survey. Percentages are
            rounded to one decimal place.
          </p>
          <a className="text-link" href="#barriers">
            See the breakdown <PixelIcon name="arrow-right" />
          </a>
        </header>
        <section className="window-frame" aria-labelledby="highlights">
          <header className="window-titlebar">
            <h2 id="highlights">
              <PixelIcon name="chart-line" /> Survey highlights
            </h2>
          </header>
          <div className="window-screen finding-readout">
            {study.findings.map((finding) => (
              <article className="finding" key={finding.label}>
                <p className="finding-number">{finding.value}</p>
                <h3>{finding.label}</h3>
                <p>{finding.detail}</p>
                <span className="finding-count">
                  {finding.count} of {study.respondents} responses
                </span>
              </article>
            ))}
          </div>
        </section>
      </div>
      <section className="study-section study-split" id="barriers">
        <div>
          <h2>Barriers to stillness</h2>
          <p className="section-intro">
            Each person picked one barrier. Technology and distractions was the
            most common answer, chosen by 33 people.
          </p>
        </div>
        <BarChart rows={study.barriers} label="Biggest barrier to stillness" />
      </section>
      <section className="study-section study-split">
        <div>
          <h2>Who took the survey</h2>
          <p className="section-intro">
            53 respondents were ages 14–25. Only nine were 51 or older, so
            comparisons involving older groups require particular caution.
          </p>
          <p className="data-note">
            49 students · 38 technology / healthcare / education / business
            professionals · 11 retired / unemployed · 6 creative / arts /
            service · 5 other.
          </p>
        </div>
        <BarChart rows={study.ages} label="Respondent age groups" />
      </section>
      <section className="study-section study-split">
        <div>
          <h2>Ideas and insights</h2>
        </div>
        <div className="reading-copy">
          <p>
            <strong>50.5% (55 of 109)</strong> selected unrelated activities,
            routine tasks, or walking/exercise as when their best ideas
            typically arise. Another 12 selected “when quiet and still”;
            including that category brings the total to{" "}
            <strong>61.5% (67 of 109)</strong>.
          </p>
          <p>
            <strong>68.8% (75 of 109)</strong> answered yes, once or more, to
            the separate question about an important personal insight arising
            from stillness. It is not the percentage for best ideas during
            routine or unrelated activities.
          </p>
        </div>
      </section>
      <section className="study-section reading-copy">
        <h2>Survey limits</h2>
        <p>
          People chose to take the survey and reported their own experiences.
          The results describe this group. Screen time came from respondents’
          estimates.
        </p>
        <p>
          The survey cannot show cause and effect or establish differences
          between generations. Written comments came from the survey.
        </p>
        <Link className="text-link" href="/report">
          Read the paper and source notes →
        </Link>
      </section>
    </div>
  )
}
