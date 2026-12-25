import { ArrowUpRight, Award, GitPullRequest, GraduationCap } from "lucide-react";
import { CERTIFICATIONS, EDUCATION, OPEN_SOURCE } from "@/data/portfolio";

export function CredentialsSection() {
  return (
    <section id="credentials" className="border-b border-[var(--border)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          {/* Education Timeline */}
          <div>
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span>Education</span>
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)]">
              Academic Background
            </h2>

            <div className="mt-6 space-y-4">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.institution}
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base font-semibold text-[var(--text-primary)]">
                        {edu.institution}
                      </h3>
                      <p className="mt-1 text-sm text-[var(--text-secondary)]">{edu.degree}</p>
                    </div>
                    <span className="inline-flex items-center rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--accent)]">
                      {edu.score}
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-[var(--text-muted)]">
                    <span>{edu.period}</span>
                    {edu.location && <span>· {edu.location}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Verified Certifications */}
          <div>
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              <Award className="h-4 w-4" aria-hidden="true" />
              <span>Credentials</span>
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)]">
              Verified Certifications
            </h2>

            <div className="mt-6 space-y-3">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="flex items-center justify-between gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4"
                >
                  <div>
                    <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                      {cert.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                      {cert.issuer}
                      {cert.date ? ` · ${cert.date}` : ""}
                    </p>
                  </div>
                  {cert.url ? (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
                    >
                      <span>Verify</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="shrink-0 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                      Completed
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Open-Source Contributions */}
        <div className="mt-10">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            <GitPullRequest className="h-4 w-4" aria-hidden="true" />
            <span>Open Source</span>
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            External Contributions
          </h2>

          <div className="mt-6 space-y-4">
            {OPEN_SOURCE.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:flex-row sm:items-center"
              >
                <div className="max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-medium text-[var(--accent)]">
                      {item.repo}
                    </span>
                    <span className="rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--accent)]">
                      {item.status}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-base font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.summary}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <a
                    href={item.prUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
                  >
                    <span>View PR</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  {item.issueUrl && (
                    <a
                      href={item.issueUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
                    >
                      <span>View Issue</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
