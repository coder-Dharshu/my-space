"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Discipline {
  id: string;
  num: string;
  title: string;
  tagline: string;
  keyTools: string;
  methodology: string;
  principles: string[];
  benchmarks: string;
  appliedStack: string[];
}

const disciplines: Discipline[] = [
  {
    id: "rag",
    num: "01",
    title: "RETRIEVAL ARCHITECTURES & LATENT SPACES",
    tagline: "Moving beyond naive token chunking into structural semantic search",
    keyTools: "Qdrant · BM25 · BGE-Reranker · Reciprocal Rank Fusion",
    methodology:
      "Enterprise documents fail under arbitrary token chunking because table hierarchies are severed and headers lose association. We parse documents into outline trees, index dense vectors in Qdrant alongside BM25 sparse indexes, merge candidates with Reciprocal Rank Fusion (k=60), and filter false positives via cross-encoder re-ranking.",
    appliedStack: [
      "Qdrant",
      "BM25Okapi",
      "BGE-Reranker-Large",
      "PyMuPDF",
      "LangChain",
      "FastAPI",
      "Ragas Evaluation",
    ],
    principles: [
      "Preserve parent document hierarchy by attaching outline breadcrumbs to every chunk",
      "Combine semantic dense similarity with exact sparse keyword matching to eliminate retrieval blind spots",
      "Deploy cross-encoders in ONNX runtime to re-score candidate pools before context generation",
      "Benchmark retrieval quality quantitatively with Faithfulness, Context Precision and Relevance in CI",
    ],
    benchmarks: "94.2% Recall@5 on complex domain documents with sub-220ms query latency",
  },
  {
    id: "agents",
    num: "02",
    title: "STATEFUL AGENTIC STATE MACHINES",
    tagline: "Replacing unpredictable prompts with deterministic state graphs",
    keyTools: "LangGraph · Pydantic v2 · Cyclic Graphs · Docket Audit",
    methodology:
      "Autonomous prompt loops degrade rapidly across complex workflows. We structure agent collaboration as cyclical state graphs in LangGraph. Specialized agents (Triage, Research, Draft, Fact-Check) operate over immutable state dictionaries, with adversarial checks against authoritative court databases and checkpointed human approvals.",
    appliedStack: [
      "LangGraph",
      "Pydantic v2",
      "State Checkpointing",
      "PostgreSQL",
      "Python 3.11",
      "Zero-Trust Auditing",
    ],
    principles: [
      "State transitions must be bounded by finite cycle limits to prevent runaway execution",
      "Every factual claim and cited legal precedent is cross-referenced by an adversarial auditor",
      "Strict schema enforcement ensures agent-to-agent message passing never causes type errors",
      "Graph checkpoints allow deterministic state resumption and human-in-the-loop validation",
    ],
    benchmarks: "0.0% hallucinated citation rate with fully reproducible state history",
  },
  {
    id: "idp",
    num: "03",
    title: "DOCUMENT INTELLIGENCE & RESILIENT EXTRACTION",
    tagline: "Fault-tolerant document processing with automated schema self-repair",
    keyTools: "OpenCV · Tesseract OCR · PyMuPDF · Pydantic v2",
    methodology:
      "Scanned enterprise documents suffer from skew, noise, and unstructured layouts. Our platform implements intelligent dual-routing: digital vector PDFs are parsed directly, while scanned PDFs pass through OpenCV deskewing, Otsu adaptive binarization, and Tesseract OCR. Extracted data is validated through Pydantic with automated two-pass error reflection.",
    appliedStack: [
      "OpenCV",
      "Tesseract OCR",
      "PyMuPDF",
      "Pydantic v2",
      "FastAPI",
      "Docker",
    ],
    principles: [
      "Digital PDF layers bypass rasterization completely, saving 80% processing time",
      "Image preprocessing applies Hough transform skew correction before OCR recognition",
      "Two-pass self-correction feeds schema validation error logs back into LLMs to repair invalid fields",
      "Preserve bounding-box coordinates for auditability and spatial bounding verification",
    ],
    benchmarks: "100% table structure fidelity with asynchronous Celery queue dispatch",
  },
  {
    id: "backend",
    num: "04",
    title: "FULL-STACK & DISTRIBUTED API SYSTEMS",
    tagline: "Modern web interfaces paired with observable, asynchronous microservices",
    keyTools: "Next.js · TypeScript · FastAPI · Celery · Redis · Docker",
    methodology:
      "AI systems require responsive, intuitive frontends backed by robust asynchronous backends to manage inference latency and file I/O. We build modern Next.js & TypeScript web applications paired with containerized FastAPI microservices, Redis task queues, and SSE token streaming.",
    appliedStack: [
      "Next.js",
      "React",
      "TypeScript",
      "FastAPI",
      "Celery",
      "Redis",
      "Docker Compose",
      "PostgreSQL",
    ],
    principles: [
      "Decouple long-running AI inference from HTTP request-response cycles using task brokers",
      "Enforce strict API contracts using Pydantic schemas for all payloads and query parameters",
      "Package microservices into multi-stage Docker containers for reproducible builds",
      "Stream generation tokens over SSE into responsive React/Next.js UI components",
    ],
    benchmarks: "Sub-15ms API serialization overhead with persistent task status tracking",
  },
  {
    id: "databases",
    num: "05",
    title: "DATABASES & VECTOR RETRIEVAL STORES",
    tagline: "High-performance indexing, filtered vector queries & caching",
    keyTools: "Qdrant · PostgreSQL + pgvector · ChromaDB · Redis",
    methodology:
      "Production retrieval requires purpose-fit data stores. We pair Qdrant for pure HNSW vector indexing and rich metadata payload filtering with PostgreSQL + pgvector when relational entities and transactional consistency are paramount.",
    appliedStack: [
      "Qdrant",
      "PostgreSQL",
      "pgvector",
      "ChromaDB",
      "Redis Cache",
      "SQL",
    ],
    principles: [
      "Pre-filtering on metadata payloads inside vector indexes before distance calculation",
      "Leverage Redis for semantic query caching to bypass duplicate embedding computation",
      "Structure relational document tables alongside vector embeddings for unified querying",
    ],
    benchmarks: "Sub-millisecond approximate nearest neighbor search over dense document corpora",
  },
];

