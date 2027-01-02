"use client";

import { useEffect } from "react";
import Link from "next/link";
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
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-xs"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-[var(--line-strong)] bg-[var(--ink)] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] bg-[var(--panel)] px-6 py-5">
              <div>
                <span className="inline-flex items-center border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent)]">
                  {project.trackLabel}
                </span>
                <h3
                  id="drawer-project-title"
                  className="display-heading mt-3 text-4xl text-[var(--paper)]"
                >
                  {project.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-[var(--paper-60)]">{project.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close architecture drawer"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--line)] bg-[var(--ink)] text-[var(--paper-60)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
              <p className="text-sm leading-relaxed text-[var(--paper-80)]">{project.summary}</p>

              <div className="border border-[var(--line)] bg-[var(--stage)] p-4">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--paper-40)]">
                  Problem &amp; Engineering Constraint
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--paper)]">
                  {project.problem}
                </p>
              </div>

              <div>
                <h4 className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--paper-40)]">
                  <Layers className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  Architecture &amp; Design Decisions
                </h4>
                <ul className="mt-3 space-y-3">
                  {project.architecture.map((point) => (
                    <li key={point} className="flex items-start gap-3 border-l border-[var(--line)] pl-3 text-sm leading-relaxed text-[var(--paper-80)]">
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--paper-40)]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  Verified Engineering Signals
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.verifiedMetrics.map((metric) => (
                    <span
                      key={metric}
                      className="inline-flex items-center border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-[11px] text-[var(--accent)]"
                    >
                      {metric}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--paper-40)]">
                  Stack &amp; Tooling
                </h4>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[var(--line)] bg-[var(--panel)] px-2.5 py-1 font-mono text-[11px] text-[var(--paper-80)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] bg-[var(--panel)] px-6 py-4">
              <Link
                href={`/projects/${project.id}/`}
                onClick={onClose}
                className="inline-flex items-center gap-2 border border-[var(--accent)] bg-[var(--accent)] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[var(--ink)] transition-opacity hover:opacity-90"
              >
                <span>Open Full Case Study</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>

              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[var(--line-strong)] bg-[var(--ink)] px-4 py-2 font-mono text-xs uppercase tracking-[0.1em] text-[var(--paper)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub Repo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
