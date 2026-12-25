"use client";

import Link from "next/link";
import { ArrowLeft, Printer } from "lucide-react";
import {
  CERTIFICATIONS,
  EDUCATION,
  FEATURED_PROJECT_IDS,
  OPEN_SOURCE,
  PROFILE,
  PROJECTS,
  getPersonaConfig,
  type PortfolioPersonaKey,
  type Project,
} from "@/data/portfolio";

interface ResumeSheetProps {
  persona?: PortfolioPersonaKey;
}

export function ResumeSheet({ persona = "all" }: ResumeSheetProps) {
  const config = getPersonaConfig(persona);
  const btech = EDUCATION[0];
  const pu = EDUCATION[1];

  const backHref =
    persona === "all"
      ? "/"
      : persona === "sde"
      ? "/p1/"
      : persona === "fde"
      ? "/p2/"
      : "/p3/";

  // Main portfolio shows the combined resume with flagship best projects;
  // each persona route (/p1, /p2, /p3) renders only its track's projects.
  const sheetProjects: Project[] =
    persona === "all"
      ? FEATURED_PROJECT_IDS.map((id) => PROJECTS.find((p) => p.id === id)).filter(
          (p): p is Project => p !== undefined
        )
      : PROJECTS.filter((p) => p.track === config.projectTrack);

  return (
    <div className="mx-auto max-w-[960px] px-4 pb-24 pt-10 sm:px-8 print:max-w-none print:p-0">
      {/* Toolbar: Back + Print only (no PDF download button) */}
      <div
        data-no-print="true"
        className="mb-7 flex flex-wrap items-center justify-between gap-3 print:hidden"
      >
        <Link
          href={backHref}
          className="inline-flex h-10 items-center gap-2 border border-[var(--line-strong)] bg-[var(--ink)] px-4 font-mono text-xs uppercase tracking-[0.12em] text-[var(--paper)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to website</span>
        </Link>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex h-10 items-center gap-2 border border-[var(--line-strong)] bg-[var(--ink)] px-4 font-mono text-xs uppercase tracking-[0.12em] text-[var(--paper)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <Printer className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Print</span>
        </button>
      </div>

      {/* Centered Dark-Mode A4 Sheet */}
      <article className="grid gap-9 border border-[var(--line-strong)] bg-[var(--stage)] p-7 text-[var(--paper-80)] sm:p-14 print:border-0 print:bg-white print:p-0 print:text-black">
        {/* Document Header */}
        <header className="grid gap-3 border-b border-[var(--line-strong)] pb-7 print:border-black/25">
          <h1 className="display-heading text-[clamp(46px,6vw,84px)] text-[var(--paper)] print:text-black">
            {PROFILE.name}
          </h1>
          <p className="font-mono text-xs uppercase tracking-[0.1em] text-[var(--accent)] print:text-black">
            {config.headline}
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-xs text-[var(--paper-80)] print:text-black/80">
            <li>
              <a href={`mailto:${PROFILE.email}`} className="hover:text-[var(--accent)]">
                {PROFILE.email}
              </a>
            </li>
            <li>{PROFILE.location}</li>
            <li>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--accent)]"
              >
                github.com/Akashk2102
              </a>
            </li>
            <li>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--accent)]"
              >
                linkedin.com/in/akash-k2125
              </a>
            </li>
          </ul>
        </header>

        {/* Profile */}
        <section className="grid gap-3">
          <h2 className="border-b border-[var(--line)] pb-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--paper)] print:border-black/20 print:text-black">
            Profile
          </h2>
          <p className="text-sm leading-relaxed">{config.tagline}</p>
        </section>

        {/* Open Source */}
        <section className="grid gap-4">
          <h2 className="border-b border-[var(--line)] pb-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--paper)] print:border-black/20 print:text-black">
            Open Source Contributions
          </h2>
          {OPEN_SOURCE.map((item) => (
            <div key={item.title} className="grid gap-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-[var(--paper)] print:text-black">
                <h3 className="display-heading text-2xl">{item.title}</h3>
                <p className="font-mono text-xs text-[var(--accent)] print:text-black">
                  {item.status}
                </p>
              </div>
              <p className="font-mono text-xs text-[var(--paper-60)] print:text-black/70">
                {item.repo}
              </p>
              <p className="text-sm leading-relaxed">{item.summary}</p>
            </div>
          ))}
        </section>

        {/* Education */}
        <section className="grid gap-4">
          <h2 className="border-b border-[var(--line)] pb-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--paper)] print:border-black/20 print:text-black">
            Education
          </h2>
          {[btech, pu].map((edu) => (
            <div key={edu.institution} className="grid gap-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-[var(--paper)] print:text-black">
                <h3 className="display-heading text-2xl">{edu.degree}</h3>
                <p className="font-mono text-xs text-[var(--paper-60)] print:text-black/70">
                  {edu.period}
                </p>
              </div>
              <p className="font-mono text-xs text-[var(--paper-60)] print:text-black/75">
                {edu.institution} · {edu.score}
              </p>
            </div>
          ))}
        </section>

        {/* Flagship / Track Projects */}
        <section className="grid gap-5">
          <h2 className="border-b border-[var(--line)] pb-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--paper)] print:border-black/20 print:text-black">
            Selected Projects
          </h2>
          {sheetProjects.map((project) => (
            <div key={project.id} className="grid gap-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-[var(--paper)] print:text-black">
                <h3 className="display-heading text-2xl">{project.title}</h3>
                <p className="font-mono text-xs text-[var(--accent)] print:text-black">
                  {project.trackLabel}
                </p>
              </div>
              <p className="font-mono text-xs text-[var(--paper-60)] print:text-black/70">
                {project.stack.slice(0, 5).join(" · ")}
              </p>
              <p className="text-sm leading-relaxed">
                {project.summary} {project.architecture[0]}
              </p>
            </div>
          ))}
        </section>

        {/* Concise Technical Skills */}
        <section className="grid gap-3">
          <h2 className="border-b border-[var(--line)] pb-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--paper)] print:border-black/20 print:text-black">
            Technical Skills
          </h2>
          <dl className="grid gap-2.5 text-sm">
            {config.skills.map((group) => (
              <div
                key={group.category}
                className="grid grid-cols-1 gap-1 sm:grid-cols-[200px_1fr] sm:gap-4"
              >
                <dt className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--paper)] print:text-black">
                  {group.category}
                </dt>
                <dd>{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Certifications */}
        <section className="grid gap-3">
          <h2 className="border-b border-[var(--line)] pb-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--paper)] print:border-black/20 print:text-black">
            Certifications
          </h2>
          <ul className="space-y-1.5 text-sm">
            {CERTIFICATIONS.map((cert) => (
              <li key={`${cert.issuer}-${cert.title}`} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[var(--accent)] print:bg-black" />
                <span>
                  <strong className="font-medium text-[var(--paper)] print:text-black">
                    {cert.title}
                  </strong>{" "}
                  — {cert.issuer} {cert.date ? `(${cert.date})` : ""}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  );
}
