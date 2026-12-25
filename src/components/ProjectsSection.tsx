"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import {
  PROJECTS,
  getPersonaConfig,
  type PortfolioPersonaKey,
  type Project,
} from "@/data/portfolio";
import { ProjectCover } from "./visuals/ProjectCover";

const FEATURED_IDS = [
  "velocityseat",
  "integrationhub",
  "supportops",
  "p04-algorithmic-diversity",
  "fraudguard",
];

interface ProjectsSectionProps {
  persona?: PortfolioPersonaKey;
}

export function ProjectsSection({ persona = "all" }: ProjectsSectionProps) {
  const config = getPersonaConfig(persona);
  const trackRef = useRef<HTMLDivElement>(null);

  const featuredProjects: Project[] =
    persona === "all"
      ? FEATURED_IDS.map((id) => PROJECTS.find((p) => p.id === id)).filter(
          (p): p is Project => p !== undefined
        )
      : PROJECTS.filter((p) => p.track === config.projectTrack);

  const scrollTrack = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 520, behavior: "smooth" });
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="border-b border-[var(--line)] bg-[var(--ink)] py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-4 sm:px-8 lg:grid-cols-[minmax(280px,0.34fr)_minmax(0,1fr)] lg:gap-12 lg:px-11">
        {/* Left Sticky Column matching cysecprp.github.io Selected Projects */}
        <div className="flex flex-col justify-between gap-6 lg:sticky lg:top-28 lg:self-start">
          <div>
            <p className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
              <span className="h-2 w-2 bg-[var(--accent)]" aria-hidden="true" />
              <span>[ 02 / 04 ] · WORK</span>
            </p>
            <h2
              id="projects-title"
              className="display-heading mt-4 text-[clamp(48px,6vw,96px)] text-[var(--paper)]"
            >
              SELECTED
              <br />
              PROJECTS
            </h2>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[var(--paper-80)]">
              {persona === "all"
                ? "Curated distributed systems, integration middleware, and evaluated AI pipelines — designed, built, and tested end to end."
                : config.projectsDescription}
            </p>

            <div className="mt-6 flex items-center gap-3">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent)]">
                <span>Scroll</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>

              <div className="ml-auto flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => scrollTrack(-1)}
                  aria-label="Scroll projects left"
                  className="inline-flex h-8 w-8 items-center justify-center border border-[var(--line-strong)] text-[var(--paper-80)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTrack(1)}
                  aria-label="Scroll projects right"
                  className="inline-flex h-8 w-8 items-center justify-center border border-[var(--line-strong)] text-[var(--paper-80)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-[var(--line)] pt-4">
            <Link
              href="/projects/"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--paper-80)] transition-colors hover:text-[var(--accent)]"
            >
              <span>All projects ({String(PROJECTS.length).padStart(2, "0")})</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent)]" />
            </Link>
          </div>
        </div>

        {/* Horizontal Scrollable Showcase Track (Featured Projects + View All End Card) */}
        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 pr-2 [scrollbar-color:var(--line-strong)_transparent] [scrollbar-width:thin]"
        >
          {featuredProjects.map((project, index) => {
            const visibleStack = project.stack.slice(0, 5);
            return (
              <article
                key={project.id}
                className="flex w-[min(86vw,520px)] shrink-0 snap-start flex-col gap-4"
              >
                <header className="flex items-center justify-between gap-4 border-b border-[var(--line)] pb-2.5 font-mono text-xs uppercase tracking-[0.12em] text-[var(--paper-60)]">
                  <span>
                    {String(index + 1).padStart(2, "0")} /{" "}
                    {String(featuredProjects.length).padStart(2, "0")}
                  </span>
                  <span>{project.trackLabel}</span>
                </header>

                <Link href={`/projects/${project.id}/`} className="block">
                  <ProjectCover project={project} />
                </Link>

                <div>
                  <h3 className="display-heading text-4xl text-[var(--paper)] sm:text-5xl">
                    <Link
                      href={`/projects/${project.id}/`}
                      className="transition-colors hover:text-[var(--accent)]"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[var(--paper-80)]">
                    {project.summary}
                  </p>
                </div>

                <ul className="flex flex-wrap gap-1.5">
                  {visibleStack.map((tech) => (
                    <li
                      key={tech}
                      className="border border-[var(--line)] bg-[var(--stage)] px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--paper-80)]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap gap-2.5 pt-2">
                  <Link
                    href={`/projects/${project.id}/`}
                    className="inline-flex h-10 items-center justify-center bg-[var(--paper)] px-4 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[var(--ink)] transition-colors hover:bg-[var(--accent)]"
                  >
                    View details
                  </Link>

                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center gap-1.5 border border-[var(--line-strong)] bg-transparent px-4 font-mono text-xs uppercase tracking-[0.1em] text-[var(--paper)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <span>View code</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}

          {/* End-of-Track Editorial Card linking to /projects */}
          <Link
            href="/projects/"
            className="group flex w-[min(80vw,360px)] shrink-0 snap-start flex-col justify-between border border-[var(--line-strong)] bg-[var(--stage)] p-7 transition-colors hover:border-[var(--accent)]"
          >
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
              ALL PROJECTS · {String(PROJECTS.length).padStart(2, "0")}
            </span>
            <div>
              <span className="display-heading block text-5xl text-[var(--paper)] group-hover:text-[var(--accent)] sm:text-6xl">
                VIEW ALL
                <br />
                PROJECTS
              </span>
              <p className="mt-3 text-xs leading-relaxed text-[var(--paper-60)]">
                Browse the complete index of all 9 repositories with architecture decisions, benchmarks, and links.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--paper)] group-hover:text-[var(--accent)]">
              <span>Open Directory</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
