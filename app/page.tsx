import Image from "next/image"
import Link from "next/link"

import { study } from "@/lib/study"
import { PixelIcon } from "@/components/ui/pixel-icon"
import { BarChart } from "@/components/research/bar-chart"
import { HomeIntro } from "@/components/research/home-intro"

export default function Home() {
  return (
    <div className="journal">
      <HomeIntro>
        <div className="journal-hero-copy">
          <h1 id="journal-title">
            The Stillness <span>Paradox</span>
          </h1>
          <p className="journal-deck">
            A survey by {study.author} on guilt about resting, screen time, and
            how people spend quiet moments.
          </p>
          <div className="study-actions">
            <Link className="study-button" href="/report">
              <PixelIcon name="book" />
              Read the paper
            </Link>
            <Link className="text-link" href="/progress">
              View all findings <PixelIcon name="arrow-right" />
            </Link>
          </div>
        </div>
      </HomeIntro>

      <div className="research-site home-content">
        <section
          className="journal-section journal-barriers"
          id="study-overview"
        >
          <header className="chapter-copy">
            <h2>Barriers to stillness</h2>
            <p>
              Thirty-three people picked technology and distractions as their
              biggest barrier. Twenty-two picked guilt about being unproductive.
            </p>
          </header>
          <div className="window-frame chapter-chart">
            <BarChart
              rows={study.barriers.slice(0, 5)}
              label="Five most common answers"
            />
          </div>
        </section>

        <section className="journal-section journal-method">
          <header className="chapter-copy">
            <h2>Survey method</h2>
            <p>
              The survey combined multiple choice, rating scales, and space to
              write. People chose to take part, and the results describe those
              who answered.
            </p>
            <Link className="text-link" href="/docs/study-details">
              Read the methodology <PixelIcon name="arrow-right" />
            </Link>
          </header>
          <dl className="method-readouts">
            <div>
              <dt>Survey questions</dt>
              <dd>23</dd>
            </div>
            <div>
              <dt>Survey responses</dt>
              <dd>{study.respondents}</dd>
            </div>
            <div>
              <dt>Age range</dt>
              <dd>14–66+</dd>
            </div>
          </dl>
        </section>

        <section className="journal-section journal-paper blue-screen">
          <div>
            <h2>The paper</h2>
            <p>
              Productivity Guilt, Digital Friction, and Solitude Across
              Generations
            </p>
            <p>
              Published in {study.publication.journal} in{" "}
              {study.publication.date}.
            </p>
            <Link className="study-button" href="/report">
              <PixelIcon name="book" />
              Read the paper
            </Link>
          </div>
          <Link
            className="window-frame journal-paper-preview"
            href="/report"
            aria-label="Read The Stillness Paradox"
          >
            <span className="window-titlebar">
              <PixelIcon name="book" /> Manuscript preview
            </span>
            <span className="window-screen paper-preview-screen">
              <Image
                src="/papers/the-stillness-paradox-curieux-preview.png"
                alt=""
                width={928}
                height={1200}
                sizes="(max-width: 760px) 70vw, 300px"
              />
            </span>
          </Link>
        </section>
      </div>
    </div>
  )
}
