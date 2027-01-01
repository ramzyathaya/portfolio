# Ramzy Athaya Muhammad: portfolio

Next.js (App Router), TypeScript and Tailwind CSS. Animations use CSS and one small canvas, with no animation library. It builds to static files in `out/`.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # writes the finished site to out/
npm run preview    # serves out/ locally
```

## Edit the content

| To change | Edit |
| --- | --- |
| Name, tagline, availability, email, links, About text | `src/data/site.ts` |
| Skills | `src/data/skills.ts` |
| Project cards, GitHub, paper and demo links | `src/data/projects.ts` |
| Case study text | `src/app/projects/*/page.tsx` |
| Case study figures | `src/data/ids.ts`, `src/data/netsentry.ts`, `src/data/network.ts`, `src/data/payme.ts` |
| Work experience | `src/data/experience.ts` |
| Education, publication, paper and conference links | `src/data/education.ts` |
| Colors and animations | `src/app/globals.css` |
| CV | replace the PDF in `public/`, set under `cv` in `src/data/site.ts` |

The first project in `projects.ts` gets the large card with its key details. The others use a shorter layout.
Design choices and their reasons are in `DESIGN.md`.
PayMe screenshots are in `public/projects/` and listed in `src/components/PaymeScreens.tsx`.
NetSentry AI screenshots are in the same folder and listed in `src/components/NetSentryScreens.tsx`.
GitHub, demo, paper and conference buttons appear once their links are filled in.

## Deploy

**GitHub Pages:** in the repository, open Settings > Pages and set Source to **GitHub Actions**.
Every push to `main` then builds and publishes the site (`.github/workflows/deploy.yml`).
If you rename the repository, change `NEXT_PUBLIC_BASE_PATH` in that file and `url` in `src/data/site.ts`.

**Vercel or a custom domain:** import the repository, leave `NEXT_PUBLIC_BASE_PATH` unset and update `url` in `src/data/site.ts`.
