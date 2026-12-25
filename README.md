# Orbit CRM — React dashboard

**[Open the live interactive demo](https://talhasiddiqui2.github.io/react-crm-dashboard/)** · [![CI and Pages](https://github.com/Talhasiddiqui2/react-crm-dashboard/actions/workflows/pages.yml/badge.svg)](https://github.com/Talhasiddiqui2/react-crm-dashboard/actions/workflows/pages.yml)

A frontend portfolio demonstration with fictional leads, pipeline summaries, responsive layouts, text search, stage filters, and in-session stage editing. It uses React, Vite, modern CSS and a separate, unit-tested domain model.

## Run locally

Requires Node.js 20+.

```bash
npm ci
npm run dev
npm test
npm run build
```

Open the URL printed by Vite. There is no account login, external API, database, paid service, or real client data. Changes are held in React state and reset on reload.

## Architecture

```mermaid
flowchart LR
  U[User input] --> R[React state]
  R --> M[Pure domain model]
  M --> K[Pipeline metrics]
  M --> T[Filtered lead table]
  T -->|Stage change| R
```

The GitHub Actions pipeline installs locked dependencies, runs the tests, builds the Vite site and deploys the static bundle to GitHub Pages from main.

## Design

- Reusable metrics and stage controls driven by derived state
- Search and filters compose without modifying source records
- Accessible labels and horizontally scrollable mobile table
- Business rules isolated in `src/model.mjs`

A production system would require authenticated APIs, server-side authorization, pagination, persistence and audited mutations. The project is a newly constructed portfolio demo, not proprietary client source code.

**Portfolio:** [talhasiddiqui.dev](https://talhasiddiqui.dev)
