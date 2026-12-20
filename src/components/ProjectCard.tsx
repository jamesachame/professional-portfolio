import Link from "next/link";
import type { Project } from "@/content/projects";
import { ProjectPreview } from "./ProjectPreview";
import { ArrowRight, KindLabel, Tag, cx } from "./ui";

export function ProjectCard({
  project,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  const titleId = `card-${project.slug}`;
  return (
    <article
      aria-labelledby={titleId}
      className={cx(
        "group relative flex flex-col overflow-hidden border border-line-strong bg-surface transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[6px_6px_0_var(--color-gold)]",
        featured ? "lg:grid lg:grid-cols-2 lg:gap-0" : "",
      )}
    >
      <div
        className={cx(
          "p-4 sm:p-5",
          featured ? "lg:order-2 lg:flex lg:items-center lg:p-8" : "",
        )}
      >
        <ProjectPreview project={project} className="w-full" />
      </div>

      <div
        className={cx(
          "flex flex-1 flex-col px-5 pb-6 sm:px-6",
          featured ? "lg:order-1 lg:justify-center lg:p-10" : "",
        )}
      >
        <div className="flex flex-wrap items-center gap-2">
          <KindLabel kind={project.kind} />
          {project.client && (
            <span className="font-mono text-xs text-subtle">
              for {project.client}
            </span>
          )}
        </div>

        <h3
          id={titleId}
          className={cx(
            "font-display mt-5",
            featured ? "text-5xl sm:text-6xl" : "text-4xl",
          )}
        >
          {project.title}
        </h3>

        <dl className="mt-4 space-y-3 text-sm leading-relaxed">
          <div>
            <dt className="font-mono text-[11px] font-bold tracking-[0.2em] text-accent uppercase">
              Problem
            </dt>
            <dd className="mt-1 text-muted">{project.problemLine}</dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] font-bold tracking-[0.2em] text-accent uppercase">
              Solution
            </dt>
            <dd className="mt-1 text-fg">{project.solutionLine}</dd>
          </div>
        </dl>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.tags.map((t) => (
            <li key={t}>
              <Tag>{t}</Tag>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 bg-accent px-4 py-2.5 font-mono text-accent-ink after:absolute after:inset-0 group-hover:bg-accent-strong"
          >
            View case study{" "}
            <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
            <span className="sr-only">: {project.title}</span>
          </Link>
          {project.links.demo && (
            <a
              href={project.links.demo}
              className="relative z-10 text-muted hover:text-fg"
              target="_blank"
              rel="noreferrer"
            >
              Live demo
            </a>
          )}
          {project.links.github && (
            <a
              href={project.links.github}
              className="relative z-10 text-muted hover:text-fg"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
