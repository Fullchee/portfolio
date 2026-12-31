import { pageHead } from "#lib/metadata";
import { roles, type Role } from "#lib/roles";

export const getCaseStudy = (slug: string): Role => {
  const role = roles.find((candidate) => candidate.slug === slug);

  if (!role) throw new Error(`Unknown role: ${slug}`);

  return role;
};

/** The app/routes/role/<slug>.tsx files mirror this; caseStudy.test.ts checks it. */
export const caseStudyUrl = ({ slug }: Role) => `/role/${slug}`;

/** What a Case study route's `head` returns. */
export const caseStudyHead = (role: Role) =>
  pageHead({
    title: role.title,
    description: role.description,
    path: caseStudyUrl(role),
    image: role.ogImage ?? role.image,
  });
