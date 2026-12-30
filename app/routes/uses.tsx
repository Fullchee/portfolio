import { createFileRoute } from "@tanstack/react-router";
import Content from "#app/content/uses.mdx";
import { pageHead } from "#lib/metadata";

export const Route = createFileRoute("/uses")({
  head: () => pageHead({ title: "Uses", description: "What I use", path: "/uses" }),
  component: () => <Content />,
});
