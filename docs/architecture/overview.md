# Architecture overview

```
MarketSphere/
├── client/           React SPA (Vite) — built in milestone 1
├── server/           Express API — layered folders only, built in the backend milestone
├── infrastructure/   Docker, Nginx, Kubernetes, Terraform, monitoring — later milestones
└── docs/             Architecture, API and development notes
```

## Client data flow

```
page (route) ──► hook useAsyncData ──► services/*Service.js ──► data/*.js (mock today)
                                                         └──► apiClient (Axios) → Express API (later)
```

Pages and components never import mock data directly; they call service functions that return
Promises of API-shaped objects. Switching to the real backend means rewriting the inside of each
service function, not the components.

## Routing

All routes are declared in `client/src/app/router.jsx`. Layout routes provide the page frame:

| Layout | Paths | Frame |
| --- | --- | --- |
| `MainLayout` | `/`, `/products`, `/categories`, `/cart`, `/wishlist`, `/about`, `/help`, `/sell` | Announcement bar, header, footer |
| `CustomerLayout` (inside Main) | `/account/*` | Account side navigation |
| `AuthLayout` | `/login`, `/register` | Split screen, no storefront chrome |
| `SellerLayout` | `/seller/*` | Light dashboard sidebar |
| `AdminLayout` | `/admin/*` | Dark dashboard sidebar |

Role-based route protection is added with authentication.

## State management

Server data is fetched per page through services. Redux Toolkit will be introduced when state is
genuinely shared across distant parts of the UI — most likely the cart and the signed-in user.
