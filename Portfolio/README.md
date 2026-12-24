# Palani Rahul Dravid

A single-page portfolio built with React, TypeScript, Vite, and Three.js. Vite serves the same app at the homepage and at the previous /orbit URL. Section links use #about, #work, and #contact.

## Local development

Run in PowerShell from the project folder.

```powershell
npm.cmd ci
npm.cmd run dev
```

Open the local address Vite prints. Press Ctrl+C to stop the server.

## Production check

```powershell
npm.cmd run build
npm.cmd run preview
```

The build type-checks the project and writes the optimized app to `dist/`. Rebuild before previewing changes.

## Project layout

- `src/main.tsx` mounts the application and imports its styles.
- `src/App.tsx` arranges the page and handles direct section links.
- `src/data/portfolio.ts` contains the biography, experience, skills, project data, and contact links.
- `src/sections/` contains the main page sections.
- `src/components/` contains the intro, navigation, project artwork, and interactive preview.
- `src/scene/` contains the lazy-loaded WebGL stage and robot model.
- `src/styles/` contains the base, section, and responsive styles.
- `public/` contains the favicon and downloadable resume.

The InfoVerse preview uses local sample data. Review the hosted demo status and resume contact details before publishing.
