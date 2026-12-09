import type { Metadata } from "next";
import { PortfolioView } from "@/components/PortfolioView";
import { getPersonaMetadata } from "@/lib/metadata";

export const metadata: Metadata = getPersonaMetadata("sde");

export default function P1PortfolioPage() {
  return <PortfolioView persona="sde" />;
}
