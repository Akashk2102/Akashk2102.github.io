"use client";

import type { PointerEvent } from "react";
import {
  EDUCATION,
  PROFILE,
  getPersonaConfig,
  getSkillsForPersona,
  type PortfolioPersonaKey,
} from "@/data/portfolio";

interface SkillsMatrixProps {
  persona?: PortfolioPersonaKey;
}

export function SkillsMatrix({ persona = "all" }: SkillsMatrixProps) {
  const config = getPersonaConfig(persona);
  const categories = getSkillsForPersona(persona);
  const btech = EDUCATION[0];
  const totalSkills = categories.reduce((sum, cat) => sum + cat.items.length, 0);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };

  return (
    <section id="skills" className="border-b border-[var(--line)] bg-[var(--ink)] py-20 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-11">
        {/* About / Engineering Dossier Header + Profile Grid */}
        <div className="grid grid-cols-1 gap-10 border-b border-[var(--line)] pb-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="mono-label text-[var(--accent)]">[ 01 / 04 ] · ABOUT &amp; STACK</p>
            <h2 className="display-heading mt-4 text-[clamp(44px,6vw,88px)] text-[var(--paper)]">
              ENGINEERING DISCIPLINE &amp; SYSTEM STACK.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--paper-80)]">
              {config.skillsDescription}
            </p>
          </div>

          <aside
            aria-label="Engineering Profile Specs"
            className="relative border border-[var(--line-strong)] bg-[var(--stage)] p-5 lg:col-span-5"
          >
            <span aria-hidden="true" className="absolute left-2 top-1 font-mono text-xs text-[var(--accent)]">
              +
            </span>
            <span aria-hidden="true" className="absolute bottom-1 right-2 font-mono text-xs text-[var(--accent)]">
              +
            </span>
            <div className="border-b border-[var(--line)] pb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--paper-60)]">
              System Profile // Bengaluru
            </div>
            <dl className="mt-3 divide-y divide-[var(--line)] font-mono text-xs">
              <div className="flex items-center justify-between gap-4 py-2">
                <dt className="uppercase text-[var(--paper-40)]">University</dt>
                <dd className="text-right text-[var(--paper)]">{btech.institution}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-2">
                <dt className="uppercase text-[var(--paper-40)]">Degree</dt>
                <dd className="text-right text-[var(--paper)]">
                  B.Tech CSE ({btech.period})
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-2">
                <dt className="uppercase text-[var(--paper-40)]">Standing</dt>
                <dd className="text-right text-[var(--accent)]">{btech.score}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-2">
                <dt className="uppercase text-[var(--paper-40)]">Open Source</dt>
                <dd className="text-right text-[var(--paper)]">TensorPass PR #700 &amp; #704</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-2">
                <dt className="uppercase text-[var(--paper-40)]">Contact</dt>
                <dd className="text-right text-[var(--paper-80)]">{PROFILE.email}</dd>
              </div>
            </dl>
          </aside>
        </div>

        {/* Hairline Spotlight Matrix */}
        <div className="mt-12 flex items-baseline justify-between gap-4">
          <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--paper-80)]">
            Verified Technology Matrix
          </h3>
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
            Stack · {totalSkills}
          </span>
        </div>

        <div
          onPointerMove={handlePointerMove}
          className="spotlight-grid mt-4 grid grid-cols-1 gap-[1px] border border-[var(--line)] md:grid-cols-2 lg:grid-cols-3"
        >
          {categories.map((group, index) => (
            <div
              key={group.category}
              className="relative z-10 bg-[var(--ink)] p-6 transition-colors hover:bg-[var(--stage)]"
            >
              <div className="flex items-center justify-between gap-2 border-b border-[var(--line)] pb-3">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[var(--paper)]">
                  {group.category}
                </h4>
                <span className="font-mono text-[11px] text-[var(--accent)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="border border-[var(--line)] bg-[var(--panel)] px-2.5 py-1 font-mono text-[11px] text-[var(--paper-80)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
