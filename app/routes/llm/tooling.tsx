import { createFileRoute } from "@tanstack/react-router";
import Content from "#app/content/llm-tooling.mdx";
import { pageHead } from "#lib/metadata";

export const Route = createFileRoute("/llm/tooling")({
  head: () =>
    pageHead({
      title: "LLM Tooling",
      description: "AI models and dev tools I use or dropped, and why",
      path: "/llm/tooling",
    }),
  component: () => <Content />,
});
