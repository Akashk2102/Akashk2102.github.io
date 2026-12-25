"use client";

import { useSyncExternalStore } from "react";

type AccentMode = "emerald" | "cyan";

function subscribe(callback: () => void) {
  window.addEventListener("accent-change", callback);
  return () => window.removeEventListener("accent-change", callback);
}

function getSnapshot(): AccentMode {
  if (typeof document === "undefined") return "emerald";
  return document.documentElement.dataset.accent === "cyan" ? "cyan" : "emerald";
}

function getServerSnapshot(): AccentMode {
  return "emerald";
}

export function ThemeToggle() {
  const accent = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggleAccent = () => {
    const next: AccentMode = accent === "emerald" ? "cyan" : "emerald";
    document.documentElement.dataset.accent = next;
    window.localStorage.setItem("portfolio-accent", next);
    window.dispatchEvent(new Event("accent-change"));
  };

  return (
    <button
      type="button"
      onClick={toggleAccent}
      aria-label={`Switch phosphor accent color (currently ${accent})`}
      title="Toggle phosphor accent (#3dff8f / #38bdf8)"
      className="inline-flex h-9 items-center gap-2 border border-[var(--line)] bg-[var(--ink)] px-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--paper-80)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
    >
      <span className="h-2 w-2 bg-[var(--accent)]" aria-hidden="true" />
      <span className="hidden sm:inline">{accent === "emerald" ? "SYS" : "CYA"}</span>
    </button>
  );
}
