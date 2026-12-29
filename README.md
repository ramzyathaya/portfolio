# Ramzy Athaya Muhammad: portfolio

Next.js (App Router), TypeScript, Tailwind CSS and Motion. It builds to static files in `out/`.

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
| Projects, screenshots, GitHub and demo links | `src/data/projects.ts` |
| Work experience | `src/data/experience.ts` |
| Education, publication, paper and conference links | `src/data/education.ts` |
| Colors and animations | `src/app/globals.css` |
| CV | replace `public/Ramzy-Athaya-Muhammad-CV.pdf` |

To add a project screenshot, put it in `public/projects/` and set `image: "/projects/name.webp"`.
GitHub, demo, paper and conference buttons appear once their links are filled in.

## Deploy

**GitHub Pages:** in the repository, open Settings > Pages and set Source to **GitHub Actions**.
Every push to `main` then builds and publishes the site (`.github/workflows/deploy.yml`).
If you rename the repository, change `NEXT_PUBLIC_BASE_PATH` in that file and `url` in `src/data/site.ts`.

**Vercel or a custom domain:** import the repository, leave `NEXT_PUBLIC_BASE_PATH` unset and update `url` in `src/data/site.ts`.
