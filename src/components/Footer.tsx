import Link from "next/link";
import { navLinks, site } from "@/content/site";
import { Container, LinkedInButton } from "./ui";

export function Footer() {
  return (
    <footer className="tone-ink speckle pt-16 pb-10">
      <Container>
        <div className="flex flex-col items-center gap-6 border-b border-line pb-12 text-center">
          <p className="font-display text-5xl sm:text-7xl">
            Let&apos;s automate the boring parts.
          </p>
          <LinkedInButton>Message me on LinkedIn</LinkedInButton>
        </div>
        <div className="flex flex-col gap-6 pt-8 font-mono text-sm text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            <span className="font-script mr-2 text-2xl text-accent">
              {site.name}
            </span>
            © {site.copyrightYear}. Demo projects are labelled as such.
          </p>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-fg">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <a href="#top" className="hover:text-fg">
                  Back to top ↑
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
