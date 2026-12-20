"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { navLinks, site } from "@/content/site";
import { Container, LinkedInButton } from "./ui";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Close the mobile menu with Escape and return focus to the toggle.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <div className="tone-ink py-2 text-center font-mono text-[11px] tracking-[0.12em] sm:text-xs">
        <Container>
          <p className="text-muted">
            {site.role} · {site.location} · UTC+4
          </p>
        </Container>
      </div>
      <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur supports-[backdrop-filter]:bg-bg/80">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-accent focus:px-3 focus:py-2 focus:text-accent-ink"
        >
          Skip to content
        </a>
        <Container className="flex h-20 items-center justify-between gap-6 md:grid md:grid-cols-[1fr_auto_1fr]">
          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-6 font-mono text-[15px] text-fg">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="underline-offset-4 transition-colors hover:text-accent hover:underline"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <Link
            href="/"
            onClick={close}
            className="font-script -rotate-3 text-[2.1rem] leading-none text-accent transition-colors hover:text-accent-strong sm:text-[2.4rem]"
          >
            {site.wordmark}
          </Link>

          <div className="hidden justify-end md:flex">
            <LinkedInButton className="px-4 py-2.5">Message me</LinkedInButton>
          </div>

          <button
            ref={toggleRef}
            type="button"
            className="inline-flex size-10 items-center justify-center border border-fg/60 text-fg md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              className="size-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            >
              {open ? (
                <path d="M5 5l10 10M15 5L5 15" />
              ) : (
                <path d="M3 6h14M3 10h14M3 14h14" />
              )}
            </svg>
          </button>
        </Container>

        <nav
          id="mobile-menu"
          aria-label="Mobile"
          hidden={!open}
          className="border-t border-line bg-bg md:hidden"
        >
          <Container>
            <ul className="flex flex-col py-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={close}
                    className="font-display block py-3 text-3xl text-fg hover:text-accent"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="pb-5">
              <LinkedInButton className="w-full">
                Message me on LinkedIn
              </LinkedInButton>
            </div>
          </Container>
        </nav>
      </header>
    </>
  );
}
