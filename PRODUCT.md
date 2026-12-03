# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary: people evaluating a portfolio.** Recruiters and hiring managers open the public demo (https://erp-frontend.verano.workers.dev), sign in with the shared demo login, and judge the product in a few minutes. They need to see quickly that it is a real, working ERP.
- **Design reference: back-office staff at Indonesian distribution and trading companies.** Purchasing, sales, warehouse and accounting staff enter documents, approve them, and read reports during the working day. Screens should still feel right to these users, because that is what makes the demo convincing.

## Product Purpose

A multi-tenant ERP for distribution companies. It runs the full document chain from order to invoice to journal: purchase order → receipt → invoice → return, and sales order → delivery → invoice → return. It also keeps stock and accounting consistent through approvals and monthly posting.

Success for the demo: a visitor signs in, sees meaningful data on the dashboard, and can walk through a purchase or sales flow end to end without explanation.

## Positioning

A real, previously deployed ERP revived in 2026, not a tutorial clone. It has multi-tenancy, per-role menu and action permissions, approval workflows, automatic journal posting, and Indonesian business rules (tax, IDR, Asia/Jakarta time). The demo data is fictional and resets daily.

## Operating Context

- The demo resets every day at 03:00 WIB with fictional data covering about three months. The company is "PT Nusantara Demo Trading", with 8 customers, 4 suppliers and 12 items.
- The demo account can create, edit and approve, but cannot delete, void, close, or change users and settings.
- The API scales to zero. The first visit after a quiet period shows a "waking up" screen for up to a minute.
- Work is list-heavy: data grids with search, filters, sorting, paging and Excel export, plus form dialogs for documents and parameterized reports.

## Capabilities and Constraints

- Modules: General (master data), Inventory, Purchasing, Sales, Accounting, Finance (cash and bank), Expedition, Fixed Assets, HR attendance, System Management (users, roles, approvals), and user-defined reports. There is also a dashboard of sales, purchases, receivables and top customers.
- **Stack constraint: stay on Vue 2.7 + Vuetify 2 (Vue CLI 4).** No framework migration as part of design work.
- **Hosting constraint: free tiers only.** Cloudflare Workers for the frontend, and Azure Container Apps plus serverless Azure SQL for the API. Cold starts and the waking-up screen stay, and no paid services are added.
- Printing (Bold Reports) needs a commercial licence the demo does not have, so print actions are hidden for the demo role.
- **Language:** the interface is Indonesian (menus, labels, breadcrumbs, dashboard, sign-in). English translation through the installed vue-i18n is an open decision for later.
- **Name (confirmed 2026-12-03):** Laras, from *selaras* ("in tune") and the gamelan tuning *laras*. Tagline "Selaras · ERP Distribusi".
- **Undecided:** whether mobile layouts matter beyond basic usability.

## Brand Commitments

Laras, set like a state-enterprise identity manual: one committed green (#0E4D3A) owns the shell, a warm off-white ground, white sheets ruled in green, Archivo with tabular figures, square corners, no shadows. Vermilion is spent only on overdue items and errors; gold is the second data series. Each module carries a square two-letter division mark. DESIGN.md holds the full system. The original company's branding was removed and must not come back.

## Evidence on Hand

- A live demo with seeded data. Screenshots are in `docs/screenshots/`.
- `README.md` and `REVIVAL_NOTES.md` describe features, architecture and the 2026 revival.
- There are no real customers, testimonials, usage numbers or press. Do not invent any.

## Product Principles

1. **Show it working.** Every surface a visitor reaches should show real, seeded data and a complete flow, not empty states or placeholders.
2. **Back-office fluency over flourish.** Speed of entry, scannable lists and predictable controls come first, because that is what real users of this kind of tool need.
3. **Honest demo.** State the limits plainly: daily reset, cold start, and disabled actions.
4. **Indonesian business truth.** Keep IDR, local tax, Jakarta time and Indonesian terminology correct.
