"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import type { WebWork } from "@/content/work";
import { ArrowRight, Tag } from "./ui";

/**
 * Horizontal, scroll-snapping row of website cards. Swipe or trackpad-scroll on any
 * device; the arrow buttons move one card at a time for mouse users.
 */
export function WorkCarousel({ items }: { items: WebWork[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: dir * (card.clientWidth + gap), behavior: "smooth" });
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-4">
        <p className="font-mono text-xs text-subtle">
          {items.length} live sites · swipe or use the arrows
        </p>
        <div className="flex gap-2">
          <CarouselButton
            label="Previous site"
            disabled={atStart}
            onClick={() => step(-1)}
          >
            <ArrowRight className="rotate-180" />
          </CarouselButton>
          <CarouselButton
            label="Next site"
            disabled={atEnd}
            onClick={() => step(1)}
          >
            <ArrowRight />
          </CarouselButton>
        </div>
      </div>

      <ul
        ref={track}
        onScroll={update}
        aria-label="Websites and landing pages"
        className="scrollbar-none -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 pb-4 sm:-mx-8 sm:scroll-px-8 sm:px-8 motion-reduce:scroll-auto"
      >
        {items.map((w) => (
          <li
            key={w.slug}
            className="w-[85%] shrink-0 snap-start sm:w-[420px]"
          >
            <WorkCard work={w} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function WorkCard({ work }: { work: WebWork }) {
  const titleId = `work-${work.slug}`;
  return (
    <article
      aria-labelledby={titleId}
      className="group relative flex h-full flex-col border border-line-strong bg-surface transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[6px_6px_0_var(--color-gold)]"
    >
      <div className="p-3">
        <div className="overflow-hidden border border-line-strong bg-ink">
          <div
            className="flex items-center gap-1.5 border-b border-line px-3 py-1.5"
            aria-hidden="true"
          >
            <span className="size-1.5 rounded-full bg-line-strong" />
            <span className="size-1.5 rounded-full bg-line-strong" />
            <span className="size-1.5 rounded-full bg-line-strong" />
          </div>
          <Image
            src={work.image.src}
            alt={work.image.alt}
            width={work.image.width}
            height={work.image.height}
            sizes="(min-width: 640px) 400px, 85vw"
            className="aspect-[16/10] h-auto w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col px-5 pt-2 pb-5">
        <p className="font-mono text-[11px] font-bold tracking-[0.15em] text-accent uppercase">
          {work.kind} · {work.scope}
        </p>
        <h3 id={titleId} className="font-display mt-2 text-3xl">
          {work.name}
        </h3>
        {work.location && (
          <p className="mt-1 font-mono text-xs text-subtle">{work.location}</p>
        )}
        <p className="mt-3 text-sm leading-relaxed text-muted">
          {work.summary}
        </p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Built with">
          {work.tags.map((t) => (
            <li key={t}>
              <Tag>{t}</Tag>
            </li>
          ))}
        </ul>

        {work.url && (
          <a
            href={work.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-flex items-center gap-1.5 self-start pt-5 font-mono text-sm text-fg underline decoration-line-strong underline-offset-4 hover:text-accent"
          >
            Visit live site <ArrowRight className="-rotate-45" />
            <span className="sr-only">
              : {work.name} (opens in a new tab)
            </span>
          </a>
        )}
      </div>
    </article>
  );
}

function CarouselButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="inline-flex size-11 items-center justify-center border border-fg/70 text-fg transition-colors hover:bg-fg hover:text-bg disabled:pointer-events-none disabled:opacity-30"
    >
      {children}
    </button>
  );
}
