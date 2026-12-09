import { ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react";
import {
  PROFILE,
  RESUME_TRACKS,
  getPersonaConfig,
  getPrimaryResumeForPersona,
  type PortfolioPersonaKey,
} from "@/data/portfolio";
import { CopyEmailButton } from "./CopyEmailButton";

interface ContactFooterProps {
  persona?: PortfolioPersonaKey;
}

export function ContactFooter({ persona = "all" }: ContactFooterProps) {
  const config = getPersonaConfig(persona);
  const primaryResume = getPrimaryResumeForPersona(persona);
  const orderedResumes = primaryResume
    ? [primaryResume, ...RESUME_TRACKS.filter((track) => track.id !== primaryResume.id)]
    : RESUME_TRACKS;

  return (
    <>
      <section id="contact" className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                  Get in Touch
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                  {config.contactHeading}
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-muted)]">
                  {config.contactDescription}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex h-11 items-center gap-2 rounded-lg bg-[var(--text-primary)] px-5 text-sm font-medium text-[var(--bg)] transition-opacity hover:opacity-90"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>{PROFILE.email}</span>
                  </a>

                  <CopyEmailButton variant="pill" />

                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
                  <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Download Role-Tailored Resumes
                  </div>
                  <div className="mt-3 space-y-2">
                    {orderedResumes.map((track) => {
                      const isPrimary = primaryResume?.id === track.id;
                      return (
                        <a
                          key={track.id}
                          href={track.href}
                          download={track.filename}
                          className={`group flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-sm font-medium transition-colors ${
                            isPrimary
                              ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                              : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <span>{track.label}</span>
                            {isPrimary && (
                              <span className="rounded border border-[var(--accent-border)] bg-[var(--bg)] px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--accent)]">
                                Primary
                              </span>
                            )}
                          </span>
                          <Download
                            className={`h-4 w-4 transition-colors ${
                              isPrimary
                                ? "text-[var(--accent)]"
                                : "text-[var(--text-muted)] group-hover:text-[var(--accent)]"
                            }`}
                            aria-hidden="true"
                          />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[var(--border)] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <p className="font-mono text-xs text-[var(--text-muted)]">
            Built by {PROFILE.name} · {PROFILE.shortLocation}
          </p>
          <p className="font-mono text-xs text-[var(--text-muted)]">
            {PROFILE.batchBadge} · Dayananda Sagar University
          </p>
        </div>
      </footer>
    </>
  );
}
