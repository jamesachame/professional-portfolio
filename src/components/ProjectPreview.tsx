import Image from "next/image";
import type { Project } from "@/content/projects";
import { cx } from "./ui";

/**
 * Shows the real screenshot when project.image is set. Otherwise shows a clearly
 * labelled placeholder: a schematic built from the project's own workflow steps,
 * so it is never mistaken for a product screenshot.
 */
export function ProjectPreview({
  project,
  className,
  priority,
}: {
  project: Project;
  className?: string;
  priority?: boolean;
}) {
  if (project.image) {
    return (
      <div
        className={cx(
          "overflow-hidden border border-line-strong bg-ink",
          className,
        )}
      >
        <Image
          src={project.image.src}
          alt={project.image.alt}
          width={project.image.width}
          height={project.image.height}
          sizes="(min-width: 1024px) 560px, 100vw"
          priority={priority}
          className="h-auto w-full"
        />
      </div>
    );
  }

  const steps = project.workflow.slice(0, 5);
  return (
    <figure
      className={cx(
        "tone-ink speckle relative overflow-hidden border border-dashed border-line-strong",
        className,
      )}
      aria-label={`Screenshot placeholder for ${project.title}`}
    >
      <div
        className="flex items-center gap-1.5 border-b border-line px-3 py-2"
        aria-hidden="true"
      >
        <span className="size-2 rounded-full bg-line-strong" />
        <span className="size-2 rounded-full bg-line-strong" />
        <span className="size-2 rounded-full bg-line-strong" />
      </div>
      <ol className="space-y-2 p-4 sm:p-5" aria-hidden="true">
        {steps.map((s, i) => (
          <li key={s.title} className="flex items-center gap-3">
            <span className="flex size-6 shrink-0 items-center justify-center border border-line font-mono text-[10px] text-accent">
              {i + 1}
            </span>
            <span className="h-7 flex-1 truncate border border-line bg-surface-2 px-2.5 font-mono text-xs leading-7 text-muted">
              {s.title}
            </span>
          </li>
        ))}
      </ol>
      <figcaption className="border-t border-line px-4 py-2 font-mono text-[11px] text-subtle">
        Workflow schematic · screenshot placeholder
      </figcaption>
    </figure>
  );
}
