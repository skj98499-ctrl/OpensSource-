import Badge from "@/components/ui/Badge";
import { cn } from "@/lib/cn";

import type { Project } from "@/data/projects";

type DifficultyBadgeProps = {
  difficulty: Project["difficulty"];
  size?: "sm" | "md";
  className?: string;
};

const difficultyStyles: Record<
  Project["difficulty"],
  string
> = {
  Beginner: "bg-green-50 text-green-700 dark:bg-green-950/60 dark:text-green-400",
  Intermediate: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-200",
  Advanced: "bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-400",
};

export default function DifficultyBadge({
  difficulty,
  size = "md",
  className,
}: DifficultyBadgeProps) {
  return (
    <Badge
      variant="default"
      size={size}
      className={cn(
        "shrink-0 rounded-full",
        difficultyStyles[difficulty],
        size === "md" && "px-3 py-1 text-sm",
        className
      )}
    >
      {difficulty}
    </Badge>
  );
}
