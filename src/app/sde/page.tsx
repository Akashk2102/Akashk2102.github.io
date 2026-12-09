import type { Metadata } from "next";
import { PortfolioView } from "@/components/PortfolioView";
import { getPersonaMetadata } from "@/lib/metadata";

export const metadata: Metadata = getPersonaMetadata("sde");

export default function SdePortfolioPage() {
  return <PortfolioView persona="sde" />;
}
