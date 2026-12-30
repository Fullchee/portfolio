import { createFileRoute } from "@tanstack/react-router";
import Content from "#app/content/mdx-example.mdx";
import { pageHead } from "#lib/metadata";

export const Route = createFileRoute("/mdx-example")({
  head: () =>
    pageHead({
      title: "MDX example",
      description: "How to write a page in MDX",
      path: "/mdx-example",
    }),
  component: () => <Content />,
});
