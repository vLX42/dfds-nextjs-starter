# Skills

AI skill files that give assistants deep context about this project's stack. Automatically discovered by compatible tools.

## Available skills

| Skill | What it covers | Source |
|-------|---------------|--------|
| `dfds-npmrc-setup.md` | GitHub Package Registry auth, token setup, SSO, troubleshooting | Project |
| `navigator-ui.md` | Navigator components, tokens, icons, dark mode, TypeScript patterns | Project |
| `compass-ui.md` | Compass UI NavigationMenu and navigation patterns | Project |
| `agent-browser.md` | Headless browser automation (navigation, forms, screenshots) | [vercel-labs](https://github.com/vercel-labs/agent-browser) |
| `tanstack-start.md` | Full-stack React, SSR, server functions, Cloudflare Workers | [jezweb](https://github.com/jezweb/claude-skills) |
| `tanstack-router.md` | File-based routing, params, loaders, guards | [jezweb](https://github.com/jezweb/claude-skills) |
| `tanstack-query.md` | Queries, mutations, caching, optimistic updates, SSR | [jezweb](https://github.com/jezweb/claude-skills) |

## Recommended order for new projects

1. `dfds-npmrc-setup.md` -- auth first
2. `tanstack-start.md` -- understand the framework
3. `navigator-ui.md` -- build UI
4. `tanstack-router.md` -- advanced routing
5. `tanstack-query.md` -- data fetching

## Browser automation (optional)

```bash
npm install -g agent-browser && agent-browser install
```
