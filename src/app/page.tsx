import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsMatrix } from "@/components/SkillsMatrix";
import { CredentialsSection } from "@/components/CredentialsSection";
import { ContactFooter } from "@/components/ContactFooter";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)]">
      <Navbar />
      <main>
        <Hero />
        <ProjectsSection />
        <SkillsMatrix />
        <CredentialsSection />
      </main>
      <ContactFooter />
    </div>
  );
}
