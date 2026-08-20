import BookmarkButton from "@/components/project/BookmarkButton";
import DifficultyBadge from "@/components/project/DifficultyBadge";
import TechnologyTags from "@/components/project/TechnologyTags";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card, { CardDivider, CardFooter } from "@/components/ui/Card";

import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
};

const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <Card hover>
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
            {project.domain}
          </p>

          <h2 className="mt-2 min-h-[3.5rem] text-xl font-bold leading-7 text-gray-900 dark:text-white">
            {project.name}
          </h2>
        </div>

        <DifficultyBadge difficulty={project.difficulty} />
      </div>

      <p className="mt-4 min-h-[4.5rem] text-sm leading-6 text-gray-600 dark:text-gray-300">
        {project.description}
      </p>

      <TechnologyTags
        technologies={project.technologies}
        className="mt-5"
      />

      <div className="mt-5 flex min-h-[1.75rem] flex-wrap gap-2">
        {project.beginnerFriendly && (
          <Badge variant="success">Beginner Friendly</Badge>
        )}

        {project.goodFirstIssue && (
          <Badge variant="info">Good First Issue</Badge>
        )}
      </div>

      <CardFooter>
        <CardDivider>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
              ★ {project.stars.toLocaleString()}
            </span>

            <span className="text-xs text-gray-500 dark:text-gray-400">
              Added{" "}
              {new Date(project.dateAdded).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </span>
          </div>
        </CardDivider>

        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <Button
            href={`/projects/${project.id}`}
            fullWidth
            className="flex-1 text-center"
          >
            View Project
          </Button>

          <BookmarkButton projectId={project.id} />
        </div>
      </CardFooter>
    </Card>
  );
};

export default ProjectCard;
