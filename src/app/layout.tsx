import type { Metadata } from "next";
import { Big_Shoulders, Geist, Geist_Mono, Unbounded } from "next/font/google";
import { FloatingControls } from "@/components/FloatingControls";
import { ScrollProgress } from "@/components/ScrollProgress";
import { TerminalModal } from "@/components/terminal/TerminalModal";
import { TerminalProvider } from "@/lib/terminal-context";
import { OG_IMAGE, SITE_URL } from "@/lib/metadata";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const bigShoulders = Big_Shoulders({
  subsets: ["latin"],
  variable: "--font-big-shoulders",
  display: "swap",
});

const unbounded = Unbounded({
  subsets: ["latin"],
  variable: "--font-unbounded",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Akash K — Software Engineer | Distributed Systems, APIs & Applied AI",
  description:
    "B.Tech CSE Undergraduate (2027 Batch) in Bengaluru, India building concurrency-safe Java/Spring Boot backends, FastAPI integration middleware, and evaluated ML/RAG pipelines.",
  keywords: [
    "Akash K",
    "Software Engineer",
    "Distributed Systems",
    "Java 21",
    "Spring Boot",
    "FastAPI",
    "Applied AI",
    "Bengaluru",
  ],
  openGraph: {
    title: "Akash K — Software Engineer",
    description:
      "Distributed Systems, API Integrations & Applied AI — Portfolio of Akash K (Bengaluru, India).",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image", images: [OG_IMAGE.url] },
};

const accentInitScript = `
(function() {
  try {
    var accent = localStorage.getItem('portfolio-accent');
    document.documentElement.classList.add('dark');
    if (accent === 'cyan') {
      document.documentElement.dataset.accent = 'cyan';
    } else {
      document.documentElement.dataset.accent = 'emerald';
    }
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} ${bigShoulders.variable} ${unbounded.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: accentInitScript }} />
      </head>
      <body className="min-h-screen bg-[var(--ink)] text-[var(--paper)] antialiased">
        <TerminalProvider>
          <ScrollProgress />
          {children}
          <FloatingControls />
          <TerminalModal />
          <div className="crt" aria-hidden="true" />
        </TerminalProvider>
      </body>
    </html>
  );
}
