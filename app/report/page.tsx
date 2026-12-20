import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

import { study } from "@/lib/study"
import { PixelIcon } from "@/components/ui/pixel-icon"

export const metadata: Metadata = {
  title: "The Paper | The Stillness Project",
  description: `${study.title}. Published in ${study.publication.journal}, ${study.publication.issue}, ${study.publication.date}.`,
  alternates: { canonical: "/report" },
}
const sections = [
  {
    id: "abstract",
    title: "Abstract",
    text: "The Stillness Project explored how people experience quiet moments and the pressure to remain productive. A 23-question online survey gathered 109 responses, combining categorical questions and rating scales with open-ended reflections. In this sample, 82.6% reported productivity guilt at least sometimes, 73.4% reported three or more daily hours of non-work device use, and 68.8% recalled an important personal insight arising from stillness. The findings describe a tension between valuing quiet and making room for it. They are exploratory and do not establish causal relationships or population-wide patterns.",
  },
  {
    id: "question",
    title: "01. Research question",
    text: "How do respondents experience stillness, and what makes quiet moments difficult to access? The project considered self-reported productivity guilt, device use, comfort with solitude, and personal reflections. It also explored differences in experience across age groups, while recognizing that the groups were unequal in size.",
  },
  {
    id: "method",
    title: "02. Method",
    text: "The study used an online survey with 23 questions covering demographics, experiences of quiet, idea generation, productivity pressure, technology, and barriers to stillness. Quantitative responses were summarized descriptively; open-ended survey responses informed the written discussion of recurring themes. The completed study centers on survey data and does not include an interview component. The supplied manuscript reports data collection between July and September 2025.",
  },
  {
    id: "results",
    title: "03. Results",
    text: "90 of 109 respondents (82.6%) reported guilt about not being productive sometimes, often, or almost always. 80 (73.4%) selected three or more daily hours of non-work device use. 75 (68.8%) reported that stillness had led to an important personal insight once or more. Technology/distractions was the most commonly selected biggest barrier (33 respondents, 30.3%), followed by guilt about not being productive (22, 20.2%).",
  },
  {
    id: "reflections",
    title: "04. Written reflections",
    text: "The manuscript groups open-ended survey reflections around wanting quiet but deprioritizing it, feeling discomfort when stimulation stops, and encountering anxious or repetitive thoughts. These themes offer context for the numerical responses. They should be read as interpretations of written survey answers, rather than diagnoses, measured neurological effects, or findings from interviews.",
  },
  {
    id: "discussion",
    title: "05. Discussion",
    text: "The responses suggest that valuing stillness and feeling comfortable with it are different experiences. Respondents described both practical obstacles and emotional resistance. This pattern motivates further research into quiet routines, digital habits, and attitudes toward rest. The survey does not test whether any particular intervention improves well-being or creativity.",
  },
  {
    id: "limitations",
    title: "06. Limitations",
    text: "The sample is self-selected, the age groups are uneven, and all measures are self-reported. Only nine respondents were 51 or older. No experimental intervention, objective device tracking, or neurological measurement was conducted. Causal claims and claims of statistically significant generational differences are not supported by the descriptive results presented here.",
  },
]
export default function Report() {
  const publication = study.publication

  return (
    <div className="research-site">
      <div className="blue-screen interior-screen report-opening">
        <header className="page-intro report-intro">
          <h1>The Stillness Paradox</h1>
          <p className="report-subtitle">
            Productivity Guilt, Digital Friction, and Solitude Across
            Generations
          </p>
          <div className="paper-byline">
            <span>Rushil Mahadevu</span>
          </div>
          <p className="publication-details">
            <a className="text-link" href={publication.issueListing}>
              {publication.journal}
            </a>
            <span>
              {publication.date} · {publication.issue} · pp. {publication.pages}
            </span>
          </p>
          <div className="study-actions">
            <a
              className="study-button"
              href={`${publication.issuePdf}#page=${publication.firstPage}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Read in the journal ↗
            </a>
            <a
              className="text-link"
              href="/papers/the-stillness-paradox-curieux.pdf"
              download
            >
              Download manuscript ↓
            </a>
            <Link className="text-link" href="/progress">
              View findings →
            </Link>
          </div>
          <p className="publication-link-note">
            The paper starts on page {publication.firstPage} of the{" "}
            {publication.issuePages}-page issue PDF.
          </p>
        </header>
        <section
          className="window-frame paper-reader"
          aria-labelledby="paper-reader-title"
        >
          <header className="window-titlebar">
            <h2 id="paper-reader-title">
              <PixelIcon name="book" /> Manuscript preview
            </h2>
            <p>9 pages · PDF</p>
          </header>
          <div className="window-screen paper-reader-screen">
            <a
              className="paper-preview"
              href="/papers/the-stillness-paradox-curieux.pdf"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open the nine-page author manuscript PDF"
            >
              <Image
                src="/papers/the-stillness-paradox-curieux-preview.png"
                alt="First page of Rushil Mahadevu’s manuscript, The Stillness Paradox"
                width={928}
                height={1200}
                sizes="(max-width: 760px) 70vw, 310px"
              />
            </a>
          </div>
        </section>
      </div>
      <aside className="source-note">
        <p className="eyebrow">About the survey results</p>
        <p>
          The sections below summarize the study using counts checked against
          the survey export.
        </p>
        <details>
          <summary>Survey calculation notes</summary>
          <p>
            The web findings use counts checked against the 109-row survey
            export. For non-work device use of three or more hours, the CSV
            gives 80 responses (73.4%), and the published article reports 74.3%.
            The best-ideas question gives 50.5% for routine tasks, unrelated
            activities, or walking, or 61.5% including “when quiet and still.”
            The separate personal-insight question gives 68.8%. These questions
            should be distinguished. The survey is descriptive and does not
            establish causal or neurological effects.
          </p>
        </details>
      </aside>
      <div className="report-layout">
        <nav className="report-toc" aria-label="Paper sections">
          <p className="eyebrow">In this paper</p>
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`}>
              {s.title}
            </a>
          ))}
        </nav>
        <article className="report-body">
          {sections.map((s) => (
            <section key={s.id} id={s.id}>
              <h2>{s.title}</h2>
              <p>{s.text}</p>
            </section>
          ))}
          <section id="source">
            <h2>Source & citation</h2>
            <p>
              The sources are the published article and the 109-row survey
              export. Only aggregate results appear on this site. The raw export
              includes contact information and is not offered as a public
              download.
            </p>
            <blockquote>
              Mahadevu, R. (2026). {study.title}. <em>{publication.journal}</em>
              , {publication.issue}, {publication.pages}.
            </blockquote>
          </section>
        </article>
      </div>
    </div>
  )
}
