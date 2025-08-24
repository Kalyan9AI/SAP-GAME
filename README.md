SAP Game – Learn SAP from Daily Life
====================================

This is a Next.js + Tailwind web app where you learn SAP concepts by playing a quick scenario-based game.

Getting Started
---------------

Prerequisites: Node 18+ and npm.

- Install: `npm install`
- Run dev: `npm run dev`
- Build static site: `npm run build` (outputs to `out/`)

Deploying to Azure Static Web Apps
----------------------------------

This project is configured for static export. On push to `main`, the GitHub Action (added in `.github/workflows/azure-static-web-apps.yml`) will build and deploy to Azure Static Web Apps.

- App location: `/`
- Build command: `npm run build`
- Output location: `out`

Game Routes
-----------

- `/` – Landing page with CTA
- `/game` – Scenario quiz with score and progress saved to `localStorage`
- `/about` – Brief explanation of SAP modules

License
-------

MIT
