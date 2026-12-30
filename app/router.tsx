import { init, replayIntegration, tanstackRouterBrowserTracingIntegration } from "@sentry/react";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "#app/routeTree.gen";
import { sentryDsn } from "#lib/sentry";

export const getRouter = () => {
  const router = createRouter({ routeTree, scrollRestoration: true, defaultPreload: "intent" });

  if (!router.isServer) {
    init({
      dsn: sentryDsn,
      tunnel: true,
      integrations: [tanstackRouterBrowserTracingIntegration(router), replayIntegration()],
      tracesSampleRate: 1,
      replaysSessionSampleRate: 0.1,
      replaysOnErrorSampleRate: 1,
    });
  }

  return router;
};

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
