import type { Metadata } from "next"
import Link from "next/link"

import { study } from "@/lib/study"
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
      <header className="page-intro">
        <p className="eyebrow">The completed study / Findings & data</p>
        <h1>
          A closer look
          <br />
          at the <em>responses.</em>
        </h1>
        <p>
          109 responses to a 23-question survey. Every percentage below uses all
          109 respondents as its denominator and is rounded to one decimal
          place.
        </p>
      </header>
      <section className="finding-grid study-section">
        {study.findings.map((f) => (
          <article className="finding" key={f.label}>
            <p className="finding-number">{f.value}</p>
            <h2>{f.label}</h2>
            <p>{f.detail}</p>
            <span className="finding-count">{f.count} / 109 responses</span>
          </article>
        ))}
      </section>
      <section className="study-section study-split">
        <div>
          <p className="eyebrow">01 / Barriers</p>
          <h2>What makes stillness difficult?</h2>
          <p className="section-intro">
            Respondents selected their biggest barrier. Technology and
            distractions led the responses, but no single category represented a
            majority.
          </p>
        </div>
        <BarChart rows={study.barriers} label="Biggest barrier to stillness" />
      </section>
      <section className="study-section study-split">
        <div>
          <p className="eyebrow">02 / The sample</p>
          <h2>Whose experiences are represented?</h2>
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
          <p className="eyebrow">03 / Idea generation</p>
          <h2>
            Two different questions.
            <br />
            Two different findings.
          </h2>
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
        <p className="eyebrow">04 / Interpretation</p>
        <h2>What the survey can tell us</h2>
        <p>
          This is a voluntary, self-selected sample using self-reported answers.
          It is not population-representative. Responses capture recollections
          and perceptions rather than measured screen use, cognition, or brain
          activity.
        </p>
        <p>
          These descriptive results cannot establish causality or demonstrate
          statistically significant differences between generations. Open-ended
          answers add context, but they are survey reflections rather than
          interview evidence.
        </p>
        <Link className="text-link" href="/report">
          Read the paper and source notes →
        </Link>
      </section>
    </div>
  )
}
