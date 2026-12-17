import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Calendar, ExternalLink, Github, User } from "lucide-react";
import { DetailSection } from "@/components/DetailSection";
import { PageLayout } from "@/components/PageLayout";
import { VibecodedAnalysis } from "@/components/VibecodedAnalysis";
import { categoryStyles, getProjectBySlug } from "@/data/projects";
import { cn } from "@/lib/utils";
import { NotFound } from "./NotFound";

const methodStyles = {
  GET: "text-sky-500",
  POST: "text-emerald-500",
  PUT: "text-amber-500",
  PATCH: "text-amber-500",
  DELETE: "text-red-500",
};

export const ProjectDetail = () => {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  if (!project) return <NotFound />;

  return (
    <PageLayout>
      <article className="container max-w-4xl">
        <Link
          to={`/projects?category=${project.category}`}
          className="inline-flex items-center gap-2 text-sm text-foreground/80 hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft size={16} /> Back to Projects
        </Link>

        <span
          className={cn(
            "inline-block px-2 py-0.5 mb-3 text-xs font-medium capitalize border rounded-full",
            categoryStyles[project.category]
          )}
        >
          {project.category}
        </span>
        <h1 className="text-3xl md:text-4xl font-bold mb-3">{project.title}</h1>
        <p className="text-muted-foreground mb-6">{project.summary}</p>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm mb-8">
          {project.year && (
            <span className="flex items-center gap-2 text-muted-foreground">
              <Calendar size={16} /> {project.year}
            </span>
          )}
          {project.role && (
            <span className="flex items-center gap-2 text-muted-foreground">
              <User size={16} /> {project.role}
            </span>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <Github size={16} /> Source Code
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="cosmic-button flex items-center gap-2 text-sm"
            >
              Live Demo <ExternalLink size={14} />
            </a>
          )}
        </div>

        <img
          src={project.image}
          alt={project.title}
          className="w-full rounded-lg border border-border mb-8"
        />

        <div className="flex flex-wrap gap-2 mb-12">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground"
            >
              {tag}
            </span>
          ))}
        </div>

        {project.overview && (
          <DetailSection title="Overview">
            <p className="text-muted-foreground leading-relaxed">
              {project.overview}
            </p>
          </DetailSection>
        )}

        {project.features?.length > 0 && (
          <DetailSection title="Key Features">
            <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </DetailSection>
        )}

        {project.endpoints?.length > 0 && (
          <DetailSection title="API Endpoints">
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-border rounded-lg">
                <tbody>
                  {project.endpoints.map((endpoint) => (
                    <tr
                      key={endpoint.method + endpoint.path}
                      className="border-b border-border last:border-0"
                    >
                      <td
                        className={cn(
                          "p-3 font-mono font-bold w-20",
                          methodStyles[endpoint.method]
                        )}
                      >
                        {endpoint.method}
                      </td>
                      <td className="p-3 font-mono">{endpoint.path}</td>
                      <td className="p-3 text-muted-foreground">
                        {endpoint.description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </DetailSection>
        )}

        {project.category === "vibecoded" && (
          <VibecodedAnalysis project={project} />
        )}

        {project.challenges?.length > 0 && (
          <DetailSection title="Challenges & Solutions">
            <div className="space-y-4">
              {project.challenges.map((challenge) => (
                <div
                  key={challenge.problem}
                  className="bg-card border border-border rounded-lg p-5"
                >
                  <p className="font-medium mb-2">⚠️ {challenge.problem}</p>
                  <p className="text-sm text-muted-foreground">
                    ✅ {challenge.solution}
                  </p>
                </div>
              ))}
            </div>
          </DetailSection>
        )}
      </article>
    </PageLayout>
  );
};
