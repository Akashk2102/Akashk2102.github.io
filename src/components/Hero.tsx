"use client";

import { motion } from "framer-motion";
import {
  ArrowDownRight,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import {
  PROFILE,
  getPersonaConfig,
  getPrimaryResumeForPersona,
  type PortfolioPersonaKey,
} from "@/data/portfolio";
import { CopyEmailButton } from "./CopyEmailButton";
import { ResumeMenu } from "./ResumeMenu";

interface HeroProps {
  persona?: PortfolioPersonaKey;
}

export function Hero({ persona = "all" }: HeroProps) {
  const config = getPersonaConfig(persona);
  const primaryResume = getPrimaryResumeForPersona(persona);

  return (
    <section className="relative border-b border-[var(--border)] bg-engineering-grid">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="max-w-3xl"
        >
          {/* Meta Badges */}
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-xs text-[var(--text-secondary)]">
              <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              {PROFILE.shortLocation}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 font-mono text-xs font-medium text-[var(--accent)]">
              <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
              {PROFILE.batchBadge} · {PROFILE.cgpaBadge}
            </span>
          </div>

          {/* Name & Headline */}
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            {PROFILE.name}
          </h1>
          <p className="mt-3 text-lg font-medium text-[var(--text-secondary)] sm:text-xl">
            {config.headline}
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-muted)]">
            {config.tagline}
          </p>

          {/* Primary CTAs & Social Links */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-[var(--text-primary)] px-5 text-sm font-medium text-[var(--bg)] transition-opacity hover:opacity-90"
            >
              <span>View Projects</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            {primaryResume ? (
              <a
                href={primaryResume.href}
                download={primaryResume.filename}
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-4 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--surface-subtle)]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            ) : (
              <ResumeMenu variant="primary" align="left" />
            )}

            <div className="flex flex-wrap items-center gap-2 sm:ml-1">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                title="GitHub"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                title="LinkedIn"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label={`Email ${PROFILE.email}`}
                title={PROFILE.email}
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
              <CopyEmailButton variant="icon" />
            </div>
          </div>
        </motion.div>

        {/* 4-Item Engineering Highlights Strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.08, ease: "easeOut" }}
          className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {config.highlights.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)]/95 p-4"
            >
              <div className="font-mono text-xs font-semibold text-[var(--accent)]">
                {item.title}
              </div>
              <p className="mt-1.5 text-sm leading-snug text-[var(--text-secondary)]">
                {item.description}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
