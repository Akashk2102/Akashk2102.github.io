"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Github, Layers, X } from "lucide-react";
import type { Project } from "@/data/portfolio";

interface ProjectDrawerProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-[2px]"
          />

          {/* Slide-over Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-[var(--border)] bg-[var(--bg)] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] px-6 py-5">
              <div>
                <span className="inline-flex items-center rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--accent)]">
                  {project.trackLabel}
                </span>
                <h3
                  id="drawer-project-title"
                  className="mt-2.5 text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-[var(--text-muted)]">{project.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close architecture drawer"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
              {/* Summary */}
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.summary}
              </p>

              {/* Problem */}
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Problem &amp; Engineering Constraint
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                  {project.problem}
                </p>
              </div>

              {/* Architecture & Design Decisions */}
              <div>
                <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  <Layers className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  Architecture &amp; Design Decisions
                </h4>
                <ul className="mt-3 space-y-3">
                  {project.architecture.map((point, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      <span className="mt-0.5 font-mono text-xs font-semibold text-[var(--accent)]">
                        0{index + 1}
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Verified Metrics */}
              <div>
                <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  Verified Metrics &amp; Test Coverage
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.verifiedMetrics.map((metric) => (
                    <span
                      key={metric}
                      className="inline-flex items-center rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--accent)]"
                    >
                      {metric}
                    </span>
                  ))}
                </div>
              </div>

              {/* Full Stack */}
              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Technology Stack
                </h4>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between gap-3 border-t border-[var(--border)] bg-[var(--surface)] px-6 py-4">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-[var(--text-primary)] px-4 text-sm font-medium text-[var(--bg)] transition-opacity hover:opacity-90"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>View Source on GitHub</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-10 items-center rounded-lg border border-[var(--border)] px-4 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
