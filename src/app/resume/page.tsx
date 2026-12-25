import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { ResumeSheet } from "@/components/ResumeSheet";

export const metadata: Metadata = {
  title: "Resume — Akash K",
  description:
    "Combined engineering web resume for Akash K across Distributed Systems, API Integrations, and Applied AI.",
};

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-[var(--ink)] text-[var(--paper)] print:min-h-0 print:bg-white print:text-black">
      <Navbar persona="all" />
      <main id="main">
        <ResumeSheet persona="all" />
      </main>
    </div>
  );
}
