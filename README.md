# portfolio

Made with

- TanStack Start on Cloudflare Workers
- Tailwind CSS 4
- TypeScript
- MDX

Inspired by

- Josh Comeau's [Building an Effective Dev Portfolio](https://www.joshwcomeau.com/effective-portfolio/)
- juliacodes.com

## Setup

[mise](https://mise.jdx.dev) installs Node, Bun, shellcheck and shfmt at the versions in `mise.toml`.

1. `./setup.sh` installs mise if it is missing, then the tools, the packages and the git hooks.
2. `bun dev` starts the site at http://localhost:3000.

## Scripts

| Command                       | What it does                 |
| ----------------------------- | ---------------------------- |
| `bun dev`                     | Start the dev server         |
| `bun run build` / `bun start` | Production build / serve it  |
| `bun run check`               | Run every check that CI runs |
| `bun run lint`                | Check format, lint and types |
| `bun run format`              | Format every file            |
| `bun run test`                | Run the tests                |

## Git hooks

Lefthook formats, type-checks and runs commitlint on commit. It lints and runs fallow on push.
Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/).

## Routing

Each file in `app/routes/` is a route, and `app/routes/__root.tsx` is the shared layout. MDX text lives in `app/content/`. The build saves every page as HTML.

`/ai` and each `/llm/<name>` page set their date with `<LastUpdated date="…" />` in their MDX file. Change it when the content changes.

- `/` home
- `/project` and `/project/<name>` project case studies
- `/role/<name>` role case studies
- `/uses`, `/ai` and `/llm/<name>` (MDX)
- `/attributions`

## Deploy

`bun run deploy` builds the site and ships it to the `portfolio` Worker (`wrangler.jsonc`) at https://portfolio.fullchee.workers.dev.

https://fullchee.com still serves the last Next.js build from Vercel until its DNS moves to Cloudflare. `vercel.json` stops Vercel from building newer commits.

GitHub Actions (`.github/workflows/ci.yml`) checks and builds every push to `main` and every PR. It does not deploy.

## Tasks

Open work lives in `backlog/tasks/`. Run `bun run backlog browser` to see the board. Commands: [docs/agents/issue-tracker.md](docs/agents/issue-tracker.md).

## More docs

- [Dependencies](docs/dependencies.md): why each package is here.
- [Why TanStack Start and Cloudflare](docs/adr/0001-tanstack-start-on-cloudflare.md)
- [Why buttons and the menu come from groundwork](docs/adr/0002-shared-shapes-from-groundwork.md)
- [Previous portfolios](docs/previous-portfolios.md): the 2019 and 2020 sites.
