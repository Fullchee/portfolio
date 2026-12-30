import { serveTunnelIntegration, withSentry } from "@sentry/cloudflare";
import handler, { createServerEntry } from "@tanstack/react-start/server-entry";
import { sentryDsn } from "#lib/sentry";

export default withSentry(
  () => ({
    dsn: sentryDsn,
    tracesSampleRate: 1,
    // Forwards browser events, so ad blockers can't drop them.
    integrations: [serveTunnelIntegration()],
  }),
  createServerEntry({ fetch: (request) => handler.fetch(request) }),
);
