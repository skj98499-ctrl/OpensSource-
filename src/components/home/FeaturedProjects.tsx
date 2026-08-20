import Link from "next/link";

import ProjectGrid from "@/components/project/ProjectGrid";
import { projects } from "@/data/projects";

const featuredProjects = [...projects]
  .sort((a, b) => b.stars - a.stars)
  .slice(0, 3);

const recentlyAddedProjects = [...projects]
  .sort(
    (a, b) =>
      new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime()
  )
  .slice(0, 3);

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
  linkLabel: string;
};

function SectionHeader({
  eyebrow,
  title,
  description,
  linkLabel,
}: SectionHeaderProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
          {eyebrow}
        </p>

        <h2 className="mt-1 text-2xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-3xl">
          {title}
        </h2>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-600 dark:text-gray-300 sm:text-base">
          {description}
        </p>
      </div>

      <Link
        href="/projects"
        className="
          w-fit text-sm font-semibold text-gray-700 transition-colors
          hover:text-gray-950 hover:underline
          focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2
          dark:text-gray-300 dark:hover:text-white
          dark:focus:ring-white dark:focus:ring-offset-gray-950
        "
      >
        {linkLabel}
      </Link>
    </div>
  );
}

const FeaturedProjects = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 transition-colors duration-200 sm:px-6 lg:py-16">
      <SectionHeader
        eyebrow="Community Favorites"
        title="Featured Projects"
        description="Explore some of the most popular projects in our collection, ranked by GitHub stars."
        linkLabel="View all projects →"
      />

      <div className="mt-8">
        <ProjectGrid projects={featuredProjects} />
      </div>

      <div className="mt-20">
        <SectionHeader
          eyebrow="Fresh Discoveries"
          title="Recently Added"
          description="Discover the newest projects added to our open-source collection."
          linkLabel="Explore all →"
        />

        <div className="mt-8">
          <ProjectGrid projects={recentlyAddedProjects} />
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
