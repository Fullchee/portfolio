# portfolio

[![Vercel deploy status](https://img.shields.io/github/deployments/Fullchee/portfolio/Production?label=vercel&logo=vercel)](https://fullchee.com)

Made with

- Next.js (App Router)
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

| Command                       | What it does                |
| ----------------------------- | --------------------------- |
| `bun dev`                     | Start the dev server        |
| `bun run build` / `bun start` | Production build / serve it |
| `bun lint`                    | Run oxlint                  |
| `bun format`                  | Run oxfmt                   |
| `bun typecheck`               | Run `tsc --noEmit`          |

## Git hooks

Lefthook runs on commit: oxlint and oxfmt, type check, a fallow audit and commitlint.
Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/).

## Routing

Routes live under `app/` (Next.js App Router) with server components by default. The shared layout is `app/layout.tsx`.

- `/` home
- `/project` and `/project/<name>` project case studies
- `/uses` (MDX)
- `/attributions`

## Deploy

The site is hosted on Vercel (`vercel.json`). Merging a PR into `main` deploys it (automatic).
GitHub Actions (`.github/workflows/ci.yml`) builds every push to `main` and every PR.

## Tasks

Open work lives in `backlog/tasks/`. Run `bun run backlog browser` to see the board. Commands: [docs/agents/issue-tracker.md](docs/agents/issue-tracker.md).

## More docs

- [Dependencies](docs/dependencies.md): why each package is here.
- [Previous portfolios](docs/previous-portfolios.md): the 2019 and 2020 sites.
