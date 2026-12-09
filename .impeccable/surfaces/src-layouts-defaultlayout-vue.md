---
version: 1
slug: "src-layouts-defaultlayout-vue"
primary_target: "src/layouts/DefaultLayout.vue"
related_targets: ["src/layouts/AuthLayout.vue","src/views/dashboard/Dashboard.vue"]
---

# Surface brief: Laras app shell

Scope: the whole authenticated shell (navigation rail, top bar, page head, dashboard) plus the sign-in page and the waking-up screen. Every list and form page inherits the theme. Visitor mode: Operate.

Audience and job: portfolio reviewers judge the product in minutes; back-office staff at Indonesian distributors are the design reference. Task: find a module, scan figures, act on pending documents.

Constraints: Vue 2.7 + Vuetify 2, Indonesian interface, light screens for daytime office use, no playful, dark/techy, low-contrast or template look. Brand name: Laras (from selaras, "in tune").

Memorable moment: the division marks. Every module has a square two-letter mark (PJ, PB, PS, AK) on the green rail and at the head of each page, like a state-enterprise identity manual.

## Direction contract

THESIS: Laras is set like a 1970s Indonesian state-enterprise identity manual: one committed green owns the shell, a strict grid holds every figure, and each module wears its own square division mark. It refuses the stock blue Material admin template with grey cards and an illustrated sign-in.

OWN-WORLD: deep green #0E4D3A rail and rules, warm off-white #F4F3EF ground, white work cards with a 4px top rule, ink #15201B, vermilion #D9462B only for overdue and alerts, gold #C9A227 as the second data series. Archivo throughout on a five-step scale, tabular figures, uppercase tracked labels ranked by weight and case. Square corners, no shadows, no gradients.

STORY: the visitor sees which company and module they are in, reads three months of sales, purchases and receivables at a glance, sees what waits for approval and what is overdue, and opens any module from the rail.

FIRST VIEWPORT: full-height green rail (248px) with the LARAS mark and tagline, then module groups with division marks; white top bar with breadcrumb, company name and user, ruled by 2px green. Page head: division mark square plus title "Ringkasan Usaha" and period. Row of four KPI tiles (overdue receivables with a vermilion rule), then the sales vs purchases chart over eight columns beside a four-column approval queue with a fixed-width status column.

FORM: grounded candidate 6 of 7 (Indonesian state-enterprise identity programmes); seed:54cb388a166fad0a. Raises: status in one fixed-width column, restyling the row in place (split-flap); one family on a five-step scale (Emigre); every document row carries the same identity plate of code, date, partner, status (character goods); labels rank by weight and case, never size (timetable).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
