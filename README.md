# MarketSphere

A multi-vendor e-commerce marketplace, built step by step as a full-stack and DevOps learning project.
Customers browse and buy from independent stores, sellers manage their storefronts, and administrators
run the platform. Checkout is simulated — no real payments are taken.

## Status

**Milestone 1 — project foundation (done):** React + Vite client, design system, application shell,
routing for every planned page, homepage and catalog browsing on mock data.

Backend, authentication, cart, checkout, seller and admin tools are planned for later milestones.

## Requirements

- Node.js 20.19+ or 22.12+ (developed on 22)
- npm 10+

## Getting started

```bash
cd MarketSphere
npm run install:client   # installs client dependencies
npm run dev              # http://localhost:5173
```

Other scripts (run from the repo root):

| Command | What it does |
| --- | --- |
| `npm run build` | Production build into `client/dist` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | ESLint over the client |

## Repository layout

| Path | Purpose |
| --- | --- |
| `client/` | React single-page app |
| `server/` | Express API (scaffolded folders; see `server/README.md`) |
| `infrastructure/` | Deployment configuration (planned; see its README) |
| `docs/architecture/` | How the pieces fit together |
| `docs/development/` | Design system and development notes |

## Tech stack

React 19 · Vite · Tailwind CSS 4 · React Router · Axios · Lucide icons.
Planned: Node.js, Express, MongoDB/Mongoose, JWT, Docker, GitHub Actions, Jenkins, Nginx, Terraform,
Kubernetes, Prometheus and Grafana.

Product photography from Unsplash — see `client/public/images/CREDITS.md`.
