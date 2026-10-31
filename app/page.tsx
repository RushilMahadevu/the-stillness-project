import Link from "next/link"

import { study } from "@/lib/study"
import { BarChart } from "@/components/research/bar-chart"
import { SectionHeading } from "@/components/research/section-heading"

export default function Home() {
  return (
    <div className="research-site">
      <section className="study-hero">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="status-dot" /> A completed survey study
          </p>
          <h1>
            Making room
            <br />
            for <em>stillness.</em>
          </h1>
          <p className="hero-description">
            What happens when we stop being productive? A study of quiet
            moments, digital distraction, and the pressure to keep going.
          </p>
          <div className="study-actions">
            <Link className="study-button" href="/report">
              Read the paper <span aria-hidden="true">↗</span>
            </Link>
            <Link className="text-link" href="/progress">
              Explore the findings <span aria-hidden="true">→</span>
            </Link>
          </div>
          <p className="hero-credit">
            Independent research by Rushil Mahadevu
            <br />
            <span>
              109 survey responses · Analysis complete · Paper written
            </span>
          </p>
        </div>
        <div className="stillness-art" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />
          <div className="orbit orbit-four" />
          <div className="quiet-center" />
          <span className="art-caption">
            A little less input.
            <br />A little more space.
          </span>
        </div>
      </section>
      <section className="study-section findings-section" id="findings">
        <SectionHeading
          number="01 / The findings"
          title="We value quiet. Rest can still feel difficult."
        >
          Patterns from this group of respondents offer a starting point for
          understanding that tension.
        </SectionHeading>
        <div className="finding-grid">
          {study.findings.map((f) => (
            <article className="finding" key={f.label}>
              <p className="finding-number">{f.value}</p>
              <h3>{f.label}</h3>
              <p>{f.detail}</p>
              <span className="finding-count">
                {f.count} of 109 respondents
              </span>
            </article>
          ))}
        </div>
        <p className="data-note">
          Descriptive results from a voluntary, self-selected sample. These
          percentages describe the respondents, not the general population.
        </p>
      </section>
      <section className="study-section study-split">
        <SectionHeading
          number="02 / The tension"
          title="What gets in the way of doing less?"
        >
          Technology was the most frequently selected single barrier. Guilt,
          responsibilities, time, and surroundings also shaped respondents’
          experiences.
        </SectionHeading>
        <BarChart
          rows={study.barriers.slice(0, 5)}
          label="Most frequently selected barriers"
        />
      </section>
      <section className="study-section approach-section">
        <SectionHeading
          number="03 / The approach"
          title="One survey. Many ways of experiencing quiet."
        />
        <div className="approach-grid">
          <div>
            <span className="eyebrow">The method</span>
            <h3>Numbers and written reflections</h3>
            <p>
              A 23-question online survey combined categorical questions, rating
              scales, and open-ended prompts. The completed analysis focuses on
              survey responses.
            </p>
            <Link className="text-link" href="/docs/study-details">
              Read the methodology →
            </Link>
          </div>
          <div>
            <span className="eyebrow">The scope</span>
            <h3>An exploratory student project</h3>
            <p>
              109 people responded, with ages ranging from 14 to 66+. The study
              describes experiences and recurring themes; it does not establish
              what causes them.
            </p>
            <Link className="text-link" href="/progress">
              See the sample and limitations →
            </Link>
          </div>
        </div>
      </section>
      <section className="paper-feature">
        <p className="eyebrow">The written paper</p>
        <h2>
          The Stillness
          <br />
          <em>Paradox.</em>
        </h2>
        <p>
          Productivity Guilt, Digital Friction, and Solitude Across Generations
        </p>
        <Link className="study-button" href="/report">
          Read the research <span aria-hidden="true">↗</span>
        </Link>
        <span className="paper-status">
          Study concluded. Participation is closed.
        </span>
      </section>
    </div>
  )
}
