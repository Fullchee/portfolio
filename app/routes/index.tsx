import { createFileRoute } from "@tanstack/react-router";
import { AboutMe } from "#components/homePage/aboutMe";
import { Intro } from "#components/homePage/intro";
import { Skills } from "#components/homePage/skills";
import { pageHead, siteBaseUrl } from "#lib/metadata";
import { CaseStudyList } from "#components/caseStudy/CaseStudyList";

const profileJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: "Fullchee Zhang",
    jobTitle: "Full-stack developer",
    worksFor: { "@type": "Organization", name: "Citylitics", url: "https://www.citylitics.com" },
    url: siteBaseUrl,
    image: `${siteBaseUrl}/professional-face.jpg`,
    sameAs: ["https://github.com/Fullchee", "https://www.linkedin.com/in/fullchee"],
  },
};

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: "Full-stack developer | Fullchee Zhang",
      documentTitle: "Full-stack developer | Fullchee Zhang",
      description:
        "Fullchee Zhang is a full-stack developer who makes teams faster with docs, tooling and teaching.",
      path: "/",
    }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        // oxlint-disable-next-line eslint-react/dom-no-dangerously-set-innerhtml -- JSON-LD needs raw script text; escaping "<" stops it closing the tag
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profileJsonLd).replaceAll("<", String.raw`\u003c`),
        }}
      />
      <Intro />
      <AboutMe />
      <Skills />
      <h2 className="pb-8 font-mono-display text-2xl tracking-wider">Experience</h2>
      <CaseStudyList kind="role" />
      <h2 className="py-8 font-mono-display text-2xl tracking-wider">Projects</h2>
      <CaseStudyList kind="project" />
    </>
  );
}
