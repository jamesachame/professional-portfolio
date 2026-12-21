import { site } from "@/content/site";
import Image from "next/image";
import { LinkedInButton, Section, buttonClass } from "./ui";

export function ContactSection() {
  return (
    <Section
      id="contact"
      tone="green"
      eyebrow="Contact"
      title="Have a workflow that should be automated?"
      intro={
        <p>
          If your team spends too much time on repetitive operations, let&apos;s
          talk about whether an automation or AI system would help, and where it
          wouldn&apos;t.
        </p>
      }
    >
      <div className="grid items-center gap-10 lg:grid-cols-[2fr_3fr] lg:gap-14">
        <figure className="relative mx-auto w-full max-w-sm lg:mx-0">
          <div className="relative -rotate-2 bg-paper p-2.5 pb-12 shadow-[0_1px_0_rgb(30_30_29/0.15),0_18px_40px_-24px_rgb(30_30_29/0.6)] ring-1 ring-line">
            <Image
              src="/curious-cat.webp"
              alt="A black cat with yellow eyes peering over a pink wall against a deep blue sky"
              width={960}
              height={1269}
              sizes="(min-width: 1024px) 384px, 90vw"
              className="aspect-[4/5] w-full object-cover object-top"
            />
            <figcaption className="font-script absolute inset-x-0 bottom-2.5 text-center text-2xl text-accent">
              Curious? So am I.
            </figcaption>
          </div>
          <div
            aria-hidden="true"
            className="absolute -top-3 left-8 h-7 w-20 -rotate-12 bg-mustard/55"
          />
        </figure>

        <div className="tone-paper bg-paper p-8 text-fg sm:p-12">
          <p className="font-mono text-xs font-bold tracking-[0.25em] text-accent uppercase">
            Two ways to reach me
          </p>
          <h3 className="font-display mt-4 text-5xl sm:text-6xl">
            Let&apos;s talk.
          </h3>
          <p className="mt-5 max-w-prose text-muted">
            Tell me what the workflow looks like today and where it hurts.
            I&apos;m based in {site.location} (UTC+4).
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={`mailto:${site.email}`}
              className={buttonClass("primary", "whitespace-nowrap sm:flex-auto")}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="size-4"
              >
                <rect x="3" y="5" width="18" height="14" />
                <path d="m3 6 9 7 9-7" />
              </svg>
              Email me
            </a>
            <LinkedInButton
              variant="secondary"
              className="whitespace-nowrap sm:flex-auto"
            >
              Message me on LinkedIn
            </LinkedInButton>
          </div>

          <p className="mt-6 font-mono text-sm text-muted">
            Or write to{" "}
            <a
              href={`mailto:${site.email}`}
              className="text-fg underline underline-offset-4 hover:text-accent"
            >
              {site.email}
            </a>
            {site.github && (
              <>
                {" "}
                · code on{" "}
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-fg underline underline-offset-4 hover:text-accent"
                >
                  GitHub
                </a>
              </>
            )}
          </p>
        </div>
      </div>
    </Section>
  );
}
