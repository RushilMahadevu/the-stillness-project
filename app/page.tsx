import Image from "next/image"
import Link from "next/link"

import { study } from "@/lib/study"
import { PixelIcon } from "@/components/ui/pixel-icon"
import { BarChart } from "@/components/research/bar-chart"
import { ResponseFigure } from "@/components/research/response-figure"

export default function Home() {
  return (
    <div className="journal">
      <section
        id="home-intro"
        className="home-intro blue-screen"
        aria-labelledby="journal-title"
      >
        <div className="research-site journal-hero">
          <div className="journal-hero-copy">
            <h1 id="journal-title">
              The Stillness <span>Paradox</span>
            </h1>
            <p className="journal-deck">
              A survey by {study.author} on guilt about resting, screen time,
              and how people spend quiet moments.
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
          <ResponseFigure />
        </div>
        <a className="intro-scroll" href="#study-overview">
          Scroll for the study <PixelIcon name="arrow-right" />
        </a>
      </section>

      <div className="research-site home-content">
        <section
          className="journal-section journal-barriers"
          id="study-overview"
        >
          <header>
            <h2>Barriers to stillness</h2>
            <p>
              Thirty-three people picked technology and distractions as their
              biggest barrier. Twenty-two picked guilt about being unproductive.
            </p>
          </header>
          <BarChart
            rows={study.barriers.slice(0, 5)}
            label="Five most common answers"
          />
        </section>

        <section className="journal-section journal-method">
          <header>
            <h2>Survey method</h2>
          </header>
          <div>
            <p>
              The survey had 23 questions, including multiple choice, rating
              scales, and space to write. Respondents ranged from age 14 to 66
              and older.
            </p>
            <p>
              People chose to take part. The results describe the people who
              answered.
            </p>
            <Link className="text-link" href="/docs/study-details">
              Read the methodology <PixelIcon name="arrow-right" />
            </Link>
          </div>
        </section>

        <section className="journal-section journal-paper">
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
            className="journal-paper-preview"
            href="/report"
            aria-label="Read The Stillness Paradox"
          >
            <Image
              src="/papers/the-stillness-paradox-curieux-preview.png"
              alt=""
              width={928}
              height={1200}
              sizes="(max-width: 700px) 65vw, 320px"
            />
          </Link>
        </section>
      </div>
    </div>
  )
}
