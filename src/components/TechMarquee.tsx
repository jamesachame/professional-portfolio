import { logoPaths } from "@/content/logos";
import { heroTech, type Tech } from "@/content/skills";
import { Container } from "./ui";

type LogoKey = keyof typeof logoPaths;
type Glyph = "phone" | "crm" | "webhook";

/** Which marks to show for each technology in `heroTech`. */
const marks: Record<string, (LogoKey | Glyph)[]> = {
  TypeScript: ["typescript"],
  "Next.js": ["nextjs"],
  "Supabase / PostgreSQL": ["supabase", "postgresql"],
  "GoHighLevel API": ["crm"],
  "Make.com": ["make"],
  "Twilio Voice": ["phone"],
  "REST APIs & Webhooks": ["webhook"],
  "Claude Code": ["claude"],
  "Claude API": ["claude"],
  n8n: ["n8n"],
};

const glyphs: Record<Glyph, React.ReactNode> = {
  phone: (
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
  ),
  crm: (
    <>
      <path d="M3 4h18l-7 8.5V19l-4 2v-8.5L3 4Z" />
    </>
  ),
  webhook: (
    <>
      <path d="M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2" />
      <path d="m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06" />
      <path d="m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8" />
    </>
  ),
};

function Mark({ k }: { k: LogoKey | Glyph }) {
  if (k in glyphs) {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="size-6 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {glyphs[k as Glyph]}
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-6 shrink-0"
      fill="currentColor"
    >
      <path d={logoPaths[k as LogoKey]} />
    </svg>
  );
}

function Item({ tech }: { tech: Tech }) {
  const demo = tech.evidence === "demo";
  return (
    <li className="flex items-center gap-3 text-muted transition-colors hover:text-fg">
      <span className="flex items-center gap-1.5">
        {(marks[tech.name] ?? ["webhook"]).map((k) => (
          <Mark key={k} k={k} />
        ))}
      </span>
      <span className="font-display text-2xl whitespace-nowrap">
        {tech.name}
      </span>
      {demo && (
        <span className="border border-dashed border-line-strong px-2 py-0.5 font-mono text-[0.65rem] tracking-wider text-subtle uppercase">
          Demo
        </span>
      )}
    </li>
  );
}

export function TechMarquee() {
  const demoNames = heroTech
    .filter((t) => t.evidence === "demo")
    .map((t) => t.name);

  return (
    <div className="relative border-t border-line py-9">
      <Container>
        <h2 className="rule-label justify-center font-mono text-xs font-bold tracking-[0.25em] text-accent uppercase">
          Tools I build with
        </h2>
      </Container>

      <div className="marquee group mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]">
        <div className="marquee-track flex w-max">
          <ul
            aria-label="Technologies"
            className="flex shrink-0 items-center gap-14 pr-14"
          >
            {heroTech.map((t) => (
              <Item key={t.name} tech={t} />
            ))}
          </ul>
          {/* Second copy so the loop is seamless; hidden from screen readers */}
          <ul
            aria-hidden="true"
            className="marquee-dup flex shrink-0 items-center gap-14 pr-14"
          >
            {heroTech.map((t) => (
              <Item key={t.name} tech={t} />
            ))}
          </ul>
        </div>
      </div>

      {demoNames.length > 0 && (
        <Container>
          <p className="mt-7 text-center font-mono text-xs text-subtle">
            {demoNames.join(" and ")} are used in demo designs or while
            learning; everything else in delivered client work.
          </p>
        </Container>
      )}
    </div>
  );
}
