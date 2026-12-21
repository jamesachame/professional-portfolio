import Link from "next/link";
import { clientProjects, demoProjects } from "@/content/projects";
import { webWork } from "@/content/work";
import { ArrowRight, Container, Eyebrow } from "./ui";

const shortcuts = [
  {
    href: "/#projects",
    label: "Client projects",
    detail: "Automation systems running in a client's daily operations",
    count: clientProjects.length,
    unit: "systems",
  },
  {
    href: "/#websites",
    label: "Websites & landing pages",
    detail: "Live sites and conversion pages for local businesses",
    count: webWork.length,
    unit: "pages",
  },
  {
    href: "/#my-projects",
    label: "My projects",
    detail: "Independent AI system designs I'm building on my own",
    count: demoProjects.length,
    unit: "designs",
  },
];

/** Jump links to each kind of work, so visitors can skip straight to what they came for. */
export function ProjectShortcuts() {
  return (
    <nav aria-labelledby="shortcuts-heading" className="border-b border-line py-12 sm:py-14">
      <Container>
        <Eyebrow>
          <span id="shortcuts-heading">Jump to my work</span>
        </Eyebrow>
        <ul className="mt-6 grid gap-3 md:grid-cols-3 md:gap-4">
          {shortcuts.map((s, i) => (
            <li key={s.href}>
              <Link
                href={s.href}
                className="group flex h-full flex-col justify-between gap-4 border border-line-strong p-5 transition-colors duration-150 hover:border-accent hover:bg-surface focus-visible:border-accent"
              >
                <div>
                  <p className="font-mono text-xs text-subtle">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <p className="font-display mt-2 text-3xl">{s.label}</p>
                  <p className="mt-2 hidden text-sm text-muted text-pretty sm:block">{s.detail}</p>
                </div>
                <p className="flex items-center justify-between font-mono text-xs text-muted">
                  <span>
                    {s.count} {s.unit}
                  </span>
                  <span className="inline-flex items-center gap-2 text-accent">
                    View
                    <ArrowRight className="transition-transform duration-150 group-hover:translate-x-1" />
                  </span>
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </nav>
  );
}
