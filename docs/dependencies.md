# Dependencies

- next
  - [the react docs](https://react.dev/learn/start-a-new-react-project) recommend a framework and Next can do all the things (but I just need a static site)
- @next/mdx
  - write pages like `/uses` in MDX
- @vercel/analytics, @vercel/speed-insights
  - traffic and performance metrics on Vercel

## Dev dependencies

- sharp
  - convert large images to smaller web friendly images of varying dimensions
  - Cloudinary images are still allowed in `next.config.mjs`
  - [Used for production builds](https://nextjs.org/docs/messages/sharp-missing-in-production)
- oxlint, oxfmt
  - lint and format
- backlog.md
  - task tracker CLI for `backlog/`
- lefthook, commitlint
  - git hooks and commit message checks
