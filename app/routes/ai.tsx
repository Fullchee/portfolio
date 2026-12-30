import { createFileRoute } from "@tanstack/react-router";
import Content from "#app/content/ai.mdx";
import { pageHead } from "#lib/metadata";

export const Route = createFileRoute("/ai")({
  head: () =>
    pageHead({
      title: "LLM Tooling",
      description: "AI models and dev tools I use or dropped, and why",
      path: "/ai",
    }),
  component: () => <Content />,
});