export default function ExpertisePage() {
  const [expandedId, setExpandedId] = useState<string>("rag");

  const toggleDiscipline = (id: string) => {
    setExpandedId(expandedId === id ? "" : id);
  };

  return (
    <main className="flex-1 pt-28 pb-28 bg-[#060913] text-[#F5F0E6] min-h-screen">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 pt-6 pb-12 border-b border-[rgba(34,211,238,0.16)] space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3 font-mono text-xs text-[#94A3B8]">
            <span className="text-[#22D3EE] font-semibold">// 03 · SPECIFICATIONS</span>
            <span>/</span>
            <span className="uppercase">ENGINEERING DISCIPLINES</span>
          </div>
          <Link
            href="/#expertise"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#F59E0B] hover:text-[#F5F0E6] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>RETURN TO 3D CORRIDOR</span>
          </Link>
        </div>

        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-heading font-black tracking-tightest text-[#F5F0E6]">
          Engineering Disciplines.
        </h1>

        <p className="font-sans text-base sm:text-lg text-[#CBD5E1] max-w-2xl leading-relaxed">
          Architectural specifications of AI/ML retrieval pipelines, stateful agent graphs,
          and full-stack software systems.
        </p>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 py-12">
        <div className="border-t border-[rgba(34,211,238,0.16)] divide-y divide-[rgba(34,211,238,0.16)]">
          {disciplines.map((d) => {
            const isOpen = expandedId === d.id;

            return (
              <div key={d.id} className="py-8 transition-colors">
                <div
                  onClick={() => toggleDiscipline(d.id)}
                  className="cursor-pointer group flex flex-col md:flex-row md:items-baseline justify-between gap-4 py-2"
                >
                  <div className="flex items-baseline gap-4 sm:gap-6 flex-1">
                    <span className="font-mono text-xs text-[#22D3EE] font-bold">
                      [{d.num}]
                    </span>
                    <h2 className="font-heading font-black text-xl sm:text-2xl lg:text-3xl text-[#F5F0E6] group-hover:text-[#22D3EE] transition-colors tracking-tight">
                      {d.title}
                    </h2>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-6 font-mono text-xs text-[#94A3B8]">
                    <span className="hidden lg:inline">{d.keyTools}</span>
                    <span className="text-[#F59E0B] font-semibold">
                      {isOpen ? "[ − ]" : "[ + ]"}
                    </span>
                  </div>
                </div>

                <p className="font-sans text-xs sm:text-sm text-[#94A3B8] pl-8 sm:pl-10 mt-1">
                  {d.tagline}
                </p>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="pl-8 sm:pl-10 pt-8 pb-4 space-y-8"
                    >
                      <div className="space-y-2">
                        <span className="font-mono text-xs text-[#22D3EE] uppercase tracking-wider block">
                          // ARCHITECTURAL METHODOLOGY
                        </span>
                        <p className="font-sans text-base text-[#CBD5E1] leading-relaxed max-w-3xl">
                          {d.methodology}
                        </p>
                      </div>

                      <div className="space-y-3 pt-4 border-t border-[rgba(245,240,230,0.08)]">
                        <span className="font-mono text-xs text-[#F59E0B] uppercase tracking-wider block">
                          // GOVERNING ENGINEERING PRINCIPLES
                        </span>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {d.principles.map((pr, pIdx) => (
                            <div key={pIdx} className="flex items-start gap-3 text-sm text-[#CBD5E1]">
                              <span className="text-[#10B981] font-mono font-bold mt-0.5">▹</span>
                              <span className="leading-relaxed">{pr}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="p-4 rounded-lg bg-[#0D1528] border border-[rgba(16,185,129,0.3)] space-y-1">
                        <span className="font-mono text-[11px] text-[#10B981] uppercase tracking-wider block">
                          MEASURED SYSTEM BENCHMARK
                        </span>
                        <span className="font-mono text-sm text-[#F5F0E6] font-semibold block">
                          {d.benchmarks}
                        </span>
                      </div>

                      <div className="pt-2 flex flex-wrap gap-2">
                        {d.appliedStack.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-xs px-2.5 py-1 rounded bg-[#0D1528] border border-[rgba(34,211,238,0.2)] text-[#CBD5E1]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
