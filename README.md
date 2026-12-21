# Orbit CRM — React dashboard

A frontend portfolio demonstration with fictional leads, pipeline summaries, responsive layouts, text search, stage filters, and in-session stage editing. It uses React, Vite, modern CSS and a separate, unit-tested domain model.

## Run locally

Requires Node.js 20+.

```bash
npm install
npm run dev
npm test
npm run build
```

Open the URL printed by Vite. There is no account login, external API, database, paid service, or real client data. Changes are held in React state and reset on reload.

## Design

- Reusable metrics and stage controls driven by derived state
- Search and filters compose without modifying source records
- Accessible labels and horizontally scrollable mobile table
- Business rules isolated in `src/model.mjs`

A production system would require authenticated APIs, server-side authorization, pagination, persistence and audited mutations. The project is a newly constructed portfolio demo, not proprietary client source code.

**Portfolio:** [talhasiddiqui.dev](https://talhasiddiqui.dev)
