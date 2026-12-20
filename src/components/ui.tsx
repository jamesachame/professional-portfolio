import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import type { Evidence } from "@/content/skills";
import type { ProjectKind } from "@/content/projects";
import { site } from "@/content/site";

export function cx(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function Container({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cx("mx-auto w-full max-w-6xl px-5 sm:px-8", className)}>
      {children}
    </div>
  );
}

export type Tone = "paper" | "ink" | "green";
export const toneClass: Record<Tone, string> = {
  paper: "",
  ink: "tone-ink speckle",
  green: "tone-green speckle",
};

export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  className,
  tone = "paper",
  action,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
  tone?: Tone;
  /** Optional button shown to the right of the heading on wide screens. */
  action?: ReactNode;
}) {
  const headingId = id ? `${id}-heading` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cx("relative py-20 sm:py-28", toneClass[tone], className)}
    >
      <Container>
        <header className="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            <h2
              id={headingId}
              className="font-display mt-4 text-5xl text-balance sm:text-7xl"
            >
              {title}
            </h2>
            {intro && (
              <div className="mt-5 text-base leading-relaxed text-muted text-pretty sm:text-lg">
                {intro}
              </div>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </header>
        <div className="mt-12 sm:mt-14">{children}</div>
      </Container>
    </section>
  );
}

export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cx(
        "font-mono text-xs font-bold tracking-[0.25em] text-accent uppercase",
        className,
      )}
    >
      {children}
    </p>
  );
}

const buttonBase =
  "inline-flex items-center justify-center gap-2 px-6 py-3.5 font-mono text-sm tracking-wide transition-colors duration-150";
const buttonVariants = {
  primary: "bg-accent text-accent-ink hover:bg-accent-strong",
  secondary: "border border-fg/70 text-fg hover:bg-fg hover:text-bg",
  ghost: "text-muted underline decoration-1 underline-offset-4 hover:text-fg",
} as const;

export function ButtonLink({
  variant = "primary",
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: keyof typeof buttonVariants }) {
  return (
    <Link
      {...props}
      className={cx(buttonBase, buttonVariants[variant], className)}
    />
  );
}

export function buttonClass(
  variant: keyof typeof buttonVariants = "primary",
  className?: string,
) {
  return cx(buttonBase, buttonVariants[variant], className);
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center border border-line-strong/70 px-2 py-0.5 font-mono text-[11px] text-muted">
      {children}
    </span>
  );
}

/** Technology badge that makes the evidence level visible: solid = shipped, dashed = demo/learning. */
export function TechBadge({
  name,
  evidence,
}: {
  name: string;
  evidence: Evidence;
}) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 px-3 py-1 font-mono text-xs",
        evidence === "shipped"
          ? "border border-line-strong bg-surface text-fg"
          : "border border-dashed border-line-strong text-muted",
      )}
    >
      <span
        aria-hidden="true"
        className={cx(
          "size-1.5 rotate-45",
          evidence === "shipped" ? "bg-ok" : "border border-subtle",
        )}
      />
      {name}
      {evidence === "demo" && (
        <span className="sr-only"> (used in demo designs or learning)</span>
      )}
    </span>
  );
}

export function EvidenceLegend() {
  return (
    <p className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-subtle">
      <span className="inline-flex items-center gap-1.5">
        <span aria-hidden="true" className="size-1.5 rotate-45 bg-ok" /> Used in
        delivered client work
      </span>
      <span className="inline-flex items-center gap-1.5">
        <span
          aria-hidden="true"
          className="size-1.5 rotate-45 border border-subtle"
        />{" "}
        Demo designs or learning
      </span>
    </p>
  );
}

/** Rubber-stamp style label. */
export function KindLabel({ kind }: { kind: ProjectKind }) {
  return kind === "client" ? (
    <span className="inline-flex items-center gap-1.5 border-2 border-ok px-2.5 py-0.5 font-mono text-[11px] font-bold tracking-[0.15em] text-ok uppercase">
      Client project
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 border-2 border-dashed border-warn px-2.5 py-0.5 font-mono text-[11px] font-bold tracking-[0.15em] text-warn uppercase">
      Independent demo project
    </span>
  );
}

/** Opens LinkedIn in a new tab; the main contact CTA. */
export function LinkedInButton({
  className,
  variant = "primary",
  children,
}: {
  className?: string;
  variant?: keyof typeof buttonVariants;
  children: ReactNode;
}) {
  return (
    <a
      href={site.linkedin}
      target="_blank"
      rel="noopener noreferrer"
      className={cx(buttonBase, buttonVariants[variant], className)}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="size-4"
      >
        <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
      </svg>
      {children}
      <span className="sr-only"> (opens LinkedIn in a new tab)</span>
    </a>
  );
}

export function ArrowRight({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      className={cx("size-4", className)}
    >
      <path
        d="M3 8h10m0 0L9 4m4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
