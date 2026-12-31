import { createFileRoute } from "@tanstack/react-router";
import { caseStudyUrl } from "#lib/caseStudy";
import { siteBaseUrl } from "#lib/metadata";
import { roles } from "#lib/roles";

const staticPaths = ["/", "/work", "/ai", "/llm/code-review", "/uses", "/attributions"];

const sitemap = () => {
  const paths = [...staticPaths, ...roles.map((role) => caseStudyUrl(role))];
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
