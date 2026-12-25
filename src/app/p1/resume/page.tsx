import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { ResumeSheet } from "@/components/ResumeSheet";

export const metadata: Metadata = {
  title: "SDE Resume — Akash K",
  description:
    "SDE / Backend web resume for Akash K (Java 21, Spring Boot, Redis, PostgreSQL, Apache Kafka).",
  robots: { index: false, follow: false },
};

export default function SdeResumePage() {
  return (
    <div className="min-h-screen bg-[var(--ink)] text-[var(--paper)] print:min-h-0 print:bg-white print:text-black">
      <Navbar persona="sde" />
      <main id="main">
        <ResumeSheet persona="sde" />
      </main>
    </div>
  );
}
