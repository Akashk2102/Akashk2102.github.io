"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Terminal as TerminalIcon } from "lucide-react";
import {
  EDUCATION,
  PROFILE,
  getPersonaConfig,
  getPrimaryResumeForPersona,
  type PortfolioPersonaKey,
} from "@/data/portfolio";
import { useTerminal } from "@/lib/terminal-context";
import { CopyEmailButton } from "./CopyEmailButton";
import { ResumeMenu } from "./ResumeMenu";
import { DitherCanvas } from "./visuals/DitherCanvas";

const INDEX_LINKS = [
  { index: "01", label: "About & Stack", href: "#skills" },
  { index: "02", label: "Projects", href: "#projects" },
  { index: "03", label: "Credentials & OSS", href: "#credentials" },
  { index: "04", label: "Contact", href: "#contact" },
];

interface HeroProps {
  persona?: PortfolioPersonaKey;
}

export function Hero({ persona = "all" }: HeroProps) {
  const config = getPersonaConfig(persona);
  const primaryResume = getPrimaryResumeForPersona(persona);
  const btech = EDUCATION[0];
  const { openTerminal } = useTerminal();
  const [istTime, setIstTime] = useState("--:--:-- IST");

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date().toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        });
        setIstTime(`${now} IST`);
      } catch {
        setIstTime("BENGALURU IST");
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(id);
  }, []);

  const heroHeadline =
    persona === "sde"
      ? "CONCURRENCY-SAFE BACKEND SYSTEMS."
      : persona === "fde"
      ? "RELIABLE API & AI MIDDLEWARE."
      : persona === "aiml"
      ? "EVALUATED ML & RAG PIPELINES."
      : "SYSTEMS THAT SCALE UNDER LOAD.";

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[var(--line)] bg-[var(--ink)]"
    >
      <div className="hero-dots pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Centered Bayer-dithered interactive canvas on large screens */}
      <div
        className="pointer-events-auto relative mx-auto hidden max-w-[1440px] lg:block lg:h-0"
        aria-hidden="true"
      >
        <div className="lg:absolute lg:right-[14vw] lg:top-[128px] lg:h-[440px] lg:w-[440px] xl:h-[490px] xl:w-[490px]">
          <DitherCanvas variant="cluster" cellSize={5} interactive />
        </div>
      </div>

      <div className="relative z-10 mx-auto flex max-w-[1440px] flex-col justify-between px-4 pb-8 pt-6 sm:px-8 lg:min-h-[calc(100svh-74px)] lg:px-11">
        {/* Top Status Pill + 4-Column Monospace Telemetry Strip */}
        <div>
          <div className="flex justify-center">
            <a
              href="#contact"
              className="group inline-flex max-w-full items-center gap-3 border border-[var(--line-strong)] bg-[var(--ink)]/85 py-1 pl-1 pr-3 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors hover:border-[var(--accent)]"
            >
              <span className="flex h-6 items-center bg-[var(--accent)] px-2 font-wordmark text-[10px] font-bold text-[var(--ink)]">
                AK
              </span>
              <span className="truncate text-[var(--paper-80)]">
                {PROFILE.batchBadge} · {PROFILE.cgpaBadge} · OPEN FOR SWE / FDE / AI ROLES
              </span>
              <span className="hidden items-center gap-1 border-l border-[var(--line-strong)] pl-3 text-[var(--accent)] sm:inline-flex">
                Write <ArrowUpRight className="h-3 w-3" />
              </span>
            </a>
          </div>

          <dl className="mt-5 grid grid-cols-2 border-y border-[var(--line)] font-mono text-[11px] uppercase tracking-[0.11em] sm:grid-cols-4">
            <div className="py-3 pr-3">
              <dt className="sr-only">Engineer</dt>
              <dd className="text-[var(--paper)]">{PROFILE.name}</dd>
              <dd className="mt-0.5 text-[var(--paper-60)]">{btech.institution}</dd>
            </div>
            <div className="border-l border-[var(--line)] py-3 pl-3 sm:px-4">
              <dt className="sr-only">Location</dt>
              <dd className="text-[var(--paper)]">Bengaluru</dd>
              <dd className="mt-0.5 text-[var(--paper-60)]">Karnataka · India</dd>
            </div>
            <div className="border-t border-[var(--line)] py-3 pr-3 sm:border-l sm:border-t-0 sm:px-4">
              <dt className="sr-only">Track</dt>
              <dd className="text-[var(--paper)]">{config.badgeLabel}</dd>
              <dd className="mt-0.5 text-[var(--paper-60)]">Distributed · AI · APIs</dd>
            </div>
            <div className="flex items-center justify-between border-l border-t border-[var(--line)] py-3 pl-3 sm:border-t-0 sm:pl-4">
              <div>
                <dt className="text-[10px] text-[var(--paper-40)]">Local Time</dt>
                <dd className="mt-0.5 text-[var(--accent)]">{istTime}</dd>
              </div>
              <button
                type="button"
                onClick={() => openTerminal("whoami")}
                title="Open interactive terminal"
                className="hidden h-7 items-center gap-1 border border-[var(--line)] px-2 text-[10px] text-[var(--paper-60)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] xl:inline-flex"
              >
                <TerminalIcon className="h-3 w-3" />
                <span>SH</span>
              </button>
            </div>
          </dl>
        </div>

        {/* Mobile Dither Preview */}
        <div className="my-4 h-56 w-full lg:hidden">
          <DitherCanvas variant="cluster" cellSize={5} interactive />
        </div>

        {/* Middle Hero Copy + Giant Wordmark / Quick Index */}
        <div className="grid grid-cols-1 items-end gap-10 py-6 lg:grid-cols-12 lg:py-10">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[var(--paper-80)]">
              <span className="animate-pulse-ring h-2 w-2 bg-[var(--accent)]" aria-hidden="true" />
              <span>[ 00 ] · {config.navLabel}</span>
            </p>

            <h1 className="display-heading mt-5 text-[clamp(52px,6.4vw,108px)] text-[var(--paper)]">
              {heroHeadline}
            </h1>

            <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <p className="max-w-md text-sm leading-relaxed text-[var(--paper-80)] sm:text-[15px]">
                {config.tagline}
              </p>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href="#projects"
                  className="inline-flex h-11 items-center gap-2 border border-[var(--accent)] bg-[var(--accent)] px-4 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[var(--ink)] transition-opacity hover:opacity-90"
                >
                  <span>See projects</span>
                  <ArrowDown className="h-3.5 w-3.5" />
                </a>

                {primaryResume ? (
                  <a
                    href={primaryResume.href}
                    download={primaryResume.filename}
                    className="inline-flex h-11 items-center gap-2 border border-[var(--line-strong)] bg-[var(--ink)] px-4 font-mono text-xs uppercase tracking-[0.1em] text-[var(--paper)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <span>Resume PDF</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <ResumeMenu activeTrackId={config.primaryResumeId} />
                )}

                <CopyEmailButton variant="pill" />
              </div>
            </div>
          </div>

          {/* Right Signature Giant Wordmark + Index Table */}
          <div className="flex flex-col items-start gap-6 lg:col-span-5 lg:items-end">
            <div className="flex items-stretch gap-1.5 select-none" aria-hidden="true">
              <span className="wordmark-text text-[clamp(48px,6vw,102px)] font-extrabold leading-[0.8] tracking-[-0.05em] text-[var(--paper)]">
                AKASH
              </span>
              <span
                className="font-mono text-xs font-semibold tracking-[0.26em] text-[var(--accent)]"
                style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
              >
                K · IN
              </span>
            </div>

            <nav
              aria-label="Section index"
              className="w-full max-w-[270px] border-t border-[var(--line-strong)] font-mono text-xs uppercase tracking-[0.12em]"
            >
              <div className="flex items-center justify-between py-2 text-[11px] text-[var(--paper-60)]">
                <span>Index</span>
                <span>12.9716° N, 77.5946° E</span>
              </div>
              <ul>
                {INDEX_LINKS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="flex items-center justify-between border-t border-[var(--line)] py-2 text-[var(--paper-80)] transition-colors hover:text-[var(--accent)]"
                    >
                      <span>
                        <span className="mr-3 text-[var(--paper-40)]">{item.index}</span>
                        {item.label}
                      </span>
                      <ArrowDown className="h-3.5 w-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        {/* Bottom 4 Engineering Pillars + Scroll indicator */}
        <div className="mt-4 grid grid-cols-1 gap-4 border-t border-[var(--line)] pt-4 lg:grid-cols-12 lg:items-center">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-10">
            {config.highlights.map((item) => (
              <div key={item.title} className="border-l border-[var(--line)] pl-3">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--accent)]">
                  {item.title}
                </div>
                <div className="mt-0.5 text-xs text-[var(--paper-60)]">{item.description}</div>
              </div>
            ))}
          </div>
          <div className="hidden justify-end lg:col-span-2 lg:flex">
            <Link
              href="#projects"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--paper-60)] transition-colors hover:text-[var(--accent)]"
            >
              <span>Scroll</span>
              <ArrowDown className="h-3.5 w-3.5 text-[var(--accent)]" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
