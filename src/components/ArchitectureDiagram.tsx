import type { Project } from "@/content/projects";

/**
 * Layered architecture diagram in plain HTML/CSS. Mobile: vertical stack with
 * down arrows. Desktop: two rows of three layers. Text stays real text, so it is
 * readable at any width and by screen readers.
 */
export function ArchitectureDiagram({
  architecture,
}: {
  architecture: Project["architecture"];
}) {
  return (
    <figure>
      <ol
        className="grid gap-3 md:grid-cols-3"
        aria-label="System layers, from user interface to external services"
      >
        {architecture.layers.map((layer, i) => (
          <li key={layer.label} className="relative">
            <div className="border border-line-strong bg-surface p-4 md:h-full">
              <p className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.15em] text-accent uppercase">
                <span className="flex size-5 items-center justify-center border border-line text-[10px] text-subtle">
                  {i + 1}
                </span>
                {layer.label}
              </p>
              <ul className="mt-3 space-y-1.5">
                {layer.nodes.map((n) => (
                  <li
                    key={n}
                    className="border border-line bg-bg px-2.5 py-1.5 text-sm text-fg"
                  >
                    {n}
                  </li>
                ))}
              </ul>
            </div>
            {i < architecture.layers.length - 1 && (
              <span
                aria-hidden="true"
                className="flex justify-center py-1 text-subtle md:hidden"
              >
                ↓
              </span>
            )}
          </li>
        ))}
      </ol>
      {architecture.note && (
        <figcaption className="mt-4 text-sm text-muted">
          {architecture.note}
        </figcaption>
      )}
    </figure>
  );
}
