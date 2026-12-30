# The site runs on TanStack Start and Cloudflare

The site moved from Next.js on Vercel to TanStack Start on a Cloudflare Worker. The owner chose this on 2026-12-29, so that all of the owner's web apps share one framework, one build tool and one host.

Every page is still built ahead of time as HTML. Search engines, link previews and visitors without JavaScript get the full text. The Worker runs only for a missing page, the Sentry test route and the route that forwards browser errors to Sentry.

## Considered options

- **Stay on Next.js**: it suits a content site and needed no work. It stays the one app with its own framework, deploy setup and playbook.
- **TanStack Start on Vercel**: the domain and analytics stay in place, but the deploy setup still differs from the other apps.

## Consequences

- `components/common/Image.tsx` replaces `next/image`. Cloudinary resizes its own images. Files in `public/` are served as they are, so shrink them before you commit them.
- `styles/globals.css` holds the font faces and the Arial fallbacks that `next/font` generated.
- `public/_redirects` holds the redirects, and `public/_headers` keeps the `workers.dev` address out of search results.
- `@cloudflare/vite-plugin` stays on version 1, because version 2 does not read `wrangler.jsonc`. The owner's other apps use version 1 too.
