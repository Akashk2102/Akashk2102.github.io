"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Download, FileText } from "lucide-react";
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
            ? "inline-flex h-9 items-center gap-1.5 border border-[var(--line-strong)] bg-[var(--ink)] px-3 font-mono text-xs uppercase tracking-[0.1em] text-[var(--paper)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            : "inline-flex h-11 items-center gap-2 border border-[var(--line-strong)] bg-[var(--ink)] px-4 font-mono text-xs uppercase tracking-[0.1em] text-[var(--paper)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
        }
      >
        <FileText className={variant === "compact" ? "h-3.5 w-3.5" : "h-4 w-4"} aria-hidden="true" />
        <span>{variant === "compact" ? "Resumes" : "Download Resume"}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-[var(--paper-60)] transition-transform duration-150 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.14, ease: "easeOut" }}
            className={`absolute z-40 mt-2 w-80 border border-[var(--line-strong)] bg-[var(--ink)] p-2 shadow-2xl ${
              align === "right" ? "right-0" : "left-0"
            }`}
          >
            <div className="flex items-center justify-between border-b border-[var(--line)] px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--paper-60)]">
              <span>Role-Tailored Resumes</span>
              <Link
                href="/resume/"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline"
              >
                Hub <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>
            <div className="mt-1 space-y-1">
              {RESUME_TRACKS.map((track) => (
                <a
                  key={track.id}
                  href={track.href}
                  download={track.filename}
                  role="menuitem"
                  onClick={() => setOpen(false)}
                  className="group flex items-start justify-between gap-3 px-2.5 py-2.5 transition-colors hover:bg-[var(--stage)]"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.08em] text-[var(--paper)] group-hover:text-[var(--accent)]">
                      <span>{track.label}</span>
                      {activeTrackId === track.id && (
                        <span className="border border-[var(--accent-border)] bg-[var(--accent-soft)] px-1.5 py-0.5 text-[10px] text-[var(--accent)]">
                          Active
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--paper-60)]">
                      {track.description}
                    </p>
                  </div>
                  <Download
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--paper-40)] transition-colors group-hover:text-[var(--accent)]"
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
