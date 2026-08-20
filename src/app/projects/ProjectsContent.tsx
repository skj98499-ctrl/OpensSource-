"use client";

import { useEffect, useMemo, useState } from "react";

import {
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";

import ProjectGrid from "@/components/project/ProjectGrid";

import FilterPanel, {
  type SortOption,
} from "@/components/project/FilterPanel";

import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import { ProjectsPageSkeleton } from "@/components/ui/Loading";

import { projects } from "@/data/projects";

const difficulties = [
  "All",
  "Beginner",
  "Intermediate",
  "Advanced",
];

const PROJECTS_PER_PAGE = 10;

export default function ProjectsContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [searchQuery, setSearchQuery] =
    useState("");

  const [selectedDomain, setSelectedDomain] =
    useState("All");

  const [selectedTechnologies, setSelectedTechnologies] =
    useState<string[]>([]);

  const [selectedDifficulty, setSelectedDifficulty] =
    useState("All");

  const [beginnerOnly, setBeginnerOnly] =
    useState(false);

  const [sortOption, setSortOption] =
    useState<SortOption>("relevance");

  const [visibleCount, setVisibleCount] =
    useState(PROJECTS_PER_PAGE);

  const [filtersInitialized, setFiltersInitialized] =
    useState(false);

  /* ========================================
     READ FILTERS FROM URL
  ======================================== */

  useEffect(() => {
    const search =
      searchParams.get("search") ?? "";

    const domain =
      searchParams.get("domain") ?? "All";

    const technologies =
      searchParams.getAll("technology");

    const difficulty =
      searchParams.get("difficulty") ?? "All";

    const beginner =
      searchParams.get("beginner") === "true";

    const sort =
      searchParams.get("sort");

    setSearchQuery(search);

    setSelectedDomain(domain);

    setSelectedTechnologies(
      technologies
    );

    setSelectedDifficulty(
      difficulties.includes(difficulty)
        ? difficulty
        : "All"
    );

    setBeginnerOnly(beginner);

    if (
      sort === "stars-desc" ||
      sort === "stars-asc" ||
      sort === "date-desc" ||
      sort === "relevance"
    ) {
      setSortOption(sort);
    } else {
      setSortOption("relevance");
    }

    setVisibleCount(
      PROJECTS_PER_PAGE
    );

    setFiltersInitialized(true);
  }, [searchParams]);

  /* ========================================
     UPDATE URL
  ======================================== */

  const updateURL = ({
    search,
    domain,
    technologies,
    difficulty,
    beginner,
    sort,
  }: {
    search?: string;
    domain?: string;
    technologies?: string[];
    difficulty?: string;
    beginner?: boolean;
    sort?: SortOption;
  }) => {
    const params =
      new URLSearchParams(
        searchParams.toString()
      );

    /* Search */

    if (search !== undefined) {
      if (search.trim()) {
        params.set(
          "search",
          search.trim()
        );
      } else {
        params.delete("search");
      }
    }

    /* Domain */

    if (domain !== undefined) {
      if (
        domain &&
        domain !== "All"
      ) {
        params.set(
          "domain",
          domain
        );
      } else {
        params.delete("domain");
      }
    }

    /* Technologies */

    if (technologies !== undefined) {
      params.delete("technology");

      technologies.forEach(
        (technology) => {
          params.append(
            "technology",
            technology
          );
        }
      );
    }

    /* Difficulty */

    if (difficulty !== undefined) {
      if (
        difficulty &&
        difficulty !== "All"
      ) {
        params.set(
          "difficulty",
          difficulty
        );
      } else {
        params.delete(
          "difficulty"
        );
      }
    }

    /* Beginner */

    if (beginner !== undefined) {
      if (beginner) {
        params.set(
          "beginner",
          "true"
        );
      } else {
        params.delete(
          "beginner"
        );
      }
    }

    /* Sort */

    if (sort !== undefined) {
      if (sort !== "relevance") {
        params.set(
          "sort",
          sort
        );
      } else {
        params.delete("sort");
      }
    }

    const queryString =
      params.toString();

    router.push(
      queryString
        ? `${pathname}?${queryString}`
        : pathname,
      {
        scroll: false,
      }
    );
  };

  /* ========================================
     SEARCH DEBOUNCE
  ======================================== */

  useEffect(() => {
    if (!filtersInitialized) {
      return;
    }

    const currentSearch =
      searchParams.get("search") ?? "";

    if (
      currentSearch ===
      searchQuery.trim()
    ) {
      return;
    }

    const timeout =
      setTimeout(() => {
        updateURL({
          search: searchQuery,
        });
      }, 500);

    return () => {
      clearTimeout(timeout);
    };
  }, [
    searchQuery,
    filtersInitialized,
  ]);

  /* ========================================
     DOMAINS
  ======================================== */

  const domains = useMemo(() => {
    return [
      "All",
      ...new Set(
        projects.map(
          (project) =>
            project.domain
        )
      ),
    ];
  }, []);

  /* ========================================
     TECHNOLOGIES
  ======================================== */

  const technologies = useMemo(() => {
    return Array.from(
      new Set(
        projects.flatMap(
          (project) =>
            project.technologies
        )
      )
    ).sort();
  }, []);

  /* ========================================
     FILTER PROJECTS
  ======================================== */

  const filteredProjects =
    useMemo(() => {
      const query =
        searchQuery
          .toLowerCase()
          .trim();

      return projects.filter(
        (project) => {
          const matchesSearch =
            !query ||
            project.name
              .toLowerCase()
              .includes(query) ||
            project.description
              .toLowerCase()
              .includes(query) ||
            project.domain
              .toLowerCase()
              .includes(query) ||
            project.technologies.some(
              (technology) =>
                technology
                  .toLowerCase()
                  .includes(query)
            );

          const matchesDomain =
            selectedDomain === "All" ||
            project.domain ===
              selectedDomain;

          const matchesTechnology =
            selectedTechnologies.length ===
              0 ||
            selectedTechnologies.some(
              (technology) =>
                project.technologies.includes(
                  technology
                )
            );

          const matchesDifficulty =
            selectedDifficulty ===
              "All" ||
            project.difficulty ===
              selectedDifficulty;

          const matchesBeginner =
            !beginnerOnly ||
            project.beginnerFriendly;

          return (
            matchesSearch &&
            matchesDomain &&
            matchesTechnology &&
            matchesDifficulty &&
            matchesBeginner
          );
        }
      );
    }, [
      searchQuery,
      selectedDomain,
      selectedTechnologies,
      selectedDifficulty,
      beginnerOnly,
    ]);

  /* ========================================
     SORT
  ======================================== */

  const sortedProjects =
    useMemo(() => {
      if (sortOption === "relevance") {
        return filteredProjects;
      }

      return [...filteredProjects].sort((a, b) => {
        if (sortOption === "stars-desc") {
          return b.stars - a.stars;
        }

        if (sortOption === "stars-asc") {
          return a.stars - b.stars;
        }

        return (
          new Date(b.dateAdded).getTime() -
          new Date(a.dateAdded).getTime()
        );
      });
    }, [
      filteredProjects,
      sortOption,
    ]);

  /* ========================================
     VISIBLE PROJECTS
  ======================================== */

  const visibleProjects =
    sortedProjects.slice(
      0,
      visibleCount
    );

  /* ========================================
     HANDLERS
  ======================================== */

  const handleSearchChange = (
    value: string
  ) => {
    setSearchQuery(value);

    setVisibleCount(
      PROJECTS_PER_PAGE
    );
  };

  const handleDomainChange = (
    value: string
  ) => {
    setSelectedDomain(value);

    setVisibleCount(
      PROJECTS_PER_PAGE
    );

    updateURL({
      domain: value,
    });
  };

  const handleTechnologyChange = (
    technology: string
  ) => {
    const nextTechnologies =
      selectedTechnologies.includes(
        technology
      )
        ? selectedTechnologies.filter(
            (item) =>
              item !== technology
          )
        : [
            ...selectedTechnologies,
            technology,
          ];

    setSelectedTechnologies(
      nextTechnologies
    );

    setVisibleCount(
      PROJECTS_PER_PAGE
    );

    updateURL({
      technologies:
        nextTechnologies,
    });
  };

  const handleDifficultyChange = (
    value: string
  ) => {
    setSelectedDifficulty(value);

    setVisibleCount(
      PROJECTS_PER_PAGE
    );

    updateURL({
      difficulty: value,
    });
  };

  const handleBeginnerChange = (
    checked: boolean
  ) => {
    setBeginnerOnly(checked);

    setVisibleCount(
      PROJECTS_PER_PAGE
    );

    updateURL({
      beginner: checked,
    });
  };

  const handleSortChange = (
    value: SortOption
  ) => {
    setSortOption(value);

    setVisibleCount(
      PROJECTS_PER_PAGE
    );

    updateURL({
      sort: value,
    });
  };

  const removeTechnology = (
    technology: string
  ) => {
    const nextTechnologies =
      selectedTechnologies.filter(
        (item) =>
          item !== technology
      );

    setSelectedTechnologies(
      nextTechnologies
    );

    setVisibleCount(
      PROJECTS_PER_PAGE
    );

    updateURL({
      technologies:
        nextTechnologies,
    });
  };

  const clearFilters = () => {
    setSearchQuery("");

    setSelectedDomain("All");

    setSelectedTechnologies([]);

    setSelectedDifficulty("All");

    setBeginnerOnly(false);

    setSortOption("relevance");

    setVisibleCount(
      PROJECTS_PER_PAGE
    );

    router.push(pathname, {
      scroll: false,
    });
  };

  const loadMore = () => {
    setVisibleCount(
      (current) =>
        current +
        PROJECTS_PER_PAGE
    );
  };

  /* ========================================
     STATES
  ======================================== */

  const hasMoreProjects =
    visibleCount <
    sortedProjects.length;

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedDomain !== "All" ||
    selectedTechnologies.length >
      0 ||
    selectedDifficulty !==
      "All" ||
    beginnerOnly ||
    sortOption !==
      "relevance";

  /* ========================================
     INITIAL LOADING
  ======================================== */

  if (!filtersInitialized) {
    return (
      <main className="min-h-screen bg-gray-50 dark:bg-gray-950">
        <ProjectsPageSkeleton />
      </main>
    );
  }

  /* ========================================
     PAGE
  ======================================== */

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 transition-colors duration-200 dark:bg-gray-950 dark:text-gray-100">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12">

        {/* HEADER */}

        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
            Open Source
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Explore Projects
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-600 dark:text-gray-300 sm:text-base">
            Discover open-source projects
            across different domains,
            technologies, and difficulty
            levels.
          </p>
        </div>

        {/* ========================================
            STICKY FILTER PANEL
        ======================================== */}

        <div
          className="
            sticky
            top-0
            z-30
            -mx-4
            mt-8
            bg-gray-50/95
            px-4
            py-3
            backdrop-blur-md

            dark:bg-gray-950/95

            sm:-mx-6
            sm:px-6
          "
        >
          <div
            className="
              rounded-2xl
              border
              border-gray-200
              bg-white
              p-3
              shadow-sm

              dark:border-gray-800
              dark:bg-gray-900
            "
          >
            <FilterPanel
              searchQuery={searchQuery}
              selectedDomain={
                selectedDomain
              }
              selectedTechnologies={
                selectedTechnologies
              }
              selectedDifficulty={
                selectedDifficulty
              }
              beginnerOnly={
                beginnerOnly
              }
              sortOption={sortOption}
              domains={domains}
              technologies={
                technologies
              }
              onSearchChange={
                handleSearchChange
              }
              onDomainChange={
                handleDomainChange
              }
              onTechnologyChange={
                handleTechnologyChange
              }
              onDifficultyChange={
                handleDifficultyChange
              }
              onBeginnerChange={
                handleBeginnerChange
              }
              onSortChange={
                handleSortChange
              }
              onRemoveTechnology={
                removeTechnology
              }
              onClearFilters={
                clearFilters
              }
              hasActiveFilters={
                hasActiveFilters
              }
            />

            {/* ========================================
                ACTIVE FILTER CHIPS
            ======================================== */}

            {hasActiveFilters && (
              <div
                className="
                  mt-3
                  flex
                  flex-wrap
                  items-center
                  gap-2
                  border-t
                  border-gray-100
                  pt-3

                  dark:border-gray-800
                "
              >
                <span
                  className="
                    mr-1
                    text-xs
                    font-semibold
                    text-gray-500

                    dark:text-gray-400
                  "
                >
                  Active:
                </span>

                {/* DOMAIN */}

                {selectedDomain !==
                  "All" && (
                  <button
                    type="button"
                    onClick={() =>
                      handleDomainChange(
                        "All"
                      )
                    }
                    aria-label={`Remove domain filter ${selectedDomain}`}
                    className="
                      inline-flex
                      items-center
                      gap-1.5
                      rounded-full
                      bg-gray-100
                      px-3
                      py-1.5
                      text-xs
                      font-medium
                      text-gray-700
                      transition-colors
                      hover:bg-gray-200
                      focus:outline-none
                      focus:ring-2
                      focus:ring-gray-900

                      dark:bg-gray-800
                      dark:text-gray-200
                      dark:hover:bg-gray-700
                      dark:focus:ring-white
                    "
                  >
                    Domain:{" "}
                    {selectedDomain}

                    <span
                      aria-hidden="true"
                      className="text-sm leading-none"
                    >
                      ×
                    </span>
                  </button>
                )}

                {/* TECHNOLOGIES */}

                {selectedTechnologies.map(
                  (technology) => (
                    <button
                      key={technology}
                      type="button"
                      onClick={() =>
                        removeTechnology(
                          technology
                        )
                      }
                      aria-label={`Remove technology filter ${technology}`}
                      className="
                        inline-flex
                        items-center
                        gap-1.5
                        rounded-full
                        bg-blue-50
                        px-3
                        py-1.5
                        text-xs
                        font-medium
                        text-blue-700
                        transition-colors
                        hover:bg-blue-100
                        focus:outline-none
                        focus:ring-2
                        focus:ring-blue-600

                        dark:bg-blue-950/60
                        dark:text-blue-300
                        dark:hover:bg-blue-950
                        dark:focus:ring-blue-400
                      "
                    >
                      Tech:{" "}
                      {technology}

                      <span
                        aria-hidden="true"
                        className="text-sm leading-none"
                      >
                        ×
                      </span>
                    </button>
                  )
                )}

                {/* DIFFICULTY */}

                {selectedDifficulty !==
                  "All" && (
                  <button
                    type="button"
                    onClick={() =>
                      handleDifficultyChange(
                        "All"
                      )
                    }
                    aria-label={`Remove difficulty filter ${selectedDifficulty}`}
                    className="
                      inline-flex
                      items-center
                      gap-1.5
                      rounded-full
                      bg-purple-50
                      px-3
                      py-1.5
                      text-xs
                      font-medium
                      text-purple-700
                      transition-colors
                      hover:bg-purple-100
                      focus:outline-none
                      focus:ring-2
                      focus:ring-purple-600

                      dark:bg-purple-950/60
                      dark:text-purple-300
                      dark:hover:bg-purple-950
                      dark:focus:ring-purple-400
                    "
                  >
                    Difficulty:{" "}
                    {selectedDifficulty}

                    <span
                      aria-hidden="true"
                      className="text-sm leading-none"
                    >
                      ×
                    </span>
                  </button>
                )}

                {/* BEGINNER */}

                {beginnerOnly && (
                  <button
                    type="button"
                    onClick={() =>
                      handleBeginnerChange(
                        false
                      )
                    }
                    aria-label="Remove beginner friendly filter"
                    className="
                      inline-flex
                      items-center
                      gap-1.5
                      rounded-full
                      bg-green-50
                      px-3
                      py-1.5
                      text-xs
                      font-medium
                      text-green-700
                      transition-colors
                      hover:bg-green-100
                      focus:outline-none
                      focus:ring-2
                      focus:ring-green-600

                      dark:bg-green-950/60
                      dark:text-green-300
                      dark:hover:bg-green-950
                      dark:focus:ring-green-400
                    "
                  >
                    Beginner Friendly

                    <span
                      aria-hidden="true"
                      className="text-sm leading-none"
                    >
                      ×
                    </span>
                  </button>
                )}

                {/* SORT */}

                {sortOption !==
                  "relevance" && (
                  <button
                    type="button"
                    onClick={() =>
                      handleSortChange(
                        "relevance"
                      )
                    }
                    aria-label="Remove sorting filter"
                    className="
                      inline-flex
                      items-center
                      gap-1.5
                      rounded-full
                      bg-orange-50
                      px-3
                      py-1.5
                      text-xs
                      font-medium
                      text-orange-700
                      transition-colors
                      hover:bg-orange-100
                      focus:outline-none
                      focus:ring-2
                      focus:ring-orange-600

                      dark:bg-orange-950/60
                      dark:text-orange-300
                      dark:hover:bg-orange-950
                      dark:focus:ring-orange-400
                    "
                  >
                    Sort:{" "}
                    {sortOption === "stars-desc"
                      ? "Most Stars"
                      : sortOption === "stars-asc"
                        ? "Least Stars"
                        : "Recently Added"}

                    <span
                      aria-hidden="true"
                      className="text-sm leading-none"
                    >
                      ×
                    </span>
                  </button>
                )}

                {/* CLEAR ALL */}

                <button
                  type="button"
                  onClick={clearFilters}
                  className="
                    ml-auto
                    rounded-full
                    px-3
                    py-1.5
                    text-xs
                    font-semibold
                    text-gray-500
                    transition-colors
                    hover:bg-gray-100
                    hover:text-gray-900
                    focus:outline-none
                    focus:ring-2
                    focus:ring-gray-900

                    dark:text-gray-400
                    dark:hover:bg-gray-800
                    dark:hover:text-white
                    dark:focus:ring-white
                  "
                >
                  Clear all
                </button>
              </div>
            )}
          </div>
        </div>

        {/* ========================================
            RESULT COUNT
        ======================================== */}

        <div className="mt-6">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            <span className="font-semibold text-gray-900 dark:text-white">
              {sortedProjects.length}
            </span>{" "}
            {sortedProjects.length ===
            1
              ? "project"
              : "projects"}
          </p>
        </div>

        {/* ========================================
            PROJECTS
        ======================================== */}

        {visibleProjects.length > 0 ? (
          <>
            <div className="mt-5">
              <ProjectGrid projects={visibleProjects} />
            </div>

            {hasMoreProjects && (
              <div className="mt-10 flex justify-center">
                <Button
                  onClick={loadMore}
                  className="hover:-translate-y-0.5"
                >
                  Load More
                </Button>
              </div>
            )}
          </>
        ) : (
          <EmptyState
            className="mt-8"
            icon="🔍"
            title="No projects found"
            description="We couldn't find any projects matching your current search and filters."
            action={{
              label: "Clear Filters",
              onClick: clearFilters,
            }}
          />
        )}
      </section>
    </main>
  );
}