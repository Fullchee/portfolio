import { buttonVariants } from "groundwork/ui";
import { Icon } from "#components/common/icons";
import { SkillList } from "#components/skill/SkillList";
import type { SkillId } from "#lib/skills";

interface Props {
  demoUrl?: string | undefined;
  skills?: SkillId[] | undefined;
  githubProject?: string | undefined;
}

const ProjectLinks = ({ demoUrl, githubProject }: Omit<Props, "skills">) => {
  if (demoUrl === undefined && githubProject === undefined) return null;

  return (
    <div className="flex flex-row items-center gap-4 pt-4">
      {demoUrl === undefined ? null : (
        <a
          href={demoUrl}
          className={buttonVariants({ className: "no-link-underline no-underline" })}
        >
          Launch
          <Icon icon="launch" />
        </a>
      )}
      {githubProject === undefined ? null : (
        <a
          href={`https://www.github.com/Fullchee/${githubProject}`}
          className={buttonVariants({
            variant: "outline",
            className: "no-link-underline no-underline",
          })}
        >
          GitHub
          <Icon icon="github" />
        </a>
      )}
    </div>
  );
};

const ProjectSkills = ({ skills }: { skills: SkillId[] }) => {
  if (skills.length === 0) return null;

  return (
    <div>
      <h2>Made with</h2>
      <SkillList skills={skills} />
    </div>
  );
};

export const ProjectOverview = ({ skills = [], githubProject, demoUrl }: Props) => {
  if (demoUrl === undefined && githubProject === undefined && skills.length === 0) return null;

  return (
    <div className="mb-8 grid max-w-2xl">
      <ProjectLinks demoUrl={demoUrl} githubProject={githubProject} />
      <ProjectSkills skills={skills} />
    </div>
  );
};
