import { createFileRoute } from "@tanstack/react-router";
import { caseStudies, caseStudyUrl } from "#lib/caseStudy";
import { siteBaseUrl } from "#lib/metadata";

const staticPaths = ["/", "/project", "/llm/tooling", "/llm/code-review", "/uses", "/attributions"];

const sitemap = () => {
  const paths = [...staticPaths, ...caseStudies.map((caseStudy) => caseStudyUrl(caseStudy))];
  const urls = paths.map((path) => `<url>\n<loc>${siteBaseUrl}${path}</loc>\n</url>`);

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`;
};

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => new Response(sitemap(), { headers: { "Content-Type": "application/xml" } }),
    },
  },
});
