"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, Terminal as TerminalIcon, X } from "lucide-react";
import {
  getPrimaryResumeForPersona,
  type PortfolioPersonaKey,
} from "@/data/portfolio";
import { useTerminal } from "@/lib/terminal-context";
import { ThemeToggle } from "./ThemeToggle";

const LEFT_NAV = [
  { index: "01", label: "About", href: "/#skills" },
  { index: "02", label: "Projects", href: "/#projects" },
];

const RIGHT_NAV = [
  { index: "03", label: "Credentials", href: "/#credentials" },
  { index: "04", label: "Contact", href: "/#contact" },
];

interface NavbarProps {
  persona?: PortfolioPersonaKey;
}

export function Navbar({ persona = "all" }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { openTerminal } = useTerminal();
  const primaryResume = getPrimaryResumeForPersona(persona);

  const sectionPrefix = persona === "all" ? "" : `/${persona === "sde" ? "p1" : persona === "fde" ? "p2" : "p3"}`;
  const resolveHref = (hashHref: string) => {
    const hash = hashHref.replace(/^\//, "");
    return persona === "all" ? `/${hash}` : `${sectionPrefix}${hash}`;
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--ink)]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-11">
        {/* Left brand */}
        <Link
          href={sectionPrefix || "/"}
          className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--paper)] transition-colors hover:text-[var(--accent)]"
        >
          <span>AKASH</span>
          <span className="text-[var(--accent)]">.</span>
          <span>K</span>
        </Link>

        {/* Center split nav + AK monogram */}
        <div className="hidden items-center gap-7 lg:flex">
          <nav aria-label="Primary left" className="flex items-center gap-6">
            {LEFT_NAV.map((item) => (
              <a
                key={item.href}
                href={resolveHref(item.href)}
                className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--paper-60)] transition-colors hover:text-[var(--accent)]"
              >
                <span className="text-[10px] text-[var(--paper-40)] group-hover:text-[var(--accent)]">
                  {item.index}
                </span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <Link
            href={sectionPrefix || "/"}
            aria-label="AK home"
            className="flex h-8 w-8 items-center justify-center border border-[var(--line-strong)] bg-[var(--stage)] font-wordmark text-[11px] font-bold tracking-tight text-[var(--accent)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--ink)]"
          >
            AK
          </Link>

          <nav aria-label="Primary right" className="flex items-center gap-6">
            {RIGHT_NAV.map((item) => (
              <a
                key={item.href}
                href={resolveHref(item.href)}
                className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--paper-60)] transition-colors hover:text-[var(--accent)]"
              >
                <span className="text-[10px] text-[var(--paper-40)] group-hover:text-[var(--accent)]">
                  {item.index}
                </span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openTerminal("help")}
            className="hidden h-9 items-center gap-1.5 border border-[var(--line)] bg-[var(--ink)] px-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--paper-80)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] sm:inline-flex"
          >
            <TerminalIcon className="h-3.5 w-3.5 text-[var(--accent)]" />
            <span>CLI</span>
          </button>

          {primaryResume ? (
            <a
              href={primaryResume.href}
              download={primaryResume.filename}
              className="inline-flex h-9 items-center gap-1.5 border border-[var(--accent)] bg-[var(--accent)] px-3 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--ink)] transition-opacity hover:opacity-90"
            >
              <span>Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : (
            <Link
              href="/resume/"
              className="inline-flex h-9 items-center gap-1.5 border border-[var(--line-strong)] bg-[var(--ink)] px-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--paper)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span>Resumes</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent)]" />
            </Link>
          )}

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="inline-flex h-9 w-9 items-center justify-center border border-[var(--line)] text-[var(--paper)] lg:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="border-t border-[var(--line)] bg-[var(--ink)] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {[...LEFT_NAV, ...RIGHT_NAV].map((item) => (
              <a
                key={item.href}
                href={resolveHref(item.href)}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between border-b border-[var(--line)] py-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--paper-80)]"
              >
                <span>
                  <span className="mr-2 text-[var(--accent)]">{item.index}</span>
                  {item.label}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--paper-40)]" />
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                openTerminal("help");
              }}
              className="flex items-center justify-between py-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent)]"
            >
              <span>&gt;_ Launch Interactive Shell</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
