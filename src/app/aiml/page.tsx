import type { Metadata } from "next";
import { PortfolioView } from "@/components/PortfolioView";
import { getPersonaMetadata } from "@/lib/metadata";

export const metadata: Metadata = getPersonaMetadata("aiml");

export default function AimlPortfolioPage() {
  return <PortfolioView persona="aiml" />;
}
