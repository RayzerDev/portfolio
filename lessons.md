# lessons.md

## Verification
- Verify with `npx tsc --noEmit` and `npm run build`, not `npm run lint`. Why: Next 16 removed `next lint`, so the script fails.
- Ignore the 404 on `/_vercel/speed-insights/script.js` when testing locally. Why: it only exists on Vercel.

## Design
- Keep the strict grid: every section uses `Section` (title column 11rem | content) and `Row` (label 9rem | content); lists are hairline-separated rows, not cards. Why: the user rejected rounded card layouts as "pas assez droit" and misaligned.
- Use one font (Instrument Sans), medium/semibold weights, `rounded-md` corners, `text-secondary` for headings and `primary` blue only for actions. Why: the user asked for more finesse; extra-bold display type and pills read as heavy.

## Photo
- The profile photo is the static file `public/images/profile.jpg` (site and CV). Why: LinkedIn photo URLs expire and LinkedIn cannot be fetched without its official API.

## Structure
- Keep the site one-page: add new content as a section component in `src/components/sections/` rendered from `src/app/page.tsx`, with an `id` and `scroll-mt-24`. Why: the user asked for a one-page site; the header nav scrolls to section ids.
- Keep LK Booth discreet (experience, project, one mention in the intro), with no big featured block. Why: the user asked for it not to be over-promoted.

## CV PDF
- After any data change (experiences, projects, taglines), regenerate both CVs (`/api/cv?lang=fr|en` and `&format=ats`) and check each is exactly 1 page. Why: a 4th experience pushed the designed CV onto a blank 2nd page.
- Keep the ATS CV (`CvAtsDocument.tsx`) single-column, without icons, photo, letter-spacing or hyphenation. Why: ATS parsers read text in order; letter-spacing produced "C O N TAC T" and hyphenation split URLs.
- Check the designed CV visually too, not only its page count, and keep category names in `SKIP_FR`/`SKIP_EN` in sync with `skills.json`. Why: the sidebar overflowed in French only, and a wrong skip entry hid the programming languages in English.

## Data
- Guard every `fetch` keyed on `lang` with a `stale` flag set in the effect cleanup. Why: `lang` starts as "fr" then switches to the stored or system language, and a late French response overwrote the English page (mixed languages).
- Write French content without anglicisms (mode sombre, publications, « J'aime », matériel, adapté au mobile…); keep only proper names and tool names. Why: the user flagged franglais.
- Restart the production server (`next start`) after editing `src/data/*.json`. Why: `DataSingleton` caches the files in memory outside development.
- Leave `fin` empty for an experience with no planned end. Why: it shows "En cours"/"Present" and sorts first (home, API and CV handle it).
- Add `websiteLink` for projects with a live site and `imagePosition: "top"` for portrait images. Why: cards, modal and detail page read these fields.

## Language
- Initialise `lang` to "fr" and apply the stored or system language in an effect. Why: reading it during the first render caused a React hydration error for English browsers.

## Git
- Run `git fetch` and check `git log HEAD..origin/main` before starting work, committing or proposing a PR. Why: `feat/lkbooth-design` was built on an old base while `main` (prod) already had its own one-page layout, ATS CV and newer data.
