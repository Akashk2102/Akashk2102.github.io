import type { Metadata } from "next";
import { getPersonaConfig, type PortfolioPersonaKey } from "@/data/portfolio";

export const SITE_URL = "https://akashk2102.github.io";

export const OG_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "Akash K — Software Engineer",
};

const PERSONA_KEYWORDS: Record<PortfolioPersonaKey, string[]> = {
  all: [
    "Akash K",
    "Software Engineer",
    "Distributed Systems",
    "Java 21",
    "Spring Boot",
    "FastAPI",
    "Applied AI",
    "Bengaluru",
  ],
  sde: [
    "Akash K",
    "Software Development Engineer",
    "Backend Engineer",
    "Distributed Systems",
    "Java 21",
    "Spring Boot",
    "PostgreSQL",
    "Redis",
    "Apache Kafka",
    "Bengaluru",
  ],
  fde: [
    "Akash K",
    "Forward Deployed Engineer",
    "API Integrations",
    "Python",
    "FastAPI",
    "OAuth 2.0",
    "Webhooks",
    "Redis",
    "AI Workflows",
    "Bengaluru",
  ],
  aiml: [
    "Akash K",
    "AI ML Engineer",
    "Machine Learning",
    "Hybrid RAG",
    "PyTorch",
    "XGBoost",
    "FAISS",
    "ONNX Runtime",
    "Bengaluru",
  ],
  memory: [
    "Akash K",
    "AI Memory Systems",
    "Vector Databases",
    "PostgreSQL",
    "FAISS",
    "BM25",
    "Hybrid Search",
    "SQLAlchemy",
    "Python",
    "Bengaluru",
  ],
};

export function getPersonaMetadata(persona: PortfolioPersonaKey): Metadata {
  const config = getPersonaConfig(persona);
  return {
    title: config.metaTitle,
    description: config.metaDescription,
    keywords: PERSONA_KEYWORDS[persona],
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
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", images: [OG_IMAGE.url] },
  };
}
