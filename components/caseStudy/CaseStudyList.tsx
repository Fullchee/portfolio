import { Image } from "#components/common/Image";
import { Link } from "@tanstack/react-router";
import { caseStudyUrl } from "#lib/caseStudy";
import { roles, type Role } from "#lib/roles";

const CaseStudyCard = ({ role }: { role: Role }) => {
  const { path, alt, width, height } = role.image;

  return (
    <Link
      to={caseStudyUrl(role)}
      className="group transform bg-card no-underline shadow-md duration-300 hover:text-current hover:shadow-xl focus:text-current focus:shadow-xl motion-safe:hover:scale-105 motion-safe:focus:scale-105 dark:ring-1 dark:ring-white/10"
    >
      <Image src={path} alt={alt} width={width} height={height} />
      <div className="px-8 pb-8 lg:px-12">
        <h3 className="pt-4 text-xl font-bold">{role.title}</h3>
        <p className="py-4">{role.description}</p>
        <p className="underline group-hover:text-link-hover">Read case study</p>
      </div>
    </Link>
  );
};

export const CaseStudyList = ({ skipSlug }: { skipSlug?: string }) => {
  const displayed = roles.filter(({ slug }) => slug !== skipSlug);

  return (
    <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
      {displayed.map((role) => (
        <CaseStudyCard key={role.slug} role={role} />
      ))}
    </div>
  );
};
