import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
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
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('portfolio-theme');
    var root = document.documentElement;
    if (stored === 'light') {
      root.classList.remove('dark');
    } else {
      root.classList.add('dark');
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
      className={`${inter.variable} ${jetbrainsMono.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] antialiased">
        {children}
      </body>
    </html>
  );
}
