import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dharshan G — AI/ML & Full Stack Engineer | 3D Living Portfolio",
  description:
    "Interactive 3D portfolio and architectural case studies of Dharshan G, an AI/ML & Full Stack Engineer specializing in RAG systems, agentic state machines, document intelligence, and modern web engineering.",
  authors: [{ name: "Dharshan G" }],
  keywords: [
    "AI/ML Engineer",
    "Full Stack AI Engineer",
    "Software Engineer",
    "Full Stack Developer",
    "RAG",
    "LangGraph",
    "Document Intelligence",
    "Dharshan G",
    "Bengaluru",
  ],
  metadataBase: new URL("https://dharshang.dev"),
  openGraph: {
    type: "website",
    title: "Dharshan G — AI/ML & Full Stack Engineer",
    description:
      "Building practical intelligent systems and robust web applications — from RAG and agentic workflows to modern full-stack architectures.",
    siteName: "Dharshan G",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dharshan G — AI/ML & Full Stack Engineer",
    description:
      "Building practical intelligent systems and robust web applications.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#060913] text-[#F5F0E6] font-sans antialiased relative min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
