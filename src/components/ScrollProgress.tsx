"use client";

import { useDocumentScrollProgress } from "@/hooks/useScrollProgress";

export function ScrollProgress() {
  const progress = useDocumentScrollProgress();

  return (
    <div
      className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-[var(--accent)]"
      style={{ transform: `scaleX(${progress})` }}
      aria-hidden
    />
  );
}
