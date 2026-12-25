"use client";

import { ArrowUpRight, Award, GitPullRequest, GraduationCap, Terminal as TerminalIcon } from "lucide-react";
import { CERTIFICATIONS, EDUCATION, OPEN_SOURCE } from "@/data/portfolio";
import { useTerminal } from "@/lib/terminal-context";

const LAB_SHORTCUTS = [
  { name: "whoami", tag: "Identity · DSU 2027 · CGPA 8.38", command: "whoami" },
  { name: "cat opensource.log", tag: "TensorPass AI Connect · PR #700 & Issue #704", command: "cat opensource.log" },
  { name: "cat projects/velocityseat", tag: "Redis Lua Locks · PostgreSQL ACID · Kafka", command: "cat projects/velocityseat" },
  { name: "cat projects/supportops", tag: "OpenAI/Gemini RAG · HITL Queue · 26 Tests", command: "cat projects/supportops" },
  { name: "cat certs.txt", tag: "AWS Cloud Architecting & Foundations · Infosys", command: "cat certs.txt" },
  { name: "resumes", tag: "SDE · FDE · AI/ML Tailored PDF Tracks", command: "resumes" },
];

export function CredentialsSection() {
  const { openTerminal } = useTerminal();

  return (
    <section
      id="credentials"
      className="border-b border-[var(--line)] bg-[var(--ink)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-11">
        {/* Header */}
        <div className="border-b border-[var(--line)] pb-10">
          <p className="mono-label text-[var(--accent)]">
            [ 03 / 04 ] · CREDENTIALS, OPEN SOURCE &amp; INTERACTIVE LAB
          </p>
          <h2 className="display-heading mt-4 text-[clamp(44px,6vw,88px)] text-[var(--paper)]">
            ACADEMIC RECORD, OSS &amp; SHELL.
          </h2>
        </div>

        {/* 1px Grid: Education + Verified Certifications */}
        <div className="mt-10 grid grid-cols-1 gap-px border border-[var(--line)] bg-[var(--line)] lg:grid-cols-12">
          {/* Education Card */}
          <div className="bg-[var(--ink)] p-6 lg:col-span-5">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--paper-60)]">
              <GraduationCap className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              <span>Academic Record</span>
            </div>

            <div className="mt-5 divide-y divide-[var(--line)] border-t border-[var(--line)]">
              {EDUCATION.map((edu) => (
                <div key={edu.institution} className="py-4">
                  <h3 className="font-mono text-sm font-semibold text-[var(--paper)]">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--paper-60)]">{edu.institution}</p>
                  <div className="mt-3 flex flex-wrap gap-2 font-mono text-xs">
                    <span className="border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 text-[var(--accent)]">
                      {edu.score}
                    </span>
                    <span className="border border-[var(--line)] bg-[var(--panel)] px-2.5 py-0.5 text-[var(--paper-80)]">
                      {edu.period}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Card */}
          <div className="bg-[var(--ink)] p-6 lg:col-span-7">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--paper-60)]">
              <Award className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              <span>Verified Certifications</span>
            </div>

            <ul className="mt-5 divide-y divide-[var(--line)] border-t border-[var(--line)]">
              {CERTIFICATIONS.map((cert) => (
                <li
                  key={`${cert.issuer}-${cert.title}`}
                  className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <div className="font-mono text-sm font-medium text-[var(--paper)]">
                      {cert.url ? (
                        <a
                          href={cert.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 hover:text-[var(--accent)]"
                        >
                          <span>{cert.title}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent)]" />
                        </a>
                      ) : (
                        cert.title
                      )}
                    </div>
                    <div className="text-xs text-[var(--paper-60)]">{cert.issuer}</div>
                  </div>
                  {cert.date && (
                    <span className="shrink-0 font-mono text-xs uppercase text-[var(--accent)]">
                      {cert.date}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* External Open Source Contributions */}
        <div className="mt-8 border border-[var(--line)] bg-[var(--stage)] p-6">
          <div className="flex items-center justify-between gap-2 border-b border-[var(--line)] pb-3">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--paper)]">
              <GitPullRequest className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              <span>External Open Source Contributions</span>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
              GitHub Verified
            </span>
          </div>

          <div className="mt-4 space-y-4">
            {OPEN_SOURCE.map((contrib) => (
              <div
                key={contrib.title}
                className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-sm font-semibold text-[var(--paper)]">
                      {contrib.title}
                    </span>
                    <span className="border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--accent)]">
                      {contrib.status}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--paper-80)]">
                    {contrib.summary}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap gap-2">
                  <a
                    href={contrib.prUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 border border-[var(--line-strong)] bg-[var(--ink)] px-3.5 font-mono text-xs uppercase tracking-[0.1em] text-[var(--paper)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <span>PR #700</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  {contrib.issueUrl && (
                    <a
                      href={contrib.issueUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-1.5 border border-[var(--line-strong)] bg-[var(--ink)] px-3.5 font-mono text-xs uppercase tracking-[0.1em] text-[var(--paper)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <span>Issue #704</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Lab / Terminal Shortcuts */}
        <div className="mt-14">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mono-label text-[var(--accent)]">INTERACTIVE CLI // RUNNABLE COMMANDS</p>
              <h3 className="display-heading mt-2 text-4xl text-[var(--paper)] sm:text-5xl">
                INSPECT IN TERMINAL.
              </h3>
            </div>
            <button
              type="button"
              onClick={() => openTerminal("help")}
              className="inline-flex h-11 items-center gap-2 border border-[var(--accent)] bg-[var(--accent)] px-4 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[var(--ink)] transition-opacity hover:opacity-90"
            >
              <TerminalIcon className="h-4 w-4" aria-hidden="true" />
              <span>Open Terminal</span>
            </button>
          </div>

          <ul className="mt-6 divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {LAB_SHORTCUTS.map((item) => (
              <li key={item.command}>
                <button
                  type="button"
                  onClick={() => openTerminal(item.command)}
                  className="group flex w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:bg-[var(--stage)] sm:px-3"
                >
                  <span className="font-mono text-sm font-semibold text-[var(--paper)] group-hover:text-[var(--accent)] sm:text-base">
                    $ {item.name}
                  </span>
                  <span className="hidden flex-1 border-b border-dashed border-[var(--line)] md:block" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--paper-60)]">
                    {item.tag}
                  </span>
                  <span className="font-mono text-sm text-[var(--accent)]" aria-hidden="true">
                    →
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
