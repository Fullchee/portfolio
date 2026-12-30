# Dependencies

- @tanstack/react-start, @tanstack/react-router
  - the framework, shared with the other apps ([ADR 0001](adr/0001-tanstack-start-on-cloudflare.md))
- @sentry/react, @sentry/cloudflare
  - error reports from the browser and the Worker
- groundwork
  - the buttons and the phone menu, shared with the other apps ([ADR 0002](adr/0002-shared-shapes-from-groundwork.md)). It needs @base-ui/react, class-variance-authority, clsx and tailwind-merge.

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
