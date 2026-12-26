"use client";

import Link from "next/link";
import { ArrowUpRight, FileText, Github, Linkedin, Mail } from "lucide-react";
import {
  FEATURED_PROJECT_IDS,
  PROFILE,
  PROJECTS,
  getPersonaConfig,
  getPersonaResumeHref,
  type PortfolioPersonaKey,
} from "@/data/portfolio";
import { useTerminal } from "@/lib/terminal-context";
import { CopyEmailButton } from "./CopyEmailButton";
import { DitherCanvas } from "./visuals/DitherCanvas";

interface ContactFooterProps {
  persona?: PortfolioPersonaKey;
}

export function ContactFooter({ persona = "all" }: ContactFooterProps) {
  const config = getPersonaConfig(persona);
  const { openTerminal } = useTerminal();

  const resumeHref = getPersonaResumeHref(persona);

  const footerProjects = FEATURED_PROJECT_IDS.map((id) =>
    PROJECTS.find((p) => p.id === id)
  ).filter((p): p is NonNullable<typeof p> => p !== undefined);

  return (
    <>
      <section
        id="contact"
        className="relative overflow-hidden border-b border-[var(--line)] bg-[var(--ink)] py-20 sm:py-24"
      >
        {/* Subtle Horizon Dither Canvas Backdrop */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-56 opacity-40"
          aria-hidden="true"
        >
          <DitherCanvas variant="ridges" cellSize={6} interactive={false} />
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-11">
          <p className="mono-label text-[var(--accent)]">[ 04 / 04 ] · CONTACT</p>
          <h2 className="display-heading mt-4 text-[clamp(44px,6vw,92px)] text-[var(--paper)]">
            {config.contactHeading}
          </h2>

          {/* Oversized Direct Email Link */}
          <a
            href={`mailto:${PROFILE.email}`}
            className="group mt-6 inline-flex max-w-full flex-wrap items-center gap-3 border-b border-[var(--line-strong)] pb-3 font-mono text-xl text-[var(--paper)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] sm:text-3xl"
          >
            <span className="break-all">{PROFILE.email}</span>
            <ArrowUpRight className="h-6 w-6 shrink-0 text-[var(--accent)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Direct Channels */}
            <div className="space-y-6 lg:col-span-6">
              <p className="max-w-xl text-sm leading-relaxed text-[var(--paper-80)]">
                {config.contactDescription}
              </p>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex h-11 items-center gap-2 border border-[var(--accent)] bg-[var(--accent)] px-5 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[var(--ink)] transition-opacity hover:opacity-90"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send Email</span>
                </a>

                <CopyEmailButton variant="pill" />

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-1.5 border border-[var(--line-strong)] bg-[var(--ink)] px-4 font-mono text-xs uppercase tracking-[0.1em] text-[var(--paper)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-1.5 border border-[var(--line-strong)] bg-[var(--ink)] px-4 font-mono text-xs uppercase tracking-[0.1em] text-[var(--paper)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Browser Web Resume Box (no download button) */}
            <div className="border border-[var(--line-strong)] bg-[var(--stage)] p-6 lg:col-span-6">
              <div className="flex items-center justify-between border-b border-[var(--line)] pb-2.5 font-mono text-xs uppercase tracking-[0.12em] text-[var(--paper-60)]">
                <span>Web Resume // In Browser</span>
                <span className="text-[var(--accent)]">{config.badgeLabel}</span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[var(--paper-80)]">
                {persona === "all"
                  ? "View the combined web resume showcasing flagship projects across Distributed Systems, Integrations, and Applied AI — printable straight from your browser."
                  : `View the dedicated ${config.navLabel} web resume inside the browser, curated specifically for this engineering track.`}
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <Link
                  href={resumeHref}
                  className="inline-flex h-11 items-center gap-2 bg-[var(--paper)] px-5 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[var(--ink)] transition-colors hover:bg-[var(--accent)]"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>View Resume</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/projects/"
                  className="inline-flex h-11 items-center gap-2 border border-[var(--line-strong)] bg-[var(--ink)] px-4 font-mono text-xs uppercase tracking-[0.1em] text-[var(--paper)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <span>All Projects ({String(PROJECTS.length).padStart(2, "0")})</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Giant Display Footer */}
      <footer className="bg-[var(--ink)] pt-12">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-11">
          <div className="grid grid-cols-1 gap-8 border-b border-[var(--line)] pb-12 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <span className="inline-flex h-8 w-8 items-center justify-center border border-[var(--accent)] bg-[var(--accent)] font-wordmark text-xs font-bold text-[var(--ink)]">
                AK
              </span>
              <p className="mt-4 font-mono text-xs uppercase tracking-[0.1em] text-[var(--paper)]">
                Akash K · Software Engineer
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--paper-60)]">
                Concurrency-safe Java/Spring Boot backends, FastAPI webhooks &amp; evaluated ML/RAG
                pipelines. Built in Bengaluru.
              </p>
            </div>

            <nav aria-label="Case Studies">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                01 // Systems
              </p>
              <ul className="mt-3 space-y-1.5 font-mono text-xs text-[var(--paper-80)]">
                {footerProjects.map((p) => (
                  <li key={p.id}>
                    <Link
                      href={`/projects/${p.id}/`}
                      className="transition-colors hover:text-[var(--accent)]"
                    >
                      {p.title}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/projects/"
                    className="text-[var(--accent)] transition-colors hover:underline"
                  >
                    All projects ({String(PROJECTS.length).padStart(2, "0")}) →
                  </Link>
                </li>
              </ul>
            </nav>

            <nav aria-label="Connect">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                02 // Network
              </p>
              <ul className="mt-3 space-y-1.5 font-mono text-xs text-[var(--paper-80)]">
                <li>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[var(--accent)]"
                  >
                    GitHub ↗
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[var(--accent)]"
                  >
                    LinkedIn ↗
                  </a>
                </li>
                <li>
                  <a href={`mailto:${PROFILE.email}`} className="hover:text-[var(--accent)]">
                    Email ↗
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openTerminal("help")}
                    className="text-left text-[var(--accent)] hover:underline"
                  >
                    Launch Terminal &gt;_
                  </button>
                </li>
              </ul>
            </nav>

            <nav aria-label="Resumes and Tracks">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                03 // Resume &amp; Views
              </p>
              <ul className="mt-3 space-y-1.5 font-mono text-xs text-[var(--paper-80)]">
                <li>
                  <Link href={resumeHref} className="hover:text-[var(--accent)]">
                    View Web Resume
                  </Link>
                </li>
                <li>
                  <Link href="/p1/" className="hover:text-[var(--accent)]">
                    SDE Track (/p1)
                  </Link>
                </li>
                <li>
                  <Link href="/p2/" className="hover:text-[var(--accent)]">
                    FDE Track (/p2)
                  </Link>
                </li>
                <li>
                  <Link href="/p3/" className="hover:text-[var(--accent)]">
                    AI/ML Track (/p3)
                  </Link>
                </li>
                <li>
                  <Link href="/p4/" className="hover:text-[var(--accent)]">
                    Vector DB Track (/p4)
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          <div className="overflow-hidden py-8 text-center select-none">
            <p
              aria-hidden="true"
              className="wordmark-text text-[clamp(48px,13vw,180px)] font-extrabold leading-[0.84] tracking-[-0.05em] text-[var(--paper)] opacity-90"
            >
              AKASH <span className="text-[var(--accent)]">K</span>
            </p>
          </div>

          <div className="flex flex-col items-start justify-between gap-2 border-t border-[var(--line)] py-4 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--paper-40)] sm:flex-row sm:items-center">
            <span>© {new Date().getFullYear()} {PROFILE.name} — {PROFILE.location}</span>
            <span>All {PROJECTS.length} Systems Verified on GitHub</span>
          </div>
        </div>
      </footer>
    </>
  );
}
