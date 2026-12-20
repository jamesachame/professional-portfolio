import { linkedinLabel, site } from "@/content/site";
import Image from "next/image";
import { ContactForm } from "./ContactForm";
import { Section } from "./ui";

export function ContactSection() {
  // Read on the server only; the URL itself never reaches the browser.
  const connected = Boolean(process.env.CONTACT_WEBHOOK_URL);

  const links = [
    { label: "Email", value: site.email, href: `mailto:${site.email}` },
    {
      label: "GitHub",
      value: site.github.replace("https://", ""),
      href: site.github,
    },
    { label: "LinkedIn", value: linkedinLabel, href: site.linkedin },
  ].filter((l) => l.href && l.value);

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
      <div className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-14">
        <div className="space-y-8 self-start">
          <figure className="relative mx-auto max-w-sm lg:mx-0">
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

          <ul className="divide-y divide-line border-y border-line">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className="group flex items-center justify-between gap-4 py-4 transition-colors"
                  {...(l.href.startsWith("http")
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                >
                  <span className="font-mono text-xs font-bold tracking-[0.15em] text-accent uppercase">
                    {l.label}
                  </span>
                  <span className="text-sm text-fg underline-offset-4 group-hover:underline">
                    {l.value}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <ContactForm connected={connected} />
      </div>
    </Section>
  );
}
