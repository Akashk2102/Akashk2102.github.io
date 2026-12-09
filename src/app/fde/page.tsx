import type { Metadata } from "next";
import { PortfolioView } from "@/components/PortfolioView";
import { getPersonaMetadata } from "@/lib/metadata";

export const metadata: Metadata = getPersonaMetadata("fde");

export default function FdePortfolioPage() {
  return <PortfolioView persona="fde" />;
}
