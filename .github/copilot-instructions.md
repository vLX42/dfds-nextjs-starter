# Copilot Instructions

DFDS Navigator hackathon starter on TanStack Start. Read `CONVENTIONS.md` for project rules.

## Setup

```bash
npm login --registry=https://npm.pkg.github.com/ --scope=@dfds-frontend
pnpm install
pnpm dev    # http://localhost:3000
```

Auth details: `.skills/dfds-npmrc-setup.md`

## Rules (enforced)

- **pnpm only** -- never npm or yarn
- **TypeScript strict** -- never suppress errors, fix root cause
- **No package downgrades** without explicit user approval
- Run `pnpm typecheck` and `pnpm format` before committing

## Architecture

### File-based routing (`src/routes/`)

- File names = URL paths (`about.tsx` -> `/about`)
- Root layout: `__root.tsx` (wraps all routes with NavigationMenu)
- Dynamic segments: `$` prefix (`posts.$postId.tsx`)
- Type-safe navigation: `<Link to="/path">` from `@tanstack/react-router`

### Data loading

```tsx
// Route loader (preferred -- data ready before render)
export const Route = createFileRoute("/posts")({
  loader: async () => fetch("/api/posts").then((r) => r.json()),
  component: PostsPage,
});

function PostsPage() {
  const data = Route.useLoaderData();
}
```

TanStack Query is available for client-side fetching with caching.

### Server functions (TanStack Start)

- Full SSR enabled by default
- Server functions: type-safe RPCs (`createServerFn`)
- API routes: define backend endpoints alongside frontend code

## DFDS packages

| Package | Purpose |
|---------|---------|
| `navigator-components` | Button, TextInput, StatusBadge, Grid, etc. |
| `navigator-styles` | Design tokens + Tailwind v4 preset |
| `navigator-icons` | Static/dynamic/flexible icon loading |
| `compass-ui` | NavigationMenu (responsive, with DFDS logo) |

API reference: `.skills/navigator-ui.md` and `.skills/compass-ui.md`

## Project structure

```
src/
  routes/          File-based routing
    __root.tsx     Root layout (NavigationMenu + shell)
    index.tsx      Home page
    demo/          Example pages (safe to delete)
  components/      Reusable components
  data/            Data utilities
  styles.css       Global styles + Tailwind config
```

## Skills (`.skills/`)

All skills are project-local and auto-available to AI assistants:

- `navigator-ui.md` -- Navigator component reference
- `compass-ui.md` -- Compass UI navigation
- `tanstack-start.md` -- Full-stack React framework
- `tanstack-router.md` -- Type-safe routing
- `tanstack-query.md` -- Server state management
- `dfds-npmrc-setup.md` -- GitHub Package Registry auth
- `agent-browser.md` -- Headless browser automation
