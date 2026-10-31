import type { Metadata } from "next"
import Link from "next/link"

import { study } from "@/lib/study"

export const metadata: Metadata = {
  title: "The Paper | The Stillness Project",
  description: study.title,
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
  return (
    <div className="research-site">
      <header className="page-intro report-intro">
        <p className="eyebrow">Research paper / Completed survey study</p>
        <h1>
          The Stillness
          <br />
          <em>Paradox.</em>
        </h1>
        <p className="report-subtitle">
          Productivity Guilt, Digital Friction, and Solitude Across Generations
        </p>
        <div className="paper-byline">
          <span>Rushil Mahadevu</span>
          <span>Independent Student Researcher</span>
          <span>109 survey responses</span>
        </div>
        <div className="study-actions">
          <a className="study-button" href="/report/manuscript" download>
            Download manuscript (.md) ↓
          </a>
          <Link className="text-link" href="/progress">
            View verified findings →
          </Link>
        </div>
      </header>
      <aside className="source-note">
        <p className="eyebrow">A note on this edition</p>
        <p>
          This page is a survey-focused web summary of the supplied manuscript.
          The study has concluded and a paper has been written; journal
          publication and peer review are not confirmed.
        </p>
        <p>
          The downloadable manuscript is preserved as supplied. Its claim that
          68.8% had their best ideas during routine tasks, unrelated activities,
          or walking differs from the CSV, which gives 50.5% for those
          categories. Its screen-use figure also differs: the CSV gives 80 of
          109 (73.4%) for three or more non-work hours, rather than 81 (74.3%).
          The manuscript’s stronger causal and neurological interpretations also
          go beyond what this survey can establish. This web summary uses the
          checked counts and a descriptive interpretation.
        </p>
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
              Source: the project’s supplied manuscript and 109-row survey CSV.
              Only aggregate results appear on this site. The raw export
              includes contact information and is not offered as a public
              download.
            </p>
            <blockquote>
              Mahadevu, R. <em>{study.title}.</em> The Stillness Project.
              Research manuscript.
            </blockquote>
            <p>
              The original manuscript includes the author’s literature
              references. No DOI, journal acceptance, or publication date is
              asserted here.
            </p>
          </section>
        </article>
      </div>
    </div>
  )
}
