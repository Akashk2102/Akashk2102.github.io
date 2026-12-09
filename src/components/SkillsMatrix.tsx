import {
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

  return (
    <section id="skills" className="border-b border-[var(--border)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            Technical Inventory
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            Skills &amp; Engineering Stack
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)]">
            {config.skillsDescription}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((group) => (
            <div
              key={group.category}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
            >
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                {group.category}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
