import { useSearchParams } from "react-router-dom";
import { ProjectCard } from "@/components/ProjectCard";
import { PageLayout } from "@/components/PageLayout";
import { projects, projectCategories } from "@/data/projects";
import { cn } from "@/lib/utils";

export const Projects = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedCategory = searchParams.get("category") ?? "all";
  const active = projectCategories.some(
    (category) => category.id === requestedCategory
  )
    ? requestedCategory
    : "all";

  const filtered =
    active === "all"
      ? projects
      : projects.filter((project) => project.category === active);

  const countOf = (id) =>
    id === "all"
      ? projects.length
      : projects.filter((project) => project.category === id).length;

  return (
    <PageLayout>
      <div className="container max-w-5xl">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">
          My <span className="text-primary">Projects</span>
        </h1>
        <p className="text-muted-foreground mb-8">
          A showcase of frontend, backend, and AI-assisted (vibecoded) projects
          I&apos;ve built.
        </p>

        <div className="border-t border-dashed border-border mb-8" />

        <div className="flex flex-wrap gap-2 mb-10">
          {projectCategories.map((category) => (
            <button
              key={category.id}
              aria-pressed={active === category.id}
              onClick={() =>
                setSearchParams(
                  category.id === "all" ? {} : { category: category.id }
                )
              }
              className={cn(
                "px-4 py-1.5 rounded-full text-sm font-medium border transition-colors duration-300",
                active === category.id
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-foreground/80 border-border hover:text-primary"
              )}
            >
              {category.label}{" "}
              <span className="opacity-60">({countOf(category.id)})</span>
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="text-muted-foreground text-center py-16">
            No projects in this category yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        )}
      </div>
    </PageLayout>
  );
};
