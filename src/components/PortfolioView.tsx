import { ContactFooter } from "./ContactFooter";
import { CredentialsSection } from "./CredentialsSection";
import { Hero } from "./Hero";
import { Navbar } from "./Navbar";
import { ProjectsSection } from "./ProjectsSection";
import { SkillsMatrix } from "./SkillsMatrix";
import type { PortfolioPersonaKey } from "@/data/portfolio";

interface PortfolioViewProps {
  persona?: PortfolioPersonaKey;
}

export function PortfolioView({ persona = "all" }: PortfolioViewProps) {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)]">
      <Navbar persona={persona} />
      <main>
        <Hero persona={persona} />
        <ProjectsSection persona={persona} />
        <SkillsMatrix persona={persona} />
        <CredentialsSection />
      </main>
      <ContactFooter persona={persona} />
    </div>
  );
}
