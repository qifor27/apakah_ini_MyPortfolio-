/* eslint-disable react/prop-types */
import { ArrowRight, Pin } from "lucide-react";
import { Link } from "react-router-dom";
import { categoryStyles } from "@/data/projects";
import { cn } from "@/lib/utils";

export const ProjectCard = ({ project }) => {
  return (
    <Link
      to={`/projects/${project.slug}`}
      className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover border border-border flex flex-col text-left"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {project.featured && (
          <span className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 text-xs font-semibold rounded-md bg-primary text-primary-foreground">
            <Pin size={12} /> Featured
          </span>
        )}

        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 text-white font-medium">
          View Project <ArrowRight size={16} />
        </div>
      </div>

      <div className="p-6 flex flex-col flex-1">
        <span
          className={cn(
            "w-fit px-2 py-0.5 mb-3 text-xs font-medium capitalize border rounded-full",
            categoryStyles[project.category]
          )}
        >
          {project.category}
        </span>

        <h3 className="text-xl font-semibold mb-1">{project.title}</h3>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {project.summary}
        </p>

        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
};
