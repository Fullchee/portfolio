import { createFileRoute } from "@tanstack/react-router";
import { CaseStudyList } from "#components/caseStudy/CaseStudyList";
import { pageHead } from "#lib/metadata";

export const Route = createFileRoute("/work")({
  head: () =>
    pageHead({
      title: "Work",
      description: "Roles I've held as a developer",
      path: "/work",
    }),
  component: WorkPage,
});

function WorkPage() {
  return (
    <>
      <h1>Work</h1>
      <CaseStudyList />
    </>
  );
}
