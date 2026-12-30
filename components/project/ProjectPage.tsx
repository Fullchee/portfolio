import { Image } from "#components/common/Image";
import { CaseStudyList } from "#components/caseStudy/CaseStudyList";
import { ProjectOverview } from "#components/project/ProjectOverview";
import type { Project } from "#lib/projects";

interface Props {
  children: React.ReactNode;
  project: Project;
}

export const ProjectPage = ({ children, project }: Props) => {
  const { hero } = project;

  return (
    <>
      <h1>{project.title}</h1>
      <ProjectOverview
        demoUrl={project.demoUrl}
        githubProject={project.githubProject}
        skills={project.skills}
      />
      {hero ? (
        <Image src={hero.path} alt={hero.alt} width={hero.width} height={hero.height} isAboveFold />
      ) : null}
      {children}
      <h2 className="pt-12 pb-6">Other projects</h2>
      <CaseStudyList kind="project" skipSlug={project.slug} />
    </>
  );
};
