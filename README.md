# The Stillness Project

[Explore the survey findings](https://the-stillness-project.vercel.app/) · [Read the paper](https://the-stillness-project.vercel.app/report)

A completed survey study by Rushil Mahadevu exploring stillness, productivity guilt, and digital distraction. The study analyzed 109 responses to a 23-question online survey. Analysis is complete and a paper has been written; participation is closed.

The Curieux Review published the paper in December 2026, Issue 14, Part 3, pages 240–247. The site links to the published article and presents a summary, verified aggregate findings, methodology, and privacy information.

## Source notes

- The [published article opens at page 240 of the full issue PDF](https://www.curieuxreview.com/_files/ugd/60ed3c_0cc2a89fffda46189ad3fb2b35725633.pdf#page=240).
- `public/papers/the-stillness-paradox-curieux.pdf` is the author’s nine-page manuscript, available to read or download.
- `survey-data.csv` is the local source export and contains an optional contact field. It must not be copied into public assets or offered for download.
- `lib/study.ts` contains the public aggregate counts. The paper’s idea-generation and screen-use percentages differ from the CSV; the site explicitly documents the correction.
- Former interview and recruitment routes redirect to the completed-study documentation.

## Development

```bash
npm install
npm run dev
```

## Checks

```bash
npm run generate-content-json:ide
npm run validate-content
npx tsc --noEmit
npm run build
```

The website uses Next.js, TypeScript, MDX, and Tailwind CSS. The existing production site is hosted on Vercel, with deployments connected to the GitHub repository.
