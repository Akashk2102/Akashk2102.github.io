import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ContactFooter } from "@/components/ContactFooter";
import { Navbar } from "@/components/Navbar";
import { PROJECTS } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "All Projects — Akash K",
  description:
    "Complete engineering index of all 11 repositories across Distributed Java/Spring Boot backends, FastAPI integrations, AI Memory systems, and Applied AI/ML pipelines.",
};

export default function AllProjectsPage() {
  return (
    <div className="min-h-screen bg-[var(--ink)] text-[var(--paper)]">
      <Navbar />

      <main className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:px-11">
        <header className="pb-12">
          <p className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[var(--paper-80)]">
            <span className="h-2 w-2 bg-[var(--accent)]" aria-hidden="true" />
            <span>
              [ ALL PROJECTS ] · {String(PROJECTS.length).padStart(2, "0")}
            </span>
          </p>
          <h1 className="display-heading mt-5 text-[clamp(52px,7vw,116px)] text-[var(--paper)]">
            EVERY PROJECT,
            <br />
            END TO END.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--paper-80)]">
            Distributed transaction engines, webhook &amp; OAuth integration proxies, sub-4ms AI
            memory stores, and evaluated ML/RAG systems — each documented with its engineering
            constraints, architecture decisions, and automated test suites.
          </p>
        </header>

        <ol className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {PROJECTS.map((project, index) => (
            <li key={project.id}>
              <Link
                href={`/projects/${project.id}/`}
                className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 py-6 transition-colors hover:bg-[var(--stage)] sm:grid-cols-[56px_minmax(0,1.2fr)_200px_minmax(0,0.9fr)_36px] sm:gap-6 sm:px-4"
              >
                <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="display-heading text-3xl text-[var(--paper)] transition-colors group-hover:text-[var(--accent)] sm:text-4xl">
                  {project.title}
                </span>

                <span className="hidden font-mono text-xs uppercase tracking-[0.1em] text-[var(--paper-60)] sm:block">
                  {project.trackLabel}
                </span>

                <span className="hidden truncate font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--paper-40)] md:block">
                  {project.stack
                    .slice(0, 3)
                    .map((s) => `#${s.toLowerCase().replace(/\s+/g, "-")}`)
                    .join("  ")}
                </span>

                <ArrowRight
                  className="h-4 w-4 text-[var(--paper-40)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--accent)]"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ol>
      </main>

      <ContactFooter />
    </div>
  );
}
