# Ramzy Athaya Muhammad: portfolio

Next.js (App Router), TypeScript and plain CSS. It builds to static files in `out/`.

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
| Name, main sentence, introduction, email and links | `src/data/site.ts` |
| Projects: order, summary, tools and GitHub link | `src/data/projects.ts` |
| Charts on the home page | `src/components/Evidence.tsx` |
| Case study text | `src/app/projects/*/page.tsx` |
| Case study figures | `src/data/ids.ts`, `src/data/netsentry.ts`, `src/data/network.ts`, `src/data/payme.ts` |
| Work experience | `src/data/experience.ts` |
| Education, publication, paper and conference links | `src/data/education.ts` |
| Colors, type and layout | `src/app/globals.css` |
| CV | replace the PDF in `public/`, set under `cv` in `src/data/site.ts` |

The order in `projects.ts` is the order of the route on every page.
Design choices and their reasons are in `DESIGN.md`.
Screenshots are in `public/projects/` and listed in `src/components/case/Figures.tsx`.
GitHub, paper and certificate links appear once they are filled in.

## Deploy

**GitHub Pages:** in the repository, open Settings > Pages and set Source to **GitHub Actions**.
Every push to `main` then builds and publishes the site (`.github/workflows/deploy.yml`).
If you rename the repository, change `NEXT_PUBLIC_BASE_PATH` in that file.

**ramzyathaya.com:** run `npm run build` with `NEXT_PUBLIC_BASE_PATH` unset and copy everything in `out/` to the root folder of the web server.

The address in `src/data/site.ts` (`url`) tells search engines and link previews which copy is the main one.
