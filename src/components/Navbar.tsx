import { FileText } from "lucide-react";
import {
  PROFILE,
  getPrimaryResumeForPersona,
  type PortfolioPersonaKey,
} from "@/data/portfolio";
import { ResumeMenu } from "./ResumeMenu";
import { ThemeToggle } from "./ThemeToggle";

const NAV_LINKS = [
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#credentials", label: "Education & Certs" },
  { href: "#contact", label: "Contact" },
];

interface NavbarProps {
  persona?: PortfolioPersonaKey;
}

export function Navbar({ persona = "all" }: NavbarProps) {
  const primaryResume = getPrimaryResumeForPersona(persona);

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--text-primary)]"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] font-mono text-xs font-semibold text-[var(--accent)]">
            AK
          </span>
          <span>{PROFILE.name}</span>
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          {primaryResume ? (
            <a
              href={primaryResume.href}
              download={primaryResume.filename}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Resume</span>
            </a>
          ) : (
            <ResumeMenu variant="compact" align="right" />
          )}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
