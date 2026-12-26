import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { ResumeSheet } from "@/components/ResumeSheet";

export const metadata: Metadata = {
  title: "AI Memory & Vector DB Resume — Akash K",
  description:
    "AI Memory Systems & Vector DB web resume for Akash K (Harmony Memory, P04 BM25+FAISS RAG, GST Invoice Ingestion, SupportOps PostgreSQL 16).",
  robots: { index: false, follow: false },
};

export default function MemoryResumePage() {
  return (
    <div className="min-h-screen bg-[var(--ink)] text-[var(--paper)] print:min-h-0 print:bg-white print:text-black">
      <Navbar persona="memory" />
      <main id="main">
        <ResumeSheet persona="memory" />
      </main>
    </div>
  );
}
