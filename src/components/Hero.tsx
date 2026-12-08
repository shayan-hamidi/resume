"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/career";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function Hero() {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const onScroll = () => {
      const node = ref.current;
      if (!node) return;
      const h = node.offsetHeight;
      setP(Math.min(1, Math.max(0, window.scrollY / (h * 0.75))));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [reduced]);

  const fade = 1 - p * 1.05;
  const scale = 1 - p * 0.08;
  const y = p * 80;

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden px-6 pb-16 md:px-10 md:pb-24"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 80% 55% at 20% 20%, color-mix(in oklab, var(--accent) 28%, transparent), transparent 60%), radial-gradient(ellipse 60% 45% at 90% 10%, color-mix(in oklab, var(--accent-hot) 18%, transparent), transparent 55%)",
          opacity: Math.max(0.35, fade),
          transform: `translateY(${y * 0.35}px)`,
        }}
      />

      <p
        className="hero-kicker mb-5 text-xs font-semibold tracking-[0.28em] text-[var(--accent)] uppercase md:text-sm"
        style={{ opacity: fade, transform: `translateY(${y * 0.4}px)` }}
      >
        {profile.title} · {profile.location}
      </p>

      <div style={{ opacity: Math.max(0, fade), transform: `translateY(${y}px) scale(${scale})`, transformOrigin: "left bottom" }}>
        <h1 className="hero-title font-[family-name:var(--font-display)] text-[clamp(3.4rem,12vw,9.5rem)] leading-[0.88] font-semibold tracking-[-0.04em] text-[var(--ink)]">
          <span className="block overflow-hidden">
            <span className="hero-line inline-block">Shayan</span>
          </span>
          <span className="block overflow-hidden">
            <span className="hero-line hero-line-2 inline-block">Hamidi</span>
          </span>
        </h1>
      </div>

      <div
        className="mt-8 h-[3px] w-24 origin-left bg-[var(--accent-hot)] md:w-32"
        style={{ opacity: fade, transform: `scaleX(${Math.max(0.2, 1 - p)}) translateY(${y * 0.5}px)` }}
      />

      <p
        className="mt-8 max-w-xl text-base leading-relaxed text-[var(--ink-soft)] md:max-w-2xl md:text-xl md:leading-relaxed"
        style={{ opacity: fade, transform: `translateY(${y * 0.55}px)` }}
      >
        {profile.summary}
      </p>

      <div
        className="mt-10 flex flex-wrap gap-3"
        style={{ opacity: fade, transform: `translateY(${y * 0.6}px)` }}
      >
        <a
          href={`mailto:${profile.email}`}
          className="inline-flex items-center bg-[var(--ink)] px-5 py-3 text-sm font-semibold text-[var(--bg)] transition duration-300 hover:bg-[var(--accent)]"
        >
          Email me
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center border border-[var(--ink)]/20 px-5 py-3 text-sm font-semibold transition duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          LinkedIn
        </a>
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center border border-[var(--ink)]/20 px-5 py-3 text-sm font-semibold transition duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          GitHub
        </a>
      </div>

      <div
        className="pointer-events-none absolute right-6 bottom-8 hidden text-[11px] tracking-[0.25em] text-[var(--ink-soft)] uppercase md:block"
        style={{ opacity: Math.max(0, 1 - p * 2) }}
      >
        Scroll
        <span className="mt-2 block h-10 w-px origin-top bg-[var(--ink)]/30 scroll-cue" />
      </div>
    </section>
  );
}
