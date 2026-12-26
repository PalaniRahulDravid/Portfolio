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
- `src/components/` contains the intro, navigation, project case studies and email draft form.
- `src/scene/` contains the lazy-loaded WebGL stage and robot model.
- `src/styles/` contains the base, section, and responsive styles.
- `public/` contains the favicon, social card, project screenshots and downloadable resume.

All four projects share their demo and source links between cards and case studies in `src/data/portfolio.ts`. Check demo availability before publishing.

## Publishing

Use the Portfolio subdirectory as the site root. Set VITE_SITE_URL to the public HTTPS origin in the build environment and rebuild to produce absolute sharing links. The portfolio currently expects a root-level URL.

Store screenshots under public/projects and update their paths and alternative text in src/data/portfolio.ts. A build replaces dist. The contact links open the visitor’s mail app. No database or API credentials are required.
