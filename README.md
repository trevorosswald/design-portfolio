# Trevor Osswald — Design Portfolio

A design portfolio built with Next.js (App Router), React, TypeScript, and
Tailwind CSS. The homepage has a short bio, an experience timeline, and lists of
case studies and personal projects.

## Development

```bash
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## Validation and Production

```bash
npm run lint
npm run build
npm start
```

`npm run build` runs the linter first. The site is hosted on Vercel.

## Pages

| Route | Page | Story | Markdown copy |
| --- | --- | --- | --- |
| `/` | `app/page.tsx` | `components/ExperienceTree.tsx` (timeline) | `public/index.md` |
| `/work/quote-flow` | `app/work/quote-flow/page.tsx` | `components/QuoteFlowStory.tsx` | `public/work/quote-flow.md` |
| `/work/design-system` | `app/work/design-system/page.tsx` | `components/DesignSystemStory.tsx` | `public/work/design-system.md` |
| `/work/zeller-make` | `app/work/zeller-make/page.tsx` | `components/ZellerMakeStory.tsx` | `public/work/zeller-make.md` |
| `/work/the-sword` | `app/work/the-sword/page.tsx` | `components/SwordStory.tsx` | `public/work/the-sword.md` |

The Markdown copies are written by hand, so update them along with the page.
`components/CaseStudyPage.tsx` is the shared layout for every case study.

## Styles

- `app/globals.css`: Tailwind, page colors, and base text.
- `app/portfolio.css`: fonts, themes, the page header, gallery cards, buttons, and footer.
- `app/home.css`: the homepage rows and experience tree.
- `app/case-study.css`: the case study reading layout.

Type is set in Geist, with Geist Mono for case study section titles. Headings use Title
Case. Light and dark follow the system setting until the visitor uses the theme
toggle.

## Media

Images and videos live in `public/work/<project>/`, usually as a light and a dark
version. Many file names are assembled in code from the theme, so searching for a
full file name may not find where it is used.
