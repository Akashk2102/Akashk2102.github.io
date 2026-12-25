import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { ResumeSheet } from "@/components/ResumeSheet";

export const metadata: Metadata = {
  title: "FDE Resume — Akash K",
  description:
    "Forward Deployed & Integrations web resume for Akash K (FastAPI, OAuth 2.0, HMAC Webhooks, Redis DLQ, HITL).",
  robots: { index: false, follow: false },
};

export default function FdeResumePage() {
  return (
    <div className="min-h-screen bg-[var(--ink)] text-[var(--paper)] print:min-h-0 print:bg-white print:text-black">
      <Navbar persona="fde" />
      <main id="main">
        <ResumeSheet persona="fde" />
      </main>
    </div>
  );
}
