import { createFileRoute } from "@tanstack/react-router";
import { calculateSejour } from "#components/common/utilities";
import { CaseStudySection } from "#components/caseStudy/CaseStudySection";
import { RolePage } from "#components/role/RolePage";
import { caseStudyHead, getCaseStudy } from "#lib/caseStudy";

const role = getCaseStudy("role", "forma");

export const Route = createFileRoute("/role/forma")({
  head: () => caseStudyHead(role),
  // Runs at build time, so the visitor's browser shows the same number as the HTML.
  loader: () => calculateSejour(new Date("2021-03-01")),
  component: FormaPage,
});

function FormaPage() {
  const years = Route.useLoaderData();

  return (
    <RolePage role={role}>
      <p>
        Full-stack React, Django and SQL developer at Forma.ai for {years} years (since March 2021).
      </p>

      <CaseStudySection
        image={{
          src: "/assets/images/projects/forma/react.png",
          width: 320,
          height: 226,
          alt: "React logo",
          onRight: false,
        }}
      >
        <p>
          <strong>Building Dashboards</strong>
        </p>
        <p>
          I build modern incentive compensation dashboards and core components to help sales people
          understand how they're getting paid.
        </p>
        <p>
          On the frontend, I use TypeScript and JavaScript with React. Some libraries that I've used
          are
        </p>
        <ul>
          <li>
            <a href="https://react-select.com">React Select</a>
          </li>
          <li>
            <a href="https://recharts.org/">Recharts</a>
          </li>
          <li>
            <a href="https://redux.js.org/">Redux</a>
          </li>
        </ul>

        <p>To test the frontend, we use Jest and React Testing Library</p>

        <p>For styling, we use SASS</p>

        <p>I also started an article club and heavily contributed to TIL channels</p>
      </CaseStudySection>

      <CaseStudySection
        image={{
          src: "/assets/images/projects/forma/storybook.png",
          width: 256,
          height: 256,
          alt: "Storybook logo",
          onRight: false,
        }}
      >
        <p>
          <strong>Taking ownership of our Storybook instance</strong>
        </p>
        <p>
          Our team was growing really quickly and we needed a way to communicate and document our
          components. I took initiative to update Storybook and add our components.
        </p>
        <p>
          We also wanted a way to work more closely with the design team. So I integrated Figma
          iframes into Storybook.
        </p>
      </CaseStudySection>

      <CaseStudySection
        image={{
          src: "/assets/images/projects/ibm/eslint.svg",
          width: 240,
          height: 120,
          alt: "ESLint logo",
          onRight: false,
        }}
      >
        <p>
          <strong>ESLint</strong>
        </p>
        <p>
          Spearheaded the push to update ESLint to support more modern features to make the
          developer experience nicer (eg: support for optional chaining)
        </p>
      </CaseStudySection>
    </RolePage>
  );
}
