"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import {
  PROFILE,
  getPersonaBasePath,
  getPersonaResumeHref,
  type PortfolioPersonaKey,
} from "@/data/portfolio";

const LEFT_NAV = [
  { index: "01", label: "About", id: "about" },
  { index: "02", label: "Projects", id: "projects" },
];

const RIGHT_NAV = [
  { index: "03", label: "Lab", id: "lab" },
  { index: "04", label: "Contact", id: "contact" },
];

interface NavbarProps {
  persona?: PortfolioPersonaKey;
}

export function Navbar({ persona = "all" }: NavbarProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  const basePrefix = getPersonaBasePath(persona);

  const isHomeRoute =
    pathname === "/" ||
    pathname === "/p1" ||
    pathname === "/p1/" ||
    pathname === "/p2" ||
    pathname === "/p2/" ||
    pathname === "/p3" ||
    pathname === "/p3/" ||
    pathname === "/p4" ||
    pathname === "/p4/";

  useEffect(() => {
    if (!isHomeRoute) return;
    const ids = ["top", "about", "projects", "lab", "contact"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-28% 0px -55% 0px", threshold: [0, 0.25, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHomeRoute]);

  const resolveHash = (id: string) => `${basePrefix || ""}/#${id}`;
  const resumeHref = getPersonaResumeHref(persona);
  const isResumeActive = pathname?.endsWith("/resume") || pathname?.endsWith("/resume/");
  const isProjectsRoute = pathname?.startsWith("/projects");

  return (
    <header className="sticky top-[var(--frame)] z-40 mx-[var(--frame)] border-b border-[var(--line)] bg-[#050505]/92 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto grid h-16 max-w-[1440px] grid-cols-2 items-center gap-4 px-4 sm:px-8 lg:grid-cols-[1fr_auto_auto_auto_1fr] lg:gap-8 lg:px-11"
      >
        {/* Left Brand with Green Accent Dots */}
        <Link
          href={basePrefix ? `${basePrefix}/` : "/"}
          className="justify-self-start font-mono text-xs uppercase tracking-[0.14em] text-[var(--paper)] transition-colors hover:text-[var(--accent)]"
        >
          AKASH<span className="text-[var(--accent)]">.</span>K
          <span className="text-[var(--accent)]">.</span>27
        </Link>

        {/* Center-Left Nav */}
        <ul className="hidden items-center gap-7 lg:flex">
          {LEFT_NAV.map((item) => {
            const isActive =
              (item.id === "projects" && (activeId === "projects" || isProjectsRoute)) ||
              (item.id !== "projects" && activeId === item.id);
            return (
              <li key={item.id}>
                <a
                  href={resolveHash(item.id)}
                  aria-current={isActive ? "true" : undefined}
                  className={`group relative inline-flex items-center gap-2 py-1.5 font-mono text-xs uppercase tracking-[0.12em] transition-colors ${
                    isActive
                      ? "text-[var(--paper)]"
                      : "text-[var(--paper-80)] hover:text-[var(--paper)]"
                  }`}
                >
                  <span
                    className={
                      isActive ? "text-[var(--accent)]" : "text-[var(--paper-60)]"
                    }
                  >
                    {item.index}
                  </span>
                  <span>{item.label}</span>
                  <span
                    className={`absolute inset-x-0 bottom-0 h-[1px] bg-[var(--accent)] transition-transform duration-300 ${
                      isActive
                        ? "scale-x-100 origin-left"
                        : "scale-x-0 origin-right group-hover:scale-x-100 group-hover:origin-left"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        {/* Center Boxed Monogram Badge */}
        <Link
          href={basePrefix ? `${basePrefix}/` : "/"}
          aria-label="AK home"
          className="hidden h-11 w-11 place-items-center border border-[var(--line-strong)] bg-[var(--ink)] font-wordmark text-[11px] font-bold tracking-tight text-[var(--paper)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] lg:grid"
        >
          AK
        </Link>

        {/* Center-Right Nav */}
        <ul className="hidden items-center gap-7 lg:flex">
          {RIGHT_NAV.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={resolveHash(item.id)}
                  aria-current={isActive ? "true" : undefined}
                  className={`group relative inline-flex items-center gap-2 py-1.5 font-mono text-xs uppercase tracking-[0.12em] transition-colors ${
                    isActive
                      ? "text-[var(--paper)]"
                      : "text-[var(--paper-80)] hover:text-[var(--paper)]"
                  }`}
                >
                  <span
                    className={
                      isActive ? "text-[var(--accent)]" : "text-[var(--paper-60)]"
                    }
                  >
                    {item.index}
                  </span>
                  <span>{item.label}</span>
                  <span
                    className={`absolute inset-x-0 bottom-0 h-[1px] bg-[var(--accent)] transition-transform duration-300 ${
                      isActive
                        ? "scale-x-100 origin-left"
                        : "scale-x-0 origin-right group-hover:scale-x-100 group-hover:origin-left"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Resume CTA (matches cysecprp.github.io plain mono link -> web resume) */}
        <div className="flex items-center justify-self-end gap-4">
          <Link
            href={resumeHref}
            aria-current={isResumeActive ? "page" : undefined}
            className={`hidden items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] transition-colors lg:inline-flex ${
              isResumeActive
                ? "text-[var(--accent)]"
                : "text-[var(--paper-80)] hover:text-[var(--accent)]"
            }`}
          >
            <span>Resume</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="inline-flex h-9 items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--paper)] lg:hidden"
          >
            <span>{menuOpen ? "Close" : "Menu"}</span>
            {menuOpen ? <X className="h-4 w-4 text-[var(--accent)]" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Fullscreen Mobile Drawer matching cysecprp.github.io */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex flex-col justify-between bg-[var(--ink)] p-6 lg:hidden">
          <div className="flex items-center justify-between border-b border-[var(--line)] pb-4">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--paper)]">
              AKASH<span className="text-[var(--accent)]">.</span>K
              <span className="text-[var(--accent)]">.</span>27
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="inline-flex h-9 items-center gap-2 border border-[var(--accent)] px-3 font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent)]"
            >
              <span>Close</span>
              <X className="h-4 w-4" />
            </button>
          </div>

          <ul className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {[...LEFT_NAV, ...RIGHT_NAV].map((item) => (
              <li key={item.id}>
                <a
                  href={resolveHash(item.id)}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-baseline gap-4 py-4 font-display text-4xl uppercase text-[var(--paper)]"
                >
                  <span className="font-mono text-xs text-[var(--accent)]">{item.index}</span>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
            <li>
              <Link
                href={resumeHref}
                onClick={() => setMenuOpen(false)}
                className="flex items-baseline gap-4 py-4 font-display text-4xl uppercase text-[var(--accent)]"
              >
                <span className="font-mono text-xs text-[var(--accent)]">05</span>
                <span>Resume ↗</span>
              </Link>
            </li>
          </ul>

          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--paper-60)]">
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            <span>Bengaluru, IN · 12.97°N · 77.59°E</span>
          </div>
        </div>
      )}
    </header>
  );
}
