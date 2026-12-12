# lessons.md

## Verification
- Run `npm audit` before each release and keep `next` on the latest patched version. Why: production ran a Next.js version with critical flaws in `next/og` and image optimization.
- Check accessibility with `node_modules/axe-core` in light and dark mode, and add any new external host to the CSP in `next.config.mjs`. Why: the CSP blocks every host that is not listed.
- Verify with `npx tsc --noEmit` and `npm run build`, not `npm run lint`. Why: Next 16 removed `next lint`, so the script fails.
- Ignore the 404 on `/_vercel/speed-insights/script.js` when testing locally. Why: it only exists on Vercel.

## Design
- Animate with `.reveal` or `.animate-fade-in-up` from `globals.css`, and never hide content until JavaScript runs. Why: they respect reduced motion and keep the content visible everywhere.
- Keep the current rounded-card design of `main`; do not reapply the strict-grid redesign (commits `91d4252` and `14940b3`) without an explicit request. Why: the user disliked it once it was live.
- Show a design change in screenshots or a preview and get approval before pushing it to `main`. Why: the redesign was pushed to production, then reverted.

- Check every UI change at 320, 375 and 768 px, including the open project modal scrolled to its end, before showing it. Why: the user spotted cropped text in the mobile modal.

## Structure
- Keep the site one-page: add new content as a section component in `src/components/sections/` rendered from `src/app/page.tsx`, with an `id` and `scroll-mt-24`. Why: the user asked for a one-page site; the header nav scrolls to section ids.
- Keep LK Booth discreet, with no big featured block. Why: the user asked for it not to be over-promoted.

## CV PDF
- After any data change (experiences, projects, taglines), regenerate both CVs (`/api/cv?lang=fr|en` and `&format=ats`) and check each is exactly 1 page. Why: the designed CV spilled onto a 2nd page in production.
- Check the designed CV visually too, and keep category names in `SKIP_FR`/`SKIP_EN` in sync with `skills.json`. Why: the sidebar overflowed in French only, and a wrong skip entry hid the programming languages in English.
- Keep the ATS CV (`CvAtsDocument.tsx`) single-column, without icons or photo. Why: ATS parsers read text in order.

## Data
- Check each project description, skill list and GitHub link against the actual repository before writing it, and leave out links to private or empty repositories. Why: the site linked to 4 private repos and listed Python and MongoDB for a TypeScript/PostgreSQL project.
- Write French content without anglicisms (mode sombre, publications, « J'aime », matériel, adapté au mobile…); keep only proper names and tool names. Why: the user flagged franglais.
- Restart the production server (`next start`) after editing `src/data/*.json`. Why: `DataSingleton` caches the files in memory outside development.
- Leave `fin` empty for an experience with no planned end. Why: it shows "En cours"/"Present" and sorts first (home, API and CV handle it).
- Add `websiteLink` for projects with a live site and `imagePosition: "top"` for portrait images. Why: cards, modal and detail page read these fields.
- When undoing a design change, keep the new content. Why: restoring the old design also removed the experiences and projects the user had added.

## Git
- Run `git fetch` and check `git log HEAD..origin/main` before starting work, committing or proposing a PR. Why: a redesign was built on an old base while `main` (prod) was already 30 commits ahead.
- To bring the reverted redesign back, revert the revert commit instead of merging the old branch. Why: git considers those commits already merged.
