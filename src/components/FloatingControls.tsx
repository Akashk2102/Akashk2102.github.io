"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useTerminal } from "@/lib/terminal-context";

export function FloatingControls() {
  const { isOpen, toggleTerminal } = useTerminal();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      data-no-print="true"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 sm:bottom-7 sm:right-7"
    >
      {scrolled && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="flex h-10 w-10 items-center justify-center border border-[var(--line-strong)] bg-[var(--ink)]/90 text-[var(--paper-80)] backdrop-blur-md transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}

      <button
        type="button"
        onClick={toggleTerminal}
        aria-expanded={isOpen}
        aria-controls="akash-terminal"
        aria-label="Terminal"
        className="flex h-10 items-center gap-2.5 border border-[var(--line-strong)] bg-[var(--ink)]/90 px-1.5 sm:px-3.5 font-mono text-xs uppercase tracking-[0.12em] text-[var(--paper)] backdrop-blur-md transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
      >
        <span className="flex h-5 items-center bg-[var(--accent)] px-1.5 font-mono text-[11px] font-bold text-[var(--ink)]">
          &gt;_
        </span>
        <span className="hidden sm:inline">Terminal</span>
      </button>
    </div>
  );
}
