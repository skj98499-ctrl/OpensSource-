import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

const Hero = () => {
  return (
    <section
      className="
        mx-auto flex min-h-[calc(100vh-73px)] max-w-7xl
        flex-col items-center justify-center
        px-6 py-20 text-center
      "
    >
      <Badge
        variant="default"
        size="md"
        className="mb-6 border border-gray-200 px-4 py-2 text-sm dark:border-gray-800"
      >
        Open Source Project Explorer
      </Badge>

      <h1
        className="
          max-w-4xl text-4xl font-bold tracking-tight text-gray-900
          dark:text-white sm:text-5xl lg:text-6xl
        "
      >
        Discover Open Source Projects Worth Building
      </h1>

      <p
        className="
          mt-6 max-w-2xl text-lg leading-8 text-gray-600 dark:text-gray-300
        "
      >
        Explore open-source projects by domain, technology, and difficulty.
        Find projects that match your skills and discover opportunities to
        contribute.
      </p>

      <Button
        href="/projects"
        size="lg"
        className="mt-8 hover:-translate-y-0.5"
      >
        Explore Projects
      </Button>
    </section>
  );
};

export default Hero;
