import { pageHead, type SiteImage } from "#lib/metadata";
import { projects, type Project } from "#lib/projects";
import { roles, type Role } from "#lib/roles";

export interface CaseStudyFields {
  slug: string;
  title: string;
  description: string;
  image: SiteImage;
  ogImage?: SiteImage;
}

export type CaseStudy = Project | Role;

export type CaseStudyKind = CaseStudy["kind"];

type CaseStudyOf<K extends CaseStudyKind> = Extract<CaseStudy, { kind: K }>;

export const caseStudies: CaseStudy[] = [...roles, ...projects];

export const caseStudiesOf = <K extends CaseStudyKind>(kind: K) =>
  caseStudies.filter((caseStudy): caseStudy is CaseStudyOf<K> => caseStudy.kind === kind);

export const getCaseStudy = <K extends CaseStudyKind>(kind: K, slug: string): CaseStudyOf<K> => {
  const caseStudy = caseStudiesOf(kind).find((candidate) => candidate.slug === slug);

  if (!caseStudy) throw new Error(`Unknown ${kind}: ${slug}`);

  return caseStudy;
};

/** The app/routes/<kind>/<slug>.tsx files mirror this; caseStudy.test.ts checks it. */
export const caseStudyUrl = ({ kind, slug }: CaseStudy) => `/${kind}/${slug}`;

const socialImage = (caseStudy: CaseStudy) =>
  caseStudy.ogImage ??
  (caseStudy.kind === "project" ? caseStudy.hero : undefined) ??
  caseStudy.image;

/** What a Case study route's `head` returns. */
export const caseStudyHead = (caseStudy: CaseStudy) =>
  pageHead({
    title: caseStudy.title,
    description: caseStudy.description,
    path: caseStudyUrl(caseStudy),
    image: socialImage(caseStudy),
  });
