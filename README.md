# Laras · ERP Frontend

![Vue 2.7](https://img.shields.io/badge/Vue-2.7-4FC08D?logo=vuedotjs)
![Vuetify 2](https://img.shields.io/badge/Vuetify-2-1867C0?logo=vuetify)
![Chart.js](https://img.shields.io/badge/Chart.js-3-FF6384?logo=chartdotjs)
![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-F38020?logo=cloudflare)

**Laras** (*selaras*, "in tune") is the web client for a multi-tenant ERP for distribution companies: purchasing, sales, inventory, accounting, finance and approvals. It talks to [erp-api](https://github.com/summerino/erp-api). The interface is in Indonesian.

## Live demo

**https://erp-frontend.verano.workers.dev**

| Username | Password |
|---|---|
| `demo@erp.dev` | `demo1234` |

- Demo data resets every day at 03:00 WIB.
- The demo account can create, edit and approve, but cannot delete, void or close.
- The first visit after a quiet period shows a "waking up" screen for up to a minute while the server and database start.

## Screenshots

| | |
|---|---|
| ![Dashboard](docs/screenshots/01-dashboard.png) Dashboard | ![Sales invoices](docs/screenshots/02-sales-invoice.png) Sales invoices |
| ![Purchase orders](docs/screenshots/03-purchase-order.png) Purchase orders | ![Items](docs/screenshots/04-items.png) Items |
| ![Chart of accounts](docs/screenshots/05-chart-of-accounts.png) Chart of accounts | ![Login](docs/screenshots/00-login.png) Login |

## Features

- **Dashboard.** Three months of sales and purchases, top customers, and receivables split into paid, not yet due and overdue.
- **Purchasing and sales.** Full document flows (order → delivery or receipt → invoice → return) with approvals.
- **Inventory.** Items, units of measure, warehouses, transfers, adjustments and a stock mutation report.
- **Accounting.** Chart of accounts, journals, posting, month closing, general ledger, trial balance, balance sheet and income statement.
- **Finance, fixed assets, expedition and HR** screens, plus user-defined reports.
- **Access control.** Menus and buttons follow the role's permissions from the API.
- **Data grids** with server-side search, filters, sorting and paging, plus Excel export in the browser.

## Architecture

```mermaid
flowchart LR
  user([Browser]) --> web["erp-frontend<br/>Vue 2 SPA<br/>Cloudflare Workers"]
  web -- "REST + JWT" --> api["erp-api<br/>ASP.NET Core (.NET 10)<br/>Azure Container Apps"]
  api --> catalog[("ERPCatalog")]
  api --> tenant[("ERPTenant")]
```

| Folder | What it holds |
|---|---|
| `src/views` | One folder per module (general, inventory, purchase, sales, accounting, finance, ...) |
| `src/router` | Routes per module. Every page except login requires a token. |
| `src/store` | Vuex: session, permissions, UI state |
| `src/configs` | Product name and version, menus, API endpoint names, theme |
| `src/axios.js` | API client: adds the JWT and sends the user to login on 401/403 |

## Run it locally

You need Node 20+ and a running [erp-api](https://github.com/summerino/erp-api) (its `docker compose up` is the quickest way).

```bash
cp .env.example .env.development.local   # set VUE_APP_API_BASE_URL if the API is not on http://localhost:8080
npm ci
npm run serve                            # http://localhost:8081
```

| Variable | Purpose |
|---|---|
| `VUE_APP_API_BASE_URL` | API base URL, no trailing slash |
| `VUE_APP_DEMO_BANNER` | Optional banner text across the top of every page |
| `VUE_APP_GMAPS_KEY` | Optional Google Maps key for the map screens |

`npm run build` writes `dist/`. `.npmrc` passes `--openssl-legacy-provider` to Node, which webpack 4 needs on Node 17 and later.

## Deployment

Cloudflare Workers Builds runs `npm run build` on every push and serves `dist/` as static assets (`wrangler.jsonc`). Unknown paths fall back to `index.html` for history-mode routing. `VUE_APP_API_BASE_URL` and `VUE_APP_DEMO_BANNER` are set as build variables in Cloudflare.

## Modernization (2026)

This project was last touched in May 2024. In 2026 it was revived as a public demo:

- `.env` files, which held API keys and client URLs, are no longer tracked. `.env.example` documents each variable. The original company branding was replaced with "Demo".
- The build works on Linux CI and current Node.
- **Fixed:** stored XSS in account and report names rendered with `v-html`.
- **Fixed:** buttons stayed disabled after a page reload.
- New: a "waking up" screen for the scale-to-zero API, a demo banner, a dashboard with charts, and a Cloudflare Workers deploy.
- New identity, Laras: a green rail with a division mark per module, ruled white sheets on a warm ground, self-hosted Archivo with tabular figures, and stock Material colours mapped to theme roles across every page. See [DESIGN.md](DESIGN.md).
- It stays on Vue 2 and Vue CLI 4 on purpose. The remaining `npm audit` findings are in build tooling that is not shipped to the browser. A Vue 3 + Vite migration is the next big step.

[REVIVAL_NOTES.md](REVIVAL_NOTES.md) logs every decision, problem and fix.
