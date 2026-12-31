import { createFileRoute } from "@tanstack/react-router";
import { siteBaseUrl } from "#lib/metadata";
import { caseStudyUrl } from "#lib/caseStudy";
import { roles } from "#lib/roles";

const caseStudyLinks = roles
  .map((role) => `- [${role.title}](${siteBaseUrl}${caseStudyUrl(role)}): ${role.description}`)
  .join("\n");

/** Lists the site's pages for language models, per https://llmstxt.org/. */
const llmsText = () => `# Fullchee Zhang

> Full-stack developer at Citylitics who makes teams faster with docs, tooling and teaching.

## Experience

${caseStudyLinks}

## Writing

- [How I use AI](${siteBaseUrl}/ai): AI models and dev tools I use or dropped, and why
- [LLM code review](${siteBaseUrl}/llm/code-review): tools for reviewing AI-written plans, diagrams and UI

## Contact

- [Resume (PDF)](${siteBaseUrl}/assets/Fullchee-Resume.pdf)
- [GitHub](https://github.com/Fullchee)
- [LinkedIn](https://www.linkedin.com/in/fullchee)

## Optional

- [Uses](${siteBaseUrl}/uses): hardware and software I use
- [Attributions](${siteBaseUrl}/attributions): credits for images and icons
`;

export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: () =>
        new Response(llmsText(), { headers: { "Content-Type": "text/plain; charset=utf-8" } }),
    },
  },
});
