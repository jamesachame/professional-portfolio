import Image from "next/image";
import { certificates } from "@/content/certificates";
import { clientProjects, demoProjects } from "@/content/projects";
import { clients, linkedinLabel, site } from "@/content/site";
import { capabilities, skillGroups } from "@/content/skills";
import { webWork } from "@/content/work";
import { ProjectCard } from "./ProjectCard";
import { WorkCarousel } from "./WorkCarousel";
import {
  ArrowRight,
  ButtonLink,
  EvidenceLegend,
  Section,
  TechBadge,
} from "./ui";

export function ProjectsSection() {
  return (
    <Section
      id="projects"
      eyebrow="Selected projects"
      title="Systems that run real operations"
      action={
        <ButtonLink href="/#contact" variant="secondary">
          Discuss a project <ArrowRight />
        </ButtonLink>
      }
      intro={
        <p>
          Two delivered client systems, followed by demo designs that show where
          I&apos;m taking the same patterns with LLMs. Each card says which kind
          it is.
        </p>
      }
    >
      <div className="space-y-8">
        {clientProjects.map((p) => (
          <ProjectCard key={p.slug} project={p} featured />
        ))}
      </div>

      <div id="my-projects" className="mt-24 border-t border-line pt-14">
        <h3 className="font-display text-4xl sm:text-5xl">
          Demo system designs
        </h3>
        <p className="mt-3 max-w-2xl text-muted">
          Independent designs, not client deployments. They haven&apos;t been
          built or measured yet, and each case study says so.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {demoProjects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </div>
    </Section>
  );
}

export function WebsitesSection() {
  return (
    <Section
      id="websites"
      tone="ink"
      eyebrow="Websites & landing pages"
      title="Live sites for local businesses"
      intro={
        <p>
          Websites and landing pages I built for my own clients, plus
          conversion-focused landing pages from my work as a landing page
          developer at a marketing agency. Every page is hand-coded, and
          most of my client sites run on GoHighLevel with lead forms tied
          into the CRM.
        </p>
      }
    >
      <WorkCarousel items={webWork} />
    </Section>
  );
}

export function CapabilitiesSection() {
  return (
    <Section
      id="capabilities"
      tone="green"
      className="z-10"
      eyebrow="What I build"
      title="Capabilities"
      intro={
        <p>
          Grouped by the kind of problem they solve. Each item shows whether
          I&apos;ve used it in delivered work or only in demos and learning.
        </p>
      }
    >
      <div className="mb-8">
        <EvidenceLegend />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        {capabilities.map((c, i) => (
          <article key={c.title} className="tone-paper bg-paper p-7">
            <p className="font-mono text-xs text-accent">
              No. {String(i + 1).padStart(2, "0")}
            </p>
            <h3 className="font-display mt-2 text-3xl sm:text-4xl">
              {c.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {c.summary}
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {c.items.map((i) => (
                <li key={i.name}>
                  <TechBadge {...i} />
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      {/* Ticket-tab edge hanging into the next section */}
      <div
        aria-hidden="true"
        className="tab-edge absolute inset-x-0 top-full"
      />
    </Section>
  );
}

export function SkillsSection() {
  return (
    <Section id="skills" eyebrow="Technical skills" title="Tools, by evidence">
      <div className="grid gap-10 md:grid-cols-[2fr_1fr]">
        {skillGroups.map((g) => (
          <div key={g.title}>
            <h3 className="font-mono text-xs font-bold tracking-[0.2em] text-accent uppercase">
              {g.title}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {g.items.map((name) => (
                <li key={name}>
                  <TechBadge name={name} evidence={g.evidence} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function CertificatesSection() {
  return (
    <Section
      id="certificates"
      tone="green"
      eyebrow="Always learning"
      title="Certifications"
      intro={
        <p>
          I keep training alongside client work. Learning how ads and agencies
          run helps me build better systems for the teams behind them.
        </p>
      }
    >
      <ul className="grid gap-6 md:grid-cols-2">
        {certificates.map((c) => (
          <li key={c.slug} className="tone-paper bg-paper p-5 sm:p-7">
            <a
              href={c.image.src}
              target="_blank"
              rel="noopener noreferrer"
              className="block border border-line-strong"
            >
              <Image
                src={c.image.src}
                alt={c.image.alt}
                width={c.image.width}
                height={c.image.height}
                sizes="(min-width: 768px) 480px, 85vw"
                className="h-auto w-full"
              />
              <span className="sr-only"> (opens full size in a new tab)</span>
            </a>
            <p className="mt-6 font-mono text-xs font-bold tracking-[0.15em] text-accent uppercase">
              {c.kind} · {c.date}
            </p>
            <h3 className="font-display mt-2 text-3xl sm:text-4xl">
              {c.title}
            </h3>
            <p className="mt-2 font-mono text-xs text-subtle">{c.issuer}</p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {c.summary}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

const PLACEHOLDER = "Not provided yet";

export function AboutSection() {
  const facts: {
    label: string;
    value: string;
    lines?: string[];
    href?: string;
  }[] = [
    { label: "Name", value: site.name },
    {
      label: "Role",
      value: site.currentRole || PLACEHOLDER,
      lines: site.currentRole ? site.currentRole.split(" · ") : undefined,
    },
    { label: "Location", value: site.location || PLACEHOLDER },
    { label: "Time zone", value: site.timezone || PLACEHOLDER },
    { label: "Client work", value: `${clients.landscapersGrowth.name} (2026)` },
    { label: "Email", value: site.email, href: `mailto:${site.email}` },
    {
      label: "GitHub",
      value: site.github.replace("https://", ""),
      href: site.github,
    },
    ...(site.linkedin
      ? [{ label: "LinkedIn", value: linkedinLabel, href: site.linkedin }]
      : []),
  ];

  return (
    <Section
      id="about"
      tone="ink"
      className="overflow-hidden"
      eyebrow="About"
      title={`Hi, I'm ${site.shortName}.`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-6 -z-0 flex flex-col items-center gap-2 overflow-hidden"
      >
        <span className="ghost-text text-[11rem] sm:text-[16rem]">
          Automate · Integrate · Ship
        </span>
        <span className="ghost-text -translate-x-40 text-[11rem] sm:text-[16rem]">
          Connect · Test · Repeat
        </span>
      </div>
      <div className="relative grid gap-12 lg:grid-cols-[3fr_2fr]">
        <div className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
          <p>
            I work where AI, automation, and software development meet. I build
            practical systems that connect business applications, cut repetitive
            work, and make day-to-day operations run more smoothly.
          </p>
          <p>
            Most of my recent work is for a lead-generation agency: a browser
            dialer and an appointment tracker that sit on top of GoHighLevel,
            Twilio, Make.com, and Supabase. That work taught me that the hard
            part is rarely the happy path. It&apos;s the dropped webhook, the
            two people clicking at once, and the CRM record that changed while
            you weren&apos;t looking.
          </p>
          <p>
            I care about more than getting a demo to work. I want systems that
            are understandable, testable, and reliable, and I&apos;m now
            applying that to LLM features such as extraction, retrieval, and
            tool-using agents.
          </p>
        </div>

        <dl className="divide-y divide-line self-start border border-line-strong bg-ink/60">
          {facts.map((f) => (
            <div
              key={f.label}
              className="grid gap-1 px-5 py-3.5 sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:items-baseline sm:gap-4"
            >
              <dt className="font-mono text-xs font-bold tracking-[0.15em] text-accent uppercase">
                {f.label}
              </dt>
              <dd
                className={
                  f.value === PLACEHOLDER
                    ? "text-sm text-subtle italic"
                    : "text-sm break-words text-fg"
                }
              >
                {f.lines ? (
                  <ul className="space-y-1">
                    {f.lines.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                ) : f.href ? (
                  <a
                    href={f.href}
                    {...(f.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="underline decoration-line-strong underline-offset-4 hover:text-accent"
                  >
                    {f.value}
                  </a>
                ) : (
                  f.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}

const approach = [
  {
    title: "Understand the business process",
    detail: "Who does what today, how often, and what a mistake costs.",
  },
  {
    title: "Identify bottlenecks and requirements",
    detail:
      'Turn them into written goals and hard rules, such as "never create records in the CRM".',
  },
  {
    title: "Design the system and data flow",
    detail:
      "Decide where truth lives, what triggers each step, and what happens when a step fails.",
  },
  {
    title: "Build integrations and AI components",
    detail:
      "Use AI only where it beats a rule, and give it a narrow, checkable job.",
  },
  {
    title: "Add validation, permissions, and failure handling",
    detail: "Secrets, retries, idempotency, fallbacks, and approval gates.",
  },
  {
    title: "Test normal and edge cases",
    detail: "Duplicates, retries, time zones, and two people acting at once.",
  },
  {
    title: "Deploy, monitor, and improve",
    detail: "Audit tools and small, reviewable changes once it's in use.",
  },
];

export function ApproachSection() {
  return (
    <Section
      id="approach"
      eyebrow="Engineering approach"
      title="How I build"
      intro={
        <p>
          AI should make a workflow more useful, not harder to understand,
          control, or maintain.
        </p>
      }
    >
      <div className="grid gap-12 lg:grid-cols-[3fr_2fr]">
        <ol className="divide-y divide-line border-y border-line">
          {approach.map((s, i) => (
            <li key={s.title} className="flex gap-6 py-5">
              <span className="font-display w-12 shrink-0 text-5xl text-gold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="font-bold">{s.title}</p>
                <p className="mt-1 text-sm text-muted">{s.detail}</p>
              </div>
            </li>
          ))}
        </ol>

        <aside className="tone-green speckle self-start p-7 sm:p-8">
          <h3 className="font-display text-4xl">
            Working with AI coding agents
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            I build with Claude Code, using a plan-first workflow based on Matt
            Pocock&apos;s skills:
          </p>
          <ol className="mt-4 space-y-3 text-sm">
            <li>
              <span className="font-bold text-fg">Spec first.</span>{" "}
              <span className="text-muted">
                A written plan sets the goal, hard constraints, data model, and
                API surface.
              </span>
            </li>
            <li>
              <span className="font-bold text-fg">Small vertical slices.</span>{" "}
              <span className="text-muted">
                Each change goes end to end, so it can be checked in the running
                app.
              </span>
            </li>
            <li>
              <span className="font-bold text-fg">
                Reviewed before it ships.
              </span>{" "}
              <span className="text-muted">
                I read and approve every change, and its commit message says
                what behaviour changed.
              </span>
            </li>
          </ol>
          <p className="mt-5 border-t border-line pt-4 text-xs leading-relaxed text-subtle">
            Example: the power dialer shipped in 87 small commits from a single
            written plan.
          </p>
        </aside>
      </div>
    </Section>
  );
}
