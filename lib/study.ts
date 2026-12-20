export const study = {
  respondents: 109,
  title:
    "The Stillness Paradox: Productivity Guilt, Digital Friction, and Solitude Across Generations",
  author: "Rushil Mahadevu",
  publication: {
    journal: "The Curieux Review",
    issue: "Issue 14, Part 3",
    date: "December 2026",
    pages: "240–247",
    firstPage: 240,
    issuePages: 615,
    issueListing: "https://www.curieuxreview.com/fall-winter-2026",
    issuePdf:
      "https://www.curieuxreview.com/_files/ugd/60ed3c_0cc2a89fffda46189ad3fb2b35725633.pdf",
  },
  findings: [
    {
      value: "82.6%",
      count: 90,
      shortLabel: "Rest guilt",
      label: "Feel guilty about resting",
      detail: "Reported productivity guilt sometimes, often, or almost always.",
    },
    {
      value: "73.4%",
      count: 80,
      shortLabel: "Device use",
      label: "Report 3+ hours on devices",
      detail: "Daily, for non-work purposes. Screen time was self-reported.",
    },
    {
      value: "68.8%",
      count: 75,
      shortLabel: "Insights",
      label: "Recall an insight in stillness",
      detail:
        "Said a quiet moment led to an important personal insight once or more.",
    },
  ],
  barriers: [
    { label: "Technology / distractions", count: 33 },
    { label: "Guilt about not being productive", count: 22 },
    { label: "Too many responsibilities", count: 17 },
    { label: "Lack of time", count: 13 },
    { label: "Noisy environment", count: 12 },
    { label: "Discomfort with being alone", count: 7 },
    { label: "Don’t see the value", count: 3 },
    { label: "Other", count: 2 },
  ],
  ages: [
    { label: "14–25", count: 53 },
    { label: "26–35", count: 28 },
    { label: "36–50", count: 19 },
    { label: "51–65", count: 6 },
    { label: "66+", count: 3 },
  ],
}
export const percent = (count: number) =>
  ((count / study.respondents) * 100).toFixed(1)
