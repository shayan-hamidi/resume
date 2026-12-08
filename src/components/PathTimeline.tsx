"use client";

import { useEffect, useRef, useState } from "react";
import { jobs } from "@/data/career";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function PathTimeline() {
  const reduced = usePrefersReducedMotion();
  const refs = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const nodes = refs.current.filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const idx = nodes.indexOf(visible.target as HTMLElement);
        if (idx >= 0) setActive(idx);
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.2, 0.5, 0.8] },
    );
    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, [reduced]);

  return (
    <section id="path" className="relative mx-auto w-full max-w-[1400px] px-6 py-24 md:px-10 md:py-32">
      <div className="mb-14 md:mb-20">
        <p className="text-xs tracking-[0.28em] text-[var(--accent)] uppercase">Path</p>
        <h2 className="mt-2 max-w-3xl font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight md:text-5xl">
          Roles stay clean. The products carry the craft.
        </h2>
      </div>

      <div className="grid gap-10 lg:grid-cols-[240px_1fr] lg:gap-16">
        <aside className="hidden lg:block">
          <div className="sticky top-28 space-y-1">
            {jobs.map((job, index) => (
              <button
                key={`${job.company}-${job.dates}`}
                type="button"
                onClick={() => refs.current[index]?.scrollIntoView({ behavior: "smooth", block: "center" })}
                className={`block w-full border-l-2 px-4 py-3 text-left transition-colors ${
                  active === index
                    ? "border-[var(--accent)] text-[var(--ink)]"
                    : "border-transparent text-[var(--ink-soft)] hover:text-[var(--ink)]"
                }`}
              >
                <span className="block text-xs tracking-[0.14em] uppercase">{job.dates}</span>
                <span className="mt-1 block text-sm font-semibold">{job.role}</span>
              </button>
            ))}
          </div>
        </aside>

        <div className="relative">
          <div className="absolute top-0 bottom-0 left-[11px] w-px bg-[var(--line)] md:left-[15px]" aria-hidden />
          <div className="flex flex-col gap-10 md:gap-14">
            {jobs.map((job, index) => (
              <article
                key={`${job.company}-${job.role}-${job.dates}`}
                ref={(el) => {
                  refs.current[index] = el;
                }}
                className={`reveal-panel relative grid gap-4 pl-10 transition-all duration-500 md:pl-14 ${
                  reduced || active === index ? "opacity-100 translate-y-0" : "opacity-40 translate-y-2"
                }`}
              >
                <span
                  className={`absolute top-2 left-0 h-6 w-6 border-2 bg-[var(--bg)] transition-colors ${
                    active === index ? "border-[var(--accent)] bg-[var(--accent)]" : "border-[var(--ink)]/25"
                  }`}
                  aria-hidden
                />
                <div>
                  <p className="text-sm text-[var(--ink-soft)]">
                    {job.dates} · {job.location}
                  </p>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight md:text-3xl">
                    {job.role}
                    <span className="text-[var(--ink-soft)]"> · {job.company}</span>
                  </h3>
                </div>
                <ul className="max-w-2xl space-y-2 text-[15px] leading-relaxed text-[var(--ink-soft)]">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
