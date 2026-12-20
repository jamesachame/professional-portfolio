import Image from "next/image";
import { TechMarquee } from "./TechMarquee";
import { site } from "@/content/site";
import {
  ArrowRight,
  ButtonLink,
  Container,
  Eyebrow,
  LinkedInButton,
} from "./ui";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="tone-ink speckle relative overflow-hidden"
    >
      {/* Warm lamp-light glow behind the portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_78%_40%,rgb(212_165_90/0.16),transparent_70%)]"
      />
      <Container className="relative pt-14 pb-16 sm:pt-24 sm:pb-20">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-20">
          <Portrait className="order-first mx-auto w-52 sm:w-60 lg:order-last lg:w-80" />
          <div className="text-center lg:text-left">
            <Eyebrow>AI Automation Engineer · Applied AI</Eyebrow>

            <h1
              id="hero-heading"
              className="font-display mt-6 text-6xl text-balance sm:text-8xl lg:text-[6.25rem]"
            >
              I build AI systems that{" "}
              <span className="text-accent">automate</span> business operations.
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-muted text-pretty sm:text-lg lg:mx-0">
              I design and build automation systems that help startups and
              agencies cut repetitive work, connect their tools, and run
              operations reliably, with people kept in control of the decisions
              that matter.
            </p>

            {site.availability.enabled && (
              <p className="mt-6 inline-flex items-center gap-2 border border-line-strong px-3 py-1 font-mono text-sm text-muted">
                <span aria-hidden="true" className="size-2 rotate-45 bg-ok" />
                {site.availability.label}
              </p>
            )}

            <div className="mt-10 flex flex-wrap justify-center gap-3 lg:justify-start">
              <ButtonLink href="/#projects">
                Explore projects <ArrowRight />
              </ButtonLink>
              <LinkedInButton variant="secondary">
                Contact me on LinkedIn
              </LinkedInButton>
            </div>
          </div>
        </div>
      </Container>
      <TechMarquee />
    </section>
  );
}

/** Photo "print" with an offset gold frame and a strip of tape, like a pinned studio photo. */
function Portrait({ className }: { className?: string }) {
  return (
    <div className={`relative shrink-0 ${className ?? ""}`}>
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-3 translate-y-3 border border-mustard/70 lg:translate-x-5 lg:translate-y-5"
      />
      <div className="relative rotate-[1.5deg] bg-paper p-2.5">
        <div className="aspect-[4/5] overflow-hidden">
          <Image
            src="/profile.webp"
            alt={`Portrait of ${site.name}`}
            width={320}
            height={320}
            priority
            sizes="(min-width: 1024px) 320px, 240px"
            className="size-full object-cover"
          />
        </div>
      </div>
      <div
        aria-hidden="true"
        className="absolute -top-3 left-1/2 h-7 w-24 -translate-x-1/2 -rotate-3 bg-mustard/55 shadow-sm backdrop-blur-[1px]"
      />
    </div>
  );
}
