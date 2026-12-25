import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { ResumeSheet } from "@/components/ResumeSheet";

export const metadata: Metadata = {
  title: "Resume — Akash K",
  description:
    "Interactive dark-mode resume document and printable PDF tracks (SDE/Backend, FDE/Integrations, AI/ML) for Akash K.",
};

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-[var(--ink)] text-[var(--paper)] print:min-h-0 print:bg-white print:text-black">
      <Navbar />
      <main id="main">
        <ResumeSheet />
      </main>
    </div>
  );
}
