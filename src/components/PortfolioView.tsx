import { ContactFooter } from "./ContactFooter";
import { CredentialsSection } from "./CredentialsSection";
import { Hero } from "./Hero";
import { Marquee } from "./Marquee";
import { Navbar } from "./Navbar";
import { ProjectsSection } from "./ProjectsSection";
import { SkillsMatrix } from "./SkillsMatrix";
import type { PortfolioPersonaKey } from "@/data/portfolio";

interface PortfolioViewProps {
  persona?: PortfolioPersonaKey;
}

export function PortfolioView({ persona = "all" }: PortfolioViewProps) {
  return (
    <div className="min-h-screen bg-[var(--ink)] text-[var(--paper)]">
      <Navbar persona={persona} />
      <main id="main">
        <Hero persona={persona} />
        <Marquee />
        <SkillsMatrix persona={persona} />
        <ProjectsSection persona={persona} />
        <CredentialsSection />
      </main>
      <ContactFooter persona={persona} />
    </div>
  );
}
