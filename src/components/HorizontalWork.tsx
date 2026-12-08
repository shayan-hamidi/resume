"use client";

import { useEffect, useRef, useState } from "react";
import { projects, type Project } from "@/data/career";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useSectionProgress } from "@/hooks/useScrollProgress";

function ProjectSlide({ project, index, active }: { project: Project; index: number; active: boolean }) {
  return (
    <article
      className={`project-slide flex h-full w-[min(88vw,720px)] shrink-0 flex-col justify-between border border-[var(--line)] bg-[var(--panel)] p-7 transition-[transform,opacity,box-shadow] duration-500 md:w-[min(70vw,820px)] md:p-10 ${
        active ? "opacity-100 md:scale-100" : "opacity-55 md:scale-[0.96]"
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-4">
          <p className="font-[family-name:var(--font-display)] text-sm tracking-[0.2em] text-[var(--accent)] uppercase">
            {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </p>
          {project.intl ? (
            <span className="text-xs tracking-[0.16em] text-[var(--ink-soft)] uppercase">International</span>
          ) : null}
        </div>
        <h3 className="mt-6 font-[family-name:var(--font-display)] text-3xl leading-tight font-semibold tracking-tight md:text-5xl">
          {project.link ? (
            <a href={project.link} target="_blank" rel="noreferrer" className="hover:text-[var(--accent)]">
              {project.name}
            </a>
          ) : (
            project.name
          )}
        </h3>
        <p className="mt-3 text-sm text-[var(--ink-soft)] md:text-base">
          {project.role} · {project.dates}
          {project.team ? ` · ${project.team}` : ""}
        </p>
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-[1fr_1.15fr] md:items-end">
        <ul className="flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <li key={item} className="border border-[var(--line)] bg-[var(--chip)] px-2.5 py-1 text-xs text-[var(--ink-soft)]">
              {item}
            </li>
          ))}
        </ul>
        <ul className="space-y-3 text-[15px] leading-relaxed text-[var(--ink-soft)]">
          {project.points.map((point) => (
            <li key={point} className="relative pl-4 before:absolute before:top-[0.7em] before:left-0 before:h-1 before:w-1 before:bg-[var(--accent)] before:content-['']">
              {point}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function HorizontalWork() {
  const reducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progress = useSectionProgress(sectionRef);
  const [active, setActive] = useState(0);
  const [travel, setTravel] = useState(0);
  const [nativeSwipe, setNativeSwipe] = useState(false);

  useEffect(() => {
    const syncMode = () => setNativeSwipe(window.innerWidth < 900);
    syncMode();
    window.addEventListener("resize", syncMode);
    return () => window.removeEventListener("resize", syncMode);
  }, []);

  const scrub = !reducedMotion && !nativeSwipe;

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      setTravel(Math.max(0, track.scrollWidth - window.innerWidth));
    };
    measure();
    const id = window.setTimeout(measure, 100);
    window.addEventListener("resize", measure);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("resize", measure);
    };
  }, [scrub]);

  useEffect(() => {
    if (!scrub) return;
    const next = Math.min(projects.length - 1, Math.floor(progress * (projects.length - 0.001)));
    setActive(next);
  }, [progress, scrub]);

  const x = scrub ? progress * travel : 0;
  const sectionHeight = scrub ? `${Math.max(projects.length * 90, 320)}vh` : "auto";

  return (
    <section id="work" ref={sectionRef} className="relative" style={{ height: sectionHeight }}>
      <div className={`top-0 flex flex-col ${scrub ? "sticky h-[100svh] overflow-hidden" : "relative"}`}>
        <div className="mx-auto flex w-full max-w-[1400px] items-end justify-between px-6 pt-20 md:px-10 md:pt-24">
          <div>
            <p className="text-xs tracking-[0.28em] text-[var(--accent)] uppercase">Selected work</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight md:text-5xl">
              Scroll the archive
            </h2>
          </div>
          <p className="hidden max-w-xs text-right text-sm leading-relaxed text-[var(--ink-soft)] md:block">
            {scrub
              ? "Vertical scroll drives a horizontal story — one product muscle at a time."
              : "Swipe sideways through the products."}
          </p>
        </div>

        <div className="relative mt-8 flex-1">
          <div
            ref={trackRef}
            className={`flex h-full items-stretch gap-5 px-6 pb-10 md:gap-7 md:px-10 ${
              scrub ? "w-max will-change-transform" : "snap-x snap-mandatory overflow-x-auto pb-6"
            }`}
            style={scrub ? { transform: `translate3d(${-x}px, 0, 0)` } : undefined}
            onScroll={
              scrub
                ? undefined
                : (event) => {
                    const el = event.currentTarget;
                    const slide = el.scrollWidth / projects.length;
                    setActive(Math.min(projects.length - 1, Math.round(el.scrollLeft / slide)));
                  }
            }
          >
            {projects.map((project, index) => (
              <div key={project.id} className={scrub ? undefined : "snap-center"}>
                <ProjectSlide project={project} index={index} active={!scrub || index === active} />
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto mb-6 flex w-full max-w-[1400px] items-center gap-4 px-6 md:px-10">
          <div className="h-[2px] flex-1 overflow-hidden bg-[var(--line)]">
            <div
              className="h-full origin-left bg-[var(--ink)] transition-[width] duration-150 ease-out"
              style={{
                width: `${Math.max(4, (scrub ? progress : (active + 1) / projects.length) * 100)}%`,
              }}
            />
          </div>
          <span className="font-[family-name:var(--font-display)] text-sm tabular-nums text-[var(--ink-soft)]">
            {String(active + 1).padStart(2, "0")}
          </span>
        </div>
      </div>
    </section>
  );
}
