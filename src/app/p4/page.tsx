import type { Metadata } from "next";
import { PortfolioView } from "@/components/PortfolioView";
import { getPersonaMetadata } from "@/lib/metadata";

export const metadata: Metadata = getPersonaMetadata("memory");

export default function P4PortfolioPage() {
  return <PortfolioView persona="memory" />;
}
