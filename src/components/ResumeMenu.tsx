"use client";

import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Download, FileText } from "lucide-react";
import { RESUME_TRACKS } from "@/data/portfolio";

interface ResumeMenuProps {
  variant?: "primary" | "compact";
  align?: "left" | "right";
  activeTrackId?: string;
}

export function ResumeMenu({
  variant = "primary",
  align = "left",
  activeTrackId,
}: ResumeMenuProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={
          variant === "compact"
            ? "inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
            : "inline-flex h-11 items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-4 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--surface-subtle)]"
        }
      >
        <FileText className={variant === "compact" ? "h-3.5 w-3.5" : "h-4 w-4"} aria-hidden="true" />
        <span>{variant === "compact" ? "Resumes" : "Download Resume"}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-[var(--text-muted)] transition-transform duration-150 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.14, ease: "easeOut" }}
            className={`absolute z-40 mt-2 w-80 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2 shadow-xl ${
              align === "right" ? "right-0" : "left-0"
            }`}
          >
            <div className="px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
              Role-Tailored Resumes (PDF)
            </div>
            <div className="mt-1 space-y-1">
              {RESUME_TRACKS.map((track) => (
                <a
                  key={track.id}
                  href={track.href}
                  download={track.filename}
                  role="menuitem"
                  onClick={() => setOpen(false)}
                  className="group flex items-start justify-between gap-3 rounded-lg px-2.5 py-2.5 transition-colors hover:bg-[var(--surface-subtle)]"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                      <span>{track.label}</span>
                      {activeTrackId === track.id && (
                        <span className="rounded border border-[var(--accent-border)] bg-[var(--accent-soft)] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[var(--accent)]">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-muted)]">
                      {track.description}
                    </p>
                  </div>
                  <Download
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)] transition-colors group-hover:text-[var(--accent)]"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
