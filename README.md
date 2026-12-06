# Student Projects Showcase

A modern React/Vite frontend for a classroom project. The application currently uses local mock data and is structured for Sanity CMS integration in a later lesson.

## Run locally

Requires Node.js 20.19+ or 22.12+ for recent Vite versions.

```bash
npm install
npm run dev
```

Open the URL displayed by Vite (typically http://localhost:5173).

## Project structure

- `src/components/`: reusable layout and project cards
- `src/sections/`: page sections
- `src/data/projects.js`: sample project records
- `src/services/projectService.js`: data access boundary; replace with Sanity API
- `src/hooks/useProjects.js`: loading and error state
- `src/styles/index.css`: global design system

## Next lesson: Sanity CMS

1. Create a `project` document schema in Sanity Studio.
2. Add and publish project records.
3. Install `@sanity/client`.
4. Add `src/lib/sanity.js` using Vite environment variables.
5. Replace the implementation of `getProjects()` in `src/services/projectService.js` with a GROQ query.
6. Map returned Sanity fields to the ProjectCard data shape, including a stable `_id`.

Never put private Sanity API tokens in `VITE_` environment variables or client-side code.
