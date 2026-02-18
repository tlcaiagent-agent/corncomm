# 🌽 CornComm Dashboard

AI-powered corn yield forecasting dashboard for the Midwest.

## Quick Start

```bash
cd corncomm/dashboard
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Stack

- **Next.js 14+** with App Router & TypeScript
- **Tailwind CSS** — dark theme with corn-themed accents
- **Recharts** — line and bar charts
- **Leaflet** — interactive yield map
- **Lucide React** — icons

## Pages

| Route | Description |
|-------|-------------|
| `/` | Dashboard overview — stats, top counties, trend chart |
| `/map` | Interactive choropleth map of county-level yields |
| `/trends` | Historical yield trends by state (2014–2024) |
| `/forecast` | Weather scenario → yield prediction (mock API) |
| `/model` | Model metrics, feature importance, architecture |

## Data

All data is currently mocked in `lib/mockData.ts` with realistic values based on USDA-NASS county-level data. Will be wired to the ML backend API later.

## Development

```bash
npm run dev      # Dev server
npm run build    # Production build
npm run lint     # Lint
```
