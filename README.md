# Trevor Osswald — Design Portfolio

A single-page portfolio built with Next.js, React, and TypeScript. The page keeps
its narrow, left-aligned text column, with a short biography, Professional Work
and Personal Projects sections, and contact links. Professional entries are plain
text until project links are available. Personal projects link to The Sword,
Loren Ipsum, and the independent Zellerfeld Studio canvas editor prototype.
There are no embedded previews or separate case-study pages.

Typography is 14px Helvetica with a 20px line height. Links have faint underlines,
and light and dark appearance follow the system setting automatically.

## Development

```bash
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## Validation and production

```bash
npm run lint
npm run build
npm start
```

## Editing the portfolio

- `app/page.tsx` contains the biography, work sections, and project/contact links.
- `app/portfolio.css` contains the page layout and link styling.
- `app/globals.css` contains global typography, system themes, and retained project-cover tokens.
- `app/layout.tsx` contains the page metadata and existing Visitors analytics.

External website links open in a new tab. Email opens the visitor's mail app.
Hosting remains on the existing Vercel project.

Earlier portfolio components, portrait, and project assets remain in the
repository for future use but are not displayed on the homepage.
