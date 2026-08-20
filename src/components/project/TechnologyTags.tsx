import Badge from "@/components/ui/Badge";
import { cn } from "@/lib/cn";

type TechnologyTagsProps = {
  technologies: string[];
  size?: "sm" | "md";
  className?: string;
};

export default function TechnologyTags({
  technologies,
  size = "sm",
  className,
}: TechnologyTagsProps) {
  return (
    <div
      className={cn(
        "flex min-h-[2.25rem] flex-wrap content-start gap-2",
        className
      )}
    >
      {technologies.map((technology) => (
        <Badge
          key={technology}
          variant="default"
          size={size}
          className={cn(
            "rounded-md",
            size === "md" && "px-3 py-1.5 text-sm"
          )}
        >
          {technology}
        </Badge>
      ))}
    </div>
  );
}
