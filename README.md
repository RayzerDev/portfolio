# Portfolio

My personal website: background, skills, projects and resume, in French and English.

**Live: [rayzerdev.vercel.app](https://rayzerdev.vercel.app)**

## Features

- One-page site rendered on the server in the visitor's language
- Light and dark themes
- Resume generated as a PDF on demand, in a designed version and an ATS-friendly one
- One page per project, with link previews and a sitemap
- Keyboard navigation and support for reduced motion

## Stack

Next.js (App Router), React, TypeScript, Tailwind CSS, React PDF. Hosted on Vercel.

## Run it locally

Requires Node.js 24.

```bash
npm install
npm run dev
```

Then open [localhost:3000](http://localhost:3000).

## Structure

| Path | Content |
| --- | --- |
| `src/app` | Pages, API routes, metadata |
| `src/components` | Page sections, UI components, resume documents |
| `src/data` | Projects, skills, experience and translations, as JSON |
| `src/lib`, `src/hooks`, `src/utils` | Language detection, shared hooks, data access |

## Checks

```bash
npx tsc --noEmit
npm run build
```
