# Dependencies

- @tanstack/react-start, @tanstack/react-router
  - the framework, shared with the other apps ([ADR 0001](adr/0001-tanstack-start-on-cloudflare.md))
- @sentry/react, @sentry/cloudflare
  - error reports from the browser and the Worker

## Dev dependencies

- @cloudflare/vite-plugin, wrangler
  - build for and deploy to Cloudflare Workers
- @mdx-js/rollup
  - write pages like `/uses` in MDX
- @sentry/vite-plugin
  - uploads source maps on `bun run deploy`
- oxlint, oxfmt
  - lint and format
- backlog.md
  - task tracker CLI for `backlog/`
- lefthook, commitlint
  - git hooks and commit message checks
