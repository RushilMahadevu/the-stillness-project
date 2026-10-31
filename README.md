# The Stillness Project

A completed survey study by Rushil Mahadevu exploring stillness, productivity guilt, and digital distraction. The study analyzed 109 responses to a 23-question online survey. Analysis is complete and a paper has been written; participation is closed.

The site presents a survey-focused paper summary, verified aggregate findings, methodology, and privacy information. It does not claim journal publication or peer review.

## Source notes

- `public/papers/the-stillness-paradox-curieux.pdf` is the supplied Curieux paper, preserved byte for byte and available to read or download. Alternate drafts remain local and are not served.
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
