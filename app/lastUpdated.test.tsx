import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, test, vi } from "vite-plus/test";
import { routeTree } from "#app/routeTree.gen";
import { LastUpdated } from "#components/LastUpdated";
import { caseStudyUrl } from "#lib/caseStudy";
import { roles } from "#lib/roles";

// Vitest blanks a stylesheet's URL, and React warns about an empty href.
vi.mock("#styles/globals.css?url", () => ({ default: "/globals.css" }));

const routerAt = (url: string) =>
  createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [url] }),
    isServer: true,
  });

const llmUrls = Object.keys(routerAt("/").routesByPath).filter((url) => url.startsWith("/llm/"));

const renderMain = async (url: string) => {
  const router = routerAt(url);
  await router.load();
  const html = renderToString(<RouterProvider router={router} />);

  return html.slice(html.indexOf("<main>"), html.indexOf("</main>"));
};

test.each(["/ai", ...llmUrls])("%s shows its Last updated date", async (url) => {
  expect(await renderMain(url)).toMatch(
    /Last updated <time dateTime="\d{4}-\d{2}-\d{2}">[A-Z][a-z]+ \d{1,2}, \d{4}<\/time>/,
  );
});

// Markdown reads an empty nested "-" as an underline that makes its parent item a heading.
test.each(["/ai", ...llmUrls])("%s has no heading inside a list item", async (url) => {
  expect(await renderMain(url)).not.toMatch(/<li>\s*<h\d/);
});

test.each(roles.map((role) => caseStudyUrl(role)))(
  "the Case study %s shows no date",
  async (url) => {
    const main = await renderMain(url);

    expect(main).toContain("<h1>");
    expect(main).not.toMatch(/Last updated|<time/);
  },
);

describe("LastUpdated", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  test.each(["America/Los_Angeles", "UTC", "Pacific/Kiritimati"])(
    "names the same day in %s",
    (timeZone) => {
      vi.stubEnv("TZ", timeZone);

      expect(renderToString(<LastUpdated date="2026-11-14" />)).toContain(
        '<time dateTime="2026-11-14">November 14, 2026</time>',
      );
    },
  );
});
