import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { ProjectPreview } from "@/components/ProjectPreview";
import {
  ArrowRight,
  ButtonLink,
  Container,
  KindLabel,
  Tag,
} from "@/components/ui";
import { getProject, projects, type Point } from "@/content/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return { title: project.title, description: project.problemLine };
}

const sections = [
  ["overview", "Overview"],
  ["problem", "The business problem"],
  ["solution", "The solution"],
  ["journey", "User journey"],
  ["architecture", "System architecture"],
  ["workflow", "Workflow"],
  ["implementation", "Technical implementation"],
  ["reliability", "Reliability and safety"],
  ["testing", "Testing and results"],
  ["links", "Demo and source code"],
] as const;

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const idx = projects.indexOf(project);
  const next = projects[(idx + 1) % projects.length];
  const isDemo = project.kind === "demo";

  return (
    <article>
      <header className="tone-ink speckle">
        <Container className="py-14 sm:py-20">
          <Link
            href="/#projects"
            className="font-mono text-sm text-muted underline-offset-4 hover:text-fg hover:underline"
          >
            ← All projects
          </Link>
          <div className="mt-8 grid gap-10 lg:grid-cols-[3fr_2fr] lg:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <KindLabel kind={project.kind} />
                <span className="font-mono text-xs text-subtle">
                  {project.status}
                </span>
              </div>
              <h1 className="font-display mt-5 text-6xl text-balance sm:text-7xl">
                {project.title}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-muted text-pretty">
                {project.solutionLine}
              </p>
              <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm">
                {project.client && <Meta label="Client">{project.client}</Meta>}
                {project.timeframe && (
                  <Meta label="When">{project.timeframe}</Meta>
                )}
              </dl>
              <ul
                className="mt-6 flex flex-wrap gap-1.5"
                aria-label="Technologies"
              >
                {project.tags.map((t) => (
                  <li key={t}>
                    <Tag>{t}</Tag>
                  </li>
                ))}
              </ul>
            </div>
            <ProjectPreview project={project} priority />
          </div>

          {isDemo && (
            <p
              role="note"
              className="mt-10 border border-dashed border-warn px-4 py-3 text-sm text-warn"
            >
              This is an independent demo design, not a client deployment. It
              hasn&apos;t been built or deployed yet, so this page describes the
              intended design and reports no results.
            </p>
          )}
        </Container>
      </header>

      <Container className="grid gap-12 py-14 lg:grid-cols-[200px_1fr] lg:py-20">
        <nav aria-label="Case study sections" className="hidden lg:block">
          <ol className="sticky top-28 space-y-2 text-sm">
            {sections.map(([id, label], i) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="flex gap-2 text-subtle hover:text-accent"
                >
                  <span className="font-mono text-xs leading-5">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="min-w-0 max-w-3xl space-y-16">
          <Block n={1} id="overview" title="Overview">
            <p>{project.overview}</p>
            {project.gallery && (
              <div className="space-y-6 pt-4">
                {project.gallery.map((shot) => (
                  <figure key={shot.src + shot.caption}>
                    <a
                      href={shot.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block overflow-hidden border border-line-strong transition-shadow hover:shadow-[6px_6px_0_var(--color-gold)]"
                    >
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        width={shot.width}
                        height={shot.height}
                        sizes="(min-width: 1024px) 768px, 100vw"
                        className="h-auto w-full"
                      />
                      <span className="sr-only">
                        {" "}
                        (open full-size image in a new tab)
                      </span>
                    </a>
                    {shot.caption && (
                      <figcaption className="mt-2 text-sm text-subtle">
                        {shot.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            )}
          </Block>

          <Block n={2} id="problem" title="The business problem">
            {project.problem.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Block>

          <Block n={3} id="solution" title="The solution">
            {project.solution.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Block>

          <Block n={4} id="journey" title="User journey">
            <div className="grid gap-5 sm:grid-cols-2">
              {project.journey.map((j) => (
                <div
                  key={j.actor}
                  className="border border-line-strong bg-surface p-5"
                >
                  <h4 className="font-mono text-xs font-bold tracking-[0.15em] text-accent uppercase">
                    {j.actor}
                  </h4>
                  <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm marker:text-subtle">
                    {j.steps.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </Block>

          <Block n={5} id="architecture" title="System architecture">
            <ArchitectureDiagram architecture={project.architecture} />
          </Block>

          <Block n={6} id="workflow" title="Workflow">
            <ol className="relative space-y-5 border-l border-line pl-6">
              {project.workflow.map((s, i) => (
                <li key={s.title} className="relative">
                  <span className="absolute top-0.5 -left-[35px] flex size-[22px] items-center justify-center border border-line-strong bg-bg font-mono text-[10px] text-accent">
                    {i + 1}
                  </span>
                  <p className="font-bold text-fg">{s.title}</p>
                  <p className="mt-1 text-sm">{s.detail}</p>
                </li>
              ))}
            </ol>
          </Block>

          <Block n={7} id="implementation" title="Technical implementation">
            <PointList points={project.implementation} />
          </Block>

          <Block n={8} id="reliability" title="Reliability and safety">
            <PointList points={project.reliability} />
          </Block>

          <Block n={9} id="testing" title="Testing and results">
            <h4 className="font-bold text-fg">How it was checked</h4>
            <ul className="list-disc space-y-1.5 pl-5 marker:text-subtle">
              {project.testing.approach.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
            <h4 className="pt-2 font-bold text-fg">Measured results</h4>
            {project.testing.results.length ? (
              <ul className="space-y-3">
                {project.testing.results.map((r) => (
                  <li
                    key={r.metric}
                    className="border border-line-strong bg-surface p-4"
                  >
                    <p className="text-fg">{r.metric}</p>
                    <p className="mt-1 text-sm">Measured: {r.howMeasured}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="border border-dashed border-line-strong p-4 text-sm">
                No measured results are reported for this project yet. Numbers
                will only appear here once they&apos;ve been measured, with an
                explanation of how.
              </p>
            )}
            <h4 className="pt-2 font-bold text-fg">Known limitations</h4>
            <ul className="list-disc space-y-1.5 pl-5 marker:text-subtle">
              {project.testing.limitations.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </Block>

          <Block n={10} id="links" title="Demo and source code">
            {project.links.demo || project.links.github ? (
              <div className="flex flex-wrap gap-3">
                {project.links.demo && (
                  <a
                    href={project.links.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-accent px-4 py-2 text-sm text-accent-ink"
                  >
                    Live demo
                  </a>
                )}
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="border border-line-strong px-4 py-2 text-sm text-fg"
                  >
                    Source on GitHub
                  </a>
                )}
              </div>
            ) : (
              <p>
                {project.linkNote ??
                  "No public demo or source code yet. Links will appear here once they exist."}
              </p>
            )}
            {project.process && (
              <div className="tone-green speckle mt-6 p-6">
                <h4 className="font-mono text-xs font-bold tracking-[0.15em] text-accent uppercase">
                  How it was built
                </h4>
                <p className="mt-2 text-sm">{project.process}</p>
              </div>
            )}
          </Block>
        </div>
      </Container>

      <Container className="pb-20">
        <div className="tone-ink speckle flex flex-col gap-4 p-7 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-xs font-bold tracking-[0.15em] text-accent uppercase">
              Next project
            </p>
            <Link
              href={`/projects/${next.slug}`}
              className="font-display mt-2 inline-flex items-center gap-2 text-4xl hover:text-accent"
            >
              {next.title} <ArrowRight />
            </Link>
          </div>
          <ButtonLink href="/#contact" variant="secondary">
            Discuss a similar system
          </ButtonLink>
        </div>
      </Container>
    </article>
  );
}

function Meta({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="font-mono text-xs font-bold tracking-[0.15em] text-accent uppercase">
        {label}
      </dt>
      <dd className="text-fg">{children}</dd>
    </div>
  );
}

function Block({
  n,
  id,
  title,
  children,
}: {
  n: number;
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-24">
      <h2
        id={`${id}-h`}
        className="font-display flex items-baseline gap-3 text-5xl"
      >
        <span className="font-mono text-sm font-bold text-accent">
          {String(n).padStart(2, "0")}
        </span>
        {title}
      </h2>
      <div className="mt-5 space-y-4 leading-relaxed text-muted">
        {children}
      </div>
    </section>
  );
}

function PointList({ points }: { points: Point[] }) {
  return (
    <dl className="grid gap-4 sm:grid-cols-2">
      {points.map((p) => (
        <div key={p.title} className="border border-line-strong bg-surface p-5">
          <dt className="font-bold text-fg">{p.title}</dt>
          <dd className="mt-1.5 text-sm">{p.detail}</dd>
        </div>
      ))}
    </dl>
  );
}
