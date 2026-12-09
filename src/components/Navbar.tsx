import Link from "next/link";
import {
  PERSONA_NAV_LINKS,
  PROFILE,
  getPrimaryResumeForPersona,
  type PortfolioPersonaKey,
} from "@/data/portfolio";
import { ResumeMenu } from "./ResumeMenu";
import { ThemeToggle } from "./ThemeToggle";

const NAV_LINKS = [
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#credentials", label: "Credentials" },
  { href: "#contact", label: "Contact" },
];

interface NavbarProps {
  persona?: PortfolioPersonaKey;
}

export function Navbar({ persona = "all" }: NavbarProps) {
  const primaryResume = getPrimaryResumeForPersona(persona);

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex shrink-0 items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--text-primary)]"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] font-mono text-xs font-semibold text-[var(--accent)]">
            AK
          </span>
          <span>{PROFILE.name}</span>
        </Link>

        {/* Role Portfolio Switcher */}
        <nav
          aria-label="Role portfolio switcher"
          className="hidden items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1 md:flex"
        >
          {PERSONA_NAV_LINKS.map((item) => {
            const isActive = item.id === persona;
            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-md px-2.5 py-1 font-mono text-xs font-medium transition-colors ${
                  isActive
                    ? "bg-[var(--text-primary)] text-[var(--bg)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {item.shortLabel}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <nav className="hidden items-center gap-4 xl:flex" aria-label="Section navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <ResumeMenu
            variant="compact"
            align="right"
            activeTrackId={primaryResume?.id}
          />
          <ThemeToggle />
        </div>
      </div>

      {/* Mobile Role Switcher */}
      <nav
        aria-label="Mobile role portfolio switcher"
        className="flex items-center gap-1 overflow-x-auto border-t border-[var(--border)] px-4 py-2 md:hidden"
      >
        {PERSONA_NAV_LINKS.map((item) => {
          const isActive = item.id === persona;
          return (
            <Link
              key={item.id}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`shrink-0 rounded-md px-2.5 py-1 font-mono text-xs font-medium transition-colors ${
                isActive
                  ? "bg-[var(--text-primary)] text-[var(--bg)]"
                  : "border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              {item.shortLabel}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
