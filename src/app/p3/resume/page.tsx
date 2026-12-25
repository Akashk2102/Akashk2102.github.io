import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { ResumeSheet } from "@/components/ResumeSheet";

export const metadata: Metadata = {
  title: "AI / ML Resume — Akash K",
  description:
    "AI / ML web resume for Akash K (Hybrid BM25+FAISS RAG, XGBoost + SHAP, PyTorch, ONNX Runtime).",
  robots: { index: false, follow: false },
};

export default function AimlResumePage() {
  return (
    <div className="min-h-screen bg-[var(--ink)] text-[var(--paper)] print:min-h-0 print:bg-white print:text-black">
      <Navbar persona="aiml" />
      <main id="main">
        <ResumeSheet persona="aiml" />
      </main>
    </div>
  );
}
