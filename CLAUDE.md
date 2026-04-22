# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository shape

- The repository root is now a runnable Next.js application.
- Main source directories:
  - `app/`
  - `components/`
  - `lib/`
- Supporting root files include `package.json`, `tsconfig.json`, `tailwind.config.ts`, `postcss.config.js`, and `.eslintrc.json`.

## Development commands

Run all commands from the repository root.

```bash
npm install
npm run dev
npm run build
npm run lint
npm run start
```

There are currently no tests configured in this repository.

## Architecture overview

### App entry and shell

- `app/page.tsx` renders a single `AppShell`.
- `app/layout.tsx` defines global metadata, loads web fonts, and includes `globals.css`.
- `components/layout/AppShell.tsx` is the top-level client component. It owns:
  - current view state (`dashboard`, `transactions`, `categories`, `accounts`)
  - add-transaction modal open/close state
  - top-bar date/month labels
- Navigation is local UI state, not router-based page navigation. Switching sections swaps rendered components inside `AppShell`.

### Feature areas

The UI is organized by feature folders under `components/`:

- `layout/`: persistent chrome (`Sidebar`, `TopBar`, `AppShell`)
- `dashboard/`: overview widgets and chart-heavy landing screen
- `transactions/`: toolbar plus tabular transaction list
- `categories/`: spending-by-category cards and heatmap
- `accounts/`: account summary and account cards
- `modals/`: overlay workflows such as `AddTransactionModal`
- `ui/`: reusable visual primitives such as `GlassCard`, `KpiCard`, `ProgressBar`, `Sparkline`, and `CategoryChip`

The intended layering is:

1. `AppShell` selects the active feature view.
2. Feature-level components assemble sections and cards.
3. `ui/` primitives provide shared presentation building blocks.

### Data model and current data flow

- `lib/types.ts` defines the shared domain model: transactions, categories, accounts, monthly trend points, budgets, upcoming items, and `ViewKey`.
- `lib/mock-data.ts` is the current single data source for the app. Components read directly from exported arrays and summary objects.
- `lib/format.ts` contains display-format helpers for currency, signed amounts, and date labels.

This means the current app is presentation-first: most components are stateless and derive display output directly from mock data imports.

### Important implementation pattern

Most view components are purely compositional, but `AppShell` and `AddTransactionModal` are client components with local React state. When adding interactivity, follow the existing split:

- keep global screen state close to `AppShell`
- keep form-local state inside modal or feature components
- keep formatting and domain types in `lib/`

### Styling system

- Tailwind is configured in `tailwind.config.ts` with custom `ink` colors, font families, and a few keyframe animations.
- `app/globals.css` defines the shared visual language:
  - dark radial-gradient background
  - glassmorphism card treatment via `.glass`
  - soft shadow via `.ring-soft`
  - shared chip, divider, numeric, and gradient-text utility classes
- Reusable components such as `GlassCard` encode the standard card shape and optional glow effect. Prefer extending these primitives over creating one-off visual wrappers.

### Charts and visualization approach

- The dashboard charts are implemented with inline SVG rather than a charting library.
- `components/dashboard/TrendChart.tsx` renders paired income/expense bars plus a balance line from `monthlyTrend`.
- `components/dashboard/CategoryDonut.tsx` renders donut segments from `categoryBreakdown`.

If modifying charts, preserve the current no-dependency approach unless the project explicitly adopts a chart library.

## Working guidance for future edits

- Treat `lib/mock-data.ts` as fixture data, not as durable business logic.
- Preserve the feature-folder structure under `components/`; the codebase is organized by screen area rather than by file type alone.
- When introducing new shared visual patterns, prefer updating `ui/` primitives or `globals.css` tokens instead of duplicating Tailwind class bundles across feature components.
- Because section switching is state-based inside `AppShell`, changes to navigation behavior usually belong there rather than in `app/page.tsx`.
