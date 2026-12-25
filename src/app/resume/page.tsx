import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Download, GitPullRequest } from "lucide-react";
import { ContactFooter } from "@/components/ContactFooter";
import { Navbar } from "@/components/Navbar";
import {
  CERTIFICATIONS,
  EDUCATION,
  OPEN_SOURCE,
  PROFILE,
  PROJECTS,
  RESUME_TRACKS,
  SKILL_CATEGORIES,
} from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Resumes & Engineering Dossier — Akash K",
  description:
    "Download role-tailored PDF resumes (SDE/Backend, FDE/Integrations, AI/ML) or inspect Akash K's verified credentials and projects.",
};

export default function ResumePage() {
  const btech = EDUCATION[0];

  return (
    <div className="min-h-screen bg-[var(--ink)] text-[var(--paper)]">
      <Navbar />

      <main className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 lg:px-11">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--paper-60)] transition-colors hover:text-[var(--accent)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Portfolio</span>
          </Link>
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
            CURATED DOSSIER // 3 TAILORED TRACKS
          </span>
        </div>

        <header className="border-b border-[var(--line)] py-10">
          <h1 className="display-heading text-[clamp(48px,6.5vw,98px)] text-[var(--paper)]">
            RESUMES &amp; CREDENTIALS HUB.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--paper-80)]">
            Role-specific PDF resumes built from the same verified source data—tailored for
            Software Engineering (Backend &amp; Distributed Systems), Forward Deployed / Integration
            Engineering, and Applied AI / ML roles.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-px border border-[var(--line)] bg-[var(--line)] md:grid-cols-3">
            {RESUME_TRACKS.map((track, idx) => (
              <a
                key={track.id}
                href={track.href}
                download={track.filename}
                className="group flex flex-col justify-between bg-[var(--stage)] p-6 transition-colors hover:bg-[var(--panel)]"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em]">
                    <span className="text-[var(--accent)]">TRACK 0{idx + 1}</span>
                    <Download className="h-4 w-4 text-[var(--paper-40)] group-hover:text-[var(--accent)]" />
                  </div>
                  <h2 className="display-heading mt-3 text-3xl text-[var(--paper)] group-hover:text-[var(--accent)]">
                    {track.label}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--paper-60)]">
                    {track.description}
                  </p>
                </div>
                <div className="mt-5 border-t border-[var(--line)] pt-3 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--paper-80)] group-hover:text-[var(--accent)]">
                  Download {track.filename} ↓
                </div>
              </a>
            ))}
          </div>
        </header>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <section className="space-y-8 lg:col-span-8">
            <div className="border border-[var(--line)] bg-[var(--stage)] p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent)]">
                <GitPullRequest className="h-4 w-4" />
                <span>External Open Source</span>
              </div>
              {OPEN_SOURCE.map((item) => (
                <div key={item.title} className="mt-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-sm font-semibold text-[var(--paper)]">
                      {item.title} ({item.status})
                    </span>
                    <a
                      href={item.prUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-[var(--accent)] hover:underline"
                    >
                      GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                  <p className="mt-1.5 text-sm text-[var(--paper-80)]">{item.summary}</p>
                </div>
              ))}
            </div>

            <div className="border border-[var(--line)] bg-[var(--ink)] p-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
                Selected Engineering Case Studies (9 Repositories)
              </h2>
              <ul className="mt-4 divide-y divide-[var(--line)]">
                {PROJECTS.map((project) => (
                  <li key={project.id} className="py-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <Link
                        href={`/projects/${project.id}/`}
                        className="font-mono text-sm font-semibold text-[var(--paper)] hover:text-[var(--accent)]"
                      >
                        {project.title} — {project.subtitle}
                      </Link>
                      <span className="font-mono text-[11px] uppercase text-[var(--accent)]">
                        {project.trackLabel}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--paper-60)]">
                      {project.architecture[0]}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <aside className="space-y-6 lg:col-span-4">
            <div className="border border-[var(--line)] bg-[var(--stage)] p-5">
              <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent)]">
                Education &amp; Contact
              </h2>
              <p className="mt-3 font-mono text-sm font-semibold text-[var(--paper)]">
                {btech.degree}
              </p>
              <p className="mt-1 text-xs text-[var(--paper-60)]">
                {btech.institution} · {btech.period}
              </p>
              <p className="mt-2 font-mono text-xs text-[var(--accent)]">{btech.score}</p>
              <p className="mt-3 border-t border-[var(--line)] pt-3 font-mono text-xs text-[var(--paper-80)]">
                {PROFILE.email}
              </p>
            </div>

            <div className="border border-[var(--line)] bg-[var(--stage)] p-5">
              <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent)]">
                Verified Certifications
              </h2>
              <ul className="mt-3 space-y-2.5">
                {CERTIFICATIONS.map((c) => (
                  <li key={`${c.issuer}-${c.title}`} className="text-xs">
                    <div className="font-mono font-medium text-[var(--paper)]">{c.title}</div>
                    <div className="text-[var(--paper-60)]">
                      {c.issuer} · {c.date ?? "Verified"}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-[var(--line)] bg-[var(--stage)] p-5">
              <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent)]">
                Core Skill Groups
              </h2>
              <div className="mt-3 space-y-3">
                {SKILL_CATEGORIES.map((group) => (
                  <div key={group.category}>
                    <div className="font-mono text-[11px] text-[var(--paper)]">
                      {group.category}
                    </div>
                    <div className="mt-1 text-xs text-[var(--paper-60)]">
                      {group.items.join(", ")}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </main>

      <ContactFooter />
    </div>
  );
}
