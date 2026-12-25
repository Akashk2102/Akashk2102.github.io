"use client";

import { useState } from "react";
import Link from "next/link";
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
import { ProjectCover } from "./visuals/ProjectCover";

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
    <section id="projects" className="border-b border-[var(--line)] bg-[var(--ink)] py-20 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-11">
        {/* Header & Track Selector */}
        <div className="flex flex-col gap-6 border-b border-[var(--line)] pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mono-label text-[var(--accent)]">
              [ 02 / 04 ] · {config.projectsEyebrow}
            </p>
            <h2 className="display-heading mt-4 text-[clamp(44px,6vw,88px)] text-[var(--paper)]">
              {config.projectsHeading}
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--paper-80)]">
              {config.projectsDescription}
            </p>
          </div>

          {persona === "all" && (
            <div
              role="tablist"
              aria-label="Filter projects by engineering track"
              className="flex flex-wrap gap-1.5 border border-[var(--line)] bg-[var(--stage)] p-1.5"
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
                    className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors ${
                      isActive
                        ? "bg-[var(--accent)] font-semibold text-[var(--ink)]"
                        : "text-[var(--paper-60)] hover:text-[var(--paper)]"
                    }`}
                  >
                    {tab.label} ({tab.count})
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Hairline 1px Project Grid */}
        <div className="mt-10 grid grid-cols-1 gap-px border border-[var(--line)] bg-[var(--line)] md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => {
            const visibleStack = project.stack.slice(0, 5);
            const extraStackCount = project.stack.length - visibleStack.length;
            const indexLabel = `${String(idx + 1).padStart(2, "0")} / ${String(
              filteredProjects.length
            ).padStart(2, "0")}`;

            return (
              <article
                key={project.id}
                className="flex flex-col justify-between bg-[var(--ink)] p-6 transition-colors hover:bg-[var(--stage)]"
              >
                <div>
                  {/* Metadata Row */}
                  <div className="mb-4 flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.12em]">
                    <span className="border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 text-[var(--accent)]">
                      {project.trackLabel}
                    </span>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title} source code on GitHub`}
                      className="inline-flex h-8 w-8 items-center justify-center border border-[var(--line)] text-[var(--paper-60)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>

                  {/* Schematic Cover */}
                  <Link href={`/projects/${project.id}/`} className="block">
                    <ProjectCover id={project.id} track={project.track} indexLabel={indexLabel} />
                  </Link>

                  {/* Title & Subtitle */}
                  <h3 className="display-heading mt-5 text-3xl text-[var(--paper)] sm:text-4xl">
                    <Link
                      href={`/projects/${project.id}/`}
                      className="transition-colors hover:text-[var(--accent)]"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--paper-60)]">
                    {project.subtitle}
                  </p>

                  {/* Summary */}
                  <p className="mt-3 text-sm leading-relaxed text-[var(--paper-80)]">
                    {project.summary}
                  </p>

                  {/* Verified Signals */}
                  <ul className="mt-4 space-y-1.5 border-l border-[var(--line)] pl-3">
                    {project.verifiedMetrics.map((metric) => (
                      <li
                        key={metric}
                        className="font-mono text-[11px] text-[var(--paper-80)]"
                      >
                        <span className="mr-1.5 text-[var(--accent)]">•</span>
                        {metric}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer Stack & Actions */}
                <div className="mt-6 border-t border-[var(--line)] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {visibleStack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-[var(--line)] bg-[var(--panel)] px-2 py-0.5 font-mono text-[10px] text-[var(--paper-60)]"
                      >
                        {tech}
                      </span>
                    ))}
                    {extraStackCount > 0 && (
                      <span className="border border-[var(--line)] px-2 py-0.5 font-mono text-[10px] text-[var(--paper-40)]">
                        +{extraStackCount}
                      </span>
                    )}
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-2">
                    <Link
                      href={`/projects/${project.id}/`}
                      className="inline-flex h-10 items-center justify-center gap-1.5 border border-[var(--accent)] bg-[var(--accent)] px-3 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--ink)] transition-opacity hover:opacity-90"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex h-10 items-center justify-center gap-1.5 border border-[var(--line-strong)] bg-[var(--ink)] px-3 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--paper)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <Layers className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                      <span>Quick Specs</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectDrawer project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
