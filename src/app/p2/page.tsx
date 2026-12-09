import type { Metadata } from "next";
import { PortfolioView } from "@/components/PortfolioView";
import { getPersonaMetadata } from "@/lib/metadata";

export const metadata: Metadata = getPersonaMetadata("fde");

export default function P2PortfolioPage() {
  return <PortfolioView persona="fde" />;
}
