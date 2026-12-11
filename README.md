# Student Projects Showcase

A modern React/Vite frontend for a classroom showcase. Projects are loaded from
Sanity CMS and gracefully fall back to bundled sample data when the CMS is
unreachable or empty.

## Run locally

Requires Node.js 20.19+ or 22.12+ for recent Vite versions.

```bash
npm install
npm run dev
```

Open the URL displayed by Vite (typically http://localhost:5173).

## Project structure

- `src/components/`: reusable layout and project cards
- `src/sections/`: page sections (Hero, Statistics, Projects, About, CTA)
- `src/data/projects.js`: sample project records used as a fallback
- `src/services/projectService.js`: Sanity GROQ query + data normalization
- `src/lib/sanity.js`: Sanity client and image URL builder
- `src/lib/projectMeta.js`: icon and accent-color resolution
- `src/hooks/`: data loading, count-up, active section and scroll reveal
- `src/styles/index.css`: global design system

## Configuration

Copy `.env.example` to `.env` and set the Sanity project when needed:

```bash
VITE_SANITY_PROJECT_ID=your-project-id
VITE_SANITY_DATASET=production
```

If the variables are empty, the app uses the defaults already configured in
`src/lib/sanity.js`. The frontend only ever needs read access, so no private
tokens belong in `VITE_` variables or client-side code.

If Sanity requests fail, the app automatically shows the bundled sample
projects. To load real CMS content, open your Sanity project → **API** →
**CORS origins** and add `http://localhost:5173`, `http://localhost:5174`, and
your deployed domain.

## Sanity Studio

The `studio-/` folder contains the Studio schema. Run it with:

```bash
cd studio-
npm install
npm run dev
```

Publish `project` documents there and the frontend picks them up automatically.
