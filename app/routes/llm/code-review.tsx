import { createFileRoute } from "@tanstack/react-router";
import Content from "#app/content/llm-code-review.mdx";
import { pageHead } from "#lib/metadata";

export const Route = createFileRoute("/llm/code-review")({
  head: () =>
    pageHead({
      title: "LLM code review",
      description: "Tools for reviewing AI-written plans, diagrams and UI",
      path: "/llm/code-review",
    }),
  component: () => <Content />,
});
