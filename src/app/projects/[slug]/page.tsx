import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Github, Layers } from "lucide-react";
import { ContactFooter } from "@/components/ContactFooter";
import { Navbar } from "@/components/Navbar";
import { ProjectCover } from "@/components/visuals/ProjectCover";
import { PROJECTS } from "@/data/portfolio";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.id === slug);
  if (!project) {
    return { title: "Project Not Found — Akash K" };
  }
  return {
    title: `${project.title} — Case Study | Akash K`,
    description: project.summary,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((p) => p.id === slug);
  if (index === -1) notFound();

  const project = PROJECTS[index];
  const prevProject = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <div className="min-h-screen bg-[var(--ink)] text-[var(--paper)]">
      <Navbar />

      <main className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 lg:px-11">
        {/* Back Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-6">
          <Link
            href="/projects/"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--paper-60)] transition-colors hover:text-[var(--accent)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back</span>
          </Link>

          <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
            CASE STUDY // {String(index + 1).padStart(2, "0")} OF{" "}
            {String(PROJECTS.length).padStart(2, "0")}
          </span>
        </div>

        {/* Hero Title & Metadata */}
        <header className="grid grid-cols-1 gap-8 border-b border-[var(--line)] py-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
              {project.trackLabel}
            </span>
            <h1 className="display-heading mt-5 text-[clamp(48px,6.5vw,104px)] text-[var(--paper)]">
              {project.title}
            </h1>
            <p className="mt-2 font-mono text-xs uppercase tracking-[0.1em] text-[var(--paper-60)]">
              {project.subtitle}
            </p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--paper-80)]">
              {project.summary}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 border border-[var(--accent)] bg-[var(--accent)] px-5 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[var(--ink)] transition-opacity hover:opacity-90"
                >
                  <Github className="h-4 w-4" />
                  <span>View Source on GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              <Link
                href={
                  project.track === "backend"
                    ? "/p1/resume/"
                    : project.track === "fde"
                    ? "/p2/resume/"
                    : project.track === "aiml"
                    ? "/p3/resume/"
                    : "/p4/resume/"
                }
                className="inline-flex h-11 items-center gap-2 border border-[var(--line-strong)] bg-[var(--ink)] px-5 font-mono text-xs uppercase tracking-[0.1em] text-[var(--paper)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span>Track Resume</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ProjectCover project={project} showCaseStudyLink={false} />

            <div className="mt-5 border border-[var(--line)] bg-[var(--stage)] p-5">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--paper-60)]">
                <CheckCircle2 className="h-4 w-4 text-[var(--accent)]" />
                <span>Verified Metrics &amp; Proofs</span>
              </div>
              <ul className="mt-3 space-y-2 font-mono text-xs text-[var(--paper)]">
                {project.verifiedMetrics.map((metric) => (
                  <li key={metric} className="flex items-start gap-2">
                    <span className="text-[var(--accent)]">✓</span>
                    <span>{metric}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </header>

        {/* Deep Dive Grid */}
        <div className="grid grid-cols-1 gap-px border border-[var(--line)] bg-[var(--line)] lg:grid-cols-12">
          <div className="bg-[var(--ink)] p-7 lg:col-span-5">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
              01 // Problem &amp; Constraint
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--paper-80)]">
              {project.problem}
            </p>

            <div className="mt-8 border-t border-[var(--line)] pt-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--paper-60)]">
                Complete Stack
              </h3>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="border border-[var(--line)] bg-[var(--panel)] px-2.5 py-1 font-mono text-[11px] text-[var(--paper-80)]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-[var(--ink)] p-7 lg:col-span-7">
            <h2 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
              <Layers className="h-4 w-4" />
              <span>02 // Architecture &amp; Engineering Decisions</span>
            </h2>
            <ul className="mt-5 space-y-4">
              {project.architecture.map((step, i) => (
                <li
                  key={step}
                  className="border border-[var(--line)] bg-[var(--stage)] p-4 text-sm leading-relaxed text-[var(--paper-80)]"
                >
                  <span className="mr-2 font-mono text-xs font-bold text-[var(--accent)]">
                    [{String(i + 1).padStart(2, "0")}]
                  </span>
                  {step}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Previous / Next Navigation */}
        <nav
          aria-label="Adjacent Case Studies"
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          <Link
            href={`/projects/${prevProject.id}/`}
            className="group flex items-center justify-between border border-[var(--line)] bg-[var(--stage)] p-5 transition-colors hover:border-[var(--accent)]"
          >
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--paper-40)]">
                ← Previous System
              </div>
              <div className="display-heading mt-1 text-3xl text-[var(--paper)] group-hover:text-[var(--accent)]">
                {prevProject.title}
              </div>
            </div>
            <ArrowLeft className="h-4 w-4 text-[var(--paper-40)] group-hover:text-[var(--accent)]" />
          </Link>

          <Link
            href={`/projects/${nextProject.id}/`}
            className="group flex items-center justify-between border border-[var(--line)] bg-[var(--stage)] p-5 text-right transition-colors hover:border-[var(--accent)]"
          >
            <ArrowRight className="h-4 w-4 text-[var(--paper-40)] group-hover:text-[var(--accent)]" />
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--paper-40)]">
                Next System →
              </div>
              <div className="display-heading mt-1 text-3xl text-[var(--paper)] group-hover:text-[var(--accent)]">
                {nextProject.title}
              </div>
            </div>
          </Link>
        </nav>
      </main>

      <ContactFooter />
    </div>
  );
}
