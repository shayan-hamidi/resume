"use client";

import { useEffect, useState } from "react";

export function SiteChrome() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-[background,border-color,backdrop-filter] duration-300 ${
        solid ? "header-solid" : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-14 w-full max-w-[1400px] items-center justify-between px-6 md:px-10">
        <a href="#top" className="font-[family-name:var(--font-display)] text-sm font-semibold tracking-[0.2em] uppercase">
          Shayan Hamidi
        </a>
        <nav className="flex items-center gap-5 text-sm text-[var(--ink-soft)] md:gap-7">
          <a className="transition-colors hover:text-[var(--ink)]" href="#work">
            Work
          </a>
          <a className="transition-colors hover:text-[var(--ink)]" href="#path">
            Path
          </a>
          <a className="transition-colors hover:text-[var(--ink)]" href="#contact">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
