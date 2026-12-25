# Trevor Osswald — Design Portfolio

A design portfolio built with Next.js (App Router), React, TypeScript, and
plain CSS. The homepage has a short bio, an experience timeline, and lists of
case studies and independent products.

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
| Any other address | `app/not-found.tsx` | | |

The Markdown copies are written by hand, so update them along with the page.
`components/CaseStudyPage.tsx` is the shared layout for every case study. The homepage
links The Sword and Zeller Make to their live sites, not to their case studies.

## Styles

- `app/globals.css`: the reset, colors for both themes, and the one type style.
- `app/portfolio.css`: the page column, header, text links, portrait, and footer.
- `app/home.css`: the homepage rows and experience tree.
- `app/case-study.css`: the case study layout, product screens, and prototype button.

Text is set in Geist at one size and weight; only the prototype button is medium.
Names and titles use `--portfolio-text`, prose `--portfolio-secondary`, and labels
`--portfolio-dim`. Headings use Title Case. Light and dark follow the system setting
until the visitor uses the theme toggle.

Case studies have three sizes: mobile up to 639px, tablet up to 1199px, and desktop from
1200px. The corner radius, spacing, and side margins for each are set once at the top of
`app/case-study.css`.

The Mainline examples load from the live Mainline site. To try unpublished ones, set
`NEXT_PUBLIC_MAINLINE_ORIGIN` in `.env.local` to a local Mainline docs server.

## Media

Images and videos live in `public/work/<project>/`, usually as a light and a dark
version. Quote Flow screenshots are lossless WebP. Many file names are assembled in
code from the theme, so searching for a full file name may not find where it is used.
