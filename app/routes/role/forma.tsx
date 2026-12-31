import { createFileRoute } from "@tanstack/react-router";
import { CaseStudySection } from "#components/caseStudy/CaseStudySection";
import { RolePage } from "#components/role/RolePage";
import { caseStudyHead, getCaseStudy } from "#lib/caseStudy";

const role = getCaseStudy("role", "forma");

export const Route = createFileRoute("/role/forma")({
  head: () => caseStudyHead(role),
  component: FormaPage,
});

function FormaPage() {
  return (
    <RolePage role={role}>
      <p>I was a full-stack React, Django and SQL developer at Forma.ai from 2021 to 2025.</p>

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
          I built modern incentive compensation dashboards and core components to help sales people
          understand how they were getting paid.
        </p>
        <p>
          On the frontend, I used TypeScript and JavaScript with React. Some libraries that I used
          were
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

        <p>To test the frontend, we used Jest and React Testing Library</p>

        <p>For styling, we used SASS</p>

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
