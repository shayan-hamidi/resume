"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/career";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function ContactBand() {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="contact" ref={ref} className="relative overflow-hidden px-6 py-24 md:px-10 md:py-36">
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(120deg, color-mix(in oklab, var(--accent) 16%, transparent), transparent 45%), linear-gradient(300deg, color-mix(in oklab, var(--accent-hot) 14%, transparent), transparent 40%)",
          transform: reduced || !visible ? "scale(1)" : "scale(1.04)",
          transition: "transform 1.2s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      />
      <div className="mx-auto max-w-[1400px]">
        <p className="text-xs tracking-[0.28em] text-[var(--accent)] uppercase">Contact</p>
        <h2
          className={`mt-4 max-w-4xl font-[family-name:var(--font-display)] text-[clamp(2.6rem,8vw,6rem)] leading-[0.95] font-semibold tracking-[-0.03em] transition-all duration-700 ${
            visible || reduced ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          Let’s build something people can feel.
        </h2>
        <p
          className={`mt-6 max-w-xl text-base text-[var(--ink-soft)] transition-all delay-100 duration-700 md:text-lg ${
            visible || reduced ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          Open to teams where frontend leadership and hard product UI both matter.
        </p>
        <div
          className={`mt-10 flex flex-wrap gap-3 transition-all delay-200 duration-700 ${
            visible || reduced ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex bg-[var(--ink)] px-5 py-3 text-sm font-semibold text-[var(--bg)] transition hover:bg-[var(--accent)]"
          >
            {profile.email}
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex border border-[var(--ink)]/20 px-5 py-3 text-sm font-semibold transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
