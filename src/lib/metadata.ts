import type { Metadata } from "next";
import { getPersonaConfig, type PortfolioPersonaKey } from "@/data/portfolio";

export function getPersonaMetadata(persona: PortfolioPersonaKey): Metadata {
  const config = getPersonaConfig(persona);
  return {
    title: config.metaTitle,
    description: config.metaDescription,
    robots:
      persona === "all"
        ? undefined
        : {
            index: false,
            follow: false,
          },
    openGraph: {
      title: config.metaTitle,
      description: config.metaDescription,
      type: "website",
    },
  };
}
