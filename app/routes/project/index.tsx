import { createFileRoute } from "@tanstack/react-router";
import { CaseStudyList } from "#components/caseStudy/CaseStudyList";
import { pageHead } from "#lib/metadata";

export const Route = createFileRoute("/project/")({
  head: () =>
    pageHead({
      title: "Projects",
      description: "Projects I've been working on",
      path: "/project",
    }),
  component: ProjectIndexPage,
});

function ProjectIndexPage() {
  return (
    <>
      <h1>Projects</h1>
      <CaseStudyList kind="project" />
    </>
  );
}
