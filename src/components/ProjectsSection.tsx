"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, Layers } from "lucide-react";
import {
  PROJECT_TRACKS,
  PROJECTS,
  getPersonaConfig,
  type PortfolioPersonaKey,
  type Project,
  type ProjectTrack,
} from "@/data/portfolio";
import { ProjectDrawer } from "./ProjectDrawer";

interface ProjectsSectionProps {
  persona?: PortfolioPersonaKey;
}

export function ProjectsSection({ persona = "all" }: ProjectsSectionProps) {
  const config = getPersonaConfig(persona);
  const [activeTrack, setActiveTrack] = useState<"all" | ProjectTrack>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const effectiveTrack = persona === "all" ? activeTrack : config.projectTrack;
  const filteredProjects =
    effectiveTrack === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.track === effectiveTrack);

  return (
    <section id="projects" className="border-b border-[var(--border)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              {config.projectsEyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              {config.projectsHeading}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)]">
              {config.projectsDescription}
            </p>
          </div>

          {persona === "all" ? (
            /* Track Filter Tabs */
            <div
              role="tablist"
              aria-label="Filter projects by engineering track"
              className="flex flex-wrap gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1"
            >
              {PROJECT_TRACKS.map((tab) => {
                const isActive = activeTrack === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTrack(tab.id)}
                    className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                      isActive
                        ? "bg-[var(--text-primary)] text-[var(--bg)]"
                        : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {tab.label} ({tab.count})
                  </button>
                );
              })}
            </div>
          ) : (
            <Link
              href="/#projects"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 font-mono text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
            >
              <span>View all 9 projects</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>

        {/* Project Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => {
            const visibleStack = project.stack.slice(0, 5);
            const extraStackCount = project.stack.length - visibleStack.length;

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--border-strong)]"
              >
                <div>
                  {/* Category Tag & GitHub Icon */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--accent)]">
                      {project.trackLabel}
                    </span>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`GitHub repository for ${project.title}`}
                      className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Repo</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-[var(--text-muted)]">
                    {project.subtitle}
                  </p>

                  {/* 1-Sentence Summary */}
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.summary}
                  </p>

                  {/* Verified Metric / Test Pills */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.verifiedMetrics.map((metric) => (
                      <span
                        key={metric}
                        className="inline-flex items-center rounded border border-[var(--border)] bg-[var(--surface-subtle)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--text-primary)]"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Stack & Architecture Button */}
                <div className="mt-5 border-t border-[var(--border)] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {visibleStack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] text-[var(--text-muted)]"
                      >
                        {tech}
                        {tech !== visibleStack[visibleStack.length - 1] ? " ·" : ""}
                      </span>
                    ))}
                    {extraStackCount > 0 && (
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        +{extraStackCount}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
                  >
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>View Architecture</span>
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
