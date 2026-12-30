import { logger } from "@sentry/cloudflare";
import { createFileRoute } from "@tanstack/react-router";

class SentryExampleAPIError extends Error {
  constructor(message: string | undefined) {
    super(message);
    this.name = "SentryExampleAPIError";
  }
}

/** A faulty API route to test Sentry's error monitoring. */
export const Route = createFileRoute("/api/sentry-example-api")({
  server: {
    handlers: {
      GET: () => {
        logger.info("Sentry example API called");
        throw new SentryExampleAPIError(
          "This error is raised on the backend called by the example page.",
        );
      },
    },
  },
});
