# MarketSphere API (scaffold)

This folder holds the future Node.js + Express + MongoDB backend. **Nothing is implemented yet.**
`package.json`, `src/app.js` and `src/server.js` are created in the backend milestone, when Express is installed.

## Planned layers

Requests flow from top to bottom; each layer only talks to the one below it.

| Folder | Responsibility |
| --- | --- |
| `src/routes/` | Map URLs and HTTP methods to controllers (`GET /api/products` → `productController.list`). |
| `src/validators/` | Check request bodies and params before they reach a controller. |
| `src/middleware/` | Cross-cutting steps: JWT authentication, role checks, error handling, request logging. |
| `src/controllers/` | Read the request, call a service, send the response. No business rules here. |
| `src/services/` | Business logic (pricing, stock checks, order state changes). |
| `src/models/` | Mongoose schemas for MongoDB collections. |
| `src/config/` | Environment variables and the database connection. |
| `src/utils/` | Small shared helpers (async handler, API error class, pagination). |

## Planned modules

Auth, Users, Sellers, Stores, Products, Categories, Cart, Wishlist, Orders, Coupons, Reviews, Notifications, Admin.
Each module adds one file per layer (e.g. `routes/product.routes.js`, `controllers/product.controller.js`,
`services/product.service.js`, `models/Product.js`) only when that module is built.
